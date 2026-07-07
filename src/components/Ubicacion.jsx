import React, { useState } from 'react';
import { AnimateIn } from './AnimateIn.jsx';
import { MapPin, Phone, Clock, Navigation, ExternalLink, Copy, Check } from 'lucide-react';

const infoItems = [
  {
    icon: MapPin,
    titulo: 'Dirección',
    lineas: ['Hermanos Pegurina, San Pedro de Macorís', 'República Dominicana'],
    accion: null,
  },
  {
    icon: Phone,
    titulo: 'Teléfonos',
    lineas: ['829-770-9860', '849-752-9860'],
    accion: { label: 'WhatsApp', href: '' },
  },
  {
    icon: Clock,
    titulo: 'Horario',
    lineas: ['Lunes – Sábado: 9:00am – 7:00pm', 'Domingo: 10:00am – 3:00pm'],
    accion: null,
  },
];

function CopyBtn({ text }) {
  const [copied, setCopied] = useState(false);
  const handle = () => {
    navigator.clipboard.writeText(text).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button
      onClick={handle}
      aria-label="Copiar dirección"
      title="Copiar dirección"
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 6,
        marginTop: 10,
        background: 'rgba(201,168,76,0.1)',
        border: '1px solid rgba(201,168,76,0.3)',
        borderRadius: 'var(--radius-full)',
        padding: '6px 14px',
        color: 'var(--gold-primary)',
        fontSize: '0.78rem',
        fontWeight: 600,
        cursor: 'pointer',
        transition: 'all 0.2s',
        minHeight: 36,
      }}
    >
      {copied ? <Check size={13} /> : <Copy size={13} />}
      {copied ? '¡Copiado!' : 'Copiar dirección'}
    </button>
  );
}

