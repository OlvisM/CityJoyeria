import React, { useState, useEffect } from 'react';
import { Diamond, Instagram, Phone, MapPin, Heart, ExternalLink, MessageCircle } from 'lucide-react';
import logo from '../img/logo.jpg';
import { MagBtn } from './AnimateIn.jsx';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { label: 'Productos', href: '#productos' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Videos', href: '#videos' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Ubicación', href: '#ubicacion' },
];

const servicios = [
  'Compra y venta de joyas',
  'Fabricación personalizada',
  'Reparación de piezas',
  'Oro 14K',
  'Plata 925',
];
const T = {
  bg:"#070B14", bg2:"#0C1220", bg3:"#101828",
  surface:"rgba(255,255,255,0.04)", surf2:"rgba(255,255,255,0.07)",
  border:"rgba(255,255,255,0.07)", borderB:"rgba(29,111,242,0.28)",
  blue:"#1D6FF2", blueH:"#1558CC", blueG:"rgba(29,111,242,0.16)",
  cyan:"#38BDF8", green:"#25D366", gold:"#F59E0B",
  fg:"#EEF2FF", fg2:"#94A3B8", fg3:"#475569",
};

const scrollTo = (href) => {
  const id = href.replace('#', '');
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
};

const WA = "";
const WaIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="100%" height="100%">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.126 1.534 5.856L.057 23.804a.5.5 0 0 0 .65.65l5.948-1.477A11.952 11.952 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22a9.954 9.954 0 0 1-5.065-1.372l-.364-.218-3.772.937.955-3.667-.236-.374A9.986 9.986 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
  </svg>
);

