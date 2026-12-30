import { ArrowUpRight, Layers3, Workflow } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ProjectFlow } from '../components/projects/ProjectFlow'
import { Badge } from '../components/ui/Badge'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Surface } from '../components/ui/Surface'
import { additionalProjects, featuredProjects, projectPath } from '../data/projectCatalog'
import { profile } from '../data/profile'

export function FeaturedProjects() {
  return (
    <section id="projects" className="home-section phase-three-section container-shell" aria-label="Featured projects">
      <SectionHeading eyebrow="Engineering projects" title="Selected work">
        Backend platforms, applied AI, and data tools, with a closer look at the decisions behind each build.
      </SectionHeading>
      <div className="project-grid">
        {featuredProjects.map((project) => {
          const Icon = project.slug === 'atlas' ? Layers3 : Workflow
          return (
            <Surface key={project.slug} className={`project-card project-card--${project.slug}`}>
              <article>
                <div className="project-card__visual">
                  <Icon size={26} aria-hidden="true" />
                  <ProjectFlow steps={project.flow} />
                </div>
                <div className="project-card__body">
                  <p className="eyebrow">{project.discipline}</p>
                  <h3>{project.name}</h3>
                  <p className="project-card__subtitle">{project.subtitle}</p>
                  <p className="project-card__summary">{project.overview}</p>
                  <ul className="project-stack" aria-label="Technology stack">
                    {project.stack.map((tool) => <li key={tool}><Badge>{tool}</Badge></li>)}
                  </ul>
                  <Link className="text-link" to={projectPath(project.slug)}>{project.name} case study <ArrowUpRight size={16} aria-hidden="true" /></Link>
                </div>
              </article>
            </Surface>
          )
        })}
      </div>

      <section className="more-projects" aria-labelledby="more-projects-title">
        <header className="more-projects__header">
          <h3 id="more-projects-title">More engineering work</h3>
          <a className="text-link" href={profile.github}>Browse GitHub <ArrowUpRight size={16} aria-hidden="true" /></a>
        </header>
        <div className="project-grid">
          {additionalProjects.map((project) => (
            <Surface className="project-summary" key={project.slug}>
              <article>
                <p className="eyebrow">{project.discipline}</p>
                <h4>
                  <Link className="project-summary__link" to={projectPath(project.slug)} aria-label={`${project.name} case study`}>
                    {project.name}<ArrowUpRight size={18} aria-hidden="true" />
                  </Link>
                </h4>
                <p className="project-card__summary">{project.overview}</p>
                <ul className="project-stack" aria-label="Highlights from the technology stack">
                  {project.stack.slice(0, 4).map((tool) => <li key={tool}><Badge>{tool}</Badge></li>)}
                </ul>
              </article>
            </Surface>
          ))}
        </div>
      </section>
    </section>
  )
}
