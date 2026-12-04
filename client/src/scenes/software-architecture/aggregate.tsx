import { Person } from '../print/figures'
import { INK, PIGMENT, TINT } from '../print/pigments'
import { Lantern, Shelf } from '../print/props'
import { Backdrop, Caption, Part } from '../print/structure'
import type { PlateDefinition, SceneArtProps, SceneCall } from '../types'
import { Bowl } from './parts/kitchen'

const FEET = 378
const TRAY = { x: 400, y: 344, w: 210 } as const

/** A round lacquered feast tray (mâm) on a low stand. `x` is its centre, `y` the tray top. */
function FeastTrayStand({ x, y, w }: { x: number; y: number; w: number }) {
  return (
    <g stroke={INK} strokeLinejoin="round">
      <rect x={x - w * 0.3} y={y + 6} width={w * 0.6} height={FEET - y - 6} fill={PIGMENT.redDark} strokeWidth={2.4} />
      <ellipse cx={x} cy={y + 6} rx={w / 2} ry={14} fill={PIGMENT.redDark} strokeWidth={2.6} />
      <ellipse cx={x} cy={y} rx={w / 2} ry={14} fill={PIGMENT.red} strokeWidth={2.6} />
      <ellipse cx={x} cy={y} rx={w / 2 - 8} ry={9} fill="none" stroke={PIGMENT.yellow} strokeWidth={2} />
    </g>
  )
}

/** A white dish with a heap of food. `x` is its centre, `y` where it sits. */
function Dish({ x, y, food, w = 46 }: { x: number; y: number; food: string; w?: number }) {
  return (
    <g stroke={INK} strokeLinejoin="round">
      <path d={`M${x - w / 2 + 4},${y - 10} Q${x},${y - 34} ${x + w / 2 - 4},${y - 10} Z`} fill={food} strokeWidth={2} />
      <ellipse cx={x} cy={y - 6} rx={w / 2} ry={6} fill={PIGMENT.white} strokeWidth={2} />
      <ellipse cx={x} cy={y - 6} rx={w / 2 - 5} ry={3} fill="none" stroke={PIGMENT.blue} strokeWidth={1.6} />
    </g>
  )
}

