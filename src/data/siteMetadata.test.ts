import { describe, expect, it } from 'vitest'
import { metadataFor, productionOrigin } from './siteMetadata'

describe('portfolio metadata', () => {
  it('recognizes the homepage and canonical case-study paths', () => {
    expect(metadataFor('/')).toMatchObject({ path: '/', title: expect.stringContaining('Python Developer') })
    expect(metadataFor('/projects/atlas/')).toMatchObject({ path: '/projects/atlas', title: expect.stringContaining('Atlas') })
    expect(metadataFor('/projects/unknown').path).toBeNull()
  })

  it('uses the explicit HTTPS domain or the production Vercel domain', () => {
    expect(productionOrigin('https://portfolio.example/', 'production', 'project.vercel.app')).toBe('https://portfolio.example')
    expect(productionOrigin(undefined, 'production', 'project.vercel.app')).toBe('https://project.vercel.app')
    expect(productionOrigin(undefined, undefined, undefined)).toBeNull()
  })

  it('keeps previews out of indexing and rejects production URLs with a path', () => {
    expect(productionOrigin('https://portfolio.example', 'preview', 'project.vercel.app')).toBeNull()
    expect(() => productionOrigin('https://portfolio.example/work', 'production', undefined)).toThrow('HTTPS origin')
    expect(() => productionOrigin('http://portfolio.example', 'production', undefined)).toThrow('HTTPS origin')
  })
})
