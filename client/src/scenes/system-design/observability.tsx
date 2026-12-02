import { Person } from '../print/figures'
import { Gong } from '../print/media'
import { GroundBand, Tree } from '../print/nature'
import { INK, PAPER_LIGHT, PIGMENT } from '../print/pigments'
import { Jar, Table } from '../print/props'
import { Ledger } from '../print/records'
import { Backdrop, Caption, Part } from '../print/structure'
import type { SceneArtProps, TopicPlateDefinition } from '../types'

/** A sheet on which the pulse is charted, `x` its centre and `y` its bottom. */
function PulseChart({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 30} y={y - 44} width={60} height={44} fill={PAPER_LIGHT} stroke={INK} strokeWidth={2.4} />
      <path d={`M${x - 24},${y - 18} l10,0 l5,-14 l6,24 l5,-10 l6,0 l5,-6 l11,0`} stroke={PIGMENT.red} strokeWidth={2.2} fill="none" strokeLinejoin="round" />
    </g>
  )
}

/** A body map tracing where the illness has travelled. */
function BodyMap({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 26} y={y - 56} width={52} height={56} fill={PAPER_LIGHT} stroke={INK} strokeWidth={2.4} />
      <circle cx={x} cy={y - 44} r={6} fill="none" stroke={INK} strokeWidth={1.6} />
      <path d={`M${x},${y - 38} L${x},${y - 14} M${x - 12},${y - 30} L${x + 12},${y - 30} M${x},${y - 14} L${x - 8},${y - 4} M${x},${y - 14} L${x + 8},${y - 4}`} stroke={INK} strokeWidth={1.6} />
      <path d={`M${x - 10},${y - 30} Q${x - 2},${y - 24} ${x},${y - 20} T${x + 6},${y - 8}`} stroke={PIGMENT.red} strokeWidth={2.2} fill="none" strokeDasharray="3 2" />
    </g>
  )
}

