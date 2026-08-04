import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { LayoutDashboard, Package, ArrowRight, Plus, RefreshCw, Store, AlertTriangle, ShieldCheck, CheckCircle2 } from 'lucide-react';

const VALID_STATUS_SEQUENCE = ['recebido', 'em separacao', 'despachado', 'entregue'];

export default function AdminDashboard() {
  const { isAdmin, toggleAdminMode } = useAuth();
  const { addToast } = useToast();

  const [activeTab, setActiveTab] = useState('orders'); // 'orders', 'products', 'returns', 'partners'

  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [returns, setReturns] = useState([]);
  const [partners, setPartners] = useState([]);

  // New product form modal state
  const [showProductModal, setShowProductModal] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: '',
    slug: '',
    category: 'etiquetas_autorais',
    price: 9.90,
    age_range: '8-10 anos',
    description: '',
    artist_credit: 'Ilustrado pelo Tatá (9 anos) & Turminha',
    image_url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80',
    stock: 50,
    is_featured: 0,
    customizable: 1
  });

  const loadData = () => {
    fetch('/api/orders')
      .then(res => res.json())
      .then(data => setOrders(data))
      .catch(err => console.error(err));

    fetch('/api/products')
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error(err));

    fetch('/api/returns')
      .then(res => res.json())
      .then(data => setReturns(data))
      .catch(err => console.error(err));

    fetch('/api/partners')
      .then(res => res.json())
      .then(data => setPartners(data))
      .catch(err => console.error(err));
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleAdvanceStatus = async (orderId, currentStatus) => {
    const currentIdx = VALID_STATUS_SEQUENCE.indexOf(currentStatus);
    if (currentIdx === -1 || currentIdx >= VALID_STATUS_SEQUENCE.length - 1) {
      addToast('Este pedido já está no status final (Entregue)', 'error');
      return;
    }

    const nextStatus = VALID_STATUS_SEQUENCE[currentIdx + 1];

    try {
      const res = await fetch(`/api/orders/${orderId}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: nextStatus,
          note: `Status avançado no painel administrativo para ${nextStatus}`
        })
      });

      const data = await res.json();
      if (res.ok) {
        addToast(`Status do pedido #${orderId} atualizado para '${nextStatus}'! 🚀`);
        loadData();
      } else {
        addToast(data.error || 'Erro ao avançar status', 'error');
      }
    } catch (err) {
      console.error(err);
      addToast('Erro ao atualizar status', 'error');
    }
  };

  const handleCreateProduct = async (e) => {
    e.preventDefault();

    if (Number(newProduct.price) > 40.00) {
      addToast('Preço Inválido! Nenhum produto no catálogo pode custar mais de R$ 40,00', 'error');
      return;
    }

    try {
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newProduct)
      });

      const data = await res.json();
      if (res.ok) {
        addToast(`Produto "${data.name}" cadastrado com sucesso!`);
        setShowProductModal(false);
        loadData();
      } else {
        addToast(data.error || 'Erro ao criar produto', 'error');
      }
    } catch (err) {
      console.error(err);
      addToast('Erro de comunicação ao criar produto', 'error');
    }
  };

  if (!isAdmin) {
    return (
      <div className="container" style={{ padding: '5rem 0', textAlign: 'center' }}>
        <AlertTriangle size={56} color="#FF6B6B" style={{ marginBottom: '1rem' }} />
        <h2>Painel Administrativo Restrito</h2>
        <p style={{ color: '#64748B', margin: '1rem 0' }}>Você precisa ativar o Modo Admin no topo do site para visualizar esta página.</p>
        <button onClick={toggleAdminMode} className="btn btn-primary">Ativar Modo Admin Agora</button>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '3.5rem 1.5rem' }}>
      {/* Admin Title Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div className="badge badge-fever" style={{ marginBottom: '0.5rem' }}>
            <LayoutDashboard size={14} /> Painel Administrativo do Tatá
          </div>
          <h1 style={{ fontSize: '2.4rem' }}>Gestão da Loja & Pedidos</h1>
        </div>

        <button onClick={toggleAdminMode} className="btn btn-outline" style={{ fontSize: '0.88rem' }}>
          Sair do Modo Admin
        </button>
      </div>

      {/* Tabs Row */}
      <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
        <button onClick={() => setActiveTab('orders')} className={`btn ${activeTab === 'orders' ? 'btn-primary' : 'btn-outline'}`} style={{ fontSize: '0.9rem' }}>
          <Package size={16} /> Pedidos ({orders.length})
        </button>
        <button onClick={() => setActiveTab('products')} className={`btn ${activeTab === 'products' ? 'btn-primary' : 'btn-outline'}`} style={{ fontSize: '0.9rem' }}>
          <Plus size={16} /> Produtos do Catálogo ({products.length})
        </button>
        <button onClick={() => setActiveTab('returns')} className={`btn ${activeTab === 'returns' ? 'btn-primary' : 'btn-outline'}`} style={{ fontSize: '0.9rem' }}>
          <RefreshCw size={16} /> Trocas & Devoluções ({returns.length})
        </button>
        <button onClick={() => setActiveTab('partners')} className={`btn ${activeTab === 'partners' ? 'btn-primary' : 'btn-outline'}`} style={{ fontSize: '0.9rem' }}>
          <Store size={16} /> Lojas Parceiras ({partners.length})
        </button>
      </div>

      {/* ORDERS TAB */}
      {activeTab === 'orders' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {orders.map(order => {
            const currentIdx = VALID_STATUS_SEQUENCE.indexOf(order.status);
            const nextStatus = currentIdx < VALID_STATUS_SEQUENCE.length - 1 ? VALID_STATUS_SEQUENCE[currentIdx + 1] : null;

            return (
              <div key={order.id} className="glass-card" style={{ padding: '1.5rem', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
                <div>
                  <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', marginBottom: '4px' }}>
                    <span style={{ fontFamily: 'Fredoka, sans-serif', fontSize: '1.1rem', fontWeight: 700 }}>#{order.id}</span>
                    <span style={{ fontSize: '0.8rem', background: '#FFD166', color: '#1B1B3A', padding: '2px 8px', borderRadius: '999px', fontWeight: 700 }}>
                      Status: {order.status}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.88rem', color: '#64748B' }}>
                    Cliente: <strong>{order.customer_name}</strong> ({order.customer_email})
                  </div>
                  <div style={{ fontSize: '0.82rem', color: '#94A3B8' }}>
                    Endereço: {order.shipping_address}
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <span style={{ fontSize: '1.2rem', fontWeight: 800, color: '#06D6A0', fontFamily: 'Fredoka, sans-serif' }}>
                    R$ {Number(order.total_amount).toFixed(2).replace('.', ',')}
                  </span>

                  {nextStatus ? (
                    <button
                      onClick={() => handleAdvanceStatus(order.id, order.status)}
                      className="btn btn-accent"
                      style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}
                    >
                      <span>Avançar para '{nextStatus}'</span>
                      <ArrowRight size={14} />
                    </button>
                  ) : (
                    <span style={{ fontSize: '0.85rem', color: '#06D6A0', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <CheckCircle2 size={16} /> Entregue
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* PRODUCTS TAB */}
      {activeTab === 'products' && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <div style={{ fontSize: '0.9rem', color: '#118AB2', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '4px' }}>
              <ShieldCheck size={18} /> Regra Ativa: Todos os produtos estritamente até R$ 40,00
            </div>
            <button onClick={() => setShowProductModal(true)} className="btn btn-primary">
              <Plus size={16} /> Cadastrar Novo Produto
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1.5rem' }}>
            {products.map(prod => (
              <div key={prod.id} className="glass-card" style={{ padding: '1.25rem' }}>
                <img src={prod.image_url} alt={prod.name} style={{ width: '100%', height: '160px', objectFit: 'cover', borderRadius: '12px', marginBottom: '0.75rem' }} />
                <h4 style={{ fontSize: '1rem', lineHeight: 1.2, marginBottom: '4px' }}>{prod.name}</h4>
                <div style={{ fontSize: '0.8rem', color: '#64748B', marginBottom: '8px' }}>Categoria: {prod.category}</div>
                <div style={{ fontSize: '1.15rem', fontWeight: 800, color: '#06D6A0', fontFamily: 'Fredoka, sans-serif' }}>
                  R$ {Number(prod.price).toFixed(2).replace('.', ',')}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* RETURNS TAB */}
      {activeTab === 'returns' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {returns.length === 0 ? (
            <p style={{ color: '#64748B' }}>Nenhuma solicitação de troca pendente.</p>
          ) : (
            returns.map(ret => (
              <div key={ret.id} className="glass-card" style={{ padding: '1.25rem' }}>
                <div style={{ fontWeight: 700, marginBottom: '4px' }}>Solicitação #{ret.id} para Pedido #{ret.order_id}</div>
                <div style={{ fontSize: '0.88rem', color: '#64748B' }}>Cliente: {ret.customer_email}</div>
                <div style={{ fontSize: '0.9rem', marginTop: '6px', background: '#F8FAFC', padding: '8px', borderRadius: '8px' }}>
                  Motivo: {ret.reason}
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* PARTNERS TAB */}
      {activeTab === 'partners' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {partners.length === 0 ? (
            <p style={{ color: '#64748B' }}>Nenhum cadastro de loja parceira pendente.</p>
          ) : (
            partners.map(part => (
              <div key={part.id} className="glass-card" style={{ padding: '1.25rem' }}>
                <h4 style={{ fontSize: '1.1rem', marginBottom: '4px' }}>{part.store_name} ({part.city_state})</h4>
                <div style={{ fontSize: '0.88rem', color: '#64748B' }}>Contato: {part.contact_name} | {part.email} | {part.phone}</div>
                {part.notes && <div style={{ fontSize: '0.85rem', color: '#475569', marginTop: '6px' }}>Notas: {part.notes}</div>}
              </div>
            ))
          )}
        </div>
      )}

      {/* CREATE PRODUCT MODAL WITH MAX PRICE <= R$ 40 VALIDATION */}
      {showProductModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          backgroundColor: 'rgba(0,0,0,0.6)',
          zIndex: 9999,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1rem'
        }}>
          <div className="glass-card" style={{ maxWidth: '600px', width: '100%', padding: '2rem', maxHeight: '90vh', overflowY: 'auto' }}>
            <h3 style={{ fontFamily: 'Fredoka, sans-serif', fontSize: '1.4rem', marginBottom: '1rem' }}>
              Cadastrar Novo Produto (Máximo R$ 40,00)
            </h3>

            <form onSubmit={handleCreateProduct}>
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: 700, display: 'block', marginBottom: '4px' }}>Nome do Produto:</label>
                <input type="text" required value={newProduct.name} onChange={e => setNewProduct({ ...newProduct, name: e.target.value, slug: e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '-') })} style={{ width: '100%', padding: '8px 12px', borderRadius: '8px', border: '1px solid #CBD5E1' }} />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                <div>
                  <label style={{ fontSize: '0.85rem', fontWeight: 700, display: 'block', marginBottom: '4px' }}>Categoria:</label>
                  <select value={newProduct.category} onChange={e => setNewProduct({ ...newProduct, category: e.target.value })} style={{ width: '100%', padding: '8px 12px', borderRadius: '8px', border: '1px solid #CBD5E1' }}>
                    <option value="etiquetas_autorais">Etiquetas Autorais (Tatá & Amigos)</option>
                    <option value="brinquedos_febre">Brinquedos que Viram Febre</option>
                    <option value="brinquedos_educativos">Brinquedos Educativos e Científicos</option>
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: '0.85rem', fontWeight: 700, display: 'block', marginBottom: '4px' }}>Preço (Máx R$ 40.00):</label>
                  <input type="number" step="0.01" max="40.00" required value={newProduct.price} onChange={e => setNewProduct({ ...newProduct, price: parseFloat(e.target.value) })} style={{ width: '100%', padding: '8px 12px', borderRadius: '8px', border: '1px solid #CBD5E1' }} />
                </div>
              </div>

              <div style={{ marginBottom: '1rem' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: 700, display: 'block', marginBottom: '4px' }}>Crédito dos Artistas / Crianças:</label>
                <input type="text" value={newProduct.artist_credit} onChange={e => setNewProduct({ ...newProduct, artist_credit: e.target.value })} style={{ width: '100%', padding: '8px 12px', borderRadius: '8px', border: '1px solid #CBD5E1' }} />
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: 700, display: 'block', marginBottom: '4px' }}>Descrição:</label>
                <textarea rows={3} value={newProduct.description} onChange={e => setNewProduct({ ...newProduct, description: e.target.value })} style={{ width: '100%', padding: '8px 12px', borderRadius: '8px', border: '1px solid #CBD5E1' }} />
              </div>

              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                <button type="button" onClick={() => setShowProductModal(false)} className="btn btn-outline">Cancelar</button>
                <button type="submit" className="btn btn-primary">Cadastrar Produto</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
