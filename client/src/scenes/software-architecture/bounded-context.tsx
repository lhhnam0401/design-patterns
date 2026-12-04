import { Person } from '../print/figures'
import { Basket, ShoulderLoad, Stall } from '../print/market'
import { Hills, Sun, Tree } from '../print/nature'
import { INK, PIGMENT, TINT } from '../print/pigments'
import { Shelf, Table } from '../print/props'
import { Dispatch, Ledger } from '../print/records'
import { Granary, Signpost } from '../print/architecture'
import { Backdrop, Caption, Part } from '../print/structure'
import type { SceneArtProps, TopicPlateDefinition } from '../types'

const FEET = 378
const BORDER = 470

/** A heap of small round northern plums (mận Bắc), purple and green. `x` is the centre, `y` the rim. */
function Plums({ x, y }: { x: number; y: number }) {
  const dots: [number, number, string][] = [[-14, -4, PIGMENT.blueDark], [-4, -8, PIGMENT.leaf], [6, -5, PIGMENT.blueDark], [15, -3, PIGMENT.leaf], [0, -14, PIGMENT.blueDark], [-9, -13, PIGMENT.leaf]]
  return <g>{dots.map(([dx, dy, fill]) => <circle key={`${dx}${dy}`} cx={x + dx} cy={y + dy} r={5.5} fill={fill} stroke={INK} strokeWidth={1.4} />)}</g>
}

/** A heap of bell-shaped southern rose apples (mận miền Nam, roi). */
function RoseApples({ x, y }: { x: number; y: number }) {
  return (
    <g stroke={INK} strokeWidth={1.4} strokeLinejoin="round">
      {[[-14, 0], [0, -2], [14, 0], [-7, -12], [7, -12]].map(([dx, dy]) => (
        <path key={`${dx}${dy}`} d={`M${x + dx},${y + dy - 14} C${x + dx - 9},${y + dy - 8} ${x + dx - 10},${y + dy} ${x + dx},${y + dy} C${x + dx + 10},${y + dy} ${x + dx + 9},${y + dy - 8} ${x + dx},${y + dy - 14} Z`} fill={PIGMENT.red} />
      ))}
    </g>
  )
}

