import { INK, PIGMENT } from '../print/pigments'

/** A row of clipped tea bushes, `x0`–`x1` along the ground line `y`. */
export function TeaRow({ x0, x1, y, h = 34 }: { x0: number; x1: number; y: number; h?: number }) {
  const count = Math.max(2, Math.round((x1 - x0) / 46))
  const step = (x1 - x0) / count
  return (
    <g>
      {Array.from({ length: count }, (_, i) => {
        const cx = x0 + step * (i + 0.5)
        return (
          <g key={i}>
            <path
              d={`M${cx - step / 2 - 2},${y} Q${cx - step / 2},${y - h} ${cx},${y - h - 4} Q${cx + step / 2},${y - h} ${cx + step / 2 + 2},${y} Z`}
              fill={PIGMENT.green}
              stroke={INK}
              strokeWidth={2}
              strokeLinejoin="round"
            />
            <path d={`M${cx - 8},${y - h + 6} q4,-5 8,0 q4,-5 8,0`} stroke={PIGMENT.leaf} strokeWidth={2} fill="none" />
          </g>
        )
      })}
    </g>
  )
}

/** A bundle of fresh tea leaves, held or lying in a basket. */
export function Bundle({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={0} cy={0} rx={11} ry={6} fill={PIGMENT.leaf} stroke={INK} strokeWidth={1.6} />
      <path d="M-6,-1 q6,-6 12,0" stroke={PIGMENT.greenDark} strokeWidth={1.4} fill="none" />
    </g>
  )
}