const observability: TopicPlateDefinition = {
  slug: 'observability',
  title: { en: 'Observability: the herbal doctor’s three ways of looking', vi: 'Khả năng quan sát: ba cách xem bệnh của thầy lang' },
  setting: 'interior',
  pins: [
    { nodeId: 'api', caption: { en: 'the first to fall ill', vi: 'người ốm đầu tiên' }, at: [56, 368], showName: false },
    { nodeId: 'orders', caption: { en: 'the next to catch it', vi: 'người lây bệnh tiếp theo' }, at: [166, 300], showName: false },
    { nodeId: 'collector', caption: { en: 'the apprentice who writes everything down', vi: 'người học việc ghi chép mọi thứ' }, at: [300, 214] },
    { nodeId: 'metrics', caption: { en: 'the pulse: a few numbers at a glance', vi: 'mạch: vài con số nhìn là biết' }, at: [430, 340], showName: false },
    { nodeId: 'logs', caption: { en: 'the notebook of symptoms, meals and sleep', vi: 'sổ ghi triệu chứng, ăn uống, giấc ngủ' }, at: [530, 286], showName: false },
    { nodeId: 'traces', caption: { en: 'the map of where the illness travelled', vi: 'sơ đồ đường bệnh đi qua' }, at: [630, 340], showName: false },
    { nodeId: 'alerts', caption: { en: 'the gong, struck at a small change in the pulse', vi: 'cái chiêng, đánh lên khi mạch đổi chút ít' }, at: [770, 236], showName: false },
    { nodeId: 'oncall', caption: { en: 'the thầy lang, called before anyone collapses', vi: 'thầy lang, được gọi trước khi người bệnh gục' }, at: [900, 300], side: 'left', showName: false },
  ],
  calls: [
    { id: 'spread', from: 'api', to: 'orders', label: 'trace ID', d: 'M86,300 C108,276 128,274 146,284' },
    { id: 'note-1', from: 'api', to: 'collector', d: 'M80,276 C140,170 230,160 272,222' },
    { id: 'note-2', from: 'orders', to: 'collector', d: 'M196,276 C222,252 248,248 272,256' },
    { id: 'pulse', from: 'collector', to: 'metrics', d: 'M330,282 C370,290 396,300 410,318' },
    { id: 'story', from: 'collector', to: 'logs', d: 'M332,240 C400,210 470,214 508,262' },
    { id: 'path', from: 'collector', to: 'traces', d: 'M326,226 C420,160 560,170 614,312' },
    { id: 'watch', from: 'metrics', to: 'alerts', d: 'M452,312 C560,370 680,320 744,262' },
    { id: 'page', from: 'alerts', to: 'oncall', label: 'page', d: 'M804,232 C836,228 862,240 878,270' },
  ],
  steps: [
    {
      calls: ['spread'],
      nodes: ['api', 'orders'],
      at: [100, 196],
      caption: { en: 'An illness starts in one person and travels to the next, like one request passing between services.', vi: 'Bệnh bắt đầu ở một người rồi lây sang người kế, như một yêu cầu đi qua các dịch vụ.' },
    },
    {
      calls: ['note-1', 'note-2'],
      nodes: ['api', 'orders', 'collector'],
      at: [190, 140],
      caption: { en: 'The apprentice visits both and writes down everything he sees and hears.', vi: 'Người học việc đến xem cả hai và ghi lại mọi điều thấy và nghe.' },
    },
    {
      calls: ['pulse', 'story', 'path'],
      nodes: ['collector', 'metrics', 'logs', 'traces'],
      at: [470, 150],
      caption: { en: 'Three records: the pulse as numbers (metrics), the story in detail (logs), the illness’s path (a trace).', vi: 'Ba loại ghi chép: mạch bằng số (metrics), chuyện kể chi tiết (logs), đường đi của bệnh (trace).' },
    },
    {
      calls: ['watch', 'page'],
      nodes: ['metrics', 'alerts', 'oncall'],
      at: [860, 170],
      caption: { en: 'A small change in the pulse is enough to strike the gong and call the doctor, before the patient collapses.', vi: 'Mạch đổi chút ít là đủ để đánh chiêng gọi thầy lang, trước khi người bệnh gục.' },
    },
  ],
  untagged: [],
  Art: function ObservabilityArt({ lang }: SceneArtProps) {
    return (
      <>
        <Backdrop>
          <Tree x={700} y={384} s={0.7} pale />
          <GroundBand />
          <Caption x={480} y={60}>{lang === 'vi' ? 'Bắt mạch, hỏi chuyện, lần theo đường bệnh' : 'Take the pulse, hear the story, follow the illness'}</Caption>
        </Backdrop>

        {/* The two patients */}
        <Part node="api">
          <Person x={56} y={380} s={1.05} robe={PIGMENT.leaf} hat="none" pose="hold" />
        </Part>
        <Part node="orders">
          <Person x={166} y={380} s={1.0} robe={PIGMENT.amber} hat="bun" pose="hold" />
        </Part>

        {/* The apprentice */}
        <Part node="collector">
          <Person x={300} y={380} s={1.15} robe={PIGMENT.blue} hat="khanXep" pose="work" />
        </Part>

        {/* The three records on one long table */}
        <Part node="metrics">
          <Table x={392} y={380} w={76} h={28} />
          <PulseChart x={430} y={343} />
        </Part>
        <Part node="logs">
          <Table x={492} y={380} w={76} h={28} />
          <Ledger x={530} y={343} w={50} h={28} rows={4} />
        </Part>
        <Part node="traces">
          <Table x={592} y={380} w={76} h={28} />
          <BodyMap x={630} y={343} />
        </Part>

        {/* The gong */}
        <Part node="alerts">
          <Gong x={770} y={380} r={26} />
        </Part>

        {/* The herbal doctor with his medicine jar */}
        <Part node="oncall">
          <Person x={900} y={380} s={1.2} robe={PIGMENT.redDark} hat="khanXep" pose="hold" flip />
          <Jar x={936} y={384} s={0.5} color={PIGMENT.amberDark} />
        </Part>
      </>
    )
  },
}

export default observability
