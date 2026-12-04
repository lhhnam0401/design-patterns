import { INK, PIGMENT } from '../../print/pigments'

/** A noodle bowl with a blue rim, seen from the side. `x` is its centre, `y` the table. */
export function Bowl({ x, y, w = 34, steam = false }: { x: number; y: number; w?: number; steam?: boolean }) {
  const h = w * 0.45
  return (
    <g stroke={INK} strokeLinejoin="round">
      {steam && [-8, 4].map(dx => (
        <path key={dx} d={`M${x + dx},${y - h - 6} q-5,-8 0,-14 q5,-6 0,-14`} fill="none" strokeWidth={1.6} opacity={0.5} />
      ))}
      <path d={`M${x - w / 2},${y - h} Q${x},${y + 4} ${x + w / 2},${y - h} Z`} fill={PIGMENT.white} strokeWidth={2.2} />
      <line x1={x - w / 2 + 3} y1={y - h + 4} x2={x + w / 2 - 3} y2={y - h + 4} stroke={PIGMENT.blue} strokeWidth={2.4} />
      <ellipse cx={x} cy={y - h} rx={w / 2} ry={3.4} fill={PIGMENT.straw} strokeWidth={1.8} />
    </g>
  )
}

/** A wooden counter (quầy) with a plank front. `x` is its centre, `y` the floor. */
export function Counter({ x, y, w = 160, h = 56, color = PIGMENT.wood }: { x: number; y: number; w?: number; h?: number; color?: string }) {
  return (
    <g stroke={INK} strokeLinejoin="round">
      <rect x={x - w / 2} y={y - h} width={w} height={h} fill={color} strokeWidth={2.6} />
      <rect x={x - w / 2 - 6} y={y - h - 8} width={w + 12} height={10} fill={PIGMENT.woodDark} strokeWidth={2.4} />
      {Array.from({ length: Math.max(1, Math.floor(w / 40)) }, (_, i) => (
        <line key={i} x1={x - w / 2 + (i + 1) * (w / (Math.floor(w / 40) + 1))} y1={y - h + 4} x2={x - w / 2 + (i + 1) * (w / (Math.floor(w / 40) + 1))} y2={y - 4} strokeWidth={1.4} opacity={0.6} />
      ))}
    </g>
  )
}
