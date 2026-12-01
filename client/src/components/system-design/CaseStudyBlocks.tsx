import type { ApiEndpoint, DataEntity } from '../../types/systemDesign'

const MONO = 'font-mono'

/** The endpoints of a case study, one per row. */
export function ApiList({ endpoints, lang }: { endpoints: ApiEndpoint[]; lang: 'en' | 'vi' }) {
  return (
    <ul className="border-t border-line">
      {endpoints.map(endpoint => (
        <li key={endpoint.signature} className="grid gap-2 border-b border-line py-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-6">
          <code className={`${MONO} break-words text-sm text-ink`}>{endpoint.signature}</code>
          <p className="text-sm leading-relaxed text-ink-muted">{endpoint.purpose[lang]}</p>
        </li>
      ))}
    </ul>
  )
}

/** The stored entities of a case study, each with its fields. */
export function DataModel({ entities, lang }: { entities: DataEntity[]; lang: 'en' | 'vi' }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {entities.map(entity => (
        <li key={entity.name} className="border border-line bg-surface p-4">
          <p className={`${MONO} text-sm font-semibold text-ink`}>{entity.name}</p>
          <ul className="mt-3 space-y-1">
            {entity.fields.map(field => (
              <li key={field} className={`${MONO} break-words text-xs text-ink-muted`}>{field}</li>
            ))}
          </ul>
          {entity.note && <p className="mt-3 border-t border-line pt-3 text-xs leading-relaxed text-ink-muted">{entity.note[lang]}</p>}
        </li>
      ))}
    </ul>
  )
}
