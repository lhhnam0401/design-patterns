import { describe, expect, it } from 'vitest'
import { caseStudyTopics, conceptTopics, getTopic, GROUP_ORDER, systemDesignTopics, topicsByGroup } from '../data/systemDesign'
import { articleSlugs, hasArticle } from '../data/systemDesignArticles'
import en from '../locales/en/translation.json'
import vi from '../locales/vi/translation.json'
import { COLLECTIONS, isGroupOf } from '../data/collections'
import { groupFolio, topicFolio } from '../utils/presentation'
import { categoryPath, groupPath, patternPath, topicPath, trackFolio, trackPath } from '../utils/routes'

describe('system design catalogue', () => {
  it('has 63 topics: 45 building blocks in seven groups and 18 case studies', () => {
    expect(systemDesignTopics).toHaveLength(63)
    expect(conceptTopics).toHaveLength(45)
    expect(caseStudyTopics).toHaveLength(18)
    expect(GROUP_ORDER.map(group => topicsByGroup[group].length)).toEqual([6, 7, 9, 6, 6, 5, 6, 18])
  })

  it('lists topics group by group, in the published group order', () => {
    const groupsInOrder = systemDesignTopics.map(topic => topic.group).filter((group, index, all) => all.indexOf(group) === index)
    expect(groupsInOrder).toEqual(GROUP_ORDER)
  })

  it('uses unique slugs that are safe in a URL', () => {
    const slugs = systemDesignTopics.map(topic => topic.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
    for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/)
  })

  it('has every text field in both languages, with the summary and example actually translated', () => {
    for (const topic of systemDesignTopics) {
      for (const field of ['name', 'summary', 'metaphor'] as const) {
        expect(topic[field].en.trim(), `${topic.slug}.${field}.en`).not.toBe('')
        expect(topic[field].vi.trim(), `${topic.slug}.${field}.vi`).not.toBe('')
      }
      expect(topic.summary.vi, `${topic.slug} summary`).not.toBe(topic.summary.en)
      expect(topic.metaphor.vi, `${topic.slug} metaphor`).not.toBe(topic.metaphor.en)
    }
  })

  it('names and describes every group in both locales', () => {
    for (const group of GROUP_ORDER) {
      for (const locale of [en, vi]) {
        const entry = locale.system_design.groups[group]
        expect(entry.name.trim()).not.toBe('')
        expect(entry.desc.trim()).not.toBe('')
      }
    }
  })

  it('numbers groups and topics like the pattern collection does', () => {
    const collection = COLLECTIONS['system-design']
    expect(groupFolio(collection, 'foundations')).toBe('01')
    expect(groupFolio(collection, 'case-studies')).toBe('08')
    expect(topicFolio(systemDesignTopics[0])).toBe('F–01')
    expect(topicFolio(getTopic('caching')!)).toBe('D–06')
    expect(topicFolio(getTopic('bloom-filter')!)).toBe('DS–01')
    expect(topicFolio(getTopic('outbox-cdc')!)).toBe('MP–04')
    expect(topicFolio(systemDesignTopics.at(-1)!)).toBe('CS–18')
  })

  it('publishes a topic exactly when its article file exists', () => {
    for (const topic of systemDesignTopics) expect(topic.status, topic.slug).toBe(hasArticle(topic.slug) ? 'published' : 'planned')
    expect(articleSlugs().filter(slug => !getTopic(slug))).toEqual([])
  })

  it('validates route group parameters at runtime', () => {
    const collection = COLLECTIONS['system-design']
    expect(isGroupOf(collection, 'data')).toBe(true)
    expect(isGroupOf(collection, 'structures')).toBe(true)
    expect(isGroupOf(collection, 'creational')).toBe(false)
    expect(isGroupOf(collection, undefined)).toBe(false)
    expect(isGroupOf(COLLECTIONS['design-principles'], 'data')).toBe(false)
  })
})

describe('collection paths', () => {
  it('nests every page under its collection', () => {
    expect(trackPath('design-patterns')).toBe('/design-patterns')
    expect(trackFolio('design-principles')).toBe('01')
    expect(trackFolio('design-patterns')).toBe('02')
    expect(trackFolio('software-architecture')).toBe('03')
    expect(trackFolio('system-design')).toBe('04')
    expect(categoryPath('structural')).toBe('/design-patterns/structural')
    expect(patternPath({ category: 'creational', slug: 'singleton' })).toBe('/design-patterns/creational/singleton')
    expect(groupPath('system-design', 'messaging')).toBe('/system-design/messaging')
    expect(groupPath('design-principles', 'solid')).toBe('/design-principles/solid')
    expect(topicPath({ collection: 'software-architecture', group: 'ddd', slug: 'aggregate' })).toBe('/software-architecture/ddd/aggregate')
    expect(topicPath(getTopic('consensus')!)).toBe('/system-design/messaging/consensus')
  })
})
