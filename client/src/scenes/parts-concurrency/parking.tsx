import { INK, PAPER_LIGHT, PIGMENT, TINT } from '../print/pigments'

/** The low bamboo fence and painted bays of a market parking lot. `x0`–`x1` along the ground `y`. */
export function LotFence({ x0, x1, y, bays }: { x0: number; x1: number; y: number; bays: number[] }) {
  const posts = Math.round((x1 - x0) / 40)
  return (
    <g>
      <path d={`M${x0},${y} L${x1},${y} L${x1 + 20},${y + 30} L${x0 - 20},${y + 30} Z`} fill={TINT.amber} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      {bays.map(bx => (
        <path key={bx} d={`M${bx - 48},${y + 30} L${bx - 44},${y + 2} M${bx + 48},${y + 30} L${bx + 44},${y + 2}`} stroke={PAPER_LIGHT} strokeWidth={3} strokeLinecap="round" />
      ))}
      {Array.from({ length: posts + 1 }, (_, i) => {
        const px = x0 + ((x1 - x0) * i) / posts
        return <rect key={i} x={px - 3} y={y - 70} width={6} height={70} fill={PIGMENT.straw} stroke={INK} strokeWidth={1.8} />
      })}
      {[y - 60, y - 34].map(ry => (
        <g key={ry}>
          <line x1={x0} y1={ry} x2={x1} y2={ry} stroke={INK} strokeWidth={6} strokeLinecap="round" />
          <line x1={x0} y1={ry} x2={x1} y2={ry} stroke={PIGMENT.straw} strokeWidth={3} strokeLinecap="round" />
        </g>
      ))}
    </g>
  )
}

/** One numbered parking ticket. `x, y` is its centre. */
export function ParkingTicket({ x, y, rotate = 0 }: { x: number; y: number; rotate?: number }) {
  return (
    <g transform={`rotate(${rotate} ${x} ${y})`}>
      <rect x={x - 9} y={y - 13} width={18} height={26} rx={2} fill={PIGMENT.yellow} stroke={INK} strokeWidth={2} />
      <circle cx={x} cy={y - 7} r={2.4} fill={PAPER_LIGHT} stroke={INK} strokeWidth={1} />
      <line x1={x - 5} y1={y + 1} x2={x + 5} y2={y + 1} stroke={PIGMENT.yellowDark} strokeWidth={2} />
      <line x1={x - 5} y1={y + 6} x2={x + 3} y2={y + 6} stroke={PIGMENT.yellowDark} strokeWidth={2} />
    </g>
  )
}

/** The attendant's ticket board on a post, with `hooks` hooks of which `hung` still hold a ticket. `y` is the ground. */
export function TicketBoard({ x, y, top, hooks, hung }: { x: number; y: number; top: number; hooks: number; hung: number }) {
  const w = 30 + hooks * 26
  const left = x - w / 2
  return (
    <g>
      <rect x={x - 5} y={top + 60} width={10} height={y - top - 60} fill={PIGMENT.woodDark} stroke={INK} strokeWidth={2.4} />
      <rect x={left} y={top} width={w} height={70} rx={3} fill={PIGMENT.wood} stroke={INK} strokeWidth={2.8} />
      <rect x={left + 6} y={top + 6} width={w - 12} height={58} fill={PIGMENT.amberDark} />
      <path d={`M${left - 10},${top + 4} L${x},${top - 18} L${left + w + 10},${top + 4} Z`} fill={PIGMENT.tile} stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
      {Array.from({ length: hooks }, (_, i) => {
        const hx = left + 28 + i * 26
        return (
          <g key={i}>
            <path d={`M${hx},${top + 14} l0,6 q0,4 4,4`} stroke={PIGMENT.steel} strokeWidth={2.4} fill="none" strokeLinecap="round" />
            {i < hung ? <ParkingTicket x={hx} y={top + 38} /> : <rect x={hx - 9} y={top + 25} width={18} height={26} rx={2} fill="none" stroke={PIGMENT.yellow} strokeWidth={1.6} strokeDasharray="3 3" />}
          </g>
        )
      })}
    </g>
  )
}
