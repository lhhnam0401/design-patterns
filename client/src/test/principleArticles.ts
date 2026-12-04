import type { PrincipleArticle } from '../types/principles'

/** Every principle article file, loaded eagerly for tests: [slug, article]. */
const modules = import.meta.glob<PrincipleArticle>('../data/design-principles/*.ts', { import: 'default', eager: true })

export const principleArticles: [string, PrincipleArticle][] = Object.entries(modules)
  .map(([path, article]): [string, PrincipleArticle] => [path.slice(path.lastIndexOf('/') + 1, -'.ts'.length), article])
  .sort(([a], [b]) => a.localeCompare(b))
