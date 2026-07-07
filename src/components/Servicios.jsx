import React, { useState } from 'react';
import { AnimateIn } from './AnimateIn.jsx';
import { Gem, Wrench, ShoppingCart, Layers, Sparkles, Award } from 'lucide-react';

const servicios = [
  {
    icon: ShoppingCart,
    titulo: 'Compra & Venta',
    descripcion: 'Adquirimos y vendemos piezas de oro y plata al mejor precio del mercado. Tasaciones honestas y transparentes.',
    detalle: ['Oro 14K y 18K', 'Plata 925', 'Cotización inmediata', 'Pago en efectivo'],
    color: '#C9A84C',
  },
  {
    icon: Layers,
    titulo: 'Fabricación',
    descripcion: 'Somos fabricantes directos. Creamos piezas únicas desde cero según tus diseños y especificaciones.',
    detalle: ['Diseño personalizado', 'Modelos exclusivos', 'Cadenas, anillos, aretes', 'Entregas rápidas'],
    color: '#F0C96E',
  },
  {
    icon: Wrench,
    titulo: 'Reparación',
    descripcion: 'Restauramos tus joyas a su estado original. Soldaduras, cambios de engaste, pulido y más.',
    detalle: ['Soldaduras profesionales', 'Cambio de engaste', 'Pulido y brillo', 'Garantía en reparaciones'],
    color: '#C9A84C',
  },
  {
    icon: Gem,
    titulo: 'Oro 14K',
    descripcion: 'Trabajamos exclusivamente con oro de 14 kilates, garantizando la pureza y durabilidad de cada pieza.',
    detalle: ['Certificado de pureza', 'Colores: amarillo, blanco, rosado', 'Alta resistencia', 'Precio justo'],
    color: '#F0C96E',
  },
  {
    icon: Sparkles,
    titulo: 'Plata 925',
    descripcion: 'Piezas en plata esterlina 925 de la más alta calidad. Perfectas para uso diario y ocasiones especiales.',
    detalle: ['Plata esterlina pura', 'Antimancha', 'Diseños modernos', 'Gran variedad'],
    color: '#C9A84C',
  },
  {
    icon: Award,
    titulo: 'Garantía Total',
    descripcion: 'Todas nuestras piezas tienen garantía. Tu satisfacción es nuestra prioridad.',
    detalle: ['Garantía por defecto', 'Cambios y devoluciones', 'Atención personalizada', 'Post-venta incluido'],
    color: '#F0C96E',
  },
];

function ServiceCard({ servicio, delay }) {
  const [hovered, setHovered] = useState(false);
  const Icon = servicio.icon;

  return (
    <AnimateIn delay={delay} direction="up">
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          background: hovered
            ? 'linear-gradient(135deg, rgba(201,168,76,0.08) 0%, rgba(30,30,30,1) 100%)'
            : 'var(--bg-card)',
          border: `1px solid ${hovered ? 'rgba(201,168,76,0.35)' : 'rgba(255,255,255,0.06)'}`,
          borderRadius: 'var(--radius-lg)',
          padding: '28px',
          transition: 'all 0.35s cubic-bezier(0.34,1.20,0.64,1)',
          transform: hovered ? 'translateY(-5px)' : 'none',
          boxShadow: hovered ? 'var(--shadow-card-hover)' : 'none',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Icon */}
        <div style={{
          width: 52, height: 52,
          borderRadius: 'var(--radius-md)',
          background: `rgba(201,168,76,${hovered ? '0.2' : '0.1'})`,
          border: '1px solid rgba(201,168,76,0.25)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          marginBottom: 20,
          transition: 'all 0.3s ease',
          boxShadow: hovered ? '0 0 24px rgba(201,168,76,0.2)' : 'none',
        }}>
          <Icon size={24} color={servicio.color} strokeWidth={1.5} />
        </div>

        <h3 style={{
          fontFamily: 'var(--font-display)',
          fontSize: '1.15rem',
          fontWeight: 700,
          color: 'var(--text-primary)',
          marginBottom: 10,
        }}>
          {servicio.titulo}
        </h3>

        <p style={{
          fontSize: '0.9rem',
          color: 'var(--text-secondary)',
          lineHeight: 1.65,
          marginBottom: 20,
          flex: 1,
        }}>
          {servicio.descripcion}
        </p>

        <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 7 }}>
          {servicio.detalle.map(item => (
            <li key={item} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              <div style={{
                width: 5, height: 5, borderRadius: '50%',
                background: 'var(--gold-gradient)', flexShrink: 0,
              }} />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </AnimateIn>
  );
}

export default function Servicios() {
  return (
    <section id="servicios" style={{
      padding: '100px 0 80px',
      background: 'linear-gradient(180deg, var(--bg-surface) 0%, var(--bg-base) 100%)',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* BG decoration */}
      <div style={{
        position: 'absolute', top: '50%', right: '-200px',
        width: 500, height: 500, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(201,168,76,0.05) 0%, transparent 70%)',
        transform: 'translateY(-50%)',
        pointerEvents: 'none',
      }} aria-hidden="true" />

      <div className="container">
        <AnimateIn direction="up">
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: 'rgba(201,168,76,0.08)',
              border: '1px solid rgba(201,168,76,0.2)',
              borderRadius: 'var(--radius-full)',
              padding: '5px 14px',
              marginBottom: 16,
            }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--gold-primary)', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                Lo que ofrecemos
              </span>
            </div>
            <h2 className="section-title" style={{ marginBottom: 16 }}>Nuestros Servicios</h2>
            <p className="section-subtitle" style={{ maxWidth: 500, margin: '0 auto' }}>
              Más de 10 años brindando excelencia en joyería. Desde fabricación hasta reparación, somos tu joyería de confianza.
            </p>
            <div className="gold-divider" style={{ margin: '24px auto 0' }} />
          </div>
        </AnimateIn>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: 24,
        }}>
          {servicios.map((s, i) => (
            <ServiceCard key={s.titulo} servicio={s} delay={i * 90} />
          ))}
        </div>

        {/* Bottom banner */}
        <AnimateIn delay={300} direction="up">
          <div style={{
            marginTop: 60,
            background: 'linear-gradient(135deg, rgba(201,168,76,0.12) 0%, rgba(201,168,76,0.04) 100%)',
            border: '1px solid rgba(201,168,76,0.25)',
            borderRadius: 'var(--radius-xl)',
            padding: '36px 40px',
            display: 'flex', flexWrap: 'wrap',
            alignItems: 'center', justifyContent: 'space-between',
            gap: 24,
          }}>
            <div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', color: 'var(--text-primary)', marginBottom: 8 }}>
                ¿Tienes una pieza que reparar?
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                Trae tu joya y recibe una cotización gratis en minutos.
              </p>
            </div>
            <a
              href="https://wa.me/18297709860?text=Hola, quiero cotizar una reparación"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Cotizar reparación
            </a>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
