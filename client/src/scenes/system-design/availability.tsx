import { Hut } from '../print/architecture'
import { Crowd, Person } from '../print/figures'
import { Sack } from '../print/market'
import { GroundBand, Moon, Stars } from '../print/nature'
import { PIGMENT } from '../print/pigments'
import { Lantern } from '../print/props'
import { Backdrop, Caption, Part } from '../print/structure'
import { Dike, River } from '../print/water'
import type { SceneArtProps, TopicPlateDefinition } from '../types'

const CREST = 320

/** A pile of sandbags on the dike crest, `x` its centre. */
function Sandbags({ x, tag }: { x: number; tag: string }) {
  const rows: [number, number][] = [[-30, 0], [0, 0], [30, 0], [-15, -26], [15, -26], [0, -52]]
  return (
    <g>
      {rows.map(([dx, dy]) => (
        <Sack key={`${dx},${dy}`} x={x + dx} y={CREST + dy} s={0.56} color={PIGMENT.straw} tag={tag} />
      ))}
    </g>
  )
}

const availability: TopicPlateDefinition = {
  slug: 'availability',
  title: { en: 'Availability: watch shifts on the dike in the flood season', vi: 'Tính sẵn sàng: phiên canh đê mùa lũ' },
  setting: 'night',
  pins: [
    { nodeId: 'users', caption: { en: 'the village behind the dike', vi: 'dân làng sau con đê' }, at: [60, 368] },
    { nodeId: 'lb', caption: { en: 'the shift leader who keeps both posts manned', vi: 'trưởng phiên luôn giữ người ở cả hai chòi' }, at: [170, 300] },
    { nodeId: 'appA', caption: { en: 'the upstream watch post', vi: 'chòi canh phía thượng' }, at: [430, 236] },
    { nodeId: 'appB', caption: { en: 'the downstream watch post, a short walk away', vi: 'chòi canh phía hạ, cách một quãng' }, at: [760, 286], side: 'left' },
    { nodeId: 'dbA', caption: { en: 'the main sandbag store both posts draw from', vi: 'kho bao cát chính cả hai chòi cùng lấy' }, at: [560, 340] },
    { nodeId: 'dbB', caption: { en: 'the reserve pile, matched bag for bag', vi: 'đống bao dự phòng, đủ từng bao như kho chính' }, at: [890, 340], showName: false },
  ],
  calls: [
    { id: 'report', from: 'users', to: 'lb', d: 'M100,268 C118,240 136,236 150,244' },
    { id: 'post-a', from: 'lb', to: 'appA', d: 'M196,250 C260,170 350,160 402,204' },
    { id: 'post-b', from: 'lb', to: 'appB', d: 'M192,236 C300,100 640,96 728,196' },
    { id: 'bags-a', from: 'appA', to: 'dbA', d: 'M470,292 C494,286 510,290 522,300' },
    { id: 'bags-b', from: 'appB', to: 'dbA', d: 'M724,298 C690,284 640,286 608,298' },
    { id: 'mirror', from: 'dbA', to: 'dbB', label: 'synchronous', d: 'M612,330 C700,362 790,362 850,344' },
  ],
  steps: [
    {
      calls: ['report', 'post-a', 'post-b'],
      nodes: ['users', 'lb', 'appA', 'appB'],
      at: [290, 140],
      caption: { en: 'Guards work in rotating shifts, and the leader keeps someone at both posts, so the dike is never left alone.', vi: 'Lính canh đổi phiên liên tục, trưởng phiên giữ người ở cả hai chòi, nên con đê không bao giờ bị bỏ trống.' },
    },
    {
      calls: ['bags-a', 'bags-b'],
      nodes: ['appA', 'appB', 'dbA'],
      at: [480, 312],
      caption: { en: 'Both posts fetch sandbags from the main store when they spot seepage.', vi: 'Thấy nước rỉ, cả hai chòi đều lấy bao cát từ kho chính.' },
    },
    {
      calls: ['mirror'],
      nodes: ['dbA', 'dbB'],
      at: [730, 395],
      caption: { en: 'Every bag stacked at the main store is matched at once in the reserve pile, so nothing is lost if one is cut off.', vi: 'Kho chính chất thêm bao nào, đống dự phòng có ngay bao ấy, nên một nơi bị cô lập cũng không mất gì.' },
    },
    {
      calls: ['post-b'],
      nodes: ['lb', 'appB', 'dbB'],
      at: [520, 112],
      caption: { en: 'If the upstream post is cut off, the leader sends everyone downstream, and the reserve takes over within minutes.', vi: 'Nếu chòi thượng bị cô lập, trưởng phiên dồn mọi người xuống chòi hạ, và kho dự phòng thay thế chỉ trong vài phút.' },
    },
  ],
  untagged: [],
  Art: function AvailabilityArt({ lang }: SceneArtProps) {
    return (
      <>
        <Backdrop>
          <Moon x={70} y={60} r={20} />
          <Stars seed={23} count={12} x0={140} x1={900} y0={14} y1={80} />
          <River top={250} bottom={CREST + 6} x0={220} x1={960} seed={9} />
          <GroundBand />
          <Dike x={220} y={380} w={800} h={380 - CREST} pale />
          <Caption x={520} y={58}>{lang === 'vi' ? 'Canh đê mùa lũ, ngày cũng như đêm' : 'Flood season: the dike is watched day and night'}</Caption>
        </Backdrop>

        {/* The village behind the dike */}
        <Part node="users">
          <Crowd x={62} y={380} count={3} s={1.15} spacing={34} seed={3} />
        </Part>

        {/* The shift leader with a lantern */}
        <Part node="lb">
          <Person x={170} y={380} s={1.3} robe={PIGMENT.red} pants={PIGMENT.redDark} hat="khanXep" pose="point">
            <line x1={-17} y1={-40} x2={-17} y2={-26} stroke={PIGMENT.wood} strokeWidth={2} />
          </Person>
          <Lantern x={148} y={358} r={9} cord={6} />
        </Part>

        {/* Two watch posts on the crest */}
        <Part node="appA">
          <Hut cx={430} y={CREST} w={84} h={52} stilts={16} />
          <Person x={476} y={CREST} s={0.9} robe={PIGMENT.blue} hat="nonLa" pose="hold" />
          <Lantern x={476} y={CREST - 46} r={8} />
        </Part>
        <Part node="appB">
          <Hut cx={760} y={CREST} w={84} h={52} stilts={16} />
          <Person x={714} y={CREST} s={0.9} robe={PIGMENT.green} hat="nonLa" pose="hold" flip />
          <Lantern x={714} y={CREST - 46} r={8} />
        </Part>

        {/* The main sandbag store and the reserve pile kept in step with it */}
        <Part node="dbA">
          <Sandbags x={566} tag={PIGMENT.red} />
        </Part>
        <Part node="dbB">
          <Sandbags x={890} tag={PIGMENT.red} />
        </Part>
      </>
    )
  },
}

export default availability
