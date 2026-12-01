import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { GROUP_ORDER } from '../data/systemDesign'
import { CATEGORY_ORDER, categoryFolio, groupFolio } from '../utils/presentation'
import { categoryPath, groupPath, trackFolio, trackPath, TRACK_ORDER } from '../utils/routes'

export default function SiteFooter() {
  const { t } = useTranslation()

  const groups = {
    'design-patterns': CATEGORY_ORDER.map(category => ({ to: categoryPath(category), folio: categoryFolio(category), label: t(`categories.${category}`) })),
    'system-design': GROUP_ORDER.map(group => ({ to: groupPath(group), folio: groupFolio(group), label: t(`system_design.groups.${group}.name`) })),
  }

  return (
    <footer className="mt-auto border-t border-line bg-surface" aria-label={t('footer.label')}>
      <div className="mx-auto grid max-w-[100rem] gap-10 px-5 py-10 sm:px-8 lg:grid-cols-12 lg:px-12">
        <div className="lg:col-span-4">
          <Link to="/" className="font-display text-[2rem] font-semibold leading-none tracking-[-0.03em] text-ink">
            {t('site.title')}
          </Link>
          <p className="prose-copy mt-4 text-sm text-ink-muted">{t('footer.note')}</p>
        </div>

        <nav className="grid gap-8 sm:grid-cols-2 lg:col-span-7 lg:col-start-6" aria-label={t('footer.collections')}>
          {TRACK_ORDER.map(track => (
            <div key={track}>
              <p className="eyebrow mb-3 text-ink-muted">
                <Link to={trackPath(track)} className="inline-flex min-h-11 items-center gap-2 transition-colors duration-200 ease-out hover:text-accent">
                  <span className="tabular-nums">{trackFolio(track)}</span>
                  <span>{t(`tracks.${track}.name`)}</span>
                </Link>
              </p>
              <ul className="border-t border-line">
                {groups[track].map(group => (
                  <li key={group.to} className="border-b border-line">
                    <Link className="flex min-h-11 items-center gap-4 py-2 text-sm text-ink transition-colors duration-200 ease-out hover:text-accent" to={group.to}>
                      <span className="tabular-nums text-ink-muted">{group.folio}</span>
                      <span>{group.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="border-t border-line px-5 py-4 text-center text-xs text-ink-muted sm:px-8">
        {t('footer.tagline')} · {t('footer.credit')}
      </div>
    </footer>
  )
}
