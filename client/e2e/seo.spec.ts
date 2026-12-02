import { expect, test } from '@playwright/test'

// Runs once: these checks are about the HTML and the app, not the layout.
test.skip(({ viewport }) => viewport?.width !== 1280, 'checked once, at desktop width')

test('every kind of page is served as finished HTML before any script runs', async ({ request }) => {
  const pages = [
    { path: '/', h1: 'Thiết kế phần mềm', lang: 'vi' },
    { path: '/en/design-patterns', h1: 'Design Patterns', lang: 'en' },
    { path: '/en/design-patterns/creational/singleton', h1: 'Singleton', lang: 'en' },
    { path: '/system-design/data/caching', h1: 'Bộ nhớ đệm (cache)', lang: 'vi' },
  ]
  for (const { path, h1, lang } of pages) {
    const response = await request.get(path)
    expect(response.status(), path).toBe(200)
    const html = await response.text()
    expect(html, path).toContain(`<html lang="${lang}">`)
    expect(html, path).toContain(`>${h1}</h1>`)
    expect(html, path).toContain(`data-path="${path}"`)
    expect(html, path).toMatch(/<link data-seo rel="canonical" href="[^"]+"/)
    expect(html, path).toContain('hreflang="x-default"')
    expect(html, path).toContain('application/ld+json')
  }
  const sitemap = await (await request.get('/sitemap.xml')).text()
  expect(sitemap.match(/<url>/g)).toHaveLength(154)
  expect(await (await request.get('/robots.txt')).text()).toContain('Sitemap: ')
})

test('hydrates without errors, then switches language in place and back', async ({ page }) => {
  const errors: string[] = []
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()) })
  page.on('pageerror', error => errors.push(error.message))

  await page.goto('/en/system-design/data/caching')
  await page.getByRole('button', { name: 'Start' }).click()
  await expect(page.getByText('Step 1 of 5')).toBeVisible()

  await page.getByRole('link', { name: /switch language/i }).click()
  await expect(page).toHaveURL(/:4173\/system-design\/data\/caching$/)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Bộ nhớ đệm (cache)')
  await expect(page.locator('html')).toHaveAttribute('lang', 'vi')
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /:4173\/system-design\/data\/caching$/)

  await page.getByRole('link', { name: 'Thiết kế hệ thống' }).first().click()
  await expect(page).toHaveURL(/:4173\/system-design$/)

  await page.goBack()
  await page.goBack()
  await expect(page).toHaveURL(/\/en\/system-design\/data\/caching$/)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Caching')
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  expect(errors).toEqual([])
})
