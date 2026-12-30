import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { metadataFor } from '../data/siteMetadata'

export function usePageMetadata() {
  const { pathname } = useLocation()

  useEffect(() => {
    const page = metadataFor(pathname)
    const origin = document.querySelector<HTMLMetaElement>('meta[name="portfolio-origin"]')?.content
    const canonical = origin && page.path ? new URL(page.path, origin).href : null

    document.title = page.title
    const tags: [string, string][] = [
      ['name="description"', page.description],
      ['name="robots"', canonical ? 'index, follow' : 'noindex, follow'],
      ['property="og:title"', page.title],
      ['property="og:description"', page.description],
      ['name="twitter:title"', page.title],
      ['name="twitter:description"', page.description],
    ]
    for (const [attribute, content] of tags) {
      document.querySelector(`meta[${attribute}]`)?.setAttribute('content', content)
    }

    const link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    const socialUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]')
    if (canonical) {
      const canonicalTag = link ?? Object.assign(document.createElement('link'), { rel: 'canonical' })
      canonicalTag.href = canonical
      if (!link) document.head.append(canonicalTag)

      const socialTag = socialUrl ?? document.createElement('meta')
      socialTag.setAttribute('property', 'og:url')
      socialTag.content = canonical
      if (!socialUrl) document.head.append(socialTag)
    } else {
      link?.remove()
      socialUrl?.remove()
    }
  }, [pathname])
}
