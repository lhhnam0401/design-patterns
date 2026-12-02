import { Component, Suspense, use, type ReactNode } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import Breadcrumbs from '../components/Breadcrumbs'
import PageLoader from '../components/PageLoader'
import TopicArticle from '../components/system-design/TopicArticle'
import { getTopic, systemDesignTopics, topicsByGroup } from '../data/systemDesign'
import { loadArticle } from '../data/systemDesignArticles'
import { preloadTopicPlate } from '../scenes/topicPlates'
import type { SystemDesignTopic } from '../types/systemDesign'
import { topicFolio } from '../utils/presentation'
import { groupPath, topicPath, trackPath } from '../utils/routes'
import NotFound from './NotFound'

function PagerLink({ topic, direction }: { topic: SystemDesignTopic; direction: 'previous' | 'next' }) {
  const { t, i18n } = useTranslation()
  const lang = i18n.language === 'vi' ? 'vi' : 'en'
  return (
    <Link
      to={topicPath(topic)}
      rel={direction === 'previous' ? 'prev' : 'next'}
      className={`group flex min-h-24 flex-col justify-center gap-1 px-5 py-5 transition-colors duration-200 ease-out hover:bg-surface-shift sm:px-8 ${
        direction === 'next' ? 'sm:items-end sm:text-right' : ''
      }`}
    >
      <span className="eyebrow text-ink-muted">{t(`system_design.${direction}`)}</span>
      <span className="text-sm tabular-nums text-accent">{topicFolio(topic)}</span>
      <span className="font-display text-xl font-semibold leading-[1.15] tracking-[-0.02em] text-ink group-hover:text-accent">{topic.name[lang]}</span>
    </Link>
  )
}

function LoadedArticle({ topic }: { topic: SystemDesignTopic }) {
  // Fetch the example plate's chunk alongside the article rather than after it.
  preloadTopicPlate(topic.slug)
  const article = use(loadArticle(topic.slug))
  return <TopicArticle topic={topic} article={article} />
}

/** Shows a retry button when an article chunk fails to load (for example after a deploy). */
class ArticleBoundary extends Component<{ children: ReactNode; fallback: (retry: () => void) => ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  retry = () => this.setState({ failed: false })

  render() {
    return this.state.failed ? this.props.fallback(this.retry) : this.props.children
  }
}

function LoadError({ onRetry }: { onRetry: () => void }) {
  const { t } = useTranslation()
  return (
    <div className="mx-auto max-w-[100rem] px-5 py-16 sm:px-8 lg:px-12" role="alert">
      <p className="section-title text-ink">{t('system_design.article.load_error')}</p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-6 inline-flex min-h-11 items-center border border-ink px-5 py-2 font-semibold text-ink transition-colors duration-200 ease-out hover:bg-ink hover:text-surface"
      >
        {t('system_design.article.retry')}
      </button>
    </div>
  )
}

