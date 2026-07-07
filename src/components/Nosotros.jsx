import React from 'react';
import { AnimateIn } from './AnimateIn.jsx';
import { Shield, Users, Star, Hammer } from 'lucide-react';

const valores = [
  { icon: Shield, titulo: 'Confianza', texto: 'Más de 10 años ganándonos la confianza de nuestra comunidad.' },
  { icon: Star, titulo: 'Calidad', texto: 'Usamos solo materiales certificados: oro 14k y plata 925 auténticos.' },
  { icon: Hammer, titulo: 'Artesanía', texto: 'Cada pieza es elaborada con dedicación, precisión y amor por el oficio.' },
  { icon: Users, titulo: 'Comunidad', texto: 'Más de 27,800 familias nos siguen y confían en nosotros.' },
];

export default function Nosotros() {
  return (
    <section id="nosotros" style={{
      padding: '100px 0 80px',
      background: 'linear-gradient(180deg, var(--bg-base) 0%, var(--bg-surface) 100%)',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* BG glow left */}
      <div style={{
        position: 'absolute', top: '40%', left: '-150px',
        width: 450, height: 450, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(201,168,76,0.06) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} aria-hidden="true" />

      <div className="container">
        {/* Section header */}
        <AnimateIn direction="up">
          <div style={{ textAlign: 'center', marginBottom: 64 }}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: 'rgba(201,168,76,0.08)',
              border: '1px solid rgba(201,168,76,0.2)',
              borderRadius: 'var(--radius-full)',
              padding: '5px 14px', marginBottom: 16,
            }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--gold-primary)', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                Nuestra historia
              </span>
            </div>
            <h2 className="section-title" style={{ marginBottom: 16 }}>Quiénes Somos</h2>
            <div className="gold-divider" style={{ margin: '0 auto' }} />
          </div>
        </AnimateIn>

        {/* Two columns */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 60,
          alignItems: 'center',
          marginBottom: 80,
        }}>
          {/* Image side */}
          <AnimateIn direction="left">
            <div style={{ position: 'relative' }}>
              <div style={{
                borderRadius: 'var(--radius-xl)',
                overflow: 'hidden',
                border: '1px solid rgba(201,168,76,0.25)',
                boxShadow: '0 24px 64px rgba(0,0,0,0.6), 0 0 40px rgba(201,168,76,0.1)',
              }}>
                <img
                  src="https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=700&q=80"
                  alt="Taller de City Joyería en San Pedro de Macorís"
                  style={{ width: '100%', height: '420px', objectFit: 'cover', display: 'block' }}
                />
                <div style={{
                  position: 'absolute', inset: 0,
                  background: 'linear-gradient(to top, rgba(8,8,8,0.4) 0%, transparent 60%)',
                  borderRadius: 'var(--radius-xl)',
                }} />
              </div>

              {/* Floating stat card */}
              <div style={{
                position: 'absolute', bottom: -24, right: -20,
                background: 'rgba(8,8,8,0.9)',
                border: '1px solid rgba(201,168,76,0.35)',
                borderRadius: 'var(--radius-md)',
                padding: '16px 20px',
                backdropFilter: 'blur(16px)',
                textAlign: 'center',
                boxShadow: '0 8px 32px rgba(0,0,0,0.5), 0 0 20px rgba(201,168,76,0.1)',
              }}>
                <div style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '2rem', fontWeight: 800,
                  background: 'var(--gold-gradient)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  lineHeight: 1,
                }}>
                  +10
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: 4 }}>
                  Años de experiencia
                </div>
              </div>

              <div style={{
                position: 'absolute', top: -16, left: -16,
                background: 'rgba(8,8,8,0.9)',
                border: '1px solid rgba(201,168,76,0.35)',
                borderRadius: 'var(--radius-md)',
                padding: '14px 18px',
                backdropFilter: 'blur(16px)',
                textAlign: 'center',
                boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
              }}>
                <div style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.8rem', fontWeight: 800,
                  background: 'var(--gold-gradient)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  lineHeight: 1,
                }}>
                  27.8K
                </div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginTop: 4 }}>
                  Seguidores IG
                </div>
              </div>
            </div>
          </AnimateIn>

          {/* Text side */}
          <AnimateIn direction="right" delay={150}>
            <div>
              <h3 style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.6rem, 3vw, 2.2rem)',
                fontWeight: 700,
                color: 'var(--text-primary)',
                lineHeight: 1.3,
                marginBottom: 20,
              }}>
                Fabricantes directos en{' '}
                <span style={{
                  background: 'var(--gold-gradient)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}>
                  San Pedro de Macorís
                </span>
              </h3>

              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.75, marginBottom: 18, fontSize: '0.97rem' }}>
                City Joyería nació con la misión de ofrecer joyería auténtica y de calidad directamente al cliente, sin intermediarios. Somos fabricantes directos, lo que nos permite ofrecer los mejores precios del mercado.
              </p>

              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.75, marginBottom: 32, fontSize: '0.97rem' }}>
                Ubicados en el corazón de San Pedro de Macorís, atendemos a clientes de toda la región que buscan piezas originales en oro 14K y plata 925, con la garantía de que cada joya sale de nuestras propias manos.
              </p>

              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <a href="" target="_blank" rel="noopener noreferrer" className="btn-primary">
                  Escríbenos
                </a>
                <a href="" target="_blank" rel="noopener noreferrer" className="btn-secondary">
                  849-752-9860
                </a>
              </div>
            </div>
          </AnimateIn>
        </div>

        {/* Values grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: 20,
        }}>
          {valores.map((v, i) => {
            const Icon = v.icon;
            return (
              <AnimateIn key={v.titulo} delay={i * 100} direction="up">
                <div style={{
                  background: 'var(--bg-glass)',
                  border: '1px solid var(--border-glass)',
                  borderRadius: 'var(--radius-md)',
                  padding: '24px',
                  textAlign: 'center',
                  backdropFilter: 'blur(16px)',
                }}>
                  <div style={{
                    width: 48, height: 48,
                    borderRadius: 'var(--radius-md)',
                    background: 'rgba(201,168,76,0.1)',
                    border: '1px solid rgba(201,168,76,0.2)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    margin: '0 auto 14px',
                  }}>
                    <Icon size={22} color="var(--gold-primary)" strokeWidth={1.5} />
                  </div>
                  <h4 style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1rem', fontWeight: 700,
                    color: 'var(--text-primary)', marginBottom: 8,
                  }}>
                    {v.titulo}
                  </h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                    {v.texto}
                  </p>
                </div>
              </AnimateIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
