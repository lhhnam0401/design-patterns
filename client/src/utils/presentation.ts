import { getPattern, patternsByCategory } from '../data'
import { COLLECTIONS, type TopicCollection } from '../data/collections'
import type { CrossRef, Topic } from '../types/collection'
import type { Category, LocalizedText, Pattern } from '../types/pattern'
import { patternPath, topicPath } from './routes'

export const CATEGORY_ORDER: Category[] = ['creational', 'structural', 'behavioral', 'concurrency']

export const CATEGORY_PREFIX: Record<Category, string> = {
  creational: 'C',
  structural: 'S',
  behavioral: 'B',
  concurrency: 'CC',
}

export function isCategory(value: string | undefined): value is Category {
  return value !== undefined && CATEGORY_ORDER.includes(value as Category)
}

export function categoryFolio(category: Category): string {
  return String(CATEGORY_ORDER.indexOf(category) + 1).padStart(2, '0')
}

export function patternFolio(pattern: Pattern): string {
  const index = patternsByCategory[pattern.category].findIndex(item => item.slug === pattern.slug)
  const ordinal = index >= 0 ? index + 1 : 0
  return `${CATEGORY_PREFIX[pattern.category]}–${String(ordinal).padStart(2, '0')}`
}

// ── Collections of topics ─────────────────────────────────────
export function groupFolio(collection: TopicCollection, group: string): string {
  return String(collection.groups.indexOf(group) + 1).padStart(2, '0')
}

export function topicFolio(topic: Topic): string {
  const collection = COLLECTIONS[topic.collection]
  const index = (collection.byGroup[topic.group] ?? []).findIndex(item => item.slug === topic.slug)
  const ordinal = index >= 0 ? index + 1 : 0
  return `${collection.prefix[topic.group]}–${String(ordinal).padStart(2, '0')}`
}

export interface ResolvedRef {
  path: string
  name: LocalizedText
  /** The pattern or topic number, e.g. `C–03`. */
  folio: string
}

/** Where a link to another collection goes, or nothing when its target does not exist. */
export function resolveCrossRef(ref: CrossRef): ResolvedRef | undefined {
  if (ref.track === 'design-patterns') {
    const pattern = getPattern(ref.slug)
    return pattern && { path: patternPath(pattern), name: pattern.name, folio: patternFolio(pattern) }
  }
  const topic = COLLECTIONS[ref.track].get(ref.slug)
  return topic && { path: topicPath(topic), name: topic.name, folio: topicFolio(topic) }
}
