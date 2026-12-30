import { useEffect, useState } from 'react'
import type { PropsWithChildren } from 'react'
import { ThemeContext, themeStorageKey } from './theme-context'
import type { Theme } from '../types/content'

function getInitialTheme(): Theme {
  try {
    return window.localStorage.getItem(themeStorageKey) === 'light' ? 'light' : 'dark'
  } catch {
    return 'dark'
  }
}

export function ThemeProvider({ children }: PropsWithChildren) {
  const [theme, setTheme] = useState(getInitialTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      'content',
      theme === 'dark' ? '#080c14' : '#f3f6fa',
    )
    try {
      window.localStorage.setItem(themeStorageKey, theme)
    } catch {
      // The current theme still applies when storage is unavailable.
    }
  }, [theme])

  return (
    <ThemeContext.Provider value={{
      theme,
      toggleTheme: () => setTheme((current) => current === 'dark' ? 'light' : 'dark'),
    }}>
      {children}
    </ThemeContext.Provider>
  )
}
