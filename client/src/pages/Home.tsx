import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { allPatterns, patternsByCategory } from '../data'
import { GROUP_ORDER, systemDesignTopics } from '../data/systemDesign'
import PatternScene from '../scenes/PatternScene'
import { CATEGORY_ORDER, categoryFolio, groupFolio } from '../utils/presentation'
import { categoryPath, groupPath, patternPath, trackFolio, trackPath, TRACK_ORDER, type Track } from '../utils/routes'

interface GroupLink {
  to: string
  folio: string
  label: string
}

export default function Home() {
  const { t, i18n } = useTranslation()
  const lang = i18n.language === 'vi' ? 'vi' : 'en'
  const featurePattern = patternsByCategory.creational[1] ?? allPatterns[0]

  const collections: Record<Track, { count: string; groups: GroupLink[]; note?: string }> = {
    'design-patterns': {
      count: t('categories.pattern_count', { count: allPatterns.length }),
      groups: CATEGORY_ORDER.map(category => ({
        to: categoryPath(category),
        folio: categoryFolio(category),
        label: t(`categories.${category}`),
      })),
    },
    'system-design': {
      count: t('system_design.topic_count', { count: systemDesignTopics.length }),
      groups: GROUP_ORDER.map(group => ({
        to: groupPath(group),
        folio: groupFolio(group),
        label: t(`system_design.groups.${group}.name`),
      })),
      note: systemDesignTopics.some(topic => topic.status === 'published') ? undefined : t('landing.outline_only'),
    },
  }

  return (
    <div>
      <section className="paper-texture border-b border-line" aria-labelledby="home-title">
        <div className="mx-auto grid max-w-[100rem] gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-12 lg:items-center lg:px-12 lg:py-24">
          <div className="lg:col-span-7">
            <p className="eyebrow text-accent">{t('landing.eyebrow')}</p>
            <h1 id="home-title" className="display-title mt-5 max-w-[10ch] text-ink">{t('site.title')}</h1>
            <p className="mt-7 max-w-[56ch] text-xl leading-[1.6] text-ink-muted">
              {t('landing.intro', { patterns: allPatterns.length, topics: systemDesignTopics.length })}
            </p>
            <p className="mt-5 border-l-2 border-accent pl-4 text-sm leading-relaxed text-ink-muted">{t('landing.note')}</p>
          </div>

          <figure className="lg:col-span-5">
            <div className="@container overflow-hidden rounded-lg border border-line bg-scene-paper">
              <PatternScene pattern={featurePattern} lang={lang} variant="feature" />
            </div>
            <figcaption className="mt-3 flex items-start justify-between gap-4 text-xs text-ink-muted">
              <span>{featurePattern.vietnamese_example.title[lang]}</span>
              <Link to={patternPath(featurePattern)} className="text-link shrink-0">{featurePattern.name[lang]}</Link>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="mx-auto max-w-[100rem] px-5 py-14 sm:px-8 lg:px-12 lg:py-20" aria-labelledby="collections-title">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow text-ink-muted">01—{trackFolio(TRACK_ORDER[TRACK_ORDER.length - 1])}</p>
            <h2 id="collections-title" className="section-title mt-3 max-w-[12ch] text-ink">{t('landing.collections')}</h2>
          </div>
          <ol className="border-t border-line lg:col-span-8">
            {TRACK_ORDER.map(track => {
              const collection = collections[track]
              const name = t(`tracks.${track}.name`)
              return (
                <li key={track} className="grid gap-4 border-b border-line py-8 sm:grid-cols-[4rem_minmax(0,1fr)] sm:px-4">
                  <span className="font-display text-[2rem] leading-none tabular-nums text-accent" aria-hidden="true">{trackFolio(track)}</span>
                  <div className="min-w-0">
                    <h3 className="font-display text-[2rem] font-semibold leading-[1.05] tracking-[-0.025em] text-ink">
                      <Link to={trackPath(track)} className="transition-colors duration-200 ease-out hover:text-accent">{name}</Link>
                    </h3>
                    <p className="mt-3 max-w-[58ch] text-sm leading-relaxed text-ink-muted">{t(`tracks.${track}.desc`)}</p>
                    <p className="mt-3 text-sm font-semibold tabular-nums text-support">
                      {collection.count} · {t('tracks.group_count', { count: collection.groups.length })}
                      {collection.note && <span className="font-normal text-ink-muted"> · {collection.note}</span>}
                    </p>
                    <ul aria-label={t('tracks.groups_in', { name })} className="mt-5 grid border-t border-line sm:grid-cols-2 sm:gap-x-8">
                      {collection.groups.map(group => (
                        <li key={group.to} className="border-b border-line">
                          <Link to={group.to} className="flex min-h-11 items-center gap-3 py-2 text-sm text-ink transition-colors duration-200 ease-out hover:text-accent">
                            <span className="text-xs tabular-nums text-ink-muted">{group.folio}</span>
                            <span>{group.label}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <Link to={trackPath(track)} className="text-link mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-ink">
                      {t('landing.open')}
                    </Link>
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      </section>
    </div>
  )
}
