import { allPatterns, getPattern } from '../data'
import { GROUP_ORDER, getTopic, systemDesignTopics } from '../data/systemDesign'
import en from '../locales/en/translation.json'
import vi from '../locales/vi/translation.json'
import type { Category, Pattern } from '../types/pattern'
import type { SystemDesignGroup, SystemDesignTopic } from '../types/systemDesign'
import { CATEGORY_ORDER, isCategory, isSystemDesignGroup } from '../utils/presentation'
import { summarizeProse } from '../utils/prose'
import { categoryPath, groupPath, patternPath, topicPath, trackPath, TRACK_ORDER, type Track } from '../utils/routes'
import { LANGS, localizedPath, type Lang } from './lang'

/** The public origin, without a trailing slash. Production builds refuse to run without it. */
export const SITE_URL = (import.meta.env.VITE_SITE_URL || 'http://localhost:5173').replace(/\/+$/, '')

export const OG_WIDTH = 1200
export const OG_HEIGHT = 630
export const TITLE_MAX = 65
export const DESCRIPTION_MAX = 160

const LOCALES = { en, vi } as const
const OG_LOCALE: Record<Lang, string> = { en: 'en_US', vi: 'vi_VN' }

export interface Crumb {
  name: string
  path: string
}

export interface PageMeta {
  /** Router path without the language prefix, e.g. `/system-design/data/caching`. */
  path: string
  lang: Lang
  title: string
  description: string
  /** Absolute URL of this page in this language. */
  canonical: string
  /** Absolute URLs of this page in each language, plus `x-default` (the unprefixed, Vietnamese page). */
  alternates: { hreflang: Lang | 'x-default'; href: string }[]
  ogType: 'website' | 'article'
  /** Absolute URL of the link-preview image. */
  ogImage: string
  ogImageAlt: string
  jsonLd: object[]
  noindex: boolean
}

type PageKind =
  | { kind: 'home' }
  | { kind: 'track'; track: Track }
  | { kind: 'category'; category: Category }
  | { kind: 'pattern'; pattern: Pattern }
  | { kind: 'group'; group: SystemDesignGroup }
  | { kind: 'topic'; topic: SystemDesignTopic }
  | { kind: 'not-found' }

/** What a router path shows, using the same rules as `AppRoutes` and the pages' own not-found checks. */
function classify(path: string): PageKind {
  const [track, section, slug, ...rest] = path.split('/').filter(Boolean)
  if (rest.length) return { kind: 'not-found' }
  if (!track) return { kind: 'home' }
  if (track === 'design-patterns') {
    if (!section) return { kind: 'track', track }
    if (!isCategory(section)) return { kind: 'not-found' }
    if (!slug) return { kind: 'category', category: section }
    const pattern = getPattern(slug)
    return pattern && pattern.category === section ? { kind: 'pattern', pattern } : { kind: 'not-found' }
  }
  if (track === 'system-design') {
    if (!section) return { kind: 'track', track }
    if (!isSystemDesignGroup(section)) return { kind: 'not-found' }
    if (!slug) return { kind: 'group', group: section }
    const topic = getTopic(slug)
    return topic && topic.group === section ? { kind: 'topic', topic } : { kind: 'not-found' }
  }
  return { kind: 'not-found' }
}

/** Every indexable router path, in reading order. */
export function allPaths(): string[] {
  return [
    '/',
    ...TRACK_ORDER.map(trackPath),
    ...CATEGORY_ORDER.map(categoryPath),
    ...allPatterns.map(patternPath),
    ...GROUP_ORDER.map(groupPath),
    ...systemDesignTopics.map(topicPath),
  ]
}

/** Every indexable full URL path, in both languages. */
export const allLocalizedPaths = (): string[] => LANGS.flatMap(lang => allPaths().map(path => localizedPath(path, lang)))

export const absoluteUrl = (fullPath: string) => `${SITE_URL}${fullPath === '/' ? '/' : fullPath}`

/** Same-page link-preview image, or the site card for listing pages. */
export function ogImagePath(path: string, lang: Lang): string {
  const page = classify(path)
  if (page.kind === 'pattern') return `/og/${lang}/patterns/${page.pattern.slug}.jpg`
  if (page.kind === 'topic') return `/og/${lang}/topics/${page.topic.slug}.jpg`
  return `/og/${lang}/site.jpg`
}

