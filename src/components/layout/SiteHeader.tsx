import { Search, Terminal } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { profile } from '../../data/profile'
import { ThemeToggle } from '../ui/ThemeToggle'
import type { PortfolioMode } from '../../types/content'

type Props = {
  mode: PortfolioMode
  onModeChange: (mode: PortfolioMode) => void
  onOpenPalette: () => void
}

export function SiteHeader({ mode, onModeChange, onOpenPalette }: Props) {
  const header = useRef<HTMLElement>(null)
  const { pathname, hash } = useLocation()
  const current = (id: string) => pathname === '/' && hash === `#${id}` ? 'location' as const : undefined

  useEffect(() => {
    const element = header.current
    if (!element) return
    const root = document.documentElement
    const measure = () => root.style.setProperty('--header-offset', `${Math.ceil(element.getBoundingClientRect().height) + 12}px`)
    const observer = new ResizeObserver(measure)
    measure()
    observer.observe(element)
    return () => {
      observer.disconnect()
      root.style.removeProperty('--header-offset')
    }
  }, [])

  return (
    <header className="site-header" ref={header}>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="site-header__inner container-shell">
        <a href="/#main" className="site-brand">
          <span className="site-brand__mark"><Terminal size={18} aria-hidden="true" /></span>
          <span>{profile.shortName}<span className="text-accent">.</span></span>
        </a>
        <nav className="site-nav" aria-label="Primary">
          <a href="/#about" aria-current={current('about')}>About</a>
          <a href="/#experience" aria-current={current('experience')}>Experience</a>
          <a href="/#projects" aria-current={current('projects')}>Projects</a>
          {mode === 'developer'
            ? <a href="/#terminal" aria-current={current('terminal')}>Terminal</a>
            : <a href="/#technologies" aria-current={current('technologies')}>Technologies</a>}
          <a href="/#open-source" aria-current={current('open-source')}>Open source</a>
          <a href="/#contact" aria-current={current('contact')}>Contact</a>
        </nav>
        <div className="header-tools">
          <div className="mode-switch" role="group" aria-label="Viewing mode">
            <button type="button" aria-pressed={mode === 'recruiter'} onClick={() => onModeChange('recruiter')}>Recruiter</button>
            <button type="button" aria-pressed={mode === 'developer'} onClick={() => onModeChange('developer')}>Developer</button>
          </div>
          <button type="button" className="palette-trigger" aria-haspopup="dialog" title="Ctrl+K or Cmd+K" aria-keyshortcuts="Control+k Meta+k" onClick={onOpenPalette}>
            <Search size={17} aria-hidden="true" /><span>Search</span>
          </button>
          <ThemeToggle />
        </div>
      </div>
      <div className="reading-progress" aria-hidden="true" />
    </header>
  )
}
