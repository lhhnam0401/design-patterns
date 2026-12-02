import { Granary } from '../print/architecture'
import { Crowd, Person } from '../print/figures'
import { ShoulderLoad } from '../print/market'
import { Bamboo, GroundBand, Hills, Sun } from '../print/nature'
import { INK, PIGMENT } from '../print/pigments'
import { Backdrop, Caption, Part } from '../print/structure'
import { Motorbike } from '../print/vehicles'
import { Boat, Ferry, Ripples, River } from '../print/water'
import type { SceneArtProps, TopicPlateDefinition } from '../types'

const latencyThroughput: TopicPlateDefinition = {
  slug: 'latency-throughput',
  title: { en: 'Latency and throughput: the rowing boat and the river ferry', vi: 'Độ trễ và thông lượng: đò ngang và phà' },
  setting: 'dawn',
  pins: [
    { nodeId: 'users', caption: { en: 'travellers arriving at the landing', vi: 'khách lần lượt tới bến' }, at: [60, 368] },
    { nodeId: 'api', caption: { en: 'the landing keeper who sends each one on', vi: 'người giữ bến chỉ đường cho từng người' }, at: [166, 300] },
    { nodeId: 'cache', caption: { en: 'the rowing boat: leaves at once, carries a few', vi: 'con đò: đi ngay, chở được ít' }, at: [520, 336] },
    { nodeId: 'queue', caption: { en: 'the line waiting on the ramp', vi: 'hàng người và xe chờ ở dốc bến' }, at: [282, 352], showName: false },
    { nodeId: 'worker', caption: { en: 'the ferry: waits until full, then takes everyone', vi: 'chiếc phà: chờ đầy mới chạy, chở cả đoàn' }, at: [610, 398] },
    { nodeId: 'db', caption: { en: 'the far bank where everyone lands', vi: 'bờ bên kia, nơi mọi người lên bến' }, at: [880, 260], side: 'left' },
  ],
  calls: [
    { id: 'arrive', from: 'users', to: 'api', d: 'M100,268 C118,236 136,232 152,240' },
    { id: 'row', from: 'api', to: 'cache', label: 'reads', d: 'M204,240 C300,168 420,176 468,284' },
    { id: 'line-up', from: 'api', to: 'queue', label: 'events', d: 'M198,298 C222,284 244,288 258,304' },
    { id: 'board', from: 'queue', to: 'worker', d: 'M318,328 C350,324 374,340 394,360' },
    { id: 'land', from: 'worker', to: 'db', label: 'bulk insert', d: 'M664,372 C720,360 760,344 792,330' },
  ],
  steps: [
    {
      calls: ['arrive', 'row'],
      nodes: ['users', 'api', 'cache'],
      at: [300, 196],
      caption: { en: 'A traveller in a hurry steps into the rowing boat, which leaves at once: a quick trip, but only a few fit.', vi: 'Người vội bước lên đò, đò đi ngay: qua sông nhanh, nhưng mỗi chuyến chỉ chở được vài người.' },
    },
    {
      calls: ['line-up'],
      nodes: ['api', 'queue'],
      at: [250, 236],
      caption: { en: 'Everyone else, carts and motorbikes too, joins the line for the ferry instead of crowding the keeper.', vi: 'Những người còn lại, cả gánh hàng lẫn xe máy, xếp hàng chờ phà thay vì vây lấy người giữ bến.' },
    },
    {
      calls: ['board'],
      nodes: ['queue', 'worker'],
      at: [362, 300],
      caption: { en: 'The ferry waits until its deck is full, then takes the whole line across in one slow crossing.', vi: 'Phà chờ đến khi kín boong mới nhổ neo, chở cả hàng người qua sông trong một chuyến chậm.' },
    },
    {
      calls: ['land'],
      nodes: ['worker', 'db'],
      at: [730, 320],
      caption: { en: 'Each passenger waited longer, but every hour the ferry lands far more people than the boat ever could.', vi: 'Mỗi người phải chờ lâu hơn, nhưng mỗi giờ phà đưa được nhiều người sang bờ hơn hẳn con đò.' },
    },
  ],
  untagged: [],
  Art: function LatencyThroughputArt({ lang }: SceneArtProps) {
    return (
      <>
        <Backdrop>
          <Sun x={860} y={74} r={30} />
          <Hills y={292} amp={28} seed={7} />
          <GroundBand />
          <River top={292} bottom={440} x0={340} x1={770} seed={3} />
          <Bamboo x={8} y={384} h={150} seed={5} count={3} pale />
          <Caption x={480} y={128}>{lang === 'vi' ? 'Đò đi ngay, phà chờ đầy mới chạy' : 'The boat leaves at once; the ferry waits until it is full'}</Caption>
        </Backdrop>

        {/* Travellers arriving at the landing */}
        <Part node="users">
          <Crowd x={62} y={380} count={3} s={1.15} spacing={34} seed={2} />
        </Part>

        {/* The landing keeper */}
        <Part node="api">
          <Person x={166} y={380} s={1.3} robe={PIGMENT.blue} pants={PIGMENT.blueDark} hat="khanXep" pose="wave" />
        </Part>

        {/* The quick rowing boat, already halfway over with two passengers */}
        <Part node="cache">
          <Boat x={520} y={322} w={112} roof={false} color={PIGMENT.amber}>
            <Person x={500} y={312} s={0.62} robe={PIGMENT.red} hat="nonLa" />
            <Person x={530} y={312} s={0.62} robe={PIGMENT.green} hat="bun" />
            <Person x={566} y={312} s={0.62} robe={PIGMENT.blueDark} hat="nonLa" pose="work" />
          </Boat>
          <line x1={572} y1={290} x2={600} y2={330} stroke={INK} strokeWidth={4} strokeLinecap="round" />
          <line x1={572} y1={290} x2={600} y2={330} stroke={PIGMENT.wood} strokeWidth={2} strokeLinecap="round" />
          <Ripples x0={460} x1={590} y={332} />
        </Part>

        {/* The line waiting on the ramp */}
        <Part node="queue">
          <path d="M330,380 L376,396 L376,402 L330,388 Z" fill={PIGMENT.wood} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
          <Motorbike x={244} y={380} s={0.72} color={PIGMENT.blue} />
          <Person x={286} y={380} s={1.0} robe={PIGMENT.amber} hat="nonLa" long={false} pose="hold">
            <ShoulderLoad span={30} />
          </Person>
          <Person x={318} y={380} s={0.95} robe={PIGMENT.leaf} hat="bun" />
        </Part>

        {/* The ferry, loading the whole line at once */}
        <Part node="worker">
          <Ferry x={384} y={414} w={276}>
            <Motorbike x={420} y={398} s={0.62} color={PIGMENT.red} />
            <Motorbike x={466} y={398} s={0.62} color={PIGMENT.green} />
            <Crowd x={548} y={398} count={4} s={0.7} spacing={22} seed={4} />
          </Ferry>
          <Ripples x0={380} x1={680} y={428} />
        </Part>

        {/* The far bank and its storehouse */}
        <Part node="db">
          <path d="M770,380 L960,380 L960,440 L770,440 Z" fill={PIGMENT.straw} opacity={0.5} />
          <Granary cx={866} y={380} w={136} h={96} />
        </Part>
      </>
    )
  },
}

export default latencyThroughput
