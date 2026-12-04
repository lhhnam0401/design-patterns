import { Gate, Roof } from '../print/architecture'
import { Person } from '../print/figures'
import { BlossomTree, Hills } from '../print/nature'
import { INK, PIGMENT, TINT } from '../print/pigments'
import { Jar, Shelf, Table } from '../print/props'
import { Abacus, Chest, DrawerCabinet } from '../print/records'
import { Backdrop, Caption, Part } from '../print/structure'
import type { SceneArtProps, TopicPlateDefinition } from '../types'

const FEET = 378
/** The carved wooden frames (vì kèo) that divide the house into rooms. */
const FRAMES = [240, 424, 604, 790] as const
const EAVE = 222

/** A small lacquer tray with a folded note, passed through a doorway. */
function NoteTray({ x, y }: { x: number; y: number }) {
  return (
    <g stroke={INK} strokeLinejoin="round">
      <rect x={x - 8} y={y - 40} width={16} height={40} fill={PIGMENT.woodDark} strokeWidth={2} />
      <path d={`M${x - 26},${y - 48} L${x + 26},${y - 48} L${x + 20},${y - 40} L${x - 20},${y - 40} Z`} fill={PIGMENT.red} strokeWidth={2.2} />
      <rect x={x - 12} y={y - 60} width={24} height={12} fill={PIGMENT.white} strokeWidth={1.6} />
      <rect x={x - 3} y={y - 60} width={6} height={12} fill={PIGMENT.red} strokeWidth={1} />
    </g>
  )
}

