import { Hut } from '../print/architecture'
import { Crowd, Person } from '../print/figures'
import { Kitchen } from '../print/food'
import { GroundBand, LanternString } from '../print/nature'
import { INK, PIGMENT } from '../print/pigments'
import { Jar, Table } from '../print/props'
import { Abacus, Ledger } from '../print/records'
import { Backdrop, Caption, Part } from '../print/structure'
import type { SceneArtProps, TopicPlateDefinition } from '../types'

/** A round lacquered tray seen edge-on, `x` its centre and `y` its bottom. */
function Tray({ x, y, w = 56 }: { x: number; y: number; w?: number }) {
  return (
    <g>
      <rect x={x - w / 2} y={y - 7} width={w} height={7} rx={3} fill={PIGMENT.red} stroke={INK} strokeWidth={2} />
      <line x1={x - w / 2 + 4} y1={y - 3.5} x2={x + w / 2 - 4} y2={y - 3.5} stroke={PIGMENT.yellow} strokeWidth={1.4} />
    </g>
  )
}

/** A bowl of food on a tray, `x` its centre and `y` the tray top. */
function Dish({ x, y, fill = PIGMENT.amber }: { x: number; y: number; fill?: string }) {
  return (
    <g>
      <path d={`M${x - 12},${y - 10} Q${x},${y + 3} ${x + 12},${y - 10} Z`} fill={PIGMENT.white} stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />
      <ellipse cx={x} cy={y - 10} rx={12} ry={3.5} fill={fill} stroke={INK} strokeWidth={1.4} />
    </g>
  )
}

