import express from 'express';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { exec } from 'child_process';
import db, { initDatabase } from './db.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Serve static assets directly
app.use('/assets', express.static(path.join(__dirname, '../client/public/assets')));
app.use('/assets', express.static(path.join(__dirname, '../public/assets')));

// Initialize SQLite Database
initDatabase();

// --- CONSTANTS & HELPERS ---
export const VALID_STATUS_SEQUENCE = ['recebido', 'em separacao', 'despachado', 'entregue'];

export function isValidStatusTransition(currentStatus, newStatus) {
  const currentIndex = VALID_STATUS_SEQUENCE.indexOf(currentStatus);
  const newIndex = VALID_STATUS_SEQUENCE.indexOf(newStatus);
  if (currentIndex === -1 || newIndex === -1) return false;
  return newIndex === currentIndex + 1;
}

// --- PRODUCT ROUTES ---

// GET /api/products (filter by category, search)
app.get('/api/products', (req, res) => {
  try {
    const { category, search, featured } = req.query;
    let query = 'SELECT * FROM products WHERE 1=1';
    const params = [];

    if (category) {
      query += ' AND category = ?';
      params.push(category);
    }

    if (featured === 'true') {
      query += ' AND is_featured = 1';
    }

    if (search) {
      query += ' AND (name LIKE ? OR description LIKE ? OR artist_credit LIKE ?)';
      const term = `%${search}%`;
      params.push(term, term, term);
    }

    query += ' ORDER BY is_featured DESC, id DESC';
    const products = db.prepare(query).all(...params);
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: 'Erro ao buscar produtos', details: err.message });
  }
});

// GET /api/products/:slug
app.get('/api/products/:slug', (req, res) => {
  try {
    const product = db.prepare('SELECT * FROM products WHERE slug = ?').get(req.params.slug);
    if (!product) {
      return res.status(404).json({ error: 'Produto não encontrado' });
    }
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: 'Erro ao buscar produto', details: err.message });
  }
});

