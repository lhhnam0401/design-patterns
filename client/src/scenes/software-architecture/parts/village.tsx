import { INK, PIGMENT, TINT } from '../../print/pigments'

/** An earthen rampart seen in cross-section, as at Cổ Loa. `x` is its crest, `y` the ground. Always scenery. */
export function Rampart({ x, y, w = 110, h = 64 }: { x: number; y: number; w?: number; h?: number }) {
  return (
    <g>
      <path d={`M${x - w / 2},${y} C${x - w / 4},${y - h} ${x + w / 4},${y - h} ${x + w / 2},${y} Z`} fill={TINT.amber} stroke={INK} strokeWidth={1.6} strokeOpacity={0.6} />
      {[-0.3, -0.1, 0.1, 0.3].map(t => (
        <path key={t} d={`M${x + w * t - 4},${y - h * (0.78 - Math.abs(t))} l4,-8 l4,8`} fill="none" stroke={TINT.green} strokeWidth={2.4} strokeLinecap="round" />
      ))}
    </g>
  )
}

/** A village festival drum (trống cái) on a wooden stand. `x` is its centre, `y` the ground. */
export function FestivalDrum({ x, y, r = 46 }: { x: number; y: number; r?: number }) {
  const cy = y - r - 26
  return (
    <g stroke={INK} strokeLinejoin="round">
      <path d={`M${x - r + 6},${y} L${x - r + 20},${cy} M${x + r - 6},${y} L${x + r - 20},${cy}`} stroke={PIGMENT.woodDark} strokeWidth={7} strokeLinecap="round" />
      <rect x={x - r * 0.7} y={cy - r} width={r * 1.4} height={r * 2} rx={r * 0.5} fill={PIGMENT.red} strokeWidth={3} />
      <ellipse cx={x - r * 0.7} cy={cy} rx={r * 0.32} ry={r} fill={PIGMENT.straw} strokeWidth={3} />
      <circle cx={x - r * 0.7} cy={cy} r={r * 0.42} fill="none" stroke={PIGMENT.redDark} strokeWidth={2} />
      {[-0.5, 0, 0.5].map(t => (
        <line key={t} x1={x - r * 0.3} y1={cy + r * t * 1.6} x2={x + r * 0.6} y2={cy + r * t * 1.6} stroke={PIGMENT.yellow} strokeWidth={2.4} />
      ))}
    </g>
  )
}

/** Printed sound arcs spreading to the right from `x, y`. Always scenery. */
export function SoundArcs({ x, y, count = 3, gap = 18 }: { x: number; y: number; count?: number; gap?: number }) {
  return (
    <g fill="none" stroke={TINT.ink} strokeWidth={3} strokeLinecap="round">
      {Array.from({ length: count }, (_, i) => {
        const r = 16 + i * gap
        return <path key={i} d={`M${x + r * 0.5},${y - r * 0.87} A${r},${r} 0 0 1 ${x + r * 0.5},${y + r * 0.87}`} />
      })}
    </g>
  )
}

/** A carried palanquin (kiệu) with a tiled canopy, poles at `y`. `x` is its centre. */
export function Palanquin({ x, y, w = 120 }: { x: number; y: number; w?: number }) {
  return (
    <g stroke={INK} strokeLinejoin="round">
      <rect x={x - w / 2 - 30} y={y - 4} width={w + 60} height={8} rx={3} fill={PIGMENT.red} strokeWidth={2.2} />
      <rect x={x - w / 4} y={y - 56} width={w / 2} height={52} fill={PIGMENT.yellow} strokeWidth={2.6} />
      <rect x={x - w / 4 + 8} y={y - 46} width={w / 2 - 16} height={30} fill={PIGMENT.red} strokeWidth={1.8} />
      <path d={`M${x - w / 3},${y - 56} Q${x},${y - 92} ${x + w / 3},${y - 56} Z`} fill={PIGMENT.red} strokeWidth={2.6} />
      <circle cx={x} cy={y - 84} r={5} fill={PIGMENT.yellow} strokeWidth={1.8} />
    </g>
  )
}

/** A small rope fence with slips of paper hanging from it, between `x0` and `x1` at height `y`. */
export function SlipLine({ x0, x1, y, count = 4, colors = [PIGMENT.white, PIGMENT.straw] }: { x0: number; x1: number; y: number; count?: number; colors?: string[] }) {
  const step = (x1 - x0) / (count + 1)
  return (
    <g stroke={INK} strokeLinejoin="round">
      <path d={`M${x0},${y} Q${(x0 + x1) / 2},${y + 14} ${x1},${y}`} fill="none" strokeWidth={1.8} />
      {Array.from({ length: count }, (_, i) => {
        const sx = x0 + step * (i + 1)
        return (
          <g key={i}>
            <rect x={sx - 9} y={y + 6} width={18} height={30} fill={colors[i % colors.length]} strokeWidth={1.6} />
            <line x1={sx - 5} y1={y + 16} x2={sx + 5} y2={y + 16} strokeWidth={1.2} />
            <line x1={sx - 5} y1={y + 24} x2={sx + 3} y2={y + 24} strokeWidth={1.2} />
          </g>
        )
      })}
    </g>
  )
}
