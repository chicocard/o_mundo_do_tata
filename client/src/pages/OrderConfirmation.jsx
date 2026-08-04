import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle2, Package, Sparkles, ArrowRight, Truck } from 'lucide-react';
import confetti from 'canvas-confetti';
import OrderTracker from '../components/OrderTracker';

export default function OrderConfirmation() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    // Trigger confetti explosion on order confirmation
    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (e) {}

    fetch(`/api/orders/${id}`)
      .then(res => res.json())
      .then(data => setOrder(data))
      .catch(err => console.error(err));
  }, [id]);

  if (!order) {
    return (
      <div className="container" style={{ padding: '5rem 0', textAlign: 'center' }}>
        <img src="/assets/favicon.svg" className="animate-spin-slow" style={{ width: '48px', height: '48px' }} alt="Carregando" />
        <p style={{ marginTop: '1rem', color: '#64748B' }}>Carregando dados do pedido...</p>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '3rem 1.5rem', maxWidth: '800px' }}>
      <div className="glass-card" style={{ padding: '2.5rem', textAlign: 'center', marginBottom: '2rem' }}>
        <div style={{
          width: '72px',
          height: '72px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #06D6A0, #118AB2)',
          color: '#FFFFFF',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '1.25rem',
          boxShadow: 'var(--shadow-glow-cyan)'
        }}>
          <CheckCircle2 size={40} />
        </div>

        <h1 style={{ fontSize: '2.4rem', color: '#06D6A0', marginBottom: '0.5rem' }}>
          Pedido Confirmado com Sucesso! 🎉
        </h1>

        <p style={{ fontSize: '1.1rem', color: 'var(--color-text-muted)', marginBottom: '1.5rem' }}>
          Obrigado por comprar no <strong>O mundo do Tatá</strong>! Enviamos a confirmação para <strong>{order.customer_email}</strong>.
        </p>

        <div style={{
          background: 'var(--color-bg-light)',
          padding: '1rem 1.5rem',
          borderRadius: '16px',
          display: 'inline-flex',
          gap: '1.5rem',
          fontSize: '0.95rem',
          fontWeight: 700
        }}>
          <span>Código do Pedido: <strong style={{ color: '#118AB2' }}>{order.id}</strong></span>
          <span>•</span>
          <span>Status: <strong style={{ color: '#FFD166' }}>{order.status}</strong></span>
        </div>
      </div>

      {/* Live Order Status Tracker */}
      <div style={{ marginBottom: '2rem' }}>
        <OrderTracker status={order.status} trackingCode={order.tracking_code} />
      </div>

      {/* Action Buttons */}
      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
        <Link to={`/painel-cliente`} className="btn btn-primary">
          <Package size={18} /> Ver Meus Pedidos
        </Link>
        <Link to="/laboratorio-diy" className="btn btn-outline">
          <Sparkles size={18} /> Ver Experimentos DIY Enquanto Espera
        </Link>
      </div>
    </div>
  );
}
