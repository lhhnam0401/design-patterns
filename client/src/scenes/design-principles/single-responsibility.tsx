import { Person } from '../print/figures'
import { LanternString, GroundBand } from '../print/nature'
import { INK, PIGMENT, TINT } from '../print/pigments'
import { Pot, Scroll, Table } from '../print/props'
import { Abacus, Ledger } from '../print/records'
import { Backdrop, Caption, Part } from '../print/structure'
import type { PlateDefinition, SceneArtProps, SceneCall } from '../types'

const FEET = 378
const POLE = 190

/** A low wooden stool (ghế đẩu) seen from the side. `x` is its centre, `y` the ground. */
function Stool({ x, y, w = 40, h = 26 }: { x: number; y: number; w?: number; h?: number }) {
  return (
    <g stroke={INK} strokeWidth={2.2} strokeLinejoin="round">
      <rect x={x - w / 2} y={y - h} width={w} height={6} fill={PIGMENT.red} />
      <path d={`M${x - w / 2 + 4},${y - h + 6} L${x - w / 2 + 2},${y} M${x + w / 2 - 4},${y - h + 6} L${x + w / 2 - 2},${y}`} fill="none" />
    </g>
  )
}

/** A bowl of phở with a wisp of steam. `x` is its centre, `y` its foot. */
function PhoBowl({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-14,-12 L14,-12 Q12,0 0,0 Q-12,0 -14,-12 Z" fill={PIGMENT.white} stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />
      <ellipse cx={0} cy={-12} rx={14} ry={3} fill={PIGMENT.amber} stroke={INK} strokeWidth={1.4} />
      <path d="M-4,-17 q-4,-6 0,-12 M4,-17 q-4,-6 0,-12" stroke={TINT.ink} strokeWidth={1.6} fill="none" />
    </g>
  )
}

