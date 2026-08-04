import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingBag, QrCode, CreditCard, Lock, CheckCircle2, Truck, Copy, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export default function Checkout() {
  const { cart, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    customer_name: user?.name || '',
    customer_email: user?.email || '',
    customer_phone: '(11) 98765-4321',
    shipping_address: 'Rua da Ciência, 123 - Bairro do Tatá - São Paulo/SP - CEP 01234-567',
    payment_method: 'pix'
  });

  const [loading, setLoading] = useState(false);
  const [copiedPix, setCopiedPix] = useState(false);

  const pixKey = "00020126580014br.gov.bcb.pix0136tata-loja-pix-simulado-1234567890520400005303986540540.005802BR5920O MUNDO DO TATA LTDA6009SAO PAULO62070503***6304E2D1";

  const handleCopyPix = () => {
    navigator.clipboard.writeText(pixKey);
    setCopiedPix(true);
    addToast('Código Pix copia e cola copiado!');
    setTimeout(() => setCopiedPix(false), 3000);
  };

  const handleSubmitOrder = async (e) => {
    e.preventDefault();
    if (!cart.length) return;

    setLoading(true);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          items: cart.map(item => ({
            product_id: item.id,
            product_name: item.name,
            custom_name: item.customName || '',
            price: item.price,
            quantity: item.quantity
          }))
        })
      });

      const data = await res.json();
      if (res.ok) {
        clearCart();
        addToast('Pedido realizado com sucesso! 🎉');
        navigate(`/confirmacao-pedido/${data.id}`);
      } else {
        addToast(data.error || 'Erro ao processar pedido', 'error');
      }
    } catch (err) {
      console.error(err);
      addToast('Erro de conexão ao enviar pedido', 'error');
    } finally {
      setLoading(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="container" style={{ padding: '5rem 0', textAlign: 'center' }}>
        <h2>Seu carrinho está vazio!</h2>
        <p style={{ color: '#64748B', margin: '1rem 0' }}>Adicione produtos antes de ir para o checkout.</p>
        <button onClick={() => navigate('/catalogo')} className="btn btn-primary">Voltar ao Catálogo</button>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '3rem 1.5rem' }}>
      <h1 style={{ fontSize: '2.4rem', textAlign: 'center', marginBottom: '2.5rem' }}>
        Finalizar Pedido 🛒
      </h1>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '2.5rem' }}>
        {/* Form Column */}
        <div>
          <form onSubmit={handleSubmitOrder} className="glass-card" style={{ padding: '2rem' }}>
            <h3 style={{ fontFamily: 'Fredoka, sans-serif', fontSize: '1.3rem', marginBottom: '1.5rem', color: 'var(--color-text-dark)' }}>
              1. Dados de Entrega & Contato
            </h3>

            <div style={{ marginBottom: '1rem' }}>
              <label style={{ fontSize: '0.88rem', fontWeight: 700, display: 'block', marginBottom: '4px' }}>Nome Completo:</label>
              <input
                type="text"
                required
                value={form.customer_name}
                onChange={e => setForm({ ...form, customer_name: e.target.value })}
                style={{ width: '100%', padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1' }}
              />
            </div>

            <div style={{ marginBottom: '1rem' }}>
              <label style={{ fontSize: '0.88rem', fontWeight: 700, display: 'block', marginBottom: '4px' }}>E-mail para Receber Status:</label>
              <input
                type="email"
                required
                value={form.customer_email}
                onChange={e => setForm({ ...form, customer_email: e.target.value })}
                style={{ width: '100%', padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1' }}
              />
            </div>

            <div style={{ marginBottom: '1rem' }}>
              <label style={{ fontSize: '0.88rem', fontWeight: 700, display: 'block', marginBottom: '4px' }}>Telefone / WhatsApp:</label>
              <input
                type="text"
                required
                value={form.customer_phone}
                onChange={e => setForm({ ...form, customer_phone: e.target.value })}
                style={{ width: '100%', padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1' }}
              />
            </div>

            <div style={{ marginBottom: '1.75rem' }}>
              <label style={{ fontSize: '0.88rem', fontWeight: 700, display: 'block', marginBottom: '4px' }}>Endereço Completo de Entrega:</label>
              <textarea
                required
                rows={3}
                value={form.shipping_address}
                onChange={e => setForm({ ...form, shipping_address: e.target.value })}
                style={{ width: '100%', padding: '10px 14px', borderRadius: '12px', border: '1px solid #CBD5E1', resize: 'vertical' }}
              />
            </div>

            <h3 style={{ fontFamily: 'Fredoka, sans-serif', fontSize: '1.3rem', marginBottom: '1.25rem', color: 'var(--color-text-dark)' }}>
              2. Forma de Pagamento
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
              <button
                type="button"
                onClick={() => setForm({ ...form, payment_method: 'pix' })}
                style={{
                  padding: '1rem',
                  borderRadius: '16px',
                  border: form.payment_method === 'pix' ? '2px solid #06D6A0' : '1px solid #CBD5E1',
                  background: form.payment_method === 'pix' ? 'rgba(6, 214, 160, 0.1)' : 'transparent',
                  cursor: 'pointer',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                  color: form.payment_method === 'pix' ? '#06D6A0' : '#64748B'
                }}
              >
                <QrCode size={20} /> Pix (Instantâneo)
              </button>

              <button
                type="button"
                onClick={() => setForm({ ...form, payment_method: 'card' })}
                style={{
                  padding: '1rem',
                  borderRadius: '16px',
                  border: form.payment_method === 'card' ? '2px solid #118AB2' : '1px solid #CBD5E1',
                  background: form.payment_method === 'card' ? 'rgba(17, 138, 178, 0.1)' : 'transparent',
                  cursor: 'pointer',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                  color: form.payment_method === 'card' ? '#118AB2' : '#64748B'
                }}
              >
                <CreditCard size={20} /> Cartão de Crédito
              </button>
            </div>

            {/* Pix Simulator Display */}
            {form.payment_method === 'pix' ? (
              <div style={{ background: '#F8FAFC', padding: '1.25rem', borderRadius: '16px', border: '1px solid #E2E8F0', textAlign: 'center', marginBottom: '1.5rem' }}>
                <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#06D6A0', display: 'block', marginBottom: '8px' }}>
                  Aprovação imediata via QR Code Pix
                </span>
                <div style={{ background: '#FFFFFF', padding: '12px', display: 'inline-block', borderRadius: '12px', marginBottom: '10px' }}>
                  <img
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(pixKey)}`}
                    alt="Pix QR Code"
                    style={{ width: '150px', height: '150px' }}
                  />
                </div>
                <button
                  type="button"
                  onClick={handleCopyPix}
                  className="btn btn-outline"
                  style={{ width: '100%', fontSize: '0.88rem' }}
                >
                  {copiedPix ? <Check size={16} /> : <Copy size={16} />}
                  <span>{copiedPix ? 'Copiado!' : 'Copiar Código Pix Copia e Cola'}</span>
                </button>
              </div>
            ) : (
              <div style={{ background: '#F8FAFC', padding: '1.25rem', borderRadius: '16px', border: '1px solid #E2E8F0', marginBottom: '1.5rem' }}>
                <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#118AB2', display: 'block', marginBottom: '8px' }}>
                  Simulação Segura via Stripe (Cartão de Crédito)
                </span>
                <input type="text" placeholder="Número do Cartão (Simulação)" defaultValue="4242 4242 4242 4242" style={{ width: '100%', padding: '8px 12px', borderRadius: '8px', border: '1px solid #CBD5E1', marginBottom: '8px' }} />
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                  <input type="text" placeholder="MM/AA" defaultValue="12/28" style={{ padding: '8px 12px', borderRadius: '8px', border: '1px solid #CBD5E1' }} />
                  <input type="text" placeholder="CVC" defaultValue="123" style={{ padding: '8px 12px', borderRadius: '8px', border: '1px solid #CBD5E1' }} />
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn btn-accent"
              style={{ width: '100%', padding: '1rem', fontSize: '1.15rem' }}
            >
              <Lock size={20} />
              <span>{loading ? 'Processando...' : `Confirmar e Pagar R$ ${cartTotal.toFixed(2).replace('.', ',')}`}</span>
            </button>
          </form>
        </div>

        {/* Order Summary Column */}
        <div>
          <div className="glass-card" style={{ padding: '2rem' }}>
            <h3 style={{ fontFamily: 'Fredoka, sans-serif', fontSize: '1.3rem', marginBottom: '1.25rem', color: 'var(--color-text-dark)' }}>
              Resumo do Pedido ({cart.length} itens)
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
              {cart.map(item => (
                <div key={item.itemKey} style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <img src={item.image_url} alt={item.name} style={{ width: '56px', height: '56px', objectFit: 'cover', borderRadius: '10px' }} />
                  <div style={{ flexGrow: 1 }}>
                    <h5 style={{ fontSize: '0.9rem', lineHeight: 1.2 }}>{item.name}</h5>
                    {item.customName && <span style={{ fontSize: '0.75rem', color: '#8338EC' }}>Nome: {item.customName}</span>}
                    <span style={{ fontSize: '0.82rem', color: '#64748B', display: 'block' }}>Qtd: {item.quantity}x</span>
                  </div>
                  <span style={{ fontWeight: 800, color: '#06D6A0', fontSize: '0.95rem' }}>
                    R$ {(item.price * item.quantity).toFixed(2).replace('.', ',')}
                  </span>
                </div>
              ))}
            </div>

            <div style={{ borderTop: '1px solid #CBD5E1', paddingTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#64748B', fontSize: '0.9rem' }}>
                <span>Subtotal:</span>
                <span>R$ {cartTotal.toFixed(2).replace('.', ',')}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#06D6A0', fontSize: '0.9rem', fontWeight: 700 }}>
                <span>Frete:</span>
                <span>{cartTotal >= 50 ? 'GRÁTIS' : 'R$ 9,90'}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.3rem', fontWeight: 800, fontFamily: 'Fredoka, sans-serif', color: 'var(--color-text-dark)', marginTop: '0.5rem' }}>
                <span>Total:</span>
                <span style={{ color: '#06D6A0' }}>
                  R$ {(cartTotal + (cartTotal >= 50 ? 0 : 9.90)).toFixed(2).replace('.', ',')}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
