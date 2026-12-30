import { ArrowUpRight, GitPullRequest } from 'lucide-react'
import { Badge } from '../components/ui/Badge'
import { LinkButton } from '../components/ui/Button'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Surface } from '../components/ui/Surface'
import { contribution } from '../data/contribution'

export function OpenSource() {
  return (
    <section id="open-source" className="home-section phase-three-section container-shell" aria-label="Open-source contributions">
      <SectionHeading eyebrow="Open source" title="Open-source contributions" />
      <Surface className="contribution-card">
        <header className="contribution-card__header">
          <span><GitPullRequest size={19} aria-hidden="true" /> {contribution.organization} · PR #{contribution.pullRequest}</span>
          <Badge>{contribution.status}</Badge>
        </header>
        <div className="contribution-card__body">
          <h3>{contribution.title}</h3>
          <p>{contribution.summary}</p>
          <ul className="contribution-changes">
            {contribution.changes.map(({ title, detail }) => (
              <li key={title}><h4>{title}</h4><p>{detail}</p></li>
            ))}
          </ul>
          <div className="contribution-validation">
            <div>
              <strong>{contribution.focusedTests} passing focused tests</strong>
              <p>Reported validation included {contribution.checks.join(', ')} checks.</p>
            </div>
            <ul className="project-stack" aria-label="Contribution tools">
              {contribution.stack.map((tool) => <li key={tool}><Badge>{tool}</Badge></li>)}
            </ul>
          </div>
          <LinkButton variant="secondary" href={contribution.url}>View pull request #{contribution.pullRequest} <ArrowUpRight size={16} aria-hidden="true" /></LinkButton>
        </div>
      </Surface>
    </section>
  )
}
