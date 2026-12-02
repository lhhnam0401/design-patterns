import type { ReactNode } from 'react'
import { inkLine } from './ink'
import { INK, PAPER_LIGHT, PIGMENT, TINT } from './pigments'

/**
 * Things that carry news across a village: the crier's clapper, the ward loudspeaker,
 * the gong, and the travelling cinema. Drawings that take `pale` are participants
 * without it and scenery with it.
 */

/**
 * The crier's wooden clapper (mõ) with its striker, drawn in a Person's own coordinates:
 * pass it as the Person's child. `strike` adds the sound marks.
 */
export function Clapper({ strike = true }: { strike?: boolean }) {
  return (
    <g>
      <path d="M14,-62 Q34,-74 46,-60 Q50,-48 36,-44 Q20,-42 14,-52 Z" fill={PIGMENT.wood} stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
      <path d="M22,-54 Q32,-50 40,-55" stroke={INK} strokeWidth={2} fill="none" />
      <line x1={-14} y1={-62} x2={22} y2={-78} stroke={INK} strokeWidth={5} strokeLinecap="round" />
      <line x1={-14} y1={-62} x2={22} y2={-78} stroke={PIGMENT.wood} strokeWidth={2.6} strokeLinecap="round" />
      {strike && [0, 1, 2].map(i => (
        <path key={i} d={`M${54 + i * 7},${-70 + i * 2} q5,8 0,16`} stroke={PIGMENT.yellowDark} strokeWidth={2.4} fill="none" strokeLinecap="round" />
      ))}
    </g>
  )
}

/** A ward loudspeaker pole with horn speakers at the top. `x` is the foot of the pole, `y` the ground. */
export function Loudspeaker({ x, y, h = 170, horns = 2, sound = true, pale = false }: {
  x: number; y: number; h?: number; horns?: 1 | 2; sound?: boolean; pale?: boolean
}) {
  const top = y - h
  const horn = (dir: 1 | -1) => (
    <g key={dir}>
      <path d={`M${x + dir * 4},${top + 8} L${x + dir * 40},${top - 8} L${x + dir * 40},${top + 30} L${x + dir * 4},${top + 16} Z`} fill={pale ? TINT.ink : PIGMENT.steel} {...inkLine(pale, 2.4)} strokeLinejoin="round" />
      <ellipse cx={x + dir * 40} cy={top + 11} rx={5} ry={19} fill={pale ? TINT.ground : PIGMENT.ironLight} {...inkLine(pale, 2)} />
      {sound && !pale && [0, 1, 2].map(i => (
        <path key={i} d={`M${x + dir * (52 + i * 10)},${top - 4 - i * 4} q${dir * 8},${15 + i * 4} 0,${30 + i * 8}`} stroke={PIGMENT.yellowDark} strokeWidth={2.4} fill="none" strokeLinecap="round" />
      ))}
    </g>
  )
  return (
    <g>
      <rect x={x - 4} y={top} width={8} height={h} fill={pale ? TINT.ink : PIGMENT.stoneDark} {...inkLine(pale, 2)} />
      <rect x={x - 12} y={y - 8} width={24} height={8} fill={pale ? TINT.ink : PIGMENT.stone} {...inkLine(pale, 1.8)} />
      {horn(1)}
      {horns === 2 && horn(-1)}
      <rect x={x - 8} y={top + 2} width={16} height={20} rx={2} fill={pale ? TINT.ink : PIGMENT.iron} {...inkLine(pale, 2)} />
    </g>
  )
}

