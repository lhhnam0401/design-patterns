import { Person } from '../print/figures'
import { Gong } from '../print/media'
import { Cloud, GroundBand } from '../print/nature'
import { INK, PIGMENT, TINT } from '../print/pigments'
import { Shelf, Table } from '../print/props'
import { Ledger } from '../print/records'
import { Backdrop, Caption, Part } from '../print/structure'
import { Dike, River } from '../print/water'
import type { SceneArtProps, TopicPlateDefinition } from '../types'

/** The river gauge (cột thủy chí): a post standing in the water, banded in red at the alarm levels. */
function Gauge({ x, y, h = 150 }: { x: number; y: number; h?: number }) {
  return (
    <g>
      <rect x={x - 7} y={y - h} width={14} height={h} fill={PIGMENT.white} stroke={INK} strokeWidth={2.4} />
      {Array.from({ length: Math.floor(h / 12) }, (_, i) => (
        <line key={i} x1={x - 7} y1={y - 8 - i * 12} x2={x + (i % 5 === 0 ? 7 : 1)} y2={y - 8 - i * 12} stroke={INK} strokeWidth={1.4} />
      ))}
      {[0, 1, 2].map(level => (
        <rect key={level} x={x - 7} y={y - h + 14 + level * 22} width={14} height={6} fill={level === 0 ? PIGMENT.red : level === 1 ? PIGMENT.amber : PIGMENT.yellow} stroke={INK} strokeWidth={1} />
      ))}
    </g>
  )
}

