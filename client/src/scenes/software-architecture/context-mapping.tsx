import { Person } from '../print/figures'
import { Basket, Sack, Stall } from '../print/market'
import { Hills, Sun } from '../print/nature'
import { INK, PIGMENT, TINT } from '../print/pigments'
import { Table } from '../print/props'
import { Abacus, CoinStack, Ledger } from '../print/records'
import { Backdrop, Caption, Part } from '../print/structure'
import { Cart } from '../print/vehicles'
import type { SceneArtProps, TopicPlateDefinition } from '../types'

const FEET = 378
const BORDER = 530

/** A stone border marker (cột mốc) with a rounded top. `x` is its centre, `y` the ground. Always scenery. */
function Marker({ x, y }: { x: number; y: number }) {
  return (
    <g stroke={INK} strokeOpacity={0.6} strokeWidth={1.6}>
      <path d={`M${x - 16},${y} L${x - 16},${y - 70} Q${x},${y - 86} ${x + 16},${y - 70} L${x + 16},${y} Z`} fill={TINT.ink} />
      <rect x={x - 24} y={y - 8} width={48} height={8} fill={TINT.groundEdge} />
    </g>
  )
}

/** A steelyard (cân đòn): a beam with a hanging pan and a sliding weight, held at `x, y`. */
function Steelyard({ x, y }: { x: number; y: number }) {
  return (
    <g stroke={INK} strokeLinejoin="round">
      <line x1={x - 34} y1={y} x2={x + 40} y2={y - 6} stroke={PIGMENT.woodDark} strokeWidth={3.4} strokeLinecap="round" />
      <path d={`M${x - 30},${y} L${x - 42},${y + 30} M${x - 30},${y} L${x - 18},${y + 30}`} strokeWidth={1.2} fill="none" />
      <path d={`M${x - 48},${y + 30} Q${x - 30},${y + 42} ${x - 12},${y + 30} Z`} fill={PIGMENT.bronze} strokeWidth={1.8} />
      <line x1={x + 26} y1={y - 5} x2={x + 26} y2={y + 12} strokeWidth={1.2} />
      <rect x={x + 21} y={y + 12} width={10} height={12} fill={PIGMENT.iron} strokeWidth={1.4} />
    </g>
  )
}

