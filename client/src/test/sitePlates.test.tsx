import { renderToStaticMarkup } from 'react-dom/server'
import { I18nextProvider } from 'react-i18next'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { createI18n } from '../i18n'
import Home from '../pages/Home'
import NotFound from '../pages/NotFound'

const render = (node: React.ReactNode, lang: 'en' | 'vi') =>
  renderToStaticMarkup(<I18nextProvider i18n={createI18n(lang)}><MemoryRouter>{node}</MemoryRouter></I18nextProvider>)

describe('Đồ on the site pages', () => {
  it.each(['en', 'vi'] as const)('home page (%s) leads with Đồ at the desk, not a pattern plate', lang => {
    const html = render(<Home />, lang)
    expect(html.match(/data-scene-frame="dong-ho-plate"/g)).toHaveLength(1)
    expect(html).toContain('data-figure="do"')
    for (const folio of ['01', '02', '03', '04']) expect(html).toContain(`>${folio}</text>`)
    expect(html).not.toContain('data-part=')
  })

  it.each(['en', 'vi'] as const)('404 page (%s) shows Đồ with the empty frame', lang => {
    const html = render(<NotFound />, lang)
    expect(html).toContain('data-figure="do"')
    expect(html).toContain('>404</text>')
  })
})
