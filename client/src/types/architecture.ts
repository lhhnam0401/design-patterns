import type { CrossRef, Topic } from './collection'
import type { CodeExample, Diagram, LocalizedProse } from './pattern'
import type { ArchitectureDiagram, ComparisonTable } from './systemDesign'

export type ArchitectureGroup = 'styles' | 'ddd' | 'data-access'

export interface ArchitectureTopic extends Topic<ArchitectureGroup> {
  collection: 'software-architecture'
}

/**
 * Styles and strategic DDD are drawn as boxes (parts of one application and how they call each
 * other); tactical DDD and data-access patterns are drawn as UML classes.
 */
export type ArchitectureStructure =
  | { kind: 'boxes'; diagram: ArchitectureDiagram }
  | { kind: 'uml'; diagram: Diagram }

export interface ArchitectureArticle {
  kind: 'architecture'
  overview: LocalizedProse
  /** How the Vietnamese example maps onto the technical parts. */
  metaphor_explained: LocalizedProse
  how_it_works: LocalizedProse
  structure: ArchitectureStructure
  /** Reading of the structure diagram. */
  structure_notes: LocalizedProse
  when_to_use: LocalizedProse
  pitfalls: LocalizedProse
  tradeoffs: ComparisonTable[]
  /** Slugs of other topics in this collection worth reading next. */
  related: string[]
  cross?: CrossRef[]
  code_examples?: CodeExample[]
}
