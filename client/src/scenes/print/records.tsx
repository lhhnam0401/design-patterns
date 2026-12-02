import type { ReactNode } from 'react'
import { inkLine } from './ink'
import { INK, PAPER_LIGHT, PAPER_SHADE, PIGMENT, TINT } from './pigments'

/**
 * Registers, seals and boards: the paperwork of a village. Drawings that take `pale`
 * are participants without it and scenery with it.
 */

/** An open bound register with ruled pages. `x` is its centre, `y` the bottom of the pages. */
export function Ledger({ x, y, w = 76, h = 48, rows = 4, struck, pale = false }: {
  x: number; y: number; w?: number; h?: number; rows?: number; struck?: number; pale?: boolean
}) {
  const top = y - h
  const rule = pale ? TINT.ink : PIGMENT.woodDark
  return (
    <g>
      <path d={`M${x - w / 2 - 4},${y + 4} L${x + w / 2 + 4},${y + 4} L${x + w / 2 + 4},${top + 2} L${x - w / 2 - 4},${top + 2} Z`} fill={pale ? TINT.red : PIGMENT.redDark} {...inkLine(pale, 2.2)} />
      <path d={`M${x},${top + 4} Q${x - w / 4},${top - 4} ${x - w / 2},${top} L${x - w / 2},${y} Q${x - w / 4},${y - 6} ${x},${y} Z`} fill={PAPER_LIGHT} {...inkLine(pale, 2.2)} strokeLinejoin="round" />
      <path d={`M${x},${top + 4} Q${x + w / 4},${top - 4} ${x + w / 2},${top} L${x + w / 2},${y} Q${x + w / 4},${y - 6} ${x},${y} Z`} fill={PAPER_LIGHT} {...inkLine(pale, 2.2)} strokeLinejoin="round" />
      {Array.from({ length: rows }, (_, i) => {
        const ly = top + 10 + ((h - 16) * i) / Math.max(rows - 1, 1)
        return (
          <g key={i}>
            <line x1={x - w / 2 + 6} y1={ly} x2={x - 6} y2={ly} stroke={rule} strokeWidth={1.6} strokeLinecap="round" />
            <line x1={x + 6} y1={ly} x2={x + w / 2 - 6} y2={ly} stroke={rule} strokeWidth={1.6} strokeLinecap="round" />
            {struck === i && <line x1={x - w / 2 + 3} y1={ly + 3} x2={x + w / 2 - 3} y2={ly - 3} stroke={pale ? TINT.red : PIGMENT.red} strokeWidth={2.6} strokeLinecap="round" />}
          </g>
        )
      })}
    </g>
  )
}

/** A carved seal stamp (con dấu) standing on its red face. `x` is its centre, `y` the table. */
export function SealStamp({ x, y, s = 1, pale = false }: { x: number; y: number; s?: number; pale?: boolean }) {
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-14} y={-12} width={28} height={12} fill={pale ? TINT.red : PIGMENT.red} {...inkLine(pale, 2.2)} />
      <path d="M-10,-12 L-7,-30 L7,-30 L10,-12 Z" fill={pale ? TINT.amber : PIGMENT.wood} {...inkLine(pale, 2.2)} strokeLinejoin="round" />
      <circle cx={0} cy={-36} r={8} fill={pale ? TINT.yellow : PIGMENT.yellow} {...inkLine(pale, 2)} />
    </g>
  )
}

/** The red square a seal leaves on paper. `x, y` is its centre. */
export function SealMark({ x, y, size = 16, pale = false }: { x: number; y: number; size?: number; pale?: boolean }) {
  const h = size / 2
  return (
    <g>
      <rect x={x - h} y={y - h} width={size} height={size} fill={pale ? TINT.red : PIGMENT.red} stroke={pale ? TINT.red : PIGMENT.redDark} strokeWidth={1.4} />
      <path d={`M${x - h + 4},${y - h + 4} L${x + h - 4},${y - h + 4} M${x},${y - h + 4} L${x},${y + h - 4} M${x - h + 4},${y + h - 4} L${x + h - 4},${y + h - 4}`} stroke={PAPER_LIGHT} strokeWidth={1.6} />
    </g>
  )
}

