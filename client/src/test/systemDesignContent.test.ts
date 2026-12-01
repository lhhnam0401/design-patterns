import { describe, expect, it } from 'vitest'
import { getTopic } from '../data/systemDesign'
import type { Prose } from '../types/pattern'
import type { SystemDesignArticle } from '../types/systemDesign'
import { flattenProse, invalidProseBlocks } from '../utils/prose'
import { OUTSIDE_REFERENCES, VIETNAMESE_LETTER, wordCount } from './contentRules'
import { articles, CODE_TOPICS } from './systemDesignArticles'

interface Localized { path: string; en: Prose; vi: Prose }

const isLocalized = (value: unknown): value is { en: Prose; vi: Prose } =>
  typeof value === 'object' && value !== null && !Array.isArray(value) &&
  Object.keys(value).sort().join(',') === 'en,vi'

/** Every bilingual text in an article (prose, table cells, figures, titles), with its path. Code and diagrams are skipped. */
function localizedTexts(article: SystemDesignArticle): Localized[] {
  const out: Localized[] = []
  const walk = (value: unknown, path: string) => {
    if (isLocalized(value)) {
      out.push({ path, en: value.en, vi: value.vi })
    } else if (Array.isArray(value)) {
      value.forEach((item, i) => walk(item, `${path}[${i}]`))
    } else if (typeof value === 'object' && value !== null) {
      for (const [key, item] of Object.entries(value)) {
        if (key === 'code_examples' || key === 'diagram') continue
        walk(item, path ? `${path}.${key}` : key)
      }
    }
  }
  walk(article, '')
  return out
}

const totalWords = (texts: Localized[], lang: 'en' | 'vi') =>
  texts.reduce((sum, text) => sum + wordCount(flattenProse(text[lang])), 0)

describe('system design article files', () => {
  it('exist only for known topics', () => {
    expect(articles.map(([slug]) => slug).filter(slug => !getTopic(slug))).toEqual([])
  })
})

describe.each(articles)('%s article', (slug, article) => {
  const topic = getTopic(slug)!
  const texts = localizedTexts(article)

  it('matches the kind of its topic', () => {
    expect(article.kind).toBe(topic.group === 'case-studies' ? 'case-study' : 'concept')
  })

  it('fills every text in both languages, with no empty blocks', () => {
    const problems = texts.flatMap(({ path, en, vi }) => [
      ...(flattenProse(en).trim() ? [] : [`${path} (en) is empty`]),
      ...(flattenProse(vi).trim() ? [] : [`${path} (vi) is empty`]),
      ...invalidProseBlocks(en).map(i => `${path} (en) block ${i}`),
      ...invalidProseBlocks(vi).map(i => `${path} (vi) block ${i}`),
    ])
    expect(problems).toEqual([])
  })

  it('translates every sentence into Vietnamese', () => {
    const untranslated = texts.flatMap(({ path, en, vi }) => {
      const [enText, viText] = [flattenProse(en), flattenProse(vi)]
      if (wordCount(enText) < 4) return []
      return [
        ...(enText === viText ? [`${path}: same text in both languages`] : []),
        ...(VIETNAMESE_LETTER.test(viText) ? [] : [`${path}: no Vietnamese letters`]),
      ]
    })
    expect(untranslated).toEqual([])
  })

  it('never refers to an outside page', () => {
    const hits = texts.flatMap(({ path, en, vi }) =>
      [flattenProse(en), flattenProse(vi)].flatMap(text => OUTSIDE_REFERENCES.filter(re => re.test(text)).map(re => `${path}: ${re}`)))
    expect(hits).toEqual([])
  })

  it('has the length of a pattern article, in both languages', () => {
    const en = totalWords(texts, 'en')
    const vi = totalWords(texts, 'vi')
    const [min, max] = article.kind === 'concept' ? [550, 950] : [1000, 1500]
    expect(en, 'English words').toBeGreaterThanOrEqual(min)
    expect(en, 'English words').toBeLessThanOrEqual(max)
    expect(vi / en, 'Vietnamese/English word ratio').toBeGreaterThanOrEqual(0.9)
    expect(vi / en, 'Vietnamese/English word ratio').toBeLessThanOrEqual(1.8)
  })

  it('has well-formed comparison tables', () => {
    expect(article.tradeoffs.length).toBeGreaterThan(0)
    for (const table of article.tradeoffs) {
      expect(table.columns.length).toBeGreaterThanOrEqual(2)
      expect(table.rows.length).toBeGreaterThanOrEqual(2)
      for (const row of table.rows) expect(row).toHaveLength(table.columns.length)
    }
  })

  it('links only to other topics that exist', () => {
    expect(article.related.length).toBeGreaterThanOrEqual(2)
    expect(article.related.length).toBeLessThanOrEqual(6)
    expect(new Set(article.related).size).toBe(article.related.length)
    expect(article.related).not.toContain(slug)
    expect(article.related.filter(other => !getTopic(other))).toEqual([])
  })

  it('carries Python and TypeScript samples exactly when the topic has an algorithm to show', () => {
    const languages = (article.code_examples ?? []).map(example => example.language).sort()
    expect(languages).toEqual(CODE_TOPICS.includes(slug) ? ['python', 'typescript'] : [])
  })

  it.runIf(article.kind === 'case-study')('covers requirements, estimation, API, data and deep dives', () => {
    if (article.kind !== 'case-study') return
    expect(article.estimation.figures.length).toBeGreaterThanOrEqual(3)
    expect(article.api.length).toBeGreaterThanOrEqual(2)
    expect(article.data_model.length).toBeGreaterThanOrEqual(1)
    expect(article.deep_dives.length).toBeGreaterThanOrEqual(2)
    expect(article.deep_dives.length).toBeLessThanOrEqual(4)
  })
})
