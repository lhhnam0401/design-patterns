import type { SystemDesignArticle } from '../types/systemDesign'

/** Every article file, loaded eagerly for tests: [slug, article]. */
const modules = import.meta.glob<SystemDesignArticle>('../data/system-design/*.ts', { import: 'default', eager: true })

export const articles: [string, SystemDesignArticle][] = Object.entries(modules)
  .map(([path, article]): [string, SystemDesignArticle] => [path.slice(path.lastIndexOf('/') + 1, -'.ts'.length), article])
  .sort(([a], [b]) => a.localeCompare(b))

/** Topics whose article carries runnable Python and TypeScript samples. */
export const CODE_TOPICS = [
  'estimation', 'load-balancer', 'rate-limiting', 'consistent-hashing', 'caching', 'unique-ids', 'idempotency',
  'distributed-transactions', 'consensus', 'resilience', 'url-shortener', 'key-value-store',
  'search-autocomplete', 'proximity-service', 'ticket-booking', 'payment-system',
  'bloom-filter', 'cardinality-sketches', 'merkle-tree', 'logical-clocks', 'crdt', 'gossip', 'transactions-isolation',
  'leaderboard',
]
