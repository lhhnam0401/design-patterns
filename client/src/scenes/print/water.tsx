import type { ReactNode } from 'react'
import { rng } from './geometry'
import { FAINT_LINE, inkLine } from './ink'
import { W } from './layout'
import { INK, PAPER_LIGHT, PIGMENT, TINT } from './pigments'

/**
 * Rivers, boats and the works that hold water back. Drawings that take `pale` are
 * participants without it (full pigment, heavy outline) and scenery with it.
 */

/** A band of river between `top` and `bottom`, with printed wave marks. Always scenery. */
export function River({ top, bottom, x0 = 0, x1 = W, seed = 5, color = TINT.blue }: {
  top: number; bottom: number; x0?: number; x1?: number; seed?: number; color?: string
}) {
  const r = rng(seed)
  const marks = Math.round((x1 - x0) / 70)
  return (
    <g>
      <rect x={x0} y={top} width={x1 - x0} height={bottom - top} fill={color} />
      <line x1={x0} y1={top} x2={x1} y2={top} {...FAINT_LINE} />
      <line x1={x0} y1={bottom} x2={x1} y2={bottom} {...FAINT_LINE} />
      <g fill="none" stroke={PAPER_LIGHT} strokeWidth={2} strokeLinecap="round" opacity={0.8}>
        {Array.from({ length: marks }, (_, i) => {
          const x = x0 + 20 + r() * (x1 - x0 - 60)
          const y = top + 8 + r() * Math.max(bottom - top - 16, 1)
          return <path key={i} d={`M${x.toFixed(1)},${y.toFixed(1)} q8,-6 16,0 q8,6 16,0`} />
        })}
      </g>
    </g>
  )
}

/** Short wave marks along a waterline, for water around a hull. Always scenery. */
export function Ripples({ x0, x1, y, color = TINT.blue }: { x0: number; x1: number; y: number; color?: string }) {
  const count = Math.max(1, Math.round((x1 - x0) / 34))
  const step = (x1 - x0) / count
  return (
    <path
      d={Array.from({ length: count }, (_, i) => `M${(x0 + i * step).toFixed(1)},${y} q${(step / 4).toFixed(1)},-5 ${(step / 2).toFixed(1)},0 q${(step / 4).toFixed(1)},5 ${(step / 2).toFixed(1)},0`).join(' ')}
      fill="none"
      stroke={color}
      strokeWidth={2.4}
      strokeLinecap="round"
    />
  )
}

/**
 * A small wooden ferry boat (đò) seen from the side. `x` is its centre, `y` the waterline;
 * `roof` adds the arched bamboo cover (mui). Children draw passengers or cargo on deck,
 * in plate coordinates.
 */
export function Boat({ x, y, w = 120, color, roof = true, pale = false, children }: {
  x: number; y: number; w?: number; color?: string; roof?: boolean; pale?: boolean; children?: ReactNode
}) {
  const half = w / 2
  const hull = color ?? (pale ? TINT.amber : PIGMENT.wood)
  const deck = y - 12
  return (
    <g>
      {children}
      {roof && (
        <path
          d={`M${x - half * 0.32},${deck} L${x - half * 0.32},${deck - 18} Q${x},${deck - 46} ${x + half * 0.32},${deck - 18} L${x + half * 0.32},${deck} Z`}
          fill={pale ? TINT.yellow : PIGMENT.straw}
          {...inkLine(pale, 2.4)}
          strokeLinejoin="round"
        />
      )}
      {roof && [-0.16, 0, 0.16].map(t => (
        <path key={t} d={`M${x + half * t},${deck - 2} L${x + half * t},${deck - 30 + Math.abs(t) * 40}`} stroke={pale ? TINT.ink : PIGMENT.strawDark} strokeWidth={1.4} />
      ))}
      <path
        d={`M${x - half - 6},${deck - 8} Q${x - half + 8},${y + 8} ${x},${y + 8} Q${x + half - 8},${y + 8} ${x + half + 6},${deck - 8} L${x + half - 6},${deck} L${x - half + 6},${deck} Z`}
        fill={hull}
        {...inkLine(pale, 2.8)}
        strokeLinejoin="round"
      />
      <path d={`M${x - half + 4},${deck + 4} Q${x},${deck + 9} ${x + half - 4},${deck + 4}`} stroke={pale ? TINT.ink : PIGMENT.woodDark} strokeWidth={2} fill="none" />
      {!pale && <path d={`M${x - half * 0.7},${y - 1} Q${x},${y + 5} ${x + half * 0.7},${y - 1}`} stroke={PIGMENT.yellow} strokeWidth={1.6} fill="none" />}
    </g>
  )
}

/**
 * A flat river ferry (phà) with railings and a pilot cabin. `x` is its left end,
 * `y` the waterline. Children draw the load on deck, in plate coordinates.
 */
