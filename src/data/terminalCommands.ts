import { contribution } from './contribution'
import { experience } from './experience'
import { education, keySkills, portfolioSections } from './portfolioSections'
import { profile } from './profile'
import { projectPath, projects } from './projectCatalog'

type OutputLine = { text: string; href?: string; download?: boolean }

export const commandHelp = {
  help: 'List available commands',
  about: 'Show the professional introduction',
  skills: 'List key technical skills',
  projects: 'Open the project case studies',
  experience: 'Show the experience summary',
  education: 'Show education and CGPA',
  opensource: 'View the open-source contribution',
  github: 'Open GitHub',
  linkedin: 'Open LinkedIn when available',
  resume: 'Download the résumé',
  contact: 'Show contact details',
  clear: 'Clear the terminal output',
  whoami: 'Show the portfolio owner',
  ls: 'List portfolio sections',
} as const

type Command = keyof typeof commandHelp

export const terminalCommands = Object.keys(commandHelp) as Command[]

const responses: Record<Exclude<Command, 'clear'>, () => OutputLine[]> = {
  help: () => terminalCommands.map((name) => ({ text: `${name} — ${commandHelp[name]}` })),
  about: () => [{ text: profile.summary }, { text: 'Read more about Vamsi', href: '/#about' }],
  skills: () => [{ text: keySkills.join(' · ') }, { text: 'Open technology explorer', href: '/#technologies' }],
  projects: () => projects.map((project) => ({ text: project.name, href: projectPath(project.slug) })),
  experience: () => [
    { text: `${experience.role} at ${experience.company} · ${experience.duration.from.label}–${experience.duration.to.label}` },
    { text: experience.summary },
    { text: 'Read the full experience entry', href: '/#experience' },
  ],
  education: () => [{ text: education.school }, { text: education.degree }, { text: `${education.period} · ${education.score}` }],
  opensource: () => [{ text: `${contribution.organization} · PR #${contribution.pullRequest}`, href: contribution.url }],
  github: () => [{ text: 'Vamsi on GitHub', href: profile.github }],
  linkedin: () => [profile.linkedin ? { text: 'Vamsi on LinkedIn', href: profile.linkedin } : { text: 'LinkedIn URL is unavailable.' }],
  resume: () => [profile.resumeUrl ? { text: 'Download résumé', href: profile.resumeUrl, download: true } : { text: 'Résumé download is unavailable.' }],
  contact: () => [{ text: profile.location }, { text: profile.email, href: `mailto:${profile.email}` }, { text: 'Contact details', href: '/#contact' }],
  whoami: () => [{ text: profile.name }, { text: profile.title }],
  ls: () => portfolioSections.map(({ id, label }) => ({ text: label, href: `/#${id}` })),
}

export function executeCommand(input: string): { clear: true } | { clear: false; lines: OutputLine[] } {
  const entered = input.trim().toLowerCase()
  const command = terminalCommands.find((name) => name === entered)
  if (command === 'clear') return { clear: true }
  if (!command) return { clear: false, lines: [{ text: 'Unknown command. Enter help to see available commands.' }] }
  return { clear: false, lines: responses[command]() }
}

export function completeCommand(input: string) {
  const prefix = input.trim().toLowerCase()
  return prefix && !terminalCommands.some((name) => name === prefix)
    ? terminalCommands.find((name) => name.startsWith(prefix))
    : undefined
}
