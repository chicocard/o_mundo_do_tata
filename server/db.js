import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbPath = path.join(__dirname, 'tata_database.db');
const db = new Database(dbPath);

// Enable WAL mode for performance
db.pragma('journal_mode = WAL');

export function initDatabase() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      slug TEXT UNIQUE NOT NULL,
      category TEXT NOT NULL,
      price REAL NOT NULL,
      age_range TEXT NOT NULL,
      description TEXT NOT NULL,
      artist_credit TEXT,
      image_url TEXT NOT NULL,
      stock INTEGER DEFAULT 50,
      is_featured INTEGER DEFAULT 0,
      customizable INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS orders (
      id TEXT PRIMARY KEY,
      customer_name TEXT NOT NULL,
      customer_email TEXT NOT NULL,
      customer_phone TEXT NOT NULL,
      shipping_address TEXT NOT NULL,
      payment_method TEXT NOT NULL,
      payment_status TEXT DEFAULT 'approved',
      status TEXT DEFAULT 'recebido',
      total_amount REAL NOT NULL,
      tracking_code TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS order_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      order_id TEXT NOT NULL,
      product_id INTEGER NOT NULL,
      product_name TEXT NOT NULL,
      custom_name TEXT,
      price REAL NOT NULL,
      quantity INTEGER NOT NULL,
      FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS order_status_history (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      order_id TEXT NOT NULL,
      status TEXT NOT NULL,
      note TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS return_requests (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      order_id TEXT NOT NULL,
      customer_email TEXT NOT NULL,
      reason TEXT NOT NULL,
      status TEXT DEFAULT 'pending',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS partner_applications (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      store_name TEXT NOT NULL,
      contact_name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      city_state TEXT NOT NULL,
      notes TEXT,
      status TEXT DEFAULT 'pending',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  // Seed catalog if products table is empty
  const count = db.prepare('SELECT COUNT(*) as cnt FROM products').get().cnt;
  if (count === 0) {
    seedProducts();
  }
}

function seedProducts() {
  const insertProduct = db.prepare(`
    INSERT INTO products (name, slug, category, price, age_range, description, artist_credit, image_url, stock, is_featured, customizable)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const initialProducts = [
    // --- CATEGORIA 1: ETIQUETAS AUTORAIS (TATÁ & TURMINHA 8-10 ANOS) ---
    {
      name: 'Cartela Dinossauros Cientistas no Espaço',
      slug: 'cartela-dinossauros-cientistas',
      category: 'etiquetas_autorais',
      price: 9.90,
      age_range: '8-10 anos',
      description: 'Etiquetas autoadesivas impermeáveis com T-Rex astrônomo e Tricerátops com tubo de ensaio. Desenhado originalmente por Otaviano e seus colegas!',
      artist_credit: 'Ilustrado por Tatá (9 anos) & Leo (8 anos)',
      image_url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80',
      stock: 100,
      is_featured: 1,
      customizable: 1
    },
    {
      name: 'Cartela Robôs de Sucata & Inventos Secreto',
      slug: 'cartela-robos-de-sucata',
      category: 'etiquetas_autorais',
      price: 8.90,
      age_range: '8-10 anos',
      description: 'Super robôs pintados à mão pela turminha com peças vintage, antenas de mola e lasers amigáveis para identificar cadernos e lápis.',
      artist_credit: 'Ilustrado por Tatá (9 anos) & Bernardo (9 anos)',
      image_url: 'https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&w=600&q=80',
      stock: 85,
      is_featured: 1,
      customizable: 1
    },
    {
      name: 'Cartela Poções Mágicas Científicas & Elementos',
      slug: 'cartela-pocoes-magicas-cientificas',
      category: 'etiquetas_autorais',
      price: 7.90,
      age_range: '8-10 anos',
      description: 'Erlenmeyers borbulhantes, moléculas sorridentes e fórmulas secretas de diversão pura! Resistentes à água e micro-ondas.',
      artist_credit: 'Ilustrado por Tatá (9 anos) & Sofia (10 anos)',
      image_url: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=600&q=80',
      stock: 120,
      is_featured: 1,
      customizable: 1
    },
    {
      name: 'Cartela Monstros dos Games & Matemática',
      slug: 'cartela-monstros-dos-games',
      category: 'etiquetas_autorais',
      price: 6.90,
      age_range: '8-10 anos',
      description: 'Personagens pixelados e monstrinhos geométricos pintados pelas crianças para deixar o material escolar muito mais radical.',
      artist_credit: 'Ilustrado por Turminha do Tatá (8-10 anos)',
      image_url: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=600&q=80',
      stock: 90,
      is_featured: 0,
      customizable: 1
    },
    {
      name: 'Kit Super Completo Etiquetas do Tatá (3 Cartelas)',
      slug: 'kit-super-completo-etiquetas-tata',
      category: 'etiquetas_autorais',
      price: 19.90,
      age_range: 'Todas as idades',
      description: 'Combo promocional com 3 cartelas completas (Espaço, Robôs e Ciência) + 1 sticker holográfico especial do logo do Tatá!',
      artist_credit: 'Criado por Tatá e toda a Turma da Escola',
      image_url: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=600&q=80',
      stock: 60,
      is_featured: 1,
      customizable: 1
    },

    // --- CATEGORIA 2: BRINQUEDOS QUE VIRAM FEBRE ---
    {
      name: 'Spinner Galáctico Órbita de Mercúrio',
      slug: 'spinner-galactico-orbita',
      category: 'brinquedos_febre',
      price: 24.90,
      age_range: '6+ anos',
      description: 'Fidget spinner magnético com rolamento de cerâmica ultra silencioso que gira por até 4 minutos imitando as órbitas dos planetas.',
      artist_credit: null,
      image_url: 'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=600&q=80',
      stock: 45,
      is_featured: 1,
      customizable: 0
    },
    {
      name: 'Pop-It Científico Tabela Periódica Fidget',
      slug: 'pop-it-tabela-periodica',
      category: 'brinquedos_febre',
      price: 18.90,
      age_range: '5+ anos',
      description: 'O brinquedo sensorial Pop-It em formato de elementos químicos! Perfeito para relaxar enquanto memoriza os símbolos da ciência.',
      artist_credit: null,
      image_url: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=600&q=80',
      stock: 75,
      is_featured: 0,
      customizable: 0
    },
    {
      name: 'Cubo Mágico Antiestresse Velocidade Pro',
      slug: 'cubo-magico-velocidade-pro',
      category: 'brinquedos_febre',
      price: 29.90,
      age_range: '7+ anos',
      description: 'Cubo mágico 3x3 com mola ajustável e corte de quinas suave. Desenvolve o raciocínio lógico e concentração.',
      artist_credit: null,
      image_url: 'https://images.unsplash.com/photo-1591994843349-f415893b3a6b?auto=format&fit=crop&w=600&q=80',
      stock: 50,
      is_featured: 1,
      customizable: 0
    },
    {
      name: 'Mola Maluca Neon Cósmica Gigante',
      slug: 'mola-maluca-neon-cosmica',
      category: 'brinquedos_febre',
      price: 14.90,
      age_range: '4+ anos',
      description: 'Mola arco-íris neon com efeito fosforescente que brilha no escuro. Clássico divertido que nunca sai de moda.',
      artist_credit: null,
      image_url: 'https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?auto=format&fit=crop&w=600&q=80',
      stock: 80,
      is_featured: 0,
      customizable: 0
    },

    // --- CATEGORIA 3: BRINQUEDOS EDUCATIVOS E CIENTÍFICOS ---
    {
      name: 'Kit Mini Químico: Vulcão Efervescente DIY',
      slug: 'kit-mini-quimico-vulcao',
      category: 'brinquedos_educativos',
      price: 34.90,
      age_range: '8+ anos',
      description: 'Aprenda reações ácido-base montando seu próprio vulcão que efervesce de verdade! Acompanha óculos de proteção e pigmentos.',
      artist_credit: null,
      image_url: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=600&q=80',
      stock: 30,
      is_featured: 1,
      customizable: 0
    },
    {
      name: 'Lanterna Projetora do Sistema Solar (24 Slidess)',
      slug: 'lanterna-projetora-sistema-solar',
      category: 'brinquedos_educativos',
      price: 39.90,
      age_range: '5+ anos',
      description: 'Transforme o teto do quarto em um planetário! Projeta 24 fotos incríveis de planetas, galáxias e astronautas da NASA.',
      artist_credit: null,
      image_url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80',
      stock: 40,
      is_featured: 1,
      customizable: 0
    },
    {
      name: 'Prisma Óptico de Vidro Newton (Decompõe a Luz)',
      slug: 'prisma-optico-vidro-newton',
      category: 'brinquedos_educativos',
      price: 27.90,
      age_range: '7+ anos',
      description: 'Faça arco-íris reais em qualquer lugar! Prisma triangular de cristal para explorar a refração da luz como Isaac Newton.',
      artist_credit: null,
      image_url: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=600&q=80',
      stock: 35,
      is_featured: 0,
      customizable: 0
    },
    {
      name: 'Lupa Científica de Bolso com LED 10x',
      slug: 'lupa-cientifica-bolso-led',
      category: 'brinquedos_educativos',
      price: 22.90,
      age_range: '6+ anos',
      description: 'Explore folhas, insetos e pequenas estruturas da natureza com iluminação LED bright. Compacta e resistente.',
      artist_credit: null,
      image_url: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80',
      stock: 65,
      is_featured: 0,
      customizable: 0
    }
  ];

  for (const prod of initialProducts) {
    insertProduct.run(
      prod.name, prod.slug, prod.category, prod.price, prod.age_range,
      prod.description, prod.artist_credit, prod.image_url, prod.stock,
      prod.is_featured, prod.customizable
    );
  }
}

export default db;
