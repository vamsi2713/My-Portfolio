import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { profile } from '../../data/profile'

export function SiteFooter() {
  return (
    <footer className="portfolio-footer">
      <div className="container-shell portfolio-footer__inner">
        <span>{profile.name}</span>
        <nav aria-label="Footer">
          <a href="/#contact">Contact</a>
          <a href={profile.github}>GitHub <ArrowUpRight size={14} aria-hidden="true" /></a>
          <a href="#main">Back to top <ArrowUp size={14} aria-hidden="true" /></a>
        </nav>
      </div>
    </footer>
  )
}