const estimation: TopicPlateDefinition = {
  slug: 'estimation',
  title: { en: 'Estimation: planning a country wedding feast', vi: 'Ước lượng nhanh: tính cỗ cưới ở quê' },
  setting: 'dusk',
  pins: [
    { nodeId: 'users', caption: { en: 'six hundred guests, six to a tray', vi: 'sáu trăm khách, sáu người một mâm' }, at: [56, 368] },
    { nodeId: 'lb', caption: { en: 'the usher who seats them tray by tray', vi: 'người dẫn khách xếp từng mâm' }, at: [310, 262] },
    { nodeId: 'web', caption: { en: 'a kitchen that turns out twenty-five trays', vi: 'một bếp nấu được hai mươi lăm mâm' }, at: [450, 340] },
    { nodeId: 'cache', caption: { en: 'trays plated and waiting by the kitchen', vi: 'mâm bày sẵn chờ bên bếp' }, at: [600, 290], showName: false },
    { nodeId: 'db', caption: { en: 'the family book where every tray is counted', vi: 'cuốn sổ nhà chủ ghi từng mâm' }, at: [730, 340], showName: false },
    { nodeId: 'cdn', caption: { en: 'side tables by the gate, closest to the guests', vi: 'bàn phụ cạnh cổng, gần khách nhất' }, at: [190, 316], showName: false },
    { nodeId: 'blob', caption: { en: 'the storeroom that must hold the whole feast', vi: 'gian kho phải chứa đủ cả bữa cỗ' }, at: [884, 262], side: 'left' },
  ],
  calls: [
    { id: 'seat', from: 'users', to: 'lb', d: 'M98,272 C150,210 250,206 292,238' },
    { id: 'order', from: 'lb', to: 'web', d: 'M362,286 C376,280 386,284 396,292' },
    { id: 'ready', from: 'web', to: 'cache', d: 'M532,300 C548,290 560,290 572,298' },
    { id: 'book', from: 'web', to: 'db', d: 'M520,262 C580,200 660,200 712,290' },
    { id: 'store', from: 'web', to: 'blob', label: '600 GB/day', d: 'M500,248 C580,132 760,124 836,204' },
    { id: 'take', from: 'users', to: 'cdn', label: 'photos', d: 'M100,330 C122,316 140,316 156,326' },
    { id: 'refill', from: 'cdn', to: 'blob', label: 'on miss', d: 'M200,298 C300,40 760,30 872,188' },
  ],
  steps: [
    {
      calls: ['seat', 'order'],
      nodes: ['users', 'lb', 'web'],
      at: [196, 196],
      caption: { en: 'Six hundred guests at six to a tray is a hundred trays; the usher sends each order to a kitchen.', vi: 'Sáu trăm khách, sáu người một mâm là một trăm mâm; người dẫn khách báo từng mâm cho bếp.' },
    },
    {
      calls: ['ready', 'book'],
      nodes: ['web', 'cache', 'db'],
      at: [620, 190],
      caption: { en: 'The kitchen keeps trays ready by the door and writes every one in the family book.', vi: 'Bếp bày sẵn mâm cạnh cửa và ghi từng mâm vào sổ nhà chủ.' },
    },
    {
      calls: ['take', 'refill'],
      nodes: ['users', 'cdn', 'blob'],
      at: [530, 76],
      caption: { en: 'Most dishes come from side tables by the gate, refilled from the storeroom only when they run out.', vi: 'Phần lớn món ăn lấy ở bàn phụ cạnh cổng, chỉ khi hết mới phải lấy thêm từ kho.' },
    },
    {
      calls: ['store'],
      nodes: ['web', 'blob'],
      at: [700, 156],
      caption: { en: 'At twenty-five trays per kitchen that is four kitchens, plus a few spare trays for late guests.', vi: 'Mỗi bếp hai mươi lăm mâm thì cần bốn bếp, thêm vài mâm dự phòng cho khách đến muộn.' },
    },
  ],
  untagged: [],
  Art: function EstimationArt({ lang }: SceneArtProps) {
    return (
      <>
        <Backdrop>
          <GroundBand />
          <LanternString x0={220} x1={700} y={16} sag={14} count={6} />
          <Caption x={150} y={96}>{lang === 'vi' ? 'Cỗ cưới: 600 khách' : 'Wedding feast: 600 guests'}</Caption>
        </Backdrop>

        {/* The guests */}
        <Part node="users">
          <Crowd x={60} y={380} count={3} s={1.15} spacing={34} seed={5} />
        </Part>

        {/* Side tables by the gate */}
        <Part node="cdn">
          <Table x={150} y={380} w={84} h={24} />
          <Dish x={174} y={347} />
          <Dish x={206} y={347} fill={PIGMENT.leaf} />
        </Part>

        {/* The usher */}
        <Part node="lb">
          <Person x={310} y={380} s={1.3} robe={PIGMENT.red} pants={PIGMENT.redDark} hat="khanXep" pose="point" />
        </Part>

        {/* A kitchen, cooking a hundred trays */}
        <Part node="web">
          <Kitchen x={456} y={380} w={150} h={122}>
            <Caption x={440} y={310} size={18}>{lang === 'vi' ? '100 mâm' : '100 trays'}</Caption>
          </Kitchen>
        </Part>

        {/* Trays plated and waiting */}
        <Part node="cache">
          <Table x={560} y={380} w={84} h={22} />
          {[0, 1, 2, 3, 4].map(i => <Tray key={i} x={602} y={349 - i * 8} />)}
          <Dish x={602} y={309} fill={PIGMENT.red} />
        </Part>

        {/* The family book and the abacus */}
        <Part node="db">
          <Person x={752} y={356} s={1.05} robe={PIGMENT.blueDark} hat="official" pose="work" />
          <Table x={690} y={380} w={116} h={24} />
          <Abacus x={696} y={346} w={60} h={34} />
          <Ledger x={782} y={344} w={44} h={26} rows={3} />
        </Part>

        {/* The storeroom */}
        <Part node="blob">
          <Hut cx={880} y={380} w={130} h={96} wall={PIGMENT.amber} />
          {[836, 924].map(jx => <Jar key={jx} x={jx} y={380} s={0.9} color={PIGMENT.amberDark} />)}
        </Part>
      </>
    )
  },
}

export default estimation
