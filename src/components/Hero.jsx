import React, { useEffect, useRef } from 'react';
import { Phone, MapPin, Star, ChevronDown } from 'lucide-react';

// Floating particles canvas
function ParticleCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let raf;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const particles = Array.from({ length: 60 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2 + 0.5,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      opacity: Math.random() * 0.6 + 0.1,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(201, 168, 76, ${p.opacity})`;
        ctx.fill();
      });
      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute', inset: 0,
        width: '100%', height: '100%',
        pointerEvents: 'none',
        zIndex: 1,
      }}
      aria-hidden="true"
    />
  );
}

export default function Hero() {
  return (
    <section
      id="hero"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        background: 'var(--bg-base)',
      }}
    >
      {/* Background image with overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `url('https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=1400&q=80')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        zIndex: 0,
      }} aria-hidden="true" />

      {/* Dark gradient overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(135deg, rgba(8,8,8,0.92) 0%, rgba(8,8,8,0.75) 50%, rgba(8,8,8,0.88) 100%)',
        zIndex: 1,
      }} aria-hidden="true" />

      {/* Gold radial glow */}
      <div style={{
        position: 'absolute',
        top: '30%', left: '55%',
        width: '600px', height: '600px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(201,168,76,0.12) 0%, transparent 70%)',
        transform: 'translate(-50%, -50%)',
        zIndex: 1,
        pointerEvents: 'none',
      }} aria-hidden="true" />

      <ParticleCanvas />

      <div className="container" style={{ position: 'relative', zIndex: 2, paddingTop: '100px', paddingBottom: '60px' }}>
        <div style={{ maxWidth: '720px' }}>
          {/* Badge */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: 'rgba(201, 168, 76, 0.12)',
            border: '1px solid rgba(201, 168, 76, 0.35)',
            borderRadius: 'var(--radius-full)',
            padding: '6px 16px',
            marginBottom: '28px',
            animation: 'fadeSlideIn 0.8s ease forwards',
          }}>
            <Star size={14} color="var(--gold-primary)" fill="var(--gold-primary)" />
            <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--gold-primary)', fontWeight: 500, letterSpacing: '0.05em' }}>
              Fabricantes Directos · San Pedro de Macorís
            </span>
          </div>

          {/* Main headline */}
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.5rem, 7vw, 4.5rem)',
            fontWeight: 900,
            lineHeight: 1.1,
            marginBottom: '24px',
            animation: 'fadeSlideIn 0.8s ease 0.15s both',
          }}>
            <span style={{ color: 'var(--text-primary)' }}>Joyería que</span>
            <br />
            <span style={{
              background: 'var(--gold-gradient)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              Cuenta Historias
            </span>
          </h1>

          {/* Subtitle */}
          <p style={{
            fontSize: 'clamp(1rem, 2.5vw, 1.2rem)',
            color: 'var(--text-secondary)',
            lineHeight: 1.7,
            maxWidth: '540px',
            marginBottom: '40px',
            animation: 'fadeSlideIn 0.8s ease 0.3s both',
          }}>
            Compra, venta, fabricación y reparación de piezas en
            <strong style={{ color: 'var(--gold-primary)' }}> oro 14k y plata 925</strong>.
            Más de 27,800 clientes satisfechos en toda la región.
          </p>

          {/* CTAs */}
          <div style={{
            display: 'flex', flexWrap: 'wrap', gap: '12px',
            marginBottom: '52px',
            animation: 'fadeSlideIn 0.8s ease 0.45s both',
          }}>
            <a
              href=""
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <Phone size={18} />
              WhatsApp
            </a>
            <a href="#productos" onClick={e => { e.preventDefault(); document.getElementById('productos')?.scrollIntoView({ behavior: 'smooth' }); }}
              className="btn-secondary">
              Ver Productos
            </a>
          </div>

          {/* Stats */}
          <div style={{
            display: 'flex', flexWrap: 'wrap', gap: '32px',
            animation: 'fadeSlideIn 0.8s ease 0.6s both',
          }}>
            {[
              { value: '27.8K+', label: 'Seguidores' },
              { value: '14K', label: 'Oro fino' },
              { value: '925', label: 'Plata pura' },
              { value: '100%', label: 'Garantía' },
            ].map((stat) => (
              <div key={stat.label}>
                <div style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.8rem',
                  fontWeight: 700,
                  background: 'var(--gold-gradient)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  lineHeight: 1,
                }}>
                  {stat.value}
                </div>
                <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--text-muted)', marginTop: '4px' }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: 'absolute',
        bottom: '32px', left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 2,
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px',
        animation: 'bounce 2s infinite',
      }}>
        <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
          Explorar
        </span>
        <ChevronDown size={20} color="var(--gold-primary)" />
      </div>

      {/* Location badge floating */}
      <div style={{
        position: 'absolute',
        top: '30%', right: '5%',
        background: 'rgba(8,8,8,0.85)',
        border: '1px solid rgba(201,168,76,0.3)',
        borderRadius: 'var(--radius-md)',
        padding: '12px 16px',
        backdropFilter: 'blur(16px)',
        zIndex: 2,
        animation: 'float 4s ease-in-out infinite',
        display: 'flex', alignItems: 'center', gap: '8px',
      }}
        className="hero-badge"
      >
        <MapPin size={16} color="var(--gold-primary)" />
        <div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-primary)', fontWeight: 600 }}>San Pedro de Macorís</div>
          <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>República Dominicana</div>
        </div>
      </div>

      <style>{`
        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes bounce {
          0%, 100% { transform: translateX(-50%) translateY(0); }
          50%       { transform: translateX(-50%) translateY(8px); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50%       { transform: translateY(-10px); }
        }
        @media (max-width: 768px) {
          .hero-badge { display: none !important; }
        }
      `}</style>
    </section>
  );
}
