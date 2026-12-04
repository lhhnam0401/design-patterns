import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import type { Topic } from '../../types/collection'
import { topicFolio } from '../../utils/presentation'
import { topicPath } from '../../utils/routes'

interface Props {
  topics: readonly Topic[]
  ariaLabel: string
  /** Also show each topic's one-sentence summary. */
  detailed?: boolean
}

/** A table-of-contents list of topics: folio, name and the Vietnamese example. */
export default function TopicIndex({ topics, ariaLabel, detailed = false }: Props) {
  const { t, i18n } = useTranslation()
  const lang = i18n.language === 'vi' ? 'vi' : 'en'

  if (topics.length === 0) {
    return (
      <div className="border-y border-line bg-surface px-6 py-12" role="status">
        <p className="section-title text-ink">{t('common.empty_title')}</p>
        <p className="prose-copy mt-3 text-ink-muted">{t('common.empty_body')}</p>
      </div>
    )
  }

  return (
    <ol aria-label={ariaLabel} className="list-none border-t border-line p-0">
      {topics.map(topic => (
        <li key={topic.slug} className="border-b border-line">
          <Link
            to={topicPath(topic)}
            className={`group grid gap-x-6 gap-y-2 py-5 transition-colors duration-200 ease-out hover:bg-surface sm:grid-cols-[4.5rem_minmax(0,1fr)] sm:px-4 ${
              detailed ? 'xl:grid-cols-[4.5rem_minmax(0,1fr)_17rem]' : 'lg:grid-cols-[4.5rem_minmax(0,1fr)_15rem]'
            }`}
          >
            <span className="eyebrow pt-1 tabular-nums text-accent">{topicFolio(topic)}</span>
            <span className="min-w-0">
              <strong className="block font-display text-xl font-semibold leading-[1.15] tracking-[-0.02em] text-ink transition-colors duration-200 ease-out group-hover:text-accent">
                {topic.name[lang]}
              </strong>
              {lang === 'vi' && topic.name.en !== topic.name.vi && (
                <span className="mt-1 block text-sm text-ink-muted">{topic.name.en}</span>
              )}
              {detailed && <span className="mt-2 block max-w-[62ch] text-sm leading-[1.65] text-ink-muted">{topic.summary[lang]}</span>}
            </span>
            <span
              className={`text-sm leading-snug text-support sm:col-start-2 ${
                detailed ? 'xl:col-start-3 xl:pt-1 xl:text-right' : 'lg:col-start-3 lg:pt-1 lg:text-right'
              }`}
            >
              <span className="sr-only">{t('topic.metaphor')}: </span>
              {topic.metaphor[lang]}
              {topic.status === 'planned' && <span className="mt-1 block text-xs text-ink-muted">{t('topic.status.planned')}</span>}
            </span>
          </Link>
        </li>
      ))}
    </ol>
  )
}
