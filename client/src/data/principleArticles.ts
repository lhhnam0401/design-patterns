import type { PrincipleArticle } from '../types/principles'
import { lazyModules } from './lazyModules'

/** One module per published principle, at `./design-principles/<slug>.ts`, each its own chunk. */
export const principleArticles = lazyModules(
  import.meta.glob<PrincipleArticle>('./design-principles/*.ts', { import: 'default' }),
  './design-principles/',
  '.ts',
)
