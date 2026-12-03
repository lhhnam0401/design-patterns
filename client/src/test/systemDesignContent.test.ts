import { expect, it } from 'vitest'
import { COLLECTIONS } from '../data/collections'
import { getTopic } from '../data/systemDesign'
import { articles, CODE_TOPICS } from './systemDesignArticles'
import { describeTopicArticles } from './topicContentRules'

describeTopicArticles({
  collection: COLLECTIONS['system-design'],
  articles,
  kindOf: slug => (getTopic(slug)?.group === 'case-studies' ? 'case-study' : 'concept'),
  words: article => (article.kind === 'concept' ? [550, 950] : [1000, 1500]),
  codeTopics: CODE_TOPICS,
  extra: (_slug, article) => {
    it.runIf(article.kind === 'case-study')('covers requirements, estimation, API, data and deep dives', () => {
      if (article.kind !== 'case-study') return
      expect(article.estimation.figures.length).toBeGreaterThanOrEqual(3)
      expect(article.api.length).toBeGreaterThanOrEqual(2)
      expect(article.data_model.length).toBeGreaterThanOrEqual(1)
      expect(article.deep_dives.length).toBeGreaterThanOrEqual(2)
      expect(article.deep_dives.length).toBeLessThanOrEqual(4)
    })
  },
})
