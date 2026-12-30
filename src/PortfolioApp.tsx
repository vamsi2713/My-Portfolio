import { lazy, Suspense, useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { SiteHeader } from './components/layout/SiteHeader'
import { SiteFooter } from './components/layout/SiteFooter'
import { usePageMetadata } from './hooks/usePageMetadata'
import { CommandPalette } from './components/layout/CommandPalette'
import { About } from './sections/About'
import { ArchitectureLinks } from './sections/ArchitectureLinks'
import { OpenSource } from './sections/OpenSource'
import { Contact, Education, KeySkills } from './sections/ProfessionalDetails'
import { Experience } from './sections/Experience'
import { FeaturedProjects } from './sections/FeaturedProjects'
import { Hero } from './sections/Hero'
import { TechnologyExplorer } from './sections/TechnologyExplorer'
import { ProjectNotFound } from './pages/ProjectNotFound'
import type { PortfolioMode } from './types/content'
import './styles/home.css'
import './styles/projects.css'
import './styles/portfolio-tools.css'
import './styles/polish.css'

const ProjectCaseStudy = lazy(() => import('./pages/ProjectCaseStudy'))
const DeveloperTerminal = lazy(() => import('./components/terminal/DeveloperTerminal'))
const modeStorageKey = 'vamsi-portfolio-mode'

function initialMode(): PortfolioMode {
  if (window.location.hash === '#terminal') return 'developer'
  try {
    return window.localStorage.getItem(modeStorageKey) === 'developer' ? 'developer' : 'recruiter'
  } catch {
    return 'recruiter'
  }
}

function Home({ mode }: { mode: PortfolioMode }) {
  const { hash, key, search } = useLocation()
  const technology = new URLSearchParams(search).get('technology') ?? ''

  useEffect(() => {
    if (!hash) return
    const target = document.getElementById(hash.slice(1))
    if (!target) return
    target.tabIndex = -1
    target.focus({ preventScroll: true })
    target.scrollIntoView({ block: 'start' })
  }, [hash, key])

  const sections = {
    about: <About key="about" />,
    skills: <KeySkills key="skills" />,
    technologies: <TechnologyExplorer key={`technologies-${technology}`} initialTechnology={technology} />,
    experience: <Experience key="experience" />,
    projects: <FeaturedProjects key="projects" />,
    architecture: <ArchitectureLinks key="architecture" />,
    openSource: <OpenSource key="openSource" />,
    education: <Education key="education" />,
    contact: <Contact key="contact" />,
    terminal: (
      <section id="terminal" key="terminal" className="home-section phase-three-section container-shell" aria-label="Developer terminal">
        <Suspense fallback={<p role="status">Loading developer terminal…</p>}><DeveloperTerminal /></Suspense>
      </section>
    ),
  }
  const order: (keyof typeof sections)[] = mode === 'developer'
    ? ['about', 'technologies', 'projects', 'architecture', 'openSource', 'terminal', 'experience', 'skills', 'education', 'contact']
    : ['about', 'skills', 'experience', 'projects', 'education', 'technologies', 'architecture', 'openSource', 'contact']

  return (
    <main id="main" tabIndex={-1} data-viewing-mode={mode}>
      <Hero />
      <div className="viewing-content">{order.map((section) => sections[section])}</div>
    </main>
  )
}

function PortfolioShell() {
  usePageMetadata()
  const [mode, setMode] = useState(initialMode)
  const [paletteOpen, setPaletteOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    try {
      window.localStorage.setItem(modeStorageKey, mode)
    } catch {
      // The selected mode still applies to this page.
    }
  }, [mode])

  function changeMode(next: PortfolioMode) {
    setMode(next)
    if (next === 'recruiter' && location.hash === '#terminal') void navigate('/#about')
  }

  return (
    <>
      <SiteHeader mode={mode} onModeChange={changeMode} onOpenPalette={() => setPaletteOpen(true)} />
      <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} mode={mode} onModeChange={changeMode} />
      <Suspense fallback={<main id="main" tabIndex={-1} className="container-shell home-section" aria-busy="true">Loading case study…</main>}>
        <Routes>
          <Route path="/" element={<Home mode={mode} />} />
          <Route path="/projects/:slug" element={<ProjectCaseStudy />} />
          <Route path="*" element={<ProjectNotFound />} />
        </Routes>
      </Suspense>
      <SiteFooter />
    </>
  )
}

export default function PortfolioApp() {
  return <BrowserRouter><PortfolioShell /></BrowserRouter>
}