export default function SystemDesignTopicPage() {
  const { group, slug } = useParams<{ group: string; slug: string }>()
  const { t, i18n } = useTranslation()
  const lang = i18n.language === 'vi' ? 'vi' : 'en'
  const topic = getTopic(slug ?? '')

  if (!topic) return <NotFound />
  if (group !== undefined && group !== topic.group) return <Navigate to={topicPath(topic)} replace />

  const groupName = t(`system_design.groups.${topic.group}.name`)
  const siblings = topicsByGroup[topic.group]
  const position = systemDesignTopics.findIndex(item => item.slug === topic.slug)
  const previous = systemDesignTopics[position - 1]
  const next = systemDesignTopics[position + 1]

  return (
    <article>
      <header className="border-b border-line bg-surface">
        <div className="mx-auto max-w-[100rem] px-5 py-10 sm:px-8 lg:px-12 lg:py-16">
          <Breadcrumbs items={[
            { label: t('tracks.system-design.name'), to: trackPath('system-design') },
            { label: groupName, to: groupPath(topic.group) },
            { label: topic.name[lang] },
          ]} />

          <div className="mt-10 grid gap-8 border-t border-line pt-8 lg:grid-cols-12">
            <p className="whitespace-nowrap font-display text-[clamp(3.25rem,7vw,5rem)] leading-none tabular-nums text-accent lg:col-span-3" aria-hidden="true">
              {topicFolio(topic)}
            </p>
            <div className="lg:col-span-7 lg:col-start-5">
              <p className="eyebrow text-support">{groupName}</p>
              <h1 className="page-title mt-4 text-ink">{topic.name[lang]}</h1>
              {lang === 'vi' && topic.name.en !== topic.name.vi && <p className="mt-2 text-xl text-ink-muted">{topic.name.en}</p>}
              <p className="prose-copy mt-6 text-lg text-ink">{topic.summary[lang]}</p>
              <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-3 border-t border-line pt-4 text-sm">
                <div>
                  <dt className="text-ink-muted">{t('system_design.position_label')}</dt>
                  <dd className="font-semibold tabular-nums text-ink">{position + 1}/{systemDesignTopics.length}</dd>
                </div>
                <div>
                  <dt className="text-ink-muted">{t('system_design.status_label')}</dt>
                  <dd className="font-semibold text-ink">{t(`system_design.status.${topic.status}`)}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </header>

      {topic.status === 'published' ? (
        <ArticleBoundary key={topic.slug} fallback={retry => <LoadError onRetry={retry} />}>
          <Suspense fallback={<PageLoader />}>
            <LoadedArticle topic={topic} />
          </Suspense>
        </ArticleBoundary>
      ) : (
        <div className="mx-auto grid min-w-0 grid-cols-[minmax(0,1fr)] gap-12 px-5 py-12 sm:px-8 lg:max-w-[100rem] lg:grid-cols-12 lg:px-12 lg:py-20">
          <div className="min-w-0 space-y-12 lg:col-span-8">
            <section id="example" className="scroll-mt-24 border-t border-line pt-7">
              <p className="eyebrow text-accent">01 / {t('system_design.metaphor')}</p>
              <h2 className="section-title mt-3 text-ink">{topic.metaphor[lang]}</h2>
              {topic.status === 'planned' && (
                <div className="mt-8 border-l-2 border-accent bg-surface px-5 py-5 sm:px-6">
                  <p className="font-semibold text-ink">{t('system_design.planned_title')}</p>
                  <p className="prose-copy mt-2 text-sm text-ink-muted">{t('system_design.planned_body')}</p>
                </div>
              )}
            </section>
          </div>

          <aside className="lg:col-span-3 lg:col-start-10" aria-labelledby="in-group-title">
            <div className="border-t border-line pt-4 lg:sticky lg:top-24">
              <h2 id="in-group-title" className="eyebrow text-ink-muted">{t('system_design.in_group')}</h2>
              <ol className="mt-4">
                {siblings.map(item => {
                  const current = item.slug === topic.slug
                  return (
                    <li key={item.slug} className="border-b border-line">
                      <Link
                        to={topicPath(item)}
                        aria-current={current ? 'page' : undefined}
                        className={`flex min-h-11 items-baseline gap-3 py-2 text-sm transition-colors duration-200 ease-out hover:text-accent ${
                          current ? 'font-semibold text-accent' : 'text-ink'
                        }`}
                      >
                        <span className="shrink-0 text-xs tabular-nums text-ink-muted">{topicFolio(item)}</span>
                        <span>{item.name[lang]}</span>
                      </Link>
                    </li>
                  )
                })}
              </ol>
            </div>
          </aside>
        </div>
      )}

      {(previous || next) && (
        <nav aria-label={t('system_design.pager')} className="border-t border-line bg-surface">
          <div className="mx-auto grid max-w-[100rem] sm:grid-cols-2 lg:px-4">
            <div className="border-b border-line sm:border-b-0 sm:border-r">{previous && <PagerLink topic={previous} direction="previous" />}</div>
            <div>{next && <PagerLink topic={next} direction="next" />}</div>
          </div>
        </nav>
      )}
    </article>
  )
}
