import { Person } from '../print/figures'
import { Stall } from '../print/market'
import { GroundBand, Tree } from '../print/nature'
import { INK, PAPER_LIGHT, PIGMENT } from '../print/pigments'
import { Table } from '../print/props'
import { Ledger } from '../print/records'
import { Backdrop, Caption, Part } from '../print/structure'
import { Motorbike } from '../print/vehicles'
import type { SceneArtProps, TopicPlateDefinition } from '../types'

/** A chalk board of the neighbourhood split into nine corners, with drivers marked. */
function CornerBoard({ x, y }: { x: number; y: number }) {
  const size = 34
  const left = x - (size * 3) / 2
  const top = y - 150
  const drivers: [number, number][] = [[0, 0], [1, 1], [1, 1], [2, 0], [2, 2], [0, 2]]
  return (
    <g>
      <rect x={x - 4} y={top + size * 3} width={8} height={y - top - size * 3} fill={PIGMENT.woodDark} stroke={INK} strokeWidth={2} />
      <rect x={left - 6} y={top - 6} width={size * 3 + 12} height={size * 3 + 12} rx={3} fill={PIGMENT.wood} stroke={INK} strokeWidth={2.4} />
      {[0, 1, 2].flatMap(r => [0, 1, 2].map(c => (
        <rect key={`${r}${c}`} x={left + c * size} y={top + r * size} width={size} height={size} fill={r === 1 && c === 1 ? PIGMENT.straw : PAPER_LIGHT} stroke={INK} strokeWidth={1.4} />
      )))}
      {drivers.map(([c, r], i) => (
        <circle key={i} cx={left + c * size + 12 + (i % 2) * 10} cy={top + r * size + 17} r={5} fill={PIGMENT.red} stroke={INK} strokeWidth={1.2} />
      ))}
    </g>
  )
}

