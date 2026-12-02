import { Person } from '../print/figures'
import { Kitchen } from '../print/food'
import { Stall } from '../print/market'
import { GroundBand, LanternString } from '../print/nature'
import { INK, PAPER_LIGHT, PIGMENT } from '../print/pigments'
import { Pot, Table } from '../print/props'
import { Backdrop, Caption, Part } from '../print/structure'
import type { SceneArtProps, TopicPlateDefinition } from '../types'

/** A bowl of food, `x` its centre and `y` the surface it sits on. */
function Bowl({ x, y, fill = PIGMENT.amber }: { x: number; y: number; fill?: string }) {
  return (
    <g>
      <path d={`M${x - 11},${y - 10} Q${x},${y + 3} ${x + 11},${y - 10} Z`} fill={PIGMENT.white} stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />
      <ellipse cx={x} cy={y - 10} rx={11} ry={3.2} fill={fill} stroke={INK} strokeWidth={1.4} />
    </g>
  )
}

/** The printed menu board, every dish with a fixed name. */
function MenuBoard({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 3} y={y - 150} width={6} height={150} fill={PIGMENT.woodDark} stroke={INK} strokeWidth={1.8} />
      <rect x={x - 34} y={y - 150} width={68} height={84} rx={3} fill={PAPER_LIGHT} stroke={INK} strokeWidth={2.6} />
      <rect x={x - 34} y={y - 150} width={68} height={12} rx={2} fill={PIGMENT.red} stroke={INK} strokeWidth={2} />
      {[0, 1, 2, 3].map(i => (
        <g key={i}>
          <circle cx={x - 22} cy={y - 124 + i * 16} r={4} fill={PIGMENT.yellow} stroke={INK} strokeWidth={1.2} />
          <line x1={x - 12} y1={y - 124 + i * 16} x2={x + 24} y2={y - 124 + i * 16} stroke={INK} strokeWidth={2} />
        </g>
      ))}
    </g>
  )
}