export default function Footer() {
  const [sm, setSm] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setSm(window.innerWidth < 768);
    };

    handleResize(); // Check on mount
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <footer style={{
      background: 'var(--bg-surface)',
      borderTop: '1px solid rgba(201,168,76,0.15)',
      paddingTop: 64,
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* BG decoration */}
      <div style={{
        position: 'absolute', bottom: 0, left: '50%',
        transform: 'translateX(-50%)',
        width: 800, height: 300,
        background: 'radial-gradient(ellipse, rgba(201,168,76,0.04) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} aria-hidden="true" />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: 48,
          marginBottom: 48,
        }}>

          {/* Brand column */}
          <div style={{ gridColumn: 'span 1' }}>
            {/* Logo */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
              <div style={{
                width: 44, height: 44,
                background: 'var(--gold-gradient)',
                borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 0 24px rgba(201,168,76,0.3)',
                flexShrink: 0,
              }}>
                  <img src={logo} alt="City Joyería" style={{ width: 38, height: 38, borderRadius: '100%', objectFit: 'contain', display: 'block' }} />
              </div>
              <div>
                <div style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.15rem',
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
            </div>

            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: 24, maxWidth: 260 }}>
              Fabricantes directos de joyas en oro 14K y plata 925. Compra, venta, fabricación y reparación con garantía total.
            </p>

            {/* Social */}
            <div style={{ display: 'flex', gap: 12 }}>
              <a
                href=""
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram de City Joyería"
                style={{
                  width: 44, height: 44,
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: 'var(--radius-sm)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'var(--text-secondary)',
                  transition: 'all 0.2s',
                  textDecoration: 'none',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = 'rgba(225,48,108,0.15)';
                  e.currentTarget.style.borderColor = 'rgba(225,48,108,0.4)';
                  e.currentTarget.style.color = '#E1306C';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
                  e.currentTarget.style.color = 'var(--text-secondary)';
                }}
              >
                <Instagram size={20} />
              </a>

              <a
                href=""
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp de City Joyería"
                style={{
                  width: 44, height: 44,
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: 'var(--radius-sm)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'var(--text-secondary)',
                  transition: 'all 0.2s',
                  textDecoration: 'none',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = 'rgba(37,211,102,0.15)';
                  e.currentTarget.style.borderColor = 'rgba(37,211,102,0.4)';
                  e.currentTarget.style.color = '#25D366';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
                  e.currentTarget.style.color = 'var(--text-secondary)';
                }}
              >
                <MessageCircle size={20} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 style={{
              fontSize: '0.75rem',
              fontWeight: 700,
              color: 'var(--gold-primary)',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              marginBottom: 20,
            }}>
              Navegación
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 12 }}>
              {navLinks.map(link => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={e => { e.preventDefault(); scrollTo(link.href); }}
                    style={{
                      fontSize: '0.9rem',
                      color: 'var(--text-muted)',
                      textDecoration: 'none',
                      display: 'flex', alignItems: 'center', gap: 6,
                      transition: 'color 0.2s',
                    }}
                    onMouseEnter={e => e.currentTarget.style.color = 'var(--gold-primary)'}
                    onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
                  >
                    <div style={{ width: 4, height: 4, borderRadius: '50%', background: 'var(--gold-dark)', flexShrink: 0 }} />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 style={{
              fontSize: '0.75rem',
              fontWeight: 700,
              color: 'var(--gold-primary)',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              marginBottom: 20,
            }}>
              Servicios
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 12 }}>
              {servicios.map(s => (
                <li key={s} style={{ fontSize: '0.9rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <div style={{ width: 4, height: 4, borderRadius: '50%', background: 'var(--gold-dark)', flexShrink: 0 }} />
                  {s}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{
              fontSize: '0.75rem',
              fontWeight: 700,
              color: 'var(--gold-primary)',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              marginBottom: 20,
            }}>
              Contacto
            </h4>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <MapPin size={16} color="var(--gold-primary)" style={{ flexShrink: 0, marginTop: 2 }} />
                <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>
                  Hermanos Pegurina,<br />San Pedro de Macorís, DO
                </span>
              </div>

              <a href="tel:+18297709860" style={{ display: 'flex', gap: 10, alignItems: 'center', textDecoration: 'none' }}>
                <Phone size={16} color="var(--gold-primary)" style={{ flexShrink: 0 }} />
                <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)', transition: 'color 0.2s' }}
                  onMouseEnter={e => e.target.style.color = 'var(--text-primary)'}
                  onMouseLeave={e => e.target.style.color = 'var(--text-muted)'}
                >
                  829-770-9860
                </span>
              </a>

              <a href="tel:+18497529860" style={{ display: 'flex', gap: 10, alignItems: 'center', textDecoration: 'none' }}>
                <Phone size={16} color="var(--gold-primary)" style={{ flexShrink: 0 }} />
                <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)', transition: 'color 0.2s' }}
                  onMouseEnter={e => e.target.style.color = 'var(--text-primary)'}
                  onMouseLeave={e => e.target.style.color = 'var(--text-muted)'}
                >
                  849-752-9860
                </span>
              </a>

              <a
                href="https://www.instagram.com/cityjoyeria/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: 'flex', gap: 10, alignItems: 'center', textDecoration: 'none' }}
              >
                <Instagram size={16} color="var(--gold-primary)" style={{ flexShrink: 0 }} />
                <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)', transition: 'color 0.2s' }}
                  onMouseEnter={e => e.target.style.color = '#E1306C'}
                  onMouseLeave={e => e.target.style.color = 'var(--text-muted)'}
                >
                  @cityjoyeria
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: 24, paddingBottom: 28 }}>
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
          }}>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              © {new Date().getFullYear()} City Joyería. Todos los derechos reservados.
            </p>

            <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
              Hecho con <Heart size={12} color="var(--gold-primary)" fill="var(--gold-primary)" /> en San Pedro de Macorís, RD
            </p>
          </div>
        </div>
      </div>

      {/* Floating WhatsApp button */}
     <motion.a href={WA} target="_blank" rel="noopener noreferrer"
        aria-label=""
        style={{
          position:"fixed",bottom:24,right:24,zIndex:999,
          width:58,height:58,borderRadius:"50%",
          background:T.green,display:"flex",alignItems:"center",justifyContent:"center",
          boxShadow:"0 8px 30px rgba(37,211,102,0.4)",overflow:"visible",
        }}
        initial={{scale:0,rotate:-200}} animate={{scale:1,rotate:0}}
        transition={{delay:1.5,type:"spring",stiffness:100,damping:12}}
        whileHover={{scale:1.12}} whileTap={{scale:0.95}}>
        <motion.span style={{
          position:"absolute",inset:-5,borderRadius:"50%",
          border:"2.5px solid rgba(37,211,102,0.4)",
        }} animate={{scale:[1,1.55],opacity:[0.8,0]}} transition={{duration:2.5,repeat:Infinity,ease:"easeOut"}}/>
        {!sm && (
          <motion.span initial={{opacity:0,x:8}} whileHover={{opacity:1,x:0}} style={{
            position:"absolute",right:66,top:"50%",transform:"translateY(-50%)",
            background:T.bg3,border:`1px solid ${T.border}`,borderRadius:8,
            padding:"7px 12px",fontSize:13,fontWeight:600,whiteSpace:"nowrap",
            pointerEvents:"none",
          }}>¡Escríbenos ahora!</motion.span>
        )}
        <span style={{width:26,height:26,color:"#fff"}}><WaIcon/></span>
      </motion.a>

       
    </footer>
  );
}
