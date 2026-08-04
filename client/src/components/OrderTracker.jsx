import React from 'react';
import { Package, Clock, Truck, CheckCircle2 } from 'lucide-react';

const STEPS = [
  { key: 'recebido', label: 'Recebido', icon: Clock, desc: 'Pedido e pagamento confirmados' },
  { key: 'em separacao', label: 'Em Separação', icon: Package, desc: 'Separando e embalando com carinho' },
  { key: 'despachado', label: 'Despachado', icon: Truck, desc: 'A caminho com código de rastreio' },
  { key: 'entregue', label: 'Entregue', icon: CheckCircle2, desc: 'Entregue no endereço' }
];

export default function OrderTracker({ status, trackingCode }) {
  const currentIdx = STEPS.findIndex(s => s.key === status);

  return (
    <div style={{
      background: 'var(--color-card-light)',
      borderRadius: '20px',
      padding: '1.75rem',
      border: '1px solid var(--color-border-light)',
      boxShadow: 'var(--shadow-sm)'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '0.5rem' }}>
        <div>
          <h4 style={{ fontFamily: 'Fredoka, sans-serif', fontSize: '1.2rem', color: 'var(--color-text-dark)' }}>
            Status da Entrega
          </h4>
          {trackingCode && (
            <span style={{ fontSize: '0.85rem', color: '#118AB2', fontWeight: 600 }}>
              Código de Rastreio: <strong>{trackingCode}</strong>
            </span>
          )}
        </div>
        <div className="badge badge-science">
          Etapa {currentIdx + 1} de 4
        </div>
      </div>

      {/* Steps Visual Progress Line */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '0.5rem',
        position: 'relative'
      }}>
        {STEPS.map((step, idx) => {
          const isDone = idx <= currentIdx;
          const isCurrent = idx === currentIdx;
          const StepIcon = step.icon;

          return (
            <div key={step.key} style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              position: 'relative'
            }}>
              {/* Icon Circle */}
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '50%',
                backgroundColor: isDone ? (isCurrent ? '#FFD166' : '#06D6A0') : '#E2E8F0',
                color: isDone ? (isCurrent ? '#1B1B3A' : '#FFFFFF') : '#94A3B8',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '0.6rem',
                boxShadow: isCurrent ? '0 0 16px rgba(255, 209, 102, 0.6)' : 'none',
                transition: 'all 0.3s ease',
                zIndex: 2
              }}>
                <StepIcon size={22} />
              </div>

              {/* Title */}
              <span style={{
                fontSize: '0.88rem',
                fontWeight: isCurrent ? 800 : isDone ? 700 : 500,
                color: isDone ? 'var(--color-text-dark)' : '#94A3B8',
                marginBottom: '2px'
              }}>
                {step.label}
              </span>

              {/* Description */}
              <span style={{ fontSize: '0.72rem', color: '#64748B', maxWidth: '120px' }}>
                {step.desc}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
