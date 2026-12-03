import type { ArchEdge, ArchEdgeKind, ArchitectureDiagram, ArchNode, ArchNodeKind } from '../../types/systemDesign'
import { layoutGraph, sansWidth, type DiagramLayout, type NodeOffsets } from './layout'

export const ARCH_FONT = { caption: 9.5, label: 13, detail: 11 } as const

/** Bold labels run wider than the regular sans estimate. */
const BOLD_FACTOR = 1.1
/** Captions are uppercase with 0.08em tracking, so each character is wider. */
const CAPTION_CHAR_EM = 0.76

export const ARCH_PAD_X = 12
const MIN_BOX_W = 132
export const ARCH_HEADER_H = 42
export const DETAIL_LINE_H = 16
export const DETAIL_PAD_TOP = 7
const DETAIL_PAD_BOTTOM = 7
const EMPTY_BODY_H = 8
/** Height of the elliptical rim at the top and bottom of a cylinder. */
export const CYLINDER_CAP = 9
export const QUEUE_SLOTS_H = 14

/** The kind label printed above each name. Kept in English in both languages, like UML stereotypes. */
export const ARCH_CAPTION: Record<ArchNodeKind, string> = {
  client: 'CLIENT',
  cdn: 'CDN',
  gateway: 'GATEWAY',
  balancer: 'LOAD BALANCER',
  service: 'SERVICE',
  cache: 'CACHE',
  database: 'DATABASE',
  queue: 'QUEUE',
  storage: 'OBJECT STORAGE',
  external: 'EXTERNAL',
  component: 'COMPONENT',
  domain: 'DOMAIN',
  port: 'PORT',
  adapter: 'ADAPTER',
}

export const isCylinder = (kind: ArchNodeKind) => kind === 'database' || kind === 'storage'

export interface ArchMetrics {
  width: number
  height: number
  /** Where the caption and name start (below the rim on a cylinder). */
  top: number
  /** Height of the detail lines block. */
  detailH: number
  /** Height of the slot marks drawn at the bottom of a queue. */
  slotsH: number
}

export type ArchitectureLayout = DiagramLayout<ArchNode, ArchEdge, ArchMetrics>

/** Estimated width of each text line in a box: name, caption, then detail lines. */
export function archTextWidths(node: ArchNode): number[] {
  return [
    sansWidth(node.label, ARCH_FONT.label) * BOLD_FACTOR,
    ARCH_CAPTION[node.kind].length * ARCH_FONT.caption * CAPTION_CHAR_EM,
    ...(node.detail ?? []).map(line => sansWidth(line, ARCH_FONT.detail)),
  ]
}

export function measureArchNode(node: ArchNode): ArchMetrics {
  const width = Math.ceil(Math.max(MIN_BOX_W, ...archTextWidths(node).map(w => w + ARCH_PAD_X * 2)))
  const cap = isCylinder(node.kind) ? CYLINDER_CAP : 0
  // On a cylinder the text starts below the whole top rim (two caps deep), not inside it.
  const top = cap > 0 ? cap * 2 - 2 : 0
  const lines = node.detail?.length ?? 0
  const detailH = lines > 0 ? DETAIL_PAD_TOP + lines * DETAIL_LINE_H + DETAIL_PAD_BOTTOM : EMPTY_BODY_H
  const slotsH = node.kind === 'queue' ? QUEUE_SLOTS_H : 0
  return { width, height: top + ARCH_HEADER_H + detailH + slotsH + cap, top, detailH, slotsH }
}

export function layoutArchitecture(diagram: ArchitectureDiagram, offsets: NodeOffsets = {}): ArchitectureLayout {
  return layoutGraph(diagram, measureArchNode, offsets, { reserveEdgeLabels: true })
}

export type MarkerName = 'filled' | 'open'

/** Line style per edge kind; `start` draws a second head for two-way traffic. */
export const ARCH_ARROW: Record<ArchEdgeKind, { dash?: string; end: MarkerName; start?: MarkerName }> = {
  request: { end: 'filled' },
  response: { dash: '5,4', end: 'open' },
  async: { dash: '10,5', end: 'filled' },
  data: { end: 'open', start: 'open' },
  replicates: { dash: '2,4', end: 'open' },
}