const stripTags = (text: string) => text.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()

/** Trims to the limit at a word boundary, with an ellipsis when anything was cut. */
export function clampText(text: string, max = DESCRIPTION_MAX): string {
  const clean = stripTags(text)
  if (clean.length <= max) return clean
  const cut = clean.slice(0, max - 1)
  const space = cut.lastIndexOf(' ')
  return `${(space > max * 0.6 ? cut.slice(0, space) : cut).replace(/[\s,;:.–—-]+$/, '')}…`
}

/**
 * The most complete title that still fits in a search result: each candidate with the site name,
 * then without it, in order; the shortest candidate if none fits.
 */
function fitTitle(candidates: string[], site: string): string {
  const options = candidates.flatMap(core => [`${core} | ${site}`, core])
  return options.find(option => option.length <= TITLE_MAX) ?? candidates[candidates.length - 1]
}

/** For a pattern or topic: name with its English gloss, then without it, then the bare name. */
function namedTitles(template: string, name: { en: string; vi: string }, lang: Lang): string[] {
  return [...new Set([fill(template, { name: searchName(name, lang) }), fill(template, { name: name[lang] }), name[lang]])]
}

/**
 * The English name to show beside a Vietnamese one, because readers search for it too. Nothing when
 * the names match or the Vietnamese name already carries its own gloss, e.g. "Bộ nhớ đệm (cache)".
 */
export function englishAside(name: { en: string; vi: string }, lang: Lang): string | undefined {
  return lang === 'vi' && name.vi !== name.en && !name.vi.includes('(') ? name.en : undefined
}

const searchName = (name: { en: string; vi: string }, lang: Lang) => {
  const aside = englishAside(name, lang)
  return aside ? `${name[lang]} (${aside})` : name[lang]
}

const fill = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{\{(\w+)\}\}/g, (_, key: string) => String(values[key] ?? ''))

/** Title, description, links and structured data for one page in one language. */
export function pageMeta(path: string, lang: Lang): PageMeta {
  const t = LOCALES[lang]
  const page = classify(path)
  const site = t.site.title
  const home: Crumb = { name: t.nav.home, path: '/' }
  let cores: string[]
  let description: string
  let heading = ''
  let crumbs: Crumb[] = []

  switch (page.kind) {
    case 'home':
      cores = [t.seo.home_title]
      description = fill(t.seo.home_description, { patterns: allPatterns.length, topics: systemDesignTopics.length })
      break
    case 'track':
      cores = [t.seo.track_title[page.track]]
      description = t.tracks[page.track].desc
      crumbs = [home, { name: t.tracks[page.track].name, path: trackPath(page.track) }]
      break
    case 'category':
      cores = [fill(t.seo.category_title, { name: t.categories[page.category] })]
      description = t.categories[`${page.category}_desc`]
      crumbs = [
        home,
        { name: t.tracks['design-patterns'].name, path: trackPath('design-patterns') },
        { name: t.categories[page.category], path: categoryPath(page.category) },
      ]
      break
    case 'pattern':
      heading = page.pattern.name[lang]
      cores = namedTitles(t.seo.pattern_title, page.pattern.name, lang)
      description = summarizeProse(page.pattern.intent[lang])
      crumbs = [
        home,
        { name: t.tracks['design-patterns'].name, path: trackPath('design-patterns') },
        { name: t.categories[page.pattern.category], path: categoryPath(page.pattern.category) },
        { name: heading, path: patternPath(page.pattern) },
      ]
      break
    case 'group':
      cores = [fill(t.seo.group_title, { name: t.system_design.groups[page.group].name })]
      description = t.system_design.groups[page.group].desc
      crumbs = [
        home,
        { name: t.tracks['system-design'].name, path: trackPath('system-design') },
        { name: t.system_design.groups[page.group].name, path: groupPath(page.group) },
      ]
      break
    case 'topic':
      heading = page.topic.name[lang]
      cores = namedTitles(t.seo.topic_title, page.topic.name, lang)
      description = page.topic.summary[lang]
      crumbs = [
        home,
        { name: t.tracks['system-design'].name, path: trackPath('system-design') },
        { name: t.system_design.groups[page.topic.group].name, path: groupPath(page.topic.group) },
        { name: heading, path: topicPath(page.topic) },
      ]
      break
    case 'not-found':
      cores = [t.not_found.title]
      description = t.not_found.body
      break
  }

  const noindex = page.kind === 'not-found'
  const title = page.kind === 'home' ? cores[0] : fitTitle(cores, site)
  const canonical = absoluteUrl(localizedPath(path, lang))
  const ogImage = absoluteUrl(ogImagePath(path, lang))
  const alternates = noindex ? [] : [
    ...LANGS.map(hreflang => ({ hreflang, href: absoluteUrl(localizedPath(path, hreflang)) })),
    { hreflang: 'x-default' as const, href: absoluteUrl(path) },
  ]
  const isArticle = page.kind === 'pattern' || page.kind === 'topic'
  const meta = { path, lang, title, description: clampText(description), canonical, alternates, ogImage, noindex }

  const jsonLd: object[] = []
  if (page.kind === 'home') {
    jsonLd.push({
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: site,
      url: canonical,
      inLanguage: lang,
      description: meta.description,
    })
  }
  if (crumbs.length) {
    jsonLd.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.name,
        item: absoluteUrl(localizedPath(crumb.path, lang)),
      })),
    })
  }
  if (isArticle) {
    jsonLd.push({
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: heading,
      description: meta.description,
      inLanguage: lang,
      url: canonical,
      image: ogImage,
      isPartOf: { '@type': 'WebSite', name: site, url: absoluteUrl(localizedPath('/', lang)) },
    })
  }

  return {
    ...meta,
    ogType: isArticle ? 'article' : 'website',
    ogImageAlt: fill(t.seo.image_alt, { title: heading || cores[0] }),
    jsonLd,
  }
}

