import { describe, expect, it } from 'vitest'
import type { TopicCollection } from '../data/collections'
import type { CrossRef } from '../types/collection'
import type { CodeExample, Diagram, Prose } from '../types/pattern'
import type { ComparisonTable } from '../types/systemDesign'
import { resolveCrossRef } from '../utils/presentation'
import { flattenProse, invalidProseBlocks } from '../utils/prose'
import { codeFor, declaresType, isClientLabel, mentionsMethod, methodName, toSnake } from './codeNames'
import { OUTSIDE_REFERENCES, VIETNAMESE_LETTER, wordCount } from './contentRules'

export interface Localized { path: string; en: Prose; vi: Prose }

const isLocalized = (value: unknown): value is { en: Prose; vi: Prose } =>
  typeof value === 'object' && value !== null && !Array.isArray(value) &&
  Object.keys(value).sort().join(',') === 'en,vi'

/** Keys that hold code, drawings or links rather than text to read. */
const SKIPPED = new Set(['code_examples', 'diagram', 'related', 'cross'])

/** Every bilingual text in an article (prose, table cells, figures, titles), with its path. Code and diagrams are skipped. */
export function localizedTexts(article: object): Localized[] {
  const out: Localized[] = []
  const walk = (value: unknown, path: string) => {
    if (isLocalized(value)) {
      out.push({ path, en: value.en, vi: value.vi })
    } else if (Array.isArray(value)) {
      value.forEach((item, i) => walk(item, `${path}[${i}]`))
    } else if (typeof value === 'object' && value !== null) {
      for (const [key, item] of Object.entries(value)) {
        if (SKIPPED.has(key)) continue
        walk(item, path ? `${path}.${key}` : key)
      }
    }
  }
  walk(article, '')
  return out
}

export const totalWords = (texts: Localized[], lang: 'en' | 'vi') =>
  texts.reduce((sum, text) => sum + wordCount(flattenProse(text[lang])), 0)

/** What every topic article has, whatever its collection. */
export interface TopicArticleShape {
  kind: string
  tradeoffs: ComparisonTable[]
  related: string[]
  cross?: CrossRef[]
  code_examples?: CodeExample[]
}

export interface TopicContentOptions<A extends TopicArticleShape> {
  collection: TopicCollection
  articles: [string, A][]
  /** The kind each topic's article must have. */
  kindOf: (slug: string) => A['kind']
  /** Allowed English word count, inclusive. */
  words: (article: A) => readonly [number, number]
  /** Topics whose article carries Python and TypeScript samples. */
  codeTopics: readonly string[]
  /** The UML diagram the samples must agree with, if the article draws one. */
  uml?: (article: A) => Diagram | undefined
  /** Collection-specific checks, run inside each article's describe block. */
  extra?: (slug: string, article: A) => void
}

/** The rules every article in a topic collection follows: bilingual, self-contained, of a set length, well linked. */
export function describeTopicArticles<A extends TopicArticleShape>(options: TopicContentOptions<A>) {
  const { collection, articles, codeTopics } = options

  describe(`${collection.id} article files`, () => {
    it('exist only for known topics', () => {
      expect(articles.map(([slug]) => slug).filter(slug => !collection.get(slug))).toEqual([])
    })

    it('list code only for topics that exist', () => {
      expect(codeTopics.filter(slug => !collection.get(slug))).toEqual([])
    })

    it('publish a topic exactly when its article file exists', () => {
      const written = new Set(articles.map(([slug]) => slug))
      for (const topic of collection.topics) expect(topic.status, topic.slug).toBe(written.has(topic.slug) ? 'published' : 'planned')
    })
  })

  if (articles.length === 0) return

  describe.each(articles)(`${collection.id}: %s article`, (slug, article) => {
    const texts = localizedTexts(article)

    it('matches the kind of its topic', () => {
      expect(article.kind).toBe(options.kindOf(slug))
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
      const [min, max] = options.words(article)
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
      expect(article.related.filter(other => !collection.get(other))).toEqual([])
    })

    it('points across collections only at pages that exist, and never at its own collection', () => {
      const cross = article.cross ?? []
      expect(cross.filter(ref => !resolveCrossRef(ref)).map(ref => `${ref.track}/${ref.slug}`)).toEqual([])
      expect(cross.filter(ref => ref.track === collection.id).map(ref => ref.slug)).toEqual([])
      expect(new Set(cross.map(ref => `${ref.track}/${ref.slug}`)).size).toBe(cross.length)
      expect(cross.length).toBeLessThanOrEqual(4)
    })

    it('carries Python and TypeScript samples exactly when the topic is on the code list', () => {
      const languages = (article.code_examples ?? []).map(example => example.language).sort()
      expect(languages).toEqual(codeTopics.includes(slug) ? ['python', 'typescript'] : [])
    })

    const uml = options.uml?.(article)
    if (uml && article.code_examples?.length) {
      const source = { slug, code_examples: article.code_examples }
      const ts = codeFor(source, 'typescript')
      const py = codeFor(source, 'python')

      it('declares every class of its UML diagram in both samples', () => {
        const classes = uml.nodes.filter(node => !isClientLabel(node.label))
        const missingTs = classes.filter(node => !declaresType(ts, node.label, 'typescript')).map(node => node.label)
        const missingPy = classes.filter(node => !declaresType(py, node.label, 'python')).map(node => node.label)
        expect({ missingTs, missingPy }).toEqual({ missingTs: [], missingPy: [] })
      })

      it('uses every method of its UML diagram in both samples', () => {
        const missing: string[] = []
        for (const node of uml.nodes) {
          for (const entry of node.methods ?? []) {
            const name = methodName(entry)
            if (!name) continue
            if (!mentionsMethod(ts, name)) missing.push(`ts ${node.label}.${name}`)
            if (!mentionsMethod(py, toSnake(name))) missing.push(`py ${node.label}.${toSnake(name)}`)
          }
        }
        expect(missing).toEqual([])
      })
    }

    if (uml) {
      it('connects only nodes its UML diagram has', () => {
        const ids = new Set(uml.nodes.map(node => node.id))
        expect(uml.edges.filter(edge => !ids.has(edge.from) || !ids.has(edge.to))).toEqual([])
      })
    }

    options.extra?.(slug, article)
  })
}
