import { useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { getProduct } from '../services/api'
import { useCart } from '../hooks/useCart'

/**
 * Página de detalle de un producto
 * Obtiene el ID desde la URL usando useParams
 * Carga el producto desde la API y permite agregarlo al carrito
 */
export default function ProductDetail() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const { add } = useCart()

  useEffect(() => {
    // Función asíncrona para cargar el producto
    async function loadProduct() {
      if (!id) return
      
      try {
        setLoading(true)
        setError(null)
        const data = await getProduct(id)
        setProduct(data)
      } catch (err) {
        setError(err.message)
        console.error('Error cargando producto:', err)
      } finally {
        setLoading(false)
      }
    }

    loadProduct()
  }, [id]) // Se ejecuta cuando cambia el ID

  const handleAddToCart = () => {
    if (product) {
      add({
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image
      })
      alert('Producto agregado al carrito')
    }
  }

  if (loading) {
    return <div className="loading">Cargando producto...</div>
  }

  if (error) {
    return <div className="error">Error: {error}</div>
  }

  if (!product) {
    return <div className="empty">Producto no encontrado</div>
  }

  return (
    <article className="product-detail">
      <img src={product.image} alt={product.title} />
      <div className="product-detail-info">
        <h1>{product.title}</h1>
        <p className="price">${product.price.toFixed(2)}</p>
        <p className="description">{product.description}</p>
        <p style={{ marginTop: '10px', color: 'var(--color-text-secondary)' }}>
          <strong>Categoría:</strong> {product.category}
        </p>
        <button onClick={handleAddToCart} style={{ marginTop: '20px', padding: '12px 24px' }}>
          Agregar al carrito
        </button>
      </div>
    </article>
  )
}

