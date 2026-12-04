import { Person } from '../print/figures'
import { Basket } from '../print/market'
import { INK, PIGMENT, TINT } from '../print/pigments'
import { HangingScroll, Lantern, Table } from '../print/props'
import { Backdrop, Caption, Part } from '../print/structure'
import type { SceneArtProps, TopicPlateDefinition } from '../types'

const FEET = 378

type Fruit = { dx: number; dy: number; r: number; fill: string; kind?: 'banana' | 'citron' | 'bumpy' }

const NORTH: Fruit[] = [
  { dx: -30, dy: -6, r: 13, fill: PIGMENT.leaf },
  { dx: 0, dy: -10, r: 16, fill: PIGMENT.green },
  { dx: 28, dy: -6, r: 11, fill: PIGMENT.red },
  { dx: -12, dy: -24, r: 10, fill: PIGMENT.pink },
  { dx: 14, dy: -26, r: 11, fill: PIGMENT.yellow, kind: 'citron' },
  { dx: 0, dy: -38, r: 12, fill: PIGMENT.yellow, kind: 'banana' },
]
const SOUTH: Fruit[] = [
  { dx: -30, dy: -6, r: 13, fill: PIGMENT.leaf, kind: 'bumpy' },
  { dx: 0, dy: -10, r: 16, fill: PIGMENT.wood },
  { dx: 28, dy: -6, r: 12, fill: PIGMENT.amber },
  { dx: -12, dy: -26, r: 11, fill: PIGMENT.yellow },
  { dx: 14, dy: -26, r: 11, fill: PIGMENT.red },
]

/** A heap of fruit drawn from a list, centred on `x`, resting on `y`. */
function FruitHeap({ x, y, fruit, s = 1 }: { x: number; y: number; fruit: Fruit[]; s?: number }) {
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} stroke={INK} strokeWidth={1.6} strokeLinejoin="round">
      {fruit.map(f => {
        if (f.kind === 'banana') return <path key={`${f.dx}${f.dy}`} d={`M${f.dx - 22},${f.dy} Q${f.dx},${f.dy + 14} ${f.dx + 22},${f.dy - 4} Q${f.dx},${f.dy + 4} ${f.dx - 22},${f.dy} Z`} fill={f.fill} />
        if (f.kind === 'citron') return <path key={`${f.dx}${f.dy}`} d={`M${f.dx - 10},${f.dy + 8} Q${f.dx - 12},${f.dy - 8} ${f.dx - 4},${f.dy - 12} L${f.dx},${f.dy - 4} L${f.dx + 4},${f.dy - 12} Q${f.dx + 12},${f.dy - 8} ${f.dx + 10},${f.dy + 8} Z`} fill={f.fill} />
        return (
          <g key={`${f.dx}${f.dy}`}>
            <circle cx={f.dx} cy={f.dy} r={f.r} fill={f.fill} />
            {f.kind === 'bumpy' && [-5, 0, 5].map(o => <circle key={o} cx={f.dx + o} cy={f.dy + (o ? 2 : -4)} r={2.2} fill="none" strokeWidth={1} />)}
          </g>
        )
      })}
    </g>
  )
}

/** The five-fruit tray on its pedestal: a shallow dish, `x` its centre, `y` the altar top. */
function Tray({ x, y }: { x: number; y: number }) {
  return (
    <g stroke={INK} strokeLinejoin="round">
      <path d={`M${x - 14},${y} L${x - 8},${y - 20} L${x + 8},${y - 20} L${x + 14},${y} Z`} fill={PIGMENT.redDark} strokeWidth={2.2} />
      <path d={`M${x - 52},${y - 26} Q${x},${y - 6} ${x + 52},${y - 26} Z`} fill={PIGMENT.red} strokeWidth={2.4} />
      <line x1={x - 44} y1={y - 22} x2={x + 44} y2={y - 22} stroke={PIGMENT.yellow} strokeWidth={2} />
    </g>
  )
}

