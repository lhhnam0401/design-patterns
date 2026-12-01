import { Fragment } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export interface Crumb {
  label: string
  to?: string
}

/** Home, then each crumb; the last crumb is the current page and is not a link. */
export default function Breadcrumbs({ items }: { items: Crumb[] }) {
  const { t } = useTranslation()
  const crumbs: Crumb[] = [{ label: t('nav.home'), to: '/' }, ...items]

  return (
    <nav aria-label={t('nav.breadcrumb')} className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-ink-muted">
      {crumbs.map((crumb, index) => {
        const last = index === crumbs.length - 1
        return (
          <Fragment key={`${crumb.label}-${index}`}>
            {index > 0 && <span aria-hidden="true">/</span>}
            {last || !crumb.to
              ? <span aria-current={last ? 'page' : undefined} className={last ? 'text-ink' : undefined}>{crumb.label}</span>
              : <Link to={crumb.to} className="text-link">{crumb.label}</Link>}
          </Fragment>
        )
      })}
    </nav>
  )
}
