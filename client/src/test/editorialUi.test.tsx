// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import i18next from 'i18next'
import { I18nextProvider, initReactI18next } from 'react-i18next'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, describe, expect, it, vi } from 'vitest'
import CodeBlock from '../components/CodeBlock'
import Navbar from '../components/Navbar'
import PatternCollection from '../components/PatternCollection'
import SiteShell from '../components/SiteShell'
import { allPatterns } from '../data'
import PatternDetail from '../pages/PatternDetail'
import { LangSwitchContext } from '../seo/lang'
import { pageMeta } from '../seo/pageMeta'
import type { Pattern } from '../types/pattern'
import en from '../locales/en/translation.json'
import viLocale from '../locales/vi/translation.json'

const proseFixture: Pattern = {
  ...allPatterns[0],
  slug: 'fixture-prose',
  intent: { en: [{ type: 'paragraph', text: 'Summary paragraph.' }, { type: 'list', items: ['x'] }], vi: 'Tóm tắt.' },
  applicability: {
    en: [{ type: 'paragraph', text: 'Use it when:' }, { type: 'list', items: ['first <i>case</i>', 'second case'] }],
    vi: 'Dùng khi cần.',
  },
}

vi.mock('../data', async importOriginal => {
  const actual = await importOriginal<typeof import('../data')>()
  return { ...actual, getPattern: (slug: string) => (slug === 'fixture-prose' ? proseFixture : actual.getPattern(slug)) }
})

function makeI18n(lng: 'en' | 'vi' = 'en') {
  const instance = i18next.createInstance()
  instance.use(initReactI18next).init({
    lng,
    initAsync: false,
    resources: { en: { translation: en }, vi: { translation: viLocale } },
    interpolation: { escapeValue: false },
  })
  return instance
}

function renderWithApp(ui: React.ReactNode, language: 'en' | 'vi' = 'en') {
  return render(
    <I18nextProvider i18n={makeI18n(language)}>
      <MemoryRouter>{ui}</MemoryRouter>
    </I18nextProvider>,
  )
}

afterEach(cleanup)

describe('editorial navigation', () => {
  it('opens and closes the mobile collection menu with Escape', async () => {
    const user = userEvent.setup()
    renderWithApp(<Navbar />)
    const trigger = screen.getByRole('button', { name: /open navigation/i })

    await user.click(trigger)
    expect(screen.getByRole('navigation', { name: /mobile collection/i })).toBeVisible()

    fireEvent.keyDown(window, { key: 'Escape' })
    expect(screen.queryByRole('navigation', { name: /mobile collection/i })).not.toBeInTheDocument()
    expect(trigger).toHaveFocus()
  })

  it('offers the four collections in learning order, with their groups in the mobile menu', async () => {
    const user = userEvent.setup()
    renderWithApp(<Navbar />)
    const primary = screen.getByRole('navigation', { name: /primary/i })
    expect(Array.from(primary.querySelectorAll('a')).map(link => link.getAttribute('href'))).toEqual([
      '/design-principles', '/design-patterns', '/software-architecture', '/system-design',
    ])

    await user.click(screen.getByRole('button', { name: /open navigation/i }))
    const mobile = screen.getByRole('navigation', { name: /mobile collection/i })
    expect(mobile.querySelector('a[href="/design-patterns/creational"]')).toHaveTextContent('Creational')
    expect(mobile.querySelector('a[href="/system-design/case-studies"]')).toHaveTextContent('Case studies')
    expect(mobile.querySelector('a[href="/design-principles/solid"]')).toBeInTheDocument()
    expect(mobile.querySelector('a[href="/software-architecture/ddd"]')).toBeInTheDocument()
    expect(mobile.querySelector('a[href="/design-patterns/concurrency"]')).toBeInTheDocument()
  })

  it('links to the same page in the other language and switches to it', async () => {
    const user = userEvent.setup()
    const i18n = makeI18n('en')
    render(
      <I18nextProvider i18n={i18n}>
        <MemoryRouter initialEntries={['/design-patterns/creational']}><Navbar /></MemoryRouter>
      </I18nextProvider>,
    )
    // English lives under /en; its Vietnamese twin is the unprefixed path.
    const link = screen.getByRole('link', { name: /switch language/i })
    expect(link).toHaveAttribute('href', '/design-patterns/creational')
    expect(link).toHaveAttribute('hreflang', 'vi')

    await user.click(link)
    expect(i18n.language).toBe('vi')
    expect(screen.getByRole('link', { name: /chuyển ngôn ngữ/i })).toHaveAttribute('href', '/en/design-patterns/creational')
  })

  it('hands the switch to the app, which moves to the twin URL', async () => {
    const user = userEvent.setup()
    const switchLang = vi.fn()
    render(
      <I18nextProvider i18n={makeI18n('en')}>
        <LangSwitchContext value={{ switchLang }}>
          <MemoryRouter initialEntries={['/system-design/data/caching']}><Navbar /></MemoryRouter>
        </LangSwitchContext>
      </I18nextProvider>,
    )
    await user.click(screen.getByRole('link', { name: /switch language/i }))
    expect(switchLang).toHaveBeenCalledWith('vi', '/system-design/data/caching')
  })

  it('writes the page head and follows the language', async () => {
    const user = userEvent.setup()
    renderWithApp(<SiteShell><div>Page content</div></SiteShell>)
    const description = () => document.querySelector('meta[name="description"][data-seo]')

    expect(document.title).toBe(pageMeta('/', 'en').title)
    expect(description()).toHaveAttribute('content', pageMeta('/', 'en').description)
    expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute('href', pageMeta('/', 'en').canonical)
    expect(document.querySelector('link[rel="alternate"][hreflang="vi"]')).toHaveAttribute('href', pageMeta('/', 'vi').canonical)
    expect(document.documentElement.lang).toBe('en')

    await user.click(screen.getByRole('link', { name: /switch language/i }))
    expect(document.title).toBe(pageMeta('/', 'vi').title)
    expect(description()).toHaveAttribute('content', pageMeta('/', 'vi').description)
    expect(document.documentElement.lang).toBe('vi')
    expect(document.querySelectorAll('link[rel="canonical"]')).toHaveLength(1)
    expect(document.querySelectorAll('meta[name="description"]')).toHaveLength(1)
  })
})