/** A bronze gong hanging in a wooden frame. `x` is its centre, `y` the ground. */
export function Gong({ x, y, r = 30, pale = false }: { x: number; y: number; r?: number; pale?: boolean }) {
  const frameTop = y - r * 2 - 50
  const cy = frameTop + r + 22
  return (
    <g>
      <rect x={x - r - 16} y={frameTop} width={8} height={y - frameTop} fill={pale ? TINT.ink : PIGMENT.woodDark} {...inkLine(pale, 2)} />
      <rect x={x + r + 8} y={frameTop} width={8} height={y - frameTop} fill={pale ? TINT.ink : PIGMENT.woodDark} {...inkLine(pale, 2)} />
      <rect x={x - r - 24} y={frameTop - 6} width={r * 2 + 48} height={10} rx={3} fill={pale ? TINT.red : PIGMENT.red} {...inkLine(pale, 2.2)} />
      <line x1={x - 8} y1={frameTop + 4} x2={x - 6} y2={cy - r + 2} stroke={INK} strokeWidth={1.6} />
      <line x1={x + 8} y1={frameTop + 4} x2={x + 6} y2={cy - r + 2} stroke={INK} strokeWidth={1.6} />
      <circle cx={x} cy={cy} r={r} fill={pale ? TINT.yellow : PIGMENT.bronze} {...inkLine(pale, 2.8)} />
      <circle cx={x} cy={cy} r={r * 0.62} fill="none" stroke={pale ? TINT.amber : PIGMENT.bronzeDark} strokeWidth={2} />
      <circle cx={x} cy={cy} r={r * 0.24} fill={pale ? TINT.amber : PIGMENT.yellow} {...inkLine(pale, 1.6)} />
    </g>
  )
}

/** A film projector on a tripod, with two reels. `x` is its centre, `y` the ground; it faces right (or left when flipped). */
export function Projector({ x, y, flip = false, beam = true, pale = false }: { x: number; y: number; flip?: boolean; beam?: boolean; pale?: boolean }) {
  return (
    <g transform={`translate(${x},${y}) scale(${flip ? -1 : 1},1)`}>
      <path d="M0,-60 L-22,0 M0,-60 L22,0 M0,-60 L0,0" stroke={pale ? TINT.ink : INK} strokeWidth={pale ? 1.6 : 3} />
      <rect x={-22} y={-86} width={44} height={28} rx={4} fill={pale ? TINT.ink : PIGMENT.iron} {...inkLine(pale, 2.4)} />
      <rect x={22} y={-80} width={14} height={14} fill={pale ? TINT.ink : PIGMENT.ironLight} {...inkLine(pale, 2)} />
      {[-12, 14].map(cx => (
        <g key={cx}>
          <circle cx={cx} cy={-104} r={15} fill={pale ? TINT.ground : PIGMENT.ironLight} {...inkLine(pale, 2.4)} />
          <circle cx={cx} cy={-104} r={5} fill={pale ? TINT.ink : PIGMENT.iron} />
          {[0, 1, 2].map(k => {
            const a = (Math.PI * 2 * k) / 3
            return <line key={k} x1={cx} y1={-104} x2={cx + Math.cos(a) * 12} y2={-104 + Math.sin(a) * 12} stroke={pale ? TINT.ink : INK} strokeWidth={1.4} />
          })}
        </g>
      ))}
      {beam && !pale && <path d="M36,-80 L120,-110 M36,-66 L120,-40" stroke={PIGMENT.yellow} strokeWidth={2} strokeDasharray="6 6" />}
    </g>
  )
}

/** An outdoor film screen of white cloth between two bamboo poles. `x` is its centre, `y` the ground; children draw the picture. */
export function FilmScreen({ x, y, w = 150, h = 96, lift = 60, pale = false, children }: {
  x: number; y: number; w?: number; h?: number; lift?: number; pale?: boolean; children?: ReactNode
}) {
  const top = y - lift - h
  return (
    <g>
      {[-1, 1].map(s => (
        <line key={s} x1={x + s * (w / 2 + 6)} y1={y} x2={x + s * (w / 2 + 6)} y2={top - 14} stroke={pale ? TINT.green : PIGMENT.leaf} strokeWidth={6} strokeLinecap="round" />
      ))}
      <rect x={x - w / 2} y={top} width={w} height={h} fill={PAPER_LIGHT} {...inkLine(pale, 2.6)} />
      {children}
      <rect x={x - w / 2} y={top} width={w} height={8} fill={pale ? TINT.ink : INK} opacity={0.85} />
      <rect x={x - w / 2} y={top + h - 8} width={w} height={8} fill={pale ? TINT.ink : INK} opacity={0.85} />
    </g>
  )
}
