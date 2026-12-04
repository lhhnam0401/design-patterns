import { Crowd, Person } from '../print/figures'
import { Basket } from '../print/market'
import { Hills, Sun } from '../print/nature'
import { INK, PIGMENT, TINT } from '../print/pigments'
import { Granary, Hut } from '../print/architecture'
import { Backdrop, Caption, Part } from '../print/structure'
import { Boat, Ripples, River } from '../print/water'
import type { SceneArtProps, TopicPlateDefinition } from '../types'

const FAR_BANK = 228
const NEAR_BANK = 362
const FEET = 378

/** A wooden landing stage on posts, `x` its centre and `y` the deck. */
function LandingStage({ x, y, w = 96, posts = 3 }: { x: number; y: number; w?: number; posts?: number }) {
  return (
    <g stroke={INK} strokeLinejoin="round">
      {Array.from({ length: posts }, (_, i) => {
        const px = x - w / 2 + 8 + (i * (w - 16)) / (posts - 1)
        return <rect key={i} x={px - 4} y={y} width={8} height={30} fill={PIGMENT.woodDark} strokeWidth={2} />
      })}
      <rect x={x - w / 2} y={y - 8} width={w} height={10} fill={PIGMENT.wood} strokeWidth={2.4} />
      {[0.25, 0.5, 0.75].map(t => (
        <line key={t} x1={x - w / 2 + w * t} y1={y - 8} x2={x - w / 2 + w * t} y2={y + 2} strokeWidth={1.2} />
      ))}
      {/* Mooring post with a coil of rope */}
      <rect x={x + w / 2 - 12} y={y - 26} width={8} height={18} fill={PIGMENT.wood} strokeWidth={2} />
      <ellipse cx={x + w / 2 - 8} cy={y - 18} rx={7} ry={3} fill="none" stroke={PIGMENT.strawDark} strokeWidth={2} />
    </g>
  )
}

/** A small lorry seen from the side, facing left. `x` is its centre, `y` the road. */
function Lorry({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} stroke={INK} strokeLinejoin="round">
      <rect x={-20} y={-44} width={62} height={34} fill={PIGMENT.green} strokeWidth={2.4} />
      <path d="M-46,-10 L-46,-30 L-36,-40 L-22,-40 L-22,-10 Z" fill={PIGMENT.blue} strokeWidth={2.4} />
      <rect x={-41} y={-34} width={12} height={10} fill={PIGMENT.white} strokeWidth={1.4} />
      <rect x={-48} y={-12} width={92} height={6} fill={PIGMENT.iron} strokeWidth={2} />
      {[-30, 26].map(cx => (
        <circle key={cx} cx={cx} cy={-4} r={8} fill={PIGMENT.iron} strokeWidth={2.2} />
      ))}
      {[-8, 10, 28].map(cx => (
        <circle key={cx} cx={cx} cy={-50} r={7} fill={PIGMENT.yellow} strokeWidth={1.6} />
      ))}
    </g>
  )
}

/** The cây bẹo: a tall pole on a boat with a sample of its goods hung at the top. */
function SignPole({ x, y, h = 150 }: { x: number; y: number; h?: number }) {
  return (
    <g>
      <line x1={x} y1={y} x2={x} y2={y - h} stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <line x1={x} y1={y} x2={x} y2={y - h} stroke={PIGMENT.wood} strokeWidth={3} strokeLinecap="round" />
      {[[-12, 18, PIGMENT.yellow], [12, 26, PIGMENT.green], [-6, 38, PIGMENT.red]].map(([dx, dy, fill]) => (
        <g key={`${dx}-${dy}`}>
          <line x1={x} y1={y - h + 4} x2={x + Number(dx)} y2={y - h + Number(dy) - 8} stroke={INK} strokeWidth={1.4} />
          <ellipse cx={x + Number(dx)} cy={y - h + Number(dy)} rx={8} ry={9} fill={String(fill)} stroke={INK} strokeWidth={1.8} />
        </g>
      ))}
    </g>
  )
}

