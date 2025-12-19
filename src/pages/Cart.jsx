import { useCart } from '../hooks/useCart'

/**
 * Página del carrito de compras
 * Muestra todos los items, permite modificar cantidades y ver el total
 */
export default function Cart() {
  const { items, total, updateQuantity, remove, clear } = useCart()

  if (items.length === 0) {
    return (
      <section>
        <h1>Carrito de Compras</h1>
        <div className="empty">El carrito está vacío</div>
      </section>
    )
  }

  return (
    <section>
      <h1>Carrito de Compras</h1>
      
      <div style={{ marginTop: '20px' }}>
        {items.map(item => (
          <div key={item.id} className="row">
            <div>
              <img 
                src={item.image} 
                alt={item.title} 
                style={{ width: '60px', height: '60px', objectFit: 'contain', marginRight: '10px' }}
              />
              <span style={{ fontWeight: 500 }}>{item.title}</span>
            </div>
            <span className="price">${item.price.toFixed(2)}</span>
            <div className="quantity-controls">
              <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                -
              </button>
              <span>{item.quantity}</span>
              <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                +
              </button>
            </div>
            <button 
              className="danger" 
              onClick={() => remove(item.id)}
              style={{ padding: '6px 12px' }}
            >
              Eliminar
            </button>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <h2>Resumen</h2>
        <p className="cart-total">Total: ${total.toFixed(2)}</p>
        <button onClick={clear} className="danger" style={{ marginTop: '10px' }}>
          Vaciar carrito
        </button>
      </div>
    </section>
  )
}

