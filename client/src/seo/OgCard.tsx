import type { ReactNode } from 'react'
import { INK, PAPER, PAPER_LIGHT, PAPER_SHADE, PIGMENT } from '../scenes/print/pigments'
import { OG_HEIGHT, OG_WIDTH } from './pageMeta'

const DISPLAY = 'var(--font-display)'
const SANS = 'var(--font-sans)'

/** The red seal used as the site mark, drawn without text so it renders the same everywhere. */
export function Seal({ size }: { size: number }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" style={{ display: 'block', flex: 'none' }}>
      <rect x="2" y="2" width="60" height="60" rx="8" fill={PIGMENT.red} />
      <rect x="8" y="8" width="48" height="48" rx="4" fill="none" stroke={PAPER_LIGHT} strokeWidth="3" />
      <rect x="16" y="17" width="14" height="12" rx="2" fill={PAPER_LIGHT} />
      <rect x="34" y="35" width="14" height="12" rx="2" fill={PAPER_LIGHT} />
      <path d="M23 29v12h11" fill="none" stroke={PAPER_LIGHT} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="44" cy="23" r="5" fill="none" stroke={PAPER_LIGHT} strokeWidth="3" />
    </svg>
  )
}

interface Props {
  /** Small line above the title, e.g. the collection or group. */
  eyebrow: string
  title: string
  /** Shown after the eyebrow in a lighter tone, e.g. the English name on Vietnamese cards. */
  aside?: string
  site: string
  /** The art: one plate. */
  children: ReactNode
}

/** A 1200×630 link-preview card: the plate on điệp paper, with the page title printed beneath it. */
export default function OgCard({ eyebrow, title, aside, site, children }: Props) {
  return (
    <div
      style={{
        width: OG_WIDTH,
        height: OG_HEIGHT,
        boxSizing: 'border-box',
        padding: '28px 40px 30px',
        background: PAPER,
        color: INK,
        display: 'flex',
        flexDirection: 'column',
        gap: 22,
        overflow: 'hidden',
      }}
    >
      {/* The plate takes the full height and keeps its proportions; the frame hugs it. */}
      <style>{'.og-art > svg { width: auto !important; height: 100% !important; }'}</style>
      <div style={{ flex: '1 1 auto', minHeight: 0, display: 'flex', justifyContent: 'center' }}>
        <div className="og-art" style={{ height: '100%', display: 'flex', border: `3px solid ${INK}`, background: PAPER_LIGHT }}>
          {children}
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 24, borderTop: `2px solid ${PAPER_SHADE}`, paddingTop: 16 }}>
        <div style={{ flex: '1 1 auto', minWidth: 0 }}>
          <div style={{ fontFamily: SANS, fontSize: 20, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: PIGMENT.red, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {eyebrow}
            {aside && <span style={{ color: PIGMENT.amber }}> · {aside}</span>}
          </div>
          <div style={{ fontFamily: DISPLAY, fontSize: title.length > 26 ? 40 : 48, fontWeight: 600, lineHeight: 1.1, letterSpacing: '-0.02em', marginTop: 6, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {title}
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flex: 'none' }}>
          <span style={{ fontFamily: DISPLAY, fontSize: 24, fontWeight: 600 }}>{site}</span>
          <Seal size={44} />
        </div>
      </div>
    </div>
  )
}

/**
 * A title page in place of a plate, for a collection whose plates are not drawn yet: its number,
 * its name and its groups, printed in the plate's proportions so the card keeps its layout.
 */
export function TitlePlate({ folio, title, lines }: { folio: string; title: string; lines: string[] }) {
  const W = 960
  const H = 440
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox={`0 0 ${W} ${H}`} width={W} height={H} aria-hidden="true">
      <rect width={W} height={H} fill={PAPER_LIGHT} />
      <rect x="18" y="18" width={W - 36} height={H - 36} fill="none" stroke={INK} strokeWidth="3" />
      <rect x="30" y="30" width={W - 60} height={H - 60} fill="none" stroke={INK} strokeWidth="1.5" />
      <text x="72" y="196" fill={PIGMENT.red} style={{ fontFamily: DISPLAY, fontSize: 150, fontWeight: 600 }}>{folio}</text>
      <text x="72" y="270" fill={INK} style={{ fontFamily: DISPLAY, fontSize: 44, fontWeight: 600, letterSpacing: '-0.02em' }}>{title}</text>
      <line x1="72" x2={W - 72} y1="300" y2="300" stroke={PAPER_SHADE} strokeWidth="2" />
      {lines.map((line, index) => (
        <text key={line} x="72" y={340 + index * 30} fill={PIGMENT.green} style={{ fontFamily: SANS, fontSize: 22, fontWeight: 600 }}>
          {`${String(index + 1).padStart(2, '0')}  ${line}`}
        </text>
      ))}
    </svg>
  )
}
