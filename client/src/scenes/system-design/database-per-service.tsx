import { Hut } from '../print/architecture'
import { Person } from '../print/figures'
import { Bamboo, GroundBand, Hills, Sun } from '../print/nature'
import { INK, PIGMENT, TINT } from '../print/pigments'
import { Ledger, NoticeBoard } from '../print/records'
import { Backdrop, Caption, Part } from '../print/structure'
import type { SceneArtProps, TopicPlateDefinition } from '../types'

/** A courtyard well: a ring of laterite stones with a well-sweep bucket. `x` is its centre, `y` the ground. */
function Well({ x, y, color = PIGMENT.stone }: { x: number; y: number; color?: string }) {
  return (
    <g>
      <path d={`M${x - 26},${y} L${x - 26},${y - 30} L${x + 26},${y - 30} L${x + 26},${y} Z`} fill={color} stroke={INK} strokeWidth={2.6} />
      {[0, 1].map(r => (
        <line key={r} x1={x - 26} y1={y - 10 - r * 10} x2={x + 26} y2={y - 10 - r * 10} stroke={PIGMENT.stoneDark} strokeWidth={1.4} />
      ))}
      <ellipse cx={x} cy={y - 30} rx={26} ry={6} fill={PIGMENT.blueDark} stroke={INK} strokeWidth={2.2} />
      <line x1={x + 34} y1={y} x2={x + 34} y2={y - 62} stroke={PIGMENT.woodDark} strokeWidth={4} />
      <line x1={x + 54} y1={y - 48} x2={x - 6} y2={y - 76} stroke={PIGMENT.wood} strokeWidth={3} />
      <line x1={x - 4} y1={y - 75} x2={x - 4} y2={y - 46} stroke={INK} strokeWidth={1.2} />
      <path d={`M${x - 11},${y - 46} L${x + 3},${y - 46} L${x + 1},${y - 36} L${x - 9},${y - 36} Z`} fill={PIGMENT.wood} stroke={INK} strokeWidth={1.4} />
    </g>
  )
}

