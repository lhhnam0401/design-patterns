import { describe, expect, it } from 'vitest'
import { render } from '../entry-server'

const text = (html: string) => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ')

describe('prerendering', () => {
  it('renders a Vietnamese pattern page at the root, linking to its English twin', async () => {
    const page = await render('/design-patterns/behavioral/observer')
    expect(page.errors).toEqual([])
    expect(page.lang).toBe('vi')
    expect(page.path).toBe('/design-patterns/behavioral/observer')
    expect(page.html.match(/<h1[\s>]/g)).toHaveLength(1)
    expect(page.html).toMatch(/<h1[^>]*>Người quan sát</)
    expect(page.html).toContain('href="/design-patterns/behavioral"')
    expect(page.html).toContain('href="/en/design-patterns/behavioral/observer"')
    expect(page.html).toContain('data-scene-frame="dong-ho-plate"')
    expect(page.head).toContain('<title>Người quan sát (Observer)')
    expect(page.head).toContain('hreflang="en"')
  })

  it('waits for a topic article and its plate, in English under /en', async () => {
    const page = await render('/en/system-design/data/caching')
    expect(page.errors).toEqual([])
    expect(page.lang).toBe('en')
    expect(page.html).toMatch(/<h1[^>]*>Caching</)
    expect(page.html).toContain('href="/en/system-design/data"')
    expect(text(page.html)).toContain('How it works')
    expect(page.html).toContain('data-scene-frame="dong-ho-plate"')
    expect(page.html).toContain('aria-label="Architecture diagram: Caching"')
    expect(page.html).not.toContain('animate-pulse')
  })

  it('renders unknown paths as a noindex not-found page', async () => {
    const page = await render('/khong-co')
    expect(page.noindex).toBe(true)
    expect(page.head).toContain('name="robots" content="noindex"')
    expect(text(page.html)).toContain('Trang này không có trong kho tư liệu')
  })
})
