import { profile } from './profile.ts'
import { projectPath, projects } from './projectCatalog.ts'

export const homeMetadata = {
  title: `${profile.name} · Python Developer and Backend Engineer`,
  description: `${profile.name} is a Python developer and backend engineer in ${profile.location}. Explore case studies in FastAPI, PostgreSQL, Redis, Celery, and applied AI.`,
  path: '/',
} as const

export const missingMetadata = {
  title: `Page not found · ${profile.name}`,
  description: 'Find a case study or return to Vamsi’s engineering portfolio.',
  path: null,
} as const

export function metadataFor(pathname: string) {
  const path = pathname.replace(/\/+$/, '') || '/'
  if (path === '/') return homeMetadata
  const project = projects.find(({ slug }) => projectPath(slug) === path)
  return project ? {
    title: `${project.name} · ${profile.name}`,
    description: project.overview,
    path,
  } : missingMetadata
}

export function productionOrigin(siteUrl: string | undefined, environment: string | undefined, vercelDomain: string | undefined) {
  if (environment && environment !== 'production') return null
  const configured = siteUrl?.trim() || (environment === 'production' && vercelDomain
    ? `https://${vercelDomain}`
    : undefined)
  if (!configured) return null

  let url: URL
  try {
    url = new URL(configured)
  } catch {
    throw new Error('Set SITE_URL to the public HTTPS origin, such as https://portfolio.example.')
  }
  if (url.protocol !== 'https:' || url.username || url.password || url.pathname !== '/' || url.search || url.hash) {
    throw new Error('SITE_URL must contain only a public HTTPS origin.')
  }
  return url.origin
}
