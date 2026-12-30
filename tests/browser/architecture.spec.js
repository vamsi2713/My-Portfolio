import { expect, test } from '@playwright/test'

test('Atlas architecture supports inspection, manual steps, and playback', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.setViewportSize({ width: 1440, height: 960 })
  await page.goto('/#architecture-lab')
  await page.getByRole('link', { name: 'Atlas request flow' }).click()
  await expect(page).toHaveURL(/\/projects\/atlas#architecture$/)

  const explorer = page.getByRole('region', { name: 'Atlas request walkthrough' })
  await expect(explorer.locator('.react-flow__node')).toHaveCount(8)
  await explorer.locator('.react-flow__node').filter({ hasText: 'Redis' }).click()
  await expect(explorer.getByRole('heading', { name: 'Redis', exact: true })).toBeVisible()

  await explorer.getByRole('button', { name: 'Next step' }).click()
  await expect(explorer.getByRole('status')).toContainText('Step 1 of 8')
  await explorer.getByRole('button', { name: 'Next step' }).click()
  await expect(explorer.getByRole('status')).toContainText('validates the input fields')
  await explorer.getByRole('button', { name: 'Previous step' }).click()
  await expect(explorer.getByRole('status')).toContainText('Step 1 of 8')
  await explorer.getByRole('button', { name: 'Resume' }).click()
  await expect(explorer.getByRole('status')).toContainText('Step 2 of 8')
  await explorer.getByRole('button', { name: 'Pause' }).click()
  await explorer.getByRole('button', { name: 'Reset simulation' }).click()
  await expect(explorer.getByRole('status')).toContainText('Create a task')
})

test('mobile workflow branches locally and the contribution links to PR 35', async ({ page, baseURL }) => {
  const externalRequests = []
  page.on('request', (request) => {
    const url = new URL(request.url())
    if (url.protocol.startsWith('http') && url.origin !== new URL(baseURL).origin) externalRequests.push(url.href)
  })
  await page.setViewportSize({ width: 320, height: 840 })
  await page.goto('/projects/talent-market-scout#architecture')

  const explorer = page.getByRole('region', { name: 'Talent Market Scout workflow' })
  await expect(explorer.locator('.react-flow')).toHaveCount(0)
  await explorer.getByRole('button', { name: 'Next step' }).click()
  await explorer.getByRole('button', { name: 'Next step' }).click()
  await expect(explorer.getByRole('heading', { name: 'Clarification' })).toBeVisible()

  await explorer.getByRole('combobox', { name: 'Scenario' }).selectOption({ label: 'Specific query' })
  await explorer.getByRole('button', { name: 'Next step' }).click()
  await explorer.getByRole('button', { name: 'Next step' }).click()
  await expect(explorer.getByRole('heading', { name: 'Job retrieval' })).toBeVisible()
  await explorer.getByRole('button', { name: 'Next step' }).click()
  await explorer.getByRole('button', { name: 'Next step' }).click()
  await expect(explorer.getByRole('status')).toContainText('55,000')
  expect(externalRequests).toEqual([])
  expect(await page.locator('html').evaluate((root) => root.scrollWidth)).toBeLessThanOrEqual(320)

  await page.getByRole('link', { name: 'Open source', exact: true }).click()
  await expect(page).toHaveURL(/\/#open-source$/)
  const contribution = page.getByRole('region', { name: 'Open-source contributions' })
  await expect(contribution.getByText('32 passing focused tests')).toBeVisible()
  await expect(contribution.getByRole('link', { name: 'View pull request #35' })).toHaveAttribute('href', 'https://github.com/othorai/othor-ai/pull/35')
})
