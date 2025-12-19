import { Link } from 'react-router-dom'
import { useCart } from '../hooks/useCart'

/**
 * Componente ProductCard para mostrar un producto en la lista
 * @param {Object} props - Props del componente
 * @param {Object} props.product - Objeto producto con id, title, price, image
 */
export default function ProductCard({ product }) {
  const { add } = useCart()

  const handleAddToCart = () => {
    add({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.image
    })
  }

  return (
    <article className="card">
      <Link to={`/products/${product.id}`}>
        <img src={product.image} alt={product.title} width={160} />
        <h3>{product.title}</h3>
      </Link>
      <p className="price">${product.price.toFixed(2)}</p>
      <button onClick={handleAddToCart}>
        Agregar al carrito
      </button>
    </article>
  )
}