/** A wooden tally token (thẻ bài) on a cord. `x` is its centre, `y` its bottom. */
export function Tally({ x, y, w = 20, h = 52, color, pale = false }: { x: number; y: number; w?: number; h?: number; color?: string; pale?: boolean }) {
  const top = y - h
  return (
    <g>
      <path d={`M${x},${top - 12} Q${x - 6},${top - 4} ${x},${top + 4}`} stroke={pale ? TINT.red : PIGMENT.red} strokeWidth={2} fill="none" />
      <path d={`M${x - w / 2},${top + 6} Q${x},${top - 4} ${x + w / 2},${top + 6} L${x + w / 2},${y} L${x - w / 2},${y} Z`} fill={color ?? (pale ? TINT.yellow : PIGMENT.yellow)} {...inkLine(pale, 2.2)} strokeLinejoin="round" />
      <circle cx={x} cy={top + 6} r={2.6} fill={PAPER_LIGHT} {...inkLine(pale, 1.2)} />
      {[0.35, 0.55, 0.75].map(t => (
        <line key={t} x1={x - w / 2 + 5} y1={top + h * t} x2={x + w / 2 - 5} y2={top + h * t} stroke={pale ? TINT.ink : PIGMENT.yellowDark} strokeWidth={2} />
      ))}
    </g>
  )
}

/** A stone stele carried on a turtle's back, as at the Temple of Literature. `x` is its centre, `y` the ground. */
export function Stele({ x, y, w = 58, h = 92, lines = 4, pale = false }: {
  x: number; y: number; w?: number; h?: number; lines?: number; pale?: boolean
}) {
  const shell = 18
  const top = y - shell - h
  const stone = pale ? TINT.ink : PIGMENT.stone
  return (
    <g>
      <path d={`M${x - w / 2 - 16},${y} Q${x - w / 2 - 14},${y - shell - 6} ${x},${y - shell - 8} Q${x + w / 2 + 14},${y - shell - 6} ${x + w / 2 + 16},${y} Z`} fill={pale ? TINT.green : PIGMENT.stoneDark} {...inkLine(pale, 2.4)} strokeLinejoin="round" />
      <path d={`M${x + w / 2 + 14},${y - 8} q14,-2 16,-12 q-10,-4 -18,4`} fill={pale ? TINT.green : PIGMENT.stoneDark} {...inkLine(pale, 2)} strokeLinejoin="round" />
      {[-0.25, 0.25].map(t => (
        <path key={t} d={`M${x + (w + 30) * t - 10},${y - 4} q10,-10 20,0`} stroke={INK} strokeOpacity={pale ? 0.25 : 0.5} strokeWidth={1.4} fill="none" />
      ))}
      <path d={`M${x - w / 2},${y - shell} L${x - w / 2},${top + 14} Q${x},${top - 10} ${x + w / 2},${top + 14} L${x + w / 2},${y - shell} Z`} fill={stone} {...inkLine(pale, 2.6)} strokeLinejoin="round" />
      <path d={`M${x - w / 2 + 6},${top + 16} Q${x},${top - 2} ${x + w / 2 - 6},${top + 16}`} stroke={pale ? TINT.ink : PIGMENT.stoneDark} strokeWidth={1.6} fill="none" />
      {Array.from({ length: lines }, (_, i) => {
        const lx = x - w / 2 + 10 + ((w - 20) * i) / Math.max(lines - 1, 1)
        return <line key={i} x1={lx} y1={top + 26} x2={lx} y2={y - shell - 10} stroke={pale ? TINT.ink : INK} strokeOpacity={pale ? 0.4 : 0.55} strokeWidth={2.2} strokeDasharray="5 3" />
      })}
    </g>
  )
}

/**
 * A village notice board under a little tiled roof, with paper notices pinned on it.
 * `x` is its centre, `y` the ground. Children draw on the board, in plate coordinates.
 */