export default function Ubicacion() {
  return (
    <section
      id="ubicacion"
      style={{
        padding: '100px 0 80px',
        background: 'linear-gradient(180deg, var(--bg-surface) 0%, var(--bg-base) 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* BG glow */}
      <div style={{
        position: 'absolute', bottom: '-100px', left: '50%',
        transform: 'translateX(-50%)',
        width: 700, height: 400, borderRadius: '50%',
        background: 'radial-gradient(ellipse, rgba(201,168,76,0.05) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} aria-hidden="true" />

      <div className="container">
        {/* Header */}
        <AnimateIn direction="up">
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: 'rgba(201,168,76,0.08)',
              border: '1px solid rgba(201,168,76,0.2)',
              borderRadius: 'var(--radius-full)',
              padding: '5px 14px', marginBottom: 16,
            }}>
              <MapPin size={13} color="var(--gold-primary)" />
              <span style={{ fontSize: '0.75rem', color: 'var(--gold-primary)', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                Dónde encontrarnos
              </span>
            </div>
            <h2 className="section-title" style={{ marginBottom: 16 }}>Nuestra Ubicación</h2>
            <p className="section-subtitle" style={{ maxWidth: 500, margin: '0 auto' }}>
              Visítanos en San Pedro de Macorís. Estamos listos para atenderte y mostrarte nuestra colección.
            </p>
            <div className="gold-divider" style={{ margin: '24px auto 0' }} />
          </div>
        </AnimateIn>

        {/* Two columns: info + map */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 40,
          alignItems: 'start',
        }}>

          {/* Info cards */}
          <AnimateIn direction="left">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {infoItems.map((item, i) => {
                const Icon = item.icon;
                return (
                  <AnimateIn key={item.titulo} delay={i * 100} direction="left">
                    <div style={{
                      background: 'var(--bg-card)',
                      border: '1px solid var(--border-subtle)',
                      borderRadius: 'var(--radius-md)',
                      padding: '22px 24px',
                      display: 'flex',
                      gap: 18,
                      alignItems: 'flex-start',
                      transition: 'border-color 0.25s',
                    }}
                      onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(201,168,76,0.3)'}
                      onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'}
                    >
                      <div style={{
                        width: 44, height: 44, flexShrink: 0,
                        borderRadius: 'var(--radius-sm)',
                        background: 'rgba(201,168,76,0.1)',
                        border: '1px solid rgba(201,168,76,0.2)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                      }}>
                        <Icon size={20} color="var(--gold-primary)" strokeWidth={1.5} />
                      </div>
                      <div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 6 }}>
                          {item.titulo}
                        </div>
                        {item.lineas.map(l => (
                          <div key={l} style={{ fontSize: '0.95rem', color: 'var(--text-primary)', lineHeight: 1.6 }}>{l}</div>
                        ))}
                        {item.titulo === 'Dirección' && (
                          <CopyBtn text="Hermanos Pegurina, San Pedro de Macorís, República Dominicana" />
                        )}
                        {item.accion && (
                          <a
                            href={item.accion.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                              display: 'inline-flex', alignItems: 'center', gap: 6,
                              marginTop: 10,
                              background: 'rgba(37,211,102,0.1)',
                              border: '1px solid rgba(37,211,102,0.3)',
                              borderRadius: 'var(--radius-full)',
                              padding: '6px 14px',
                              color: '#25D366',
                              fontSize: '0.78rem',
                              fontWeight: 600,
                              textDecoration: 'none',
                              minHeight: 36,
                            }}
                          >
                            <Phone size={12} /> {item.accion.label}
                          </a>
                        )}
                      </div>
                    </div>
                  </AnimateIn>
                );
              })}

              {/* Directions button */}
              <AnimateIn delay={350} direction="left">
                <a
                  href="https://maps.app.goo.gl/gexSUXpyhDzPFvxq9?g_st=com.google.maps.preview.copy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                  style={{ width: '100%', justifyContent: 'center', marginTop: 4 }}
                >
                  <Navigation size={18} />
                  Cómo llegar
                  <ExternalLink size={14} />
                </a>
              </AnimateIn>
            </div>
          </AnimateIn>

         {/* Google Maps embed */}
<AnimateIn direction="right" delay={100}>
  <div style={{
    borderRadius: 'var(--radius-xl)',
    overflow: 'hidden',
    border: '1px solid rgba(201,168,76,0.25)',
    boxShadow: '0 24px 64px rgba(0,0,0,0.5), 0 0 40px rgba(201,168,76,0.08)',
    background: 'var(--bg-card)',
    position: 'relative',
  }}>
    {/* Map header */}
    <div style={{
      padding: '14px 20px',
      borderBottom: '1px solid rgba(255,255,255,0.06)',
      display: 'flex', alignItems: 'center', gap: 10,
      background: 'var(--bg-card)',
    }}>
      <div style={{
        width: 32, height: 32,
        borderRadius: '50%',
        background: 'var(--gold-gradient)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0,
      }}>
        <MapPin size={20} color="black" fill="red" strokeWidth={2} />
      </div>
      <div>
        <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>City Joyería</div>
        <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>San Pedro de Macorís</div>
      </div>
    </div>

    {/* Iframe map */}
    <div style={{ position: 'relative', paddingTop: '75%' }}>
      <iframe
        title="Ubicación City Joyería en Google Maps"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3784.140228383344!2d-69.29527302390299!3d18.459385570494444!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8eaf611f710da459%3A0xc1fe15567d8478e6!2scity%20joyeria!5e0!3m2!1ses-419!2sdo!4v1718288000000!5m2!1ses-419!2sdo"
        style={{
          position: 'absolute', inset: 0,
          width: '100%', height: '100%',
          border: 'none',
          filter: 'invert(90%) hue-rotate(180deg) brightness(0.85) contrast(0.9)',
        }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>

    {/* Map footer */}
    <div style={{
      padding: '12px 20px',
      borderTop: '1px solid rgba(255,255,255,0.06)',
      display: 'flex', justifyContent: 'flex-end',
    }}>
      <a
        href="https://www.google.com/maps/place/?q=place_id:ChIJWaQNcR9hr44R5niEfVb1_sE"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: 'flex', alignItems: 'center', gap: 5,
          fontSize: '0.78rem', color: 'var(--gold-primary)',
          textDecoration: 'none', fontWeight: 500,
        }}
      >
        Abrir en Google Maps <ExternalLink size={12} />
      </a>
    </div>
  </div>
</AnimateIn>
          </div>
      </div>
    </section>
    
  );
}
