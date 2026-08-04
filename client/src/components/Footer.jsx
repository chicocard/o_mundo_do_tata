import React from 'react';
import { Link } from 'react-router-dom';
import { Atom, Heart, ShieldCheck, Mail, Phone, MapPin, Sparkles } from 'lucide-react';

export default function Footer() {
  return (
    <footer style={{
      backgroundColor: '#1B1B3A',
      color: '#FFFFFF',
      paddingTop: '4rem',
      paddingBottom: '2.5rem',
      marginTop: '5rem',
      borderTop: '4px solid #06D6A0'
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '2.5rem',
          marginBottom: '3rem'
        }}>
          {/* Brand Col */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
              <img src="/assets/favicon.svg" alt="Tatá Logo" style={{ width: '36px', height: '36px' }} />
              <span style={{ fontFamily: 'Fredoka, sans-serif', fontSize: '1.4rem', fontWeight: 800 }}>
                O mundo do <span style={{ color: '#FFD166' }}>Tatá</span>
              </span>
            </div>
            <p style={{ color: '#94A3B8', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '1.2rem' }}>
              Incentivando a curiosidade infantil através de etiquetas desenhadas por crianças (8 a 10 anos), brinquedos divertidos, experimentos DIY e muita ciência!
            </p>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: 'rgba(6, 214, 160, 0.15)', color: '#06D6A0', padding: '0.4rem 0.8rem', borderRadius: '999px', fontSize: '0.8rem', fontWeight: 700 }}>
              <ShieldCheck size={16} /> Catálogo Limitado até R$ 40,00
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ fontFamily: 'Fredoka, sans-serif', fontSize: '1.1rem', color: '#FFD166', marginBottom: '1.2rem' }}>
              Navegação Rápida
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <li><Link to="/estudio-de-artes" style={{ color: '#E2E8F0', textDecoration: 'none', fontSize: '0.9rem' }}>🎨 Artes do Tatá & Turminha</Link></li>
              <li><Link to="/catalogo" style={{ color: '#E2E8F0', textDecoration: 'none', fontSize: '0.9rem' }}>🛍️ Catálogo de Produtos</Link></li>
              <li><Link to="/laboratorio-diy" style={{ color: '#E2E8F0', textDecoration: 'none', fontSize: '0.9rem' }}>🧪 Laboratório de Experimentos DIY</Link></li>
              <li><Link to="/quem-e-o-tata" style={{ color: '#E2E8F0', textDecoration: 'none', fontSize: '0.9rem' }}>👦 Quem é o Otaviano (Tatá)</Link></li>
              <li><Link to="/painel-cliente" style={{ color: '#E2E8F0', textDecoration: 'none', fontSize: '0.9rem' }}>📦 Acompanhar Pedido</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 style={{ fontFamily: 'Fredoka, sans-serif', fontSize: '1.1rem', color: '#FFD166', marginBottom: '1.2rem' }}>
              Categorias
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <li><Link to="/catalogo?category=etiquetas_autorais" style={{ color: '#E2E8F0', textDecoration: 'none', fontSize: '0.9rem' }}>🏷️ Etiquetas Autoadesivas</Link></li>
              <li><Link to="/catalogo?category=brinquedos_febre" style={{ color: '#E2E8F0', textDecoration: 'none', fontSize: '0.9rem' }}>🔥 Brinquedos que Viram Febre</Link></li>
              <li><Link to="/catalogo?category=brinquedos_educativos" style={{ color: '#E2E8F0', textDecoration: 'none', fontSize: '0.9rem' }}>🔬 Brinquedos Educativos e Científicos</Link></li>
              <li><Link to="/seja-parceiro" style={{ color: '#06D6A0', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 600 }}>🏫 Seja uma Loja Parceira</Link></li>
            </ul>
          </div>

          {/* Contact & Safety */}
          <div>
            <h4 style={{ fontFamily: 'Fredoka, sans-serif', fontSize: '1.1rem', color: '#FFD166', marginBottom: '1.2rem' }}>
              Atendimento ao Cliente
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', color: '#E2E8F0', fontSize: '0.9rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Mail size={16} color="#118AB2" />
                <span>contato@omundodotata.com.br</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Phone size={16} color="#06D6A0" />
                <span>(11) 98765-4321 (WhatsApp)</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <MapPin size={16} color="#FF6B6B" />
                <span>São Paulo / Brasil</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div style={{
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          paddingTop: '1.5rem',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          color: '#94A3B8',
          fontSize: '0.85rem'
        }}>
          <div>
            © {new Date().getFullYear()} O mundo do Tatá. Feito com <Heart size={14} color="#FF6B6B" style={{ display: 'inline' }} /> por Otaviano & família.
          </div>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <span>Termos de Uso</span>
            <span>Política de Privacidade</span>
            <span>Segurança dos Experimentos</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
