import { Link, useLocation } from 'react-router-dom'
import { useTheme } from '../hooks/useTheme'
import { useCart } from '../hooks/useCart'

/**
 * Componente Header con navegación, contador del carrito y toggle de tema
 */
export default function Header() {
  const { theme, toggle } = useTheme()
  const { items } = useCart()
  const location = useLocation()
  
  // Calcular cantidad total de items en el carrito
  const count = items.reduce((sum, item) => sum + item.quantity, 0)
  
  // Función para verificar si una ruta está activa
  const isActive = (path) => location.pathname === path

  return (
    <header className="header">
      <nav className="nav">
        <Link to="/" className={isActive('/') ? 'active' : ''}>
          Inicio
        </Link>
        <Link to="/products" className={isActive('/products') ? 'active' : ''}>
          Productos
        </Link>
        <Link to="/cart" className={isActive('/cart') ? 'active' : ''}>
          Carrito {count > 0 && `(${count})`}
        </Link>
      </nav>
      <button onClick={toggle}>
        {theme === 'light' ? '🌙' : '☀️'} {theme === 'light' ? 'Oscuro' : 'Claro'}
      </button>
    </header>
  )
}

