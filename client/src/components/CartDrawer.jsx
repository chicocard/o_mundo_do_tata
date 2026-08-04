import React from 'react';
import { Link } from 'react-router-dom';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, Truck, Sparkles } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function CartDrawer() {
  const { cart, removeFromCart, updateQuantity, cartTotal, isCartOpen, setIsCartOpen, clearCart } = useCart();

  if (!isCartOpen) return null;

  const freeShippingThreshold = 50.00;
  const progressPercent = Math.min(100, (cartTotal / freeShippingThreshold) * 100);
  const remainingForFreeShipping = freeShippingThreshold - cartTotal;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      zIndex: 2000,
      backgroundColor: 'rgba(15, 23, 42, 0.65)',
      backdropFilter: 'blur(4px)',
      display: 'flex',
      justifyContent: 'flex-end',
      animation: 'fadeIn 0.2s ease-out'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '440px',
        height: '100%',
        backgroundColor: 'var(--color-card-light)',
        boxShadow: '-10px 0 30px rgba(0,0,0,0.2)',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative'
      }}>
        {/* Header */}
        <div style={{
          padding: '1.25rem 1.5rem',
          borderBottom: '1px solid var(--color-border-light)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          backgroundColor: '#1B1B3A',
          color: '#FFFFFF'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <ShoppingBag size={20} color="#FFD166" />
            <span style={{ fontFamily: 'Fredoka, sans-serif', fontSize: '1.2rem', fontWeight: 700 }}>
              Seu Carrinho do Tatá
            </span>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            style={{
              background: 'none',
              border: 'none',
              color: '#FFFFFF',
              cursor: 'pointer',
              padding: '4px'
            }}
          >
            <X size={24} />
          </button>
        </div>

        {/* Free Shipping Bar */}
        <div style={{
          background: 'linear-gradient(135deg, rgba(17,138,178,0.1), rgba(6,214,160,0.1))',
          padding: '0.85rem 1.5rem',
          borderBottom: '1px solid var(--color-border-light)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.82rem', fontWeight: 600, color: '#118AB2', marginBottom: '6px' }}>
            <Truck size={16} />
            {remainingForFreeShipping <= 0 ? (
              <span style={{ color: '#06D6A0', fontWeight: 700 }}>🎉 Parabéns! Você ganhou Frete Grátis!</span>
            ) : (
              <span>Faltam R$ {remainingForFreeShipping.toFixed(2).replace('.', ',')} para <strong>Frete Grátis</strong>!</span>
            )}
          </div>
          <div style={{ width: '100%', height: '8px', backgroundColor: '#E2E8F0', borderRadius: '999px', overflow: 'hidden' }}>
            <div style={{
              height: '100%',
              width: `${progressPercent}%`,
              background: 'linear-gradient(90deg, #118AB2, #06D6A0)',
              transition: 'width 0.3s ease'
            }} />
          </div>
        </div>

        {/* Items List */}
        <div style={{ flexGrow: 1, overflowY: 'auto', padding: '1.25rem' }}>
          {cart.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem 1rem', color: '#64748B' }}>
              <img src="/assets/favicon.svg" alt="Tatá Vazio" style={{ width: '64px', height: '64px', marginBottom: '1rem', opacity: 0.5 }} />
              <h4 style={{ fontFamily: 'Fredoka, sans-serif', fontSize: '1.2rem', marginBottom: '0.5rem' }}>Seu carrinho está vazio!</h4>
              <p style={{ fontSize: '0.9rem', marginBottom: '1.5rem' }}>Que tal explorar as etiquetas autoadesivas desenhadas pelo Tatá?</p>
              <button onClick={() => setIsCartOpen(false)} className="btn btn-primary">
                Ver Catálogo
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {cart.map(item => (
                <div key={item.itemKey} style={{
                  display: 'flex',
                  gap: '1rem',
                  padding: '0.85rem',
                  borderRadius: '16px',
                  backgroundColor: 'var(--color-bg-light)',
                  border: '1px solid var(--color-border-light)'
                }}>
                  <img
                    src={item.image_url}
                    alt={item.name}
                    style={{ width: '70px', height: '70px', objectFit: 'cover', borderRadius: '12px' }}
                  />
                  <div style={{ flexGrow: 1 }}>
                    <h4 style={{ fontSize: '0.95rem', lineHeight: 1.2, marginBottom: '4px' }}>{item.name}</h4>

                    {item.customName && (
                      <div style={{ fontSize: '0.75rem', color: '#8338EC', fontWeight: 600, marginBottom: '4px' }}>
                        🏷️ Nome: <strong>{item.customName}</strong>
                      </div>
                    )}

                    <div style={{ fontSize: '0.95rem', fontWeight: 800, color: '#06D6A0', marginBottom: '8px' }}>
                      R$ {Number(item.price).toFixed(2).replace('.', ',')}
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      {/* Quantity Controls */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'var(--color-card-light)', padding: '2px 8px', borderRadius: '999px', border: '1px solid #CBD5E1' }}>
                        <button onClick={() => updateQuantity(item.itemKey, -1)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '2px' }}>
                          <Minus size={14} />
                        </button>
                        <span style={{ fontSize: '0.85rem', fontWeight: 700 }}>{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.itemKey, 1)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '2px' }}>
                          <Plus size={14} />
                        </button>
                      </div>

                      <button onClick={() => removeFromCart(item.itemKey)} style={{ background: 'none', border: 'none', color: '#FF6B6B', cursor: 'pointer' }}>
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer & Checkout button */}
        {cart.length > 0 && (
          <div style={{
            padding: '1.25rem 1.5rem',
            borderTop: '1px solid var(--color-border-light)',
            backgroundColor: 'var(--color-card-light)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.9rem', color: '#64748B' }}>
              <span>Subtotal:</span>
              <span>R$ {cartTotal.toFixed(2).replace('.', ',')}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.25rem', fontSize: '1.25rem', fontWeight: 800, fontFamily: 'Fredoka, sans-serif' }}>
              <span>Total:</span>
              <span style={{ color: '#06D6A0' }}>R$ {cartTotal.toFixed(2).replace('.', ',')}</span>
            </div>

            <Link
              to="/checkout"
              onClick={() => setIsCartOpen(false)}
              className="btn btn-accent"
              style={{
                width: '100%',
                padding: '0.9rem',
                fontSize: '1.05rem',
                textDecoration: 'none'
              }}
            >
              <span>Finalizar Compra</span>
              <ArrowRight size={18} />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
