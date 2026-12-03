import { FAINT_LINE } from '../print/ink'
import { INK, PAPER_LIGHT, PIGMENT, TINT } from '../print/pigments'

/** A canal cut into the ground line, seen from the side, from `x0` to `x1`. Always scenery. */
export function Canal({ x0, x1, y, depth = 60 }: { x0: number; x1: number; y: number; depth?: number }) {
  return (
    <g>
      <path d={`M${x0 - 18},${y} Q${x0},${y + depth * 0.2} ${x0 + 10},${y + depth} L${x1 - 10},${y + depth} Q${x1},${y + depth * 0.2} ${x1 + 18},${y} Z`} fill={TINT.blue} {...FAINT_LINE} />
      <g fill="none" stroke={PAPER_LIGHT} strokeWidth={2} strokeLinecap="round" opacity={0.85}>
        {[0.2, 0.5, 0.78].map((t, i) => (
          <path key={t} d={`M${x0 + (x1 - x0) * t - 16},${y + 16 + (i % 2) * 18} q8,-6 16,0 q8,6 16,0`} />
        ))}
      </g>
    </g>
  )
}

const pole = (x1: number, y1: number, x2: number, y2: number, w: number, key?: string) => (
  <g key={key}>
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={INK} strokeWidth={w + 4} strokeLinecap="round" />
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={PIGMENT.straw} strokeWidth={w} strokeLinecap="round" />
  </g>
)

/**
 * A cầu khỉ: one bamboo pole across the canal on crossed stakes, with a thin rail to hold.
 * `x0`–`x1` is the pole, `y` its height, `rail` the height of the handrail.
 */
export function MonkeyBridge({ x0, x1, y, rail, base }: { x0: number; x1: number; y: number; rail: number; base: number }) {
  const third = (x1 - x0) / 3
  const stakes = [x0 + third, x1 - third]
  return (
    <g>
      {stakes.map(sx => (
        <g key={sx}>
          {pole(sx - 26, base, sx + 8, rail - 8, 5, 'a')}
          {pole(sx + 26, base, sx - 8, rail - 8, 5, 'b')}
          <path d={`M${sx - 6},${y - 4} l12,8 M${sx + 6},${y - 4} l-12,8`} stroke={PIGMENT.woodDark} strokeWidth={2.4} />
        </g>
      ))}
      {pole(x0 + 14, rail, x1 - 14, rail, 3)}
      {pole(x0, y, x1, y, 8)}
      {[0.12, 0.3, 0.5, 0.7, 0.88].map(t => (
        <line key={t} x1={x0 + (x1 - x0) * t} y1={y - 5} x2={x0 + (x1 - x0) * t} y2={y + 5} stroke={PIGMENT.strawDark} strokeWidth={2} />
      ))}
    </g>
  )
}

/** The post at the bridge head with the hook for its one wooden key. `x` is the post, `y` the ground. */
export function KeyPost({ x, y, h = 150 }: { x: number; y: number; h?: number }) {
  const top = y - h
  return (
    <g>
      <rect x={x - 5} y={top} width={10} height={h} fill={PIGMENT.woodDark} stroke={INK} strokeWidth={2.4} />
      <path d={`M${x - 14},${top} L${x + 14},${top} L${x + 10},${top - 10} L${x - 10},${top - 10} Z`} fill={PIGMENT.tile} stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />
      <rect x={x - 18} y={top + 18} width={36} height={30} rx={3} fill={PAPER_LIGHT} stroke={INK} strokeWidth={2.2} />
      <circle cx={x} cy={top + 33} r={8} fill="none" stroke={PIGMENT.red} strokeWidth={2.4} strokeDasharray="3 3" />
      <path d={`M${x},${top + 22} l0,6 q0,4 4,4`} stroke={INK} strokeWidth={2.4} fill="none" strokeLinecap="round" />
    </g>
  )
}

/** The bridge's one red wooden key token on a cord. `x, y` is its centre. */
export function BridgeKey({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path d={`M${x},${y - 18} q-6,-8 0,-14`} stroke={PIGMENT.redDark} strokeWidth={2} fill="none" />
      <rect x={x - 8} y={y - 16} width={16} height={30} rx={4} fill={PIGMENT.red} stroke={INK} strokeWidth={2.2} />
      <circle cx={x} cy={y - 9} r={2.6} fill={PAPER_LIGHT} stroke={INK} strokeWidth={1.2} />
      <line x1={x - 4} y1={y + 2} x2={x + 4} y2={y + 2} stroke={PIGMENT.yellow} strokeWidth={2} />
      <line x1={x - 4} y1={y + 7} x2={x + 4} y2={y + 7} stroke={PIGMENT.yellow} strokeWidth={2} />
    </g>
  )
}
