import { useState } from 'react'
import { ArrowUpRight, Search } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge } from '../components/ui/Badge'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Surface } from '../components/ui/Surface'
import { projectPath, projects } from '../data/projectCatalog'
import { technologies, technologyCategories, technologyUsage } from '../data/technologies'
import type { TechnologyCategory } from '../data/technologies'

export function TechnologyExplorer({ initialTechnology = '' }: { initialTechnology?: string }) {
  const requested = technologies.find(({ name }) => name === initialTechnology)
  const [category, setCategory] = useState<TechnologyCategory>(requested?.category ?? 'Programming')
  const [selectedName, setSelectedName] = useState<(typeof technologies)[number]['name'] | ''>(requested?.name ?? 'Python')
  const [query, setQuery] = useState('')

  const search = query.trim().toLowerCase()
  const results = technologies.filter((technology) => search
    ? `${technology.name} ${technology.category} ${technology.concept}`.toLowerCase().includes(search)
    : technology.category === category)
  const selected = results.find(({ name }) => name === selectedName) ?? results[0]
  const usage = selected && technologyUsage[selected.name]
  const relatedProjects = projects.filter(({ slug }) => usage?.projects?.includes(slug))

  function selectCategory(next: TechnologyCategory) {
    setCategory(next)
    setSelectedName(next === 'Programming' ? 'Python' : '')
    setQuery('')
  }

  const categoryButtons = (categories: readonly TechnologyCategory[]) => categories.map((name) => (
    <button
      key={name}
      type="button"
      className="ecosystem-category"
      aria-pressed={!search && category === name}
      onClick={() => selectCategory(name)}
    >
      {name}
    </button>
  ))

  return (
    <section id="technologies" className="home-section phase-three-section container-shell" aria-label="Technology ecosystem">
      <SectionHeading eyebrow="Technology ecosystem" title="Explore my stack">
        Select a technology to see what it does, the concepts behind it, and where I’ve used it.
      </SectionHeading>

      <div className="ecosystem-layout">
        <Surface className="ecosystem-controls">
          <div className="ecosystem-network" role="group" aria-label="Technology categories">
            <button type="button" className="ecosystem-hub" onClick={() => selectCategory('Programming')} aria-label="Explore Python">Python</button>
            <div className="ecosystem-branch ecosystem-branch--left">{categoryButtons(technologyCategories.slice(0, 4))}</div>
            <div className="ecosystem-branch ecosystem-branch--right">{categoryButtons(technologyCategories.slice(4))}</div>
          </div>

          <label className="ecosystem-select">
            <span>Category</span>
            <select value={category} onChange={(event) => {
              const next = technologyCategories.find((name) => name === event.currentTarget.value)
              if (next) selectCategory(next)
            }}>
              {technologyCategories.map((name) => <option key={name}>{name}</option>)}
            </select>
          </label>

          <label className="ecosystem-search">
            <span>Search all technologies</span>
            <span className="ecosystem-search__input">
              <Search size={17} aria-hidden="true" />
              <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="e.g. Redis" />
            </span>
          </label>

          <p className="ecosystem-results" role="status">
            {search
              ? `${results.length} ${results.length === 1 ? 'result' : 'results'}`
              : `${category} · ${results.length}`}
          </p>
          <div className="ecosystem-technologies" role="group" aria-label="Technologies">
            {results.map(({ name }) => (
              <button
                key={name}
                type="button"
                className="ecosystem-technology"
                aria-pressed={selected?.name === name}
                onClick={() => setSelectedName(name)}
              >
                {name}
              </button>
            ))}
          </div>
        </Surface>

        <Surface className="ecosystem-detail" aria-live="polite">
          {selected ? (
            <>
              <Badge accent>{selected.category}</Badge>
              <h3>{selected.name}</h3>
              <p>{selected.description}</p>
              <dl>
                <div><dt>Engineering concepts</dt><dd>{selected.concept}</dd></div>
                <div>
                  <dt>{usage ? 'How I’ve used it' : 'Portfolio context'}</dt>
                  <dd>{usage?.description ?? 'Listed among my technical skills.'}</dd>
                </div>
              </dl>
              {relatedProjects.length > 0 && (
                <div className="ecosystem-links">
                  {relatedProjects.map((project) => (
                    <Link key={project.slug} className="text-link" to={projectPath(project.slug)}>
                      {project.name} case study <ArrowUpRight size={15} aria-hidden="true" />
                    </Link>
                  ))}
                  {relatedProjects.length === 1 && relatedProjects.map((project) => (
                    <Link key={project.slug} className="text-link" to={`${projectPath(project.slug)}#architecture`}>
                      Explore {project.name} architecture <ArrowUpRight size={15} aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              )}
            </>
          ) : (
            <>
              <h3>No matching technologies</h3>
              <p>Try a different name or concept, or choose a category.</p>
            </>
          )}
        </Surface>
      </div>
    </section>
  )
}
