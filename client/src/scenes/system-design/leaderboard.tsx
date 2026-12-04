import { Crowd, Person } from '../print/figures'
import { GroundBand, Hills, Sun } from '../print/nature'
import { INK, PIGMENT } from '../print/pigments'
import { BronzeDrum, Table } from '../print/props'
import { Ledger } from '../print/records'
import { Backdrop, Caption, Part } from '../print/structure'
import { Ripples, River } from '../print/water'
import type { SceneArtProps, TopicPlateDefinition } from '../types'
import { PlankBoard, Slip } from './parts/boards'

/** Village colours, top of the board first. */
const CARDS = [PIGMENT.red, PIGMENT.blue, PIGMENT.yellow, PIGMENT.green, PIGMENT.amber]

/** A long racing boat with a dragon head and a row of paddlers, `x` its centre and `y` the waterline. */
function RaceBoat({ x, y, w = 170, color }: { x: number; y: number; w?: number; color: string }) {
  const half = w / 2
  return (
    <g>
      {Array.from({ length: 5 }, (_, i) => {
        const px = x - half + 30 + i * ((w - 50) / 4)
        return (
          <g key={i}>
            <circle cx={px} cy={y - 22} r={6} fill={PIGMENT.skin} stroke={INK} strokeWidth={1.6} />
            <path d={`M${px - 6},${y - 8} L${px},${y - 16} L${px + 6},${y - 8} Z`} fill={color} stroke={INK} strokeWidth={1.6} />
            <line x1={px + 4} y1={y - 14} x2={px - 10} y2={y + 8} stroke={PIGMENT.woodDark} strokeWidth={2.4} />
          </g>
        )
      })}
      <path d={`M${x - half},${y - 8} L${x + half - 10},${y - 8} L${x + half + 4},${y - 26} L${x + half + 10},${y - 14} L${x + half},${y + 4} L${x - half + 10},${y + 4} Z`} fill={color} stroke={INK} strokeWidth={2.6} strokeLinejoin="round" />
      <line x1={x - half + 8} y1={y - 2} x2={x + half - 8} y2={y - 2} stroke={PIGMENT.yellow} strokeWidth={2} />
    </g>
  )
}

