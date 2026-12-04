import type { ArchitectureArticle } from '../types/architecture'
import { lazyModules } from './lazyModules'

/** One module per published topic, at `./software-architecture/<slug>.ts`, each its own chunk. */
export const architectureArticles = lazyModules(
  import.meta.glob<ArchitectureArticle>('./software-architecture/*.ts', { import: 'default' }),
  './software-architecture/',
  '.ts',
)
