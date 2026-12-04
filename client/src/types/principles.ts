import type { CrossRef, Topic } from './collection'
import type { CodeExample, Diagram, LocalizedProse } from './pattern'
import type { ComparisonTable } from './systemDesign'

export type PrincipleGroup = 'solid' | 'core' | 'object-design'

export interface PrincipleTopic extends Topic<PrincipleGroup> {
  collection: 'design-principles'
  /** Slugs of the design patterns that are built on this principle; their pages link back here. */
  patterns: string[]
}

/** A design principle: what it asks for, what breaking it looks like, and how applying it changes the code. */
export interface PrincipleArticle {
  kind: 'principle'
  overview: LocalizedProse
  /** How the Vietnamese example maps onto the principle. */
  metaphor_explained: LocalizedProse
  /** The code before: what goes wrong when the principle is ignored. */
  violation: LocalizedProse
  /** The code after: the change the principle asks for, and how the diagram reads. */
  applying: LocalizedProse
  /** UML of the design once the principle is applied. */
  diagram: Diagram
  /** Where the principle shows up inside the design patterns. */
  in_patterns: LocalizedProse
  /** Overusing it, and the cost of applying it. */
  pitfalls: LocalizedProse
  tradeoffs: ComparisonTable[]
  /** Slugs of other principles worth reading next. */
  related: string[]
  cross?: CrossRef[]
  /** One Python and one TypeScript file, each with a "Before" and an "After" part. */
  code_examples: CodeExample[]
}
