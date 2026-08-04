import React, { useState, useEffect } from 'react';
import { Palette, Sparkles, Heart, ShieldCheck, Tag } from 'lucide-react';
import ProductCard from '../components/ProductCard';

export default function EstudioDeArtes() {
  const [stickers, setStickers] = useState([]);

  useEffect(() => {
    fetch('/api/products?category=etiquetas_autorais')
      .then(res => res.json())
      .then(data => setStickers(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="container" style={{ padding: '3.5rem 1.5rem' }}>
      {/* Banner */}
      <div className="tatart-box" style={{ marginBottom: '3.5rem', textAlignment: 'center' }}>
        <div style={{ textAlign: 'center', maxWidth: '760px', margin: '0 auto' }}>
          <div className="badge badge-tatart" style={{ marginBottom: '1rem' }}>
            <Palette size={16} /> Arte Feita à Mão por Crianças de 8 a 10 anos
          </div>
          <h1 style={{ fontSize: '2.6rem', color: '#1B1B3A', marginBottom: '1rem' }}>
            Estúdio de Artes do Tatá & Turminha da Escola 🎨
          </h1>
          <p style={{ color: '#475569', fontSize: '1.1rem', lineHeight: 1.6, marginBottom: '1.5rem' }}>
            Aqui você encontra as cartelas de etiquetas autoadesivas desenhadas e pintadas com carinho pelo Otaviano (9 anos) e seus coleguinhas da escola. Temas cheios de criatividade com preços super acessíveis (R$ 6,90 a R$ 19,90)!
          </p>
          <div style={{ display: 'inline-flex', gap: '1.5rem', background: '#FFFFFF', padding: '0.65rem 1.25rem', borderRadius: '999px', boxShadow: 'var(--shadow-sm)' }}>
            <span style={{ fontSize: '0.88rem', fontWeight: 700, color: '#FF6B6B' }}>🏷️ Resistentes à Água</span>
            <span style={{ fontSize: '0.88rem', fontWeight: 700, color: '#118AB2' }}>✏️ Nome Personalizável</span>
            <span style={{ fontSize: '0.88rem', fontWeight: 700, color: '#06D6A0' }}>⭐ Apoio à Arte Infantil</span>
          </div>
        </div>
      </div>

      {/* Stickers Showcase Grid */}
      <h2 style={{ fontSize: '1.8rem', marginBottom: '1.5rem', fontFamily: 'Fredoka, sans-serif' }}>
        Todas as Cartelas Autorais da Turma:
      </h2>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '1.75rem'
      }}>
        {stickers.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
