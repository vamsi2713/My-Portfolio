export const portfolioSections = [
  { id: 'main', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Key skills' },
  { id: 'technologies', label: 'Technology explorer' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Selected work' },
  { id: 'architecture-lab', label: 'Interactive architecture' },
  { id: 'open-source', label: 'Open source' },
  { id: 'terminal', label: 'Developer terminal' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
] as const

export const education = {
  school: 'VIT-AP University',
  degree: 'Bachelor of Technology in Computer Science and Engineering',
  period: '2022–2026',
  score: '7.56/10 CGPA',
} as const

export const keySkills = ['Python', 'FastAPI', 'PostgreSQL', 'Redis', 'Celery', 'Docker', 'React', 'LangGraph'] as const

export function technologyUrl(name: string) {
  return `/?${new URLSearchParams({ technology: name })}#technologies`
}