const proximityService: TopicPlateDefinition = {
  slug: 'proximity-service',
  title: { en: 'Proximity service: motorbike taxis at the alley corners', vi: 'Dịch vụ tìm lân cận: xe ôm đầu ngõ' },
  setting: 'dusk',
  pins: [
    { nodeId: 'driver', caption: { en: 'a driver calling out where he is', vi: 'bác xe ôm báo mình đang ở đâu' }, at: [70, 300] },
    { nodeId: 'gateway', caption: { en: 'the tea stall every driver checks in at', vi: 'quán trà nơi bác xe ôm nào cũng ghé báo' }, at: [210, 236], showName: false },
    { nodeId: 'location', caption: { en: 'the stall owner who keeps track of everyone', vi: 'bà chủ quán nắm rõ mọi người' }, at: [330, 300], showName: false },
    { nodeId: 'history', caption: { en: 'a notebook of the day’s comings and goings', vi: 'sổ ghi người đến người đi trong ngày' }, at: [440, 340], showName: false },
    { nodeId: 'index', caption: { en: 'who is at which corner right now', vi: 'ai đang ở góc nào ngay lúc này' }, at: [580, 200], showName: false },
    { nodeId: 'match', caption: { en: 'the helper who finds the nearest free driver', vi: 'người giúp tìm xe ôm rảnh gần nhất' }, at: [720, 290], showName: false },
    { nodeId: 'rides', caption: { en: 'the boy who takes each request', vi: 'cậu bé nhận lời gọi xe' }, at: [820, 340], showName: false },
    { nodeId: 'rider', caption: { en: 'someone needing a ride', vi: 'người cần đi xe' }, at: [912, 240], side: 'left' },
  ],
  calls: [
    { id: 'report', from: 'driver', to: 'gateway', label: 'every 4 s', d: 'M104,272 C140,230 166,222 186,228' },
    { id: 'pass', from: 'gateway', to: 'location', d: 'M240,268 C270,262 296,268 312,282' },
    { id: 'log', from: 'location', to: 'history', d: 'M350,320 C380,318 404,322 420,330' },
    { id: 'place', from: 'location', to: 'index', label: 'move to cell', d: 'M346,262 C410,190 480,180 534,196' },
    { id: 'ask', from: 'rider', to: 'rides', label: 'POST /rides', d: 'M896,300 C872,322 852,334 840,336' },
    { id: 'find', from: 'rides', to: 'match', d: 'M800,326 C780,312 760,302 742,298' },
    { id: 'nearby', from: 'match', to: 'index', label: 'nearby', d: 'M700,268 C670,240 646,226 626,218' },
    { id: 'offer', from: 'match', to: 'gateway', label: 'offer ride', d: 'M716,252 C640,90 320,90 236,206' },
  ],
  steps: [
    {
      calls: ['report', 'pass', 'place'],
      nodes: ['driver', 'gateway', 'location', 'index'],
      at: [126, 160],
      caption: { en: 'Drivers keep saying where they wait, and everyone simply knows who is at which corner right now.', vi: 'Các bác xe ôm liên tục báo chỗ mình đứng, và ai cũng biết ngay ai đang ở góc nào.' },
    },
    {
      calls: ['log'],
      nodes: ['location', 'history'],
      at: [420, 250],
      caption: { en: 'The day’s comings and goings are noted on the side, but nobody reads that notebook to find a driver.', vi: 'Chuyện người đến người đi trong ngày được ghi riêng, nhưng không ai tra sổ ấy để tìm xe.' },
    },
    {
      calls: ['ask', 'find', 'nearby'],
      nodes: ['rider', 'rides', 'match', 'index'],
      at: [800, 170],
      caption: { en: 'Look at this corner and the eight around it: the nearest free driver may wait just round the next one.', vi: 'Xem góc này và tám góc quanh đó: xe rảnh gần nhất có khi đứng ngay góc bên cạnh.' },
    },
    {
      calls: ['offer'],
      nodes: ['match', 'gateway'],
      at: [470, 110],
      caption: { en: 'Once a driver has nodded to one customer, the next customer turns to someone else: no double booking.', vi: 'Bác xe ôm đã gật đầu với một khách thì khách sau phải tìm người khác: không nhận hai cuốc.' },
    },
  ],
  untagged: [],
  Art: function ProximityServiceArt({ lang }: SceneArtProps) {
    return (
      <>
        <Backdrop>
          <Tree x={660} y={384} s={0.8} pale />
          <GroundBand />
          <Caption x={300} y={424}>{lang === 'vi' ? 'Đầu ngõ' : 'At the mouth of the alley'}</Caption>
        </Backdrop>

        <Part node="driver">
          <Motorbike x={70} y={380} s={0.9} color={PIGMENT.red} />
          <Person x={62} y={356} s={0.95} robe={PIGMENT.green} hat="helmet" long={false} pose="wave" />
        </Part>
        <Part node="gateway">
          <Stall x={210} y={380} w={110} h={104} awning={PIGMENT.green}>
            <Table x={180} y={380} w={60} h={20} />
          </Stall>
        </Part>
        <Part node="location">
          <Person x={330} y={380} s={1.1} robe={PIGMENT.red} hat="bun" pose="point" />
        </Part>
        <Part node="history">
          <Table x={400} y={380} w={76} h={24} />
          <Ledger x={440} y={347} w={42} h={22} rows={3} />
        </Part>
        <Part node="index">
          <CornerBoard x={580} y={380} />
        </Part>
        <Part node="match">
          <Person x={720} y={380} s={1.05} robe={PIGMENT.blue} hat="khanXep" pose="point" flip />
        </Part>
        <Part node="rides">
          <Person x={820} y={380} s={0.85} robe={PIGMENT.amber} hat="topknot" long={false} pose="hold" flip />
        </Part>
        <Part node="rider">
          <Person x={912} y={380} s={1.1} robe={PIGMENT.leaf} hat="nonLa" pose="wave" flip />
        </Part>
      </>
    )
  },
}

export default proximityService
