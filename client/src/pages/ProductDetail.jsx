import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingBag, Palette, ShieldCheck, ArrowLeft, Sparkles, Truck, CheckCircle2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

export default function ProductDetail() {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [customName, setCustomName] = useState('');
  const { addToCart } = useCart();
  const { addToast } = useToast();

  useEffect(() => {
    fetch(`/api/products/${slug}`)
      .then(res => res.json())
      .then(data => {
        setProduct(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [slug]);

  if (loading) {
    return (
      <div className="container" style={{ padding: '5rem 0', textAlign: 'center' }}>
        <img src="/assets/favicon.svg" className="animate-spin-slow" style={{ width: '48px', height: '48px' }} alt="Carregando" />
        <p style={{ marginTop: '1rem', color: '#64748B' }}>Carregando produto...</p>
      </div>
    );
  }

  if (!product || product.error) {
    return (
      <div className="container" style={{ padding: '5rem 0', textAlign: 'center' }}>
        <h2>Produto não encontrado!</h2>
        <Link to="/catalogo" className="btn btn-primary" style={{ marginTop: '1.5rem' }}>Voltar ao Catálogo</Link>
      </div>
    );
  }

  const isTatart = product.category === 'etiquetas_autorais' || product.artist_credit;

  const handleAddToCart = () => {
    addToCart(product, customName);
    addToast(`"${product.name}" adicionado ao carrinho com sucesso! 🎉`);
  };

  return (
    <div className="container" style={{ padding: '3rem 1.5rem' }}>
      <Link to="/catalogo" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', color: '#118AB2', fontWeight: 600, marginBottom: '2rem' }}>
        <ArrowLeft size={18} /> Voltar para o Catálogo
      </Link>

      <div className="glass-card" style={{ padding: '2.5rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '3rem' }}>
        {/* Product Image */}
        <div style={{ position: 'relative', borderRadius: '24px', overflow: 'hidden', border: isTatart ? '3px solid #FF6B6B' : '1px solid #E2E8F0' }}>
          <img src={product.image_url} alt={product.name} style={{ width: '100%', height: '400px', objectFit: 'cover' }} />
          {isTatart && (
            <div style={{
              position: 'absolute',
              top: '16px',
              left: '16px',
              background: 'linear-gradient(135deg, #FF6B6B, #FF007F)',
              color: '#FFFFFF',
              padding: '6px 14px',
              borderRadius: '999px',
              fontSize: '0.85rem',
              fontWeight: 800,
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}>
              <Palette size={16} /> Arte Feita à Mão por Crianças
            </div>
          )}
        </div>

        {/* Product Info */}
        <div>
          <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '0.75rem' }}>
            <span className="badge badge-science">{product.age_range}</span>
            <span style={{ fontSize: '0.85rem', color: '#64748B', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
              <ShieldCheck size={16} color="#06D6A0" /> Estoque Disponível ({product.stock} un)
            </span>
          </div>

          <h1 style={{ fontSize: '2rem', lineHeight: 1.2, marginBottom: '0.75rem' }}>
            {product.name}
          </h1>

          {product.artist_credit && (
            <div style={{
              background: 'linear-gradient(135deg, rgba(255,107,107,0.1), rgba(255,209,102,0.15))',
              padding: '0.75rem 1rem',
              borderRadius: '16px',
              color: '#FF6B6B',
              fontWeight: 700,
              fontSize: '0.95rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              marginBottom: '1.25rem'
            }}>
              <Sparkles size={18} />
              <span>{product.artist_credit}</span>
            </div>
          )}

          <p style={{ fontSize: '1.05rem', color: 'var(--color-text-muted)', lineHeight: 1.6, marginBottom: '2rem' }}>
            {product.description}
          </p>

          {/* Price Box */}
          <div style={{
            background: 'var(--color-bg-light)',
            padding: '1.25rem 1.5rem',
            borderRadius: '20px',
            marginBottom: '2rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <div>
              <span style={{ fontSize: '0.85rem', color: '#64748B', display: 'block' }}>Preço do Produto (Máx R$ 40)</span>
              <span style={{ fontSize: '2.2rem', fontWeight: 800, fontFamily: 'Fredoka, sans-serif', color: '#06D6A0' }}>
                R$ {Number(product.price).toFixed(2).replace('.', ',')}
              </span>
            </div>
            <div style={{ textAlign: 'right', fontSize: '0.82rem', color: '#118AB2', fontWeight: 600 }}>
              <Truck size={16} style={{ display: 'inline', marginRight: '4px' }} /> Frete Grátis nas compras acima de R$ 50
            </div>
          </div>

          {/* Customization input if sticker */}
          {product.customizable === 1 && (
            <div style={{
              marginBottom: '2rem',
              background: 'rgba(17, 138, 178, 0.08)',
              padding: '1.25rem',
              borderRadius: '20px',
              border: '2px dashed #118AB2'
            }}>
              <label style={{ fontSize: '0.92rem', fontWeight: 700, color: '#118AB2', display: 'block', marginBottom: '8px' }}>
                🏷️ Personalizar com o Nome da Criança na Etiqueta (Opcional):
              </label>
              <input
                type="text"
                placeholder="Ex: Otaviano da Silva"
                value={customName}
                onChange={(e) => setCustomName(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px 14px',
                  borderRadius: '12px',
                  border: '1px solid #CBD5E1',
                  fontSize: '0.95rem'
                }}
              />
              <span style={{ fontSize: '0.78rem', color: '#64748B', marginTop: '6px', display: 'block' }}>
                Imprimiremos o nome fornecido no topo de cada cartela autoadesiva!
              </span>
            </div>
          )}

          <button
            onClick={handleAddToCart}
            className="btn btn-accent"
            style={{ width: '100%', padding: '1rem', fontSize: '1.15rem' }}
          >
            <ShoppingBag size={22} />
            <span>Adicionar ao Carrinho</span>
          </button>
        </div>
      </div>
    </div>
  );
}
