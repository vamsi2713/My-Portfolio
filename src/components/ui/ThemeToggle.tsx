import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../../hooks/useTheme'
import { Button } from './Button'

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const isLight = theme === 'light'
  const Icon = isLight ? Sun : Moon

  return (
    <Button variant="secondary" onClick={toggleTheme} aria-pressed={isLight}>
      <Icon size={17} aria-hidden="true" />
      Light mode
    </Button>
  )
}
