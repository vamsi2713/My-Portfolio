import { BriefcaseBusiness, ChevronDown } from 'lucide-react'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Surface } from '../components/ui/Surface'
import { experience } from '../data/experience'

export function Experience() {
  return (
    <section id="experience" className="home-section container-shell" aria-label="Experience">
      <SectionHeading eyebrow="Experience" title="Professional experience" />
      <ol className="timeline">
        <li>
          <span className="timeline__marker"><BriefcaseBusiness size={18} aria-hidden="true" /></span>
          <Surface className="experience-card">
            <h3>{experience.role} <span>at {experience.company}</span></h3>
            <p className="experience-meta">
              <time dateTime={experience.duration.from.iso}>{experience.duration.from.label}</time>
              {' – '}
              <time dateTime={experience.duration.to.iso}>{experience.duration.to.label}</time>
              <span> · {experience.location}</span>
            </p>
            <p>{experience.summary}</p>
            <details className="experience-details">
              <summary>Responsibilities <ChevronDown size={18} aria-hidden="true" /></summary>
              <ul>
                {experience.responsibilities.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </details>
          </Surface>
        </li>
      </ol>
    </section>
  )
}