const modularMonolith: TopicPlateDefinition = {
  slug: 'modular-monolith',
  title: { en: 'Modular monolith: rooms of a Huế garden house', vi: 'Nguyên khối mô-đun: các gian của nhà rường Huế' },
  setting: 'dawn',
  pins: [
    { nodeId: 'client', caption: { en: 'a guest arriving at the gate', vi: 'khách đến trước cổng' }, at: [50, 310] },
    { nodeId: 'host', caption: { en: 'one gate, one roof, one foundation for every room', vi: 'một cổng, một mái, một nền cho mọi gian' }, at: [150, 200] },
    { nodeId: 'catalog', caption: { en: 'the storeroom, which alone keeps the goods and their prices', vi: 'gian kho, nơi duy nhất giữ hàng và giá' }, at: [330, 120] },
    { nodeId: 'ordering', caption: { en: 'the front room, where guests are received and asks are made', vi: 'gian giữa, nơi tiếp khách và nhận lời nhờ' }, at: [510, 290] },
    { nodeId: 'billing', caption: { en: 'the accounts room, with the family’s money chest', vi: 'gian sổ sách, có rương tiền của gia đình' }, at: [700, 200], side: 'left' },
    { nodeId: 'bus', caption: { en: 'a tray passed through the doorway with a note on it', vi: 'cái khay đưa qua cửa, trên có mảnh giấy' }, at: [604, 350], showName: false },
    { nodeId: 'db', caption: { en: 'one cabinet, but each room keeps its own drawers', vi: 'một tủ chung, nhưng mỗi gian giữ ngăn riêng' }, at: [880, 230], showName: false },
  ],
  calls: [
    { id: 'visit', from: 'client', to: 'host', d: 'M78,300 C100,260 120,240 140,226' },
    { id: 'route', from: 'host', to: 'ordering', d: 'M176,230 C290,250 400,270 486,288' },
    { id: 'price', from: 'ordering', to: 'catalog', label: 'priceOf', d: 'M490,266 C440,210 380,170 344,144' },
    { id: 'schema', from: 'catalog', to: 'db', label: 'own schema', d: 'M356,108 C560,30 820,60 870,206' },
    { id: 'placed', from: 'ordering', to: 'bus', label: 'OrderPlaced', d: 'M532,312 C556,330 572,342 584,348' },
    { id: 'bill', from: 'bus', to: 'billing', d: 'M622,332 C650,290 670,250 686,222' },
  ],
  steps: [
    {
      calls: ['visit', 'route'],
      nodes: ['client', 'host', 'ordering'],
      at: [90, 110],
      caption: { en: 'A guest comes through the one gate and is shown to the front room. One house, one address.', vi: 'Khách qua cổng duy nhất và được mời vào gian giữa. Một ngôi nhà, một địa chỉ.' },
    },
    {
      calls: ['price', 'schema'],
      nodes: ['ordering', 'catalog', 'db'],
      at: [720, 80],
      caption: { en: 'The front room asks the storeroom through its door for a price. Nobody rummages in another room’s drawers.', vi: 'Gian giữa hỏi giá gian kho qua cửa. Không ai lục ngăn tủ của gian khác.' },
    },
    {
      calls: ['placed', 'bill'],
      nodes: ['ordering', 'bus', 'billing'],
      at: [820, 360],
      caption: { en: 'Once agreed, a note goes through the doorway on a tray, and the accounts room records it in its own time.', vi: 'Thỏa thuận xong, mảnh giấy được đưa qua cửa trên khay, và gian sổ sách tự ghi lại khi rảnh.' },
    },
  ],
  untagged: [],
  Art: function ModularMonolithArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <Hills y={230} amp={20} seed={8} step={100} color={TINT.green} />
          <rect x={0} y={378} width={960} height={62} fill={TINT.ground} />
          <line x1={0} y1={379} x2={960} y2={379} stroke={TINT.groundEdge} strokeWidth={3} />
          <BlossomTree x={920} y={FEET} s={0.6} flower="mai" pale />
          <Caption x={330} y={424}>{vi ? 'Gian kho' : 'Storeroom'}</Caption>
          <Caption x={514} y={424}>{vi ? 'Gian giữa' : 'Front room'}</Caption>
          <Caption x={697} y={424}>{vi ? 'Gian sổ sách' : 'Accounts'}</Caption>
        </Backdrop>

        {/* The guest at the gate, with a gift */}
        <Part node="client">
          <Person x={54} y={FEET} s={1.05} robe={PIGMENT.red} pants={PIGMENT.woodDark} hat="nonLa" pose="hold">
            <rect x={-10} y={-66} width={20} height={14} fill={PIGMENT.yellow} stroke={INK} strokeWidth={1.6} />
          </Person>
        </Part>

        {/* One gate, one roof, one foundation, and the frames between rooms */}
        <Part node="host">
          <Gate cx={140} y={FEET} w={130} h={84} />
          <rect x={FRAMES[0] - 10} y={FEET - 10} width={FRAMES[3] - FRAMES[0] + 20} height={12} fill={PIGMENT.stone} stroke={INK} strokeWidth={2.2} />
          <rect x={FRAMES[0]} y={EAVE} width={FRAMES[3] - FRAMES[0]} height={FEET - 10 - EAVE} fill={TINT.amber} stroke={INK} strokeWidth={2} />
          {FRAMES.map(x => <rect key={x} x={x - 7} y={EAVE} width={14} height={FEET - 10 - EAVE} fill={PIGMENT.wood} stroke={INK} strokeWidth={2.2} />)}
          <Roof cx={(FRAMES[0] + FRAMES[3]) / 2} y={EAVE} w={FRAMES[3] - FRAMES[0] + 80} h={74} />
        </Part>

        {/* The storeroom: goods and prices on its own shelves */}
        <Part node="catalog">
          <Shelf x={260} y={FEET - 10} w={110} h={124} rows={2} />
          {[0, 1].map(row => [0, 1].map(i => (
            <Jar key={`${row}${i}`} x={290 + i * 48} y={FEET - 14 - row * 41} s={0.72} color={row ? PIGMENT.blue : PIGMENT.green} />
          )))}
          <Person x={394} y={FEET - 10} s={0.95} robe={PIGMENT.green} pants={PIGMENT.greenDark} hat="khanXep" pose="stand" flip />
        </Part>

        {/* The front room: the host receives the guest over tea */}
        <Part node="ordering">
          <Table x={470} y={FEET - 10} w={80} h={30} />
          <Person x={540} y={FEET - 10} s={1} robe={PIGMENT.blue} pants={PIGMENT.blueDark} hat="khanXep" pose="hold" />
        </Part>

        {/* The tray in the doorway between the front room and the accounts room */}
        <Part node="bus">
          <NoteTray x={FRAMES[2]} y={FEET - 10} />
        </Part>

        {/* The accounts room: money chest and abacus */}
        <Part node="billing">
          <Chest x={660} y={FEET - 10} w={64} h={40} color={PIGMENT.red} />
          <Abacus x={700} y={FEET - 54} w={60} h={34} />
          <Person x={754} y={FEET - 10} s={0.95} robe={PIGMENT.amber} pants={PIGMENT.woodDark} hat="official" pose="work" flip />
        </Part>

        {/* The one cabinet, with a row of drawers for each room */}
        <Part node="db">
          <DrawerCabinet x={826} y={FEET} w={96} h={120} cols={3} rows={3} />
        </Part>
      </>
    )
  },
}

export default modularMonolith
