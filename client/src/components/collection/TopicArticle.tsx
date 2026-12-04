import { Fragment, lazy, Suspense, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { getPattern } from '../../data'
import { collectionOf, type TopicArticleData } from '../../data/collections'
import { getPrinciple } from '../../data/principles'
import type { CrossRef, Topic } from '../../types/collection'
import type { CodeExample, LocalizedProse } from '../../types/pattern'
import { patternFolio, resolveCrossRef, topicFolio, type ResolvedRef } from '../../utils/presentation'
import { patternPath, topicPath } from '../../utils/routes'
import ArchitectureDiagram from '../ArchitectureDiagram'
import { ArticleSection, ContentsAside, FeatureSection } from '../ArticleSection'
import PatternDiagram from '../PatternDiagram'
import PatternProse from '../PatternProse'
import { ApiList, DataModel } from '../system-design/CaseStudyBlocks'
import ComparisonTable from '../system-design/ComparisonTable'
import FigureGrid from '../system-design/FigureGrid'
import TopicScene from './TopicScene'

// Syntax highlighting is large; only articles with code load it.
const CodeBlock = lazy(() => import('../CodeBlock'))

interface Section {
  id: string
  title: string
  render: (number: string) => ReactNode
}

const BODY = 'prose-copy mt-5 text-ink-muted'

type Lang = 'en' | 'vi'

/** A numbered list of links to topics or patterns, marking the current page. */
function RefLinks({ items, current, lang }: { items: (ResolvedRef & { key: string })[]; current?: string; lang: Lang }) {
  return (
    <ol className="mt-4 border-t border-line">
      {items.map(item => {
        const isCurrent = item.key === current
        return (
          <li key={item.path} className="border-b border-line">
            <Link
              to={item.path}
              aria-current={isCurrent ? 'page' : undefined}
              className={`flex min-h-11 items-baseline gap-3 py-2 text-sm transition-colors duration-200 ease-out hover:text-accent ${
                isCurrent ? 'font-semibold text-accent' : 'text-ink'
              }`}
            >
              <span className="w-10 shrink-0 text-xs tabular-nums text-ink-muted">{item.folio}</span>
              <span>{item.name[lang]}</span>
            </Link>
          </li>
        )
      })}
    </ol>
  )
}

const topicRef = (topic: Topic) => ({ key: topic.slug, path: topicPath(topic), name: topic.name, folio: topicFolio(topic) })

function crossRefs(refs: CrossRef[] | undefined) {
  return (refs ?? []).flatMap(ref => {
    const resolved = resolveCrossRef(ref)
    return resolved ? [{ ...resolved, key: `${ref.track}/${ref.slug}` }] : []
  })
}

/** The full article for a published topic: numbered sections, an "On this page" list, then further reading. */
export default function TopicArticle({ topic, article }: { topic: Topic; article: TopicArticleData }) {
  const { t, i18n } = useTranslation()
  const lang: Lang = i18n.language === 'vi' ? 'vi' : 'en'
  const a = (key: string) => t(`topic.article.${key}`)
  const collection = collectionOf(topic)

  const proseSection = (id: string, title: string, value: LocalizedProse): Section => ({
    id,
    title,
    render: number => <ArticleSection id={id} number={number} title={title}><PatternProse value={value[lang]} /></ArticleSection>,
  })

  const example: Section = {
    id: 'example',
    title: a('example'),
    render: number => (
      <FeatureSection id="example" eyebrow={`${number} / ${a('example')}`} title={topic.metaphor[lang]}>
        <TopicScene collection={collection} slug={topic.slug} article={article} lang={lang} />
        <PatternProse className={BODY} value={article.metaphor_explained[lang]} />
      </FeatureSection>
    ),
  }

  const tradeoffs: Section = {
    id: 'tradeoffs',
    title: a('tradeoffs'),
    render: number => (
      <FeatureSection id="tradeoffs" eyebrow={number} title={a('tradeoffs')}>
        {article.kind === 'concept' && article.figures && article.figures.length > 0 && (
          <div className="mt-6"><FigureGrid figures={article.figures} label={a('figures')} lang={lang} /></div>
        )}
        {article.tradeoffs.map((table, index) => (
          <div key={index} className="mt-8"><ComparisonTable table={table} lang={lang} /></div>
        ))}
      </FeatureSection>
    ),
  }

  const codeSection = (examples: CodeExample[] | undefined, title = a('code')): Section[] => examples && examples.length > 0
    ? [{
        id: 'code',
        title,
        render: number => (
          <FeatureSection id="code" eyebrow={number} title={title}>
            <div className="mt-6">
              <Suspense fallback={<div className="h-64 animate-pulse rounded-lg bg-surface-shift" />}>
                <CodeBlock examples={examples} />
              </Suspense>
            </div>
          </FeatureSection>
        ),
      }]
    : []

  const overview = proseSection('overview', a('overview'), article.overview)
  const pitfalls = proseSection('pitfalls', a('pitfalls'), article.pitfalls)

  let sections: Section[]
  switch (article.kind) {
    case 'concept':
    case 'case-study': {
      const architectureTitle = article.kind === 'case-study' ? a('high_level_design') : a('architecture')
      const architecture: Section = {
        id: 'architecture',
        title: architectureTitle,
        render: number => (
          <FeatureSection id="architecture" eyebrow={number} title={architectureTitle}>
            <div className="mt-6"><ArchitectureDiagram key={topic.slug} diagram={article.diagram} name={topic.name[lang]} /></div>
            <PatternProse className={BODY} value={article.architecture[lang]} />
          </FeatureSection>
        ),
      }
      sections = article.kind === 'concept'
        ? [
            overview,
            proseSection('how-it-works', a('how_it_works'), article.how_it_works),
            example,
            architecture,
            proseSection('when-to-use', a('when_to_use'), article.when_to_use),
            tradeoffs,
            pitfalls,
            ...codeSection(article.code_examples),
          ]
        : [
            overview,
            {
              id: 'requirements',
              title: a('requirements'),
              render: number => (
                <ArticleSection id="requirements" number={number} title={a('requirements')}>
                  <h3 className="font-semibold text-ink">{a('functional')}</h3>
                  <PatternProse className="mt-2" value={article.requirements.functional[lang]} />
                  <h3 className="mt-6 font-semibold text-ink">{a('non_functional')}</h3>
                  <PatternProse className="mt-2" value={article.requirements.non_functional[lang]} />
                </ArticleSection>
              ),
            },
            {
              id: 'estimation',
              title: a('estimation'),
              render: number => (
                <FeatureSection id="estimation" eyebrow={number} title={a('estimation')}>
                  <div className="mt-6"><FigureGrid figures={article.estimation.figures} label={a('figures')} lang={lang} /></div>
                  <PatternProse className={BODY} value={article.estimation.notes[lang]} />
                </FeatureSection>
              ),
            },
            {
              id: 'api',
              title: a('api'),
              render: number => (
                <FeatureSection id="api" eyebrow={number} title={a('api')}>
                  <div className="mt-6"><ApiList endpoints={article.api} lang={lang} /></div>
                </FeatureSection>
              ),
            },
            {
              id: 'data-model',
              title: a('data_model'),
              render: number => (
                <FeatureSection id="data-model" eyebrow={number} title={a('data_model')}>
                  <div className="mt-6"><DataModel entities={article.data_model} lang={lang} /></div>
                </FeatureSection>
              ),
            },
            architecture,
            {
              id: 'deep-dives',
              title: a('deep_dives'),
              render: number => (
                <FeatureSection id="deep-dives" eyebrow={number} title={a('deep_dives')}>
                  {article.deep_dives.map((dive, index) => (
                    <div key={index} className="mt-8">
                      <h3 className="font-display text-xl font-semibold tracking-[-0.01em] text-ink">{dive.title[lang]}</h3>
                      <PatternProse className="prose-copy mt-3 text-ink-muted" value={dive.body[lang]} />
                    </div>
                  ))}
                </FeatureSection>
              ),
            },
            example,
            tradeoffs,
            pitfalls,
            ...codeSection(article.code_examples),
          ]
      break
    }

    case 'principle': {
      const patterns = (getPrinciple(topic.slug)?.patterns ?? [])
        .map(getPattern)
        .flatMap(pattern => pattern ? [{ key: pattern.slug, path: patternPath(pattern), name: pattern.name, folio: patternFolio(pattern) }] : [])
      sections = [
        overview,
        example,
        proseSection('violation', a('violation'), article.violation),
        {
          id: 'applying',
          title: a('applying'),
          render: number => (
            <FeatureSection id="applying" eyebrow={number} title={a('applying')}>
              <div className="mt-6"><PatternDiagram key={topic.slug} diagram={article.diagram} name={topic.name[lang]} /></div>
              <PatternProse className={BODY} value={article.applying[lang]} />
            </FeatureSection>
          ),
        },
        ...codeSection(article.code_examples, a('before_after')),
        {
          id: 'in-patterns',
          title: a('in_patterns'),
          render: number => (
            <FeatureSection id="in-patterns" eyebrow={number} title={a('in_patterns')}>
              <PatternProse className={BODY} value={article.in_patterns[lang]} />
              {patterns.length > 0 && (
                <nav aria-label={a('in_patterns')} className="mt-6 max-w-xl"><RefLinks items={patterns} lang={lang} /></nav>
              )}
            </FeatureSection>
          ),
        },
        tradeoffs,
        pitfalls,
      ]
      break
    }

    case 'architecture':
      sections = [
        overview,
        proseSection('how-it-works', a('how_it_works'), article.how_it_works),
        example,
        {
          id: 'structure',
          title: a('structure'),
          render: number => (
            <FeatureSection id="structure" eyebrow={number} title={a('structure')}>
              <div className="mt-6">
                {article.structure.kind === 'boxes'
                  ? <ArchitectureDiagram key={topic.slug} diagram={article.structure.diagram} name={topic.name[lang]} />
                  : <PatternDiagram key={topic.slug} diagram={article.structure.diagram} name={topic.name[lang]} />}
              </div>
              <PatternProse className={BODY} value={article.structure_notes[lang]} />
            </FeatureSection>
          ),
        },
        proseSection('when-to-use', a('when_to_use'), article.when_to_use),
        tradeoffs,
        pitfalls,
        ...codeSection(article.code_examples),
      ]
      break
  }

  const siblings = (collection.byGroup[topic.group] ?? []).map(topicRef)
  const related = article.related.flatMap(slug => {
    const item = collection.get(slug)
    return item ? [topicRef(item)] : []
  })
  const elsewhere = crossRefs(article.cross)
  const groupName = t(`${collection.ns}.groups.${topic.group}.name`)

  return (
    <>
      <div className="mx-auto grid min-w-0 grid-cols-[minmax(0,1fr)] gap-12 px-5 py-12 sm:px-8 lg:max-w-[100rem] lg:grid-cols-12 lg:px-12 lg:py-20">
        <ContentsAside label={a('contents')} items={sections.map(section => [section.id, section.title] as const)} />
        <div className="min-w-0 space-y-12 lg:col-span-8 lg:row-start-1">
          {sections.map((section, index) => (
            <Fragment key={section.id}>{section.render(String(index + 1).padStart(2, '0'))}</Fragment>
          ))}
        </div>
      </div>

      <section className="border-t border-line bg-surface" aria-labelledby="keep-reading-title">
        <div className="mx-auto grid max-w-[100rem] gap-10 px-5 py-14 sm:px-8 lg:grid-cols-12 lg:px-12 lg:py-16">
          <div className="lg:col-span-4">
            <p className="eyebrow text-accent">{groupName}</p>
            <h2 id="keep-reading-title" className="section-title mt-3 text-ink">{a('keep_reading')}</h2>
          </div>
          <div className={`grid gap-10 sm:grid-cols-2 lg:col-span-8 ${elsewhere.length > 0 ? 'xl:grid-cols-3' : ''}`}>
            <nav aria-labelledby="in-group-title">
              <h3 id="in-group-title" className="eyebrow text-ink-muted">{t('topic.in_group')}</h3>
              <RefLinks items={siblings} current={topic.slug} lang={lang} />
            </nav>
            {related.length > 0 && (
              <nav aria-labelledby="related-title">
                <h3 id="related-title" className="eyebrow text-ink-muted">{a('related')}</h3>
                <RefLinks items={related} lang={lang} />
              </nav>
            )}
            {elsewhere.length > 0 && (
              <nav aria-labelledby="elsewhere-title">
                <h3 id="elsewhere-title" className="eyebrow text-ink-muted">{a('elsewhere')}</h3>
                <RefLinks items={elsewhere} lang={lang} />
              </nav>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