/** A carved board with five round hollows: the shape every tray of fruit must fill. */
function SlotBoard({ x, y }: { x: number; y: number }) {
  return (
    <g stroke={INK} strokeLinejoin="round">
      <path d={`M${x - 26},${y} L${x - 12},${y - 70} M${x + 26},${y} L${x + 12},${y - 70}`} stroke={PIGMENT.woodDark} strokeWidth={5} strokeLinecap="round" />
      <rect x={x - 56} y={y - 132} width={112} height={68} rx={6} fill={PIGMENT.wood} strokeWidth={2.8} />
      {[[-32, -112], [0, -112], [32, -112], [-16, -84], [16, -84]].map(([dx, dy]) => (
        <circle key={`${dx}${dy}`} cx={x + dx} cy={y + dy} r={11} fill={PIGMENT.woodDark} strokeWidth={2} strokeDasharray="4 3" />
      ))}
    </g>
  )
}

const microkernel: TopicPlateDefinition = {
  slug: 'microkernel',
  title: { en: 'Microkernel: the five-fruit tray on the Tết altar', vi: 'Microkernel: mâm ngũ quả trên bàn thờ ngày Tết' },
  setting: 'interior',
  pins: [
    { nodeId: 'user', caption: { en: 'a family setting the Tết altar', vi: 'một gia đình bày bàn thờ ngày Tết' }, at: [60, 300] },
    { nodeId: 'core', caption: { en: 'the altar and its tray: the custom, the same in every region', vi: 'bàn thờ và cái mâm: phong tục, vùng nào cũng vậy' }, at: [250, 200] },
    { nodeId: 'config', caption: { en: 'a note on the wall: which region this home keeps Tết by', vi: 'tờ giấy trên tường: nhà này ăn Tết theo lệ vùng nào' }, at: [420, 130], showName: false },
    { nodeId: 'registry', caption: { en: 'grandmother, who knows which fruit each region uses', vi: 'bà nội, người biết mỗi vùng bày quả gì' }, at: [420, 280] },
    { nodeId: 'contract', caption: { en: 'five hollows: any fruit with a meaning may fill one', vi: 'năm chỗ trống: quả nào mang ý nghĩa cũng có thể đặt vào' }, at: [600, 230] },
    { nodeId: 'north', caption: { en: 'northern fruit: banana, pomelo, persimmon, peach, finger citron', vi: 'quả miền Bắc: chuối, bưởi, hồng, đào, phật thủ' }, at: [790, 110], side: 'left' },
    { nodeId: 'south', caption: { en: 'southern fruit: custard apple, coconut, papaya, mango', vi: 'quả miền Nam: mãng cầu, dừa, đu đủ, xoài' }, at: [860, 300], showName: false },
  ],
  calls: [
    { id: 'set', from: 'user', to: 'core', label: 'set the tray', d: 'M90,288 C130,250 180,236 226,232' },
    { id: 'ask', from: 'core', to: 'registry', d: 'M290,226 C330,240 370,256 396,270' },
    { id: 'discover', from: 'registry', to: 'config', label: 'discover', d: 'M440,256 C452,220 452,180 436,154' },
    { id: 'slot', from: 'registry', to: 'contract', d: 'M446,276 C500,270 550,256 578,240' },
    { id: 'north', from: 'north', to: 'contract', label: 'implements', d: 'M770,140 C720,170 660,200 626,222' },
    { id: 'south', from: 'south', to: 'contract', label: 'implements', d: 'M836,296 C760,290 680,270 626,244' },
  ],
  steps: [
    {
      calls: ['set'],
      nodes: ['user', 'core'],
      at: [140, 110],
      caption: { en: 'The family comes to set the tray. The altar and the five places on it never change.', vi: 'Cả nhà bày mâm. Bàn thờ và năm chỗ trên mâm thì không bao giờ đổi.' },
    },
    {
      calls: ['ask', 'discover'],
      nodes: ['core', 'registry', 'config'],
      at: [330, 340],
      caption: { en: 'Grandmother checks which region the house keeps Tết by. The altar itself does not need to know.', vi: 'Bà xem nhà mình ăn Tết theo lệ vùng nào. Bàn thờ không cần biết điều đó.' },
    },
    {
      calls: ['slot'],
      nodes: ['registry', 'contract'],
      at: [520, 360],
      caption: { en: 'Whatever the region, each fruit must fit one of the five places and carry a wish.', vi: 'Vùng nào cũng vậy, mỗi quả phải vừa một chỗ trên mâm và mang một lời cầu.' },
    },
    {
      calls: ['north', 'south'],
      nodes: ['north', 'south', 'contract'],
      at: [700, 360],
      caption: { en: 'A family that moves south swaps the fruit, not the altar: plugins change, the core stays.', vi: 'Gia đình chuyển vào Nam thì đổi quả, không đổi bàn thờ: plugin thay đổi, phần lõi giữ nguyên.' },
    },
  ],
  untagged: [],
  Art: function MicrokernelArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <rect x={0} y={96} width={960} height={284} fill={TINT.red} opacity={0.4} />
          {[150, 520].map(x => <rect key={x} x={x - 8} y={96} width={16} height={284} fill={TINT.red} stroke={INK} strokeOpacity={0.5} strokeWidth={1.6} />)}
          <Lantern x={80} y={150} r={14} color={PIGMENT.red} cord={40} />
          <Lantern x={690} y={150} r={14} color={PIGMENT.red} cord={40} />
          <rect x={0} y={378} width={960} height={62} fill={TINT.ground} />
          <line x1={0} y1={379} x2={960} y2={379} stroke={INK} strokeWidth={2.4} />
          <Caption x={300} y={424}>{vi ? 'Bàn thờ gia tiên' : 'The ancestral altar'}</Caption>
          <Caption x={800} y={424}>{vi ? 'Quả theo từng vùng' : 'Fruit by region'}</Caption>
        </Backdrop>

        {/* The family, husband and wife */}
        <Part node="user">
          <Person x={44} y={FEET} s={1.05} robe={PIGMENT.blue} pants={PIGMENT.blueDark} hat="khanXep" pose="hold" />
          <Person x={96} y={FEET} s={1} robe={PIGMENT.pink} pants={PIGMENT.woodDark} hat="bun" pose="stand" />
        </Part>

        {/* The altar, the tray on it, and the fruit currently in the five places */}
        <Part node="core">
          <Table x={186} y={FEET} w={160} h={70} color={PIGMENT.red} />
          <Tray x={266} y={FEET - 74} />
          <FruitHeap x={266} y={FEET - 100} fruit={NORTH} s={0.85} />
          {[200, 332].map(x => (
            <g key={x}>
              <rect x={x - 5} y={FEET - 128} width={10} height={54} fill={PIGMENT.red} stroke={INK} strokeWidth={1.8} />
              <path d={`M${x},${FEET - 128} q-6,-10 0,-16 q6,-6 0,-12`} fill={PIGMENT.yellow} stroke={INK} strokeWidth={1.4} />
            </g>
          ))}
        </Part>

        {/* The note of which region the house follows */}
        <Part node="config">
          <HangingScroll x={420} y={100} w={56} h={62} lines={2} />
        </Part>

        {/* Grandmother, who knows the customs */}
        <Part node="registry">
          <Person x={430} y={FEET} s={1.05} robe={PIGMENT.amber} pants={PIGMENT.woodDark} hat="khanXep" pose="point" />
        </Part>

        {/* The five places every tray must fill */}
        <Part node="contract">
          <SlotBoard x={600} y={FEET} />
        </Part>

        {/* Northern fruit, on a stand */}
        <Part node="north">
          <Table x={724} y={FEET - 100} w={130} h={24} color={PIGMENT.woodDark} />
          {[730, 848].map(x => <rect key={x} x={x - 4} y={FEET - 100} width={8} height={100} fill={PIGMENT.woodDark} stroke={INK} strokeWidth={1.6} />)}
          <Basket x={790} y={FEET - 128} w={92} fill={PIGMENT.leaf} />
          <FruitHeap x={790} y={FEET - 140} fruit={NORTH} s={0.9} />
        </Part>

        {/* Southern fruit, in a basket on the floor */}
        <Part node="south">
          <Basket x={880} y={FEET} w={100} fill={PIGMENT.amber} />
          <FruitHeap x={880} y={FEET - 14} fruit={SOUTH} s={0.95} />
        </Part>
      </>
    )
  },
}

export default microkernel
