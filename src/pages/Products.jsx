import ProductCard from '../components/ProductCard'
import { useProducts } from '../hooks/useProducts'

/**
 * Página que muestra todos los productos
 * Usa el hook useProducts para obtener y manejar el estado de los productos
 */
export default function Products() {
  const { products, loading, error } = useProducts()

  if (loading) {
    return <div className="loading">Cargando productos...</div>
  }

  if (error) {
    return <div className="error">Error: {error}</div>
  }

  if (products.length === 0) {
    return <div className="empty">No hay productos disponibles</div>
  }

  return (
    <section>
      <h1>Productos</h1>
      <div className="grid">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}

