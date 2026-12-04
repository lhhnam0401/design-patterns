import { Person } from '../print/figures'
import { Sack } from '../print/market'
import { INK, PIGMENT, TINT } from '../print/pigments'
import { Jar, Lantern, Pot, Shelf, Table } from '../print/props'
import { Backdrop, Caption, Part } from '../print/structure'
import type { SceneArtProps, TopicPlateDefinition } from '../types'
import { Bowl } from './parts/kitchen'

const FEET = 378
/** The two partitions: front of the shop | kitchen | storeroom. */
const WALLS = [330, 616] as const

/** A wooden partition with a doorway curtain, `x` its centre. */
function Partition({ x }: { x: number }) {
  return (
    <g stroke={INK} strokeLinejoin="round">
      <rect x={x - 8} y={110} width={16} height={270} fill={PIGMENT.woodDark} strokeWidth={2.4} />
      <rect x={x - 22} y={110} width={44} height={14} fill={PIGMENT.wood} strokeWidth={2.2} />
      {[-14, -4, 6].map(dx => (
        <rect key={dx} x={x + dx} y={124} width={8} height={70} fill={dx === -4 ? PIGMENT.red : TINT.red} strokeWidth={1.4} />
      ))}
    </g>
  )
}

const layered: TopicPlateDefinition = {
  slug: 'layered',
  title: { en: 'Layered architecture: the phở shop, front to back', vi: 'Kiến trúc phân lớp: quán phở, từ ngoài vào trong' },
  setting: 'interior',
  pins: [
    { nodeId: 'diner', caption: { en: 'a diner who only ever talks to the waiter', vi: 'thực khách chỉ nói chuyện với người chạy bàn' }, at: [64, 330] },
    { nodeId: 'ui', caption: { en: 'the waiter: takes the order, brings the bowl', vi: 'người chạy bàn: nhận món, bưng tô ra' }, at: [232, 200] },
    { nodeId: 'kitchen', caption: { en: 'the cook, who decides what goes in the bowl', vi: 'người nấu, quyết định trong tô có gì' }, at: [470, 150] },
    { nodeId: 'store', caption: { en: 'the storeroom keeper, who fetches what the cook asks for', vi: 'người giữ kho, lấy thứ người nấu cần' }, at: [700, 250], side: 'left' },
    { nodeId: 'db', caption: { en: 'shelves of bones, noodles and herbs', vi: 'kệ xương, bánh phở và rau thơm' }, at: [870, 180], showName: false },
  ],
  calls: [
    { id: 'order', from: 'diner', to: 'ui', label: 'order', d: 'M92,282 C130,250 170,248 204,262' },
    { id: 'place', from: 'ui', to: 'kitchen', label: 'placeOrder', d: 'M262,250 C320,206 380,206 432,232' },
    { id: 'find', from: 'kitchen', to: 'store', label: 'findDish', d: 'M520,236 C570,206 630,206 676,236' },
    { id: 'fetch', from: 'store', to: 'db', d: 'M724,262 C770,236 806,230 840,240' },
    { id: 'goods', from: 'db', to: 'store', kind: 'return', d: 'M836,300 C800,316 766,318 734,306' },
    { id: 'handed', from: 'store', to: 'kitchen', kind: 'return', d: 'M664,300 C620,322 570,324 530,306' },
    { id: 'bowl', from: 'kitchen', to: 'ui', kind: 'return', d: 'M424,300 C370,326 310,326 268,306' },
  ],
  steps: [
    {
      calls: ['order', 'place'],
      nodes: ['diner', 'ui', 'kitchen'],
      at: [150, 120],
      caption: { en: 'A diner orders a bowl of brisket phở. The waiter passes the order to the kitchen in the kitchen’s own words.', vi: 'Thực khách gọi một tô phở nạm. Người chạy bàn chuyển món vào bếp bằng chính cách gọi của bếp.' },
    },
    {
      calls: ['find', 'fetch'],
      nodes: ['kitchen', 'store', 'db'],
      at: [620, 80],
      caption: { en: 'The cook asks the storeroom for brisket; only the keeper knows which shelf it is on.', vi: 'Người nấu hỏi kho lấy thịt nạm; chỉ người giữ kho biết nó nằm ở kệ nào.' },
    },
    {
      calls: ['goods', 'handed', 'bowl'],
      nodes: ['db', 'store', 'kitchen', 'ui'],
      at: [470, 400],
      caption: { en: 'Each layer hands back only to the one in front of it. The waiter never walks into the storeroom.', vi: 'Mỗi lớp chỉ trả lại cho lớp ngay trước nó. Người chạy bàn không bao giờ bước vào kho.' },
    },
  ],
  untagged: [],
  Art: function LayeredArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <rect x={0} y={96} width={960} height={284} fill={TINT.amber} opacity={0.55} />
          <rect x={WALLS[0]} y={96} width={WALLS[1] - WALLS[0]} height={284} fill={TINT.red} opacity={0.35} />
          <rect x={WALLS[1]} y={96} width={960 - WALLS[1]} height={284} fill={TINT.ink} opacity={0.4} />
          {WALLS.map(x => <Partition key={x} x={x} />)}
          <Lantern x={120} y={140} r={14} color={PIGMENT.red} cord={30} />
          <rect x={0} y={378} width={960} height={62} fill={TINT.ground} />
          <line x1={0} y1={379} x2={960} y2={379} stroke={INK} strokeWidth={2.4} />
          <Caption x={165} y={424}>{vi ? 'Gian ngoài' : 'Front of the shop'}</Caption>
          <Caption x={473} y={424}>{vi ? 'Gian bếp' : 'The cooking room'}</Caption>
          <Caption x={788} y={424}>{vi ? 'Gian kho' : 'The back room'}</Caption>
        </Backdrop>

        {/* The diner at a low table, calling for a bowl */}
        <Part node="diner">
          <Table x={14} y={FEET} w={110} h={34} />
          <Bowl x={40} y={FEET - 38} w={28} />
          <Person x={92} y={FEET} s={1.05} robe={PIGMENT.blue} pants={PIGMENT.blueDark} pose="wave" />
        </Part>

        {/* The waiter with a steaming bowl on a tray */}
        <Part node="ui">
          <Person x={232} y={FEET} s={1.15} robe={PIGMENT.white} pants={PIGMENT.iron} hat="none" pose="hold" long={false}>
            <rect x={-20} y={-62} width={40} height={6} fill={PIGMENT.wood} stroke={INK} strokeWidth={1.8} />
            <Bowl x={0} y={-62} w={26} steam />
          </Person>
        </Part>

        {/* The cook at the broth pot */}
        <Part node="kitchen">
          <Pot x={420} y={FEET} w={96} color={PIGMENT.iron} broth={PIGMENT.amber} />
          <Person x={510} y={FEET} s={1.15} robe={PIGMENT.green} pants={PIGMENT.greenDark} hat="khanXep" pose="work" flip />
          <Table x={540} y={FEET} w={60} h={26} color={PIGMENT.woodDark} />
          <Bowl x={556} y={FEET - 30} w={22} />
          <Bowl x={584} y={FEET - 30} w={22} />
        </Part>

        {/* The storeroom keeper, reaching for a sack */}
        <Part node="store">
          <Person x={690} y={FEET} s={1.1} robe={PIGMENT.amber} pants={PIGMENT.woodDark} hat="nonLa" pose="reach" />
          <Sack x={740} y={FEET} s={0.7} color={PIGMENT.straw} tag={PIGMENT.red} />
        </Part>

        {/* Shelves of bones, noodles and herbs */}
        <Part node="db">
          <Shelf x={800} y={FEET} w={140} h={190} rows={3} />
          {[0, 1, 2].map(row => (
            <g key={row}>
              {[0, 1, 2].map(i => (
                <Jar key={i} x={826 + i * 44} y={[372, 330, 283][row]} s={0.8} color={[PIGMENT.amber, PIGMENT.green, PIGMENT.blue][(i + row) % 3]} />
              ))}
            </g>
          ))}
        </Part>
      </>
    )
  },
}

export default layered
