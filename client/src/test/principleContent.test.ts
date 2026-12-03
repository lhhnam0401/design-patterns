import { describe, expect, it } from 'vitest'
import { allPatterns } from '../data'
import { COLLECTIONS } from '../data/collections'
import { principlesBehind, principleTopics } from '../data/principles'
import en from '../locales/en/translation.json'
import vi from '../locales/vi/translation.json'
import { principleArticles } from './principleArticles'
import { describeTopicArticles } from './topicContentRules'

describe('design principles catalogue', () => {
  it('has 15 principles: five SOLID, six core ideas and four about object design', () => {
    const collection = COLLECTIONS['design-principles']
    expect(collection.topics).toHaveLength(15)
    expect(collection.groups.map(group => collection.byGroup[group].length)).toEqual([5, 6, 4])
  })

  it('names and describes every group in both locales', () => {
    for (const group of COLLECTIONS['design-principles'].groups) {
      for (const locale of [en, vi]) {
        const entry = (locale.principles.groups as Record<string, { name: string; desc: string }>)[group]
        expect(entry.name.trim(), group).not.toBe('')
        expect(entry.desc.trim(), group).not.toBe('')
      }
    }
  })

  it('links each principle only to patterns that exist, and each link shows on the pattern page', () => {
    const slugs = new Set(allPatterns.map(pattern => pattern.slug))
    for (const topic of principleTopics) {
      expect(topic.patterns.filter(slug => !slugs.has(slug)), topic.slug).toEqual([])
      for (const slug of topic.patterns) expect(principlesBehind(slug).map(p => p.slug)).toContain(topic.slug)
    }
  })
})

// Each principle shows the same design before and after the principle is applied.
const BEFORE = { python: /^# Before\b/m, typescript: /^\/\/ Before\b/m }
const AFTER = { python: /^# After\b/m, typescript: /^\/\/ After\b/m }

describeTopicArticles({
  collection: COLLECTIONS['design-principles'],
  articles: principleArticles,
  kindOf: () => 'principle',
  words: () => [550, 900],
  codeTopics: principleTopics.map(topic => topic.slug),
  uml: article => article.diagram,
  extra: (_slug, article) => {
    it('shows the code before and after the principle, in that order', () => {
      for (const example of article.code_examples) {
        const language = example.language as 'python' | 'typescript'
        const before = example.code.search(BEFORE[language])
        const after = example.code.search(AFTER[language])
        expect(before, `${language} Before marker`).toBeGreaterThanOrEqual(0)
        expect(after, `${language} After marker`).toBeGreaterThan(before)
      }
    })
  },
})
