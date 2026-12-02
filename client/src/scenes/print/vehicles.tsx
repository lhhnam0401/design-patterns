import type { ReactNode } from 'react'
import { inkLine } from './ink'
import { INK, PAPER_LIGHT, PIGMENT, TINT } from './pigments'

/** Wheels and hooves. Drawings that take `pale` are participants without it and scenery with it. */

function Wheel({ cx, cy, r, pale, spokes = 6 }: { cx: number; cy: number; r: number; pale: boolean; spokes?: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={pale ? TINT.ground : PIGMENT.iron} {...inkLine(pale, 2.4)} />
      <circle cx={cx} cy={cy} r={r * 0.62} fill={pale ? TINT.ground : PAPER_LIGHT} {...inkLine(pale, 1.4)} />
      {Array.from({ length: spokes }, (_, i) => {
        const a = (Math.PI * i) / spokes
        return <line key={i} x1={cx - Math.cos(a) * r * 0.62} y1={cy - Math.sin(a) * r * 0.62} x2={cx + Math.cos(a) * r * 0.62} y2={cy + Math.sin(a) * r * 0.62} stroke={pale ? TINT.ink : INK} strokeWidth={1.2} />
      })}
      <circle cx={cx} cy={cy} r={3} fill={pale ? TINT.ink : PIGMENT.ironLight} />
    </g>
  )
}

/** A motorbike seen from the side, facing right (left when flipped). `x` is its centre, `y` the ground. */
export function Motorbike({ x, y, s = 1, color, flip = false, pale = false }: {
  x: number; y: number; s?: number; color?: string; flip?: boolean; pale?: boolean
}) {
  const body = color ?? (pale ? TINT.red : PIGMENT.red)
  return (
    <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`}>
      <Wheel cx={-30} cy={-14} r={14} pale={pale} />
      <Wheel cx={32} cy={-14} r={14} pale={pale} />
      <path d="M-30,-14 L-8,-30 L18,-30 L32,-14" stroke={pale ? TINT.ink : INK} strokeWidth={3} fill="none" strokeLinejoin="round" />
      <path d="M-38,-34 Q-36,-46 -20,-46 L6,-46 Q12,-40 8,-32 L-26,-28 Q-36,-28 -38,-34 Z" fill={body} {...inkLine(pale, 2.4)} strokeLinejoin="round" />
      <path d="M-30,-48 L2,-48 Q4,-54 -2,-56 L-26,-56 Q-32,-54 -30,-48 Z" fill={pale ? TINT.ink : INK} />
      <path d="M8,-32 L22,-58 L18,-60" stroke={pale ? TINT.ink : INK} strokeWidth={3.4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M14,-46 Q30,-46 36,-28 L32,-24 Q26,-38 12,-38 Z" fill={body} {...inkLine(pale, 2)} strokeLinejoin="round" />
      <circle cx={26} cy={-58} r={4.5} fill={pale ? TINT.yellow : PIGMENT.yellow} {...inkLine(pale, 1.4)} />
      <line x1={14} y1={-62} x2={28} y2={-64} stroke={pale ? TINT.ink : INK} strokeWidth={3} strokeLinecap="round" />
    </g>
  )
}

/**
 * A steam train seen from the side: a locomotive at the right and `cars` carriages behind it.
 * `x` is the back of the last carriage, `y` the rail. Children draw at the windows, in plate coordinates.
 */
export function Train({ x, y, cars = 2, carW = 120, pale = false, children }: {
  x: number; y: number; cars?: number; carW?: number; pale?: boolean; children?: ReactNode
}) {
  const carH = 58
  const loco = x + cars * (carW + 8)
  return (
    <g>
      <line x1={x - 20} y1={y + 2} x2={loco + 140} y2={y + 2} stroke={pale ? TINT.ink : PIGMENT.stoneDark} strokeWidth={3} />
      {Array.from({ length: cars }, (_, i) => {
        const cx = x + i * (carW + 8)
        return (
          <g key={i}>
            <rect x={cx} y={y - 14 - carH} width={carW} height={carH} rx={4} fill={pale ? TINT.green : PIGMENT.green} {...inkLine(pale, 2.6)} />
            <rect x={cx - 4} y={y - 18 - carH} width={carW + 8} height={8} rx={3} fill={pale ? TINT.ink : PIGMENT.greenDark} {...inkLine(pale, 2)} />
            {Array.from({ length: 4 }, (_, k) => (
              <rect key={k} x={cx + 10 + k * ((carW - 20) / 4)} y={y - carH} width={(carW - 20) / 4 - 8} height={20} fill={PAPER_LIGHT} {...inkLine(pale, 1.6)} />
            ))}
            <line x1={cx + 4} y1={y - 24} x2={cx + carW - 4} y2={y - 24} stroke={pale ? TINT.yellow : PIGMENT.yellow} strokeWidth={2} />
            <Wheel cx={cx + 22} cy={y - 8} r={9} pale={pale} spokes={3} />
            <Wheel cx={cx + carW - 22} cy={y - 8} r={9} pale={pale} spokes={3} />
            {i < cars - 1 && <line x1={cx + carW} y1={y - 22} x2={cx + carW + 8} y2={y - 22} stroke={pale ? TINT.ink : INK} strokeWidth={3} />}
          </g>
        )
      })}
      <line x1={loco - 8} y1={y - 22} x2={loco} y2={y - 22} stroke={pale ? TINT.ink : INK} strokeWidth={3} />
      <rect x={loco} y={y - 14 - 70} width={44} height={70} rx={3} fill={pale ? TINT.red : PIGMENT.redDark} {...inkLine(pale, 2.6)} />
      <rect x={loco + 8} y={y - 76} width={26} height={20} fill={PAPER_LIGHT} {...inkLine(pale, 1.6)} />
      <rect x={loco + 44} y={y - 14 - 46} width={80} height={46} rx={20} fill={pale ? TINT.ink : PIGMENT.iron} {...inkLine(pale, 2.6)} />
      <rect x={loco + 92} y={y - 14 - 72} width={16} height={28} fill={pale ? TINT.ink : PIGMENT.iron} {...inkLine(pale, 2.2)} />
      <path d={`M${loco + 124},${y - 14} L${loco + 140},${y} L${loco + 120},${y}`} fill={pale ? TINT.red : PIGMENT.red} {...inkLine(pale, 2)} />
      <circle cx={loco + 126} cy={y - 40} r={6} fill={pale ? TINT.yellow : PIGMENT.yellow} {...inkLine(pale, 1.6)} />
      {[loco + 22, loco + 66, loco + 104].map(cx => <Wheel key={cx} cx={cx} cy={y - 12} r={12} pale={pale} />)}
      {!pale && [0, 1, 2].map(i => (
        <circle key={i} cx={loco + 100 - i * 16} cy={y - 100 - i * 12} r={8 + i * 3} fill={PAPER_LIGHT} stroke={INK} strokeOpacity={0.4} strokeWidth={1.4} />
      ))}
      {children}
    </g>
  )
}

/** A horse seen from the side, facing right (left when flipped). `x` is its centre, `y` the ground; about 100 units tall at s = 1. */
export function Horse({ x, y, s = 1, color, flip = false, pale = false, children }: {
  x: number; y: number; s?: number; color?: string; flip?: boolean; pale?: boolean; children?: ReactNode
}) {
  const coat = color ?? (pale ? TINT.amber : PIGMENT.amber)
  const leg = (lx: number, bend: number) => (
    <path key={lx} d={`M${lx},-50 L${lx + bend},-24 L${lx},0`} stroke={pale ? TINT.ink : INK} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  )
  const legFill = (lx: number, bend: number) => (
    <path key={`f${lx}`} d={`M${lx},-50 L${lx + bend},-24 L${lx},0`} stroke={coat} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  )
  return (
    <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`}>
      {[leg(-30, -4), leg(-20, 4), leg(22, -4), leg(32, 4)]}
      {[legFill(-30, -4), legFill(-20, 4), legFill(22, -4), legFill(32, 4)]}
      <path d="M-44,-58 Q-60,-50 -58,-28 Q-52,-40 -44,-46 Z" fill={pale ? TINT.ink : INK} />
      <path d="M-44,-46 Q-46,-74 -20,-74 L24,-74 Q40,-74 44,-60 Q44,-44 30,-42 L-30,-42 Q-42,-40 -44,-46 Z" fill={coat} {...inkLine(pale, 2.6)} strokeLinejoin="round" />
      <path d="M30,-70 L44,-100 Q50,-110 60,-104 L70,-84 Q72,-76 64,-76 L52,-82 L46,-62 Z" fill={coat} {...inkLine(pale, 2.6)} strokeLinejoin="round" />
      <path d="M30,-72 Q34,-92 46,-104 L42,-108 Q28,-96 24,-74 Z" fill={pale ? TINT.ink : INK} />
      <circle cx={56} cy={-96} r={2.2} fill={INK} />
      <path d="M-14,-74 Q0,-84 14,-74 L14,-60 L-14,-60 Z" fill={pale ? TINT.red : PIGMENT.red} {...inkLine(pale, 2)} />
      <rect x={-16} y={-62} width={32} height={6} fill={pale ? TINT.yellow : PIGMENT.yellow} {...inkLine(pale, 1.2)} />
      {children}
    </g>
  )
}

