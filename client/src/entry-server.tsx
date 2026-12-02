/**
 * Server entry, built with `vite build --ssr` and used only at build time: `scripts/prerender.mjs`
 * turns every route into static HTML, and `scripts/og-images.mjs` prints the link-preview cards.
 */
import type { ReactNode } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { prerender } from 'react-dom/static'
import { I18nextProvider } from 'react-i18next'
import { StaticRouter } from 'react-router-dom'
import AppTree from './AppTree'
import { allPatterns, patternsByCategory } from './data'
import { systemDesignTopics } from './data/systemDesign'
import { loadArticle } from './data/systemDesignArticles'
import { createI18n } from './i18n'
import { patternSubject, architectureSubject } from './scenes/explorer/subject'
import { PAPER } from './scenes/print/pigments'
import { sceneFor } from './scenes/registry'
import { PlatePrint } from './scenes/ScenePlate'
import { loadTopicPlate } from './scenes/topicPlates'
import OgCard, { Seal } from './seo/OgCard'
import { basenameFor, LANGS, langFromPath, stripLang, type Lang } from './seo/lang'
import { englishAside, ogImagePath, pageMeta, renderHeadTags } from './seo/pageMeta'

export { allLocalizedPaths, allPaths, pageMeta, renderHeadTags, SITE_URL } from './seo/pageMeta'
export { langFromPath, localizedPath, stripLang, LANGS } from './seo/lang'

export interface RenderedPage {
  lang: Lang
  /** Router path without the language prefix. */
  path: string
  /** The app's markup, to go inside `#root`. */
  html: string
  /** `<title>` and every other head tag. */
  head: string
  noindex: boolean
  /** Errors thrown while rendering; the prerenderer refuses to publish a page that has any. */
  errors: unknown[]
}

/** Renders one full URL path to HTML, waiting for every lazy page, article and plate. */
export async function render(fullPath: string): Promise<RenderedPage> {
  const lang = langFromPath(fullPath)
  const path = stripLang(fullPath)
  const errors: unknown[] = []
  const { prelude } = await prerender(
    <I18nextProvider i18n={createI18n(lang)}>
      <StaticRouter location={fullPath} basename={basenameFor(lang)}>
        <AppTree />
      </StaticRouter>
    </I18nextProvider>,
    {
      // Keep every finished Suspense boundary inline. Otherwise React moves large ones (the article)
      // to the end of the document behind a loading placeholder and a script that swaps them in.
      progressiveChunkSize: Number.MAX_SAFE_INTEGER,
      // A component that throws inside a Suspense boundary would otherwise leave its fallback in the
      // HTML silently, to be rendered only in the browser.
      onError: error => { errors.push(error) },
    },
  )
  const html = await new Response(prelude).text()
  const meta = pageMeta(path, lang)
  return { lang, path, html, head: renderHeadTags(meta), noindex: meta.noindex, errors }
}

/** The site mark as a standalone SVG file, for `public/favicon.svg`. */
export const faviconSvg = () => renderToStaticMarkup(<Seal size={64} />)

/** The site mark on paper, sized for the 180×180 `apple-touch-icon.png`. */
export const touchIconHtml = () => renderToStaticMarkup(
  <div style={{ width: 180, height: 180, display: 'grid', placeItems: 'center', background: PAPER }}>
    <Seal size={148} />
  </div>,
)

export interface OgCardJob {
  /** Path of the image under `public/`, e.g. `/og/vi/topics/caching.jpg`. */
  file: string
  html: () => Promise<string>
}

function card(lang: Lang, node: ReactNode) {
  return renderToStaticMarkup(<I18nextProvider i18n={createI18n(lang)}>{node}</I18nextProvider>)
}

/** Every link-preview card: one per pattern and topic plate, and a site card, in each language. */
export function ogCards(): OgCardJob[] {
  return LANGS.flatMap(lang => {
    const t = createI18n(lang).t
    const site = t('site.title')
    const jobs: OgCardJob[] = []

    // The site card shows the plate the home page leads with (see pages/Home.tsx).
    const featured = patternsByCategory.creational[1] ?? allPatterns[0]
    jobs.push({
      file: ogImagePath('/', lang),
      html: async () => card(lang, (
        <OgCard eyebrow={`${t('tracks.design-patterns.name')} · ${t('tracks.system-design.name')}`} title={site} site={t('common.archive')}>
          <PlatePrint definition={sceneFor(featured.slug)!} subject={patternSubject(featured.diagram)} lang={lang} />
        </OgCard>
      )),
    })

    for (const pattern of allPatterns) {
      const definition = sceneFor(pattern.slug)
      if (!definition) continue
      jobs.push({
        file: ogImagePath(`/design-patterns/${pattern.category}/${pattern.slug}`, lang),
        html: async () => card(lang, (
          <OgCard
            eyebrow={t(`categories.${pattern.category}`)}
            title={pattern.name[lang]}
            aside={englishAside(pattern.name, lang)}
            site={site}
          >
            <PlatePrint definition={definition} subject={patternSubject(pattern.diagram)} lang={lang} />
          </OgCard>
        )),
      })
    }

    for (const topic of systemDesignTopics) {
      jobs.push({
        file: ogImagePath(`/system-design/${topic.group}/${topic.slug}`, lang),
        html: async () => {
          const [definition, article] = await Promise.all([loadTopicPlate(topic.slug), loadArticle(topic.slug)])
          return card(lang, (
            <OgCard
              eyebrow={t(`system_design.groups.${topic.group}.name`)}
              title={topic.name[lang]}
              aside={englishAside(topic.name, lang)}
              site={site}
            >
              <PlatePrint definition={definition} subject={architectureSubject(article.diagram)} lang={lang} />
            </OgCard>
          ))
        },
      })
    }
    return jobs
  })
}
