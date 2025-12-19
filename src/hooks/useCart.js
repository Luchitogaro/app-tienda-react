import { useContext } from 'react'
import { CartContext } from '../context/CartContext'

/**
 * Hook personalizado para usar el contexto del carrito
 * Valida que se use dentro de CartProvider
 * @returns {Object} { items, total, add, remove, updateQuantity, clear }
 */
export function useCart() {
  const context = useContext(CartContext)
  
  if (!context) {
    throw new Error('useCart debe usarse dentro de CartProvider')
  }
  
  return context
}

