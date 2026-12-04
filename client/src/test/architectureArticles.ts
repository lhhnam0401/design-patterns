import type { ArchitectureArticle } from '../types/architecture'

/** Every software architecture article file, loaded eagerly for tests: [slug, article]. */
const modules = import.meta.glob<ArchitectureArticle>('../data/software-architecture/*.ts', { import: 'default', eager: true })

export const architectureArticles: [string, ArchitectureArticle][] = Object.entries(modules)
  .map(([path, article]): [string, ArchitectureArticle] => [path.slice(path.lastIndexOf('/') + 1, -'.ts'.length), article])
  .sort(([a], [b]) => a.localeCompare(b))

/** Topics whose article carries runnable Python and TypeScript samples. */
export const ARCHITECTURE_CODE_TOPICS = [
  'hexagonal', 'pipes-and-filters', 'cqrs', 'event-sourcing', 'entity-value-object', 'aggregate', 'domain-events',
  'repository', 'unit-of-work', 'data-mapper-active-record', 'service-layer-dto', 'specification',
]
