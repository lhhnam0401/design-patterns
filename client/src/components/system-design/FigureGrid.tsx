import type { Figure } from '../../types/systemDesign'

/** Key numbers as tiles, each with the working that produced it. */
export default function FigureGrid({ figures, label, lang }: { figures: Figure[]; label: string; lang: 'en' | 'vi' }) {
  return (
    <dl aria-label={label} className="grid gap-x-8 gap-y-6 sm:grid-cols-2 xl:grid-cols-3">
      {figures.map((figure, index) => (
        <div key={index} className="flex flex-col border-t-2 border-ink pt-3">
          <dt className="text-xs leading-snug text-ink-muted">{figure.label[lang]}</dt>
          <dd className="mt-2 font-display text-[1.75rem] leading-none tabular-nums text-ink">{figure.value[lang]}</dd>
          {figure.derivation && (
            <dd className="mt-3 text-xs leading-relaxed text-ink-muted">{figure.derivation[lang]}</dd>
          )}
        </div>
      ))}
    </dl>
  )
}
