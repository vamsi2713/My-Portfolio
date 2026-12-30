import { expect, test } from '@playwright/test'

const paths = ['atlas', 'talent-market-scout', 'windline', 'ai-software-architect', 'hybrid-search-engine', 'llm-internals-visualizer']

test('production HTML includes static case study titles and index controls', async ({ request }) => {
  const headers = { Accept: 'text/html' }
  const home = await request.get('/', { headers })
  expect(home.ok()).toBe(true)
  const homeHtml = await home.text()
  expect(homeHtml).toContain('"@type":"Person"')
  expect(homeHtml).not.toContain('"telephone"')
  expect(homeHtml).toContain('Backend Engineer')

  for (const slug of paths) {
    const route = await request.get(`/projects/${slug}`, { headers })
    expect(route.ok(), slug).toBe(true)
    const html = await route.text()
    expect(html, slug).toContain('GitHub repository')
    expect(html, slug).not.toContain('Hi, I’m Vamsi.')
    expect(html, slug).toMatch(/<h1>[^<]+<\/h1>/)
  }

  const atlas = await request.get('/projects/atlas', { headers })
  expect(await atlas.text()).toContain('<meta property="og:title" content="Atlas ·')
  const missing = await request.get('/404.html', { headers })
  expect(await missing.text()).toContain('<meta name="robots" content="noindex, follow">')

  const robots = await request.get('/robots.txt')
  const robotsText = await robots.text()
  expect(robotsText).toContain('User-agent: *')
  if (robotsText.includes('Sitemap:')) {
    const xml = await (await request.get('/sitemap.xml')).text()
    expect(xml).toContain('<urlset')
    expect(xml.match(/<loc>/g)).toHaveLength(paths.length + 1)
    for (const slug of paths) expect(xml).toContain(`/projects/${slug}</loc>`)
    expect(homeHtml).toContain('<link rel="canonical"')
  } else {
    expect(homeHtml).toContain('<meta name="robots" content="noindex, follow">')
  }
})

test('client navigation updates the page title and the fallback offers a way back', async ({ page }) => {
  const errors = []
  const onConsole = (message) => { if (message.type() === 'error') errors.push(message.text()) }
  const onPageError = (error) => errors.push(error.message)
  const onResponse = (response) => { if (response.status() >= 400) errors.push(response.url()) }
  page.on('console', onConsole)
  page.on('pageerror', onPageError)
  page.on('response', onResponse)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/#projects')
  await expect(page).toHaveTitle(/Python Developer and Backend Engineer/)
  await page.getByRole('region', { name: 'Featured projects' }).getByRole('link', { name: 'Atlas case study' }).click()
  await expect(page).toHaveTitle(/Atlas · Tamminaina/)
  expect(errors).toEqual([])
  page.off('response', onResponse)
  page.off('console', onConsole)
  await page.goto('/projects/does-not-exist')
  await expect(page).toHaveTitle(/Page not found/)
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, follow')
  await page.getByRole('link', { name: 'View projects' }).click()
  await expect(page.getByRole('heading', { name: 'Selected work' })).toBeVisible()
  expect(errors).toEqual([])
})