const singleResponsibility: PlateDefinition<SceneCall> = {
  slug: 'single-responsibility',
  title: { en: 'Single Responsibility: the phở carrier’s pole', vi: 'Đơn trách nhiệm: chiếc đòn gánh phở' },
  setting: 'dusk',
  pins: [
    { nodeId: 'client', caption: { en: 'a customer waiting by a street stool', vi: 'khách chờ bên chiếc ghế đẩu' }, at: [84, 340] },
    { nodeId: 'stall', methods: ['serve'], caption: { en: 'the pole: carries the three, keeps no rules of its own', vi: 'đòn gánh: gánh cả ba, không giữ quy tắc nào của riêng mình' }, at: [420, 170] },
    { nodeId: 'cook', methods: ['cook'], caption: { en: 'answers only to the recipe', vi: 'chỉ chịu trách nhiệm trước công thức' }, at: [300, 320] },
    { nodeId: 'ledger', methods: ['record', 'total'], caption: { en: 'answers only to the bookkeeper', vi: 'chỉ chịu trách nhiệm trước người giữ sổ' }, at: [520, 330] },
    { nodeId: 'printer', methods: ['formatReceipt'], caption: { en: 'answers only to the customers', vi: 'chỉ chịu trách nhiệm trước khách' }, at: [790, 250], side: 'left' },
  ],
  calls: [
    { id: 'serve', nodeId: 'stall', method: 'serve', d: 'M112,262 C150,214 210,196 262,196' },
    { id: 'cook', nodeId: 'cook', method: 'cook', d: 'M330,200 C318,226 304,248 290,268' },
    { id: 'record', nodeId: 'ledger', method: 'record', d: 'M500,200 C512,232 528,262 540,286' },
    { id: 'format', nodeId: 'printer', method: 'formatReceipt', d: 'M700,200 C720,214 740,222 760,224' },
    { id: 'total', nodeId: 'ledger', method: 'total', d: 'M100,250 C170,70 470,70 556,180' },
  ],
  steps: [
    {
      calls: ['serve'],
      nodes: ['client', 'stall'],
      at: [200, 170],
      caption: { en: 'A customer asks for a large bowl of phở tái. The order goes to the stall and nowhere else.', vi: 'Khách gọi một bát phở tái to. Đơn đến quầy phở và chỉ đến đó.' },
    },
    {
      calls: ['cook'],
      nodes: ['stall', 'cook'],
      at: [330, 230],
      caption: { en: 'The stall hands the dish to the cook, who picks the broth and fills a bowl.', vi: 'Quầy chuyển món cho người nấu; người nấu chọn nước dùng và múc ra bát.' },
    },
    {
      calls: ['record'],
      nodes: ['stall', 'ledger'],
      at: [470, 250],
      caption: { en: 'Then to the ledger, which knows the price list and writes the sale down.', vi: 'Rồi đến sổ thu, nơi biết bảng giá và ghi lại món vừa bán.' },
    },
    {
      calls: ['format'],
      nodes: ['stall', 'printer'],
      at: [870, 180],
      caption: { en: 'Last, the receipt writer words the bill. A Vietnamese receipt would change only this corner.', vi: 'Cuối cùng, người viết hóa đơn soạn chữ. Muốn hóa đơn tiếng Việt thì chỉ góc này thay đổi.' },
    },
    {
      calls: ['total'],
      nodes: ['client', 'ledger'],
      at: [300, 90],
      caption: { en: 'At closing time the day’s takings come from the ledger alone; the cook never touches the money.', vi: 'Cuối ngày, doanh thu chỉ lấy từ sổ thu; người nấu không bao giờ đụng tới tiền.' },
    },
  ],
  untagged: [],
  Art: function SingleResponsibilityArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          {/* A street of shophouses at dusk */}
          {[0, 1, 2, 3].map(i => (
            <rect key={i} x={i * 250 - 20} y={96 + (i % 2) * 18} width={240} height={300} fill={i % 2 ? TINT.amber : TINT.yellow} stroke={INK} strokeOpacity={0.3} strokeWidth={1.5} />
          ))}
          <LanternString x0={40} x1={920} y={116} sag={16} count={7} />
          <GroundBand />
          <Caption x={480} y={424}>{vi ? 'Gánh phở đầu ngõ' : 'The phở stall at the lane’s end'}</Caption>
        </Backdrop>

        {/* The customer waits on a stool with an empty bowl */}
        <Part node="client">
          <Stool x={122} y={FEET} />
          <Person x={80} y={FEET} s={1.15} robe={PIGMENT.blue} pants={PIGMENT.blueDark} pose="hold" long={false}>
            <PhoBowl x={0} y={-50} />
          </Person>
        </Part>

        {/* The shoulder pole on two trestles: three loads hang from it, none from another */}
        <Part node="stall">
          {[260, 860].map(x => (
            <path key={x} d={`M${x - 16},${FEET} L${x},${POLE} L${x + 16},${FEET}`} fill="none" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          ))}
          {[260, 860].map(x => (
            <path key={x} d={`M${x - 16},${FEET} L${x},${POLE} L${x + 16},${FEET}`} fill="none" stroke={PIGMENT.wood} strokeWidth={3} strokeLinejoin="round" />
          ))}
          <line x1={240} y1={POLE} x2={880} y2={POLE} stroke={INK} strokeWidth={9} strokeLinecap="round" />
          <line x1={240} y1={POLE} x2={880} y2={POLE} stroke={PIGMENT.wood} strokeWidth={5} strokeLinecap="round" />
          {[330, 520, 700].map(x => (
            <path key={x} d={`M${x - 12},${POLE + 26} L${x},${POLE} L${x + 12},${POLE + 26}`} fill="none" stroke={INK} strokeWidth={1.6} />
          ))}
        </Part>

        {/* The cook ladles broth from the pot */}
        <Part node="cook">
          <Pot x={330} y={FEET} w={78} broth={PIGMENT.amber} />
          <Person x={392} y={FEET} s={1.15} robe={PIGMENT.red} pants={PIGMENT.woodDark} hat="nonLa" long={false} pose="work" flip />
        </Part>

        {/* The bookkeeper with the sales ledger and an abacus */}
        <Part node="ledger">
          <Table x={460} y={FEET} w={160} h={34} />
          <Ledger x={500} y={FEET - 40} w={70} h={40} rows={4} />
          <Abacus x={548} y={FEET - 38} w={62} h={40} />
          <Person x={628} y={FEET} s={1.1} robe={PIGMENT.green} pants={PIGMENT.woodDark} hat="khanXep" pose="reach" flip />
        </Part>

        {/* The receipt writer hands over a slip */}
        <Part node="printer">
          <Person x={760} y={FEET} s={1.1} robe={PIGMENT.amber} pants={PIGMENT.woodDark} hat="bun" pose="hold" />
          <Scroll x={790} y={FEET - 92} w={46} h={34} lines={3} seal={false} rotate={-8} />
        </Part>
      </>
    )
  },
}

export default singleResponsibility
