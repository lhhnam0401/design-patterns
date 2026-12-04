import type { LocalizedText } from './pattern'

/** The four top-level collections of the archive, in learning-path order. */
export type Track = 'design-principles' | 'design-patterns' | 'software-architecture' | 'system-design'

/** The collections made of grouped topics with one article each: every collection but Design Patterns. */
export type CollectionId = Exclude<Track, 'design-patterns'>

/** `planned` topics have an outline and a chosen Vietnamese example; `published` ones have a full article. */
export type TopicStatus = 'planned' | 'published'

export interface Topic<G extends string = string> {
  collection: CollectionId
  slug: string
  group: G
  name: LocalizedText
  /** One sentence on what the topic covers. */
  summary: LocalizedText
  /** The Vietnamese example the article is built around. */
  metaphor: LocalizedText
  status: TopicStatus
}

/** A link from an article to a page in another collection: a pattern slug, or a topic slug in that collection. */
export interface CrossRef {
  track: Track
  slug: string
}
