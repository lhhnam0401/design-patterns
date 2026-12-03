import { INK, PAPER_LIGHT, PIGMENT, TINT } from '../print/pigments'

/** A round wooden feast tray (mâm) on short legs, laid on a mat. `x` is its centre, `y` the floor. */
export function FeastTray({ x, y, w = 220, h = 34 }: { x: number; y: number; w?: number; h?: number }) {
  const top = y - h
  return (
    <g>
      <rect x={x - w / 2 - 50} y={y - 4} width={w + 100} height={10} rx={3} fill={TINT.yellow} stroke={INK} strokeWidth={1.6} />
      {[-0.36, 0.36].map(t => (
        <rect key={t} x={x + w * t - 6} y={top + 6} width={12} height={h - 6} fill={PIGMENT.woodDark} stroke={INK} strokeWidth={2} />
      ))}
      <ellipse cx={x} cy={top + 8} rx={w / 2} ry={12} fill={PIGMENT.redDark} stroke={INK} strokeWidth={2.6} />
      <ellipse cx={x} cy={top + 2} rx={w / 2} ry={12} fill={PIGMENT.red} stroke={INK} strokeWidth={2.6} />
      <ellipse cx={x} cy={top + 2} rx={w / 2 - 10} ry={8} fill="none" stroke={PIGMENT.yellow} strokeWidth={1.6} />
    </g>
  )
}

/** A small rice bowl. `x, y` is the centre of its rim. */
export function RiceBowl({ x, y, filled = true }: { x: number; y: number; filled?: boolean }) {
  return (
    <g>
      <path d={`M${x - 14},${y} Q${x - 12},${y + 14} ${x},${y + 15} Q${x + 12},${y + 14} ${x + 14},${y} Z`} fill={PAPER_LIGHT} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <line x1={x - 10} y1={y + 6} x2={x + 10} y2={y + 6} stroke={PIGMENT.blue} strokeWidth={1.6} />
      {filled && <ellipse cx={x} cy={y} rx={13} ry={5} fill={PAPER_LIGHT} stroke={INK} strokeWidth={1.4} />}
    </g>
  )
}

/** The bamboo chopstick tube with `pairs` pairs standing in it, untouched. `x` is its centre, `y` the tray. */
export function ChopstickTube({ x, y, pairs = 4 }: { x: number; y: number; pairs?: number }) {
  const h = 46
  return (
    <g>
      {Array.from({ length: pairs }, (_, i) => {
        const dx = (i - (pairs - 1) / 2) * 7
        return (
          <g key={i}>
            <line x1={x + dx - 1.5} y1={y - h + 6} x2={x + dx * 1.6 - 1.5} y2={y - h - 34} stroke={INK} strokeWidth={4} strokeLinecap="round" />
            <line x1={x + dx - 1.5} y1={y - h + 6} x2={x + dx * 1.6 - 1.5} y2={y - h - 34} stroke={PIGMENT.yellow} strokeWidth={1.8} strokeLinecap="round" />
            <line x1={x + dx + 1.5} y1={y - h + 6} x2={x + dx * 1.6 + 3} y2={y - h - 32} stroke={INK} strokeWidth={4} strokeLinecap="round" />
            <line x1={x + dx + 1.5} y1={y - h + 6} x2={x + dx * 1.6 + 3} y2={y - h - 32} stroke={PIGMENT.yellow} strokeWidth={1.8} strokeLinecap="round" />
          </g>
        )
      })}
      <rect x={x - 17} y={y - h} width={34} height={h} rx={4} fill={PIGMENT.green} stroke={INK} strokeWidth={2.6} />
      {[0.3, 0.7].map(t => (
        <line key={t} x1={x - 17} y1={y - h * t} x2={x + 17} y2={y - h * t} stroke={PIGMENT.greenDark} strokeWidth={2.4} />
      ))}
      <ellipse cx={x} cy={y - h} rx={17} ry={4} fill={PIGMENT.greenDark} stroke={INK} strokeWidth={2} />
    </g>
  )
}
