import { createContext } from 'react'

import type { Theme } from '../types/content'

export const themeStorageKey = 'vamsi-portfolio-theme'

export const ThemeContext = createContext<{
  theme: Theme
  toggleTheme: () => void
} | null>(null)
