import { render } from '@testing-library/react'
import { renderToStaticMarkup } from 'react-dom/server'
import { expect, it } from 'vitest'
import { badgeBoxes, overlaps, pinBoxes } from '../scenes/explorer/pinMetrics'
import { architectureSubject, patternSubject, type PlateSubject } from '../scenes/explorer/subject'
import { MIN_CAPTION_SIZE } from '../scenes/print/layout'
import { PlatePrint } from '../scenes/ScenePlate'
import { isFlowCall, type Lang, type PlateDefinition } from '../scenes/types'
import type { Diagram } from '../types/pattern'
import type { ArchitectureDiagram } from '../types/systemDesign'
import { isClientLabel, mentionsMethod, methodName } from './codeNames'
import { collisions, hasWord, inside, NAMED, SMALL, visibleText } from './plateChecks'

/**
 * Checks for the plates of topic collections. A topic is drawn either against boxes
 * (System Design, architecture styles: pins name boxes, arrows follow edges) or against
 * UML classes (principles, tactical DDD and data access: pins and arrows name methods).
 * Call these inside a describe block for one plate.
 */

const markup = (definition: PlateDefinition, subject: PlateSubject, lang: Lang) =>
  renderToStaticMarkup(<PlatePrint definition={definition} subject={subject} lang={lang} />)

