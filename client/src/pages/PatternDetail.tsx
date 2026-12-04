import { Fragment } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArticleSection, ContentsAside, FeatureSection } from '../components/ArticleSection'
import Breadcrumbs from '../components/Breadcrumbs'
import CodeBlock from '../components/CodeBlock'
import PatternCollection from '../components/PatternCollection'
import PatternDiagram from '../components/PatternDiagram'
import PatternProse from '../components/PatternProse'
import { getPattern, patternsByCategory } from '../data'
import { principlesBehind } from '../data/principles'
import SceneExplorer from '../scenes/explorer/SceneExplorer'
import { sceneFor } from '../scenes/registry'
import { patternFolio } from '../utils/presentation'
import { categoryPath, patternPath, topicPath, trackPath } from '../utils/routes'
import NotFound from './NotFound'

const complexityKeys = ['', 'simple', 'medium', 'complex'] as const

export default function PatternDetail() {
  const { category, slug } = useParams<{ category: string; slug: string }>()
  const { t, i18n } = useTranslation()
  const lang = i18n.language === 'vi' ? 'vi' : 'en'
  const pattern = getPattern(slug ?? '')

  if (!pattern) return <NotFound />
  if (category !== undefined && category !== pattern.category) return <Navigate to={patternPath(pattern)} replace />

  const scene = sceneFor(pattern.slug)

  const siblings = patternsByCategory[pattern.category]
    .filter(item => item.slug !== pattern.slug)
    .slice(0, 3)
  const complexityText = t(`pattern.complexity_level.${complexityKeys[pattern.complexity]}`)
  const principles = principlesBehind(pattern.slug)

  const contents: [string, string][] = [
    ['intent', t('pattern.intent')],
    ['problem', t('pattern.problem')],
    ['solution', t('pattern.solution')],
    ['applicability', t('pattern.applicability')],
    ['example', t('pattern.example')],
    ['structure', t('pattern.structure')],
    ['code', t('pattern.code_example')],
  ]

  return (
    <article>
      <header className="border-b border-line bg-surface">
        <div className="mx-auto max-w-[100rem] px-5 py-10 sm:px-8 lg:px-12 lg:py-16">
          <Breadcrumbs items={[
            { label: t('tracks.design-patterns.name'), to: trackPath('design-patterns') },
            { label: t(`categories.${pattern.category}`), to: categoryPath(pattern.category) },
            { label: pattern.name[lang] },
          ]} />

          <div className="mt-10 grid gap-8 border-t border-line pt-8 lg:grid-cols-12">
            <p className="font-display text-[clamp(3.5rem,9vw,6rem)] leading-none tabular-nums text-accent lg:col-span-3" aria-hidden="true">
              {patternFolio(pattern)}
            </p>
            <div className="lg:col-span-7 lg:col-start-5">
              <p className="eyebrow text-support">{t(`categories.${pattern.category}`)}</p>
              <h1 className="page-title mt-4 text-ink">{pattern.name[lang]}</h1>
              {lang === 'vi' && <p className="mt-2 text-xl text-ink-muted">{pattern.name.en}</p>}
              {pattern.also_known_as && pattern.also_known_as.length > 0 && (
                <p className="mt-5 text-sm leading-relaxed text-ink-muted">
                  <span className="font-semibold text-ink">{t('pattern.also_known_as')}:</span>{' '}
                  {pattern.also_known_as.map(item => item[lang]).join(', ')}
                </p>
              )}
              <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-3 border-t border-line pt-4 text-sm">
                <div>
                  <dt className="text-ink-muted">{t('pattern.complexity')}</dt>
                  <dd className="font-semibold text-ink">{complexityText}</dd>
                </div>
                <div>
                  <dt className="text-ink-muted">{t('pattern.popularity')}</dt>
                  <dd className="font-semibold tabular-nums text-ink">{pattern.popularity}/3</dd>
                </div>
                {principles.length > 0 && (
                  <div>
                    <dt className="text-ink-muted">{t('pattern.principles')}</dt>
                    <dd className="font-semibold text-ink">
                      {principles.map((principle, index) => (
                        <Fragment key={principle.slug}>
                          {index > 0 && ', '}
                          <Link to={topicPath(principle)} className="text-link">{principle.name[lang]}</Link>
                        </Fragment>
                      ))}
                    </dd>
                  </div>
                )}
              </dl>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto grid min-w-0 grid-cols-[minmax(0,1fr)] gap-12 px-5 py-12 sm:px-8 lg:max-w-[100rem] lg:grid-cols-12 lg:px-12 lg:py-20">
        <ContentsAside label={t('pattern.contents')} items={contents} />

        <div className="min-w-0 space-y-12 lg:col-span-8 lg:row-start-1">
          <div aria-label={t('pattern.overview')} className="space-y-10">
            <ArticleSection id="intent" number="01" title={t('pattern.intent')}><PatternProse value={pattern.intent[lang]} /></ArticleSection>
            <ArticleSection id="problem" number="02" title={t('pattern.problem')}><PatternProse value={pattern.problem[lang]} /></ArticleSection>
            <ArticleSection id="solution" number="03" title={t('pattern.solution')}><PatternProse value={pattern.solution[lang]} /></ArticleSection>
            <ArticleSection id="applicability" number="04" title={t('pattern.applicability')}><PatternProse value={pattern.applicability[lang]} /></ArticleSection>
          </div>

          <FeatureSection id="example" eyebrow={`05 / ${t('pattern.example')}`} title={pattern.vietnamese_example.title[lang]}>
            {scene && <SceneExplorer key={pattern.slug} definition={scene} diagram={pattern.diagram} lang={lang} />}
            <PatternProse className="prose-copy mt-5 text-ink-muted" value={pattern.vietnamese_example.description[lang]} />
          </FeatureSection>

          <FeatureSection id="structure" eyebrow="06" title={t('pattern.structure')}>
            <div className="mt-6"><PatternDiagram key={pattern.slug} diagram={pattern.diagram} name={pattern.name[lang]} /></div>
            <PatternProse className="prose-copy mt-4 text-sm text-ink-muted" value={pattern.structure_notes[lang]} />
          </FeatureSection>

          <FeatureSection id="code" eyebrow="07" title={t('pattern.code_example')}>
            <div className="mt-6"><CodeBlock examples={pattern.code_examples} /></div>
          </FeatureSection>
        </div>
      </div>

      {siblings.length > 0 && <section className="border-t border-line bg-surface" aria-labelledby="related-title">
        <div className="mx-auto max-w-[100rem] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow text-accent">{t(`categories.${pattern.category}`)}</p>
              <h2 id="related-title" className="section-title mt-3 text-ink">{t('pattern.related')}</h2>
            </div>
            <Link to={categoryPath(pattern.category)} className="text-link min-h-11 py-2 text-sm font-semibold text-ink">{t('pattern.back')}</Link>
          </div>
          <PatternCollection ariaLabel={t('pattern.related')} patterns={siblings} compact />
        </div>
      </section>}
    </article>
  )
}
