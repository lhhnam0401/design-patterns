import type { ComparisonTable as Table } from '../../types/systemDesign'

/** A comparison table; the first column heads each row. Scrolls sideways on narrow screens instead of the page. */
export default function ComparisonTable({ table, lang }: { table: Table; lang: 'en' | 'vi' }) {
  const caption = table.caption[lang]
  return (
    <div className="overflow-x-auto border-b border-line" role="region" aria-label={caption} tabIndex={0}>
      <table className="w-full min-w-[34rem] border-collapse text-left text-sm">
        <caption className="pb-3 text-left font-semibold text-ink">{caption}</caption>
        <thead>
          <tr>
            {table.columns.map((column, index) => (
              <th key={index} scope="col" className="border-y border-line-strong px-3 py-2 text-xs font-semibold uppercase tracking-[0.06em] text-ink-muted">
                {column[lang]}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, rowIndex) => (
            <tr key={rowIndex} className="border-t border-line align-top">
              {row.map((cell, index) => index === 0
                ? <th key={index} scope="row" className="px-3 py-3 font-semibold leading-snug text-ink">{cell[lang]}</th>
                : <td key={index} className="px-3 py-3 leading-relaxed text-ink-muted">{cell[lang]}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
