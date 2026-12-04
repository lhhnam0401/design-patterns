import { INK, PIGMENT } from '../print/pigments'

/** A bundle of rice seedlings tied at the waist, held or waiting on a dike. `x, y` is its foot. */
export function Seedlings({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {[-6, -3, 0, 3, 6].map(dx => (
        <path key={dx} d={`M${dx * 0.5},0 L${dx},-24`} stroke={PIGMENT.leaf} strokeWidth={2.4} strokeLinecap="round" />
      ))}
      <rect x={-5} y={-10} width={10} height={4} fill={PIGMENT.straw} stroke={INK} strokeWidth={1.2} />
    </g>
  )
}
