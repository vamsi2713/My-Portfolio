import { LinkButton } from '../components/ui/Button'

export function ProjectNotFound() {
  return (
    <main id="main" tabIndex={-1} className="container-shell home-section route-state">
      <h1>Page not found</h1>
      <p>Check the URL or choose an available case study.</p>
      <LinkButton href="/#projects">View projects</LinkButton>
    </main>
  )
}