const hexagonal: TopicPlateDefinition = {
  slug: 'hexagonal',
  title: { en: 'Hexagonal: the floating market and its landing stages', vi: 'Kiến trúc lục giác: chợ nổi và các bến ghe' },
  setting: 'dawn',
  pins: [
    { nodeId: 'buyers', caption: { en: 'traders on the bank who want fruit', vi: 'thương lái trên bờ cần mua trái cây' }, at: [60, 320] },
    { nodeId: 'text', caption: { en: 'a sampan that rows their order out', vi: 'xuồng ba lá chèo đơn hàng ra chợ' }, at: [210, 262], showName: false },
    { nodeId: 'desk', caption: { en: 'the trading boat: prices agreed by the market’s own rules', vi: 'ghe buôn: giá cả theo lệ riêng của chợ' }, at: [450, 250] },
    { nodeId: 'stock', caption: { en: 'the landing stage where goods come in', vi: 'bến nơi hàng được đưa vào' }, at: [660, 190], side: 'left' },
    { nodeId: 'sqlstock', caption: { en: 'today a lorry docks here; tomorrow it could be a boat', vi: 'hôm nay xe tải cập bến này; mai có thể là ghe' }, at: [790, 190], showName: false },
    { nodeId: 'db', caption: { en: 'the warehouse up the road', vi: 'kho hàng trên đường cái' }, at: [905, 190], showName: false },
    { nodeId: 'notifier', caption: { en: 'the landing stage where news goes out', vi: 'bến nơi tin tức được gửi đi' }, at: [660, 360], side: 'left' },
    { nodeId: 'sms', caption: { en: 'a motorboat that carries the message', vi: 'ghe máy chở tin đi' }, at: [790, 320], showName: false },
    { nodeId: 'gateway', caption: { en: 'the post office on the bank', vi: 'bưu điện bên bờ' }, at: [905, 330], showName: false },
  ],
  calls: [
    { id: 'order', from: 'buyers', to: 'text', label: 'order text', d: 'M96,296 C130,276 160,268 188,270' },
    { id: 'place', from: 'text', to: 'desk', label: 'placeOrder', d: 'M234,272 C300,244 360,244 402,256' },
    { id: 'reserve', from: 'desk', to: 'stock', d: 'M500,212 C556,170 596,168 630,180' },
    { id: 'reserved', from: 'stock', to: 'desk', kind: 'return', d: 'M640,214 C600,232 560,236 516,236' },
    { id: 'dock', from: 'sqlstock', to: 'stock', label: 'implements', d: 'M766,198 C740,208 712,206 690,198' },
    { id: 'load', from: 'sqlstock', to: 'db', d: 'M812,178 C842,158 862,158 884,172' },
    { id: 'announce', from: 'desk', to: 'notifier', d: 'M500,290 C556,334 600,350 630,356' },
    { id: 'carry', from: 'sms', to: 'notifier', label: 'implements', d: 'M768,334 C740,350 712,356 690,358' },
    { id: 'send', from: 'sms', to: 'gateway', label: 'SMS', d: 'M814,312 C846,296 866,298 886,312' },
  ],
  steps: [
    {
      calls: ['order', 'place'],
      nodes: ['buyers', 'text', 'desk'],
      at: [300, 200],
      caption: { en: 'A trader on the bank sends an order; the sampan turns it into a request the trading boat understands.', vi: 'Thương lái trên bờ gửi đơn; xuồng ba lá chuyển đơn thành lời đặt hàng mà ghe buôn hiểu được.' },
    },
    {
      calls: ['reserve', 'reserved'],
      nodes: ['desk', 'stock'],
      at: [560, 130],
      caption: { en: 'The trading boat asks its landing stage for the fruit. It never asks what brought the fruit there.', vi: 'Ghe buôn hỏi bến của mình xem có trái cây không. Nó không bao giờ hỏi thứ gì chở trái cây tới.' },
    },
    {
      calls: ['dock', 'load'],
      nodes: ['sqlstock', 'stock', 'db'],
      at: [850, 110],
      caption: { en: 'Behind the stage, a lorry hauls from the warehouse. Swap it for a boat and the market does not notice.', vi: 'Phía sau bến, xe tải chở hàng từ kho. Đổi xe tải lấy ghe thì chợ cũng không hay biết.' },
    },
    {
      calls: ['announce', 'carry', 'send'],
      nodes: ['desk', 'notifier', 'sms', 'gateway'],
      at: [400, 404],
      caption: { en: 'The deal is done; news leaves by the other stage, where a motorboat takes it to the post office.', vi: 'Xong mối hàng; tin được gửi qua bến kia, nơi ghe máy chở tin tới bưu điện.' },
    },
  ],
  untagged: [],
  Art: function HexagonalArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <Sun x={110} y={70} r={26} />
          <Hills y={160} amp={18} seed={33} />
          <path d={`M0,150 L960,150 L960,${FAR_BANK} L0,${FAR_BANK} Z`} fill={TINT.ground} />
          <line x1={600} y1={FAR_BANK - 6} x2={960} y2={FAR_BANK - 6} stroke={TINT.groundEdge} strokeWidth={10} />
          <River top={FAR_BANK} bottom={NEAR_BANK} seed={9} />
          <Ripples x0={260} x1={640} y={340} />
          <path d={`M0,${NEAR_BANK} L960,${NEAR_BANK} L960,440 L0,440 Z`} fill={TINT.ground} />
          <line x1={0} y1={NEAR_BANK} x2={960} y2={NEAR_BANK} stroke={TINT.groundEdge} strokeWidth={3} />
          <Caption x={250} y={424}>{vi ? 'Chợ nổi Cái Răng' : 'Cái Răng floating market'}</Caption>
        </Backdrop>

        {/* The traders on the near bank */}
        <Part node="buyers">
          <Crowd x={60} y={FEET} count={3} s={1} spacing={28} seed={8} />
        </Part>

        {/* A sampan rows the order out */}
        <Part node="text">
          <Boat x={210} y={320} w={84} roof={false} color={PIGMENT.woodDark}>
            <Person x={214} y={308} s={0.7} robe={PIGMENT.amber} pants={PIGMENT.woodDark} hat="nonLa" long={false} pose="work" />
          </Boat>
        </Part>

        {/* The trading boat with its sign pole of fruit */}
        <Part node="desk">
          <Boat x={450} y={318} w={230} roof={false} color={PIGMENT.blue}>
            <SignPole x={370} y={306} h={170} />
            <Basket x={408} y={306} w={40} fill={PIGMENT.green} />
            <Basket x={500} y={306} w={40} fill={PIGMENT.yellow} />
            <Person x={454} y={306} s={0.9} robe={PIGMENT.red} pants={PIGMENT.woodDark} hat="khanXep" pose="point" />
            <Person x={536} y={306} s={0.85} robe={PIGMENT.green} pants={PIGMENT.woodDark} hat="nonLa" long={false} pose="hold" flip />
          </Boat>
        </Part>

        {/* Landing stage for goods, on the far bank */}
        <Part node="stock">
          <LandingStage x={662} y={FAR_BANK + 4} w={90} />
        </Part>

        {/* The lorry that happens to serve it today */}
        <Part node="sqlstock">
          <Lorry x={790} y={FAR_BANK - 4} s={0.95} />
        </Part>

        {/* The warehouse up the road */}
        <Part node="db">
          <Granary cx={905} y={FAR_BANK - 4} w={90} h={70} />
        </Part>

        {/* Landing stage for news, on the near bank */}
        <Part node="notifier">
          <LandingStage x={662} y={NEAR_BANK - 6} w={90} />
        </Part>

        {/* The motorboat that carries the message */}
        <Part node="sms">
          <Boat x={790} y={352} w={90} roof={false} color={PIGMENT.red}>
            <rect x={824} y={326} width={12} height={14} fill={PIGMENT.iron} stroke={INK} strokeWidth={1.8} />
            <Person x={782} y={340} s={0.7} robe={PIGMENT.blue} pants={PIGMENT.woodDark} hat="nonLa" long={false} pose="hold" />
          </Boat>
        </Part>

        {/* The post office on the bank, flag flying */}
        <Part node="gateway">
          <Hut cx={905} y={FEET} w={84} h={56} wall={PIGMENT.yellow} />
          <line x1={940} y1={FEET - 60} x2={940} y2={FEET - 118} stroke={INK} strokeWidth={3} />
          <path d={`M940,${FEET - 118} L956,${FEET - 110} L940,${FEET - 102} Z`} fill={PIGMENT.red} stroke={INK} strokeWidth={1.6} />
        </Part>
      </>
    )
  },
}

export default hexagonal
