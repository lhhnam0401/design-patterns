import { INK, PIGMENT } from '../print/pigments'

/** The temple's big bronze key on a red cord. `x, y` is the top of the cord. */
export function TempleKey({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M0,0 L0,10" stroke={PIGMENT.red} strokeWidth={2.4} />
      <circle cx={0} cy={18} r={8} fill="none" stroke={INK} strokeWidth={6} />
      <circle cx={0} cy={18} r={8} fill="none" stroke={PIGMENT.bronze} strokeWidth={3} />
      <rect x={-3} y={25} width={6} height={30} fill={PIGMENT.bronze} stroke={INK} strokeWidth={2} />
      <path d="M3,44 l8,0 l0,5 l-8,0 M3,51 l6,0 l0,4 l-6,0" fill={PIGMENT.bronze} stroke={INK} strokeWidth={1.6} />
    </g>
  )
}

/** The heavy wooden bar that holds the temple doors, set aside once the gate is open. `x` is its left end, `y` the ground. */
export function DoorBar({ x, y, w = 90 }: { x: number; y: number; w?: number }) {
  return (
    <g transform={`rotate(-14 ${x} ${y})`}>
      <rect x={x} y={y - 12} width={w} height={12} rx={3} fill={PIGMENT.wood} stroke={INK} strokeWidth={2.4} />
      <line x1={x + 12} y1={y - 6} x2={x + w - 12} y2={y - 6} stroke={PIGMENT.woodDark} strokeWidth={1.6} />
    </g>
  )
}
