import { inkLine, LINE } from '../../print/ink'
import { INK, PIGMENT, TINT } from '../../print/pigments'

/**
 * A water buffalo (con trâu) seen from the side, facing left (right when flipped),
 * with swept-back horns. `x` is its centre, `y` the ground; about 80 units tall at s = 1.
 */
export function Buffalo({ x, y, s = 1, flip = false, pale = false }: { x: number; y: number; s?: number; flip?: boolean; pale?: boolean }) {
  const hide = pale ? TINT.ink : PIGMENT.iron
  return (
    <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`}>
      {[-34, -18, 20, 34].map(lx => (
        <rect key={lx} x={lx - 4} y={-30} width={9} height={30} fill={hide} {...inkLine(pale, 2.2)} />
      ))}
      <path d="M-46,-34 C-48,-64 -20,-72 10,-70 C40,-70 54,-58 52,-36 C50,-24 40,-22 30,-24 L-36,-24 C-44,-24 -46,-28 -46,-34 Z" fill={hide} {...inkLine(pale, LINE)} />
      <path d="M50,-50 q12,6 10,26" stroke={pale ? TINT.ink : INK} strokeWidth={2} fill="none" />
      <path d="M-44,-58 C-58,-62 -70,-56 -72,-44 C-74,-34 -64,-30 -54,-32 C-48,-34 -44,-40 -44,-46 Z" fill={hide} {...inkLine(pale, LINE)} />
      <path d="M-56,-60 C-74,-74 -60,-88 -40,-80 C-54,-80 -58,-72 -50,-62 Z" fill={pale ? TINT.amber : PIGMENT.straw} {...inkLine(pale, 2)} />
      <circle cx={-60} cy={-50} r={2.2} fill={pale ? TINT.ink : PIGMENT.white} />
      <ellipse cx={-68} cy={-38} rx={3} ry={2} fill={pale ? TINT.ink : INK} />
    </g>
  )
}
