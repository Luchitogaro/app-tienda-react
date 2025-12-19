/**
 * Servicio API para consumir productos desde FakeStore API
 * Centraliza todas las llamadas HTTP relacionadas con productos
 */

const API_BASE_URL = 'https://fakestoreapi.com'

/**
 * Obtiene todos los productos
 * @returns {Promise<Array>} Lista de productos
 */
export async function getProducts() {
  try {
    const res = await fetch(`${API_BASE_URL}/products`)
    if (!res.ok) {
      throw new Error('Error al cargar productos')
    }
    return res.json()
  } catch (error) {
    console.error('Error en getProducts:', error)
    throw error
  }
}

/**
 * Obtiene un producto por su ID
 * @param {number|string} id - ID del producto
 * @returns {Promise<Object>} Producto encontrado
 */
export async function getProduct(id) {
  try {
    const res = await fetch(`${API_BASE_URL}/products/${id}`)
    if (!res.ok) {
      throw new Error('Error al cargar producto')
    }
    return res.json()
  } catch (error) {
    console.error('Error en getProduct:', error)
    throw error
  }
}