export function Ferry({ x, y, w = 240, pale = false, children }: { x: number; y: number; w?: number; pale?: boolean; children?: ReactNode }) {
  const deck = y - 16
  return (
    <g>
      {children}
      <rect x={x + w - 58} y={deck - 46} width={44} height={46} fill={pale ? TINT.blue : PIGMENT.blue} {...inkLine(pale, 2.4)} />
      <rect x={x + w - 50} y={deck - 38} width={28} height={14} fill={PAPER_LIGHT} {...inkLine(pale, 1.6)} />
      <path d={`M${x + w - 62},${deck - 46} L${x + w - 10},${deck - 46} L${x + w - 18},${deck - 56} L${x + w - 54},${deck - 56} Z`} fill={pale ? TINT.red : PIGMENT.red} {...inkLine(pale, 2)} strokeLinejoin="round" />
      <path d={`M${x},${deck} L${x + 14},${y + 6} L${x + w - 10},${y + 6} L${x + w + 6},${deck} Z`} fill={pale ? TINT.ink : PIGMENT.iron} {...inkLine(pale, 2.8)} strokeLinejoin="round" />
      <rect x={x - 4} y={deck - 5} width={w + 12} height={6} fill={pale ? TINT.ink : PIGMENT.ironLight} {...inkLine(pale, 2)} />
      <g stroke={pale ? TINT.ink : INK} strokeWidth={pale ? 1.4 : 2}>
        <line x1={x + 2} y1={deck - 22} x2={x + w - 62} y2={deck - 22} />
        {Array.from({ length: Math.floor((w - 60) / 30) + 1 }, (_, i) => (
          <line key={i} x1={x + 2 + i * 30} y1={deck - 22} x2={x + 2 + i * 30} y2={deck - 5} />
        ))}
      </g>
      {!pale && <line x1={x + 18} y1={y - 3} x2={x + w - 14} y2={y - 3} stroke={PIGMENT.yellow} strokeWidth={2} />}
    </g>
  )
}

/** An earth dike seen from the side: a trapezoid of packed soil with grass along the top. `x` is its left foot, `y` the ground. */
export function Dike({ x, y, w, h = 44, pale = false }: { x: number; y: number; w: number; h?: number; pale?: boolean }) {
  const slope = h * 0.9
  return (
    <g>
      <path d={`M${x},${y} L${x + slope},${y - h} L${x + w - slope},${y - h} L${x + w},${y} Z`} fill={pale ? TINT.amber : PIGMENT.amber} {...inkLine(pale, 2.6)} strokeLinejoin="round" />
      <path d={`M${x + slope - 2},${y - h} L${x + w - slope + 2},${y - h}`} stroke={pale ? TINT.green : PIGMENT.leaf} strokeWidth={6} strokeLinecap="round" />
      {Array.from({ length: Math.floor((w - slope * 2) / 22) }, (_, i) => (
        <path key={i} d={`M${x + slope + 10 + i * 22},${y - h - 2} l-3,-7 M${x + slope + 10 + i * 22},${y - h - 2} l3,-8`} stroke={pale ? TINT.green : PIGMENT.leaf} strokeWidth={2} strokeLinecap="round" />
      ))}
      {[0.4, 0.7].map(t => (
        <path key={t} d={`M${x + slope * (1 - t)},${y - h * t} L${x + w - slope * (1 - t)},${y - h * t}`} stroke={INK} strokeOpacity={pale ? 0.2 : 0.3} strokeWidth={1.4} strokeDasharray="10 8" />
      ))}
    </g>
  )
}

/**
 * A sluice gate (cống) in a stone frame: the wooden gate is lowered (closed) or raised (open).
 * `x` is its centre, `y` the ground; water shows through the opening when it is open.
 */
export function SluiceGate({ x, y, w = 70, h = 84, open = false, pale = false }: {
  x: number; y: number; w?: number; h?: number; open?: boolean; pale?: boolean
}) {
  const left = x - w / 2
  const gateTop = open ? y - h - 8 : y - h * 0.62
  return (
    <g>
      <rect x={left + 10} y={y - h * 0.62} width={w - 20} height={h * 0.62} fill={pale ? TINT.blue : PIGMENT.blue} {...inkLine(pale, 2)} />
      <rect x={left + 10} y={gateTop} width={w - 20} height={h * 0.62} fill={pale ? TINT.amber : PIGMENT.wood} {...inkLine(pale, 2.4)} />
      {[0.25, 0.5, 0.75].map(t => (
        <line key={t} x1={left + 10} y1={gateTop + h * 0.62 * t} x2={left + w - 10} y2={gateTop + h * 0.62 * t} stroke={pale ? TINT.ink : PIGMENT.woodDark} strokeWidth={1.6} />
      ))}
      <rect x={left} y={y - h} width={12} height={h} fill={pale ? TINT.ink : PIGMENT.stone} {...inkLine(pale, 2.6)} />
      <rect x={left + w - 12} y={y - h} width={12} height={h} fill={pale ? TINT.ink : PIGMENT.stone} {...inkLine(pale, 2.6)} />
      <rect x={left - 6} y={y - h - 12} width={w + 12} height={12} rx={2} fill={pale ? TINT.ink : PIGMENT.stoneDark} {...inkLine(pale, 2.6)} />
      <circle cx={x} cy={y - h - 20} r={8} fill="none" stroke={pale ? TINT.ink : INK} strokeWidth={pale ? 1.4 : 2.4} />
      <line x1={x} y1={y - h - 12} x2={x} y2={gateTop} stroke={pale ? TINT.ink : INK} strokeWidth={2} />
    </g>
  )
}
