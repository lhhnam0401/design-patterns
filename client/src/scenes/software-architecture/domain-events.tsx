import { Hut } from '../print/architecture'
import { Crowd, Person } from '../print/figures'
import { Hills, Tree } from '../print/nature'
import { INK, PIGMENT, TINT } from '../print/pigments'
import { Table } from '../print/props'
import { Ledger } from '../print/records'
import { Loudspeaker } from '../print/media'
import { Backdrop, Caption, Part } from '../print/structure'
import type { PlateDefinition, SceneArtProps, SceneCall } from '../types'

const FEET = 378

/** A red wedding announcement card (thiệp báo hỷ) on a little easel. `x` is its centre, `y` the ground. */
function AnnouncementCard({ x, y }: { x: number; y: number }) {
  return (
    <g stroke={INK} strokeLinejoin="round">
      <path d={`M${x - 26},${y} L${x - 8},${y - 80} M${x + 26},${y} L${x + 8},${y - 80}`} stroke={PIGMENT.woodDark} strokeWidth={4} strokeLinecap="round" />
      <rect x={x - 34} y={y - 150} width={68} height={84} rx={3} fill={PIGMENT.red} strokeWidth={2.8} />
      <rect x={x - 26} y={y - 142} width={52} height={68} fill="none" stroke={PIGMENT.yellow} strokeWidth={2} />
      <circle cx={x} cy={y - 108} r={14} fill={PIGMENT.yellow} strokeWidth={1.8} />
      <rect x={x - 6} y={y - 116} width={12} height={16} fill={PIGMENT.red} strokeWidth={1.2} />
    </g>
  )
}

const domainEvents: PlateDefinition<SceneCall> = {
  slug: 'domain-events',
  title: { en: 'Domain events and services: a wedding announced in the village', vi: 'Domain event và domain service: báo hỷ trong làng' },
  setting: 'dawn',
  pins: [
    { nodeId: 'client', caption: { en: 'the elder who sees the whole wedding through', vi: 'cụ trưởng họ lo trọn đám cưới' }, at: [56, 300] },
    { nodeId: 'service', methods: ['chooseDate'], caption: { en: 'the fortune teller, who weighs both families’ ages to pick a day', vi: 'thầy xem ngày, cân tuổi hai họ để chọn ngày lành' }, at: [210, 190] },
    { nodeId: 'household', methods: ['announceWedding', 'pullEvents'], caption: { en: 'the groom’s household: it states the fact and keeps the notice ready', vi: 'nhà trai: nói rõ sự việc và để sẵn thiệp báo' }, at: [420, 290] },
    { nodeId: 'event', caption: { en: 'the announcement: a fact that has already happened', vi: 'thiệp báo hỷ: một sự việc đã xảy ra' }, at: [600, 130], side: 'left' },
    { nodeId: 'dispatcher', methods: ['subscribe', 'publish'], caption: { en: 'the hamlet loudspeaker, which carries the news to whoever listens', vi: 'loa phát thanh của xóm, đưa tin tới ai đang lắng nghe' }, at: [770, 220], showName: false },
  ],
  calls: [
    { id: 'subscribe', nodeId: 'dispatcher', method: 'subscribe', d: 'M84,282 C300,60 600,80 744,206' },
    { id: 'choose', nodeId: 'service', method: 'chooseDate', d: 'M88,288 C120,240 150,220 184,206' },
    { id: 'announce', nodeId: 'household', method: 'announceWedding', d: 'M92,304 C200,330 300,320 392,300' },
    { id: 'pull', nodeId: 'household', method: 'pullEvents', d: 'M94,318 C200,372 320,362 404,316' },
    { id: 'publish', nodeId: 'dispatcher', method: 'publish', d: 'M96,296 C350,236 600,240 746,226' },
  ],
  steps: [
    {
      calls: ['subscribe'],
      nodes: ['client', 'dispatcher'],
      at: [330, 80],
      caption: { en: 'Before anything happens, the hamlet chief, the neighbours and the youth group each say what they will do for a wedding.', vi: 'Từ trước, trưởng xóm, hàng xóm và đoàn thanh niên đã nói sẵn mình sẽ làm gì khi có đám cưới.' },
    },
    {
      calls: ['choose'],
      nodes: ['client', 'service'],
      at: [130, 150],
      caption: { en: 'The fortune teller weighs both families’ ages. That judgement belongs to neither family alone.', vi: 'Thầy xem ngày cân tuổi cả hai họ. Việc ấy không thuộc riêng nhà nào.' },
    },
    {
      calls: ['announce', 'pull'],
      nodes: ['client', 'household', 'event'],
      at: [300, 390],
      caption: { en: 'The household announces the wedding and records the fact. It gives nobody instructions.', vi: 'Nhà trai báo hỷ và ghi lại sự việc. Họ không dặn dò ai phải làm gì.' },
    },
    {
      calls: ['publish'],
      nodes: ['client', 'dispatcher', 'event'],
      at: [880, 330],
      caption: { en: 'Only after the fact is settled does the loudspeaker spread it, and each listener does its own part.', vi: 'Chỉ khi sự việc đã chắc chắn, loa mới phát tin, và mỗi người nghe tự làm phần của mình.' },
    },
  ],
  untagged: [],
  Art: function DomainEventsArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <Hills y={230} amp={20} seed={27} step={100} color={TINT.green} />
          <Tree x={520} y={300} s={0.7} pale />
          <rect x={0} y={378} width={960} height={62} fill={TINT.ground} />
          <line x1={0} y1={379} x2={960} y2={379} stroke={TINT.groundEdge} strokeWidth={3} />
          <Crowd x={880} y={300} count={3} s={0.6} spacing={22} seed={3} />
          <Caption x={300} y={424}>{vi ? 'Nhà trai và thầy xem ngày' : 'The groom’s family and the fortune teller'}</Caption>
          <Caption x={790} y={424}>{vi ? 'Cả xóm nghe tin' : 'The hamlet hears'}</Caption>
        </Backdrop>

        {/* The elder of the family */}
        <Part node="client">
          <Person x={60} y={FEET} s={1.1} robe={PIGMENT.blue} pants={PIGMENT.blueDark} hat="khanXep" pose="point" />
        </Part>

        {/* The fortune teller with his almanac */}
        <Part node="service">
          <Table x={160} y={FEET} w={90} h={32} />
          <Ledger x={196} y={FEET - 36} w={52} h={30} rows={3} />
          <Person x={260} y={FEET} s={1.05} robe={PIGMENT.amber} pants={PIGMENT.amberDark} hat="topknot" pose="work" flip />
        </Part>

        {/* The groom's household */}
        <Part node="household">
          <Hut cx={420} y={FEET} w={130} h={76} wall={PIGMENT.yellow} />
          <Person x={500} y={FEET} s={1} robe={PIGMENT.red} pants={PIGMENT.woodDark} hat="khanXep" pose="wave" flip />
        </Part>

        {/* The announcement card */}
        <Part node="event">
          <AnnouncementCard x={600} y={FEET} />
        </Part>

        {/* The hamlet loudspeaker */}
        <Part node="dispatcher">
          <Loudspeaker x={770} y={FEET} h={170} horns={2} />
        </Part>
      </>
    )
  },
}

export default domainEvents
