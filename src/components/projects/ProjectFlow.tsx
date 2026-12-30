import { ArrowRight } from 'lucide-react'

export function ProjectFlow({ steps }: { steps: readonly string[] }) {
  return (
    <ol className="project-flow" aria-label="High-level architecture">
      {steps.map((step, index) => (
        <li key={step}>
          {index > 0 && <ArrowRight size={14} aria-hidden="true" />}
          <span>{step}</span>
        </li>
      ))}
    </ol>
  )
}
