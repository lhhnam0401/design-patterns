import { renderToStaticMarkup } from 'react-dom/server'
import i18next from 'i18next'
import { I18nextProvider, initReactI18next } from 'react-i18next'
import { describe, expect, it } from 'vitest'
import ArchitectureDiagram from '../components/ArchitectureDiagram'
import { ARCH_CAPTION, ARCH_PAD_X, archTextWidths, layoutArchitecture } from '../components/diagram/architectureLayout'
import type { Rect } from '../components/diagram/layout'
import en from '../locales/en/translation.json'
import vi from '../locales/vi/translation.json'
import { ARCH_EDGE_KINDS, ARCH_NODE_KINDS, type ArchitectureDiagram as Diagram } from '../types/systemDesign'
import { architectureArticles } from './architectureArticles'
import { articles } from './systemDesignArticles'

const EPS = 1e-6

/** Uses every node kind and edge kind, so the canvas is covered even before articles use them all. */
const FIXTURE: Diagram = {
  nodes: [
    { id: 'client', label: 'Mobile app', kind: 'client', x: 0, y: 1 },
    { id: 'cdn', label: 'CDN', kind: 'cdn', x: 1, y: 0, detail: ['static files'] },
    { id: 'gateway', label: 'API gateway', kind: 'gateway', x: 1, y: 1 },
    { id: 'lb', label: 'Load balancer', kind: 'balancer', x: 2, y: 1 },
    { id: 'api', label: 'Orders API', kind: 'service', x: 3, y: 1, detail: ['×6 instances', 'stateless'] },
    { id: 'cache', label: 'Redis', kind: 'cache', x: 3, y: 0 },
    { id: 'db', label: 'Orders DB', kind: 'database', x: 3, y: 2, detail: ['primary'] },
    { id: 'replica', label: 'Replica', kind: 'database', x: 4, y: 2 },
    { id: 'queue', label: 'Order events', kind: 'queue', x: 4, y: 1 },
    { id: 'blob', label: 'Receipts', kind: 'storage', x: 5, y: 2 },
    { id: 'psp', label: 'Payment provider', kind: 'external', x: 5, y: 1 },
  ],
  edges: [
    { from: 'client', to: 'cdn', kind: 'request', label: 'GET /app.js' },
    { from: 'client', to: 'gateway', kind: 'request', label: 'HTTPS' },
    { from: 'gateway', to: 'lb', kind: 'request' },
    { from: 'lb', to: 'api', kind: 'request' },
    { from: 'cdn', to: 'client', kind: 'response' },
    { from: 'api', to: 'cache', kind: 'data' },
    { from: 'api', to: 'db', kind: 'data' },
    { from: 'db', to: 'replica', kind: 'replicates' },
    { from: 'api', to: 'queue', kind: 'async', label: 'publish' },
    { from: 'queue', to: 'psp', kind: 'async' },
    { from: 'psp', to: 'blob', kind: 'data', label: 'store PDF' },
  ],
}

/** The kinds application-architecture diagrams use: the inside of one program rather than many machines. */
const APP_FIXTURE: Diagram = {
  nodes: [
    { id: 'web', label: 'Web controller', kind: 'adapter', x: 0, y: 1, detail: ['HTTP in'] },
    { id: 'in', label: 'PlaceOrder', kind: 'port', x: 1, y: 1 },
    { id: 'app', label: 'Order service', kind: 'component', x: 2, y: 1 },
    { id: 'domain', label: 'Order', kind: 'domain', x: 2, y: 0, detail: ['invariants'] },
    { id: 'out', label: 'OrderStore', kind: 'port', x: 3, y: 1 },
    { id: 'sql', label: 'SQL adapter', kind: 'adapter', x: 4, y: 1 },
    { id: 'db', label: 'Orders DB', kind: 'database', x: 4, y: 2 },
  ],
  edges: [
    { from: 'web', to: 'in', kind: 'request' },
    { from: 'in', to: 'app', kind: 'request' },
    { from: 'app', to: 'domain', kind: 'data' },
    { from: 'app', to: 'out', kind: 'request' },
    { from: 'sql', to: 'out', kind: 'request', label: 'implements' },
    { from: 'sql', to: 'db', kind: 'data' },
  ],
}

const cases: [string, Diagram][] = [
  ['fixture', FIXTURE],
  ['application fixture', APP_FIXTURE],
  ...articles.map(([slug, article]) => [slug, article.diagram] as [string, Diagram]),
  ...architectureArticles.flatMap(([slug, article]): [string, Diagram][] =>
    article.structure.kind === 'boxes' ? [[slug, article.structure.diagram]] : []),
]

