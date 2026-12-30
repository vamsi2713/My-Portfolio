import { useEffect, useId, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { Search, X } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useTheme } from '../../hooks/useTheme'
import { portfolioSections, technologyUrl } from '../../data/portfolioSections'
import { profile } from '../../data/profile'
import { projectPath, projects } from '../../data/projectCatalog'
import { technologies } from '../../data/technologies'
import type { PortfolioMode } from '../../types/content'

type Command = {
  id: string
  label: string
  group: string
  action: () => void
  keywords?: string
}

type Props = {
  open: boolean
  onOpenChange: (open: boolean) => void
  mode: PortfolioMode
  onModeChange: (mode: PortfolioMode) => void
}

export function CommandPalette({ open, onOpenChange, mode, onModeChange }: Props) {
  const navigate = useNavigate()
  const { theme, toggleTheme } = useTheme()
  const [query, setQuery] = useState('')
  const [index, setIndex] = useState(0)
  const dialog = useRef<HTMLDialogElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const id = useId()
  const listId = `${id}-results`

  useEffect(() => {
    function shortcut(event: globalThis.KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        onOpenChange(true)
        input.current?.focus()
      }
    }
    window.addEventListener('keydown', shortcut)
    return () => window.removeEventListener('keydown', shortcut)
  }, [onOpenChange])

  useEffect(() => {
    const element = dialog.current
    if (!element) return
    if (open && !element.open) {
      element.showModal()
      input.current?.focus()
    } else if (!open && element.open) {
      element.close()
    }
  }, [open])

  const nextMode = mode === 'recruiter' ? 'developer' : 'recruiter'
  const mainCommands: Command[] = [
    { id: 'theme', label: `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`, group: 'Action', action: toggleTheme },
    { id: 'mode', label: `Switch to ${nextMode} mode`, group: 'Action', action: () => onModeChange(nextMode) },
    { id: 'github', label: 'Open GitHub', group: 'Action', action: () => window.location.assign(profile.github) },
    ...portfolioSections.map(({ id: sectionId, label }): Command => ({
      id: sectionId,
      label,
      group: 'Section',
      action: () => {
        if (sectionId === 'terminal') onModeChange('developer')
        void navigate(`/#${sectionId}`)
      },
    })),
  ]

  if (profile.resumeUrl) {
    const url = profile.resumeUrl
    mainCommands.splice(3, 0, {
      id: 'resume', label: 'Download résumé', group: 'Action', keywords: 'resume cv',
      action: () => {
        const link = document.createElement('a')
        link.href = url
        link.download = ''
        link.click()
      },
    })
  }

  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
  const allCommands = words.length > 0 ? [
    ...mainCommands,
    ...projects.map((project): Command => ({
      id: `project-${project.slug}`, label: project.name, group: 'Case study',
      keywords: project.subtitle,
      action: () => { void navigate(projectPath(project.slug)) },
    })),
    ...technologies.map((technology): Command => ({
      id: `technology-${technology.name}`, label: technology.name, group: 'Technology',
      keywords: technology.category,
      action: () => { void navigate(technologyUrl(technology.name)) },
    })),
  ] : mainCommands
  const results = allCommands.filter(({ label, group, keywords }) => {
    const haystack = `${label} ${group} ${keywords ?? ''}`.toLowerCase()
    return words.every((word) => haystack.includes(word))
  })
  const activeIndex = Math.min(index, results.length - 1)
  const activeId = activeIndex >= 0 ? `${id}-option-${activeIndex}` : undefined

  useEffect(() => {
    if (open && activeId) document.getElementById(activeId)?.scrollIntoView({ block: 'nearest', behavior: 'instant' })
  }, [activeId, open])

  function choose(command: Command) {
    dialog.current?.close()
    onOpenChange(false)
    command.action()
  }

  function handleKey(event: KeyboardEvent<HTMLInputElement>) {
    if (!results.length) return
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      const direction = event.key === 'ArrowDown' ? 1 : -1
      setIndex((activeIndex + direction + results.length) % results.length)
    }
    if (event.key === 'Enter') {
      event.preventDefault()
      const command = results[activeIndex]
      if (command) choose(command)
    }
  }

  return (
    <dialog
      ref={dialog}
      className="command-palette"
      aria-labelledby={`${id}-title`}
      onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close() }}
      onClose={() => { setQuery(''); setIndex(0); onOpenChange(false) }}
    >
      <div className="command-palette__body">
        <header>
          <h2 id={`${id}-title`}>Command palette</h2>
          <button type="button" className="palette-close" aria-label="Close command palette" onClick={() => dialog.current?.close()}><X size={18} aria-hidden="true" /></button>
        </header>
        <div className="palette-search">
          <Search size={18} aria-hidden="true" />
          <input
            ref={input}
            role="combobox"
            type="text"
            aria-label="Search portfolio commands"
            aria-autocomplete="list"
            aria-expanded={open}
            aria-controls={listId}
            aria-activedescendant={activeId}
            autoComplete="off"
            placeholder="Search sections, projects, technologies…"
            value={query}
            onChange={(event) => { setQuery(event.target.value); setIndex(0) }}
            onKeyDown={handleKey}
          />
        </div>
        <div className="palette-results" id={listId} role="listbox" aria-label="Matching commands">
          {results.map((command, position) => (
            <div
              key={command.id}
              id={`${id}-option-${position}`}
              role="option"
              aria-selected={position === activeIndex}
              className="palette-option"
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => choose(command)}
            >
              <span>{command.label}</span><span className="palette-option__group">{command.group}</span>
            </div>
          ))}
        </div>
        {results.length === 0 && <p className="palette-empty" role="status">No matching commands.</p>}
        <footer><kbd>↑</kbd><kbd>↓</kbd> Navigate <kbd>Enter</kbd> Open <kbd>Esc</kbd> Close</footer>
      </div>
    </dialog>
  )
}