const contextMapping: TopicPlateDefinition = {
  slug: 'context-mapping',
  title: { en: 'Context mapping: the border market at Lạng Sơn', vi: 'Bản đồ ngữ cảnh: chợ biên giới Lạng Sơn' },
  setting: 'dawn',
  pins: [
    { nodeId: 'ship', caption: { en: 'our carter: told when goods are ready, on terms we agreed', vi: 'người kéo xe của mình: được báo khi hàng sẵn sàng, theo điều đã thỏa thuận' }, at: [90, 300] },
    { nodeId: 'orders', caption: { en: 'our trader, who keeps our own words and units', vi: 'thương lái phía mình, giữ nguyên từ ngữ và đơn vị của mình' }, at: [260, 200] },
    { nodeId: 'acl', caption: { en: 'the interpreter: converts words, weights and what a price includes', vi: 'người phiên dịch: đổi lời, đổi cân, nói rõ giá đã gồm những gì' }, at: [430, 270] },
    { nodeId: 'erp', caption: { en: 'the old trader across the border, who counts in his own codes', vi: 'lão thương nhân bên kia biên giới, tính theo mã riêng của ông' }, at: [660, 170] },
    { nodeId: 'pay', caption: { en: 'the money changer: we simply follow his rate board', vi: 'người đổi tiền: phía mình cứ theo bảng giá của ông' }, at: [860, 110], side: 'left' },
  ],
  calls: [
    { id: 'ask', from: 'orders', to: 'acl', label: 'customer?', d: 'M292,236 C340,232 380,244 406,262' },
    { id: 'codes', from: 'acl', to: 'erp', label: 'KH_MST', d: 'M454,250 C510,200 570,186 630,184' },
    { id: 'reply', from: 'erp', to: 'acl', kind: 'return', d: 'M640,214 C590,250 520,282 458,290' },
    { id: 'answer', from: 'acl', to: 'orders', kind: 'return', d: 'M404,296 C360,300 320,286 290,262' },
    { id: 'pay', from: 'orders', to: 'pay', label: 'their API as is', d: 'M284,180 C400,60 680,40 832,100' },
    { id: 'ready', from: 'orders', to: 'ship', label: 'OrderReady', d: 'M236,226 C190,240 150,260 116,286' },
  ],
  steps: [
    {
      calls: ['ask', 'codes'],
      nodes: ['orders', 'acl', 'erp'],
      at: [520, 330],
      caption: { en: 'Our trader asks about a buyer in plain words; the interpreter turns that into the old trader’s codes.', vi: 'Thương lái phía mình hỏi về một người mua bằng lời thường; người phiên dịch đổi thành mã của lão thương nhân.' },
    },
    {
      calls: ['reply', 'answer'],
      nodes: ['erp', 'acl', 'orders'],
      at: [330, 110],
      caption: { en: 'The answer comes back translated. Our side never learns the codes, and they never leak into our books.', vi: 'Câu trả lời được dịch lại. Phía mình không cần học các mã ấy, và chúng không lọt vào sổ sách của mình.' },
    },
    {
      calls: ['pay'],
      nodes: ['orders', 'pay'],
      at: [720, 60],
      caption: { en: 'For money, our trader simply uses the changer’s own rates and terms: a conformist, by choice.', vi: 'Với tiền bạc, thương lái cứ dùng tỷ giá và điều kiện của người đổi tiền: chủ động chọn đi theo.' },
    },
    {
      calls: ['ready'],
      nodes: ['orders', 'ship'],
      at: [200, 370],
      caption: { en: 'When goods are ready, our trader tells the carter, who agreed terms with us as his supplier.', vi: 'Khi hàng sẵn sàng, thương lái báo người kéo xe, người đã thỏa thuận điều kiện với mình như với nhà cung cấp.' },
    },
  ],
  untagged: [],
  Art: function ContextMappingArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <Sun x={90} y={70} r={24} />
          <Hills y={200} amp={46} seed={21} step={100} color={TINT.green} />
          <rect x={0} y={378} width={960} height={62} fill={TINT.ground} />
          <line x1={0} y1={379} x2={960} y2={379} stroke={TINT.groundEdge} strokeWidth={3} />
          <line x1={BORDER} y1={300} x2={BORDER} y2={440} stroke={INK} strokeWidth={2} strokeDasharray="10 8" opacity={0.5} />
          <Marker x={BORDER} y={FEET} />
          <Caption x={260} y={424}>{vi ? 'Bên này biên giới' : 'Our side of the border'}</Caption>
          <Caption x={750} y={424}>{vi ? 'Bên kia biên giới' : 'The other side'}</Caption>
        </Backdrop>

        {/* Our carter and his cart */}
        <Part node="ship">
          <Cart x={66} y={FEET} w={90} load={PIGMENT.straw} />
          <Person x={132} y={FEET} s={0.95} robe={PIGMENT.green} pants={PIGMENT.woodDark} hat="nonLa" pose="stand" long={false} />
        </Part>

        {/* Our trader at our own stall */}
        <Part node="orders">
          <Stall x={262} y={FEET} w={130} awning={PIGMENT.red}>
            <Basket x={240} y={FEET - 34} w={40} fill={PIGMENT.yellow} />
            <Sack x={286} y={FEET - 34} s={0.55} color={PIGMENT.straw} tag={PIGMENT.red} />
          </Stall>
          <Person x={262} y={FEET} s={1.05} robe={PIGMENT.blue} pants={PIGMENT.blueDark} hat="khanXep" pose="point" />
        </Part>

        {/* The interpreter, standing between the two sides */}
        <Part node="acl">
          <Person x={428} y={FEET} s={1.1} robe={PIGMENT.yellow} pants={PIGMENT.woodDark} hat="nonLa" pose="wave" />
        </Part>

        {/* The old trader across the border, with his steelyard and coded ledger */}
        <Part node="erp">
          <Table x={600} y={FEET} w={84} h={36} color={PIGMENT.woodDark} />
          <Ledger x={636} y={FEET - 40} w={56} h={30} rows={3} />
          <Person x={710} y={FEET} s={1.1} robe={PIGMENT.amber} pants={PIGMENT.amberDark} hat="topknot" pose="reach" flip>
            <g transform="scale(-1,1)">
              <Steelyard x={-30} y={-62} />
            </g>
          </Person>
        </Part>

        {/* The money changer with his rates and coins */}
        <Part node="pay">
          <Table x={790} y={FEET} w={90} h={34} />
          <CoinStack x={812} y={FEET - 38} count={5} />
          <CoinStack x={840} y={FEET - 38} count={3} />
          <Abacus x={790} y={FEET - 96} w={70} h={40} />
          <Person x={904} y={FEET} s={1.05} robe={PIGMENT.green} pants={PIGMENT.greenDark} hat="official" pose="hold" flip />
        </Part>
      </>
    )
  },
}

export default contextMapping