// POST /api/products (Create Product with Max Price Validation <= R$ 40.00)
app.post('/api/products', (req, res) => {
  try {
    const { name, slug, category, price, age_range, description, artist_credit, image_url, stock, customizable, is_featured } = req.body;

    if (!name || !slug || !category || price === undefined) {
      return res.status(400).json({ error: 'Campos obrigatórios ausentes (nome, slug, categoria, preço)' });
    }

    const numPrice = Number(price);
    if (isNaN(numPrice) || numPrice <= 0) {
      return res.status(400).json({ error: 'Preço deve ser um valor numérico positivo' });
    }

    if (numPrice > 40.00) {
      return res.status(400).json({ error: 'Preço inválido! O catálogo do Tatá proíbe produtos acima de R$ 40,00' });
    }

    const stmt = db.prepare(`
      INSERT INTO products (name, slug, category, price, age_range, description, artist_credit, image_url, stock, customizable, is_featured)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const result = stmt.run(
      name, slug, category, numPrice, age_range || 'Todas as idades',
      description || '', artist_credit || null, image_url || 'https://via.placeholder.com/400',
      stock || 50, customizable ? 1 : 0, is_featured ? 1 : 0
    );

    const newProduct = db.prepare('SELECT * FROM products WHERE id = ?').get(result.lastInsertRowid);
    res.status(201).json(newProduct);
  } catch (err) {
    if (err.message.includes('UNIQUE constraint failed')) {
      return res.status(400).json({ error: 'Já existe um produto com este slug' });
    }
    res.status(500).json({ error: 'Erro ao criar produto', details: err.message });
  }
});

// --- ORDER ROUTES ---

// POST /api/orders (Create Order)
app.post('/api/orders', (req, res) => {
  try {
    const { customer_name, customer_email, customer_phone, shipping_address, payment_method, items } = req.body;

    if (!customer_name || !customer_email || !shipping_address || !items || !items.length) {
      return res.status(400).json({ error: 'Dados do pedido incompletos' });
    }

    let totalAmount = 0;
    for (const item of items) {
      totalAmount += Number(item.price) * Number(item.quantity);
    }

    const orderId = `TAT-${Math.floor(100000 + Math.random() * 900000)}`;
    const trackingCode = `BR-TATA-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;

    const insertOrder = db.prepare(`
      INSERT INTO orders (id, customer_name, customer_email, customer_phone, shipping_address, payment_method, total_amount, tracking_code, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'recebido')
    `);

    const insertItem = db.prepare(`
      INSERT INTO order_items (order_id, product_id, product_name, custom_name, price, quantity)
      VALUES (?, ?, ?, ?, ?, ?)
    `);

    const insertHistory = db.prepare(`
      INSERT INTO order_status_history (order_id, status, note)
      VALUES (?, 'recebido', 'Pedido realizado com sucesso e pagamento verificado.')
    `);

    const transaction = db.transaction(() => {
      insertOrder.run(orderId, customer_name, customer_email, customer_phone || '', shipping_address, payment_method || 'pix', totalAmount, trackingCode);
      for (const item of items) {
        insertItem.run(orderId, item.product_id, item.product_name, item.custom_name || '', item.price, item.quantity);
      }
      insertHistory.run(orderId);
    });

    transaction();

    const createdOrder = db.prepare('SELECT * FROM orders WHERE id = ?').get(orderId);
    const orderItems = db.prepare('SELECT * FROM order_items WHERE order_id = ?').all(orderId);

    res.status(201).json({ ...createdOrder, items: orderItems });
  } catch (err) {
    res.status(500).json({ error: 'Erro ao criar pedido', details: err.message });
  }
});

// GET /api/orders (List all orders for Admin)
app.get('/api/orders', (req, res) => {
  try {
    const orders = db.prepare('SELECT * FROM orders ORDER BY created_at DESC').all();
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: 'Erro ao buscar pedidos', details: err.message });
  }
});

// GET /api/orders/user/:email (List customer orders)
app.get('/api/orders/user/:email', (req, res) => {
  try {
    const orders = db.prepare('SELECT * FROM orders WHERE customer_email = ? ORDER BY created_at DESC').all(req.params.email);
    const ordersWithItems = orders.map(order => {
      const items = db.prepare('SELECT * FROM order_items WHERE order_id = ?').all(order.id);
      const history = db.prepare('SELECT * FROM order_status_history WHERE order_id = ? ORDER BY created_at ASC').all(order.id);
      return { ...order, items, history };
    });
    res.json(ordersWithItems);
  } catch (err) {
    res.status(500).json({ error: 'Erro ao buscar histórico do cliente', details: err.message });
  }
});

// GET /api/orders/:id (Detail of specific order)
app.get('/api/orders/:id', (req, res) => {
  try {
    const order = db.prepare('SELECT * FROM orders WHERE id = ?').get(req.params.id);
    if (!order) {
      return res.status(404).json({ error: 'Pedido não encontrado' });
    }
    const items = db.prepare('SELECT * FROM order_items WHERE order_id = ?').all(order.id);
    const history = db.prepare('SELECT * FROM order_status_history WHERE order_id = ? ORDER BY created_at ASC').all(order.id);
    res.json({ ...order, items, history });
  } catch (err) {
    res.status(500).json({ error: 'Erro ao detalhar pedido', details: err.message });
  }
});

