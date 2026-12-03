/** One module per slug in a folder, each its own chunk, found by `import.meta.glob`. */
export interface LazyModules<T> {
  has: (slug: string) => boolean
  /** Slugs that have a file, in file-name order. */
  slugs: () => string[]
  /**
   * The module for a slug. The promise is cached so React's `use()` sees the same one on every
   * render; a failed load is dropped from the cache so the next attempt can try again.
   */
  load: (slug: string) => Promise<T>
  /** Starts loading early; failures surface where the module is used. */
  preload: (slug: string) => void
}

/**
 * Wraps the loaders `import.meta.glob` returns for `<folder><slug><extension>` files.
 * The glob itself has to stay in the caller: Vite only expands literal patterns.
 */
export function lazyModules<T>(loaders: Record<string, () => Promise<T>>, folder: string, extension: string): LazyModules<T> {
  const pathFor = (slug: string) => `${folder}${slug}${extension}`
  const cache = new Map<string, Promise<T>>()

  const has = (slug: string) => pathFor(slug) in loaders

  const load = (slug: string): Promise<T> => {
    const cached = cache.get(slug)
    if (cached) return cached
    const loader = loaders[pathFor(slug)]
    if (!loader) return Promise.reject(new Error(`No module for "${slug}" in ${folder}`))
    const promise = loader().catch((error: unknown) => {
      cache.delete(slug)
      throw error
    })
    cache.set(slug, promise)
    return promise
  }

  return {
    has,
    slugs: () => Object.keys(loaders).map(path => path.slice(folder.length, -extension.length)).sort(),
    load,
    preload: slug => { if (has(slug)) load(slug).catch(() => undefined) },
  }
}
