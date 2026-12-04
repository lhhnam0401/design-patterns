import { Roof } from '../print/architecture'
import { Person } from '../print/figures'
import { Basket } from '../print/market'
import { GroundBand, LanternString } from '../print/nature'
import { INK, PAPER_LIGHT, PIGMENT, TINT } from '../print/pigments'
import { HangingScroll, Jar, Pot } from '../print/props'
import { Backdrop, Caption, Part } from '../print/structure'
import type { PlateDefinition, SceneArtProps, SceneCall } from '../types'

const FEET = 378
const COUNTER = 380
const WALL = 520

/** A packet of cốm wrapped in a lotus leaf, tied with straw. `x` is its centre, `y` its foot. */
function ComPacket({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path d={`M${x - 13},${y} L${x - 10},${y - 16} L${x + 10},${y - 16} L${x + 13},${y} Z`} fill={PIGMENT.leaf} stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />
      <line x1={x} y1={y - 16} x2={x} y2={y} stroke={PIGMENT.straw} strokeWidth={2} />
    </g>
  )
}

const encapsulation: PlateDefinition<SceneCall> = {
  slug: 'encapsulation',
  title: { en: 'Encapsulation: the counter faces the street, the recipe stays inside', vi: 'Đóng gói: quầy hướng ra phố, công thức ở trong nhà' },
  setting: 'dawn',
  pins: [
    { nodeId: 'client', caption: { en: 'customers deal with the counter, never the kitchen', vi: 'khách chỉ giao dịch ở quầy, không vào bếp' }, at: [70, 200] },
    { nodeId: 'bakery', methods: ['bake', 'sell', 'inStock'], caption: { en: 'the family shop: a counter in front, recipe and stock in the back room', vi: 'cửa hàng gia đình: quầy phía trước, công thức và hàng ở gian trong' }, at: [560, 140] },
  ],
  calls: [
    { id: 'bake', nodeId: 'bakery', method: 'bake', d: 'M112,242 C220,150 400,150 470,230' },
    { id: 'sell', nodeId: 'bakery', method: 'sell', d: 'M116,290 C190,272 260,272 316,292' },
    { id: 'in-stock', nodeId: 'bakery', method: 'inStock', d: 'M112,326 C190,352 266,352 322,334' },
  ],
  steps: [
    {
      calls: ['bake'],
      nodes: ['client', 'bakery'],
      at: [260, 130],
      caption: { en: 'Order two batches: the family bakes 20 cakes behind the wall, following steps nobody outside sees.', vi: 'Đặt hai mẻ: gia đình làm 20 chiếc bánh sau bức vách, theo các bước người ngoài không thấy.' },
    },
    {
      calls: ['sell'],
      nodes: ['client', 'bakery'],
      at: [250, 250],
      caption: { en: 'A customer buys 5 cakes at the counter.', vi: 'Một khách mua 5 chiếc ở quầy.' },
    },
    {
      calls: ['sell'],
      nodes: ['client', 'bakery'],
      at: [180, 380],
      caption: { en: 'Another asks for 30. The counter guards the rule: only 15 are left, so nothing is sold.', vi: 'Người khác hỏi 30 chiếc. Quầy giữ quy tắc: chỉ còn 15, nên không bán.' },
    },
    {
      calls: ['in-stock'],
      nodes: ['client', 'bakery'],
      at: [300, 400],
      caption: { en: 'Anyone may ask how many are in stock. Nobody can reach in and change the count.', vi: 'Ai cũng có thể hỏi còn bao nhiêu bánh. Không ai thò tay vào sửa con số được.' },
    },
  ],
  untagged: [],
  Art: function EncapsulationArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <rect x={-10} y={140} width={240} height={240} fill={TINT.yellow} stroke={INK} strokeOpacity={0.3} strokeWidth={1.5} />
          <LanternString x0={0} x1={240} y={150} sag={12} count={3} />
          <GroundBand />
          <Caption x={160} y={424}>{vi ? 'Phố cổ Hà Nội' : 'Hanoi’s old quarter'}</Caption>
        </Backdrop>

        <Part node="client">
          <Person x={74} y={FEET} s={1.2} robe={PIGMENT.blue} pants={PIGMENT.blueDark} hat="nonLa" pose="reach" long={false} />
          <Basket x={30} y={FEET} w={36} />
        </Part>

        {/* One shophouse: the counter faces the street, the back room is closed off */}
        <Part node="bakery">
          <rect x={300} y={196} width={600} height={FEET - 196} fill={PIGMENT.straw} stroke={INK} strokeWidth={3} />
          <Roof cx={600} y={198} w={640} h={60} />
          {/* The counter, open to the street */}
          <rect x={312} y={290} width={180} height={FEET - 290} fill={PIGMENT.wood} stroke={INK} strokeWidth={2.6} />
          <line x1={316} y1={302} x2={488} y2={302} stroke={PIGMENT.woodDark} strokeWidth={2} />
          {[338, 368, 398, 428, 458].map(x => <ComPacket key={x} x={x} y={290} />)}
          <Person x={COUNTER + 60} y={290} s={0.9} robe={PIGMENT.red} pants={PIGMENT.redDark} hat="bun" pose="hold" flip />
          {/* The wall, with a small hatch for handing cakes through */}
          <rect x={WALL} y={204} width={22} height={FEET - 204} fill={PIGMENT.woodDark} stroke={INK} strokeWidth={2.6} />
          <rect x={WALL - 2} y={258} width={26} height={22} fill={PAPER_LIGHT} stroke={INK} strokeWidth={2} />
          {/* The back room: the recipe on the wall, the stove, the young rice */}
          <rect x={WALL + 22} y={204} width={356} height={FEET - 204} fill={PIGMENT.amberDark} stroke={INK} strokeWidth={2} />
          <HangingScroll x={580} y={214} w={70} h={64} lines={3} />
          <Pot x={720} y={FEET} w={66} broth={PIGMENT.leaf} />
          <Jar x={850} y={FEET} s={1.1} color={PIGMENT.amber} />
          <Person x={790} y={FEET} s={1.1} robe={PIGMENT.green} pants={PIGMENT.woodDark} hat="khanXep" pose="work" flip />
          <Caption x={710} y={250} fill={PAPER_LIGHT}>{vi ? 'Gian trong' : 'Back room'}</Caption>
        </Part>
      </>
    )
  },
}

export default encapsulation