const databasePerService: TopicPlateDefinition = {
  slug: 'database-per-service',
  title: { en: 'Database per service: a well in every courtyard', vi: 'Mỗi dịch vụ một cơ sở dữ liệu: nhà nào giếng nấy' },
  setting: 'dawn',
  pins: [
    { nodeId: 'catalog', caption: { en: 'the house that knows every good on sale', vi: 'nhà biết mọi món hàng đang bán' }, at: [86, 300], showName: false },
    { nodeId: 'catdb', caption: { en: 'its own well, dug, covered and cleaned as it likes', vi: 'giếng riêng của nhà ấy, muốn đào, đậy hay thau lúc nào tùy ý' }, at: [180, 338], showName: false },
    { nodeId: 'orders', caption: { en: 'the house that takes the orders', vi: 'nhà nhận đơn hàng' }, at: [320, 300], showName: false },
    { nodeId: 'orddb', caption: { en: 'the order house’s well', vi: 'giếng của nhà nhận đơn' }, at: [420, 338], showName: false },
    { nodeId: 'events', caption: { en: 'the lane post where notes are hung for the neighbours', vi: 'cột tin đầu ngõ, nơi treo lời nhắn cho hàng xóm' }, at: [560, 290], showName: false },
    { nodeId: 'payments', caption: { en: 'the house that collects the money', vi: 'nhà thu tiền' }, at: [700, 300], showName: false },
    { nodeId: 'paydb', caption: { en: 'the money house’s well', vi: 'giếng của nhà thu tiền' }, at: [800, 338], showName: false },
    { nodeId: 'dw', caption: { en: 'the village head, who gathers every house’s report for the dry season', vi: 'trưởng thôn, người thu báo cáo của mọi nhà cho mùa khô' }, at: [560, 150], showName: false },
  ],
  calls: [
    { id: 'ownCat', from: 'catalog', to: 'catdb', d: 'M110,318 C130,334 144,340 156,340' },
    { id: 'ownOrd', from: 'orders', to: 'orddb', d: 'M344,318 C364,334 380,340 396,340' },
    { id: 'ownPay', from: 'payments', to: 'paydb', d: 'M724,318 C744,334 760,340 776,340' },
    { id: 'askGate', from: 'orders', to: 'catalog', label: 'API', d: 'M298,284 C250,250 160,250 112,284' },
    { id: 'reply', from: 'catalog', to: 'orders', kind: 'return', d: 'M108,272 C160,220 250,220 300,272' },
    { id: 'note', from: 'orders', to: 'events', d: 'M344,288 C420,262 490,270 534,284' },
    { id: 'read', from: 'events', to: 'payments', d: 'M586,284 C620,272 650,278 676,290' },
    { id: 'reportOrd', from: 'orddb', to: 'dw', d: 'M436,316 C450,240 490,170 534,152' },
    { id: 'reportPay', from: 'paydb', to: 'dw', d: 'M806,314 C800,230 680,160 586,150' },
  ],
  steps: [
    {
      calls: ['ownCat', 'ownOrd', 'ownPay'],
      nodes: ['catalog', 'catdb', 'orders', 'orddb', 'payments', 'paydb'],
      at: [380, 200],
      caption: { en: 'Each house draws only from its own well, and can deepen, cover or move it without asking anyone.', vi: 'Mỗi nhà chỉ múc giếng của mình, muốn đào sâu, đậy nắp hay dời giếng cũng chẳng phải hỏi ai.' },
    },
    {
      calls: ['askGate', 'reply'],
      nodes: ['orders', 'catalog'],
      at: [200, 200],
      caption: { en: 'Needing to know about a good, the order house asks at the neighbour’s gate rather than climbing the wall to its well.', vi: 'Cần biết về một món hàng, nhà nhận đơn hỏi ở cổng nhà bên chứ không trèo tường sang múc giếng nhà người ta.' },
    },
    {
      calls: ['note', 'read'],
      nodes: ['orders', 'events', 'payments'],
      at: [644, 200],
      caption: { en: 'A new order is a note hung on the lane post; the money house reads it and does its share in its own yard.', vi: 'Đơn mới là một lời nhắn treo ở cột tin; nhà thu tiền đọc rồi làm phần việc của mình trong sân nhà mình.' },
    },
    {
      calls: ['reportOrd', 'reportPay'],
      nodes: ['orddb', 'paydb', 'dw'],
      at: [700, 130],
      caption: { en: 'The village head collects copies of every house’s figures to plan the dry season, never dipping into a well.', vi: 'Trưởng thôn thu bản sao số liệu của mọi nhà để tính cho mùa khô, không bao giờ thò gàu vào giếng nhà ai.' },
    },
  ],
  untagged: [],
  Art: function DatabasePerServiceArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <Sun x={880} y={60} r={22} />
          <Hills y={210} amp={22} seed={14} step={100} />
          <Bamboo x={244} y={380} h={130} seed={2} count={2} pale />
          <Bamboo x={612} y={380} h={130} seed={5} count={2} pale />
          <GroundBand />
          <Caption x={480} y={424}>{vi ? 'Một ngõ, ba nhà, ba giếng' : 'One lane, three houses, three wells'}</Caption>
        </Backdrop>

        <Part node="catalog">
          <Hut cx={80} y={380} w={100} h={62} wall={PIGMENT.straw} />
        </Part>
        <Part node="catdb">
          <Well x={180} y={380} />
        </Part>

        <Part node="orders">
          <Hut cx={320} y={380} w={100} h={62} wall={TINT.yellow} />
        </Part>
        <Part node="orddb">
          <Well x={420} y={380} />
        </Part>

        {/* The lane post with notes */}
        <Part node="events">
          <NoticeBoard x={560} y={380} w={74} h={62} notes={2} legs={56} />
        </Part>

        <Part node="payments">
          <Hut cx={700} y={380} w={100} h={62} wall={TINT.red} />
        </Part>
        <Part node="paydb">
          <Well x={800} y={380} />
        </Part>

        {/* The village head on the path above the lane */}
        <Part node="dw">
          <Person x={560} y={236} s={0.8} robe={PIGMENT.blueDark} hat="official" pose="hold" />
          <Ledger x={600} y={236} w={44} h={22} rows={2} />
        </Part>
      </>
    )
  },
}

export default databasePerService
