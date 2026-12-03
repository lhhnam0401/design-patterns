import { principlePlates, architecturePlates, systemDesignPlates } from '../scenes/topicPlates'
import type { PlateDefinition } from '../scenes/types'
import type { ArchitectureArticle } from '../types/architecture'
import type { CollectionId, Topic } from '../types/collection'
import type { PrincipleArticle } from '../types/principles'
import type { SystemDesignArticle } from '../types/systemDesign'
import { architectureArticles } from './architectureArticles'
import type { LazyModules } from './lazyModules'
import { getPrinciple, PRINCIPLE_GROUPS, principlesByGroup, principleTopics } from './principles'
import { principleArticles } from './principleArticles'
import { ARCHITECTURE_GROUPS, architectureByGroup, architectureTopics, getArchitectureTopic } from './softwareArchitecture'
import { caseStudyTopics, conceptTopics, getTopic, GROUP_ORDER, systemDesignTopics, topicsByGroup } from './systemDesign'
import { systemDesignArticles } from './systemDesignArticles'

export type TopicArticleData = SystemDesignArticle | PrincipleArticle | ArchitectureArticle

/** Locale namespaces that hold each collection's own text: intro, stats, back link and group names. */
export type CollectionNamespace = 'system_design' | 'principles' | 'architecture'

/** Everything the shared collection pages need to know about one collection of grouped topics. */
export interface TopicCollection {
  id: CollectionId
  ns: CollectionNamespace
  groups: readonly string[]
  /** Letters in front of each topic number, e.g. `D` in `D–06`. Unique within the collection. */
  prefix: Readonly<Record<string, string>>
  /** Every topic, group by group, in reading order. */
  topics: readonly Topic[]
  byGroup: Readonly<Record<string, readonly Topic[]>>
  get: (slug: string) => Topic | undefined
  articles: LazyModules<TopicArticleData>
  plates: LazyModules<PlateDefinition>
  /** Folder under `public/og/<lang>/` for the cards of topics that have a plate. */
  ogFolder: string
  /** The topic whose plate represents the collection on its preview card, once it is drawn. */
  featured: string
  /** The four figures on the collection page, as `[locale key under <ns>.stats, value]`. */
  stats: () => [string, number][]
  /** Values for the `<ns>.intro` text. */
  introValues: () => Record<string, number>
}

const published = (topics: readonly Topic[]) => topics.filter(topic => topic.status === 'published').length

const systemDesign: TopicCollection = {
  id: 'system-design',
  ns: 'system_design',
  groups: GROUP_ORDER,
  prefix: {
    foundations: 'F',
    networking: 'N',
    data: 'D',
    structures: 'DS',
    messaging: 'M',
    architecture: 'A',
    'microservice-patterns': 'MP',
    'case-studies': 'CS',
  },
  topics: systemDesignTopics,
  byGroup: topicsByGroup,
  get: getTopic,
  articles: systemDesignArticles,
  plates: systemDesignPlates,
  ogFolder: 'topics',
  featured: 'caching',
  stats: () => [
    ['topics', systemDesignTopics.length],
    ['concepts', conceptTopics.length],
    ['cases', caseStudyTopics.length],
    ['published', published(systemDesignTopics)],
  ],
  introValues: () => ({
    count: systemDesignTopics.length,
    groups: GROUP_ORDER.length - 1,
    concepts: conceptTopics.length,
    cases: caseStudyTopics.length,
  }),
}

const principles: TopicCollection = {
  id: 'design-principles',
  ns: 'principles',
  groups: PRINCIPLE_GROUPS,
  prefix: { solid: 'S', core: 'C', 'object-design': 'O' },
  topics: principleTopics,
  byGroup: principlesByGroup,
  get: getPrinciple,
  articles: principleArticles,
  plates: principlePlates,
  ogFolder: 'principles',
  featured: 'single-responsibility',
  stats: () => [
    ['topics', principleTopics.length],
    ['groups', PRINCIPLE_GROUPS.length],
    ['patterns', new Set(principleTopics.flatMap(topic => topic.patterns)).size],
    ['published', published(principleTopics)],
  ],
  introValues: () => ({ count: principleTopics.length, groups: PRINCIPLE_GROUPS.length }),
}

const architecture: TopicCollection = {
  id: 'software-architecture',
  ns: 'architecture',
  groups: ARCHITECTURE_GROUPS,
  prefix: { styles: 'A', ddd: 'D', 'data-access': 'P' },
  topics: architectureTopics,
  byGroup: architectureByGroup,
  get: getArchitectureTopic,
  articles: architectureArticles,
  plates: architecturePlates,
  ogFolder: 'architecture',
  featured: 'hexagonal',
  stats: () => [
    ['topics', architectureTopics.length],
    ['styles', architectureByGroup.styles.length],
    ['ddd', architectureByGroup.ddd.length],
    ['published', published(architectureTopics)],
  ],
  introValues: () => ({ count: architectureTopics.length, groups: ARCHITECTURE_GROUPS.length }),
}

export const COLLECTIONS: Readonly<Record<CollectionId, TopicCollection>> = {
  'design-principles': principles,
  'software-architecture': architecture,
  'system-design': systemDesign,
}

export const isCollectionId = (value: string | undefined): value is CollectionId =>
  value !== undefined && Object.hasOwn(COLLECTIONS, value)

export const collectionOf = (topic: Pick<Topic, 'collection'>): TopicCollection => COLLECTIONS[topic.collection]

export function isGroupOf(collection: TopicCollection, value: string | undefined): value is string {
  return value !== undefined && collection.groups.includes(value)
}
