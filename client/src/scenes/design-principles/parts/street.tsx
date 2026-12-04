import { INK, PIGMENT, TINT } from '../../print/pigments'

/** Small street things shared by the principle plates. */

/** A low wooden stool (ghế đẩu) seen from the side. `x` is its centre, `y` the ground. */
export function Stool({ x, y, w = 40, h = 26, color = PIGMENT.red }: { x: number; y: number; w?: number; h?: number; color?: string }) {
  return (
    <g stroke={INK} strokeWidth={2.2} strokeLinejoin="round">
      <rect x={x - w / 2} y={y - h} width={w} height={6} fill={color} />
      <path d={`M${x - w / 2 + 4},${y - h + 6} L${x - w / 2 + 2},${y} M${x + w / 2 - 4},${y - h + 6} L${x + w / 2 - 2},${y}`} fill="none" />
    </g>
  )
}

/** A small handleless tea cup. `x` is its centre, `y` its foot. */
export function TeaCup({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-7,-12 L7,-12 L5,0 L-5,0 Z" fill={PIGMENT.white} stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
      <line x1={-6} y1={-8} x2={6} y2={-8} stroke={PIGMENT.blue} strokeWidth={1.4} />
      <path d="M0,-15 q-3,-5 0,-10" stroke={TINT.ink} strokeWidth={1.4} fill="none" />
    </g>
  )
}

/** A round clay teapot. `x` is its centre, `y` its foot. */
export function Teapot({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} stroke={INK} strokeWidth={1.8} strokeLinejoin="round">
      <path d="M12,-14 Q22,-18 24,-26" fill="none" strokeWidth={4} />
      <path d="M12,-14 Q22,-18 24,-26" fill="none" stroke={PIGMENT.amberDark} strokeWidth={2} />
      <ellipse cx={0} cy={-11} rx={14} ry={11} fill={PIGMENT.amberDark} />
      <rect x={-5} y={-25} width={10} height={4} rx={2} fill={PIGMENT.amber} />
      <path d="M-13,-16 Q-24,-12 -14,-5" fill="none" />
    </g>
  )
}

/** A bowl of food, rim up. `x` is its centre, `y` its foot. */
export function Bowl({ x, y, s = 1, fill = PIGMENT.amber }: { x: number; y: number; s?: number; fill?: string }) {
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-14,-12 L14,-12 Q12,0 0,0 Q-12,0 -14,-12 Z" fill={PIGMENT.white} stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />
      <ellipse cx={0} cy={-12} rx={14} ry={3} fill={fill} stroke={INK} strokeWidth={1.4} />
    </g>
  )
}
