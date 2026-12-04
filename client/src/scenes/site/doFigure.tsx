import { INK, PAPER_LIGHT, PIGMENT } from '../print/pigments'

/**
 * Đồ, the site's recurring figure: the red-robed villager in a khăn xếp who plays a role in many
 * plates (drawn there with the plain `Person`). This is the large, detailed drawing for the home
 * page and the 404 page; it keeps the same markers so readers recognise Đồ in the plates.
 */

export type DoPose = 'seated' | 'lantern'
export type DoMood = 'smile' | 'puzzled'

const LINE = 2.6

/** Ink outline under a pigment stroke: how Đồ's arms are printed. */
function Limb({ d, color, width = 9 }: { d: string; color: string; width?: number }) {
  return (
    <g>
      <path d={d} stroke={INK} strokeWidth={width + 4.5} fill="none" strokeLinecap="round" />
      <path d={d} stroke={color} strokeWidth={width} fill="none" strokeLinecap="round" />
    </g>
  )
}

function Hand({ x, y }: { x: number; y: number }) {
  return <circle cx={x} cy={y} r={6.5} fill={PIGMENT.skin} stroke={INK} strokeWidth={1.8} />
}

/** Head in a khăn xếp, turned a little to the right. `x, y` is the centre of the face. */
function Head({ x, y, mood }: { x: number; y: number; mood: DoMood }) {
  return (
    <g transform={`translate(${x},${y})`}>
      <circle cx={-22} cy={2} r={4.5} fill={PIGMENT.skin} stroke={INK} strokeWidth={1.5} />
      <circle cx={0} cy={0} r={22} fill={PIGMENT.skin} stroke={INK} strokeWidth={LINE} />
      <path d="M-22,-1 A22,22 0 0 1 22,-1 Q0,-10 -22,-1 Z" fill={INK} />
      {/* Khăn xếp: a wound band, with the folds printed in a lighter grey. */}
      <ellipse cx={0} cy={-18} rx={21.5} ry={9.5} fill={INK} />
      <path d="M-18,-20 Q0,-25 18,-20 M-20,-15 Q0,-20 20,-15 M-14,-24.5 Q0,-28 14,-24.5" stroke={PIGMENT.ironLight} strokeWidth={1.3} fill="none" />
      {mood === 'puzzled' ? (
        <path d="M-7,-3 Q-3,-6 1,-4 M7,-5 Q11,-7 15,-3" stroke={INK} strokeWidth={1.4} fill="none" strokeLinecap="round" />
      ) : (
        <path d="M-7,-2 Q-3,-4 1,-2 M7,-2 Q11,-4 15,-2" stroke={INK} strokeWidth={1.4} fill="none" strokeLinecap="round" />
      )}
      <ellipse cx={-2} cy={3.5} rx={2} ry={2.6} fill={INK} />
      <ellipse cx={12} cy={3.5} rx={2} ry={2.6} fill={INK} />
      <circle cx={-10} cy={11} r={4.2} fill={PIGMENT.cheek} opacity={0.75} />
      <circle cx={18} cy={11} r={4.2} fill={PIGMENT.cheek} opacity={0.75} />
      {mood === 'puzzled'
        ? <ellipse cx={6} cy={15} rx={2.4} ry={2} fill={INK} />
        : <path d="M2,14 Q6,17 10,14" stroke={INK} strokeWidth={1.4} fill="none" strokeLinecap="round" />}
    </g>
  )
}

/** The áo's details: white inner collar, side closure and small printed motifs. */
function RobeDetails({ dots }: { dots: readonly (readonly [number, number])[] }) {
  return (
    <g>
      <path d="M0,-84 Q21,-80 29,-66" stroke={PIGMENT.redDark} strokeWidth={1.8} fill="none" />
      {dots.map(([cx, cy]) => (
        <circle key={`${cx},${cy}`} cx={cx} cy={cy} r={2.4} fill={PIGMENT.yellow} stroke={INK} strokeWidth={0.8} />
      ))}
      <path d="M-10,-98 L0,-84 L10,-98 Z" fill={PAPER_LIGHT} />
      <path d="M-12,-99 L0,-82 L12,-99" stroke={INK} strokeWidth={2} fill="none" strokeLinejoin="round" />
    </g>
  )
}

