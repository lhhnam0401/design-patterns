import type { SystemDesignArticle } from '../types/systemDesign'

/**
 * One module per published topic, at `./system-design/<slug>.ts`. Each is its own chunk, so the
 * topic list (imported by the navbar) stays small and an article loads only when it is opened.
 */
const loaders = import.meta.glob<SystemDesignArticle>('./system-design/*.ts', { import: 'default' })

const PREFIX = './system-design/'
const pathFor = (slug: string) => `${PREFIX}${slug}.ts`

export const hasArticle = (slug: string) => pathFor(slug) in loaders

/** Slugs that have an article file, in file-name order. */
export const articleSlugs = (): string[] => Object.keys(loaders).map(path => path.slice(PREFIX.length, -'.ts'.length))

const cache = new Map<string, Promise<SystemDesignArticle>>()

/**
 * The article for a topic. The promise is cached so React's `use()` sees the same one on every
 * render; a failed load is dropped from the cache so the next attempt can try again.
 */
export function loadArticle(slug: string): Promise<SystemDesignArticle> {
  const cached = cache.get(slug)
  if (cached) return cached
  const loader = loaders[pathFor(slug)]
  if (!loader) return Promise.reject(new Error(`No article for "${slug}"`))
  const promise = loader().catch((error: unknown) => {
    cache.delete(slug)
    throw error
  })
  cache.set(slug, promise)
  return promise
}