export interface HeadTag {
  tag: 'meta' | 'link' | 'script'
  attrs: Record<string, string>
  text?: string
}

/** Every head tag for a page except `<title>`, which documents hold on their own. */
export function headTags(meta: PageMeta): HeadTag[] {
  const property = (name: string, content: string): HeadTag => ({ tag: 'meta', attrs: { property: name, content } })
  const named = (name: string, content: string): HeadTag => ({ tag: 'meta', attrs: { name, content } })
  const t = LOCALES[meta.lang]
  const other = LANGS.find(lang => lang !== meta.lang)!

  const tags: HeadTag[] = [named('description', meta.description)]
  if (meta.noindex) {
    tags.push(named('robots', 'noindex'))
    return tags
  }
  tags.push(
    { tag: 'link', attrs: { rel: 'canonical', href: meta.canonical } },
    ...meta.alternates.map(alt => ({ tag: 'link' as const, attrs: { rel: 'alternate', hreflang: alt.hreflang, href: alt.href } })),
    property('og:type', meta.ogType),
    property('og:site_name', t.site.title),
    property('og:title', meta.title),
    property('og:description', meta.description),
    property('og:url', meta.canonical),
    property('og:locale', OG_LOCALE[meta.lang]),
    property('og:locale:alternate', OG_LOCALE[other]),
    property('og:image', meta.ogImage),
    property('og:image:width', String(OG_WIDTH)),
    property('og:image:height', String(OG_HEIGHT)),
    property('og:image:alt', meta.ogImageAlt),
    named('twitter:card', 'summary_large_image'),
    named('twitter:title', meta.title),
    named('twitter:description', meta.description),
    named('twitter:image', meta.ogImage),
    named('twitter:image:alt', meta.ogImageAlt),
    ...meta.jsonLd.map(data => ({ tag: 'script' as const, attrs: { type: 'application/ld+json' }, text: JSON.stringify(data) })),
  )
  return tags
}

const escapeAttr = (value: string) => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
export const escapeHtml = (value: string) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
/** JSON inside a script element must not be able to close it. */
const escapeScript = (value: string) => value.replace(/</g, '\\u003c')

/** The head tags as HTML, each marked `data-seo` so the browser app can replace them on navigation. */
export function renderHeadTags(meta: PageMeta): string {
  const tags = headTags(meta).map(({ tag, attrs, text }) => {
    const attributes = Object.entries(attrs).map(([key, value]) => ` ${key}="${escapeAttr(value)}"`).join('')
    if (tag === 'script') return `<script data-seo${attributes}>${escapeScript(text ?? '')}</script>`
    return `<${tag} data-seo${attributes} />`
  })
  return [`<title>${escapeHtml(meta.title)}</title>`, ...tags].join('\n    ')
}
