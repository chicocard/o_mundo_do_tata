import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import OrderTracker from '../components/OrderTracker';
import { Package, RefreshCw, Mail, AlertCircle, CheckCircle2 } from 'lucide-react';

export default function CustomerDashboard() {
  const { user, loginWithEmail } = useAuth();
  const { addToast } = useToast();
  const [emailInput, setEmailInput] = useState(user?.email || '');
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  // Return request modal state
  const [selectedOrderForReturn, setSelectedOrderForReturn] = useState(null);
  const [returnReason, setReturnReason] = useState('');

  const fetchUserOrders = (email) => {
    if (!email) return;
    setLoading(true);
    fetch(`/api/orders/user/${encodeURIComponent(email)}`)
      .then(res => res.json())
      .then(data => {
        setOrders(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  };

  useEffect(() => {
    if (user?.email) {
      fetchUserOrders(user.email);
    }
  }, [user]);

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    loginWithEmail(emailInput);
    fetchUserOrders(emailInput);
    addToast(`Acessando pedidos da conta ${emailInput}`);
  };

  const handleOpenReturnModal = (order) => {
    setSelectedOrderForReturn(order);
    setReturnReason('');
  };

  const handleSubmitReturn = async (e) => {
    e.preventDefault();
    if (!selectedOrderForReturn || !returnReason) return;

    try {
      const res = await fetch('/api/returns', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          order_id: selectedOrderForReturn.id,
          customer_email: user.email,
          reason: returnReason
        })
      });

      if (res.ok) {
        addToast('Solicitação de troca enviada com sucesso! Analisaremos em até 48h.');
        setSelectedOrderForReturn(null);
      } else {
        addToast('Erro ao enviar solicitação de troca', 'error');
      }
    } catch (err) {
      console.error(err);
      addToast('Erro ao enviar solicitação de troca', 'error');
    }
  };

  return (
    <div className="container" style={{ padding: '3.5rem 1.5rem', maxWidth: '900px' }}>
      <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>
          Painel do Cliente & Rastreamento 📦
        </h1>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '1.05rem' }}>
          Acompanhe o status de entrega dos seus pedidos em tempo real ou solicite trocas.
        </p>
      </div>

      {/* Account Login Bar */}
      <form onSubmit={handleLoginSubmit} className="glass-card" style={{ padding: '1.25rem', marginBottom: '2.5rem', display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
        <Mail size={20} color="#118AB2" />
        <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>Verificar Pedidos pelo E-mail:</span>
        <input
          type="email"
          required
          value={emailInput}
          onChange={e => setEmailInput(e.target.value)}
          placeholder="Seu e-mail cadastrado"
          style={{ flexGrow: 1, minWidth: '220px', padding: '8px 14px', borderRadius: '10px', border: '1px solid #CBD5E1' }}
        />
        <button type="submit" className="btn btn-primary" style={{ padding: '0.55rem 1.25rem', fontSize: '0.88rem' }}>
          Consultar Pedidos
        </button>
      </form>

      {/* Orders History List */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: '3rem 0' }}>
          <img src="/assets/favicon.svg" className="animate-spin-slow" style={{ width: '40px', height: '40px' }} alt="Carregando" />
        </div>
      ) : orders.length === 0 ? (
        <div className="glass-card" style={{ padding: '3rem', textAlign: 'center', color: '#64748B' }}>
          <Package size={48} color="#94A3B8" style={{ marginBottom: '1rem' }} />
          <h3 style={{ fontFamily: 'Fredoka, sans-serif' }}>Nenhum pedido encontrado para este e-mail</h3>
          <p style={{ fontSize: '0.9rem', marginTop: '0.4rem' }}>Fez uma compra recentemente? Certifique-se de que digitou o mesmo e-mail usado no checkout.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {orders.map(order => (
            <div key={order.id} className="glass-card" style={{ padding: '2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                <div>
                  <span style={{ fontSize: '0.8rem', color: '#64748B' }}>Pedido #{order.id}</span>
                  <div style={{ fontSize: '0.85rem', color: '#118AB2', fontWeight: 600 }}>
                    Realizado em {new Date(order.created_at).toLocaleDateString('pt-BR')}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                  <span style={{ fontSize: '1.2rem', fontWeight: 800, color: '#06D6A0', fontFamily: 'Fredoka, sans-serif' }}>
                    R$ {Number(order.total_amount).toFixed(2).replace('.', ',')}
                  </span>
                  <button
                    onClick={() => handleOpenReturnModal(order)}
                    style={{
                      background: 'none',
                      border: '1px solid #FF6B6B',
                      color: '#FF6B6B',
                      borderRadius: '999px',
                      padding: '4px 12px',
                      fontSize: '0.78rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px'
                    }}
                  >
                    <RefreshCw size={12} /> Solicitar Troca
                  </button>
                </div>
              </div>

              {/* Order Tracker Timeline */}
              <OrderTracker status={order.status} trackingCode={order.tracking_code} />

              {/* Items Summary */}
              <div style={{ marginTop: '1.5rem', borderTop: '1px solid #E2E8F0', paddingTop: '1rem' }}>
                <h5 style={{ fontSize: '0.88rem', color: '#64748B', marginBottom: '0.5rem' }}>Itens do Pedido:</h5>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  {order.items?.map((item, idx) => (
                    <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem' }}>
                      <span>
                        {item.quantity}x <strong>{item.product_name}</strong>
                        {item.custom_name && <span style={{ color: '#8338EC' }}> (Nome: {item.custom_name})</span>}
                      </span>
                      <span style={{ fontWeight: 700 }}>R$ {(item.price * item.quantity).toFixed(2).replace('.', ',')}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Return Request Modal */}
      {selectedOrderForReturn && (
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
          <div className="glass-card" style={{ maxWidth: '500px', width: '100%', padding: '2rem' }}>
            <h3 style={{ fontFamily: 'Fredoka, sans-serif', fontSize: '1.3rem', marginBottom: '0.5rem' }}>
              Solicitar Troca/Devolução (Pedido #{selectedOrderForReturn.id})
            </h3>
            <p style={{ fontSize: '0.88rem', color: '#64748B', marginBottom: '1.25rem' }}>
              Por favor, informe o motivo da troca. Responderemos com as instruções de envio em seu e-mail.
            </p>

            <form onSubmit={handleSubmitReturn}>
              <textarea
                required
                rows={4}
                value={returnReason}
                onChange={e => setReturnReason(e.target.value)}
                placeholder="Descreva o motivo (ex: item danificado, defeito de fabricação, tamanho)"
                style={{ width: '100%', padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', marginBottom: '1.5rem' }}
              />

              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                <button type="button" onClick={() => setSelectedOrderForReturn(null)} className="btn btn-outline">
                  Cancelar
                </button>
                <button type="submit" className="btn btn-accent">
                  Enviar Solicitação
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
