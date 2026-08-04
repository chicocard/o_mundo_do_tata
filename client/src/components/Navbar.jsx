import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Atom, Palette, FlaskConical, Heart, Store, ShieldCheck, Moon, Sun, User, LayoutDashboard } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { cartCount, setIsCartOpen } = useCart();
  const { isAdmin, toggleAdminMode, user } = useAuth();
  const [isDark, setIsDark] = useState(false);
  const location = useLocation();

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.body.classList.toggle('dark-theme');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <header style={{
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      backdropFilter: 'blur(16px)',
      backgroundColor: isDark ? 'rgba(15, 23, 42, 0.85)' : 'rgba(255, 255, 255, 0.88)',
      borderBottom: isDark ? '1px solid #2A364F' : '1px solid #E2E8F0',
      transition: 'all 0.3s ease'
    }}>
      {/* Top Banner: Max Price & Hand-painted Highlights */}
      <div style={{
        background: 'linear-gradient(90deg, #1B1B3A, #118AB2, #FF6B6B)',
        color: '#FFFFFF',
        textAlign: 'center',
        padding: '0.4rem 1rem',
        fontSize: '0.85rem',
        fontWeight: 600,
        fontFamily: 'Fredoka, sans-serif',
        letterSpacing: '0.02em',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.75rem'
      }}>
        <span>✨ Etiquetas Autoadesivas Desenhadas pelo Tatá & Turminha (8-10 anos)!</span>
        <span style={{ opacity: 0.7 }}>•</span>
        <span>🚀 Catalogação com Preço Máximo até R$ 40,00</span>
        <button
          onClick={toggleAdminMode}
          style={{
            marginLeft: 'auto',
            background: isAdmin ? '#FFD166' : 'rgba(255,255,255,0.2)',
            color: isAdmin ? '#1B1B3A' : '#FFFFFF',
            border: 'none',
            borderRadius: '12px',
            padding: '2px 8px',
            fontSize: '0.75rem',
            fontWeight: 700,
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '4px'
          }}
          title="Alternar Modo Administrador para gestão de pedidos e catálogo"
        >
          <LayoutDashboard size={12} />
          {isAdmin ? 'Modo Admin: ATIVO' : 'Painel Admin'}
        </button>
      </div>

      <div className="container" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: '76px'
      }}>
        {/* Brand Logo */}
        <Link to="/" style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          textDecoration: 'none'
        }}>
          <img src="/assets/favicon.svg" alt="O mundo do Tatá Logo" style={{ width: '42px', height: '42px' }} className="animate-spin-slow" />
          <div>
            <span style={{
              fontSize: '1.45rem',
              fontWeight: 800,
              fontFamily: 'Fredoka, sans-serif',
              color: isDark ? '#FFFFFF' : '#1B1B3A',
              lineHeight: 1.1,
              display: 'block'
            }}>
              O mundo do <span className="text-gradient-tata">Tatá</span>
            </span>
            <span style={{
              fontSize: '0.7rem',
              fontWeight: 700,
              color: '#06D6A0',
              textTransform: 'uppercase',
              letterSpacing: '0.08em'
            }}>
              Ciência, Brincadeiras & Arte
            </span>
          </div>
        </Link>

        {/* Navigation Links */}
        <nav style={{
          display: 'flex',
          alignItems: 'center',
          gap: '1.25rem'
        }}>
          <Link to="/" style={{
            textDecoration: 'none',
            color: isActive('/') ? '#118AB2' : isDark ? '#E2E8F0' : '#1E293B',
            fontWeight: isActive('/') ? 700 : 600,
            fontSize: '0.95rem'
          }}>
            Home
          </Link>

          <Link to="/estudio-de-artes" style={{
            textDecoration: 'none',
            color: isActive('/estudio-de-artes') ? '#FF6B6B' : isDark ? '#FFD166' : '#FF6B6B',
            fontWeight: 700,
            fontSize: '0.95rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.35rem',
            background: 'rgba(255, 107, 107, 0.12)',
            padding: '0.35rem 0.85rem',
            borderRadius: '999px',
            border: '1px solid rgba(255, 107, 107, 0.3)'
          }}>
            <Palette size={16} />
            Artes do Tatá (8-10 anos)
          </Link>

          <Link to="/catalogo" style={{
            textDecoration: 'none',
            color: isActive('/catalogo') ? '#118AB2' : isDark ? '#E2E8F0' : '#1E293B',
            fontWeight: isActive('/catalogo') ? 700 : 600,
            fontSize: '0.95rem'
          }}>
            Catálogo (até R$40)
          </Link>

          <Link to="/laboratorio-diy" style={{
            textDecoration: 'none',
            color: isActive('/laboratorio-diy') ? '#06D6A0' : isDark ? '#E2E8F0' : '#1E293B',
            fontWeight: isActive('/laboratorio-diy') ? 700 : 600,
            fontSize: '0.95rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.35rem'
          }}>
            <FlaskConical size={16} color="#06D6A0" />
            Laboratório DIY
          </Link>

          <Link to="/quem-e-o-tata" style={{
            textDecoration: 'none',
            color: isActive('/quem-e-o-tata') ? '#8338EC' : isDark ? '#E2E8F0' : '#1E293B',
            fontWeight: isActive('/quem-e-o-tata') ? 700 : 600,
            fontSize: '0.95rem'
          }}>
            Quem é o Tatá
          </Link>

          <Link to="/seja-parceiro" style={{
            textDecoration: 'none',
            color: isActive('/seja-parceiro') ? '#118AB2' : isDark ? '#94A3B8' : '#64748B',
            fontSize: '0.88rem'
          }}>
            Lojas Parceiras
          </Link>
        </nav>

        {/* User Controls & Cart Button */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem'
        }}>
          {/* Dashboard Customer Link */}
          <Link to="/painel-cliente" style={{
            color: isDark ? '#E2E8F0' : '#1E293B',
            padding: '0.5rem',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            textDecoration: 'none'
          }} title="Meus Pedidos e Rastreamento">
            <User size={20} />
          </Link>

          {/* Theme Toggle */}
          <button onClick={toggleTheme} style={{
            background: 'none',
            border: 'none',
            color: isDark ? '#FFD166' : '#64748B',
            cursor: 'pointer',
            padding: '0.5rem',
            display: 'flex',
            alignItems: 'center'
          }} title="Alternar tema">
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          {/* Cart Drawer Trigger */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="btn btn-primary"
            style={{
              position: 'relative',
              padding: '0.65rem 1.15rem',
              fontSize: '0.95rem'
            }}
          >
            <ShoppingBag size={18} />
            <span>Carrinho</span>
            {cartCount > 0 && (
              <span style={{
                position: 'absolute',
                top: '-6px',
                right: '-6px',
                background: '#FF6B6B',
                color: '#FFFFFF',
                fontSize: '0.75rem',
                fontWeight: 800,
                width: '22px',
                height: '22px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '2px solid #FFFFFF'
              }}>
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
