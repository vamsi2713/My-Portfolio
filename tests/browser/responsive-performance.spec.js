import { expect, test } from '@playwright/test'

test('mobile fragment navigation keeps the focused section below the sticky header', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 780 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await page.getByRole('link', { name: 'Experience', exact: true }).click()
  const section = page.locator('#experience')
  await expect(section).toBeFocused()
  await expect.poll(() => section.evaluate((element) => {
    const header = document.querySelector('.site-header')
    return Math.round(element.getBoundingClientRect().top - header.getBoundingClientRect().bottom)
  })).toBeGreaterThanOrEqual(0)
  await expect(page.getByRole('link', { name: 'Experience', exact: true })).toHaveAttribute('aria-current', 'location')
})

test('data-saving browsers keep the static hero and skip the 3D download', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'connection', { configurable: true, value: { saveData: true } })
  })
  const sceneDownloads = []
  page.on('request', (request) => { if (/NetworkScene/.test(request.url())) sceneDownloads.push(request.url()) })
  await page.goto('/')
  await expect(page.locator('.network-static')).toBeVisible()
  await page.waitForLoadState('networkidle')
  expect(sceneDownloads).toEqual([])
  await expect(page.locator('.network-scene canvas')).toHaveCount(0)
})
