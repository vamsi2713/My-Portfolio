import { lazy, Suspense, useEffect } from 'react'
import { ArrowLeft, ArrowUpRight, ImageIcon } from 'lucide-react'
import { useLocation, useParams } from 'react-router-dom'
import { ProjectFlow } from '../components/projects/ProjectFlow'
import { Badge } from '../components/ui/Badge'
import { LinkButton } from '../components/ui/Button'
import { Surface } from '../components/ui/Surface'
import { projects } from '../data/projectCatalog'
import type { CaseStudy } from '../data/projectCatalog'
import { ProjectNotFound } from './ProjectNotFound'

const ArchitectureExplorer = lazy(() => import('../components/architecture/ArchitectureExplorer'))

function CaseStudyContent({ project }: { project: CaseStudy }) {
  const { hash } = useLocation()
  const hasWalkthrough = project.slug === 'atlas' || project.slug === 'talent-market-scout'

  useEffect(() => {
    const target = document.getElementById(hash.slice(1)) ?? document.getElementById('case-title')
    target?.focus({ preventScroll: true })
    target?.scrollIntoView()
  }, [project.slug, hash])

  return (
    <main id="main" tabIndex={-1}>
      <article className={`case-study project-card--${project.slug}`}>
        <header className="case-hero grid-backdrop">
          <div className="container-shell">
            <a className="case-back text-link" href="/#projects"><ArrowLeft size={17} aria-hidden="true" /> All projects</a>
            <p className="eyebrow">{project.discipline}</p>
            <h1 id="case-title" tabIndex={-1}>{project.name}</h1>
            <p className="case-subtitle">{project.subtitle}</p>
            <p className="case-overview">{project.overview}</p>
            <ul className="project-stack" aria-label="Technology stack">
              {project.stack.map((tool) => <li key={tool}><Badge>{tool}</Badge></li>)}
            </ul>
            <div className="case-actions">
              <LinkButton href={project.repository} variant="secondary">GitHub repository <ArrowUpRight size={17} aria-hidden="true" /></LinkButton>
              {project.demo && <LinkButton href={project.demo}>Hosted preview <ArrowUpRight size={17} aria-hidden="true" /></LinkButton>}
            </div>
          </div>
        </header>

        <div className="case-layout container-shell">
          <nav className="case-nav" aria-label="On this page">
            <ul>
              {project.sections.map(({ id, title }) => <li key={id}><a href={`#${id}`}>{title}</a></li>)}
              <li><a href="#screenshots">Screenshots</a></li>
            </ul>
          </nav>

          <div className="case-sections">
            {project.sections.map(({ id, title, body, points }) => (
              <section key={id} id={id} tabIndex={-1} className="case-section" aria-labelledby={`${id}-title`}>
                <h2 id={`${id}-title`}>{title}</h2>
                {body && <p>{body}</p>}
                {id === 'architecture' && (hasWalkthrough ? (
                  <Suspense fallback={<p role="status">Loading walkthrough...</p>}>
                    <ArchitectureExplorer key={project.slug} slug={project.slug} />
                  </Suspense>
                ) : (
                  <figure className="case-flow">
                    <ProjectFlow steps={project.flow} />
                    <figcaption>Illustrative component overview based on the project description.</figcaption>
                  </figure>
                ))}
                {points && <ul className="case-points">{points.map((point) => <li key={point}>{point}</li>)}</ul>}
              </section>
            ))}
            <section id="screenshots" className="case-section" aria-labelledby="screenshots-title">
              <h2 id="screenshots-title">Screenshots</h2>
              <Surface className="case-screenshot">
                {project.screenshot
                  ? <img src={project.screenshot.src} alt={project.screenshot.alt} loading="lazy" />
                  : <p><ImageIcon size={24} aria-hidden="true" /> Project screenshots haven’t been provided.</p>}
              </Surface>
            </section>
          </div>
        </div>
      </article>
    </main>
  )
}

export default function ProjectCaseStudy() {
  const { slug } = useParams()
  const project = projects.find((item) => item.slug === slug)
  return project ? <CaseStudyContent project={project} /> : <ProjectNotFound />
}