const intersects = (a: Rect, b: Rect) =>
  a.x < b.x + b.width - EPS && b.x < a.x + a.width - EPS && a.y < b.y + b.height - EPS && b.y < a.y + a.height - EPS

const contains = (outer: Rect, inner: Rect) =>
  inner.x >= outer.x - EPS && inner.y >= outer.y - EPS &&
  inner.x + inner.width <= outer.x + outer.width + EPS && inner.y + inner.height <= outer.y + outer.height + EPS

const shrink = (r: Rect, by: number): Rect => ({ x: r.x + by, y: r.y + by, width: r.width - by * 2, height: r.height - by * 2 })

function onBorder(r: Rect, x: number, y: number): boolean {
  const inside = x >= r.x - EPS && x <= r.x + r.width + EPS && y >= r.y - EPS && y <= r.y + r.height + EPS
  const side = Math.min(Math.abs(x - r.x), Math.abs(x - (r.x + r.width)), Math.abs(y - r.y), Math.abs(y - (r.y + r.height)))
  return inside && side < 1e-3
}

/** True when the segment passes through the rect (Liang–Barsky clipping). */
function segmentHits(x1: number, y1: number, x2: number, y2: number, r: Rect): boolean {
  const dx = x2 - x1
  const dy = y2 - y1
  const p = [-dx, dx, -dy, dy]
  const q = [x1 - r.x, r.x + r.width - x1, y1 - r.y, r.y + r.height - y1]
  let t0 = 0
  let t1 = 1
  for (let i = 0; i < 4; i++) {
    if (Math.abs(p[i]) < EPS) {
      if (q[i] < 0) return false
      continue
    }
    const t = q[i] / p[i]
    if (p[i] < 0) t0 = Math.max(t0, t)
    else t1 = Math.min(t1, t)
    if (t0 > t1) return false
  }
  return true
}

describe.each(cases)('%s architecture diagram', (_slug, diagram) => {
  const layout = layoutArchitecture(diagram)
  const ids = diagram.nodes.map(node => node.id)

  it('is a readable size, with unique ids and every edge joining two boxes', () => {
    expect(diagram.nodes.length).toBeGreaterThanOrEqual(3)
    expect(diagram.nodes.length).toBeLessThanOrEqual(12)
    expect(new Set(ids).size).toBe(ids.length)
    expect(diagram.edges.filter(edge => !ids.includes(edge.from) || !ids.includes(edge.to) || edge.from === edge.to)).toEqual([])
    const connected = new Set(diagram.edges.flatMap(edge => [edge.from, edge.to]))
    expect(ids.filter(id => !connected.has(id)), 'boxes with no arrow').toEqual([])
  })

  it('keeps names, details and arrow labels short', () => {
    const long = [
      ...diagram.nodes.filter(node => node.label.length > 24).map(node => node.label),
      ...diagram.nodes.flatMap(node => node.detail ?? []).filter(line => line.length > 28),
      ...diagram.nodes.filter(node => (node.detail?.length ?? 0) > 3).map(node => `${node.id}: too many detail lines`),
      ...diagram.edges.flatMap(edge => edge.label ?? []).filter(label => label.length > 28),
    ]
    expect(long).toEqual([])
  })

  it('sizes every box to fit its text', () => {
    const tooWide = layout.nodes.flatMap(({ node, rect }) =>
      archTextWidths(node).filter(w => w + ARCH_PAD_X * 2 > rect.width + EPS).map(w => `${node.id}: ${w.toFixed(1)}px > ${rect.width}px`))
    expect(tooWide).toEqual([])
  })

  it('keeps boxes from overlapping', () => {
    const overlaps: string[] = []
    layout.nodes.forEach((a, i) => layout.nodes.slice(i + 1).forEach(b => {
      if (intersects(a.rect, b.rect)) overlaps.push(`${a.node.id} / ${b.node.id}`)
    }))
    expect(overlaps).toEqual([])
  })

  it('attaches every arrow to the borders of its own boxes', () => {
    const off = layout.edges.flatMap(({ edge, x1, y1, x2, y2 }) => [
      ...(onBorder(layout.rects.get(edge.from)!, x1, y1) ? [] : [`${edge.from}→${edge.to} start`]),
      ...(onBorder(layout.rects.get(edge.to)!, x2, y2) ? [] : [`${edge.from}→${edge.to} end`]),
    ])
    expect(off).toEqual([])
    expect(layout.edges).toHaveLength(diagram.edges.length)
  })

  it('never draws an arrow through another box', () => {
    const crossings = layout.edges.flatMap(({ edge, x1, y1, x2, y2 }) =>
      layout.nodes
        .filter(({ node }) => node.id !== edge.from && node.id !== edge.to)
        .filter(({ rect }) => segmentHits(x1, y1, x2, y2, shrink(rect, 2)))
        .map(({ node }) => `${edge.from}→${edge.to} crosses ${node.id}`))
    expect(crossings).toEqual([])
  })

  it('keeps arrow labels clear of boxes and of each other', () => {
    const labelled = layout.edges.filter(edge => edge.label)
    const clashes = [
      ...labelled.flatMap(edge => layout.nodes
        .filter(({ rect }) => intersects(edge.label!, rect))
        .map(({ node }) => `"${edge.edge.label}" covers ${node.id}`)),
      ...labelled.flatMap((a, i) => labelled.slice(i + 1)
        .filter(b => intersects(a.label!, b.label!))
        .map(b => `"${a.edge.label}" / "${b.edge.label}"`)),
    ]
    expect(clashes).toEqual([])
  })

  it('has bounds that contain everything, in finite numbers', () => {
    const outside = [
      ...layout.nodes.filter(n => !contains(layout.bounds, n.rect)).map(n => n.node.id),
      ...layout.edges.filter(e => e.label && !contains(layout.bounds, e.label)).map(e => `label ${e.edge.label}`),
    ]
    expect(outside).toEqual([])
    const values = [
      ...layout.nodes.flatMap(n => [n.rect.x, n.rect.y, n.rect.width, n.rect.height]),
      ...layout.edges.flatMap(e => [e.x1, e.y1, e.x2, e.y2]),
      layout.bounds.x, layout.bounds.y, layout.bounds.width, layout.bounds.height,
    ]
    expect(values.every(Number.isFinite)).toBe(true)
  })
})

