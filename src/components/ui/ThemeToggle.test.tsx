import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import { ThemeProvider } from '../../contexts/ThemeProvider'
import { themeStorageKey } from '../../contexts/theme-context'
import { ThemeToggle } from './ThemeToggle'

function renderToggle() {
  return render(<ThemeProvider><ThemeToggle /></ThemeProvider>)
}

describe('ThemeToggle', () => {
  beforeEach(() => window.localStorage.clear())

  it('defaults to dark and persists the keyboard-selected theme across mounts', async () => {
    const user = userEvent.setup()
    const first = renderToggle()
    const button = screen.getByRole('button', { name: 'Light mode' })

    expect(button).toHaveAttribute('aria-pressed', 'false')
    expect(document.documentElement.dataset.theme).toBe('dark')

    await user.tab()
    expect(button).toHaveFocus()
    await user.keyboard('[Space]')

    expect(button).toHaveAttribute('aria-pressed', 'true')
    expect(window.localStorage.getItem(themeStorageKey)).toBe('light')

    first.unmount()
    renderToggle()
    expect(screen.getByRole('button', { name: 'Light mode' })).toHaveAttribute('aria-pressed', 'true')
    expect(document.documentElement.dataset.theme).toBe('light')
  })

  it('falls back to dark for an unrecognized stored preference', () => {
    window.localStorage.setItem(themeStorageKey, 'unknown')
    renderToggle()
    expect(document.documentElement.dataset.theme).toBe('dark')
  })
})
