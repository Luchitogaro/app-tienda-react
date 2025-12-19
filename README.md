# Tienda React - Taller Sesión 20

Aplicación de tienda e-commerce construida con React (JSX), React Router, Context API y hooks personalizados.

## 🚀 Características

- ✅ Navegación SPA con React Router
- ✅ Tema claro/oscuro con Context API
- ✅ Carrito de compras funcional con useReducer
- ✅ Consumo de API (FakeStore API)
- ✅ Hooks personalizados (useTheme, useCart, useProducts)
- ✅ Diseño responsive
- ✅ Listo para deploy en Netlify

## 📦 Instalación

```bash
npm install
```

## 🛠️ Desarrollo

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

## 🏗️ Build

```bash
npm run build
```

## 📁 Estructura del Proyecto

```
app-tienda-react-base/
├── public/
│   └── _redirects          # Configuración SPA para Netlify
├── src/
│   ├── components/         # Componentes reutilizables
│   │   ├── Header.jsx
│   │   └── ProductCard.jsx
│   ├── context/            # Context API
│   │   ├── ThemeContext.jsx
│   │   └── CartContext.jsx
│   ├── hooks/              # Hooks personalizados
│   │   ├── useTheme.js
│   │   ├── useCart.js
│   │   └── useProducts.js
│   ├── pages/              # Páginas de la aplicación
│   │   ├── Home.jsx
│   │   ├── Products.jsx
│   │   ├── ProductDetail.jsx
│   │   ├── Cart.jsx
│   │   └── NotFound.jsx
│   ├── services/           # Servicios API
│   │   └── api.js
│   ├── styles/            # Estilos globales
│   │   └── globals.css
│   ├── App.jsx            # Componente principal
│   └── main.jsx           # Punto de entrada
├── index.html
├── netlify.toml           # Configuración Netlify
├── package.json
└── vite.config.js
```

## 🌐 Deploy en Netlify

### Opción 1: Deploy vía Git (Recomendado)

1. Sube el proyecto a GitHub
2. Ve a [Netlify](https://app.netlify.com)
3. "Add new site" → "Import from Git"
4. Conecta tu repositorio
5. Configura:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Deploy

### Opción 2: Deploy con CLI

```bash
npm i -g netlify-cli
netlify login
netlify init
netlify deploy --build
netlify deploy --prod
```

## 🎓 Conceptos Aplicados

- **React Router**: Navegación SPA
- **Context API**: Estado global (tema y carrito)
- **useReducer**: Manejo de estado complejo del carrito
- **Hooks personalizados**: useTheme, useCart, useProducts
- **useEffect**: Carga de datos desde API
- **useState**: Estado local de componentes
- **CSS Variables**: Sistema de temas
- **Responsive Design**: Diseño adaptable

## 📝 Notas

- Los productos se obtienen de [FakeStore API](https://fakestoreapi.com)
- El tema se persiste en localStorage
- El carrito se mantiene durante la sesión