describe('pattern collection', () => {
  it('uses list semantics and keeps long content available', () => {
    renderWithApp(
      <PatternCollection
        ariaLabel="Creational patterns"
        patterns={[{
          ...allPatterns[0],
          name: { ...allPatterns[0].name, en: 'A deliberately long pattern name that must remain readable' },
          intent: { ...allPatterns[0].intent, en: 'Long explanatory content '.repeat(20) },
        }]}
      />,
    )
    expect(screen.getByRole('list', { name: 'Creational patterns' })).toBeInTheDocument()
    expect(screen.getByText(/deliberately long pattern name/i)).toBeVisible()
    expect(screen.getByText(/Long explanatory content/i)).toBeVisible()
  })

  it('renders a localized empty state', () => {
    renderWithApp(<PatternCollection ariaLabel="Empty collection" patterns={[]} />, 'vi')
    expect(screen.getByText('Chưa có nội dung')).toBeVisible()
  })

  it('can render a large reference collection', () => {
    const patterns = Array.from({ length: 500 }, (_, index) => ({
      ...allPatterns[index % allPatterns.length],
      id: `fixture-${index}`,
      slug: `fixture-${index}`,
    }))
    renderWithApp(<PatternCollection ariaLabel="Large collection" patterns={patterns} />)
    expect(screen.getAllByRole('listitem')).toHaveLength(500)
  })
})

describe('code example feedback', () => {
  it('announces successful and failed copy attempts', async () => {
    const user = userEvent.setup()
    const writeText = vi.fn().mockResolvedValueOnce(undefined).mockRejectedValueOnce(new Error('blocked'))
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText } })
    renderWithApp(<CodeBlock examples={[{ language: 'typescript', code: 'const pattern = true' }]} />)

    await user.click(screen.getByRole('button', { name: /copy code/i }))
    expect(screen.getByRole('status')).toHaveTextContent('Code copied')

    await user.click(screen.getByRole('button', { name: /copy code/i }))
    expect(screen.getByRole('status')).toHaveTextContent('Could not copy the code')
  })
})

describe('structured prose', () => {
  it('summarizes structured intent on a card', () => {
    renderWithApp(<PatternCollection ariaLabel="Fixture" patterns={[proseFixture]} />)
    expect(screen.getByText('Summary paragraph.')).toBeVisible()
  })
  it('renders structured applicability as a list on the detail page', () => {
    render(
      <I18nextProvider i18n={makeI18n('en')}>
        <MemoryRouter initialEntries={['/design-patterns/creational/fixture-prose']}>
          <Routes><Route path="/design-patterns/:category/:slug" element={<PatternDetail />} /></Routes>
        </MemoryRouter>
      </I18nextProvider>,
    )
    const section = document.getElementById('applicability')!
    expect(section.querySelectorAll('li')).toHaveLength(2)
    expect(section).toHaveTextContent('first <i>case</i>')
  })
})
