import type { SystemDesignArticle } from '../types/systemDesign'
import { lazyModules } from './lazyModules'

/**
 * One module per published topic, at `./system-design/<slug>.ts`. Each is its own chunk, so the
 * topic list (imported by the navbar) stays small and an article loads only when it is opened.
 */
export const systemDesignArticles = lazyModules(
  import.meta.glob<SystemDesignArticle>('./system-design/*.ts', { import: 'default' }),
  './system-design/',
  '.ts',
)

export const hasArticle = systemDesignArticles.has
export const articleSlugs = systemDesignArticles.slugs
export const loadArticle = systemDesignArticles.load
