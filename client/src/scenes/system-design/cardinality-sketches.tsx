import { Crowd, Person } from '../print/figures'
import { GroundBand, Sun } from '../print/nature'
import { INK, PIGMENT, TINT } from '../print/pigments'
import { Banner } from '../print/props'
import { Backdrop, Caption, Part } from '../print/structure'
import { Boat, Ripples, River } from '../print/water'
import type { SceneArtProps, TopicPlateDefinition } from '../types'
import { PlankBoard } from './parts/boards'

const FLAGS = [PIGMENT.red, PIGMENT.yellow, PIGMENT.green, PIGMENT.blue]

/** A small pennant on a stick, `x, y` the foot of the stick. */
function Pennant({ x, y, color, h = 34 }: { x: number; y: number; color: string; h?: number }) {
  return (
    <g>
      <line x1={x} y1={y} x2={x} y2={y - h} stroke={INK} strokeWidth={1.8} />
      <path d={`M${x},${y - h} L${x + 16},${y - h + 6} L${x},${y - h + 12} Z`} fill={color} stroke={INK} strokeWidth={1.4} />
    </g>
  )
}

/** Limestone peaks of the Hương Sơn valley, pale. */
function Peaks() {
  return (
    <path
      d="M0,250 C30,170 60,120 90,180 C110,90 150,80 170,170 C200,140 230,200 260,230 L420,230 C450,130 490,100 520,190 C540,140 570,150 600,220 C640,110 700,70 740,180 C770,130 820,120 850,200 C880,150 930,140 960,210 L960,260 L0,260 Z"
      fill={TINT.green}
      stroke={INK}
      strokeOpacity={0.4}
      strokeWidth={1.5}
    />
  )
}

const cardinalitySketches: TopicPlateDefinition = {
  slug: 'cardinality-sketches',
  title: { en: 'Cardinality sketches: counting pilgrims at the Perfume Pagoda', vi: 'Phác thảo đếm: ước lượng khách trẩy hội Chùa Hương' },
  setting: 'dawn',
  pins: [
    { nodeId: 'web', caption: { en: 'the boats rowing pilgrims in, each flying a flag', vi: 'những con đò chở khách trẩy hội, mỗi đò một lá cờ' }, at: [96, 236], showName: false },
    { nodeId: 'stream', caption: { en: 'the Yến stream, carrying every boat past the landings', vi: 'suối Yến, đưa mọi con đò đi qua các bến' }, at: [300, 300], showName: false },
    { nodeId: 'workers', caption: { en: 'volunteers at the landings, each remembering only the rarest run of flags', vi: 'tình nguyện viên ở bến, mỗi người chỉ nhớ chuỗi cờ hiếm nhất' }, at: [480, 270], showName: false },
    { nodeId: 'redis', caption: { en: 'the board where every landing posts what it remembered', vi: 'tấm bảng nơi mỗi bến ghi lại điều mình nhớ' }, at: [680, 176], showName: false },
    { nodeId: 'dash', caption: { en: 'the festival committee asking how many came', vi: 'ban tổ chức hỏi năm nay bao nhiêu người đến' }, at: [880, 280], side: 'left' },
  ],
  calls: [
    { id: 'row', from: 'web', to: 'stream', label: 'view events', d: 'M122,252 C180,280 230,296 272,300' },
    { id: 'pass', from: 'stream', to: 'workers', d: 'M328,296 C380,284 420,276 454,272' },
    { id: 'post', from: 'workers', to: 'redis', label: 'flush sketches', d: 'M498,248 C560,190 610,176 652,176' },
    { id: 'ask', from: 'dash', to: 'redis', label: 'merge range', d: 'M862,256 C820,200 760,180 708,178' },
    { id: 'answer', from: 'redis', to: 'dash', kind: 'return', d: 'M704,204 C760,250 810,286 852,292' },
  ],
  steps: [
    {
      calls: ['row', 'pass'],
      nodes: ['web', 'stream', 'workers'],
      at: [280, 150],
      caption: { en: 'Nobody can write down every pilgrim; each volunteer watches the boats and keeps one fact: the longest run of same-coloured flags.', vi: 'Không ai ghi được tên từng người; mỗi tình nguyện viên nhìn đò qua và chỉ nhớ chuỗi cờ cùng màu dài nhất.' },
    },
    {
      calls: ['post'],
      nodes: ['workers', 'redis'],
      at: [560, 130],
      caption: { en: 'A rare run means a great many boats went by: each landing is one register of a HyperLogLog.', vi: 'Chuỗi hiếm cho thấy rất nhiều đò đã qua: mỗi bến là một thanh ghi của HyperLogLog.' },
    },
    {
      calls: ['ask', 'answer'],
      nodes: ['dash', 'redis'],
      at: [800, 120],
      caption: { en: 'Combining what the landings remember gives a good estimate for any span of days, without a single name.', vi: 'Gộp điều các bến nhớ được sẽ ra con số ước lượng khá tốt cho bất kỳ mấy ngày nào, không cần một cái tên.' },
    },
  ],
  untagged: [],
  Art: function CardinalitySketchesArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <Sun x={880} y={60} r={22} />
          <Peaks />
          <GroundBand />
          <Caption x={300} y={424}>{vi ? 'Mùa trẩy hội' : 'Festival season'}</Caption>
        </Backdrop>

        {/* The boats rowing pilgrims in */}
        <Part node="web">
          <Boat x={96} y={318} w={110} roof={false}>
            <Crowd x={92} y={306} count={2} s={0.5} spacing={20} seed={1} />
            <Pennant x={140} y={306} color={PIGMENT.red} />
          </Boat>
        </Part>

        {/* The stream */}
        <Part node="stream">
          <River top={260} bottom={340} x0={0} x1={420} seed={7} color={PIGMENT.blue} />
          <Ripples x0={200} x1={400} y={330} color={TINT.blue} />
          <Boat x={300} y={330} w={80} roof={false}>
            <Pennant x={320} y={318} color={PIGMENT.red} h={28} />
          </Boat>
        </Part>

        {/* Volunteers at the landing */}
        <Part node="workers">
          <path d="M410,340 L540,340 L540,350 L410,350 Z" fill={PIGMENT.wood} stroke={INK} strokeWidth={2} />
          <Person x={470} y={380} s={0.95} robe={PIGMENT.red} hat="nonLa" pose="point" />
          <Person x={510} y={380} s={0.9} robe={PIGMENT.blue} hat="bun" pose="hold" />
        </Part>

        {/* The board of remembered runs */}
        <Part node="redis">
          <PlankBoard x={680} y={380} w={160} h={120} legs={60} face={PIGMENT.white}>
            {[0, 1, 2, 3].map(col => (
              <g key={col}>
                {Array.from({ length: [3, 5, 2, 4][col] }, (_, k) => (
                  <rect key={k} x={622 + col * 32} y={300 - 10 - k * 14} width={18} height={10} fill={FLAGS[col]} stroke={INK} strokeWidth={1.2} />
                ))}
              </g>
            ))}
          </PlankBoard>
        </Part>

        {/* The festival committee */}
        <Part node="dash">
          <Person x={880} y={380} s={1.15} robe={PIGMENT.blueDark} hat="official" pose="point" flip />
          <Banner x={920} y={380} h={130} w={30} color={PIGMENT.yellow} />
        </Part>
      </>
    )
  },
}

export default cardinalitySketches
