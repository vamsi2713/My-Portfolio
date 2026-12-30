import { useContext } from 'react'
import { ThemeContext } from '../contexts/theme-context'

export function useTheme() {
  const theme = useContext(ThemeContext)
  if (!theme) throw new Error('useTheme requires a ThemeProvider')
  return theme
}
