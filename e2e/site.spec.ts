import { expect, test } from '@playwright/test'
import { NAV, UNITS } from '../content/site'

const ROUTES = ['/', ...NAV.map(({ href }) => href)]
const WIDTHS = [320, 360, 768, 1440]

for (const route of ROUTES) {
  test(`${route} loads cleanly and never scrolls sideways`, async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', (error) => errors.push(error.message))
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text())
    })

    for (const width of WIDTHS) {
      await page.setViewportSize({ width, height: 900 })
      const response = await page.goto(route)
      expect(response?.status()).toBe(200)
      await expect(page.locator('h1')).toBeVisible()
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      )
      expect(overflow, `overflow at ${width}px`).toBe(0)
    }
    expect(errors).toEqual([])
  })
}

test('the hero glyph leads to each unit', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  for (const { slug, name } of UNITS) {
    await page.goto('/')
    await page.getByRole('navigation', { name: 'Unidades estratégicas' }).getByText(name, { exact: true }).click()
    await expect(page).toHaveURL(`/${slug}`)
    await expect(page.locator('h1')).toHaveText(name)
  }
})

test('the mobile menu closes after navigation', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  await page.getByText('Menú').click()
  await page.locator('.nav-compact').getByRole('link', { name: 'Estado' }).click()

  await expect(page).toHaveURL('/estado')
  await expect(page.locator('.nav-compact')).not.toHaveAttribute('open')
})

test('unknown addresses show the not-found page', async ({ page }) => {
  const response = await page.goto('/no-existe')

  expect(response?.status()).toBe(404)
  await expect(page.locator('h1')).toHaveText('Esta página no existe')
})