export function NoticeBoard({ x, y, w = 150, h = 92, notes = 3, legs = 46, pale = false, children }: {
  x: number; y: number; w?: number; h?: number; notes?: number; legs?: number; pale?: boolean; children?: ReactNode
}) {
  const left = x - w / 2
  const top = y - legs - h
  return (
    <g>
      <rect x={left + 10} y={top} width={8} height={h + legs} fill={pale ? TINT.ink : PIGMENT.woodDark} {...inkLine(pale, 2)} />
      <rect x={left + w - 18} y={top} width={8} height={h + legs} fill={pale ? TINT.ink : PIGMENT.woodDark} {...inkLine(pale, 2)} />
      <rect x={left} y={top + 8} width={w} height={h - 8} fill={pale ? TINT.amber : PIGMENT.wood} {...inkLine(pale, 2.8)} />
      <rect x={left + 6} y={top + 14} width={w - 12} height={h - 20} fill={pale ? TINT.ground : PIGMENT.amberDark} />
      {Array.from({ length: notes }, (_, i) => {
        const nw = (w - 24) / notes - 6
        const nx = left + 12 + i * (nw + 6) + 3
        const ny = top + 20 + (i % 2) * 6
        return (
          <g key={i} transform={`rotate(${i % 2 ? 3 : -3} ${nx + nw / 2} ${ny + 20})`}>
            <rect x={nx} y={ny} width={nw} height={h - 40} fill={PAPER_LIGHT} {...inkLine(pale, 1.6)} />
            {[0, 1, 2].map(k => (
              <line key={k} x1={nx + 5} y1={ny + 9 + k * 8} x2={nx + nw - 5} y2={ny + 9 + k * 8} stroke={INK} strokeOpacity={pale ? 0.25 : 0.55} strokeWidth={1.4} />
            ))}
            <circle cx={nx + nw / 2} cy={ny + 3} r={2.4} fill={pale ? TINT.red : PIGMENT.red} />
          </g>
        )
      })}
      {children}
      <path d={`M${left - 14},${top + 10} Q${left - 4},${top + 12} ${left + 4},${top} L${left + w - 4},${top} Q${left + w + 4},${top + 12} ${left + w + 14},${top + 10} L${left + w - 10},${top - 12} L${left + 10},${top - 12} Z`} fill={pale ? TINT.red : PIGMENT.tile} {...inkLine(pale, 2.4)} strokeLinejoin="round" />
    </g>
  )
}

/**
 * A herbal medicine cabinet: a grid of small drawers with labels and knobs.
 * `x` is its left side, `y` the floor; `open` pulls one drawer out by [column, row].
 */
export function DrawerCabinet({ x, y, w = 150, h = 170, cols = 4, rows = 5, open, pale = false }: {
  x: number; y: number; w?: number; h?: number; cols?: number; rows?: number; open?: readonly [number, number]; pale?: boolean
}) {
  const top = y - h
  const cw = (w - 16) / cols
  const ch = (h - 24) / rows
  return (
    <g>
      <rect x={x} y={top} width={w} height={h} fill={pale ? TINT.amber : PIGMENT.woodDark} {...inkLine(pale, 2.8)} />
      <rect x={x - 6} y={top - 8} width={w + 12} height={10} rx={2} fill={pale ? TINT.amber : PIGMENT.wood} {...inkLine(pale, 2.2)} />
      {Array.from({ length: rows }, (_, r) =>
        Array.from({ length: cols }, (_, c) => {
          const isOpen = open && open[0] === c && open[1] === r
          const dx = x + 8 + c * cw
          const dy = top + 8 + r * ch
          return (
            <g key={`${r}-${c}`} transform={isOpen ? `translate(${cw * 0.18},${ch * 0.12})` : undefined}>
              <rect x={dx + 2} y={dy + 2} width={cw - 4} height={ch - 4} fill={pale ? TINT.ground : PIGMENT.wood} {...inkLine(pale, 1.6)} />
              <rect x={dx + cw / 2 - 8} y={dy + 6} width={16} height={8} fill={PAPER_LIGHT} {...inkLine(pale, 1)} />
              <circle cx={dx + cw / 2} cy={dy + ch - 10} r={2.6} fill={pale ? TINT.yellow : PIGMENT.yellow} {...inkLine(pale, 1)} />
            </g>
          )
        }),
      )}
      <rect x={x + 8} y={y - 12} width={w - 16} height={8} fill={pale ? TINT.ink : PIGMENT.amberDark} />
    </g>
  )
}

/** A lacquered chest (tráp) with a gold band. `x` is its centre, `y` the ground. */
export function Chest({ x, y, w = 72, h = 44, color, open = false, pale = false }: {
  x: number; y: number; w?: number; h?: number; color?: string; open?: boolean; pale?: boolean
}) {
  const body = color ?? (pale ? TINT.red : PIGMENT.red)
  const left = x - w / 2
  const lid = 12
  return (
    <g>
      <rect x={left} y={y - h + lid} width={w} height={h - lid} rx={3} fill={body} {...inkLine(pale, 2.6)} />
      <line x1={left + 4} y1={y - (h - lid) / 2} x2={left + w - 4} y2={y - (h - lid) / 2} stroke={pale ? TINT.yellow : PIGMENT.yellow} strokeWidth={2.4} />
      {open ? (
        <path d={`M${left},${y - h + lid} L${left + 8},${y - h - 14} L${left + w + 8},${y - h - 14} L${left + w},${y - h + lid} Z`} fill={body} {...inkLine(pale, 2.4)} strokeLinejoin="round" />
      ) : (
        <rect x={left - 4} y={y - h} width={w + 8} height={lid} rx={3} fill={body} {...inkLine(pale, 2.6)} />
      )}
      <rect x={x - 6} y={y - h + lid - 2} width={12} height={10} fill={pale ? TINT.yellow : PIGMENT.yellow} {...inkLine(pale, 1.4)} />
    </g>
  )
}