// PATCH /api/orders/:id/status (Advance Order Status with Strict Sequence Validation)
app.patch('/api/orders/:id/status', (req, res) => {
  try {
    const { status: newStatus, note } = req.body;
    const order = db.prepare('SELECT * FROM orders WHERE id = ?').get(req.params.id);

    if (!order) {
      return res.status(404).json({ error: 'Pedido não encontrado' });
    }

    if (!isValidStatusTransition(order.status, newStatus)) {
      return res.status(400).json({
        error: `Transição inválida! O status só pode avançar na sequência: recebido -> em separacao -> despachado -> entregue. Status atual: '${order.status}'`,
        current_status: order.status,
        attempted_status: newStatus
      });
    }

    db.prepare('UPDATE orders SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?').run(newStatus, order.id);
    db.prepare('INSERT INTO order_status_history (order_id, status, note) VALUES (?, ?, ?)').run(
      order.id, newStatus, note || `Status atualizado para ${newStatus}`
    );

    const updatedOrder = db.prepare('SELECT * FROM orders WHERE id = ?').get(order.id);
    const history = db.prepare('SELECT * FROM order_status_history WHERE order_id = ? ORDER BY created_at ASC').all(order.id);

    res.json({ ...updatedOrder, history });
  } catch (err) {
    res.status(500).json({ error: 'Erro ao atualizar status', details: err.message });
  }
});

// --- RETURN & EXCHANGE ROUTES ---
app.post('/api/returns', (req, res) => {
  try {
    const { order_id, customer_email, reason } = req.body;
    if (!order_id || !customer_email || !reason) {
      return res.status(400).json({ error: 'Campos obrigatórios ausentes' });
    }

    const stmt = db.prepare('INSERT INTO return_requests (order_id, customer_email, reason) VALUES (?, ?, ?)');
    const result = stmt.run(order_id, customer_email, reason);

    res.status(201).json({ id: result.lastInsertRowid, order_id, customer_email, reason, status: 'pending' });
  } catch (err) {
    res.status(500).json({ error: 'Erro ao abrir solicitação de troca', details: err.message });
  }
});

app.get('/api/returns', (req, res) => {
  try {
    const requests = db.prepare('SELECT * FROM return_requests ORDER BY created_at DESC').all();
    res.json(requests);
  } catch (err) {
    res.status(500).json({ error: 'Erro ao listar trocas', details: err.message });
  }
});

// --- PARTNER STORE ROUTES ---
app.post('/api/partners', (req, res) => {
  try {
    const { store_name, contact_name, email, phone, city_state, notes } = req.body;
    if (!store_name || !contact_name || !email || !phone || !city_state) {
      return res.status(400).json({ error: 'Por favor, preencha todos os campos obrigatórios' });
    }

    const stmt = db.prepare('INSERT INTO partner_applications (store_name, contact_name, email, phone, city_state, notes) VALUES (?, ?, ?, ?, ?, ?)');
    const result = stmt.run(store_name, contact_name, email, phone, city_state, notes || '');

    res.status(201).json({ id: result.lastInsertRowid, store_name, status: 'pending' });
  } catch (err) {
    res.status(500).json({ error: 'Erro ao enviar cadastro de parceiro', details: err.message });
  }
});

app.get('/api/partners', (req, res) => {
  try {
    const applications = db.prepare('SELECT * FROM partner_applications ORDER BY created_at DESC').all();
    res.json(applications);
  } catch (err) {
    res.status(500).json({ error: 'Erro ao listar parceiros', details: err.message });
  }
});

// --- STATIC ASSETS & FRONTEND SERVING ---
const distPath = path.join(__dirname, '../dist');

if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));
  app.get('*', (req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    const url = `http://localhost:${PORT}`;
    console.log(`\n==================================================`);
    console.log(`🚀 Servidor "O Mundo do Tatá" ativo!`);
    console.log(`🌐 ABRA O SITE NO NAVEGADOR EM: ${url}`);
    console.log(`==================================================\n`);

    // Automatically open browser on Windows/Mac/Linux
    const startCmd = process.platform === 'win32' ? `start ${url}` :
                     process.platform === 'darwin' ? `open ${url}` : `xdg-open ${url}`;
    exec(startCmd, (err) => {
      // Ignore if browser fails to open automatically
    });
  });
}

export default app;
