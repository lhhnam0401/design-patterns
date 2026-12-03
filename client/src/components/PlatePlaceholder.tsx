/** Stands in for a pattern's Đông Hồ plate until it is drawn: its number and example title, framed like a print. */
export default function PlatePlaceholder({ folio, caption }: { folio: string; caption: string }) {
  return (
    <div className="flex h-full w-full p-3" aria-hidden="true">
      <div className="flex flex-1 flex-col items-center justify-center gap-2 border-4 border-double border-line-strong px-4 text-center">
        <span className="font-display text-[2.5rem] leading-none tabular-nums text-accent">{folio}</span>
        <span className="max-w-[32ch] text-xs leading-snug text-ink-muted">{caption}</span>
      </div>
    </div>
  )
}
