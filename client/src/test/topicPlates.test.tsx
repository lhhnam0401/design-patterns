// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import i18next from 'i18next'
import { renderToStaticMarkup } from 'react-dom/server'
import { I18nextProvider, initReactI18next } from 'react-i18next'
import { afterEach, describe, expect, it } from 'vitest'
import { COLLECTIONS } from '../data/collections'
import { systemDesignTopics } from '../data/systemDesign'
import en from '../locales/en/translation.json'
import viLocale from '../locales/vi/translation.json'
import { highlightFor, OVERVIEW } from '../scenes/explorer/highlight'
import { stepChips } from '../scenes/explorer/nodes'
import { badgeBoxes, overlaps, pinBoxes } from '../scenes/explorer/pinMetrics'
import { PlateExplorer } from '../scenes/explorer/SceneExplorer'
import { architectureSubject } from '../scenes/explorer/subject'
import { MIN_CAPTION_SIZE } from '../scenes/print/layout'
import { PlatePrint } from '../scenes/ScenePlate'
import type { Lang, TopicPlateDefinition } from '../scenes/types'
import type { SystemDesignArticle } from '../types/systemDesign'
import { collisions, hasWord, inside, NAMED, SMALL, visibleText } from './plateChecks'
import { articles } from './systemDesignArticles'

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

function markup(slug: string, definition: TopicPlateDefinition, lang: Lang) {
  return renderToStaticMarkup(<PlatePrint definition={definition} subject={architectureSubject(article(slug).diagram)} lang={lang} />)
}

afterEach(cleanup)

