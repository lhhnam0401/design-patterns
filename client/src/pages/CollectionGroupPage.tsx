import { Link, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import TopicIndex from '../components/collection/TopicIndex'
import { COLLECTIONS, isGroupOf } from '../data/collections'
import type { CollectionId } from '../types/collection'
import { groupFolio } from '../utils/presentation'
import { trackPath } from '../utils/routes'
import NotFound from './NotFound'

export default function CollectionGroupPage({ id }: { id: CollectionId }) {
  const { group } = useParams<{ group: string }>()
  const { t } = useTranslation()
  const collection = COLLECTIONS[id]

  if (!isGroupOf(collection, group)) return <NotFound />

  const topics = collection.byGroup[group]
  const name = t(`${collection.ns}.groups.${group}.name`)

  return (
    <div>
      <header className="border-b border-line bg-surface">
        <div className="mx-auto max-w-[100rem] px-5 py-10 sm:px-8 lg:px-12 lg:py-16">
          <Link to={trackPath(id)} className="text-link inline-flex min-h-11 items-center text-sm font-semibold text-ink">
            {t(`${collection.ns}.back`)}
          </Link>
          <div className="mt-8 grid gap-8 border-t border-line pt-8 lg:grid-cols-12">
            <p className="font-display text-[clamp(4rem,10vw,7rem)] leading-none tabular-nums text-accent lg:col-span-3" aria-hidden="true">
              {groupFolio(collection, group)}
            </p>
            <div className="lg:col-span-7 lg:col-start-5">
              <p className="eyebrow text-ink-muted">{t(`tracks.${id}.name`)}</p>
              <h1 className="page-title mt-4 text-ink">{name}</h1>
              <p className="prose-copy mt-5 text-ink-muted">{t(`${collection.ns}.groups.${group}.desc`)}</p>
              <p className="mt-5 text-sm font-semibold tabular-nums text-support">
                {t('topic.topic_count', { count: topics.length })}
              </p>
            </div>
          </div>
        </div>
      </header>
      <section className="mx-auto max-w-[100rem] px-5 py-12 sm:px-8 lg:px-12 lg:py-16" aria-label={name}>
        <TopicIndex ariaLabel={name} topics={topics} detailed />
      </section>
    </div>
  )
}
