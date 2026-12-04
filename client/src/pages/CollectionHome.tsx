import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import TopicIndex from '../components/collection/TopicIndex'
import { COLLECTIONS } from '../data/collections'
import type { CollectionId } from '../types/collection'
import { groupFolio } from '../utils/presentation'
import { groupPath } from '../utils/routes'

/** The landing page of a collection of topics: what it covers, a few figures, then every group and topic. */
export default function CollectionHome({ id }: { id: CollectionId }) {
  const { t } = useTranslation()
  const collection = COLLECTIONS[id]
  const { ns } = collection
  const lastGroup = collection.groups[collection.groups.length - 1]

  return (
    <div>
      <section className="paper-texture border-b border-line" aria-labelledby="collection-title">
        <div className="mx-auto grid max-w-[100rem] gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-12 lg:items-end lg:px-12 lg:py-24">
          <div className="lg:col-span-7">
            <p className="eyebrow text-accent">{t(`${ns}.eyebrow`)}</p>
            <h1 id="collection-title" className="display-title mt-5 max-w-[10ch] text-ink">{t(`tracks.${id}.name`)}</h1>
            <p className="mt-7 max-w-[56ch] text-xl leading-[1.6] text-ink-muted">{t(`${ns}.intro`, collection.introValues())}</p>
            <p className="mt-5 max-w-[56ch] border-l-2 border-accent pl-4 text-sm leading-relaxed text-ink-muted">{t(`${ns}.status_note`)}</p>
          </div>

          <dl aria-label={t(`${ns}.stats.label`)} className="grid grid-cols-2 border-t border-line lg:col-span-4 lg:col-start-9">
            {collection.stats().map(([key, value]) => (
              <div key={key} className="border-b border-line py-5 odd:border-r odd:pr-5 even:pl-5">
                <dt className="text-sm text-ink-muted">{t(`${ns}.stats.${key}`)}</dt>
                <dd className="mt-2 font-display text-[2.5rem] leading-none tabular-nums text-ink">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto max-w-[100rem] px-5 py-14 sm:px-8 lg:px-12 lg:py-20" aria-labelledby="index-title">
        <p className="eyebrow text-ink-muted">01—{groupFolio(collection, lastGroup)}</p>
        <h2 id="index-title" className="section-title mt-3 text-ink">{t(`${ns}.index_title`)}</h2>

        <div className="mt-10">
          {collection.groups.map(group => {
            const topics = collection.byGroup[group]
            const name = t(`${ns}.groups.${group}.name`)
            return (
              <section key={group} className="grid gap-6 border-t border-line py-10 lg:grid-cols-12 lg:gap-10" aria-labelledby={`group-${group}`}>
                <div className="lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
                  <p className="font-display text-[2rem] leading-none tabular-nums text-accent" aria-hidden="true">{groupFolio(collection, group)}</p>
                  <h3 id={`group-${group}`} className="mt-3 font-display text-2xl font-semibold tracking-[-0.02em] text-ink">
                    <Link to={groupPath(id, group)} className="transition-colors duration-200 ease-out hover:text-accent">{name}</Link>
                  </h3>
                  <p className="mt-3 max-w-[44ch] text-sm leading-relaxed text-ink-muted">{t(`${ns}.groups.${group}.desc`)}</p>
                  <p className="mt-4 text-sm font-semibold tabular-nums text-support">{t('topic.topic_count', { count: topics.length })}</p>
                  <Link to={groupPath(id, group)} className="text-link mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-ink">
                    {t('topic.view_group')}
                  </Link>
                </div>
                <div className="min-w-0 lg:col-span-8">
                  <TopicIndex ariaLabel={name} topics={topics} />
                </div>
              </section>
            )
          })}
        </div>
      </section>
    </div>
  )
}
