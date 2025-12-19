import { useContext } from 'react'
import { ThemeContext } from '../context/ThemeContext'

/**
 * Hook personalizado para usar el contexto de tema
 * Valida que se use dentro de ThemeProvider
 * @returns {Object} { theme, toggle }
 */
export function useTheme() {
  const context = useContext(ThemeContext)
  
  if (!context) {
    throw new Error('useTheme debe usarse dentro de ThemeProvider')
  }
  
  return context
}

