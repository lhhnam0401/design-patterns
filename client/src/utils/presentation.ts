import { patternsByCategory } from '../data'
import { GROUP_ORDER, topicsByGroup } from '../data/systemDesign'
import type { Category, Pattern } from '../types/pattern'
import type { SystemDesignGroup, SystemDesignTopic } from '../types/systemDesign'

export const CATEGORY_ORDER: Category[] = ['creational', 'structural', 'behavioral']

export const CATEGORY_PREFIX: Record<Category, string> = {
  creational: 'C',
  structural: 'S',
  behavioral: 'B',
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

// ── System design ─────────────────────────────────────────────
export const GROUP_PREFIX: Record<SystemDesignGroup, string> = {
  foundations: 'F',
  networking: 'N',
  data: 'D',
  messaging: 'M',
  architecture: 'A',
  'case-studies': 'CS',
}

export function isSystemDesignGroup(value: string | undefined): value is SystemDesignGroup {
  return value !== undefined && GROUP_ORDER.includes(value as SystemDesignGroup)
}

export function groupFolio(group: SystemDesignGroup): string {
  return String(GROUP_ORDER.indexOf(group) + 1).padStart(2, '0')
}

export function topicFolio(topic: SystemDesignTopic): string {
  const index = topicsByGroup[topic.group].findIndex(item => item.slug === topic.slug)
  const ordinal = index >= 0 ? index + 1 : 0
  return `${GROUP_PREFIX[topic.group]}–${String(ordinal).padStart(2, '0')}`
}
