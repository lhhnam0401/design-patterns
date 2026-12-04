import type { TFunction } from 'i18next'
import { COLLECTIONS } from '../data/collections'
import type { Track } from '../types/collection'
import { CATEGORY_ORDER, categoryFolio, groupFolio } from '../utils/presentation'
import { categoryPath, groupPath } from '../utils/routes'

export interface GroupLink {
  to: string
  folio: string
  label: string
  /** A shorter label for tight menus. */
  short: string
}

/** The groups inside a collection, as links: pattern categories, or the groups of a topic collection. */
export function trackGroups(track: Track, t: TFunction): GroupLink[] {
  if (track === 'design-patterns') {
    return CATEGORY_ORDER.map(category => ({
      to: categoryPath(category),
      folio: categoryFolio(category),
      label: t(`categories.${category}`),
      short: t(`nav.${category}`),
    }))
  }
  const collection = COLLECTIONS[track]
  return collection.groups.map(group => {
    const label = t(`${collection.ns}.groups.${group}.name`)
    return { to: groupPath(track, group), folio: groupFolio(collection, group), label, short: label }
  })
}
