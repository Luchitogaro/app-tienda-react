import { Link } from 'react-router-dom'

/**
 * Página 404 para rutas no encontradas
 */
export default function NotFound() {
  return (
    <section style={{ textAlign: 'center', padding: '40px' }}>
      <h1>404 - Página no encontrada</h1>
      <p style={{ marginTop: '20px', color: 'var(--color-text-secondary)' }}>
        La página que buscas no existe.
      </p>
      <Link to="/" style={{ display: 'inline-block', marginTop: '20px' }}>
        <button>Volver al inicio</button>
      </Link>
    </section>
  )
}

