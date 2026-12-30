import { ArrowUpRight } from 'lucide-react'
import { SectionHeading } from '../components/ui/SectionHeading'
import { ProfilePortrait } from '../components/layout/ProfilePortrait'
import { profile } from '../data/profile'

export function About() {
  return (
    <section id="about" className="home-section container-shell" aria-label="About">
      <div className="about-grid">
        <div className="about-copy">
          <SectionHeading eyebrow="About" title={profile.name} />
          <p className="about-role">{profile.title.split(' | ').join(' · ')}</p>
          <p>{profile.summary}</p>
          <p>{profile.aboutDetail}</p>
          <a className="text-link" href={`mailto:${profile.email}`}>
            Email Vamsi <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
        <ProfilePortrait />
      </div>
    </section>
  )
}
