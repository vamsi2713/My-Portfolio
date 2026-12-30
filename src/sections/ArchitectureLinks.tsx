import { ArrowUpRight, Network, Workflow } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Surface } from '../components/ui/Surface'
import { projectPath } from '../data/projectCatalog'

export function ArchitectureLinks() {
  return (
    <section id="architecture-lab" className="home-section phase-three-section container-shell" aria-label="Interactive architecture">
      <SectionHeading eyebrow="Systems and workflows" title="Interactive architecture" />
      <div className="project-grid">
        <Surface className="project-summary">
          <Network size={23} className="text-accent" aria-hidden="true" />
          <h3><Link className="project-summary__link" to={`${projectPath('atlas')}#architecture`}>Atlas request flow <ArrowUpRight size={17} aria-hidden="true" /></Link></h3>
          <p>Trace a task request from the React client through the API, PostgreSQL outbox, and Celery worker.</p>
        </Surface>
        <Surface className="project-summary">
          <Workflow size={23} className="text-signal" aria-hidden="true" />
          <h3><Link className="project-summary__link" to={`${projectPath('talent-market-scout')}#architecture`}>Talent Market Scout workflow <ArrowUpRight size={17} aria-hidden="true" /></Link></h3>
          <p>Follow a research query through clarification, evidence retrieval, salary calculations, and reporting.</p>
        </Surface>
      </div>
    </section>
  )
}