/** A folded official dispatch (công văn) with a red seal. `x, y` is its centre. */
export function Dispatch({ x, y, w = 40, h = 26, rotate = 0, pale = false }: { x: number; y: number; w?: number; h?: number; rotate?: number; pale?: boolean }) {
  return (
    <g transform={`rotate(${rotate} ${x} ${y})`}>
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} fill={PAPER_LIGHT} {...inkLine(pale, 2)} />
      <path d={`M${x - w / 2},${y - h / 2} L${x},${y + 2} L${x + w / 2},${y - h / 2}`} fill="none" {...inkLine(pale, 1.6)} />
      <rect x={x - 5} y={y - 3} width={10} height={10} fill={pale ? TINT.red : PIGMENT.red} {...inkLine(pale, 1)} />
    </g>
  )
}

/** A red lucky-money envelope (bao lì xì) with a gold mark. `x, y` is its centre. */
export function RedEnvelope({ x, y, s = 1, rotate = 0, pale = false }: { x: number; y: number; s?: number; rotate?: number; pale?: boolean }) {
  return (
    <g transform={`translate(${x},${y}) rotate(${rotate}) scale(${s})`}>
      <rect x={-12} y={-18} width={24} height={36} rx={2} fill={pale ? TINT.red : PIGMENT.red} {...inkLine(pale, 2)} />
      <path d="M-12,-18 L0,-8 L12,-18" fill="none" stroke={pale ? TINT.yellow : PIGMENT.yellow} strokeWidth={1.6} />
      <circle cx={0} cy={4} r={6} fill={pale ? TINT.yellow : PIGMENT.yellow} {...inkLine(pale, 1.2)} />
    </g>
  )
}

/** A stack of round coins. `x` is its centre, `y` the table; `count` coins high. */
export function CoinStack({ x, y, count = 4, pale = false }: { x: number; y: number; count?: number; pale?: boolean }) {
  return (
    <g>
      {Array.from({ length: count }, (_, i) => (
        <g key={i}>
          <rect x={x - 12} y={y - 6 * (i + 1)} width={24} height={6} fill={pale ? TINT.yellow : PIGMENT.yellow} {...inkLine(pale, 1.4)} />
        </g>
      ))}
      <ellipse cx={x} cy={y - 6 * count} rx={12} ry={3.5} fill={pale ? TINT.yellow : PIGMENT.yellow} {...inkLine(pale, 1.4)} />
      <rect x={x - 2.5} y={y - 6 * count - 2} width={5} height={4} fill={pale ? TINT.ink : PIGMENT.yellowDark} />
    </g>
  )
}

/** A wooden abacus. `x` is its left side, `y` its bottom. */
export function Abacus({ x, y, w = 96, h = 60, pale = false }: { x: number; y: number; w?: number; h?: number; pale?: boolean }) {
  const top = y - h
  const rods = 6
  return (
    <g>
      <rect x={x} y={top} width={w} height={h} rx={3} fill={pale ? TINT.ground : PAPER_SHADE} stroke={pale ? TINT.ink : PIGMENT.woodDark} strokeWidth={pale ? 3 : 6} />
      <line x1={x} y1={top + h * 0.32} x2={x + w} y2={top + h * 0.32} stroke={pale ? TINT.ink : PIGMENT.woodDark} strokeWidth={3} />
      {Array.from({ length: rods }, (_, i) => {
        const rx = x + ((i + 1) * w) / (rods + 1)
        return (
          <g key={i}>
            <line x1={rx} y1={top + 3} x2={rx} y2={y - 3} stroke={INK} strokeOpacity={pale ? 0.3 : 0.7} strokeWidth={1.2} />
            <ellipse cx={rx} cy={top + (i % 2 ? 10 : 15)} rx={6} ry={4} fill={pale ? TINT.red : PIGMENT.red} {...inkLine(pale, 1)} />
            {[0, 1, 2].map(k => (
              <ellipse key={k} cx={rx} cy={y - 10 - k * 8 - (i % 3 === 0 ? 6 : 0)} rx={6} ry={4} fill={pale ? TINT.amber : PIGMENT.amber} {...inkLine(pale, 1)} />
            ))}
          </g>
        )
      })}
    </g>
  )
}