/** A two-wheeled hand cart loaded with goods, shafts to the right (left when flipped). `x` is its centre, `y` the ground. */
export function Cart({ x, y, w = 96, load, flip = false, pale = false }: { x: number; y: number; w?: number; load?: string; flip?: boolean; pale?: boolean }) {
  return (
    <g transform={`translate(${x},${y}) scale(${flip ? -1 : 1},1)`}>
      <line x1={w / 2 - 6} y1={-34} x2={w / 2 + 40} y2={-30} stroke={pale ? TINT.ink : INK} strokeWidth={5} strokeLinecap="round" />
      <line x1={w / 2 - 6} y1={-34} x2={w / 2 + 40} y2={-30} stroke={pale ? TINT.amber : PIGMENT.wood} strokeWidth={2.6} strokeLinecap="round" />
      <path d={`M${-w / 2 + 10},-60 Q0,-86 ${w / 2 - 10},-60 Z`} fill={load ?? (pale ? TINT.yellow : PIGMENT.straw)} {...inkLine(pale, 2.2)} strokeLinejoin="round" />
      <rect x={-w / 2} y={-60} width={w} height={26} fill={pale ? TINT.amber : PIGMENT.wood} {...inkLine(pale, 2.6)} />
      {[0.25, 0.5, 0.75].map(t => (
        <line key={t} x1={-w / 2 + w * t} y1={-60} x2={-w / 2 + w * t} y2={-34} stroke={pale ? TINT.ink : PIGMENT.woodDark} strokeWidth={1.6} />
      ))}
      <Wheel cx={0} cy={-20} r={20} pale={pale} spokes={4} />
    </g>
  )
}
