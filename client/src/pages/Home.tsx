import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { trackGroups } from '../components/trackGroups'
import { allPatterns, patternsByCategory } from '../data'
import { COLLECTIONS } from '../data/collections'
import { systemDesignTopics } from '../data/systemDesign'
import PatternScene from '../scenes/PatternScene'
import type { Track } from '../types/collection'
import { patternPath, trackFolio, trackPath, TRACK_ORDER } from '../utils/routes'

export default function Home() {
  const { t, i18n } = useTranslation()
  const lang = i18n.language === 'vi' ? 'vi' : 'en'
  const featurePattern = patternsByCategory.creational[1] ?? allPatterns[0]

  /** How many pages each collection holds, and how many of its articles are written so far. */
  const summary = (track: Track): { count: string; note?: string } => {
    if (track === 'design-patterns') return { count: t('categories.pattern_count', { count: allPatterns.length }) }
    const { topics } = COLLECTIONS[track]
    const published = topics.filter(topic => topic.status === 'published').length
    return {
      count: t('topic.topic_count', { count: topics.length }),
      note: published < topics.length ? t('landing.progress', { published, count: topics.length }) : undefined,
    }
  }

  return (
    <div>
      <section className="paper-texture border-b border-line" aria-labelledby="home-title">
        <div className="mx-auto grid max-w-[100rem] gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-12 lg:items-center lg:px-12 lg:py-24">
          <div className="lg:col-span-7">
            <p className="eyebrow text-accent">{t('landing.eyebrow')}</p>
            <h1 id="home-title" className="display-title mt-5 max-w-[10ch] text-ink">{t('site.title')}</h1>
            <p className="mt-7 max-w-[56ch] text-xl leading-[1.6] text-ink-muted">
              {t('landing.intro', {
                principles: COLLECTIONS['design-principles'].topics.length,
                patterns: allPatterns.length,
                architecture: COLLECTIONS['software-architecture'].topics.length,
                topics: systemDesignTopics.length,
              })}
            </p>
            <p className="mt-5 border-l-2 border-accent pl-4 text-sm leading-relaxed text-ink-muted">{t('landing.note')}</p>
            <Link
              to={trackPath(TRACK_ORDER[0])}
              className="mt-8 inline-flex min-h-11 items-center rounded-sm bg-ink px-5 text-sm font-semibold text-surface transition-colors duration-200 ease-out hover:bg-accent"
            >
              {t('landing.start', { folio: trackFolio(TRACK_ORDER[0]), name: t(`tracks.${TRACK_ORDER[0]}.name`) })}
            </Link>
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
              const collection = { ...summary(track), groups: trackGroups(track, t) }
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
