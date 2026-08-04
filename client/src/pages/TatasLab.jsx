import React, { useState } from 'react';
import { Sparkles, FlaskConical, AlertTriangle, CheckCircle2, ChevronDown, ChevronUp, ShieldCheck } from 'lucide-react';
import { diyProjects } from '../data/diyProjects';

export default function TatasLab() {
  const [openId, setOpenId] = useState(diyProjects[0].id);

  const toggleProject = (id) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="container" style={{ padding: '3.5rem 1.5rem' }}>
      {/* Header */}
      <div style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto 3rem auto' }}>
        <div className="badge badge-science" style={{ marginBottom: '0.85rem' }}>
          <FlaskConical size={14} /> Laboratório de Experimentos do Tatá
        </div>
        <h1 style={{ fontSize: '2.6rem', marginBottom: '0.85rem' }}>
          9 Projetos Científicos DIY Verificados! 🧪💥
        </h1>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '1.1rem', lineHeight: 1.6 }}>
          Aprenda como funciona a ciência na prática! Experimentos feitos com materiais recicláveis e seguros para fazer em família.
        </p>
      </div>

      {/* Projects List Accordion / Cards Grid */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '900px', margin: '0 auto' }}>
        {diyProjects.map(project => {
          const isOpen = openId === project.id;
          return (
            <div key={project.id} className="glass-card" style={{
              overflow: 'hidden',
              border: isOpen ? '2px solid #118AB2' : '1px solid var(--color-border-light)'
            }}>
              {/* Header Card Row */}
              <div
                onClick={() => toggleProject(project.id)}
                style={{
                  padding: '1.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  cursor: 'pointer',
                  backgroundColor: isOpen ? 'rgba(17, 138, 178, 0.05)' : 'transparent'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '14px',
                    background: project.difficultyColor === 'mint' ? 'linear-gradient(135deg, #06D6A0, #118AB2)' :
                                project.difficultyColor === 'cyan' ? 'linear-gradient(135deg, #118AB2, #8338EC)' :
                                'linear-gradient(135deg, #FFD166, #FF6B6B)',
                    color: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <FlaskConical size={22} />
                  </div>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2px' }}>
                      <span className={`badge ${project.difficultyColor === 'mint' ? 'badge-science' : 'badge-fever'}`}>
                        Nível: {project.difficulty}
                      </span>
                    </div>
                    <h3 style={{ fontSize: '1.25rem', color: 'var(--color-text-dark)' }}>{project.title}</h3>
                  </div>
                </div>

                <div>
                  {isOpen ? <ChevronUp size={24} color="#118AB2" /> : <ChevronDown size={24} color="#94A3B8" />}
                </div>
              </div>

              {/* Expanded Body Content */}
              {isOpen && (
                <div style={{ padding: '0 1.5rem 1.75rem 1.5rem', borderTop: '1px solid var(--color-border-light)' }}>
                  {/* Science Explanation Box */}
                  <div style={{
                    background: 'linear-gradient(135deg, rgba(6, 214, 160, 0.1), rgba(17, 138, 178, 0.08))',
                    padding: '1.25rem',
                    borderRadius: '16px',
                    marginTop: '1.25rem',
                    marginBottom: '1.5rem'
                  }}>
                    <h4 style={{ fontFamily: 'Fredoka, sans-serif', color: '#118AB2', fontSize: '1.1rem', marginBottom: '0.4rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <Sparkles size={18} /> Como funciona a ciência por trás do projeto?
                    </h4>
                    <p style={{ fontSize: '0.95rem', color: 'var(--color-text-dark)', lineHeight: 1.5 }}>
                      {project.scienceExplanation}
                    </p>
                  </div>

                  {/* Materials Checklist */}
                  <h4 style={{ fontFamily: 'Fredoka, sans-serif', fontSize: '1.1rem', marginBottom: '0.6rem' }}>
                    📦 Materiais Necessários:
                  </h4>
                  <ul style={{ listStyle: 'none', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.5rem', marginBottom: '1.5rem' }}>
                    {project.materials.map((mat, idx) => (
                      <li key={idx} style={{ fontSize: '0.9rem', color: '#475569', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <CheckCircle2 size={16} color="#06D6A0" /> {mat}
                      </li>
                    ))}
                  </ul>

                  {/* Step-by-Step Instructions */}
                  <h4 style={{ fontFamily: 'Fredoka, sans-serif', fontSize: '1.1rem', marginBottom: '0.6rem' }}>
                    🚀 Passo a Passo:
                  </h4>
                  <ol style={{ paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.65rem', marginBottom: '1.5rem', fontSize: '0.95rem', color: 'var(--color-text-dark)' }}>
                    {project.steps.map((step, idx) => (
                      <li key={idx} style={{ lineHeight: 1.5 }}>{step}</li>
                    ))}
                  </ol>

                  {/* Safety Warning */}
                  <div style={{
                    background: 'rgba(255, 107, 107, 0.1)',
                    border: '1px solid rgba(255, 107, 107, 0.3)',
                    padding: '0.85rem 1rem',
                    borderRadius: '12px',
                    color: '#FF6B6B',
                    fontSize: '0.88rem',
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}>
                    <AlertTriangle size={18} />
                    <span>{project.safetyWarning}</span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
