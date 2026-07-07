import React from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Productos from './components/Productos.jsx';
import Servicios from './components/Servicios.jsx';
import Videos from './components/Videos.jsx';
import Nosotros from './components/Nosotros.jsx';
import Ubicacion from './components/Ubicacion.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Ir al contenido principal
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <Productos />
        <Servicios />
        <Videos />
        <Nosotros />
        <Ubicacion />
      </main>

      <Footer />
    </>
  );
}
