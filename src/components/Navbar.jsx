import React, { useState, useEffect } from 'react';
import { Menu, X, Diamond } from 'lucide-react';
import logo from '../img/logo.jpg';

const navLinks = [
  { label: 'Productos', href: '#productos' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Videos', href: '#videos' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Ubicación', href: '#ubicacion' },
];


export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);

      // Active section detection
      const sections = navLinks.map(l => l.href.replace('#', ''));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (href) => {
    setMenuOpen(false);
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <nav
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          transition: 'all 0.3s ease',
          background: scrolled
            ? 'rgba(8, 8, 8, 0.92)'
            : 'transparent',
          backdropFilter: scrolled ? 'blur(24px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(24px)' : 'none',
          borderBottom: scrolled
            ? '1px solid rgba(201, 168, 76, 0.15)'
            : '1px solid transparent',
          boxShadow: scrolled ? '0 4px 32px rgba(0,0,0,0.6)' : 'none',
        }}
        aria-label="Navegación principal"
      >
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '72px' }}>
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', flexShrink: 0 }}
            aria-label="City Joyería - Inicio"
          >
            <div style={{
              width: 40, height: 40,
              background: 'linear-gradient(135deg, #C9A84C 0%, #F0C96E 50%, #C9A84C 100%)',
              borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 0 20px rgba(201, 168, 76, 0.4)',
              flexShrink: 0,
            }}>
               <img src={logo} alt="City Joyería" style={{ width: 38, height: 38, borderRadius: '100%', objectFit: 'contain', display: 'block' }} />
            </div>
             
            <div>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.1rem',
                fontWeight: 700,
                background: 'var(--gold-gradient)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                lineHeight: 1,
              }}>
                CITY JOYERÍA
              </div>
              <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                San Pedro de Macorís
              </div>
            </div>
          </a>

          {/* Desktop links */}
          <ul style={{ display: 'flex', gap: '4px', listStyle: 'none', alignItems: 'center' }}
            className="desktop-nav">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace('#', '');
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                    style={{
                      display: 'block',
                      padding: '8px 16px',
                      color: isActive ? 'var(--gold-primary)' : 'var(--text-secondary)',
                      fontWeight: isActive ? 600 : 400,
                      fontSize: 'var(--font-size-sm)',
                      textDecoration: 'none',
                      borderRadius: 'var(--radius-full)',
                      transition: 'all 0.2s',
                      background: isActive ? 'rgba(201, 168, 76, 0.1)' : 'transparent',
                      letterSpacing: '0.02em',
                    }}
                    onMouseEnter={e => { if (!isActive) { e.target.style.color = 'var(--text-primary)'; e.target.style.background = 'rgba(255,255,255,0.05)'; } }}
                    onMouseLeave={e => { if (!isActive) { e.target.style.color = 'var(--text-secondary)'; e.target.style.background = 'transparent'; } }}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
            <li>
              <a
                href=""
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{ padding: '10px 20px', fontSize: 'var(--font-size-sm)', marginLeft: '8px' }}
              >
                Contáctanos
              </a>
            </li>
          </ul>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
            className="mobile-menu-btn"
            style={{
              display: 'none',
              background: 'rgba(201, 168, 76, 0.1)',
              border: '1px solid rgba(201, 168, 76, 0.3)',
              borderRadius: 'var(--radius-sm)',
              color: 'var(--gold-primary)',
              cursor: 'pointer',
              padding: '8px',
              minWidth: 44, minHeight: 44,
              alignItems: 'center', justifyContent: 'center',
            }}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile menu */}
        <div
          style={{
            display: menuOpen ? 'block' : 'none',
            background: 'rgba(8, 8, 8, 0.98)',
            backdropFilter: 'blur(24px)',
            borderTop: '1px solid rgba(201, 168, 76, 0.15)',
            padding: '16px 0 24px',
          }}
        >
          <div className="container">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                style={{
                  display: 'block',
                  padding: '14px 0',
                  color: 'var(--text-secondary)',
                  textDecoration: 'none',
                  fontSize: 'var(--font-size-lg)',
                  borderBottom: '1px solid rgba(255,255,255,0.05)',
                  transition: 'color 0.2s',
                  fontWeight: 400,
                }}
                onTouchStart={e => { e.currentTarget.style.color = 'var(--gold-primary)'; }}
                onTouchEnd={e => { e.currentTarget.style.color = 'var(--text-secondary)'; }}
              >
                {link.label}
              </a>
            ))}
            <a
              href=""
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              style={{ marginTop: '20px', width: '100%', justifyContent: 'center' }}
            >
              Contáctanos por WhatsApp
            </a>
          </div>
        </div>
      </nav>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </>
  );
}
