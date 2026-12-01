import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import TopicIndex from '../components/TopicIndex'
import { caseStudyTopics, conceptTopics, GROUP_ORDER, systemDesignTopics, topicsByGroup } from '../data/systemDesign'
import { groupFolio } from '../utils/presentation'
import { groupPath } from '../utils/routes'

export default function SystemDesignHome() {
  const { t } = useTranslation()
  const published = systemDesignTopics.filter(topic => topic.status === 'published').length

  const stats = [
    ['topics', systemDesignTopics.length],
    ['concepts', conceptTopics.length],
    ['cases', caseStudyTopics.length],
    ['published', published],
  ] as const

  return (
    <div>
      <section className="paper-texture border-b border-line" aria-labelledby="system-design-title">
        <div className="mx-auto grid max-w-[100rem] gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-12 lg:items-end lg:px-12 lg:py-24">
          <div className="lg:col-span-7">
            <p className="eyebrow text-accent">{t('system_design.eyebrow')}</p>
            <h1 id="system-design-title" className="display-title mt-5 max-w-[10ch] text-ink">{t('tracks.system-design.name')}</h1>
            <p className="mt-7 max-w-[56ch] text-xl leading-[1.6] text-ink-muted">
              {t('system_design.intro', {
                count: systemDesignTopics.length,
                concepts: conceptTopics.length,
                cases: caseStudyTopics.length,
              })}
            </p>
            <p className="mt-5 max-w-[56ch] border-l-2 border-accent pl-4 text-sm leading-relaxed text-ink-muted">{t('system_design.status_note')}</p>
          </div>

          <dl aria-label={t('system_design.stats.label')} className="grid grid-cols-2 border-t border-line lg:col-span-4 lg:col-start-9">
            {stats.map(([key, value]) => (
              <div key={key} className="border-b border-line py-5 odd:border-r odd:pr-5 even:pl-5">
                <dt className="text-sm text-ink-muted">{t(`system_design.stats.${key}`)}</dt>
                <dd className="mt-2 font-display text-[2.5rem] leading-none tabular-nums text-ink">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto max-w-[100rem] px-5 py-14 sm:px-8 lg:px-12 lg:py-20" aria-labelledby="index-title">
        <p className="eyebrow text-ink-muted">01—{groupFolio(GROUP_ORDER[GROUP_ORDER.length - 1])}</p>
        <h2 id="index-title" className="section-title mt-3 text-ink">{t('system_design.index_title')}</h2>

        <div className="mt-10">
          {GROUP_ORDER.map(group => {
            const topics = topicsByGroup[group]
            const name = t(`system_design.groups.${group}.name`)
            return (
              <section key={group} className="grid gap-6 border-t border-line py-10 lg:grid-cols-12 lg:gap-10" aria-labelledby={`group-${group}`}>
                <div className="lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
                  <p className="font-display text-[2rem] leading-none tabular-nums text-accent" aria-hidden="true">{groupFolio(group)}</p>
                  <h3 id={`group-${group}`} className="mt-3 font-display text-2xl font-semibold tracking-[-0.02em] text-ink">
                    <Link to={groupPath(group)} className="transition-colors duration-200 ease-out hover:text-accent">{name}</Link>
                  </h3>
                  <p className="mt-3 max-w-[44ch] text-sm leading-relaxed text-ink-muted">{t(`system_design.groups.${group}.desc`)}</p>
                  <p className="mt-4 text-sm font-semibold tabular-nums text-support">{t('system_design.topic_count', { count: topics.length })}</p>
                  <Link to={groupPath(group)} className="text-link mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-ink">
                    {t('system_design.view_group')}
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
