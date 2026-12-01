import { describe, expect, it } from 'vitest'
import { caseStudyTopics, conceptTopics, getTopic, GROUP_ORDER, systemDesignTopics, topicsByGroup } from '../data/systemDesign'
import { articleSlugs, hasArticle } from '../data/systemDesignArticles'
import en from '../locales/en/translation.json'
import vi from '../locales/vi/translation.json'
import { groupFolio, isSystemDesignGroup, topicFolio } from '../utils/presentation'
import { categoryPath, groupPath, patternPath, topicPath, trackFolio, trackPath } from '../utils/routes'

describe('system design catalogue', () => {
  it('has 42 topics: 30 building blocks in five groups and 12 case studies', () => {
    expect(systemDesignTopics).toHaveLength(42)
    expect(conceptTopics).toHaveLength(30)
    expect(caseStudyTopics).toHaveLength(12)
    expect(GROUP_ORDER.map(group => topicsByGroup[group].length)).toEqual([6, 7, 7, 6, 4, 12])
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
    expect(groupFolio('foundations')).toBe('01')
    expect(groupFolio('case-studies')).toBe('06')
    expect(topicFolio(systemDesignTopics[0])).toBe('F–01')
    expect(topicFolio(getTopic('caching')!)).toBe('D–06')
    expect(topicFolio(systemDesignTopics.at(-1)!)).toBe('CS–12')
  })

  it('publishes a topic exactly when its article file exists', () => {
    for (const topic of systemDesignTopics) expect(topic.status, topic.slug).toBe(hasArticle(topic.slug) ? 'published' : 'planned')
    expect(articleSlugs().filter(slug => !getTopic(slug))).toEqual([])
  })

  it('validates route group parameters at runtime', () => {
    expect(isSystemDesignGroup('data')).toBe(true)
    expect(isSystemDesignGroup('creational')).toBe(false)
    expect(isSystemDesignGroup(undefined)).toBe(false)
  })
})

describe('collection paths', () => {
  it('nests every page under its collection', () => {
    expect(trackPath('design-patterns')).toBe('/design-patterns')
    expect(trackFolio('system-design')).toBe('02')
    expect(categoryPath('structural')).toBe('/design-patterns/structural')
    expect(patternPath({ category: 'creational', slug: 'singleton' })).toBe('/design-patterns/creational/singleton')
    expect(groupPath('messaging')).toBe('/system-design/messaging')
    expect(topicPath(getTopic('consensus')!)).toBe('/system-design/messaging/consensus')
  })
})
