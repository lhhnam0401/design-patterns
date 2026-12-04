import { INK, PAPER_LIGHT, PIGMENT } from '../print/pigments'

/**
 * A wooden mailbox on a post by the gate, with `notes` notes waiting in its slot.
 * `x` is the post, `y` the ground; the box sits `h` above the ground.
 */
export function Mailbox({ x, y, h = 70, notes = 1, color = PIGMENT.red }: { x: number; y: number; h?: number; notes?: number; color?: string }) {
  const top = y - h - 34
  return (
    <g>
      <rect x={x - 4} y={y - h} width={8} height={h} fill={PIGMENT.woodDark} stroke={INK} strokeWidth={2} />
      <rect x={x - 20} y={top} width={40} height={34} rx={3} fill={color} stroke={INK} strokeWidth={2.4} />
      <path d={`M${x - 24},${top + 2} L${x},${top - 12} L${x + 24},${top + 2} Z`} fill={PIGMENT.tile} stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />
      <rect x={x - 12} y={top + 9} width={24} height={4} fill={INK} />
      {Array.from({ length: notes }, (_, i) => (
        <rect key={i} x={x - 9 + i * 7} y={top + 1 - i * 3} width={12} height={12} fill={PAPER_LIGHT} stroke={INK} strokeWidth={1.4} transform={`rotate(${-8 + i * 10} ${x - 3 + i * 7} ${top + 7})`} />
      ))}
    </g>
  )
}
