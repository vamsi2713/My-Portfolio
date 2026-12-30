import { ArrowDownRight, Layers3, Terminal } from 'lucide-react'
import { Badge } from '../components/ui/Badge'
import { LinkButton } from '../components/ui/Button'
import { Surface } from '../components/ui/Surface'
import { ThemeToggle } from '../components/ui/ThemeToggle'
import { profile } from '../data/profile'

export function DesignSystemPreview() {
  return (
    <main className="grid-backdrop min-h-dvh">
      <div className="container-shell py-8 sm:py-14">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <span className="flex items-center gap-2 font-mono text-sm text-accent">
            <Terminal size={18} aria-hidden="true" />
            {profile.shortName} Prasanna
          </span>
          <ThemeToggle />
        </header>

        <div className="preview-intro">
          <h1>Portfolio<br />design system</h1>
          <p>Shared styles and controls for the engineering portfolio.</p>
          <LinkButton href="#components">
            Explore components <ArrowDownRight size={18} aria-hidden="true" />
          </LinkButton>
        </div>

        <section id="components" aria-labelledby="components-title" className="preview-grid">
          <Surface className="preview-card">
            <Layers3 className="text-accent" size={24} aria-hidden="true" />
            <h2 id="components-title">Typography and color</h2>
            <p>Geometric headings, readable body text, and monospace for technical details.</p>
            <div className="flex flex-wrap gap-3">
              <Badge accent>Emerald accent</Badge>
              <Badge>Slate surface</Badge>
            </div>
          </Surface>
          <Surface className="preview-card preview-card--secondary">
            <Terminal className="text-signal" size={24} aria-hidden="true" />
            <h2>Controls and focus</h2>
            <p>Theme changes persist across visits. Tab through the preview to see the focus treatment.</p>
          </Surface>
        </section>
      </div>
    </main>
  )
}
