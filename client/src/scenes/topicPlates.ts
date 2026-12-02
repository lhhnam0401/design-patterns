import type { TopicPlateDefinition } from './types'

/**
 * One plate per system design topic, at `./system-design/<slug>.tsx`. Each is its own chunk,
 * loaded with the article, so the drawings never weigh on the rest of the site.
 */
const loaders = import.meta.glob<TopicPlateDefinition>('./system-design/*.tsx', { import: 'default' })

const PREFIX = './system-design/'
const pathFor = (slug: string) => `${PREFIX}${slug}.tsx`

export const hasTopicPlate = (slug: string) => pathFor(slug) in loaders

/** Slugs that have a plate, in file-name order. */
export const topicPlateSlugs = (): string[] => Object.keys(loaders).map(path => path.slice(PREFIX.length, -'.tsx'.length))

const cache = new Map<string, Promise<TopicPlateDefinition>>()

/**
 * The plate for a topic. The promise is cached so React's `use()` sees the same one on every
 * render; a failed load is dropped from the cache so the next attempt can try again.
 */
export function loadTopicPlate(slug: string): Promise<TopicPlateDefinition> {
  const cached = cache.get(slug)
  if (cached) return cached
  const loader = loaders[pathFor(slug)]
  if (!loader) return Promise.reject(new Error(`No plate for "${slug}"`))
  const promise = loader().catch((error: unknown) => {
    cache.delete(slug)
    throw error
  })
  cache.set(slug, promise)
  return promise
}

/** Starts loading a topic's plate early, alongside its article; failures surface where the plate is shown. */
export function preloadTopicPlate(slug: string): void {
  if (hasTopicPlate(slug)) loadTopicPlate(slug).catch(() => undefined)
}
