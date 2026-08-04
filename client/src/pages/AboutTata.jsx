import React from 'react';
import { Sparkles, Heart, Palette, Rocket, Award, Camera } from 'lucide-react';

export default function AboutTata() {
  const photos = [
    { url: '/assets/tata/tata_pool.jpg', caption: 'Otaviano (Tatá) se divertindo na piscina' },
    { url: '/assets/tata/tata_bowtie.jpg', caption: 'Tatá elegante de gravata borboleta e suspensórios' },
    { url: '/assets/tata/tata_experiment.jpg', caption: 'Tatá no laboratório testando um experimento de física' },
    { url: '/assets/tata/tata_hat.jpg', caption: 'Tatá de chapéu olhando curioso para o futuro' },
    { url: '/assets/tata/tata_smile_black.jpg', caption: 'Sorrisão do Tatá pronto para desenhar novas etiquetas' },
    { url: '/assets/tata/tata_thumbsup.jpg', caption: 'Joinha do Tatá aprovando as invenções!' },
    { url: '/assets/tata/tata_red.jpg', caption: 'Tatá imaginando novos temas de dinossauros espaciais' },
    { url: '/assets/tata/tata_table_red.jpg', caption: 'No estúdio planejando novos projetos científicos' }
  ];

  return (
    <div className="container" style={{ padding: '3.5rem 1.5rem' }}>
      {/* Hero Intro */}
      <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 3.5rem auto' }}>
        <div className="badge badge-tatart" style={{ marginBottom: '1rem' }}>
          <Sparkles size={14} /> Conheça o Criador do Projeto
        </div>
        <h1 style={{ fontSize: '2.8rem', marginBottom: '1rem' }}>
          Quem é o <span className="text-gradient-tata">Tatá?</span> 👦🏻✨
        </h1>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '1.15rem', lineHeight: 1.7 }}>
          Otaviano é um menino curioso, apaixonado por experimentos científicos, dinossauros espaciais e artes manuais. Ao lado de seus colegas da escola (de 8 a 10 anos), ele transforma ideias imaginativas em etiquetas autoadesivas e brinquedos acessíveis!
        </p>
      </div>

      {/* Real Photos Gallery Grid */}
      <div style={{ marginBottom: '4rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
          <Camera size={22} color="#FF6B6B" />
          <h2 style={{ fontFamily: 'Fredoka, sans-serif', fontSize: '1.8rem' }}>
            Galeria Completa de Fotos Reais do Tatá
          </h2>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '1.5rem'
        }}>
          {photos.map((photo, idx) => (
            <div key={idx} className="glass-card" style={{ overflow: 'hidden', border: '3px solid #FFD166' }}>
              <img src={photo.url} alt={photo.caption} style={{ width: '100%', height: '260px', objectFit: 'cover' }} />
              <div style={{ padding: '1rem', textAlign: 'center' }}>
                <p style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--color-text-dark)' }}>
                  {photo.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* The Story & Manifesto Box */}
      <div className="tatart-box" style={{ padding: '3rem 2.5rem' }}>
        <h3 style={{ fontFamily: 'Fredoka, sans-serif', fontSize: '1.8rem', color: '#1B1B3A', marginBottom: '1rem' }}>
          🎨 A História do Estúdio de Artes da Turminha
        </h3>
        <p style={{ fontSize: '1.05rem', lineHeight: 1.7, color: '#334155', marginBottom: '1.25rem' }}>
          Tudo começou na sala de aula quando Otaviano e seus colegas de 8 a 10 anos começaram a desenhar personagens em papéis adesivos para personalizar os próprios cadernos e estojos. A notícia se espalhou na escola e os outros alunos adoraram!
        </p>
        <p style={{ fontSize: '1.05rem', lineHeight: 1.7, color: '#334155' }}>
          Hoje, as artes da turminha são reproduzidas em etiquetas autoadesivas impermeáveis e vendidas por valores muito amigáveis (entre R$ 4,90 e R$ 19,90), garantindo que todas as crianças possam ter um pedacinho dessa imaginação no seu material escolar!
        </p>
      </div>
    </div>
  );
}