const apiStyles: TopicPlateDefinition = {
  slug: 'api-styles',
  title: { en: 'API styles: a printed menu, a rice counter and a kept table', vi: 'Các kiểu API: thực đơn in sẵn, quầy cơm bình dân và bàn giữ chỗ' },
  setting: 'interior',
  pins: [
    { nodeId: 'web', caption: { en: 'a diner ordering by the number on the menu', vi: 'thực khách gọi theo số trên thực đơn' }, at: [46, 368], showName: false },
    { nodeId: 'rest', caption: { en: 'the printed menu: fixed dishes, easy to prepare ahead', vi: 'thực đơn in sẵn: món cố định, dễ nấu trước' }, at: [180, 300] },
    { nodeId: 'mobile', caption: { en: 'a diner pointing at exactly what she wants', vi: 'thực khách chỉ đúng những món mình muốn' }, at: [310, 368], showName: false },
    { nodeId: 'graphql', caption: { en: 'the cơm bình dân counter: one plate, one trip', vi: 'quầy cơm bình dân: một đĩa, một lượt' }, at: [440, 300], showName: false },
    { nodeId: 'tracker', caption: { en: 'a diner who keeps a table for the whole meal', vi: 'thực khách giữ bàn suốt bữa ăn' }, at: [572, 368], showName: false },
    { nodeId: 'ws', caption: { en: 'the waiter who brings each dish as it is ready', vi: 'người phục vụ mang món ra ngay khi xong' }, at: [700, 290], showName: false },
    { nodeId: 'orders', caption: { en: 'the one kitchen behind all three', vi: 'một gian bếp phục vụ cả ba' }, at: [876, 236], side: 'left' },
  ],
  calls: [
    { id: 'menu', from: 'web', to: 'rest', label: 'GET /orders/42', d: 'M80,290 C104,256 134,252 156,264' },
    { id: 'menu-cook', from: 'rest', to: 'orders', label: 'gRPC', d: 'M206,236 C340,100 700,90 836,200' },
    { id: 'point', from: 'mobile', to: 'graphql', label: 'POST /graphql', d: 'M344,290 C366,258 392,254 416,264' },
    { id: 'counter-cook', from: 'graphql', to: 'orders', label: 'gRPC', d: 'M470,250 C580,160 760,160 830,216' },
    { id: 'keep', from: 'tracker', to: 'ws', label: 'WebSocket', d: 'M604,290 C626,262 650,258 674,268' },
    { id: 'ready', from: 'orders', to: 'ws', label: 'status events', d: 'M820,300 C792,286 766,286 740,296' },
  ],
  steps: [
    {
      calls: ['menu', 'menu-cook'],
      nodes: ['web', 'rest', 'orders'],
      at: [110, 200],
      caption: { en: 'From the printed menu you order a dish by its fixed name; popular dishes can be cooked ahead: HTTP caching.', vi: 'Với thực đơn in sẵn, gọi món theo tên cố định; món được gọi nhiều có thể nấu trước: HTTP caching.' },
    },
    {
      calls: ['point', 'counter-cook'],
      nodes: ['mobile', 'graphql', 'orders'],
      at: [370, 200],
      caption: { en: 'At the rice counter you point at exactly the dishes you want, all on one plate, but nothing can be plated ahead.', vi: 'Ở quầy cơm bình dân, chỉ đúng món mình muốn, gói gọn một đĩa, nhưng không thể xới sẵn.' },
    },
    {
      calls: ['keep', 'ready'],
      nodes: ['tracker', 'ws', 'orders'],
      at: [640, 176],
      caption: { en: 'Keep the table and the waiter brings each dish the moment it is ready, but every kept table takes room.', vi: 'Giữ bàn thì món nào xong được mang ra ngay, nhưng bàn nào được giữ cũng chiếm chỗ.' },
    },
  ],
  untagged: [],
  Art: function ApiStylesArt({ lang }: SceneArtProps) {
    return (
      <>
        <Backdrop>
          <LanternString x0={120} x1={760} y={20} sag={16} count={5} />
          <GroundBand />
          <Caption x={480} y={96}>{lang === 'vi' ? 'Ba cách gọi món trong một quán' : 'Three ways to order in one restaurant'}</Caption>
        </Backdrop>

        {/* The diner with the menu */}
        <Part node="web">
          <Person x={46} y={380} s={1.15} robe={PIGMENT.amber} hat="khanXep" pose="point" />
        </Part>

        {/* The printed menu */}
        <Part node="rest">
          <MenuBoard x={180} y={380} />
        </Part>

        {/* The diner at the rice counter */}
        <Part node="mobile">
          <Person x={310} y={380} s={1.15} robe={PIGMENT.green} hat="bun" pose="point" />
        </Part>

        {/* The cơm bình dân counter with its trays of dishes */}
        <Part node="graphql">
          <Stall x={444} y={380} w={130} h={100} awning={PIGMENT.blue}>
            {[0, 1, 2, 3].map(i => (
              <Bowl key={i} x={404 + i * 27} y={346} fill={[PIGMENT.amber, PIGMENT.leaf, PIGMENT.red, PIGMENT.yellow][i]} />
            ))}
          </Stall>
        </Part>

        {/* The diner who keeps a table */}
        <Part node="tracker">
          <Table x={548} y={380} w={60} h={26} />
          <Bowl x={578} y={354} fill={PIGMENT.leaf} />
          <Person x={576} y={380} s={1.0} robe={PIGMENT.blue} hat="nonLa" long={false} pose="hold" />
        </Part>

        {/* The waiter carrying the next dish */}
        <Part node="ws">
          <Person x={706} y={380} s={1.15} robe={PIGMENT.red} pants={PIGMENT.redDark} hat="khanXep" pose="hold" flip>
            <ellipse cx={0} cy={-58} rx={16} ry={4} fill={PIGMENT.white} stroke={INK} strokeWidth={1.8} />
          </Person>
        </Part>

        {/* The kitchen */}
        <Part node="orders">
          <Kitchen x={872} y={380} w={150} h={120}>
            <Pot x={872} y={372} w={64} />
          </Kitchen>
        </Part>
      </>
    )
  },
}

export default apiStyles