/** Rules every plate follows, whatever it is drawn against. */
function commonRules(definition: PlateDefinition, subject: PlateSubject, source: string, names: readonly string[]) {
  const nodes = subject.nodes

  it('pins each node once, with captions in both languages, or says why a node is not drawn', () => {
    const problems: string[] = []
    const seen = new Set<string>()
    for (const pin of definition.pins) {
      if (!nodes.has(pin.nodeId)) { problems.push(`unknown node ${pin.nodeId}`); continue }
      if (seen.has(pin.nodeId)) problems.push(`${pin.nodeId} is pinned twice`)
      seen.add(pin.nodeId)
      if (!pin.caption.en.trim() || !pin.caption.vi.trim()) problems.push(`${pin.nodeId} needs captions in both languages`)
    }
    const skipped = new Set(definition.untagged.map(u => u.nodeId))
    for (const id of nodes.keys()) if (!seen.has(id) && !skipped.has(id)) problems.push(`${id} is neither pinned nor untagged`)
    for (const u of definition.untagged) {
      if (!nodes.has(u.nodeId) || seen.has(u.nodeId) || !u.reason.trim()) problems.push(`bad untagged entry ${u.nodeId}`)
    }
    expect(problems).toEqual([])
  })

  it('never writes the name of a node in the art', () => {
    const art = (['en', 'vi'] as const).map(lang => visibleText(markup(definition, subject, lang))).join('\n')
    expect(names.filter(name => hasWord(art, name))).toEqual([])
  })

  it('prints flat: no filters, blend modes or gradients, and captions of at least 18 units', () => {
    const html = markup(definition, subject, 'vi')
    expect(html).not.toMatch(/<filter|mix-blend-mode|Gradient/)
    expect(html).not.toMatch(/="[^"]*(NaN|undefined|Infinity)[^"]*"/)
    const sizes = [...html.matchAll(/data-scene-caption="true"[^>]*font-size="([\d.]+)"/g)].map(m => Number(m[1]))
    expect(sizes.filter(size => size < MIN_CAPTION_SIZE)).toEqual([])
  })

  it('builds its art only from Parts and Backdrops, with a Part for every pinned node', () => {
    const { container, unmount } = render(<PlatePrint definition={definition} subject={subject} lang="en" />)
    const art = container.querySelector('[data-scene-art]')!
    const problems: string[] = []
    const parts = new Set<string>()
    Array.from(art.children).forEach((child, index) => {
      const part = child.getAttribute('data-part')
      if (part) {
        if (!nodes.has(part)) problems.push(`Part ${part} is not a node of the diagram`)
        parts.add(part)
      } else if (child.getAttribute('data-backdrop') !== 'true') {
        problems.push(`top-level element ${index} (<${child.tagName}>) is neither a Part nor a Backdrop`)
      }
    })
    for (const pin of definition.pins) if (!parts.has(pin.nodeId)) problems.push(`no Part draws ${pin.nodeId}`)
    unmount()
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

  it('walks through 2 to 6 steps that use every arrow and only known nodes', () => {
    const problems: string[] = []
    const callIds = new Set<string>()
    for (const call of definition.calls) {
      if (callIds.has(call.id)) problems.push(`duplicate call id ${call.id}`)
      callIds.add(call.id)
    }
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
    // On small plates only the current badge shows, so it only has to clear the pins.
    const smallPins = pinBoxes(definition, nodes, SMALL)
    for (const badge of badgeBoxes(definition, SMALL)) {
      for (const pin of smallPins) if (overlaps(badge, pin)) problems.push(`${SMALL}px: badge ${badge.id} covers pin ${pin.id}`)
    }
    expect(problems).toEqual([])
  })

  it('takes every colour from pigments.ts', () => {
    expect(source.match(/#[0-9a-fA-F]{3,8}\b/g) ?? []).toEqual([])
  })
}

/** A plate drawn against an architecture diagram: pins name boxes, arrows follow its edges. */
export function flowPlateRules(definition: PlateDefinition, diagram: ArchitectureDiagram, source: string) {
  const subject = architectureSubject(diagram)
  const edge = (from: string, to: string) => diagram.edges.find(e => e.from === from && e.to === to)

  it('names boxes only: no methods on pins, every arrow along an edge, responses going back', () => {
    const problems: string[] = []
    for (const pin of definition.pins) if (pin.methods?.length) problems.push(`${pin.nodeId} lists methods; boxes have none`)
    for (const call of definition.calls) {
      if (!isFlowCall(call)) { problems.push(`${call.id} names a method; box plates draw requests`); continue }
      if (!subject.nodes.has(call.from) || !subject.nodes.has(call.to)) { problems.push(`${call.id}: unknown node`); continue }
      const forwards = edge(call.from, call.to)
      const ok = call.kind === 'return' ? !!edge(call.to, call.from) || forwards?.kind === 'response' : !!forwards
      if (!ok) problems.push(`${call.id}: no ${call.kind === 'return' ? 'edge to answer' : 'edge'} ${call.from} → ${call.to}`)
    }
    expect(problems).toEqual([])
  })

  // People and outside users may be written in the art ("Users"); the system's own boxes may not.
  const names = diagram.nodes.filter(node => node.kind !== 'client').map(node => node.label)
  commonRules(definition, subject, source, names)
}

/**
 * A plate drawn against a UML diagram: pins and arrows name classes and the methods they have
 * in the diagram and in the TypeScript sample; `prose` (per language) must name every pinned class.
 */
export function umlPlateRules(
  definition: PlateDefinition,
  diagram: Diagram,
  typescript: string,
  source: string,
  prose: Record<Lang, string>,
) {
  const subject = patternSubject(diagram)
  const methodsOf = (nodeId: string) =>
    (diagram.nodes.find(n => n.id === nodeId)?.methods ?? []).map(methodName).filter((m): m is string => m !== null)

  it('names only methods each class has in the diagram and in the TypeScript sample', () => {
    const problems: string[] = []
    const check = (nodeId: string, method: string, where: string) => {
      if (!methodsOf(nodeId).includes(method)) problems.push(`${where}: ${nodeId} has no method ${method} in the diagram`)
      if (!mentionsMethod(typescript, method)) problems.push(`${where}: ${method} is not in the TypeScript code`)
    }
    for (const pin of definition.pins) for (const method of pin.methods ?? []) check(pin.nodeId, method, `pin ${pin.nodeId}`)
    for (const call of definition.calls) {
      if (isFlowCall(call)) { problems.push(`${call.id} is a request between boxes; class plates draw method calls`); continue }
      if (!subject.nodes.has(call.nodeId)) { problems.push(`${call.id}: unknown node ${call.nodeId}`); continue }
      check(call.nodeId, call.method, `call ${call.id}`)
    }
    expect(problems).toEqual([])
  })

  it('names every pinned class in the article, in both languages', () => {
    const missing: string[] = []
    for (const pin of definition.pins) {
      const label = subject.nodes.get(pin.nodeId)?.label ?? pin.nodeId
      if (isClientLabel(label)) continue
      for (const lang of ['en', 'vi'] as const) if (!hasWord(prose[lang], label)) missing.push(`${lang}: ${label}`)
    }
    expect(missing).toEqual([])
  })

  it('never writes a method name in the art', () => {
    const art = (['en', 'vi'] as const).map(lang => visibleText(markup(definition, subject, lang))).join('\n')
    const leaks = diagram.nodes.flatMap(node => methodsOf(node.id)).filter(method => mentionsMethod(art, method))
    expect(leaks).toEqual([])
  })

  const names = diagram.nodes.filter(node => !isClientLabel(node.label)).map(node => node.label)
  commonRules(definition, subject, source, names)
}
