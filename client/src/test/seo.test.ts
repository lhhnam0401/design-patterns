import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { allPatterns } from '../data'
import { systemDesignTopics } from '../data/systemDesign'
import { LANGS, langFromPath, localizedPath, stripLang } from '../seo/lang'
import {
  allLocalizedPaths, allPaths, clampText, DESCRIPTION_MAX, headTags, ogImagePath, pageMeta, renderHeadTags, SITE_URL, TITLE_MAX,
} from '../seo/pageMeta'
import { patternPath, topicPath } from '../utils/routes'
import { articles } from './systemDesignArticles'

const PUBLIC = fileURLToPath(new URL('../../public', import.meta.url))
const pages = LANGS.flatMap(lang => allPaths().map(path => ({ path, lang, meta: pageMeta(path, lang) })))

describe('language in the URL', () => {
  it('serves Vietnamese at the root and reads and strips the /en prefix', () => {
    expect(langFromPath('/')).toBe('vi')
    expect(langFromPath('/system-design')).toBe('vi')
    expect(langFromPath('/en')).toBe('en')
    expect(langFromPath('/en/system-design')).toBe('en')
    expect(langFromPath('/english')).toBe('vi')
    expect(stripLang('/en')).toBe('/')
    expect(stripLang('/en/design-patterns')).toBe('/design-patterns')
    expect(stripLang('/design-patterns')).toBe('/design-patterns')
  })

  it('round-trips every page between the two languages', () => {
    for (const path of allPaths()) {
      for (const lang of LANGS) {
        const full = localizedPath(path, lang)
        expect(langFromPath(full), full).toBe(lang)
        expect(stripLang(full), full).toBe(path)
      }
    }
  })
})

describe('indexable pages', () => {
  it('lists every collection, pattern and topic once', () => {
    const paths = allPaths()
    expect(new Set(paths).size).toBe(paths.length)
    for (const pattern of allPatterns) expect(paths).toContain(patternPath(pattern))
    for (const topic of systemDesignTopics) expect(paths).toContain(topicPath(topic))
    expect(paths).toHaveLength(1 + 2 + 3 + allPatterns.length + 6 + systemDesignTopics.length)
    expect(allLocalizedPaths()).toHaveLength(paths.length * 2)
  })

  it.each(pages.map(page => [`${page.lang} ${page.path}`, page] as const))('%s has complete metadata', (_, { path, lang, meta }) => {
    expect(meta.noindex).toBe(false)
    expect(meta.title.length).toBeLessThanOrEqual(TITLE_MAX)
    expect(meta.description.length).toBeGreaterThanOrEqual(50)
    expect(meta.description.length).toBeLessThanOrEqual(DESCRIPTION_MAX)
    expect(meta.description).not.toMatch(/[<>]/)
    expect(meta.canonical).toBe(`${SITE_URL}${localizedPath(path, lang) === '/' ? '/' : localizedPath(path, lang)}`)
    expect(meta.alternates.map(alt => alt.hreflang)).toEqual(['vi', 'en', 'x-default'])
    expect(meta.alternates.find(alt => alt.hreflang === lang)?.href).toBe(meta.canonical)
    expect(meta.alternates.find(alt => alt.hreflang === 'x-default')?.href).toBe(pageMeta(path, 'vi').canonical)
    expect(meta.ogImage).toBe(`${SITE_URL}${ogImagePath(path, lang)}`)
  })

  it('gives every page its own title and description', () => {
    const titles = pages.map(page => page.meta.title)
    const descriptions = pages.map(page => page.meta.description)
    expect(titles.filter((title, index) => titles.indexOf(title) !== index)).toEqual([])
    expect(descriptions.filter((text, index) => descriptions.indexOf(text) !== index)).toEqual([])
  })

  it('names the page and the English term in Vietnamese titles', () => {
    expect(pageMeta('/design-patterns/behavioral/observer', 'en').title).toBe('Observer Design Pattern | Software Design')
    expect(pageMeta('/design-patterns/behavioral/observer', 'vi').title).toMatch(/^Người quan sát \(Observer\) – Mẫu thiết kế/)
    // A Vietnamese name that already glosses itself is not glossed twice.
    expect(pageMeta('/system-design/data/caching', 'vi').title).toMatch(/^Bộ nhớ đệm \(cache\) – /)
  })

  it('describes breadcrumbs and articles as structured data', () => {
    for (const { path, meta } of pages) {
      const types = meta.jsonLd.map(data => (data as { '@type': string })['@type'])
      if (path === '/') expect(types).toEqual(['WebSite'])
      else expect(types[0]).toBe('BreadcrumbList')
      const isArticle = path.split('/').length === 4
      expect(types.includes('TechArticle'), path).toBe(isArticle)
      expect(meta.ogType).toBe(isArticle ? 'article' : 'website')

      const crumbs = meta.jsonLd.find(data => (data as { '@type': string })['@type'] === 'BreadcrumbList') as
        { itemListElement: { position: number; item: string }[] } | undefined
      if (crumbs) {
        expect(crumbs.itemListElement.map(item => item.position)).toEqual(crumbs.itemListElement.map((_, index) => index + 1))
        expect(crumbs.itemListElement.at(-1)?.item).toBe(meta.canonical)
      }
    }
  })

  it('has a link-preview image for every page', () => {
    const missing = pages.map(page => ogImagePath(page.path, page.lang)).filter(file => !existsSync(`${PUBLIC}${file}`))
    expect([...new Set(missing)], 'run npm run og').toEqual([])
  })
})

describe('head tags', () => {
  it('marks pages that do not exist as noindex, without a canonical', () => {
    for (const path of ['/nope', '/design-patterns/nope', '/design-patterns/structural/observer', '/system-design/data/caching/extra']) {
      const meta = pageMeta(path, 'en')
      expect(meta.noindex, path).toBe(true)
      const tags = headTags(meta)
      expect(tags).toContainEqual({ tag: 'meta', attrs: { name: 'robots', content: 'noindex' } })
      expect(tags.some(tag => tag.attrs.rel === 'canonical')).toBe(false)
    }
  })

  it('escapes attributes and keeps JSON-LD inside its script element', () => {
    const meta = { ...pageMeta('/', 'en'), title: 'A <b> & "quoted" title', jsonLd: [{ name: '</script><script>alert(1)</script>' }] }
    const html = renderHeadTags(meta)
    expect(html).toContain('<title>A &lt;b&gt; &amp; "quoted" title</title>')
    expect(html).toContain('content="A &lt;b&gt; &amp; &quot;quoted&quot; title"')
    expect(html.match(/<\/script>/g)).toHaveLength(1)
  })

  it('trims long descriptions at a word boundary', () => {
    const text = clampText('word '.repeat(80))
    expect(text.length).toBeLessThanOrEqual(DESCRIPTION_MAX)
    expect(text).toMatch(/word…$/)
    expect(clampText('Short <i>marked</i> text.')).toBe('Short marked text.')
  })
})

describe('page weight', () => {
  // CodeBlock registers only these Prism grammars; any other language would show unhighlighted.
  const REGISTERED = ['python', 'typescript']

  it('uses only the highlighter languages CodeBlock registers', () => {
    const languages = new Set([
      ...allPatterns.flatMap(pattern => pattern.code_examples.map(example => example.language)),
      ...articles.flatMap(([, article]) => (article.code_examples ?? []).map(example => example.language)),
    ])
    expect([...languages].filter(language => !REGISTERED.includes(language))).toEqual([])
  })
})
