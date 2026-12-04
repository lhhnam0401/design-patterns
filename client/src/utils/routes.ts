import type { CollectionId, Topic, Track } from '../types/collection'
import type { Category, Pattern } from '../types/pattern'

export type { Track } from '../types/collection'

/** The four top-level collections, in the order of the learning path. */
export const TRACK_ORDER: Track[] = ['design-principles', 'design-patterns', 'software-architecture', 'system-design']

export function trackFolio(track: Track): string {
  return String(TRACK_ORDER.indexOf(track) + 1).padStart(2, '0')
}

export const trackPath = (track: Track) => `/${track}`

export const categoryPath = (category: Category) => `/design-patterns/${category}`

export const patternPath = (pattern: Pick<Pattern, 'category' | 'slug'>) =>
  `/design-patterns/${pattern.category}/${pattern.slug}`

export const groupPath = (collection: CollectionId, group: string) => `/${collection}/${group}`

export const topicPath = (topic: Pick<Topic, 'collection' | 'group' | 'slug'>) =>
  `/${topic.collection}/${topic.group}/${topic.slug}`
