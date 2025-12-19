import { useEffect, useState } from 'react'
import { getProducts } from '../services/api'

/**
 * Hook personalizado para obtener y manejar productos
 * Gestiona estados de carga, error y datos
 * @returns {Object} { products, loading, error }
 */
export function useProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    // Función asíncrona para cargar productos
    async function loadProducts() {
      try {
        setLoading(true)
        setError(null)
        const data = await getProducts()
        setProducts(data)
      } catch (err) {
        setError(err.message)
        console.error('Error cargando productos:', err)
      } finally {
        setLoading(false)
      }
    }

    loadProducts()
  }, []) // Solo se ejecuta una vez al montar el componente

  return { products, loading, error }
}