const metricsMonitoring: TopicPlateDefinition = {
  slug: 'metrics-monitoring',
  title: { en: 'Metrics monitoring: reading the Red River gauge', vi: 'Giám sát số đo: đọc cột thủy chí sông Hồng' },
  setting: 'dusk',
  pins: [
    { nodeId: 'agents', caption: { en: 'the gauge readers along the river, reading at fixed hours', vi: 'người đọc cột thủy chí dọc sông, đọc vào giờ cố định' }, at: [80, 236], showName: false },
    { nodeId: 'lb', caption: { en: 'the runner who takes each bundle of readings to a free clerk', vi: 'người chạy giấy đưa từng tập số đo tới thư lại đang rảnh' }, at: [200, 280], showName: false },
    { nodeId: 'ingest', caption: { en: 'the clerks writing this season’s readings, hour by hour', vi: 'các thư lại ghi số đo mùa này, từng giờ một' }, at: [330, 250], showName: false },
    { nodeId: 'blocks', caption: { en: 'the archive shelves of past flood books', vi: 'giá lưu sổ theo dõi lũ các năm trước' }, at: [490, 200], showName: false },
    { nodeId: 'compact', caption: { en: 'the archivist who keeps each day’s peak and lets the hourly pages go', vi: 'người giữ kho, giữ đỉnh lũ từng ngày và bỏ bớt trang từng giờ' }, at: [520, 330], showName: false },
    { nodeId: 'query', caption: { en: 'the official who reads both this season and the old books', vi: 'vị quan đọc cả sổ mùa này lẫn sổ cũ' }, at: [650, 250], showName: false },
    { nodeId: 'rules', caption: { en: 'the dyke warden checking whether water has stayed above a mark', vi: 'người canh đê xem nước đã nằm trên vạch đủ lâu chưa' }, at: [780, 210], showName: false },
    { nodeId: 'alerts', caption: { en: 'the gong that announces alarm level one, two or three', vi: 'tiếng cồng báo động cấp một, cấp hai, cấp ba' }, at: [890, 290], side: 'left', showName: false },
  ],
  calls: [
    { id: 'bundle', from: 'agents', to: 'lb', label: 'batches', d: 'M104,250 C140,270 160,278 176,280' },
    { id: 'hand', from: 'lb', to: 'ingest', d: 'M224,272 C260,258 286,252 304,250' },
    { id: 'flush', from: 'ingest', to: 'blocks', label: 'flush', d: 'M352,236 C400,206 436,200 464,200' },
    { id: 'condense', from: 'compact', to: 'blocks', d: 'M512,306 C504,270 498,244 494,226' },
    { id: 'recent', from: 'query', to: 'ingest', label: 'recent', d: 'M626,262 C540,290 420,280 356,258' },
    { id: 'older', from: 'query', to: 'blocks', label: 'older', d: 'M630,234 C590,210 550,202 516,200' },
    { id: 'check', from: 'rules', to: 'query', d: 'M756,218 C720,226 696,236 676,244' },
    { id: 'firing', from: 'rules', to: 'alerts', label: 'firing', d: 'M804,224 C840,246 858,264 870,276' },
  ],
  steps: [
    {
      calls: ['bundle', 'hand'],
      nodes: ['agents', 'lb', 'ingest'],
      at: [160, 160],
      caption: { en: 'Readers note the water at fixed hours; a runner takes each bundle to a clerk with time to write.', vi: 'Người đọc ghi mực nước vào giờ cố định; người chạy giấy mang từng tập tới thư lại đang rảnh.' },
    },
    {
      calls: ['flush', 'condense'],
      nodes: ['ingest', 'blocks', 'compact'],
      at: [396, 120],
      caption: { en: 'Finished books go to the archive, where only each day’s peak is kept for history: downsampling and retention.', vi: 'Sổ ghi xong đưa vào kho, nơi chỉ giữ đỉnh lũ từng ngày cho lịch sử: giảm độ phân giải và thời hạn lưu.' },
    },
    {
      calls: ['recent', 'older'],
      nodes: ['query', 'ingest', 'blocks'],
      at: [604, 370],
      caption: { en: 'To compare this flood with past ones, the official reads the clerks’ fresh pages and the old books together.', vi: 'Muốn so trận lũ này với các trận trước, vị quan đọc cả trang mới của thư lại lẫn sổ cũ.' },
    },
    {
      calls: ['check', 'firing'],
      nodes: ['rules', 'query', 'alerts'],
      at: [860, 140],
      caption: { en: 'A level is declared only when water stays above its mark for a while, not for one passing wave: the “for” clause.', vi: 'Chỉ công bố một cấp khi nước nằm trên vạch một thời gian, không vì một con sóng thoáng qua: khoảng “for”.' },
    },
  ],
  untagged: [],
  Art: function MetricsMonitoringArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <Cloud x={420} y={64} s={0.9} />
          <Cloud x={760} y={50} s={0.7} />
          <River top={250} bottom={330} x0={0} x1={150} seed={9} />
          <Dike x={130} y={380} w={830} h={50} pale />
          <GroundBand />
          <Caption x={540} y={424}>{vi ? 'Mùa lũ trên đê sông Hồng' : 'Flood season on the Red River dyke'}</Caption>
        </Backdrop>

        {/* The gauge and its reader */}
        <Part node="agents">
          <Gauge x={40} y={340} h={150} />
          <Person x={96} y={380} s={0.9} robe={PIGMENT.blue} hat="nonLa" pose="hold" />
        </Part>

        {/* The runner */}
        <Part node="lb">
          <Person x={200} y={380} s={1} robe={PIGMENT.leaf} hat="topknot" pose="hold" />
        </Part>

        {/* The clerks writing this season's book */}
        <Part node="ingest">
          <Table x={290} y={380} w={90} h={28} />
          <Ledger x={316} y={352} w={46} h={22} rows={3} />
          <Ledger x={356} y={352} w={46} h={22} rows={3} />
          <Person x={330} y={330} s={0.7} robe={PIGMENT.amber} hat="khanXep" pose="work" />
        </Part>

        {/* The archive shelves */}
        <Part node="blocks">
          <Shelf x={444} y={290} w={96} h={110} rows={3} />
          {[0, 1, 2].map(r => <rect key={r} x={452} y={196 + r * 34} width={80} height={10} fill={r === 0 ? PIGMENT.red : PIGMENT.amberDark} stroke={INK} strokeWidth={1.2} />)}
        </Part>

        {/* The archivist */}
        <Part node="compact">
          <Person x={520} y={380} s={0.85} robe={PIGMENT.stoneDark} hat="topknot" pose="work" />
        </Part>

        {/* The official reading both */}
        <Part node="query">
          <Person x={650} y={380} s={1.1} robe={PIGMENT.blueDark} hat="official" pose="hold" />
        </Part>

        {/* The dyke warden */}
        <Part node="rules">
          <Person x={780} y={330} s={1} robe={PIGMENT.red} hat="helmet" pose="point" />
          <rect x={740} y={330} width={80} height={8} fill={TINT.groundEdge} stroke={INK} strokeWidth={1.6} />
        </Part>

        {/* The alarm gong */}
        <Part node="alerts">
          <Gong x={890} y={380} r={30} />
        </Part>
      </>
    )
  },
}

export default metricsMonitoring
