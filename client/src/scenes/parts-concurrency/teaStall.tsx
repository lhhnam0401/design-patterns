import { INK, PAPER_LIGHT, PIGMENT } from '../print/pigments'

/** A low plastic stool, the kind every street tea stall has. `x` is its centre, `y` the ground. */
export function Stool({ x, y, color = PIGMENT.blue }: { x: number; y: number; color?: string }) {
  return (
    <g>
      <path d={`M${x - 16},${y} L${x - 12},${y - 24} L${x + 12},${y - 24} L${x + 16},${y}`} stroke={INK} strokeWidth={5} fill="none" strokeLinejoin="round" />
      <path d={`M${x - 16},${y} L${x - 12},${y - 24} L${x + 12},${y - 24} L${x + 16},${y}`} stroke={color} strokeWidth={2.6} fill="none" strokeLinejoin="round" />
      <rect x={x - 18} y={y - 30} width={36} height={7} rx={2} fill={color} stroke={INK} strokeWidth={2} />
    </g>
  )
}

/** A string of order chits waiting their turn, oldest at the right. `x0`–`x1` along height `y`. */
export function ChitString({ x0, x1, y, count = 3 }: { x0: number; x1: number; y: number; count?: number }) {
  const step = (x1 - x0) / (count + 1)
  return (
    <g>
      <path d={`M${x0},${y} Q${(x0 + x1) / 2},${y + 10} ${x1},${y}`} stroke={INK} strokeWidth={1.6} fill="none" />
      {Array.from({ length: count }, (_, i) => {
        const cx = x0 + step * (i + 1)
        return (
          <g key={i} transform={`rotate(${i % 2 ? 5 : -5} ${cx} ${y + 6})`}>
            <rect x={cx - 9} y={y + 6} width={18} height={24} fill={PAPER_LIGHT} stroke={INK} strokeWidth={1.8} />
            <circle cx={cx} cy={y + 14} r={3.4} fill={[PIGMENT.green, PIGMENT.yellow, PIGMENT.red][i % 3]} />
            <line x1={cx - 5} y1={y + 23} x2={cx + 5} y2={y + 23} stroke={INK} strokeWidth={1.4} />
          </g>
        )
      })}
    </g>
  )
}

/** A clay teapot of green tea. `x` is its centre, `y` the surface it stands on. */
export function Teapot({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path d={`M${x + 16},${y - 16} Q${x + 30},${y - 22} ${x + 32},${y - 32}`} stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
      <path d={`M${x + 16},${y - 16} Q${x + 30},${y - 22} ${x + 32},${y - 32}`} stroke={PIGMENT.amber} strokeWidth={3} fill="none" strokeLinecap="round" />
      <path d={`M${x - 20},${y - 24} Q${x - 24},${y} ${x},${y} Q${x + 24},${y} ${x + 20},${y - 24} Q${x},${y - 32} ${x - 20},${y - 24} Z`} fill={PIGMENT.amber} stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
      <path d={`M${x - 20},${y - 18} Q${x - 34},${y - 18} ${x - 22},${y - 6}`} stroke={INK} strokeWidth={2.4} fill="none" />
      <circle cx={x} cy={y - 31} r={4} fill={PIGMENT.amberDark} stroke={INK} strokeWidth={1.6} />
    </g>
  )
}

/** A small glass of tea. `x` is its centre, `y` the surface. */
export function TeaGlass({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path d={`M${x - 7},${y - 18} L${x + 7},${y - 18} L${x + 5},${y} L${x - 5},${y} Z`} fill={PIGMENT.leaf} stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />
      <line x1={x - 6} y1={y - 14} x2={x + 6} y2={y - 14} stroke={PAPER_LIGHT} strokeWidth={1.4} />
    </g>
  )
}

/** A tin cash box with its lid up and a few notes inside. `x` is its centre, `y` the surface. */
export function CashTin({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path d={`M${x - 18},${y - 18} L${x - 12},${y - 36} L${x + 22},${y - 36} L${x + 18},${y - 18} Z`} fill={PIGMENT.steel} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <rect x={x - 12} y={y - 24} width={10} height={8} fill={PIGMENT.green} stroke={INK} strokeWidth={1.2} />
      <rect x={x} y={y - 22} width={10} height={6} fill={PIGMENT.yellow} stroke={INK} strokeWidth={1.2} />
      <rect x={x - 20} y={y - 18} width={40} height={18} rx={2} fill={PIGMENT.red} stroke={INK} strokeWidth={2.2} />
    </g>
  )
}
