import { Hall } from '../print/architecture'
import { Person } from '../print/figures'
import { Grass, LanternString, Tree } from '../print/nature'
import { INK, PIGMENT, TINT } from '../print/pigments'
import { Banner, Pot } from '../print/props'
import { Backdrop, Caption, Part } from '../print/structure'
import type { SceneArtProps, TopicPlateDefinition } from '../types'
import { FestivalDrum, Palanquin, SoundArcs } from './parts/village'

const FEET = 378
/** The back row of the festival ground, a little further away. */
const BACK = 336

const eventDriven: TopicPlateDefinition = {
  slug: 'event-driven',
  title: { en: 'Event-driven: the festival drum at the communal house', vi: 'Hướng sự kiện: tiếng trống hội ở đình làng' },
  setting: 'dawn',
  pins: [
    { nodeId: 'shopper', caption: { en: 'the elder who opens the festival', vi: 'cụ thủ từ khai hội' }, at: [56, 300] },
    { nodeId: 'orders', caption: { en: 'the drummer: he states one fact and gives no orders', vi: 'người đánh trống: chỉ báo một sự việc, không ra lệnh cho ai' }, at: [190, 200] },
    { nodeId: 'bus', caption: { en: 'the great drum, heard by the whole village', vi: 'trống cái, cả làng đều nghe' }, at: [320, 130] },
    { nodeId: 'stock', caption: { en: 'the family that brings out the palanquin', vi: 'gia đình lo khiêng kiệu' }, at: [560, 220] },
    { nodeId: 'invoice', caption: { en: 'the women of the lower hamlet, cooking sticky rice', vi: 'các bà xóm dưới nấu xôi' }, at: [740, 290] },
    { nodeId: 'loyalty', caption: { en: 'a hamlet that joined this year: the young men’s wrestling ring', vi: 'xóm mới vào hội năm nay: trai làng ra sới vật' }, at: [880, 170], side: 'left' },
  ],
  calls: [
    { id: 'open', from: 'shopper', to: 'orders', label: 'place order', d: 'M84,288 C110,250 140,236 168,232' },
    { id: 'beat', from: 'orders', to: 'bus', label: 'publish', d: 'M214,232 C236,214 258,214 278,226' },
    { id: 'palanquin', from: 'bus', to: 'stock', d: 'M356,236 C420,204 480,206 530,232' },
    { id: 'rice', from: 'bus', to: 'invoice', d: 'M352,286 C480,316 620,318 712,300' },
    { id: 'wrestle', from: 'bus', to: 'loyalty', d: 'M340,190 C480,80 760,70 866,196' },
  ],
  steps: [
    {
      calls: ['open', 'beat'],
      nodes: ['shopper', 'orders', 'bus'],
      at: [120, 110],
      caption: { en: 'The elder opens the festival and the drummer strikes the great drum. He keeps no list of who does what.', vi: 'Cụ thủ từ khai hội, người đánh trống nổi trống cái. Ông không giữ danh sách ai làm việc gì.' },
    },
    {
      calls: ['palanquin', 'rice'],
      nodes: ['bus', 'stock', 'invoice'],
      at: [420, 330],
      caption: { en: 'Each household hears the same beat and does its own job: the palanquin comes out, the rice goes on the fire.', vi: 'Mỗi nhà nghe cùng một hồi trống và tự làm phần mình: kiệu được khiêng ra, xôi được bắc lên bếp.' },
    },
    {
      calls: ['wrestle'],
      nodes: ['bus', 'loyalty'],
      at: [680, 100],
      caption: { en: 'A hamlet joining this year just learns what the drum means for it. The drummer does not change his beat.', vi: 'Xóm mới vào hội chỉ cần biết tiếng trống ấy nghĩa là gì với mình. Người đánh trống không đổi nhịp.' },
    },
  ],
  untagged: [],
  Art: function EventDrivenArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <Hall cx={250} y={300} w={300} h={70} tiers={2} pale />
          <Tree x={930} y={300} s={0.8} pale />
          <LanternString x0={420} x1={940} y={110} sag={22} count={6} />
          <rect x={0} y={300} width={960} height={140} fill={TINT.ground} />
          <line x1={0} y1={300} x2={960} y2={300} stroke={TINT.groundEdge} strokeWidth={3} />
          <Grass x0={420} x1={960} y={BACK + 4} count={10} seed={7} />
          <Caption x={170} y={424}>{vi ? 'Trước sân đình' : 'In front of the communal house'}</Caption>
          <Caption x={690} y={424}>{vi ? 'Cả làng vào hội' : 'The whole village answers'}</Caption>
        </Backdrop>

        {/* The elder in ceremonial robes */}
        <Part node="shopper">
          <Person x={60} y={FEET} s={1.1} robe={PIGMENT.red} pants={PIGMENT.redDark} hat="khanXep" pose="wave" />
        </Part>

        {/* The drummer */}
        <Part node="orders">
          <Person x={196} y={FEET} s={1.1} robe={PIGMENT.blue} pants={PIGMENT.blueDark} hat="khanXep" pose="work">
            <line x1={22} y1={-54} x2={44} y2={-84} stroke={PIGMENT.woodDark} strokeWidth={4} strokeLinecap="round" />
          </Person>
        </Part>

        {/* The great drum, and its sound spreading out */}
        <Part node="bus">
          <FestivalDrum x={300} y={FEET} r={48} />
          <SoundArcs x={340} y={260} count={3} gap={20} />
        </Part>

        {/* The palanquin carried by two men in the back row */}
        <Part node="stock">
          <Palanquin x={566} y={BACK - 52} w={100} />
          <Person x={500} y={BACK} s={0.82} robe={PIGMENT.yellow} pants={PIGMENT.woodDark} hat="khanXep" pose="hold" long={false} />
          <Person x={632} y={BACK} s={0.82} robe={PIGMENT.yellow} pants={PIGMENT.woodDark} hat="khanXep" pose="hold" long={false} />
        </Part>

        {/* Sticky rice steaming over the fire */}
        <Part node="invoice">
          <Pot x={712} y={FEET} w={76} color={PIGMENT.bronze} broth={PIGMENT.white} />
          <Person x={782} y={FEET} s={1} robe={PIGMENT.green} pants={PIGMENT.greenDark} hat="nonLa" pose="work" flip />
        </Part>

        {/* The new hamlet's wrestlers, under their own flag */}
        <Part node="loyalty">
          <Banner x={940} y={FEET} h={150} w={26} color={PIGMENT.green} trim={PIGMENT.yellow} />
          <ellipse cx={878} cy={FEET + 2} rx={60} ry={8} fill={TINT.amber} stroke={INK} strokeWidth={1.6} />
          <Person x={856} y={FEET} s={0.95} robe={PIGMENT.red} pants={PIGMENT.red} long={false} pose="reach" />
          <Person x={900} y={FEET} s={0.95} robe={PIGMENT.blue} pants={PIGMENT.blue} long={false} pose="reach" flip />
        </Part>
      </>
    )
  },
}

export default eventDriven
