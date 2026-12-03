import { describe, expect, it } from 'vitest'
import { COLLECTIONS } from '../data/collections'
import en from '../locales/en/translation.json'
import vi from '../locales/vi/translation.json'
import { ARCHITECTURE_CODE_TOPICS, architectureArticles } from './architectureArticles'
import { describeTopicArticles } from './topicContentRules'

describe('software architecture catalogue', () => {
  it('has 21 topics: ten styles, six from domain-driven design and five data-access patterns', () => {
    const collection = COLLECTIONS['software-architecture']
    expect(collection.topics).toHaveLength(21)
    expect(collection.groups.map(group => collection.byGroup[group].length)).toEqual([10, 6, 5])
  })

  it('names and describes every group in both locales', () => {
    for (const group of COLLECTIONS['software-architecture'].groups) {
      for (const locale of [en, vi]) {
        const entry = (locale.architecture.groups as Record<string, { name: string; desc: string }>)[group]
        expect(entry.name.trim(), group).not.toBe('')
        expect(entry.desc.trim(), group).not.toBe('')
      }
    }
  })
})

// Styles and strategic DDD are drawn as boxes; tactical DDD and data access as classes.
const UML_TOPICS = ['entity-value-object', 'aggregate', 'domain-events', 'repository', 'unit-of-work', 'data-mapper-active-record', 'service-layer-dto', 'specification']

describeTopicArticles({
  collection: COLLECTIONS['software-architecture'],
  articles: architectureArticles,
  kindOf: () => 'architecture',
  words: () => [550, 950],
  codeTopics: ARCHITECTURE_CODE_TOPICS,
  uml: article => (article.structure.kind === 'uml' ? article.structure.diagram : undefined),
  extra: slug => {
    it('draws its structure the way its kind of topic is drawn', () => {
      const article = architectureArticles.find(([other]) => other === slug)![1]
      expect(article.structure.kind).toBe(UML_TOPICS.includes(slug) ? 'uml' : 'boxes')
    })
  },
})
