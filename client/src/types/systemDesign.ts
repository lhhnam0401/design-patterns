import type { CrossRef, Topic } from './collection'
import type { CodeExample, LocalizedProse, LocalizedText } from './pattern'

export type { TopicStatus } from './collection'

export type SystemDesignGroup =
  | 'foundations'
  | 'networking'
  | 'data'
  | 'structures'
  | 'messaging'
  | 'architecture'
  | 'microservice-patterns'
  | 'case-studies'

export interface SystemDesignTopic extends Topic<SystemDesignGroup> {
  collection: 'system-design'
}

// ── Articles ──────────────────────────────────────────────────

export const ARCH_NODE_KINDS = [
  'client', 'cdn', 'gateway', 'balancer', 'service', 'cache', 'database', 'queue', 'storage', 'external',
  // Inside one application, for Software Architecture: UI or application parts, the domain model, and its ports and adapters.
  'component', 'domain', 'port', 'adapter',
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
  /** Pages in other collections worth reading next. */
  cross?: CrossRef[]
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
