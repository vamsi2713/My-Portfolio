import { expect, test } from '@playwright/test'

test('technology search and keyboard selection lead to the relevant case study', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/#technologies')
  const explorer = page.getByRole('region', { name: 'Technology ecosystem' })

  await expect(explorer.getByRole('heading', { name: 'Python', exact: true })).toBeVisible()
  await explorer.getByRole('button', { name: 'Databases', exact: true }).click()
  const redis = explorer.getByRole('button', { name: 'Redis', exact: true })
  await redis.focus()
  await page.keyboard.press('Space')
  await expect(redis).toHaveAttribute('aria-pressed', 'true')
  await expect(explorer.getByText('Used Redis for caching and rate limiting.')).toBeVisible()

  await explorer.getByRole('link', { name: 'Explore Atlas architecture' }).click()
  await expect(page).toHaveURL(/\/projects\/atlas#architecture$/)
  await expect(page.getByRole('heading', { name: 'Atlas', exact: true, level: 1 })).toBeVisible()
  await expect(page.locator('#architecture')).toBeFocused()

  await page.reload()
  await expect(page.getByRole('heading', { name: 'System architecture' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'GitHub repository' })).toHaveAttribute('href', 'https://github.com/vamsi2713/Atlas')
})

test('mobile category selection, search and case study routes work', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 })
  await page.goto('/#technologies')
  const explorer = page.getByRole('region', { name: 'Technology ecosystem' })
  await explorer.getByRole('combobox', { name: 'Category', exact: true }).selectOption('Testing')
  await expect(explorer.getByRole('button', { name: 'Pytest' })).toHaveAttribute('aria-pressed', 'true')

  const search = explorer.getByRole('searchbox', { name: 'Search all technologies' })
  await search.fill('mysql')
  await expect(explorer.getByRole('heading', { name: 'MySQL' })).toBeVisible()
  await expect(explorer.getByText('Listed among my technical skills.')).toBeVisible()
  await expect(explorer.getByRole('link', { name: /case study/ })).toHaveCount(0)
  await search.fill('no matching technology')
  await expect(explorer.getByRole('heading', { name: 'No matching technologies' })).toBeVisible()

  await page.getByRole('link', { name: 'Talent Market Scout case study' }).click()
  await expect(page).toHaveURL(/\/projects\/talent-market-scout$/)
  await expect(page).toHaveTitle(/Talent Market Scout/)
  await expect(page.getByRole('heading', { name: 'Talent Market Scout', exact: true, level: 1 })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Testing and reliability' })).toBeVisible()
  expect(await page.locator('html').evaluate((root) => root.scrollWidth)).toBeLessThanOrEqual(320)

  await page.getByRole('link', { name: 'All projects' }).click()
  await expect(page).toHaveURL(/\/#projects$/)
  await expect(page.getByRole('heading', { name: 'Selected work' })).toBeVisible()
  await page.goto('/projects/unknown')
  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible()
})



test('additional projects have distinct case studies and only verified preview links', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/#projects')
  const more = page.getByRole('region', { name: 'More engineering work' })
  await expect(more.getByRole('link', { name: /case study$/ })).toHaveCount(4)

  for (const [name, slug] of [
    ['Windline', 'windline'],
    ['AI Software Architect', 'ai-software-architect'],
    ['Hybrid Search Engine', 'hybrid-search-engine'],
    ['LLM Internals Visualizer', 'llm-internals-visualizer'],
  ]) {
    await more.getByRole('link', { name: `${name} case study` }).click()
    await expect(page).toHaveURL(new RegExp(`/projects/${slug}$`))
    await expect(page.getByRole('heading', { name, level: 1, exact: true })).toBeVisible()
    const preview = page.getByRole('link', { name: 'Hosted preview' })
    if (slug === 'ai-software-architect') {
      await expect(preview).toHaveAttribute('href', 'https://ai-software-architect-five.vercel.app')
    } else {
      await expect(preview).toHaveCount(0)
    }
    await page.getByRole('link', { name: 'All projects' }).click()
    await expect(page).toHaveURL(/\/#projects$/)
  }
})