const aggregate: PlateDefinition<SceneCall> = {
  slug: 'aggregate',
  title: { en: 'Aggregate: the feast tray at the village festival', vi: 'Aggregate: mâm cỗ ngày hội làng' },
  setting: 'interior',
  pins: [
    { nodeId: 'client', caption: { en: 'the head of the feast, who deals in whole trays', vi: 'người lo cỗ, chỉ làm việc với cả mâm' }, at: [60, 300] },
    { nodeId: 'tray', methods: ['addDish', 'serve', 'total'], caption: { en: 'the tray: it keeps the rules, at least four dishes and within budget', vi: 'cái mâm: giữ lệ, ít nhất bốn món và không vượt ngân sách' }, at: [380, 200] },
    { nodeId: 'dish', caption: { en: 'a dish exists only as part of a tray', vi: 'một đĩa thức ăn chỉ tồn tại như một phần của mâm' }, at: [430, 300], showName: false },
    { nodeId: 'repo', methods: ['get', 'save'], caption: { en: 'the kitchen keeper: tracks trays, never loose plates', vi: 'người giữ bếp: quản từng mâm, không bao giờ quản đĩa lẻ' }, at: [780, 130], side: 'left' },
  ],
  calls: [
    { id: 'get', nodeId: 'repo', method: 'get', d: 'M90,280 C250,90 600,70 756,124' },
    { id: 'add', nodeId: 'tray', method: 'addDish', d: 'M92,290 C180,250 280,222 350,212' },
    { id: 'total', nodeId: 'tray', method: 'total', d: 'M96,302 C200,282 300,256 360,230' },
    { id: 'serve', nodeId: 'tray', method: 'serve', d: 'M92,316 C200,350 290,352 340,330' },
    { id: 'save', nodeId: 'repo', method: 'save', d: 'M100,272 C300,30 650,30 760,104' },
  ],
  steps: [
    {
      calls: ['get'],
      nodes: ['client', 'repo'],
      at: [300, 80],
      caption: { en: 'The head of the feast asks the kitchen for tray number three: a whole tray, never a single plate.', vi: 'Người lo cỗ hỏi bếp lấy mâm số ba: cả một mâm, không bao giờ một đĩa lẻ.' },
    },
    {
      calls: ['add', 'total'],
      nodes: ['client', 'tray', 'dish'],
      at: [230, 150],
      caption: { en: 'Dishes are added through the tray, which checks the budget and adds up the cost.', vi: 'Các món được thêm qua cái mâm, mâm tự kiểm tra ngân sách và cộng tổng tiền.' },
    },
    {
      calls: ['serve'],
      nodes: ['client', 'tray', 'dish'],
      at: [250, 380],
      caption: { en: 'The tray is carried out. From now on it refuses any new dish, and nobody takes one plate to another table.', vi: 'Mâm được bưng ra. Từ đây mâm không nhận thêm món nào, và không ai bưng một đĩa sang mâm khác.' },
    },
    {
      calls: ['save'],
      nodes: ['client', 'repo', 'tray'],
      at: [620, 300],
      caption: { en: 'The whole tray goes back to the kitchen keeper, dishes and all, in one piece.', vi: 'Cả mâm trở về tay người giữ bếp, kèm mọi món, nguyên vẹn một lần.' },
    },
  ],
  untagged: [],
  Art: function AggregateArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <rect x={0} y={96} width={960} height={284} fill={TINT.amber} opacity={0.55} />
          {[150, 640].map(x => <rect key={x} x={x - 9} y={96} width={18} height={284} fill={PIGMENT.red} stroke={INK} strokeWidth={2.4} />)}
          <Lantern x={300} y={150} r={14} color={PIGMENT.red} cord={40} />
          <Lantern x={500} y={150} r={14} color={PIGMENT.red} cord={40} />
          <rect x={250} y={366} width={300} height={14} fill={TINT.red} />
          <rect x={0} y={378} width={960} height={62} fill={TINT.ground} />
          <line x1={0} y1={379} x2={960} y2={379} stroke={INK} strokeWidth={2.4} />
          <Caption x={400} y={424}>{vi ? 'Chiếu cỗ giữa đình' : 'The feast mat in the communal house'}</Caption>
          <Caption x={800} y={424}>{vi ? 'Gian bếp' : 'The kitchen'}</Caption>
        </Backdrop>

        {/* The head of the feast */}
        <Part node="client">
          <Person x={70} y={FEET} s={1.15} robe={PIGMENT.blue} pants={PIGMENT.blueDark} hat="khanXep" pose="point" />
        </Part>

        {/* The tray on its stand */}
        <Part node="tray">
          <FeastTrayStand x={TRAY.x} y={TRAY.y} w={TRAY.w} />
        </Part>

        {/* The dishes on the tray: chicken, sticky rice, spring rolls, soup */}
        <Part node="dish">
          <Dish x={TRAY.x - 64} y={TRAY.y + 2} food={PIGMENT.yellow} />
          <Dish x={TRAY.x - 12} y={TRAY.y - 4} food={PIGMENT.red} />
          <Dish x={TRAY.x + 40} y={TRAY.y - 2} food={PIGMENT.amber} />
          <Bowl x={TRAY.x + 82} y={TRAY.y + 2} w={30} steam />
        </Part>

        {/* The kitchen keeper with trays stacked on the shelf */}
        <Part node="repo">
          <Shelf x={700} y={FEET} w={130} h={180} rows={3} />
          {[0, 1, 2].map(row => (
            <g key={row}>
              {[0, 1].map(i => (
                <ellipse key={i} cx={736 + i * 58} cy={[372, 326, 281][row] - 6} rx={24} ry={6} fill={PIGMENT.red} stroke={INK} strokeWidth={1.8} />
              ))}
            </g>
          ))}
          <Person x={880} y={FEET} s={1.1} robe={PIGMENT.green} pants={PIGMENT.greenDark} hat="nonLa" pose="hold" flip />
        </Part>
      </>
    )
  },
}

export default aggregate
