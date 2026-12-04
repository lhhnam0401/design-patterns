import { Person } from './print/figures'
import { GroundBand, Hills, Paddy, Sun } from './print/nature'
import { PIGMENT, TINT } from './print/pigments'
import { NoticeBoard } from './print/records'
import { Backdrop, Caption, Part } from './print/structure'
import type { SceneArtProps, SceneDefinition } from './types'
import { Seedlings } from './parts-concurrency/field'

const FEET = 378
const BOARD = 220
/** Left edge of each field, and how many rows are planted already (0 = still waiting). */
const FIELDS = [
  { x: 346, w: 110, rows: 3 },
  { x: 492, w: 116, rows: 2 },
  { x: 642, w: 108, rows: 3 },
  { x: 788, w: 132, rows: 0 },
] as const
const WORKERS = [404, 552, 698] as const

const threadPool: SceneDefinition = {
  slug: 'thread-pool',
  title: { en: 'Thread Pool: the labour-exchange team at planting time', vi: 'Thread Pool: tổ đổi công mùa cấy' },
  setting: 'dawn',
  pins: [
    { nodeId: 'client', caption: { en: 'hands the team ten fields to plant', vi: 'giao cho tổ mười thửa ruộng cần cấy' }, at: [70, 330] },
    { nodeId: 'pool', methods: ['submit', 'shutdown'], caption: { en: 'the same three workers and their list, all season', vi: 'vẫn ba người ấy và tờ danh sách, suốt cả mùa' }, at: [552, 236] },
    { nodeId: 'task', methods: ['run'], caption: { en: 'one family’s field; bigger fields take longer', vi: 'thửa ruộng của một nhà; thửa rộng thì cấy lâu hơn' }, at: [400, 392] },
  ],
  calls: [
    { id: 'submit', nodeId: 'pool', method: 'submit', d: 'M118,286 C140,252 164,246 180,258' },
    { id: 'run-1', nodeId: 'task', method: 'run', d: 'M272,304 C316,292 352,306 370,338' },
    { id: 'run-2', nodeId: 'task', method: 'run', d: 'M274,282 C370,196 486,206 508,334' },
    { id: 'run-3', nodeId: 'task', method: 'run', d: 'M276,266 C410,140 640,150 662,330' },
    { id: 'shutdown', nodeId: 'pool', method: 'shutdown', d: 'M96,268 C104,200 168,186 206,236' },
  ],
  steps: [
    {
      calls: ['submit'],
      nodes: ['client', 'pool', 'task'],
      at: [140, 200],
      caption: { en: 'The village hands the team ten fields with submit(); each goes on the list, and nobody hires a stranger.', vi: 'Làng giao mười thửa cho tổ bằng submit(); thửa nào cũng được ghi vào danh sách, không ai phải thuê người lạ.' },
    },
    {
      calls: ['run-1', 'run-2', 'run-3'],
      nodes: ['pool', 'task'],
      at: [400, 170],
      caption: { en: 'Three workers, three fields at a time: each takes the next field off the list and calls its run().', vi: 'Ba người, mỗi lúc ba thửa: mỗi người lấy thửa kế tiếp trong danh sách và gọi run() của nó.' },
    },
    {
      calls: ['run-3'],
      nodes: ['pool', 'task'],
      at: [800, 170],
      caption: { en: 'Whoever finishes first moves to the next plot. The far field waits its turn; the team never grows.', vi: 'Ai cấy xong trước thì sang thửa tiếp theo. Thửa đằng xa chờ tới lượt; tổ không bao giờ đông thêm.' },
    },
    {
      calls: ['shutdown'],
      nodes: ['client', 'pool'],
      at: [250, 150],
      caption: { en: 'shutdown() waits until the list is empty. Ten fields planted once each, by three people.', vi: 'shutdown() chờ tới khi danh sách trống. Mười thửa, mỗi thửa cấy đúng một lần, bởi ba người.' },
    },
  ],
  focus: [180, 150, 600, 250],
  untagged: [],
  Art: function ThreadPoolArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <Sun x={880} y={66} r={26} />
          <Hills y={250} amp={30} seed={23} step={100} />
          <Hills y={300} amp={14} seed={5} step={100} />
          <GroundBand />
          <rect x={330} y={378} width={600} height={6} fill={TINT.groundEdge} />
          <Seedlings x={772} y={380} s={0.9} />
          <Seedlings x={940} y={380} s={0.9} />
          <Caption x={630} y={424}>{vi ? 'Ruộng các nhà' : 'Every family’s fields'}</Caption>
        </Backdrop>

        {/* A family head with the season's list */}
        <Part node="client">
          <Person x={70} y={FEET} s={1.25} robe={PIGMENT.blue} pants={PIGMENT.blueDark} hat="khanXep" pose="point" />
        </Part>

        {/* The fields: three being planted, one still waiting */}
        <Part node="task">
          {FIELDS.map(f => (
            <Paddy key={f.x} x={f.x} y={346} w={f.w} h={32} rows={f.rows} height={15} />
          ))}
        </Part>

        {/* The team: its list of fields, and the same three workers bent over the rows */}
        <Part node="pool">
          <NoticeBoard x={BOARD} y={FEET} w={110} h={84} notes={3} legs={40} />
          {WORKERS.map((x, i) => (
            <Person key={x} x={x} y={FEET - 12} s={1.05} robe={[PIGMENT.red, PIGMENT.amber, PIGMENT.green][i]} pants={PIGMENT.woodDark} hat="nonLa" long={false} pose="work">
              <Seedlings x={26} y={-34} s={0.8} />
            </Person>
          ))}
        </Part>
      </>
    )
  },
}

export default threadPool
