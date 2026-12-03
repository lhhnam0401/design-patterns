import { Tally } from '../print/records'
import { INK, PAPER_LIGHT, PIGMENT, TINT } from '../print/pigments'

/** A calligraphy brush held point down. `x, y` is the tip. */
export function Brush({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-3} y={-48} width={6} height={36} rx={2} fill={PIGMENT.redDark} stroke={INK} strokeWidth={1.8} />
      <path d="M-4,-12 L4,-12 Q5,-4 0,0 Q-5,-4 -4,-12 Z" fill={INK} />
      <rect x={-4} y={-52} width={8} height={5} rx={1.5} fill={PIGMENT.yellow} stroke={INK} strokeWidth={1.4} />
    </g>
  )
}

/**
 * The rack by the register that keeps the custom: reading tallies on the left, any number
 * of which may be out, and the one brush on the right. `x` is its centre, `y` the floor.
 */
export function LockRack({ x, y, top, tallies, out }: { x: number; y: number; top: number; tallies: number; out: number }) {
  const w = 60 + tallies * 24 + 40
  const left = x - w / 2
  return (
    <g>
      {[left + 6, left + w - 14].map(px => (
        <rect key={px} x={px} y={top} width={8} height={y - top} fill={PIGMENT.woodDark} stroke={INK} strokeWidth={2.2} />
      ))}
      <rect x={left - 6} y={top - 6} width={w + 12} height={12} rx={3} fill={PIGMENT.red} stroke={INK} strokeWidth={2.6} />
      <rect x={left + 10} y={top + 6} width={w - 20} height={80} fill={TINT.amber} stroke={INK} strokeWidth={1.6} />
      {Array.from({ length: tallies }, (_, i) => {
        const tx = left + 30 + i * 24
        return i < out
          ? <rect key={i} x={tx - 8} y={top + 26} width={16} height={40} rx={3} fill="none" stroke={PIGMENT.yellowDark} strokeWidth={1.6} strokeDasharray="3 3" />
          : <Tally key={i} x={tx} y={top + 66} w={16} h={40} />
      })}
      <line x1={left + w - 46} y1={top + 8} x2={left + w - 46} y2={top + 84} stroke={INK} strokeWidth={1.4} strokeOpacity={0.5} />
      <Brush x={left + w - 28} y={top + 76} s={1.2} />
      <rect x={left + 14} y={y - 40} width={w - 28} height={8} fill={PIGMENT.wood} stroke={INK} strokeWidth={1.8} />
      <rect x={left + w - 40} y={y - 56} width={22} height={16} rx={3} fill={PAPER_LIGHT} stroke={INK} strokeWidth={1.8} />
      <ellipse cx={left + w - 29} cy={y - 52} rx={7} ry={2.5} fill={INK} />
    </g>
  )
}
