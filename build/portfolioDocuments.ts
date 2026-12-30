import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import type { Plugin } from 'vite'
import { education } from '../src/data/portfolioSections.ts'
import { profile } from '../src/data/profile.ts'
import { projectPath, projects } from '../src/data/projectCatalog.ts'
import type { CaseStudy } from '../src/data/projectCatalog.ts'
import { homeMetadata, metadataFor, missingMetadata } from '../src/data/siteMetadata.ts'

type PageMetadata = ReturnType<typeof metadataFor>

const entities: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }

function escape(value: string) {
  return value.replace(/[&<>"']/g, (character) => entities[character] ?? character)
}

function metadataMarkup(page: PageMetadata, origin: string | null) {
  const canonical = origin && page.path ? new URL(page.path, origin).href : null
  const socialImage = canonical && origin && profile.photoUrl ? new URL(profile.photoUrl, origin).href : null
  const title = escape(page.title)
  const description = escape(page.description)

  const tags = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}">`,
    `<meta name="robots" content="${canonical ? 'index, follow' : 'noindex, follow'}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:title" content="${title}">`,
    `<meta property="og:description" content="${description}">`,
    `<meta name="twitter:card" content="summary">`,
    `<meta name="twitter:title" content="${title}">`,
    `<meta name="twitter:description" content="${description}">`,
  ]
  if (origin) tags.push(`<meta name="portfolio-origin" content="${escape(origin)}">`)
  if (canonical) {
    tags.push(`<link rel="canonical" href="${escape(canonical)}">`, `<meta property="og:url" content="${escape(canonical)}">`)
  }
  if (socialImage) {
    const alt = escape(`Portrait of ${profile.name}`)
    tags.push(`<meta property="og:image" content="${escape(socialImage)}">`, `<meta property="og:image:alt" content="${alt}">`,
      `<meta name="twitter:image" content="${escape(socialImage)}">`, `<meta name="twitter:image:alt" content="${alt}">`)
  }
  if (page.path === '/') {
    const [city, country] = profile.location.split(', ')
    const person = {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: profile.name,
      jobTitle: profile.title.split(' | '),
      address: { '@type': 'PostalAddress', addressLocality: city, addressCountry: country },
      alumniOf: { '@type': 'CollegeOrUniversity', name: education.school },
      sameAs: [profile.github, profile.linkedin].filter(Boolean),
      ...(canonical && { url: canonical }),
      ...(socialImage && { image: socialImage }),
    }
    tags.push(`<script type="application/ld+json">${JSON.stringify(person).replace(/</g, '\\u003c')}</script>`)
  }
  return ['<!-- portfolio-head-start -->', ...tags, '<!-- portfolio-head-end -->'].join('\n    ')
}

function homeContent() {
  return `<main id="main" class="route-state">
    <section class="hero-section grid-backdrop">
      <div class="hero container-shell">
        <div class="hero__copy">
          <h1>Hi, I’m ${escape(profile.shortName)}.</h1>
          <p class="hero__role">${escape(profile.heroRole)}</p>
          <p class="hero__description">${escape(profile.heroDescription)}</p>
          <div class="hero__actions">
            <a class="button button--primary" href="#projects">Explore my work</a>
            ${profile.resumeUrl ? `<a class="button button--secondary" href="${escape(profile.resumeUrl)}" download>Download Résumé</a>` : ''}
          </div>
        </div>
        <figure class="tech-network" aria-hidden="true">
          <div class="tech-network__diagram"><div class="network-rings"></div><span class="network-node network-node--primary">Python</span></div>
          <figcaption>Backend engineering ecosystem</figcaption>
        </figure>
      </div>
    </section>
    <section id="projects" class="container-shell home-section">
      <h2>Selected work</h2>
      <ul>${projects.map((project) => `<li><a href="${projectPath(project.slug)}">${escape(project.name)}</a> — ${escape(project.subtitle)}</li>`).join('')}</ul>
      <p><a href="mailto:${escape(profile.email)}">Email Vamsi</a> · <a href="${escape(profile.github)}">GitHub</a></p>
    </section>
  </main>`
}

function projectContent(project: CaseStudy) {
  return `<main id="main" class="case-study">
    <article class="case-hero grid-backdrop">
      <div class="container-shell">
        <a class="case-back text-link" href="/#projects">All projects</a>
        <p class="eyebrow">${escape(project.discipline)}</p>
        <h1>${escape(project.name)}</h1>
        <p class="case-subtitle">${escape(project.subtitle)}</p>
        <p class="case-overview">${escape(project.overview)}</p>
        <ul class="project-stack">${project.stack.map((tool) => `<li class="badge">${escape(tool)}</li>`).join('')}</ul>
        <div class="case-actions"><a class="button button--secondary" href="${escape(project.repository)}">GitHub repository</a></div>
      </div>
    </article>
  </main>`
}

function renderDocument(template: string, page: PageMetadata, content: string, origin: string | null) {
  return template
    .replace(/<!-- portfolio-head-start -->[\s\S]*?<!-- portfolio-head-end -->/, () => metadataMarkup(page, origin))
    .replace(/<!-- portfolio-content-start -->[\s\S]*?<!-- portfolio-content-end -->/, () => `<!-- portfolio-content-start -->${content}<!-- portfolio-content-end -->`)
}

export function portfolioDocuments(origin: string | null): Plugin {
  let outputDirectory: string | undefined
  return {
    name: 'portfolio-static-documents',
    enforce: 'post',
    configResolved(config) {
      if (config.command === 'build') outputDirectory = resolve(config.root, config.build.outDir)
    },
    transformIndexHtml(html) {
      return renderDocument(html, homeMetadata, homeContent(), origin)
    },
    async writeBundle() {
      const directory = outputDirectory
      if (!directory) return
      const template = await readFile(resolve(directory, 'index.html'), 'utf8')
      if (!template.includes('<!-- portfolio-head-start -->') || !template.includes('<!-- portfolio-content-start -->')) {
        throw new Error('Portfolio HTML template markers were removed during the build.')
      }

      const projectDirectory = resolve(directory, 'projects')
      await mkdir(projectDirectory, { recursive: true })
      await Promise.all(projects.map((project) => {
        const page = metadataFor(projectPath(project.slug))
        return writeFile(resolve(projectDirectory, `${project.slug}.html`), renderDocument(template, page, projectContent(project), origin))
      }))

      await writeFile(resolve(directory, '404.html'), renderDocument(template, missingMetadata,
        '<main id="main" class="container-shell home-section route-state"><h1>Page not found</h1><p>Check the URL or choose an available case study.</p><a class="button button--primary" href="/#projects">View projects</a></main>', origin))

      if (!origin) {
        await writeFile(resolve(directory, 'robots.txt'), 'User-agent: *\nAllow: /\n')
        return
      }

      const paths = ['/', ...projects.map((project) => projectPath(project.slug))]
      const entries = paths.map((path) => `  <url><loc>${escape(new URL(path, origin).href)}</loc></url>`).join('\n')
      await writeFile(resolve(directory, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`)
      await writeFile(resolve(directory, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${new URL('/sitemap.xml', origin).href}\n`)
    },
  }
}
