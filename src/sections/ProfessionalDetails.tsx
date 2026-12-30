import { ArrowUpRight, Download, Mail } from 'lucide-react'
import { Badge } from '../components/ui/Badge'
import { LinkButton } from '../components/ui/Button'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Surface } from '../components/ui/Surface'
import { education, keySkills } from '../data/portfolioSections'
import { profile } from '../data/profile'

export function KeySkills() {
  return (
    <section id="skills" className="home-section phase-three-section container-shell" aria-label="Key skills">
      <SectionHeading eyebrow="Technical skills" title="Core stack" />
      <ul className="project-stack core-stack">
        {keySkills.map((skill) => <li key={skill}><Badge accent={skill === 'Python'}>{skill}</Badge></li>)}
      </ul>
      <a className="text-link" href="#technologies">Explore all technologies <ArrowUpRight size={16} aria-hidden="true" /></a>
    </section>
  )
}

export function Education() {
  return (
    <section id="education" className="home-section phase-three-section container-shell" aria-label="Education">
      <SectionHeading eyebrow="Education" title={education.school} />
      <Surface className="professional-card">
        <h3>{education.degree}</h3>
        <p>{education.period} · {education.score}</p>
      </Surface>
    </section>
  )
}

export function Contact() {
  return (
    <section id="contact" className="home-section phase-three-section container-shell" aria-label="Contact">
      <SectionHeading eyebrow="Contact" title="Get in touch">{profile.location}</SectionHeading>
      <div className="hero__actions">
        <LinkButton href={`mailto:${profile.email}`}><Mail aria-hidden="true" size={17} /> {profile.email}</LinkButton>
        <LinkButton href={profile.github} variant="secondary">GitHub <ArrowUpRight aria-hidden="true" size={16} /></LinkButton>
        {profile.linkedin && <LinkButton href={profile.linkedin} variant="secondary">LinkedIn <ArrowUpRight aria-hidden="true" size={16} /></LinkButton>}
        {profile.resumeUrl && <LinkButton href={profile.resumeUrl} download variant="secondary"><Download aria-hidden="true" size={16} /> Résumé</LinkButton>}
      </div>
    </section>
  )
}
