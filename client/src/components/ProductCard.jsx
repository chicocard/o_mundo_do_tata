import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Palette, Sparkles, Check, Tag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { addToast } = useToast();
  const [customName, setCustomName] = useState('');
  const [showCustomModal, setShowCustomModal] = useState(false);

  const isTatart = product.category === 'etiquetas_autorais' || product.artist_credit;

  const handleAdd = () => {
    if (product.customizable && !customName && !showCustomModal) {
      setShowCustomModal(true);
      return;
    }
    addToCart(product, customName);
    addToast(`"${product.name}" adicionado ao carrinho! ✨`);
    setShowCustomModal(false);
  };

  return (
    <div className="glass-card" style={{
      display: 'flex',
      flexDirection: 'column',
      position: 'relative',
      height: '100%',
      border: isTatart ? '2px solid rgba(255, 107, 107, 0.4)' : '1px solid var(--color-border-light)'
    }}>
      {/* Hand-painted Artist Highlight Tag */}
      {isTatart && (
        <div style={{
          position: 'absolute',
          top: '12px',
          left: '12px',
          zIndex: 10,
          background: 'linear-gradient(135deg, #FF6B6B, #FF007F)',
          color: '#FFFFFF',
          padding: '4px 10px',
          borderRadius: '999px',
          fontSize: '0.75rem',
          fontWeight: 700,
          boxShadow: '0 4px 12px rgba(255, 107, 107, 0.4)',
          display: 'flex',
          alignItems: 'center',
          gap: '4px'
        }}>
          <Palette size={12} />
          Arte do Tatá & Amigos
        </div>
      )}

      {/* Age rating pill */}
      <div style={{
        position: 'absolute',
        top: '12px',
        right: '12px',
        zIndex: 10,
        background: 'rgba(27, 27, 58, 0.85)',
        backdropFilter: 'blur(8px)',
        color: '#FFD166',
        padding: '4px 10px',
        borderRadius: '999px',
        fontSize: '0.75rem',
        fontWeight: 700
      }}>
        {product.age_range}
      </div>

      {/* Product Image */}
      <Link to={`/produto/${product.slug}`} style={{ textDecoration: 'none', display: 'block', overflow: 'hidden' }}>
        <img
          src={product.image_url}
          alt={product.name}
          style={{
            width: '100%',
            height: '220px',
            objectFit: 'cover',
            transition: 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)'
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.08)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1.0)'}
        />
      </Link>

      {/* Product Content */}
      <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
        {/* Artist Credit note */}
        {product.artist_credit && (
          <div style={{
            fontSize: '0.8rem',
            color: '#FF6B6B',
            fontWeight: 700,
            marginBottom: '0.4rem',
            display: 'flex',
            alignItems: 'center',
            gap: '4px'
          }}>
            <Sparkles size={12} />
            {product.artist_credit}
          </div>
        )}

        <Link to={`/produto/${product.slug}`} style={{ textDecoration: 'none' }}>
          <h3 style={{
            fontSize: '1.1rem',
            lineHeight: 1.3,
            marginBottom: '0.5rem',
            color: 'var(--color-text-dark)'
          }}>
            {product.name}
          </h3>
        </Link>

        <p style={{
          fontSize: '0.88rem',
          color: 'var(--color-text-muted)',
          marginBottom: '1rem',
          lineHeight: 1.4,
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden'
        }}>
          {product.description}
        </p>

        {/* Customization input for stickers if requested */}
        {showCustomModal && (
          <div style={{
            marginBottom: '1rem',
            background: 'rgba(17, 138, 178, 0.08)',
            padding: '0.75rem',
            borderRadius: '12px',
            border: '1px solid rgba(17, 138, 178, 0.2)'
          }}>
            <label style={{ fontSize: '0.78rem', fontWeight: 700, color: '#118AB2', display: 'block', marginBottom: '4px' }}>
              Nome da criança a imprimir na etiqueta (Opcional):
            </label>
            <input
              type="text"
              placeholder="Ex: Pedro Silva"
              value={customName}
              onChange={(e) => setCustomName(e.target.value)}
              style={{
                width: '100%',
                padding: '6px 10px',
                borderRadius: '8px',
                border: '1px solid #CBD5E1',
                fontSize: '0.85rem'
              }}
            />
          </div>
        )}

        {/* Price & Action Row */}
        <div style={{
          marginTop: 'auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingTop: '0.85rem',
          borderTop: '1px solid var(--color-border-light)'
        }}>
          <div>
            <span style={{ fontSize: '0.75rem', color: '#64748B', display: 'block' }}>Preço único</span>
            <span style={{
              fontSize: '1.3rem',
              fontWeight: 800,
              fontFamily: 'Fredoka, sans-serif',
              color: '#06D6A0'
            }}>
              R$ {Number(product.price).toFixed(2).replace('.', ',')}
            </span>
          </div>

          <button
            onClick={handleAdd}
            className="btn btn-primary"
            style={{
              padding: '0.6rem 1rem',
              fontSize: '0.88rem'
            }}
          >
            <ShoppingBag size={16} />
            <span>Comprar</span>
          </button>
        </div>
      </div>
    </div>
  );
}
