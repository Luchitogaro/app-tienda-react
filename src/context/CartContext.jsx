import { createContext, useMemo, useReducer } from 'react'

/**
 * Context para manejar el carrito de compras
 * Usa useReducer para manejar estado complejo de forma predecible
 */
export const CartContext = createContext(null)

// Estado inicial del carrito
const initial = { 
  items: [], 
  total: 0 
}

/**
 * Reducer para manejar acciones del carrito
 * @param {Object} state - Estado actual
 * @param {Object} action - Acción a ejecutar
 * @returns {Object} Nuevo estado
 */
function cartReducer(state, action) {
  switch(action.type) {
    case 'ADD': {
      // Buscar si el producto ya existe en el carrito
      const exists = state.items.find(i => i.id === action.payload.id)
      
      // Si existe, incrementar cantidad; si no, agregar nuevo item
      const items = exists 
        ? state.items.map(i => 
            i.id === action.payload.id 
              ? { ...i, quantity: i.quantity + 1 } 
              : i
          ) 
        : [...state.items, { ...action.payload, quantity: 1 }]
      
      // Calcular total sumando precio * cantidad de cada item
      const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
      
      return { items, total }
    }
    
    case 'REMOVE': {
      // Filtrar el item a eliminar
      const items = state.items.filter(i => i.id !== action.payload.id)
      const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
      return { items, total }
    }
    
    case 'UPDATE_QTY': {
      // Actualizar cantidad de un item específico
      const items = state.items
        .map(i => 
          i.id === action.payload.id 
            ? { ...i, quantity: action.payload.quantity } 
            : i
        )
        .filter(i => i.quantity > 0) // Eliminar items con cantidad 0
      
      const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
      return { items, total }
    }
    
    case 'CLEAR': 
      return initial
    
    default: 
      return state
  }
}

/**
 * Provider del carrito que envuelve la aplicación
 * @param {Object} props - Props del componente
 * @param {React.ReactNode} props.children - Componentes hijos
 */
export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initial)
  
  // Memoizar el valor del contexto con funciones de acción
  const value = useMemo(() => ({
    ...state,
    add: (product) => dispatch({ type: 'ADD', payload: product }),
    remove: (id) => dispatch({ type: 'REMOVE', payload: { id } }),
    updateQuantity: (id, quantity) => dispatch({ type: 'UPDATE_QTY', payload: { id, quantity } }),
    clear: () => dispatch({ type: 'CLEAR' })
  }), [state])
  
  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  )
}

