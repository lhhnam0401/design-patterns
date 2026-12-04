import type { ReactNode } from 'react'
import { inkLine } from '../../print/ink'
import { INK, PAPER_LIGHT, PIGMENT } from '../../print/pigments'

/**
 * Drawings shared by several System Design plates: boards people write, notch or chalk on.
 * Coordinates follow the print kit: `x` is the centre, `y` the ground unless said otherwise.
 */

/** Tally marks in fives (four strokes and a slash), starting at `x, y` (top-left), `h` tall. */
export function Tallies({ x, y, count, h = 16, color = INK }: { x: number; y: number; count: number; h?: number; color?: string }) {
  const marks: ReactNode[] = []
  for (let i = 0; i < count; i++) {
    const group = Math.floor(i / 5)
    const k = i % 5
    const gx = x + group * 26
    if (k < 4) marks.push(<line key={i} x1={gx + k * 5} y1={y} x2={gx + k * 5} y2={y + h} />)
    else marks.push(<line key={i} x1={gx - 3} y1={y + h - 2} x2={gx + 18} y2={y + 2} />)
  }
  return <g stroke={color} strokeWidth={2} strokeLinecap="round">{marks}</g>
}

/**
 * A plank board on two legs: a dark face to chalk on (`face`) inside a wooden frame.
 * `x` is its centre, `y` the ground; children draw on the face, in plate coordinates.
 * The face spans x − w/2 + 8 … x + w/2 − 8 and y − legs − h + 8 … y − legs − 8.
 */
export function PlankBoard({ x, y, w = 140, h = 90, legs = 50, face = PIGMENT.greenDark, pale = false, children }: {
  x: number; y: number; w?: number; h?: number; legs?: number; face?: string; pale?: boolean; children?: ReactNode
}) {
  const left = x - w / 2
  const top = y - legs - h
  return (
    <g>
      {[left + 14, left + w - 22].map(lx => (
        <rect key={lx} x={lx} y={top + h - 6} width={8} height={legs + 6} fill={PIGMENT.woodDark} {...inkLine(pale, 2)} />
      ))}
      <rect x={left} y={top} width={w} height={h} rx={3} fill={PIGMENT.wood} {...inkLine(pale, 2.8)} />
      <rect x={left + 8} y={top + 8} width={w - 16} height={h - 16} fill={face} {...inkLine(pale, 1.6)} />
      {children}
    </g>
  )
}

/** A small paper slip or ticket stub. `x, y` is its centre. */
export function Slip({ x, y, w = 16, h = 22, rotate = 0, mark = PIGMENT.red }: { x: number; y: number; w?: number; h?: number; rotate?: number; mark?: string }) {
  return (
    <g transform={`rotate(${rotate} ${x} ${y})`}>
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} fill={PAPER_LIGHT} stroke={INK} strokeWidth={1.6} />
      <line x1={x - w / 2 + 3} y1={y - h / 2 + 6} x2={x + w / 2 - 3} y2={y - h / 2 + 6} stroke={mark} strokeWidth={2} />
      <line x1={x - w / 2 + 3} y1={y + 2} x2={x + w / 2 - 5} y2={y + 2} stroke={INK} strokeOpacity={0.5} strokeWidth={1.2} />
    </g>
  )
}
