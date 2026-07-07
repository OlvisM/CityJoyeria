import React, { useState } from 'react';
import { AnimateIn } from './AnimateIn.jsx';
import { ShoppingBag } from 'lucide-react';

const categorias = ['Todos', 'Collares', 'Pulseras', 'Anillos', 'Aretes', 'Cadenas'];

const productos = [
  {
    id: 1, categoria: 'Collares',
    nombre: 'Collar Tejido Oro 14K',
    material: 'Oro 14K',
    imagen: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500&q=80',
  },
  {
    id: 2, categoria: 'Pulseras',
    nombre: 'Pulsera Esclava Plata 925',
    material: 'Plata 925',
    imagen: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=500&q=80',
  },
  {
    id: 3, categoria: 'Anillos',
    nombre: 'Anillo Solitario Oro 14K',
    material: 'Oro 14K',
    imagen: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=500&q=80',
  },
  {
    id: 4, categoria: 'Cadenas',
    nombre: 'Cadena Cubana Oro 14K',
    material: 'Oro 14K',
    imagen: 'https://images.unsplash.com/photo-1573408301185-9519f94f8d85?w=500&q=80',
  },
  {
    id: 5, categoria: 'Aretes',
    nombre: 'Aretes Argolla Plata 925',
    material: 'Plata 925',
    imagen: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?w=500&q=80',
  },
  {
    id: 6, categoria: 'Collares',
    nombre: 'Collar Diamantado Plata',
    material: 'Plata 925',
    imagen: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500&q=80',
  },
  {
    id: 7, categoria: 'Pulseras',
    nombre: 'Pulsera Tejida Oro 14K',
    material: 'Oro 14K',
    imagen: 'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=500&q=80',
  },
  {
    id: 8, categoria: 'Anillos',
    nombre: 'Banda Matrimonial Oro',
    material: 'Oro 14K',
    imagen: 'https://images.unsplash.com/photo-1543294001-f7cd5d7fb516?w=500&q=80',
  },
];

function ProductCard({ producto, delay }) {
  const [hovered, setHovered] = useState(false);

  return (
    <AnimateIn delay={delay} direction="up">
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          background: hovered ? 'var(--bg-card-hover)' : 'var(--bg-card)',
          border: `1px solid ${hovered ? 'rgba(201,168,76,0.4)' : 'rgba(255,255,255,0.06)'}`,
          borderRadius: 'var(--radius-lg)',
          overflow: 'hidden',
          transition: 'all 0.35s cubic-bezier(0.34,1.20,0.64,1)',
          transform: hovered ? 'translateY(-6px)' : 'none',
          boxShadow: hovered ? 'var(--shadow-card-hover)' : 'var(--shadow-card)',
          cursor: 'pointer',
        }}
      >
        <div style={{ position: 'relative', paddingTop: '75%', overflow: 'hidden' }}>
          <img
            src={producto.imagen}
            alt={producto.nombre}
            loading="lazy"
            style={{
              position: 'absolute', inset: 0,
              width: '100%', height: '100%',
              objectFit: 'cover',
              transition: 'transform 0.5s ease',
              transform: hovered ? 'scale(1.07)' : 'scale(1)',
            }}
          />
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(to top, rgba(8,8,8,0.7) 0%, transparent 60%)',
          }} />
          <span style={{
            position: 'absolute', top: 12, right: 12,
            background: 'rgba(201,168,76,0.15)',
            border: '1px solid rgba(201,168,76,0.4)',
            borderRadius: 'var(--radius-full)',
            padding: '4px 10px',
            fontSize: '0.7rem',
            color: 'var(--gold-primary)',
            fontWeight: 600,
            letterSpacing: '0.05em',
            backdropFilter: 'blur(8px)',
          }}>
            {producto.material}
          </span>
        </div>

        <div style={{ padding: '16px' }}>
          <h3 style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1rem',
            fontWeight: 600,
            color: 'var(--text-primary)',
            marginBottom: '12px',
            lineHeight: 1.3,
          }}>
            {producto.nombre}
          </h3>
          <a
            href="https://wa.me/18297709860?text=Hola, me interesa el producto: "
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            style={{ width: '100%', justifyContent: 'center', padding: '10px 16px', fontSize: '0.85rem' }}
          >
            <ShoppingBag size={15} />
            Consultar precio
          </a>
        </div>
      </div>
    </AnimateIn>
  );
}

export default function Productos() {
  const [catActiva, setCatActiva] = useState('Todos');

  const filtrados = catActiva === 'Todos'
    ? productos
    : productos.filter(p => p.categoria === catActiva);

  return (
    <section id="productos" style={{ padding: '100px 0 80px', background: 'var(--bg-base)' }}>
      <div className="container">
        {/* Header */}
        <AnimateIn direction="up">
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: 'rgba(201,168,76,0.08)',
              border: '1px solid rgba(201,168,76,0.2)',
              borderRadius: 'var(--radius-full)',
              padding: '5px 14px',
              marginBottom: 16,
            }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--gold-primary)', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                Catálogo
              </span>
            </div>
            <h2 className="section-title" style={{ marginBottom: 16 }}>Nuestros Productos</h2>
            <p className="section-subtitle" style={{ maxWidth: 520, margin: '0 auto' }}>
              Piezas únicas fabricadas con los más altos estándares de calidad, disponibles en oro 14k y plata 925.
            </p>
            <div className="gold-divider" style={{ margin: '24px auto 0' }} />
          </div>
        </AnimateIn>

        {/* Filtros */}
        <AnimateIn delay={100} direction="up">
          <div style={{
            display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center',
            marginBottom: 48,
          }}>
            {categorias.map(cat => (
              <button
                key={cat}
                onClick={() => setCatActiva(cat)}
                style={{
                  padding: '8px 20px',
                  borderRadius: 'var(--radius-full)',
                  border: catActiva === cat ? '1px solid var(--gold-primary)' : '1px solid rgba(255,255,255,0.1)',
                  background: catActiva === cat ? 'rgba(201,168,76,0.15)' : 'transparent',
                  color: catActiva === cat ? 'var(--gold-primary)' : 'var(--text-secondary)',
                  fontSize: '0.875rem',
                  fontWeight: catActiva === cat ? 600 : 400,
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  minHeight: 44,
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </AnimateIn>

        {/* Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
          gap: 24,
        }}>
          {filtrados.map((producto, i) => (
            <ProductCard key={producto.id} producto={producto} delay={i * 80} />
          ))}
        </div>

        {/* CTA bottom */}
        <AnimateIn delay={200} direction="up">
          <div style={{ textAlign: 'center', marginTop: 52 }}>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 20, fontSize: '1rem' }}>
              ¿No encuentras lo que buscas? Fabricamos piezas a la medida.
            </p>
            <a
              href="https://wa.me/18297709860?text=Hola, quiero una pieza personalizada"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              Pedir pieza personalizada
            </a>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
