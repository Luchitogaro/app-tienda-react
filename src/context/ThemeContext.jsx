import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

/**
 * Context para manejar el tema de la aplicación (claro/oscuro)
 * Incluye persistencia en localStorage y actualización del atributo data-theme
 */
export const ThemeContext = createContext(null)

/**
 * Provider del tema que envuelve la aplicación
 * @param {Object} props - Props del componente
 * @param {React.ReactNode} props.children - Componentes hijos
 */
export function ThemeProvider({ children }) {
  // Inicializar tema desde localStorage o usar 'light' por defecto
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('theme')
    return saved || 'light'
  })

  // Actualizar atributo data-theme en el documento y guardar en localStorage
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  // Función para alternar entre tema claro y oscuro
  const toggle = useCallback(() => {
    setTheme(t => t === 'light' ? 'dark' : 'light')
  }, [])

  // Memoizar el valor del contexto para evitar re-renders innecesarios
  const value = useMemo(() => ({ theme, toggle }), [theme, toggle])

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  )
}