const boundedContext: TopicPlateDefinition = {
  slug: 'bounded-context',
  title: { en: 'Bounded context: “mận” in the north and in the south', vi: 'Ngữ cảnh giới hạn: “mận” ngoài Bắc và trong Nam' },
  setting: 'dawn',
  pins: [
    { nodeId: 'shopper', caption: { en: 'a shopper in Hà Nội asking for mận', vi: 'người mua ở Hà Nội hỏi mua mận' }, at: [60, 300] },
    { nodeId: 'sales', caption: { en: 'the northern stall: mận means a small sour plum', vi: 'sạp miền Bắc: mận là quả mận nhỏ, chua' }, at: [200, 200] },
    { nodeId: 'salesdb', caption: { en: 'the stall’s own price book', vi: 'sổ giá riêng của sạp' }, at: [380, 140], showName: false },
    { nodeId: 'events', caption: { en: 'the trader carries a slip across: which fruit, how many', vi: 'thương lái mang tờ phiếu qua: loại quả nào, bao nhiêu' }, at: [520, 262] },
    { nodeId: 'stock', caption: { en: 'the southern depot: mận means a rose apple', vi: 'kho miền Nam: mận là quả roi' }, at: [720, 140], side: 'left' },
    { nodeId: 'stockdb', caption: { en: 'the depot’s own bins, weighed in its own way', vi: 'các ngăn của kho, cân theo cách riêng của kho' }, at: [880, 236], showName: false },
  ],
  calls: [
    { id: 'buy', from: 'shopper', to: 'sales', d: 'M88,290 C120,250 150,240 176,244' },
    { id: 'note', from: 'sales', to: 'salesdb', d: 'M240,224 C290,180 330,164 362,160' },
    { id: 'publish', from: 'sales', to: 'events', label: 'publish', d: 'M260,290 C340,330 430,330 494,292' },
    { id: 'translate', from: 'events', to: 'stock', label: 'translate', d: 'M548,236 C590,180 630,170 676,172' },
    { id: 'bin', from: 'stock', to: 'stockdb', d: 'M760,190 C800,190 836,200 858,218' },
  ],
  steps: [
    {
      calls: ['buy', 'note'],
      nodes: ['shopper', 'sales', 'salesdb'],
      at: [130, 110],
      caption: { en: 'In Hà Nội, “mận” needs no explaining: the stall sells sour plums and writes the sale in its own book.', vi: 'Ở Hà Nội, “mận” chẳng cần giải thích: sạp bán mận chua và ghi vào sổ của mình.' },
    },
    {
      calls: ['publish'],
      nodes: ['sales', 'events'],
      at: [400, 360],
      caption: { en: 'The stall announces only the fact of the order: which item, how many. Not its photos, not its price.', vi: 'Sạp chỉ báo sự việc có đơn: món nào, bao nhiêu. Không kèm ảnh, không kèm giá.' },
    },
    {
      calls: ['translate', 'bin'],
      nodes: ['events', 'stock', 'stockdb'],
      at: [800, 330],
      caption: { en: 'At the border the slip is read in southern words; the depot thinks in weight and bins, never in photos.', vi: 'Qua ranh giới, tờ phiếu được đọc bằng lời miền Nam; kho chỉ nghĩ về cân nặng và ngăn chứa, không nghĩ về ảnh.' },
    },
  ],
  untagged: [],
  Art: function BoundedContextArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <Sun x={880} y={70} r={26} />
          <Hills y={210} amp={34} seed={5} step={100} color={TINT.green} />
          <rect x={BORDER} y={150} width={960 - BORDER} height={232} fill={TINT.yellow} opacity={0.7} />
          <rect x={0} y={378} width={960} height={62} fill={TINT.ground} />
          <line x1={0} y1={379} x2={960} y2={379} stroke={TINT.groundEdge} strokeWidth={3} />
          <line x1={BORDER} y1={150} x2={BORDER} y2={440} stroke={INK} strokeWidth={2} strokeDasharray="10 8" opacity={0.5} />
          <Tree x={420} y={FEET} s={0.7} pale />
          <Caption x={230} y={424}>{vi ? 'Hà Nội: mận là quả mận chua' : 'Hà Nội: mận is a sour plum'}</Caption>
          <Caption x={715} y={424}>{vi ? 'Sài Gòn: mận là quả roi' : 'Sài Gòn: mận is a rose apple'}</Caption>
        </Backdrop>

        {/* The shopper, reaching for the fruit */}
        <Part node="shopper">
          <Person x={62} y={FEET} s={1.1} robe={PIGMENT.blue} pants={PIGMENT.blueDark} hat="nonLa" pose="reach" />
        </Part>

        {/* The northern stall and its seller */}
        <Part node="sales">
          <Stall x={200} y={FEET} w={150} awning={PIGMENT.green}>
            <Basket x={168} y={FEET - 34} w={46} fill={PIGMENT.blueDark} />
            <Plums x={168} y={FEET - 44} />
            <Basket x={232} y={FEET - 34} w={46} fill={PIGMENT.leaf} />
            <Plums x={232} y={FEET - 44} />
          </Stall>
          <Person x={300} y={FEET} s={1.05} robe={PIGMENT.red} pants={PIGMENT.woodDark} hat="khanXep" pose="point" flip />
        </Part>

        {/* The stall's price book on a stool */}
        <Part node="salesdb">
          <Table x={350} y={FEET} w={64} h={40} color={PIGMENT.woodDark} />
          <Ledger x={382} y={FEET - 44} w={56} h={32} rows={3} />
        </Part>

        {/* The trader on the border, an order slip tucked in the load */}
        <Part node="events">
          <Signpost x={BORDER} y={FEET} h={150} bw={70} bh={26} color={PIGMENT.yellow} />
          <Person x={524} y={FEET} s={1.05} robe={PIGMENT.amber} pants={PIGMENT.woodDark} hat="nonLa" pose="hold" long={false}>
            <ShoulderLoad span={40} fill={PIGMENT.red} />
          </Person>
          <Dispatch x={524} y={FEET - 116} w={36} h={22} rotate={-8} />
        </Part>

        {/* The southern depot, its baskets full of rose apples */}
        <Part node="stock">
          <Granary cx={700} y={FEET} w={150} h={112} />
          {[650, 700, 750].map(x => (
            <g key={x}>
              <Basket x={x} y={FEET} w={44} fill={PIGMENT.red} />
              <RoseApples x={x} y={FEET - 12} />
            </g>
          ))}
        </Part>

        {/* The depot's bins, each with a weight */}
        <Part node="stockdb">
          <Shelf x={830} y={FEET} w={110} h={120} rows={2} />
          {[0, 1].map(row => [0, 1, 2].map(i => (
            <rect key={`${row}${i}`} x={842 + i * 30} y={FEET - 82 + row * 40} width={24} height={20} fill={row ? PIGMENT.straw : PIGMENT.bronze} stroke={INK} strokeWidth={1.6} />
          )))}
        </Part>
      </>
    )
  },
}

export default boundedContext
