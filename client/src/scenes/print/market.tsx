import type { ReactNode } from 'react'
import { inkLine } from './ink'
import { INK, PAPER_LIGHT, PIGMENT, TINT } from './pigments'

/**
 * Market things. Drawings that take `pale` are participants without it and scenery with it.
 */

/**
 * A market stall (sạp): a low counter under a cloth awning on two poles. `x` is its centre,
 * `y` the ground; children draw the goods, in plate coordinates, on the counter top at `y - 34`.
 */
export function Stall({ x, y, w = 140, h = 104, awning, pale = false, children }: {
  x: number; y: number; w?: number; h?: number; awning?: string; pale?: boolean; children?: ReactNode
}) {
  const left = x - w / 2
  const cloth = awning ?? (pale ? TINT.red : PIGMENT.red)
  const top = y - h
  const stripes = 5
  return (
    <g>
      <rect x={left + 6} y={top + 6} width={6} height={h - 6} fill={pale ? TINT.ink : PIGMENT.woodDark} {...inkLine(pale, 1.8)} />
      <rect x={left + w - 12} y={top + 6} width={6} height={h - 6} fill={pale ? TINT.ink : PIGMENT.woodDark} {...inkLine(pale, 1.8)} />
      <rect x={left + 2} y={y - 34} width={w - 4} height={34} fill={pale ? TINT.amber : PIGMENT.wood} {...inkLine(pale, 2.6)} />
      <line x1={left + 6} y1={y - 26} x2={left + w - 6} y2={y - 26} stroke={pale ? TINT.ink : PIGMENT.woodDark} strokeWidth={2} />
      {children}
      <path
        d={`M${left - 10},${top + 20} L${left + 6},${top} L${left + w - 6},${top} L${left + w + 10},${top + 20} Z`}
        fill={cloth}
        {...inkLine(pale, 2.6)}
        strokeLinejoin="round"
      />
      {Array.from({ length: stripes - 1 }, (_, i) => {
        const t = (i + 1) / stripes
        return <line key={i} x1={left + 6 + (w - 12) * t} y1={top} x2={left - 10 + (w + 20) * t} y2={top + 20} stroke={pale ? TINT.yellow : PIGMENT.yellow} strokeWidth={3} />
      })}
      <path
        d={Array.from({ length: stripes }, (_, i) => {
          const sx = left - 10 + ((w + 20) * i) / stripes
          const step = (w + 20) / stripes
          return `${i ? 'L' : 'M'}${sx},${top + 20} Q${sx + step / 2},${top + 30} ${sx + step},${top + 20}`
        }).join(' ')}
        fill={cloth}
        {...inkLine(pale, 2)}
      />
    </g>
  )
}

/**
 * A tied sack of grain with a paper tag. `x` is its centre, `y` the ground; about 56 units tall at s = 1.
 * `tag` colours the label's band so sacks of different kinds read apart.
 */
export function Sack({ x, y, s = 1, color, tag, pale = false }: { x: number; y: number; s?: number; color?: string; tag?: string; pale?: boolean }) {
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-22,0 Q-28,-30 -14,-44 L-8,-50 L8,-50 L14,-44 Q28,-30 22,0 Z" fill={color ?? (pale ? TINT.amber : PIGMENT.straw)} {...inkLine(pale, 2.4)} strokeLinejoin="round" />
      <path d="M-10,-50 L-14,-58 L-4,-54 L0,-60 L4,-54 L14,-58 L10,-50" fill={color ?? (pale ? TINT.amber : PIGMENT.straw)} {...inkLine(pale, 2)} strokeLinejoin="round" />
      <line x1={-11} y1={-48} x2={11} y2={-48} stroke={pale ? TINT.ink : PIGMENT.woodDark} strokeWidth={3} />
      <rect x={-10} y={-34} width={20} height={20} fill={PAPER_LIGHT} {...inkLine(pale, 1.6)} />
      <rect x={-10} y={-34} width={20} height={6} fill={tag ?? (pale ? TINT.red : PIGMENT.red)} />
      <line x1={-6} y1={-22} x2={6} y2={-22} stroke={INK} strokeOpacity={pale ? 0.3 : 0.7} strokeWidth={1.4} />
      <line x1={-6} y1={-18} x2={3} y2={-18} stroke={INK} strokeOpacity={pale ? 0.3 : 0.7} strokeWidth={1.4} />
    </g>
  )
}

/** A round woven basket (thúng), filled with `fill`. `x` is its centre, `y` the ground. */
export function Basket({ x, y, w = 48, fill, pale = false }: { x: number; y: number; w?: number; fill?: string; pale?: boolean }) {
  const h = w * 0.5
  return (
    <g>
      <ellipse cx={x} cy={y - h} rx={w / 2 - 2} ry={6} fill={fill ?? (pale ? TINT.yellow : PIGMENT.yellow)} {...inkLine(pale, 1.6)} />
      <path d={`M${x - w / 2},${y - h} Q${x - w / 2 + 2},${y} ${x},${y} Q${x + w / 2 - 2},${y} ${x + w / 2},${y - h} Q${x},${y - h + 8} ${x - w / 2},${y - h} Z`} fill={pale ? TINT.amber : PIGMENT.strawDark} {...inkLine(pale, 2.4)} strokeLinejoin="round" />
      {[0.35, 0.65].map(t => (
        <path key={t} d={`M${x - w / 2 + 3},${y - h * (1 - t)} Q${x},${y - h * (1 - t) + 6} ${x + w / 2 - 3},${y - h * (1 - t)}`} stroke={pale ? TINT.ink : PIGMENT.amberDark} strokeWidth={1.4} fill="none" />
      ))}
    </g>
  )
}

/**
 * A shoulder pole with a load at each end, drawn in a Person's own coordinates
 * (pass it as the Person's child): baskets of `fill`, or water buckets.
 */
export function ShoulderLoad({ span = 36, load = 'basket', fill }: { span?: number; load?: 'basket' | 'bucket'; fill?: string }) {
  const color = fill ?? (load === 'bucket' ? PIGMENT.yellow : PIGMENT.leaf)
  return (
    <g>
      <line x1={-span} y1={-70} x2={span} y2={-70} stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <line x1={-span} y1={-70} x2={span} y2={-70} stroke={PIGMENT.wood} strokeWidth={3} strokeLinecap="round" />
      {[-span + 4, span - 4].map(bx => (
        <g key={bx}>
          <path d={`M${bx - 8},-70 L${bx - 11},-40 M${bx + 8},-70 L${bx + 11},-40`} stroke={INK} strokeWidth={1.4} />
          {load === 'bucket' ? (
            <path d={`M${bx - 13},-40 L${bx + 13},-40 L${bx + 9},-22 L${bx - 9},-22 Z`} fill={color} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
          ) : (
            <g>
              <ellipse cx={bx} cy={-40} rx={13} ry={4} fill={color} stroke={INK} strokeWidth={1.4} />
              <path d={`M${bx - 13},-40 Q${bx - 12},-22 ${bx},-22 Q${bx + 12},-22 ${bx + 13},-40 Q${bx},-36 ${bx - 13},-40 Z`} fill={PIGMENT.strawDark} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
            </g>
          )}
        </g>
      ))}
    </g>
  )
}
