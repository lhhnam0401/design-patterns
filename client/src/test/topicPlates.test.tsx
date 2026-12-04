// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import i18next from 'i18next'
import { I18nextProvider, initReactI18next } from 'react-i18next'
import { afterEach, describe, expect, it } from 'vitest'
import { COLLECTIONS } from '../data/collections'
import { systemDesignTopics } from '../data/systemDesign'
import en from '../locales/en/translation.json'
import viLocale from '../locales/vi/translation.json'
import { highlightFor, OVERVIEW } from '../scenes/explorer/highlight'
import { stepChips } from '../scenes/explorer/nodes'
import { PlateExplorer } from '../scenes/explorer/SceneExplorer'
import { architectureSubject } from '../scenes/explorer/subject'
import type { Lang, PlateDefinition, TopicPlateDefinition } from '../scenes/types'
import type { CodeExample } from '../types/pattern'
import type { SystemDesignArticle } from '../types/systemDesign'
import { flattenProse } from '../utils/prose'
import { architectureArticles } from './architectureArticles'
import { codeFor } from './codeNames'
import { principleArticles } from './principleArticles'
import { articles } from './systemDesignArticles'
import { localizedTexts } from './topicContentRules'
import { flowPlateRules, umlPlateRules } from './topicPlateRules'

const modules = import.meta.glob<TopicPlateDefinition>('../scenes/system-design/*.tsx', { import: 'default', eager: true })
const sources = import.meta.glob<string>('../scenes/system-design/*.tsx', { query: '?raw', import: 'default', eager: true })
const plates: [string, TopicPlateDefinition][] = Object.entries(modules)
  .map(([path, plate]): [string, TopicPlateDefinition] => [path.slice(path.lastIndexOf('/') + 1, -'.tsx'.length), plate])
  .sort(([a], [b]) => a.localeCompare(b))

const articleOf = new Map(articles)
const article = (slug: string): SystemDesignArticle => {
  const found = articleOf.get(slug)
  if (!found) throw new Error(`No article for plate ${slug}`)
  return found
}

function makeI18n(lng: Lang) {
  const instance = i18next.createInstance()
  instance.use(initReactI18next).init({
    lng,
    initAsync: false,
    resources: { en: { translation: en }, vi: { translation: viLocale } },
    interpolation: { escapeValue: false },
  })
  return instance
}

afterEach(cleanup)

describe('topic plate registry', () => {
  it('draws plates only for published topics; a topic may ship before its plate', () => {
    const published = new Set(systemDesignTopics.filter(t => t.status === 'published').map(t => t.slug))
    expect(plates.map(([slug]) => slug).filter(slug => !published.has(slug))).toEqual([])
  })

  it('has a plate for every published topic in every collection', () => {
    for (const id of ['system-design', 'design-principles', 'software-architecture'] as const) {
      const collection = COLLECTIONS[id]
      const drawn = new Set(collection.plates.slugs())
      const missing = collection.topics.filter(t => t.status === 'published' && !drawn.has(t.slug)).map(t => t.slug)
      expect(missing, id).toEqual([])
    }
  })

  it('draws plates for the other collections only for their published topics', () => {
    for (const id of ['design-principles', 'software-architecture'] as const) {
      const collection = COLLECTIONS[id]
      expect(collection.plates.slugs().filter(slug => collection.get(slug)?.status !== 'published'), id).toEqual([])
    }
  })

  it('names each plate after its file', () => {
    expect(plates.filter(([slug, plate]) => plate.slug !== slug).map(([slug]) => slug)).toEqual([])
  })
})

if (plates.length > 0) describe.each(plates)('%s system design plate', (slug, definition) => {
  flowPlateRules(definition, article(slug).diagram, sources[`../scenes/system-design/${slug}.tsx`])
})

// Principles and architecture topics: one plate per file, checked against the article it illustrates.
const principleModules = import.meta.glob<PlateDefinition>('../scenes/design-principles/*.tsx', { import: 'default', eager: true })
const principleSources = import.meta.glob<string>('../scenes/design-principles/*.tsx', { query: '?raw', import: 'default', eager: true })
const architectureModules = import.meta.glob<PlateDefinition>('../scenes/software-architecture/*.tsx', { import: 'default', eager: true })
const architectureSources = import.meta.glob<string>('../scenes/software-architecture/*.tsx', { query: '?raw', import: 'default', eager: true })