describe('topic plate registry', () => {
  it('draws plates only for published topics; a topic may ship before its plate', () => {
    const published = new Set(systemDesignTopics.filter(t => t.status === 'published').map(t => t.slug))
    expect(plates.map(([slug]) => slug).filter(slug => !published.has(slug))).toEqual([])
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

if (plates.length > 0) describe.each(plates)('%s topic plate', (slug, definition) => {
  const { diagram } = article(slug)
  const subject = architectureSubject(diagram)
  const nodes = subject.nodes
  const kindOf = new Map(diagram.nodes.map(node => [node.id, node.kind]))
  const edge = (from: string, to: string) => diagram.edges.find(e => e.from === from && e.to === to)

  it('pins each architecture box once, with captions in both languages', () => {
    const problems: string[] = []
    const seen = new Set<string>()
    for (const pin of definition.pins) {
      if (!nodes.has(pin.nodeId)) { problems.push(`unknown node ${pin.nodeId}`); continue }
      if (seen.has(pin.nodeId)) problems.push(`${pin.nodeId} is pinned twice`)
      seen.add(pin.nodeId)
      if (pin.methods?.length) problems.push(`${pin.nodeId} lists methods; architecture boxes have none`)
      if (!pin.caption.en.trim() || !pin.caption.vi.trim()) problems.push(`${pin.nodeId} needs captions in both languages`)
    }
    expect(problems).toEqual([])
  })

  it('pins every architecture box or says why not', () => {
    const pinned = new Set(definition.pins.map(p => p.nodeId))
    const skipped = new Set(definition.untagged.map(u => u.nodeId))
    const missing = diagram.nodes.filter(n => !pinned.has(n.id) && !skipped.has(n.id)).map(n => n.id)
    const bogus = definition.untagged.filter(u => !nodes.has(u.nodeId) || pinned.has(u.nodeId) || !u.reason.trim()).map(u => u.nodeId)
    expect({ missing, bogus }).toEqual({ missing: [], bogus: [] })
  })

  it('draws arrows only along edges of the diagram: requests forwards, responses back', () => {
    const problems: string[] = []
    const ids = new Set<string>()
    for (const call of definition.calls) {
      if (ids.has(call.id)) problems.push(`duplicate call id ${call.id}`)
      ids.add(call.id)
      if (!nodes.has(call.from) || !nodes.has(call.to)) { problems.push(`${call.id}: unknown node`); continue }
      const forwards = edge(call.from, call.to)
      const ok = call.kind === 'return'
        ? !!edge(call.to, call.from) || forwards?.kind === 'response'
        : !!forwards
      if (!ok) problems.push(`${call.id}: no ${call.kind === 'return' ? 'edge to answer' : 'edge'} ${call.from} → ${call.to}`)
    }
    expect(problems).toEqual([])
  })

  it('never writes the name of a box in the art', () => {
    const art = (['en', 'vi'] as const).map(lang => visibleText(markup(slug, definition, lang))).join('\n')
    const leaks = diagram.nodes.filter(node => kindOf.get(node.id) !== 'client' && hasWord(art, node.label)).map(node => node.label)
    expect(leaks).toEqual([])
  })

  it('prints flat: no filters, blend modes or gradients, and captions of at least 18 units', () => {
    const html = markup(slug, definition, 'vi')
    expect(html).not.toMatch(/<filter|mix-blend-mode|Gradient/)
    expect(html).not.toMatch(/="[^"]*(NaN|undefined|Infinity)[^"]*"/)
    const sizes = [...html.matchAll(/data-scene-caption="true"[^>]*font-size="([\d.]+)"/g)].map(m => Number(m[1]))
    expect(sizes.filter(size => size < MIN_CAPTION_SIZE)).toEqual([])
  })

  it('builds its art only from Parts and Backdrops, with a Part for every pinned box', () => {
    const { container } = render(<PlatePrint definition={definition} subject={subject} lang="en" />)
    const art = container.querySelector('[data-scene-art]')!
    const problems: string[] = []
    const parts = new Set<string>()
    Array.from(art.children).forEach((child, index) => {
      const part = child.getAttribute('data-part')
      if (part) {
        if (!nodes.has(part)) problems.push(`Part ${part} is not a box in the diagram`)
        parts.add(part)
      } else if (child.getAttribute('data-backdrop') !== 'true') {
        problems.push(`top-level element ${index} (<${child.tagName}>) is neither a Part nor a Backdrop`)
      }
    })
    for (const pin of definition.pins) if (!parts.has(pin.nodeId)) problems.push(`no Part draws ${pin.nodeId}`)
    expect(problems).toEqual([])
  })

  it('keeps pins inside the plate and apart, with names at 560px and as letters at 280px', () => {
    const problems: string[] = []
    for (const width of [NAMED, SMALL]) {
      const boxes = pinBoxes(definition, nodes, width)
      for (const box of boxes) if (!inside(box, width)) problems.push(`${width}px: pin ${box.id} leaves the plate`)
      problems.push(...collisions(boxes).map(p => `${width}px: pin ${p}`))
    }
    expect(problems).toEqual([])
  })

  it('walks through 2 to 6 steps that use every arrow and only known boxes', () => {
    const problems: string[] = []
    const callIds = new Set(definition.calls.map(c => c.id))
    const used = new Set(definition.steps.flatMap(s => s.calls))
    if (definition.steps.length < 2 || definition.steps.length > 6) problems.push(`${definition.steps.length} steps`)
    for (const id of callIds) if (!used.has(id)) problems.push(`call ${id} is in no step`)
    definition.steps.forEach((step, index) => {
      if (step.calls.length === 0) problems.push(`step ${index + 1} draws no arrow`)
      for (const id of step.calls) if (!callIds.has(id)) problems.push(`step ${index + 1}: unknown call ${id}`)
      for (const node of step.nodes) if (!nodes.has(node)) problems.push(`step ${index + 1}: unknown node ${node}`)
      for (const lang of ['en', 'vi'] as const) {
        const caption = step.caption[lang].trim()
        if (!caption) problems.push(`step ${index + 1}: no ${lang} caption`)
        if (caption.length > 160) problems.push(`step ${index + 1}: ${lang} caption is ${caption.length} characters`)
      }
    })
    expect(problems).toEqual([])
  })

  it('keeps step badges inside the plate and clear of pins and of each other', () => {
    const problems: string[] = []
    const pins = pinBoxes(definition, nodes, NAMED)
    const badges = badgeBoxes(definition, NAMED)
    for (const badge of badges) {
      if (!inside(badge, NAMED)) problems.push(`badge ${badge.id} leaves the plate`)
      for (const pin of pins) if (overlaps(badge, pin)) problems.push(`badge ${badge.id} covers pin ${pin.id}`)
    }
    problems.push(...collisions(badges).map(p => `badge ${p}`))
    const smallPins = pinBoxes(definition, nodes, SMALL)
    for (const badge of badgeBoxes(definition, SMALL)) {
      for (const pin of smallPins) if (overlaps(badge, pin)) problems.push(`${SMALL}px: badge ${badge.id} covers pin ${pin.id}`)
    }
    expect(problems).toEqual([])
  })

  it('takes every colour from pigments.ts', () => {
    const source = sources[`../scenes/system-design/${slug}.tsx`]
    expect(source.match(/#[0-9a-fA-F]{3,8}\b/g) ?? []).toEqual([])
  })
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