/** Seated cross-legged; the right hand rests at (84, -48), on a keyboard set there. */
function Seated({ mood }: { mood: DoMood }) {
  return (
    <g>
      <path d="M-68,2 Q-60,-22 0,-24 Q60,-22 68,2 Q0,14 -68,2 Z" fill={PIGMENT.redDark} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      <path d="M-40,-8 Q-20,-2 0,-6 M40,-8 Q20,-2 0,-6" stroke={INK} strokeWidth={1.4} fill="none" opacity={0.5} />
      <ellipse cx={56} cy={-2} rx={10} ry={4.5} fill={INK} />
      <ellipse cx={-56} cy={-2} rx={10} ry={4.5} fill={INK} />
      <rect x={-5.5} y={-112} width={11} height={14} fill={PIGMENT.skin} stroke={INK} strokeWidth={1.4} />
      <Limb d="M-31,-84 Q-51,-54 -47,-22" color={PIGMENT.red} />
      <path d="M-43,-10 Q-49,-62 -33,-92 Q0,-105 33,-92 Q49,-62 43,-10 Q0,-2 -43,-10 Z" fill={PIGMENT.red} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      <Hand x={-46} y={-18} />
      <RobeDetails dots={[[-27, -22], [-9, -17], [11, -17], [29, -22], [-21, -66], [23, -62]]} />
      <rect x={-41} y={-44} width={82} height={7} fill={PIGMENT.yellow} stroke={INK} strokeWidth={1.5} />
      <path d="M-33,-37 L-37,-16 L-30,-18 Z M-26,-37 L-24,-14 L-18,-17 Z" fill={PIGMENT.yellow} stroke={INK} strokeWidth={1.2} strokeLinejoin="round" />
      <Head x={0} y={-128} mood={mood} />
    </g>
  )
}

/** The arm that reaches the keyboard, drawn apart so a desk can sit between Đồ and the arm. */
export function DoTypingArm({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <Limb d="M31,-84 Q51,-50 81,-48" color={PIGMENT.red} />
      <Hand x={84} y={-48} />
    </g>
  )
}

/** Standing, holding a lồng đèn out on a short pole; the lantern hangs at about (78, -60). */
function Lantern({ mood }: { mood: DoMood }) {
  return (
    <g>
      <ellipse cx={0} cy={2} rx={34} ry={5} fill={INK} opacity={0.18} />
      <rect x={-15} y={-34} width={12} height={34} fill={PIGMENT.redDark} stroke={INK} strokeWidth={2.2} />
      <rect x={3} y={-34} width={12} height={34} fill={PIGMENT.redDark} stroke={INK} strokeWidth={2.2} />
      <ellipse cx={-10} cy={0} rx={10} ry={4.5} fill={INK} />
      <ellipse cx={10} cy={0} rx={10} ry={4.5} fill={INK} />
      <rect x={-5.5} y={-156} width={11} height={14} fill={PIGMENT.skin} stroke={INK} strokeWidth={1.4} />
      <Limb d="M-27,-128 Q-42,-100 -36,-72" color={PIGMENT.red} />
      <path d="M-32,-28 Q-36,-100 -29,-136 Q0,-149 29,-136 Q36,-100 32,-28 Q0,-22 -32,-28 Z" fill={PIGMENT.red} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
      <path d="M0,-102 L0,-30" stroke={INK} strokeWidth={1.4} opacity={0.5} />
      <Hand x={-35} y={-69} />
      <g transform="translate(0,-44)">
        <RobeDetails dots={[[-20, 2], [-6, 6], [10, 6], [22, 2]]} />
      </g>
      <rect x={-30} y={-88} width={60} height={7} fill={PIGMENT.yellow} stroke={INK} strokeWidth={1.5} />
      <path d="M-24,-81 L-28,-60 L-21,-62 Z M-17,-81 L-15,-58 L-9,-61 Z" fill={PIGMENT.yellow} stroke={INK} strokeWidth={1.2} strokeLinejoin="round" />
      {/* The lantern pole: held in the right hand, the lantern hangs from its tip. */}
      <path d="M44,-104 Q62,-112 80,-108" stroke={PIGMENT.woodDark} strokeWidth={4} fill="none" strokeLinecap="round" />
      <Limb d="M26,-128 Q40,-118 44,-104" color={PIGMENT.red} />
      <Hand x={45} y={-102} />
      <line x1={80} y1={-108} x2={80} y2={-90} stroke={INK} strokeWidth={1.4} />
      <ellipse cx={80} cy={-72} rx={17} ry={18} fill={PIGMENT.red} stroke={INK} strokeWidth={2} />
      <ellipse cx={80} cy={-72} rx={9} ry={18} fill="none" stroke={INK} strokeOpacity={0.45} strokeWidth={1} />
      <rect x={72} y={-93} width={16} height={5} rx={1} fill={PIGMENT.yellow} stroke={INK} strokeWidth={1.2} />
      <rect x={72} y={-56} width={16} height={5} rx={1} fill={PIGMENT.yellow} stroke={INK} strokeWidth={1.2} />
      <path d="M80,-51 l-2,12 M80,-51 l0,14 M80,-51 l2,12" stroke={PIGMENT.yellow} strokeWidth={1.4} />
      <circle cx={80} cy={-72} r={28} fill="none" stroke={PIGMENT.yellow} strokeOpacity={0.6} strokeWidth={1.2} strokeDasharray="2 3" />
      <Head x={0} y={-172} mood={mood} />
    </g>
  )
}

/**
 * Đồ, drawn large. `x, y` is the point under Đồ: the middle of the folded legs when seated,
 * between the feet when standing. Seated, Đồ is about 160 units tall at s = 1; standing, about 205.
 */
export default function DoFigure({ x, y, s = 1, pose, mood = 'smile' }: { x: number; y: number; s?: number; pose: DoPose; mood?: DoMood }) {
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} data-figure="do">
      {pose === 'seated' ? <Seated mood={mood} /> : <Lantern mood={mood} />}
    </g>
  )
}
