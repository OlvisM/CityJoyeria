# City Joyería — Landing Page

Landing page profesional para **City Joyería**, San Pedro de Macorís, República Dominicana.

## 🚀 Cómo abrir en VS Code

### Requisitos
- [Node.js](https://nodejs.org/) v18 o superior
- [VS Code](https://code.visualstudio.com/)

### Pasos

1. **Descomprime** el archivo ZIP en una carpeta
2. **Abre la carpeta** en VS Code
3. **Abre la terminal** (`Ctrl + `` ` ``)
4. Instala las dependencias:

```bash
npm install
```

5. Inicia el servidor de desarrollo:

```bash
npm run dev
```

6. Abre en tu navegador: **http://localhost:5173**

---

## 📁 Estructura del proyecto

```
cityjoyeria/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx        # Barra de navegación fija + mobile
│   │   ├── Hero.jsx          # Sección principal con partículas
│   │   ├── Productos.jsx     # Catálogo con filtros por categoría
│   │   ├── Servicios.jsx     # Cards de servicios
│   │   ├── Videos.jsx        # Grid de videos/reels
│   │   ├── Nosotros.jsx      # Historia y valores
│   │   ├── Ubicacion.jsx     # Mapa + info de contacto
│   │   ├── Footer.jsx        # Footer + botón WhatsApp flotante
│   │   └── AnimateIn.jsx     # Hook y componente de animaciones
│   ├── App.jsx               # Componente raíz
│   ├── main.jsx              # Entry point
│   └── index.css             # Design system (colores, tipografía, etc.)
├── index.html
├── vite.config.js
└── package.json
```

---

## 🎨 Tecnologías

- **React 18** + **Vite 5**
- **Lucide React** (iconos SVG)
- Animaciones con **IntersectionObserver** (sin dependencias extra)
- Google Fonts: Playfair Display + Inter
- Diseño: Dark Mode OLED + Glassmorphism + Gold Luxury

---

## 📱 Secciones

| Sección | ID | Descripción |
|---------|-----|-------------|
| Hero | `#hero` | Portada con partículas doradas |
| Productos | `#productos` | Catálogo filtrable por categoría |
| Servicios | `#servicios` | 6 servicios con iconos |
| Videos | `#videos` | Grid de reels de Instagram |
| Nosotros | `#nosotros` | Historia + valores de la empresa |
| Ubicación | `#ubicacion` | Mapa + datos de contacto |

---

## ✏️ Personalización rápida

### Cambiar número de WhatsApp
Busca `wa.me/18297709860` y reemplaza con el número correcto.

### Agregar productos
Edita el array `productos` en `src/components/Productos.jsx`.

### Cambiar imágenes
Reemplaza las URLs de Unsplash por URLs de imágenes propias.

### Cambiar colores
Edita las variables en `src/index.css` bajo `:root { }`.
