import type { ReactNode } from 'react'

/** A numbered prose section: the number sits in a narrow column beside the heading and text. */
export function ArticleSection({ id, number, title, children }: { id: string; number: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-line pt-7">
      <div className="grid gap-4 sm:grid-cols-[3rem_1fr]">
        <span className="eyebrow tabular-nums text-accent" aria-hidden="true">{number}</span>
        <div>
          <h2 className="section-title text-ink">{title}</h2>
          <div className="prose-copy mt-4 text-ink-muted">{children}</div>
        </div>
      </div>
    </section>
  )
}

/** A full-width section with an eyebrow line above its heading, for diagrams, code and examples. */
export function FeatureSection({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-line pt-7">
      <p className="eyebrow text-accent">{eyebrow}</p>
      <h2 className="section-title mt-3 text-ink">{title}</h2>
      {children}
    </section>
  )
}

/** The sticky "On this page" list beside an article. */
export function ContentsAside({ label, items }: { label: string; items: readonly (readonly [id: string, title: string])[] }) {
  const list = (
    <ol className="mt-4">
      {items.map(([id, title], index) => (
        <li key={id} className="border-b border-line">
          <a href={`#${id}`} className="flex min-h-11 items-center gap-3 py-2 text-sm text-ink transition-colors duration-200 ease-out hover:text-accent">
            <span className="text-xs tabular-nums text-ink-muted">{String(index + 1).padStart(2, '0')}</span>
            <span>{title}</span>
          </a>
        </li>
      ))}
    </ol>
  )
  return (
    <aside className="lg:col-span-3 lg:col-start-10 lg:row-start-1" aria-label={label}>
      {/* On phones and tablets the list folds away, so the article starts on the first screen. */}
      <details className="group border-t border-line pt-2 lg:hidden">
        <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 [&::-webkit-details-marker]:hidden">
          <h2 className="eyebrow text-ink-muted">{label}</h2>
          <span aria-hidden="true" className="text-ink-muted transition-transform duration-200 ease-out group-open:rotate-180">▾</span>
        </summary>
        {list}
      </details>
      <div className="hidden border-t border-line pt-4 lg:sticky lg:top-24 lg:block">
        <h2 className="eyebrow text-ink-muted">{label}</h2>
        {list}
      </div>
    </aside>
  )
}