const bySlug = <T,>(modules: Record<string, T>): [string, T][] => Object.entries(modules)
  .map(([path, value]): [string, T] => [path.slice(path.lastIndexOf('/') + 1, -'.tsx'.length), value])
  .sort(([a], [b]) => a.localeCompare(b))

/** All the article's text in one language, to check that pinned classes are named in it. */
const articleText = (article: object): Record<Lang, string> => {
  const texts = localizedTexts(article)
  return { en: texts.map(t => flattenProse(t.en)).join('\n'), vi: texts.map(t => flattenProse(t.vi)).join('\n') }
}

const typescriptOf = (slug: string, examples: CodeExample[] | undefined) => codeFor({ slug, code_examples: examples }, 'typescript')

const principlePlates = bySlug(principleModules)
const principleArticleOf = new Map(principleArticles)

describe('principle plate registry', () => {
  it('names each plate after its file and draws only published principles', () => {
    expect(principlePlates.filter(([slug, plate]) => plate.slug !== slug).map(([slug]) => slug)).toEqual([])
    expect(principlePlates.map(([slug]) => slug).filter(slug => !principleArticleOf.has(slug))).toEqual([])
  })
})

if (principlePlates.length > 0) describe.each(principlePlates)('%s principle plate', (slug, definition) => {
  const found = principleArticleOf.get(slug)!
  umlPlateRules(definition, found.diagram, typescriptOf(slug, found.code_examples), principleSources[`../scenes/design-principles/${slug}.tsx`], articleText(found))
})

const architecturePlates = bySlug(architectureModules)
const architectureArticleOf = new Map(architectureArticles)

describe('architecture plate registry', () => {
  it('names each plate after its file and draws only published topics', () => {
    expect(architecturePlates.filter(([slug, plate]) => plate.slug !== slug).map(([slug]) => slug)).toEqual([])
    expect(architecturePlates.map(([slug]) => slug).filter(slug => !architectureArticleOf.has(slug))).toEqual([])
  })
})

if (architecturePlates.length > 0) describe.each(architecturePlates)('%s architecture plate', (slug, definition) => {
  const found = architectureArticleOf.get(slug)!
  const source = architectureSources[`../scenes/software-architecture/${slug}.tsx`]
  if (found.structure.kind === 'boxes') flowPlateRules(definition, found.structure.diagram, source)
  else umlPlateRules(definition, found.structure.diagram, typescriptOf(slug, found.code_examples), source, articleText(found))
})

describe('caching explorer', () => {
  const definition = modules['../scenes/system-design/caching.tsx']
  const { diagram } = article('caching')
  const subject = architectureSubject(diagram)

  function renderExplorer(lang: Lang = 'en') {
    return render(
      <I18nextProvider i18n={makeI18n(lang)}>
        <PlateExplorer definition={definition} subject={subject} lang={lang} />
      </I18nextProvider>,
    )
  }

  it('lights every arrow on the edges of the box being pointed at', () => {
    const lit = highlightFor(definition, { ...OVERVIEW, hovered: 'redis' })!
    const expected = definition.calls.filter(c => c.from === 'redis' || c.to === 'redis').map(c => c.id)
    expect(expected.length).toBeGreaterThan(0)
    expect([...lit.calls]).toEqual(expected)
  })

  it('prints flow chips as From → To with what travels, responses included', () => {
    const chips = definition.steps.flatMap((_, i) => stepChips(definition, i, subject.nodes))
    expect(chips.some(chip => /^App servers → Redis cluster( · .+)?$/.test(chip))).toBe(true)
    expect(chips.some(chip => /^Redis cluster → App servers/.test(chip))).toBe(true)
  })

  it('names boxes and kinds of box in the legend, in both languages', async () => {
    const user = userEvent.setup()
    renderExplorer('vi')
    const legend = screen.getByRole('region', { name: 'Chú giải kỹ thuật' })
    expect(within(legend).getByText('Redis cluster')).toBeInTheDocument()
    expect(legend).toHaveTextContent('dữ liệu và lưu trữ')
    expect(legend).not.toHaveTextContent('lớp trừu tượng')
    await user.click(screen.getByRole('button', { name: 'Bắt đầu' }))
    const status = document.querySelector('[data-step-status]') as HTMLElement
    expect(status).toHaveTextContent(`Bước 1/${definition.steps.length}`)
    expect(screen.getByRole('group', { name: 'Xem lần lượt luồng yêu cầu' })).toBeInTheDocument()
  })
})
