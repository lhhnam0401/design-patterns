// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import { cleanup, render, screen } from '@testing-library/react'
import i18next from 'i18next'
import { I18nextProvider, initReactI18next } from 'react-i18next'
import { MemoryRouter, useLocation } from 'react-router-dom'
import { afterEach, describe, expect, it, vi } from 'vitest'
import AppRoutes from '../AppRoutes'

// Routing is tested without the example plates: each suspends on its own chunk, and a plate left
// suspended inside one test's act() scope keeps the next page's article from resolving in jsdom.
// The plates have their own tests in topicPlates.test.tsx.
vi.mock('../scenes/topicPlates', () => {
  const none = { has: () => false, slugs: () => [], load: () => new Promise(() => {}), preload: () => {} }
  return {
    systemDesignPlates: none,
    principlePlates: none,
    architecturePlates: none,
    hasTopicPlate: none.has,
    topicPlateSlugs: none.slugs,
    loadTopicPlate: none.load,
    preloadTopicPlate: none.preload,
  }
})
import { systemDesignTopics } from '../data/systemDesign'
import { topicPath } from '../utils/routes'
import en from '../locales/en/translation.json'
import viLocale from '../locales/vi/translation.json'

function makeI18n(lng: 'en' | 'vi') {
  const instance = i18next.createInstance()
  instance.use(initReactI18next).init({
    lng,
    initAsync: false,
    resources: { en: { translation: en }, vi: { translation: viLocale } },
    interpolation: { escapeValue: false },
  })
  return instance
}

function LocationProbe() {
  return <output data-testid="location">{useLocation().pathname}</output>
}

function renderAt(path: string, lng: 'en' | 'vi' = 'en') {
  return render(
    <I18nextProvider i18n={makeI18n(lng)}>
      <MemoryRouter initialEntries={[path]}>
        <AppRoutes />
        <LocationProbe />
      </MemoryRouter>
    </I18nextProvider>,
  )
}

const heading = (name: string | RegExp) => screen.findByRole('heading', { level: 1, name })

afterEach(cleanup)

describe('collection routes', () => {
  it('opens the landing page with all four collections', async () => {
    renderAt('/')
    expect(await heading('Software Design')).toBeVisible()
    for (const href of ['/design-principles', '/design-patterns', '/software-architecture', '/system-design']) {
      expect(document.querySelector(`a[href="${href}"]`), href).toBeInTheDocument()
    }
  })

  it('keeps the pattern overview at /design-patterns', async () => {
    renderAt('/design-patterns')
    expect(await heading('Design Patterns')).toBeVisible()
  })

  it.each([
    ['/pattern/singleton', '/design-patterns/creational/singleton'],
    ['/category/structural', '/design-patterns/structural'],
    ['/design-patterns/behavioral/singleton', '/design-patterns/creational/singleton'],
    ['/system-design/networking/caching', '/system-design/data/caching'],
  ])('redirects %s to %s', async (from, to) => {
    renderAt(from)
    await screen.findByRole('heading', { level: 1 })
    expect(screen.getByTestId('location')).toHaveTextContent(to)
  })

  it.each(['/pattern/not-a-pattern', '/category/not-a-category', '/system-design/not-a-group', '/system-design/data/not-a-topic'])(
    'shows the not-found page for %s',
    async path => {
      renderAt(path)
      expect(await heading('This page is not in the archive')).toBeVisible()
    },
  )
})

describe('system design pages', () => {
  it('indexes all 63 topics on the collection page', async () => {
    renderAt('/system-design')
    expect(await heading('System Design')).toBeVisible()
    const topicLinks = Array.from(document.querySelectorAll('a')).filter(link =>
      /^\/system-design\/[^/]+\/[^/]+$/.test(link.getAttribute('href') ?? ''))
    expect(topicLinks).toHaveLength(63)
  })

  it('lists a group with its summaries', async () => {
    renderAt('/system-design/foundations')
    expect(await heading('Foundations')).toBeVisible()
    expect(screen.getByRole('list', { name: 'Foundations' }).querySelectorAll('li')).toHaveLength(6)
    expect(screen.getByText(/round numbers, before drawing any boxes/)).toBeVisible()
  })

  const planned = systemDesignTopics.find(topic => topic.status === 'planned')

  it.runIf(planned !== undefined)('shows a planned topic honestly, with its group alongside', async () => {
    const topic = planned!
    renderAt(topicPath(topic))
    expect(await heading(topic.name.en)).toBeVisible()
    expect(screen.getByRole('heading', { level: 2, name: topic.metaphor.en })).toBeVisible()
    expect(screen.getByText('This article is being written')).toBeVisible()
    const inGroup = screen.getByRole('complementary', { name: 'In this group' })
    expect(inGroup.querySelector('[aria-current="page"]')).toHaveTextContent(topic.name.en)
  })

  it('shows a published article with its contents, diagram and further reading', async () => {
    renderAt('/system-design/data/caching')
    expect(await heading('Caching')).toBeVisible()
    expect(await screen.findByRole('heading', { level: 2, name: 'How it works' })).toBeVisible()
    expect(screen.getByRole('heading', { level: 2, name: 'The kitchen cupboard and the trip to the market' })).toBeVisible()
    expect(screen.queryByText('This article is being written')).not.toBeInTheDocument()

    const contents = screen.getByRole('complementary', { name: 'On this page' })
    expect(contents.querySelector('a[href="#how-it-works"]')).toHaveTextContent('How it works')
    expect(contents.querySelector('a[href="#code"]')).toHaveTextContent('Code example')
    for (const link of contents.querySelectorAll('a')) {
      expect(document.getElementById(link.getAttribute('href')!.slice(1)), link.textContent!).not.toBeNull()
    }

    expect(screen.getByRole('group', { name: 'Architecture diagram: Caching' })).toBeInTheDocument()
    expect(screen.getByRole('table', { name: 'Write strategies' })).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'In this group' }).querySelector('[aria-current="page"]')).toHaveTextContent('Caching')
    expect(screen.getByRole('navigation', { name: 'Related topics' })).toHaveTextContent('Consistent Hashing')
    expect(screen.getByRole('link', { name: /Previous topic/ })).toHaveAttribute('href', '/system-design/data/consistent-hashing')
    expect(screen.getByRole('link', { name: /Next topic/ })).toHaveAttribute('href', '/system-design/data/object-storage')
  })

  it('shows the Vietnamese name with the English term underneath', async () => {
    renderAt('/system-design/networking/load-balancer', 'vi')
    expect(await heading('Cân bằng tải')).toBeVisible()
    expect(screen.getByText('Load Balancer', { selector: 'p' })).toBeVisible()
    expect(await screen.findByText('Người điều đò chia khách xuống những con đò còn chỗ', { selector: 'h2' })).toBeVisible()
    expect(screen.getByRole('group', { name: 'Sơ đồ kiến trúc: Cân bằng tải' })).toBeInTheDocument()
  })
})
