import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter, Palette, Flame, Atom, ShieldCheck } from 'lucide-react';
import ProductCard from '../components/ProductCard';

export default function Catalog() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';

  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedAge, setSelectedAge] = useState('all');

  useEffect(() => {
    setSelectedCategory(searchParams.get('category') || 'all');
  }, [searchParams]);

  useEffect(() => {
    let url = '/api/products?';
    if (selectedCategory !== 'all') {
      url += `category=${selectedCategory}&`;
    }
    if (searchTerm) {
      url += `search=${encodeURIComponent(searchTerm)}&`;
    }
    fetch(url)
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error(err));
  }, [selectedCategory, searchTerm]);

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    if (cat === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  };

  const filteredProducts = products.filter(p => {
    if (selectedAge === 'all') return true;
    return p.age_range.toLowerCase().includes(selectedAge.toLowerCase());
  });

  return (
    <div className="container" style={{ padding: '3rem 1.5rem' }}>
      {/* Title Header */}
      <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 2.5rem auto' }}>
        <div className="badge badge-science" style={{ marginBottom: '0.75rem' }}>
          <ShieldCheck size={14} /> Catálogo Garantido até R$ 40,00
        </div>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>
          Catálogo O Mundo do Tatá
        </h1>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '1.05rem' }}>
          Etiquetas autoadesivas desenhadas pelas crianças (8 a 10 anos), brinquedos que viram febre e kits educativos para pequenos cientistas!
        </p>
      </div>

      {/* Search & Filter Controls */}
      <div style={{
        backgroundColor: 'var(--color-card-light)',
        padding: '1.25rem',
        borderRadius: '24px',
        border: '1px solid var(--color-border-light)',
        boxShadow: 'var(--shadow-sm)',
        marginBottom: '2.5rem',
        display: 'flex',
        flexWrap: 'wrap',
        gap: '1rem',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        {/* Category Tabs */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          <button
            onClick={() => handleCategoryChange('all')}
            className={`btn ${selectedCategory === 'all' ? 'btn-primary' : 'btn-outline'}`}
            style={{ padding: '0.5rem 1rem', fontSize: '0.88rem' }}
          >
            Todos os Produtos
          </button>
          <button
            onClick={() => handleCategoryChange('etiquetas_autorais')}
            className={`btn ${selectedCategory === 'etiquetas_autorais' ? 'btn-accent' : 'btn-outline'}`}
            style={{ padding: '0.5rem 1rem', fontSize: '0.88rem' }}
          >
            <Palette size={14} /> Etiquetas Tatá & Amigos (8-10 anos)
          </button>
          <button
            onClick={() => handleCategoryChange('brinquedos_febre')}
            className={`btn ${selectedCategory === 'brinquedos_febre' ? 'btn-yellow' : 'btn-outline'}`}
            style={{ padding: '0.5rem 1rem', fontSize: '0.88rem' }}
          >
            <Flame size={14} /> Brinquedos Viral
          </button>
          <button
            onClick={() => handleCategoryChange('brinquedos_educativos')}
            className={`btn ${selectedCategory === 'brinquedos_educativos' ? 'btn-primary' : 'btn-outline'}`}
            style={{ padding: '0.5rem 1rem', fontSize: '0.88rem' }}
          >
            <Atom size={14} /> Kits Científicos
          </button>
        </div>

        {/* Search Input */}
        <div style={{ position: 'relative', minWidth: '240px', flexGrow: 1, maxWidth: '360px' }}>
          <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#94A3B8' }} />
          <input
            type="text"
            placeholder="Buscar por nome, dinossauro, robô..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: '100%',
              padding: '0.55rem 1rem 0.55rem 2.4rem',
              borderRadius: '999px',
              border: '1px solid #CBD5E1',
              fontSize: '0.9rem',
              outline: 'none'
            }}
          />
        </div>
      </div>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem 1rem', color: '#64748B' }}>
          <img src="/assets/favicon.svg" alt="Sem resultados" style={{ width: '64px', height: '64px', marginBottom: '1rem', opacity: 0.4 }} />
          <h3 style={{ fontFamily: 'Fredoka, sans-serif', fontSize: '1.4rem' }}>Nenhum produto encontrado</h3>
          <p style={{ fontSize: '0.95rem' }}>Tente alterar o termo de busca ou selecionar outra categoria.</p>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '1.75rem'
        }}>
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