const leaderboard: TopicPlateDefinition = {
  slug: 'leaderboard',
  title: { en: 'Leaderboard: the scoreboard at the spring boat race', vi: 'Bảng xếp hạng: bảng điểm hội đua thuyền ngày xuân' },
  setting: 'dawn',
  pins: [
    { nodeId: 'game', caption: { en: 'the racing boats, each from a village', vi: 'những chiếc thuyền đua, mỗi làng một chiếc' }, at: [110, 236], showName: false },
    { nodeId: 'score', caption: { en: 'the judge at the finish, who checks each result', vi: 'người trọng tài ở đích, xác nhận từng kết quả' }, at: [310, 250], showName: false },
    { nodeId: 'db', caption: { en: 'the elders’ book of official results', vi: 'cuốn sổ kết quả chính thức do các cụ giữ' }, at: [170, 336], showName: false },
    { nodeId: 'queue', caption: { en: 'the boy who runs each result slip to the board', vi: 'cậu bé chạy mang từng mảnh giấy kết quả tới bảng' }, at: [450, 286], showName: false },
    { nodeId: 'worker', caption: { en: 'the scorekeeper who moves the cards up and down', vi: 'người ghi điểm dời tấm thẻ lên xuống' }, at: [570, 250], showName: false },
    { nodeId: 'redis', caption: { en: 'the board, always in order', vi: 'tấm bảng, lúc nào cũng đúng thứ tự' }, at: [700, 230], showName: false },
    { nodeId: 'api', caption: { en: 'the announcer who answers “where is our village?”', vi: 'người xướng loa trả lời “làng mình đứng thứ mấy?”' }, at: [820, 250], showName: false },
    { nodeId: 'players', caption: { en: 'villagers on the bank', vi: 'dân làng trên bờ' }, at: [906, 330], side: 'left', showName: false },
  ],
  calls: [
    { id: 'finish', from: 'game', to: 'score', label: 'match result', d: 'M136,226 C200,210 250,220 284,240' },
    { id: 'record', from: 'score', to: 'db', d: 'M290,272 C250,300 220,318 196,330' },
    { id: 'send', from: 'score', to: 'queue', d: 'M336,262 C380,276 404,282 424,284' },
    { id: 'hand', from: 'queue', to: 'worker', d: 'M472,270 C500,256 524,250 544,250' },
    { id: 'move', from: 'worker', to: 'redis', d: 'M594,240 C624,226 650,224 674,226' },
    { id: 'where', from: 'players', to: 'api', label: 'my rank', d: 'M884,312 C866,290 852,272 840,264' },
    { id: 'count', from: 'api', to: 'redis', label: 'ZREVRANK', d: 'M796,244 C770,234 748,230 726,230' },
    { id: 'tell', from: 'api', to: 'players', kind: 'return', d: 'M840,276 C860,300 870,316 880,322' },
  ],
  steps: [
    {
      calls: ['finish', 'record'],
      nodes: ['game', 'score', 'db'],
      at: [220, 150],
      caption: { en: 'A heat ends; the judge checks the result and the elders write it in the official book first.', vi: 'Một lượt đua kết thúc; trọng tài xác nhận và các cụ ghi kết quả vào sổ chính thức trước tiên.' },
    },
    {
      calls: ['send', 'hand', 'move'],
      nodes: ['score', 'queue', 'worker', 'redis'],
      at: [520, 150],
      caption: { en: 'The slip runs to the board, and the scorekeeper moves the village’s card to its place; equal scores: first to reach it stays above.', vi: 'Mảnh giấy chạy tới bảng, người ghi dời thẻ của làng về đúng chỗ; bằng điểm thì làng đạt trước đứng trên.' },
    },
    {
      calls: ['where', 'count', 'tell'],
      nodes: ['players', 'api', 'redis'],
      at: [780, 150],
      caption: { en: 'Nobody wants the whole list: “are we third or fifth, and who is just above?” The announcer points and counts.', vi: 'Chẳng ai cần cả danh sách: “làng mình thứ ba hay thứ năm, ai ngay trên?” Người xướng loa chỉ thẻ rồi đếm.' },
    },
  ],
  untagged: [],
  Art: function LeaderboardArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <Sun x={880} y={60} r={22} />
          <Hills y={200} amp={18} seed={95} step={100} />
          <River top={212} bottom={300} x0={0} x1={960} seed={3} />
          <GroundBand y={300} />
          <Caption x={480} y={424}>{vi ? 'Hội đua thuyền' : 'The boat race festival'}</Caption>
        </Backdrop>

        {/* The racing boats */}
        <Part node="game">
          <Ripples x0={10} x1={240} y={284} />
          <RaceBoat x={120} y={284} w={190} color={PIGMENT.red} />
          <RaceBoat x={90} y={250} w={150} color={PIGMENT.blue} />
        </Part>

        {/* The judge at the finish */}
        <Part node="score">
          <BronzeDrum cx={270} y={380} w={60} h={44} />
          <Person x={320} y={380} s={1.1} robe={PIGMENT.redDark} hat="official" pose="reach" flip />
        </Part>

        {/* The elders' book */}
        <Part node="db">
          <Table x={130} y={380} w={90} h={26} />
          <Ledger x={174} y={350} w={56} h={26} rows={3} />
          <Person x={90} y={380} s={0.95} robe={PIGMENT.blueDark} hat="khanXep" pose="work" />
        </Part>

        {/* The boy running the slip */}
        <Part node="queue">
          <Person x={450} y={380} s={0.8} robe={PIGMENT.leaf} hat="topknot" pose="hold" />
          <Slip x={450} y={330} />
        </Part>

        {/* The scorekeeper */}
        <Part node="worker">
          <Person x={580} y={380} s={1.05} robe={PIGMENT.amber} hat="nonLa" pose="reach" />
        </Part>

        {/* The scoreboard */}
        <Part node="redis">
          <PlankBoard x={700} y={380} w={130} h={150} legs={40} face={PIGMENT.white}>
            {CARDS.map((color, i) => (
              <g key={i}>
                <rect x={652} y={208 + i * 26} width={70} height={18} fill={color} stroke={INK} strokeWidth={1.4} />
                {Array.from({ length: 5 - i }, (_, k) => <circle key={k} cx={734 + k * 6} cy={217 + i * 26} r={2.2} fill={INK} />)}
              </g>
            ))}
          </PlankBoard>
        </Part>

        {/* The announcer */}
        <Part node="api">
          <Person x={820} y={380} s={1.1} robe={PIGMENT.green} hat="khanXep" pose="point" flip />
        </Part>

        {/* The villagers on the bank */}
        <Part node="players">
          <Crowd x={906} y={380} count={2} s={0.85} spacing={30} seed={1} flip />
        </Part>
      </>
    )
  },
}

export default leaderboard
