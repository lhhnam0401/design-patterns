import { Gate, Granary, Hall, Wall } from '../print/architecture'
import { Person } from '../print/figures'
import { GroundBand, Hills, Sun } from '../print/nature'
import { INK, PIGMENT } from '../print/pigments'
import { Tally } from '../print/records'
import { Backdrop, Caption, Part } from '../print/structure'
import { Cart } from '../print/vehicles'
import type { SceneArtProps, TopicPlateDefinition } from '../types'

/** The tube of wooden passes the gatekeeper draws from, `x` its centre and `y` its base. */
function PassTube({ x, y, passes }: { x: number; y: number; passes: number }) {
  return (
    <g>
      {Array.from({ length: passes }, (_, i) => (
        <Tally key={i} x={x - 15 + i * 10} y={y - 30 - (i % 2) * 6} w={8} h={34} color={PIGMENT.straw} />
      ))}
      <rect x={x - 22} y={y - 44} width={44} height={44} rx={4} fill={PIGMENT.bronze} stroke={INK} strokeWidth={2.6} />
      <line x1={x - 22} y1={y - 34} x2={x + 22} y2={y - 34} stroke={INK} strokeWidth={1.6} />
      <line x1={x - 22} y1={y - 10} x2={x + 22} y2={y - 10} stroke={INK} strokeWidth={1.6} />
    </g>
  )
}

const rateLimiting: TopicPlateDefinition = {
  slug: 'rate-limiting',
  title: { en: 'Rate limiting: passes at a gate of the old capital', vi: 'Giới hạn tốc độ: thẻ bài ở cửa ô Thăng Long' },
  setting: 'dusk',
  pins: [
    { nodeId: 'clients', caption: { en: 'carts queuing to enter the capital', vi: 'xe hàng xếp hàng vào kinh thành' }, at: [60, 300], showName: false },
    { nodeId: 'gateway', caption: { en: 'the gatekeeper who lets a cart in for each pass', vi: 'người gác cửa ô, mỗi thẻ cho một xe vào' }, at: [330, 236] },
    { nodeId: 'redis', caption: { en: 'the tube of passes, refilled at a steady rhythm', vi: 'ống thẻ bài, được trả thẻ đều đặn' }, at: [462, 340], showName: false },
    { nodeId: 'api', caption: { en: 'the market inside the walls', vi: 'chợ bên trong thành' }, at: [690, 300], showName: false },
    { nodeId: 'db', caption: { en: 'the granary the market stocks', vi: 'kho thóc chợ đổ hàng vào' }, at: [866, 280], side: 'left', showName: false },
  ],
  calls: [
    { id: 'arrive', from: 'clients', to: 'gateway', d: 'M120,286 C170,220 236,212 276,250' },
    { id: 'take', from: 'gateway', to: 'redis', label: 'take a token', d: 'M376,280 C400,276 420,286 436,304' },
    { id: 'enter', from: 'gateway', to: 'api', label: 'allowed', d: 'M356,214 C440,140 560,140 620,240' },
    { id: 'stock', from: 'api', to: 'db', d: 'M706,268 C750,240 790,240 820,262' },
    { id: 'turn-back', from: 'gateway', to: 'clients', label: '429 + Retry-After', kind: 'return', d: 'M268,346 C220,372 170,372 130,352' },
  ],
  steps: [
    {
      calls: ['arrive', 'take'],
      nodes: ['clients', 'gateway', 'redis'],
      at: [200, 170],
      caption: { en: 'Each cart that reaches the gate costs one pass from the tube; passes come back at a steady rhythm.', vi: 'Mỗi xe tới cổng lấy một thẻ trong ống; thẻ được trả lại theo một nhịp đều.' },
    },
    {
      calls: ['enter', 'stock'],
      nodes: ['gateway', 'api', 'db'],
      at: [520, 150],
      caption: { en: 'While passes remain, a burst of carts goes straight through to the market inside.', vi: 'Còn thẻ thì cả đoàn xe đến cùng lúc vẫn vào thẳng chợ trong thành.' },
    },
    {
      calls: ['turn-back'],
      nodes: ['gateway', 'clients'],
      at: [190, 400],
      caption: { en: 'With the tube empty, the next cart is told to wait and come back later: a 429.', vi: 'Ống hết thẻ thì xe đến sau phải chờ, quay lại sau: mã 429.' },
    },
  ],
  untagged: [],
  Art: function RateLimitingArt({ lang }: SceneArtProps) {
    return (
      <>
        <Backdrop>
          <Sun x={84} y={70} r={26} />
          <Hills y={300} amp={22} seed={5} />
          <Hall cx={650} y={330} w={260} h={50} tiers={2} doors={5} glow={false} pale />
          <Wall x={380} y={346} w={580} h={34} pale />
          <GroundBand />
          <Caption x={780} y={110}>{lang === 'vi' ? 'Kinh thành Thăng Long' : 'The capital, Thăng Long'}</Caption>
        </Backdrop>

        {/* Carts queuing at the gate */}
        <Part node="clients">
          <Cart x={60} y={380} w={80} load={PIGMENT.amber} />
          <Cart x={170} y={380} w={80} load={PIGMENT.leaf} />
          <Person x={226} y={380} s={0.9} robe={PIGMENT.amber} hat="nonLa" long={false} pose="hold" flip />
        </Part>

        {/* The gate and its keeper */}
        <Part node="gateway">
          <Gate cx={330} y={380} w={150} h={112} />
          <Person x={392} y={380} s={1.05} robe={PIGMENT.red} pants={PIGMENT.redDark} hat="helmet" armor pose="hold" flip />
        </Part>

        {/* The tube of passes */}
        <Part node="redis">
          <PassTube x={462} y={380} passes={3} />
        </Part>

        {/* The market inside */}
        <Part node="api">
          <Person x={620} y={380} s={1.1} robe={PIGMENT.green} hat="bun" pose="wave" />
          <Cart x={690} y={380} w={84} load={PIGMENT.straw} flip />
        </Part>

        {/* The granary */}
        <Part node="db">
          <Granary cx={866} y={380} w={130} h={96} />
        </Part>
      </>
    )
  },
}

export default rateLimiting
