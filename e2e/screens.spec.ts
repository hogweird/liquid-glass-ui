import { expect, test } from '@playwright/test'

// not really tests, just a way to get screenshots for the readme
for (const screen of ['player', 'dashboard', 'lock']) {
  test(screen, async ({ page }) => {
    await page.goto('/#' + screen)
    await page.waitForTimeout(1000)
    await page.screenshot({ path: `docs/${screen}.png` })
  })
}

test('falls back to backdrop-filter with ?nogl', async ({ page }) => {
  await page.goto('/?nogl#dashboard')
  await expect(page.locator('.glass--css').first()).toBeVisible()
})
