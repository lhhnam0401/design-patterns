import { Person } from './print/figures'
import { GroundBand, Tree } from './print/nature'
import { PIGMENT, TINT } from './print/pigments'
import { Jar, Table } from './print/props'
import { Backdrop, Caption, Part } from './print/structure'
import type { SceneArtProps, SceneDefinition } from './types'
import { CashTin, ChitString, Stool, TeaGlass, Teapot } from './parts-concurrency/teaStall'

const FEET = 378
const SEAT = FEET - 22
const CUSTOMERS = [210, 300] as const
const WOMAN = 500
const STALL = { x: 610, w: 230 } as const

const eventLoopReactor: SceneDefinition = {
  slug: 'event-loop-reactor',
  title: { en: 'Event Loop / Reactor: the tea stall run by one woman', vi: 'Event Loop / Reactor: bà hàng nước một mình trông cả quán' },
  setting: 'dusk',
  pins: [
    { nodeId: 'client', caption: { en: 'opens the stall and sets the routine going', vi: 'mở quán và cho nếp làm việc bắt đầu' }, at: [60, 330] },
    { nodeId: 'customer', methods: ['run'], caption: { en: 'calls out whenever they like, then pays', vi: 'gọi món bất cứ lúc nào, rồi trả tiền' }, at: [240, 236] },
    { nodeId: 'reactor', methods: ['register', 'post', 'run'], caption: { en: 'one queue of calls, one pair of hands', vi: 'một hàng tiếng gọi, một đôi tay' }, at: [WOMAN, 200] },
    { nodeId: 'stall', methods: ['serveTea', 'serveCandy', 'takePayment'], caption: { en: 'three short jobs, each done in seconds', vi: 'ba việc ngắn, việc nào cũng vài giây là xong' }, at: [720, 300] },
  ],
  calls: [
    { id: 'register', nodeId: 'reactor', method: 'register', d: 'M690,262 C640,236 590,240 548,262' },
    { id: 'run', nodeId: 'reactor', method: 'run', d: 'M100,270 C170,110 380,100 470,180' },
    { id: 'post', nodeId: 'reactor', method: 'post', d: 'M318,282 C340,236 380,206 408,186' },
    { id: 'serve-tea', nodeId: 'stall', method: 'serveTea', d: 'M542,322 C578,340 612,340 640,326' },
    { id: 'serve-candy', nodeId: 'stall', method: 'serveCandy', d: 'M546,300 C600,240 680,230 740,286' },
    { id: 'take-payment', nodeId: 'stall', method: 'takePayment', d: 'M540,342 C620,384 760,384 812,348' },
  ],
  steps: [
    {
      calls: ['register'],
      nodes: ['stall', 'reactor'],
      at: [620, 250],
      caption: { en: 'Before opening, the stall gives her three jobs with register(): pour tea, pass candy, take the money.', vi: 'Trước giờ mở quán, quán giao cho bà ba việc bằng register(): rót trà, đưa kẹo, thu tiền.' },
    },
    {
      calls: ['run'],
      nodes: ['client', 'reactor'],
      at: [330, 140],
      caption: { en: 'run() starts her routine: from now on one pair of hands answers every call, one at a time.', vi: 'run() bắt đầu nếp làm việc: từ đây một đôi tay đáp mọi tiếng gọi, lần lượt từng cái.' },
    },
    {
      calls: ['post'],
      nodes: ['customer', 'reactor'],
      at: [380, 300],
      caption: { en: 'Customers call out whenever they like with post(); each call joins her queue, and nobody touches the kettle.', vi: 'Khách gọi bất cứ lúc nào bằng post(); mỗi tiếng gọi vào hàng chờ của bà, và không ai đụng tới ấm trà.' },
    },
    {
      calls: ['serve-tea', 'serve-candy'],
      nodes: ['reactor', 'stall'],
      at: [620, 362],
      caption: { en: 'She takes the oldest call and runs its job, serveTea() or serveCandy(). Each takes seconds, so nobody waits long.', vi: 'Bà lấy tiếng gọi cũ nhất và làm việc của nó, serveTea() hay serveCandy(). Việc nào cũng vài giây nên chẳng ai chờ lâu.' },
    },
    {
      calls: ['take-payment'],
      nodes: ['reactor', 'stall', 'customer'],
      at: [880, 380],
      caption: { en: 'A customer stands up and takePayment() drops the money in the tin. Only she touches it, so it needs no lock.', vi: 'Một khách đứng dậy và takePayment() bỏ tiền vào hộp. Chỉ mình bà chạm vào hộp, nên không cần khóa.' },
    },
  ],
  focus: [300, 140, 600, 260],
  untagged: [],
  Art: function EventLoopReactorArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <Tree x={890} y={380} s={1.1} pale />
          <path d="M360,120 L860,120 L880,150 L340,150 Z" fill={TINT.blue} />
          {[372, 846].map(x => <rect key={x} x={x - 3} y={148} width={6} height={232} fill={TINT.ink} />)}
          <GroundBand />
          <Stool x={210} y={FEET} color={PIGMENT.red} />
          <Stool x={300} y={FEET} color={PIGMENT.blue} />
          <Stool x={WOMAN} y={FEET} color={PIGMENT.green} />
          <Caption x={540} y={424}>{vi ? 'Góc phố Hà Nội' : 'A Hà Nội street corner'}</Caption>
        </Backdrop>

        {/* Her grandson, who opens the stall each afternoon */}
        <Part node="client">
          <Person x={60} y={FEET} s={1.25} robe={PIGMENT.blue} pants={PIGMENT.blueDark} hat="none" pose="point" />
        </Part>

        {/* Customers on low stools, one raising a hand */}
        <Part node="customer">
          <Person x={CUSTOMERS[0]} y={SEAT - 8} s={1} robe={PIGMENT.amber} pants={PIGMENT.woodDark} hat="nonLa" long={false} pose="hold" />
          <Person x={CUSTOMERS[1]} y={SEAT - 8} s={1} robe={PIGMENT.red} pants={PIGMENT.woodDark} hat="khanXep" long={false} pose="wave" />
        </Part>

        {/* The old woman, and the string of calls waiting for her hands */}
        <Part node="reactor">
          <ChitString x0={392} x1={470} y={150} count={3} />
          <Person x={WOMAN} y={SEAT - 8} s={1.1} robe={PIGMENT.blueDark} pants={PIGMENT.iron} hat="bun" pose="work" />
        </Part>

        {/* The stall itself: table, teapot, glasses, candy jar and cash tin */}
        <Part node="stall">
          <Table x={STALL.x} y={FEET} w={STALL.w} h={30} color={PIGMENT.wood} />
          <Teapot x={STALL.x + 40} y={FEET - 39} />
          <TeaGlass x={STALL.x + 88} y={FEET - 39} />
          <TeaGlass x={STALL.x + 108} y={FEET - 39} />
          <Jar x={STALL.x + 150} y={FEET - 39} s={0.9} color={PIGMENT.yellow} glaze={PIGMENT.red} />
          <CashTin x={STALL.x + 200} y={FEET - 39} />
        </Part>
      </>
    )
  },
}

export default eventLoopReactor
