import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Palette, Atom, Rocket, ArrowRight, ShieldCheck, Heart, Flame, FlaskConical, Award, Camera } from 'lucide-react';
import ProductCard from '../components/ProductCard';

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [tatartStickers, setTatartStickers] = useState([]);

  // Photo slider state in Hero
  const heroPhotos = [
    { url: '/assets/tata/tata_pool.jpg', title: 'Tatá na Piscina', caption: 'Diversão e alegria no verão!' },
    { url: '/assets/tata/tata_bowtie.jpg', title: 'Tatá de Gravata Borboleta', caption: 'Estilo e elegância do pequeno cientista!' },
    { url: '/assets/tata/tata_experiment.jpg', title: 'Tatá no Laboratório', caption: 'Criando e testando experimentos reais!' },
    { url: '/assets/tata/tata_hat.jpg', title: 'Tatá de Chapéu', caption: 'Olhar curioso para o mundo' },
    { url: '/assets/tata/tata_smile_black.jpg', title: 'Sorrisão do Tatá', caption: 'Alegria de compartilhar ciência e arte' }
  ];

  const [currentPhotoIdx, setCurrentPhotoIdx] = useState(0);

  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => {
        setFeaturedProducts(data.filter(p => p.is_featured).slice(0, 6));
        setTatartStickers(data.filter(p => p.category === 'etiquetas_autorais'));
      })
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      {/* HERO SECTION WITH BACKGROUND WATERMARK & INTERACTIVE PHOTO SHOWCASE */}
      <section style={{
        position: 'relative',
        padding: '4rem 0 5rem 0',
        overflow: 'hidden',
        background: `linear-gradient(135deg, rgba(27, 27, 58, 0.94), rgba(17, 138, 178, 0.88)), url('${heroPhotos[currentPhotoIdx].url}') center/cover no-repeat fixed`,
        color: '#FFFFFF'
      }}>
        <div className="container" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '3rem',
          alignItems: 'center',
          position: 'relative',
          zIndex: 2
        }}>
          {/* Left Column: Copy & CTAs */}
          <div>
            <div className="badge badge-tatart" style={{ marginBottom: '1.25rem' }}>
              <Sparkles size={14} /> Arte Autoral Feita à Mão por Crianças!
            </div>

            <h1 style={{
              fontSize: 'clamp(2.5rem, 5vw, 3.8rem)',
              lineHeight: 1.1,
              marginBottom: '1.25rem',
              color: '#FFFFFF'
            }}>
              Aprender brincando com a ciência do <span className="text-gradient-tata">Tatá!</span> 🚀✨
            </h1>

            <p style={{
              fontSize: '1.15rem',
              color: '#E2E8F0',
              marginBottom: '2rem',
              lineHeight: 1.6
            }}>
              Conheça as <strong>etiquetas autoadesivas pintadas pelo Otaviano (9 anos) e seus colegas de escola</strong>, brinquedos científicos e invenções divertidas. Tudo no catálogo com valor máximo de até <strong>R$ 40,00</strong>!
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginBottom: '2.5rem' }}>
              <Link to="/estudio-de-artes" className="btn btn-accent" style={{ fontSize: '1.05rem', padding: '0.9rem 1.8rem' }}>
                <Palette size={20} />
                <span>Ver Artes do Tatá (8-10 anos)</span>
              </Link>
              <Link to="/laboratorio-diy" className="btn btn-yellow" style={{ fontSize: '1.05rem', padding: '0.9rem 1.8rem' }}>
                <FlaskConical size={20} />
                <span>Laboratório DIY</span>
              </Link>
            </div>

            {/* Feature Highlights */}
            <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.88rem', fontWeight: 700, color: '#FFD166' }}>
                <ShieldCheck size={18} /> Preço Máximo R$ 40
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.88rem', fontWeight: 700, color: '#06D6A0' }}>
                <Heart size={18} /> Projetos 100% Verificados
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.88rem', fontWeight: 700, color: '#FF6B6B' }}>
                <Award size={18} /> Feito por Crianças de 8-10 anos
              </div>
            </div>
          </div>

          {/* Right Column: Otaviano Interactive Photo Showcase */}
          <div>
            <div style={{
              position: 'relative',
              borderRadius: '32px',
              overflow: 'hidden',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.5)',
              border: '4px solid #FFD166',
              backgroundColor: '#151C2C'
            }}>
              <img
                src={heroPhotos[currentPhotoIdx].url}
                alt={heroPhotos[currentPhotoIdx].title}
                style={{
                  width: '100%',
                  height: '460px',
                  objectFit: 'cover',
                  transition: 'all 0.5s ease-in-out'
                }}
              />
              <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                background: 'linear-gradient(to top, rgba(27,27,58,0.95), transparent)',
                padding: '1.75rem 1.5rem 1.25rem 1.5rem',
                color: '#FFFFFF'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                  <h3 style={{ fontFamily: 'Fredoka, sans-serif', fontSize: '1.4rem', color: '#FFD166' }}>
                    Oi! Eu sou o Otaviano (Tatá) 👦🏻💡
                  </h3>
                  <span style={{ fontSize: '0.75rem', background: 'rgba(255,255,255,0.2)', padding: '2px 8px', borderRadius: '999px' }}>
                    Foto {currentPhotoIdx + 1} de {heroPhotos.length}
                  </span>
                </div>
                <p style={{ fontSize: '0.9rem', color: '#E2E8F0', marginBottom: '0.75rem' }}>
                  "{heroPhotos[currentPhotoIdx].caption}"
                </p>

                {/* Photo Selector Thumbnails */}
                <div style={{ display: 'flex', gap: '8px' }}>
                  {heroPhotos.map((photo, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentPhotoIdx(idx)}
                      style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '10px',
                        overflow: 'hidden',
                        border: currentPhotoIdx === idx ? '2px solid #FFD166' : '2px solid transparent',
                        opacity: currentPhotoIdx === idx ? 1 : 0.6,
                        cursor: 'pointer',
                        padding: 0,
                        background: 'none'
                      }}
                    >
                      <img src={photo.url} alt={photo.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SPECIAL HIGHLIGHT SECTION: ESTÚDIO DE ARTES DO TATÁ & AMIGOS */}
      <section style={{ padding: '4rem 0' }}>
        <div className="container">
          <div className="tatart-box">
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1.5rem',
              marginBottom: '2rem'
            }}>
              <div>
                <div className="badge badge-tatart" style={{ marginBottom: '0.5rem' }}>
                  <Palette size={14} /> Coleção Exclusiva da Turminha
                </div>
                <h2 style={{ fontSize: '2.2rem', color: '#1B1B3A', marginBottom: '0.4rem' }}>
                  🎨 Etiquetas Autoadesivas Desenhadas pelo Tatá & Amigos
                </h2>
                <p style={{ color: '#64748B', fontSize: '1.05rem', maxWidth: '700px' }}>
                  Feitas por crianças de 8 a 10 anos! Preços super acessíveis (de R$ 6,90 a R$ 19,90) com desenhos de dinossauros espaciais, robôs e invenções divertidas.
                </p>
              </div>
              <Link to="/estudio-de-artes" className="btn btn-accent">
                Ver Coleção Completa <ArrowRight size={18} />
              </Link>
            </div>

            {/* Sticker Cards Carousel Grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '1.5rem'
            }}>
              {tatartStickers.slice(0, 4).map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3 CATEGORIES OVERVIEW */}
      <section style={{ padding: '4rem 0', backgroundColor: 'var(--color-card-light)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 3rem auto' }}>
            <h2 style={{ fontSize: '2.2rem', marginBottom: '0.75rem' }}>
              Explore Nossas 3 Categorias
            </h2>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '1.05rem' }}>
              Produtos cuidadosamente selecionados para estimular a imaginação, o aprendizado e a diversão.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem'
          }}>
            {/* Category 1 */}
            <div className="glass-card" style={{ padding: '2rem', textDecoration: 'none' }}>
              <div style={{
                width: '60px',
                height: '60px',
                borderRadius: '20px',
                background: 'linear-gradient(135deg, #FF6B6B, #FF007F)',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1.25rem'
              }}>
                <Palette size={30} />
              </div>
              <h3 style={{ fontSize: '1.35rem', marginBottom: '0.5rem' }}>Etiquetas Autoadesivas Autorais</h3>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.92rem', marginBottom: '1.25rem' }}>
                Desenhos originais de Otaviano e coleguinhas (8-10 anos) para identificar cadernos, lápis e lancheiras.
              </p>
              <Link to="/catalogo?category=etiquetas_autorais" className="btn btn-outline" style={{ width: '100%' }}>
                Explorar Etiquetas
              </Link>
            </div>

            {/* Category 2 */}
            <div className="glass-card" style={{ padding: '2rem' }}>
              <div style={{
                width: '60px',
                height: '60px',
                borderRadius: '20px',
                background: 'linear-gradient(135deg, #FFD166, #FF9F1C)',
                color: '#1B1B3A',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1.25rem'
              }}>
                <Flame size={30} />
              </div>
              <h3 style={{ fontSize: '1.35rem', marginBottom: '0.5rem' }}>Brinquedos que Viram Febre</h3>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.92rem', marginBottom: '1.25rem' }}>
                Spinners galácticos, pop-its científicos, cubos mágicos e molas neon por preços amigáveis.
              </p>
              <Link to="/catalogo?category=brinquedos_febre" className="btn btn-outline" style={{ width: '100%' }}>
                Ver Brinquedos Febre
              </Link>
            </div>

            {/* Category 3 */}
            <div className="glass-card" style={{ padding: '2rem' }}>
              <div style={{
                width: '60px',
                height: '60px',
                borderRadius: '20px',
                background: 'linear-gradient(135deg, #118AB2, #06D6A0)',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1.25rem'
              }}>
                <Atom size={30} />
              </div>
              <h3 style={{ fontSize: '1.35rem', marginBottom: '0.5rem' }}>Brinquedos Educativos & Científicos</h3>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.92rem', marginBottom: '1.25rem' }}>
                Prismas de Newton, lanternas projetoras do sistema solar, lupas de LED e kits de química DIY.
              </p>
              <Link to="/catalogo?category=brinquedos_educativos" className="btn btn-outline" style={{ width: '100%' }}>
                Ver Kits Científicos
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED CATALOG PRODUCTS (ALL <= R$ 40) */}
      <section style={{ padding: '4rem 0' }}>
        <div className="container">
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            marginBottom: '2.5rem',
            flexWrap: 'wrap',
            gap: '1rem'
          }}>
            <div>
              <h2 style={{ fontSize: '2.2rem', marginBottom: '0.4rem' }}>
                Destaques do Catálogo (Até R$ 40,00)
              </h2>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '1.05rem' }}>
                Os favoritos das crianças e das famílias para aprender e brincar.
              </p>
            </div>
            <Link to="/catalogo" className="btn btn-primary">
              Ver Todo o Catálogo <ArrowRight size={18} />
            </Link>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.75rem'
          }}>
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* DIY SCIENCE LAB TEASER WITH OTAVIANO EXPERIMENT PHOTO */}
      <section style={{
        padding: '5rem 0',
        backgroundColor: '#1B1B3A',
        color: '#FFFFFF',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '3rem',
            alignItems: 'center'
          }}>
            <div>
              <div style={{
                background: 'rgba(6, 214, 160, 0.2)',
                color: '#06D6A0',
                padding: '0.4rem 1rem',
                borderRadius: '999px',
                fontSize: '0.85rem',
                fontWeight: 700,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                marginBottom: '1rem'
              }}>
                <FlaskConical size={16} /> Laboratório do Tatá
              </div>

              <h2 style={{ fontSize: '2.5rem', color: '#FFFFFF', marginBottom: '1.25rem' }}>
                9 Experimentos Científicos DIY Caseiros! 🧪💥
              </h2>

              <p style={{ color: '#94A3B8', fontSize: '1.1rem', marginBottom: '2rem', lineHeight: 1.6 }}>
                Espectroscópio de CD, luneta astronômica de papelão, submarino na garrafa e foguete da NASA com bicarbonato! Passo a passo gratuito verificado com nível de dificuldade.
              </p>

              <Link to="/laboratorio-diy" className="btn btn-yellow" style={{ fontSize: '1.05rem', padding: '0.9rem 1.8rem' }}>
                Explorar os 9 Projetos DIY <ArrowRight size={18} />
              </Link>
            </div>

            {/* Otaviano Photos in Lab Context */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <img
                src="/assets/tata/tata_experiment.jpg"
                alt="Otaviano fazendo experimentos com fogo e pregos"
                style={{ width: '100%', height: '240px', objectFit: 'cover', borderRadius: '24px', border: '3px solid #06D6A0' }}
              />
              <img
                src="/assets/tata/tata_thumbsup.jpg"
                alt="Tatá aprovando experimentos"
                style={{ width: '100%', height: '240px', objectFit: 'cover', borderRadius: '24px', border: '3px solid #FFD166', marginTop: '1.5rem' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* PARTNER STORE BANNER */}
      <section style={{ padding: '4rem 0' }}>
        <div className="container">
          <div style={{
            background: 'linear-gradient(135deg, #118AB2, #8338EC)',
            borderRadius: '32px',
            padding: '3rem 2rem',
            color: '#FFFFFF',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '2rem'
          }}>
            <div style={{ maxWidth: '600px' }}>
              <h3 style={{ fontFamily: 'Fredoka, sans-serif', fontSize: '2rem', marginBottom: '0.75rem', color: '#FFFFFF' }}>
                Possui uma papelaria, livraria ou escola? 🏫
              </h3>
              <p style={{ fontSize: '1.1rem', opacity: 0.9, lineHeight: 1.5 }}>
                Seja uma Loja Parceira do Tatá! Leve as etiquetas autorais desenhadas pelas crianças e os kits científicos para o seu estabelecimento.
              </p>
            </div>
            <Link to="/seja-parceiro" className="btn btn-yellow" style={{ padding: '0.9rem 1.8rem', fontSize: '1.05rem' }}>
              Cadastrar Minha Loja <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
