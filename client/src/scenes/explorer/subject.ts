import type { Diagram } from '../../types/pattern'
import type { ArchitectureDiagram, ArchNodeKind } from '../../types/systemDesign'
import type { Tone } from '../print/pigments'
import { toneOf, type SubjectNode } from './nodes'

/** Which words the legend and step player use: classes and method calls, or boxes and requests. */
export type Vocabulary = 'pattern' | 'architecture'

/** What a plate annotates: the diagram's nodes as the pins show them, and the words for them. */
export interface PlateSubject {
  nodes: ReadonlyMap<string, SubjectNode>
  vocabulary: Vocabulary
}

export function patternSubject(diagram: Diagram): PlateSubject {
  return {
    nodes: new Map(diagram.nodes.map(node => [node.id, { label: node.label, tone: toneOf(node) }])),
    vocabulary: 'pattern',
  }
}

/**
 * Architecture boxes share the four annotation tones, grouped the way the architecture
 * diagram colours them: people and outside systems in ink, services in red, traffic and
 * messaging in green, data in ochre.
 */
export const ARCH_TONE: Record<ArchNodeKind, Tone> = {
  client: 'client',
  external: 'client',
  service: 'class',
  cdn: 'abstract',
  gateway: 'abstract',
  balancer: 'abstract',
  queue: 'abstract',
  cache: 'interface',
  database: 'interface',
  storage: 'interface',
  component: 'class',
  domain: 'class',
  adapter: 'abstract',
  port: 'interface',
}

export function architectureSubject(diagram: ArchitectureDiagram): PlateSubject {
  return {
    nodes: new Map(diagram.nodes.map(node => [node.id, { label: node.label, tone: ARCH_TONE[node.kind] }])),
    vocabulary: 'architecture',
  }
}

/** The i18n namespace for text that differs between the two vocabularies. */
export const vocabularyKeys = (vocabulary: Vocabulary) => (vocabulary === 'architecture' ? 'topic.scene' : 'pattern.scene')
