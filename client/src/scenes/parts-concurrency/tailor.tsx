import { INK, PAPER_LIGHT, PIGMENT } from '../print/pigments'

/** An áo dài on a hanger: high collar, long sleeves and the two long flaps. `x, y` is the hanger hook. */
export function AoDai({ x, y, color, trim = PIGMENT.yellow }: { x: number; y: number; color: string; trim?: string }) {
  return (
    <g transform={`translate(${x},${y})`}>
      <path d="M0,0 q0,-8 6,-8" stroke={INK} strokeWidth={2} fill="none" strokeLinecap="round" />
      <path d="M-30,14 L0,4 L30,14" stroke={PIGMENT.woodDark} strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path
        d="M-8,8 L8,8 L26,16 L40,78 L30,80 L20,36 L18,70 L28,160 L4,160 L0,80 L-4,160 L-28,160 L-18,70 L-20,36 L-30,80 L-40,78 L-26,16 Z"
        fill={color}
        stroke={INK}
        strokeWidth={2.6}
        strokeLinejoin="round"
      />
      <path d="M-8,8 L-8,0 L8,0 L8,8" fill={color} stroke={INK} strokeWidth={2} />
      <path d="M8,10 Q14,30 18,40" stroke={trim} strokeWidth={2.4} fill="none" />
      {[24, 36, 48].map(cy => <circle key={cy} cx={12 + (cy - 24) / 4} cy={cy} r={2} fill={trim} />)}
    </g>
  )
}

/** A small numbered paper ticket. `x, y` is its centre. */
export function Ticket({ x, y, rotate = 0, s = 1 }: { x: number; y: number; rotate?: number; s?: number }) {
  return (
    <g transform={`translate(${x},${y}) rotate(${rotate}) scale(${s})`}>
      <rect x={-14} y={-10} width={28} height={20} rx={2} fill={PAPER_LIGHT} stroke={INK} strokeWidth={2} />
      <rect x={-14} y={-10} width={8} height={20} fill={PIGMENT.red} stroke={INK} strokeWidth={1.4} />
      <line x1={-2} y1={-3} x2={10} y2={-3} stroke={INK} strokeWidth={1.6} />
      <line x1={-2} y1={3} x2={7} y2={3} stroke={INK} strokeWidth={1.6} />
    </g>
  )
}

/** A bolt of cloth lying on its side. `x` is its left end, `y` the surface it lies on. */
export function ClothBolt({ x, y, w = 60, color }: { x: number; y: number; w?: number; color: string }) {
  return (
    <g>
      <rect x={x} y={y - 18} width={w} height={18} rx={4} fill={color} stroke={INK} strokeWidth={2.2} />
      <ellipse cx={x + w} cy={y - 9} rx={5} ry={9} fill={color} stroke={INK} strokeWidth={2} />
      <circle cx={x + w} cy={y - 9} r={2.2} fill={INK} />
    </g>
  )
}

/** The rack where finished dresses wait for their tickets. `x0`–`x1` are its posts, `y` the floor, `bar` the rail height. */
export function DressRack({ x0, x1, y, bar }: { x0: number; x1: number; y: number; bar: number }) {
  return (
    <g>
      {[x0, x1].map(px => (
        <g key={px}>
          <rect x={px - 4} y={bar} width={8} height={y - bar} fill={PIGMENT.woodDark} stroke={INK} strokeWidth={2.2} />
          <path d={`M${px - 20},${y} L${px + 20},${y} L${px + 14},${y - 8} L${px - 14},${y - 8} Z`} fill={PIGMENT.wood} stroke={INK} strokeWidth={2} />
        </g>
      ))}
      <line x1={x0 - 10} y1={bar} x2={x1 + 10} y2={bar} stroke={INK} strokeWidth={8} strokeLinecap="round" />
      <line x1={x0 - 10} y1={bar} x2={x1 + 10} y2={bar} stroke={PIGMENT.wood} strokeWidth={4} strokeLinecap="round" />
    </g>
  )
}
