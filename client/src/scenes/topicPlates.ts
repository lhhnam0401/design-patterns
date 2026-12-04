import { lazyModules } from '../data/lazyModules'
import type { PlateDefinition, TopicPlateDefinition } from './types'

/**
 * One plate per topic, at `./<collection>/<slug>.tsx`. Each is its own chunk, loaded with the
 * article, so the drawings never weigh on the rest of the site. Plates are optional: a topic
 * without one shows its Vietnamese example in words only.
 */
export const systemDesignPlates = lazyModules(
  import.meta.glob<TopicPlateDefinition>('./system-design/*.tsx', { import: 'default' }),
  './system-design/',
  '.tsx',
)

/** Principles are drawn against their UML diagram, like the patterns. */
export const principlePlates = lazyModules(
  import.meta.glob<PlateDefinition>('./design-principles/*.tsx', { import: 'default' }),
  './design-principles/',
  '.tsx',
)

/** Architecture plates follow the article's structure diagram: boxes, or UML classes. */
export const architecturePlates = lazyModules(
  import.meta.glob<PlateDefinition>('./software-architecture/*.tsx', { import: 'default' }),
  './software-architecture/',
  '.tsx',
)

export const hasTopicPlate = systemDesignPlates.has
export const topicPlateSlugs = systemDesignPlates.slugs
export const loadTopicPlate = systemDesignPlates.load
export const preloadTopicPlate = systemDesignPlates.preload
