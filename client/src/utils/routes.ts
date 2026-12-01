import type { Category, Pattern } from '../types/pattern'
import type { SystemDesignGroup, SystemDesignTopic } from '../types/systemDesign'

/** The two top-level collections of the archive, in published order. */
export type Track = 'design-patterns' | 'system-design'

export const TRACK_ORDER: Track[] = ['design-patterns', 'system-design']

export function trackFolio(track: Track): string {
  return String(TRACK_ORDER.indexOf(track) + 1).padStart(2, '0')
}

export const trackPath = (track: Track) => `/${track}`

export const categoryPath = (category: Category) => `/design-patterns/${category}`

export const patternPath = (pattern: Pick<Pattern, 'category' | 'slug'>) =>
  `/design-patterns/${pattern.category}/${pattern.slug}`

export const groupPath = (group: SystemDesignGroup) => `/system-design/${group}`

export const topicPath = (topic: Pick<SystemDesignTopic, 'group' | 'slug'>) =>
  `/system-design/${topic.group}/${topic.slug}`
