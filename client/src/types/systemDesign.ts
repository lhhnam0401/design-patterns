import type { CodeExample, LocalizedProse, LocalizedText } from './pattern'

export type SystemDesignGroup =
  | 'foundations'
  | 'networking'
  | 'data'
  | 'messaging'
  | 'architecture'
  | 'case-studies'

/** `planned` topics have an outline and a chosen Vietnamese example; `published` ones have a full article. */
export type TopicStatus = 'planned' | 'published'

export interface SystemDesignTopic {
  slug: string
  group: SystemDesignGroup
  name: LocalizedText
  /** One sentence on what the topic covers. */
  summary: LocalizedText
  /** The Vietnamese example the article is built around. */
  metaphor: LocalizedText
  status: TopicStatus
}

// ── Articles ──────────────────────────────────────────────────

export const ARCH_NODE_KINDS = [
  'client', 'cdn', 'gateway', 'balancer', 'service', 'cache', 'database', 'queue', 'storage', 'external',
] as const
export type ArchNodeKind = (typeof ARCH_NODE_KINDS)[number]

export const ARCH_EDGE_KINDS = ['request', 'response', 'async', 'data', 'replicates'] as const
export type ArchEdgeKind = (typeof ARCH_EDGE_KINDS)[number]

/** A box in an architecture diagram. Labels are technical names, the same in both languages. */
export interface ArchNode {
  id: string
  label: string
  kind: ArchNodeKind
  /** Grid column (fractions allowed). */
  x: number
  /** Grid row (fractions allowed). */
  y: number
  /** Short facts shown under the name, e.g. "LRU, 64 GB". */
  detail?: string[]
}

export interface ArchEdge {
  from: string
  to: string
  kind: ArchEdgeKind
  label?: string
}

export interface ArchitectureDiagram {
  nodes: ArchNode[]
  edges: ArchEdge[]
}

/** A table whose first column is the row header. */
export interface ComparisonTable {
  caption: LocalizedText
  columns: LocalizedText[]
  rows: LocalizedText[][]
}

/** A key number, with how it was worked out. */
export interface Figure {
  label: LocalizedText
  value: LocalizedText
  derivation?: LocalizedText
}

interface ArticleBase {
  overview: LocalizedProse
  /** How the Vietnamese example maps onto the technical parts. */
  metaphor_explained: LocalizedProse
  /** Reading of the architecture diagram. */
  architecture: LocalizedProse
  pitfalls: LocalizedProse
  diagram: ArchitectureDiagram
  tradeoffs: ComparisonTable[]
  /** Slugs of other topics worth reading next. */
  related: string[]
  code_examples?: CodeExample[]
}

export interface ConceptArticle extends ArticleBase {
  kind: 'concept'
  how_it_works: LocalizedProse
  when_to_use: LocalizedProse
  figures?: Figure[]
}

export interface ApiEndpoint {
  signature: string
  purpose: LocalizedText
}

export interface DataEntity {
  name: string
  fields: string[]
  note?: LocalizedText
}

export interface DeepDive {
  title: LocalizedText
  body: LocalizedProse
}

export interface CaseStudyArticle extends ArticleBase {
  kind: 'case-study'
  requirements: { functional: LocalizedProse; non_functional: LocalizedProse }
  estimation: { figures: Figure[]; notes: LocalizedProse }
  api: ApiEndpoint[]
  data_model: DataEntity[]
  deep_dives: DeepDive[]
}

export type SystemDesignArticle = ConceptArticle | CaseStudyArticle