function makeI18n(lng: 'en' | 'vi') {
  const instance = i18next.createInstance()
  instance.use(initReactI18next).init({
    lng,
    initAsync: false,
    resources: { en: { translation: en }, vi: { translation: vi } },
    interpolation: { escapeValue: false },
  })
  return instance
}

const decode = (s: string) =>
  s.replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
const textOf = (markup: string) => (markup.match(/>([^<]+)</g) ?? []).map(s => decode(s.slice(1, -1)))

const render = (diagram: Diagram, lang: 'en' | 'vi' = 'en') => renderToStaticMarkup(
  <I18nextProvider i18n={makeI18n(lang)}><ArchitectureDiagram diagram={diagram} /></I18nextProvider>,
)

describe.each(cases)('%s architecture markup', (_slug, diagram) => {
  const markup = render(diagram)
  const text = textOf(markup)

  it('shows every name, kind caption, detail line and arrow label', () => {
    const expected = [
      ...diagram.nodes.flatMap(node => [node.label, ARCH_CAPTION[node.kind], ...(node.detail ?? [])]),
      ...diagram.edges.flatMap(edge => edge.label ?? []),
    ]
    expect(expected.filter(s => !text.includes(s))).toEqual([])
  })

  it('marks every box as draggable, with no NaN', () => {
    for (const node of diagram.nodes) expect(markup).toContain(`data-node-id="${node.id}"`)
    expect(markup).not.toMatch(/NaN|Infinity/)
  })

  it('explains each kind of arrow it uses', () => {
    const used = [...new Set(diagram.edges.map(edge => edge.kind))]
    for (const kind of used) expect(text).toContain(en.topic.diagram.edges[kind])
  })
})

describe('architecture diagram labels', () => {
  it('names the diagram in English and Vietnamese', () => {
    expect(render(FIXTURE, 'en')).toContain('aria-label="Architecture diagram"')
    expect(render(FIXTURE, 'vi')).toContain('aria-label="Sơ đồ kiến trúc"')
  })

  it('covers every node kind and arrow kind in the fixture', () => {
    const nodes = [...FIXTURE.nodes, ...APP_FIXTURE.nodes]
    expect([...new Set(nodes.map(node => node.kind))].sort()).toEqual([...ARCH_NODE_KINDS].sort())
    expect([...new Set(FIXTURE.edges.map(edge => edge.kind))].sort()).toEqual([...ARCH_EDGE_KINDS].sort())
  })

  it('has a legend entry for every arrow kind in both languages', () => {
    for (const kind of ARCH_EDGE_KINDS) {
      expect(en.topic.diagram.edges[kind]).toBeTruthy()
      expect(vi.topic.diagram.edges[kind]).toBeTruthy()
    }
  })
})
