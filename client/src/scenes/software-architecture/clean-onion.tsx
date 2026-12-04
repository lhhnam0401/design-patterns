import { Granary, Hall } from '../print/architecture'
import { Crowd, Person } from '../print/figures'
import { ShoulderLoad } from '../print/market'
import { Cloud, Hills } from '../print/nature'
import { PIGMENT, TINT } from '../print/pigments'
import { Banner } from '../print/props'
import { NoticeBoard, Stele } from '../print/records'
import { Backdrop, Caption, Part } from '../print/structure'
import type { SceneArtProps, TopicPlateDefinition } from '../types'
import { Rampart } from './parts/village'

const FEET = 378
/** Crests of the outer, middle and inner ramparts, from the outside in. */
const RINGS = [196, 408, 640] as const

const cleanOnion: TopicPlateDefinition = {
  slug: 'clean-onion',
  title: { en: 'Clean architecture: the rings of Cổ Loa citadel', vi: 'Kiến trúc sạch: các vòng thành Cổ Loa' },
  setting: 'dawn',
  pins: [
    { nodeId: 'web', caption: { en: 'merchants at the outer gate, each with their own dialect', vi: 'thương nhân ở cổng ngoài, mỗi người một giọng' }, at: [60, 300] },
    { nodeId: 'db', caption: { en: 'a granary outside the walls', vi: 'kho thóc bên ngoài thành' }, at: [70, 190], showName: false },
    { nodeId: 'controller', caption: { en: 'the gate messenger, who puts each petition into the court’s words', vi: 'lính truyền tin ở cổng, chuyển lời thỉnh cầu sang lời của triều đình' }, at: [270, 220] },
    { nodeId: 'sql', caption: { en: 'a porter who answers the court’s notice from the granary', vi: 'phu khuân vác đáp lời cáo thị của triều đình bằng thóc trong kho' }, at: [360, 310], showName: false },
    { nodeId: 'gateway', caption: { en: 'a notice the court posts, in its own words, inside the middle wall', vi: 'cáo thị triều đình dán bên trong thành giữa, bằng lời của mình' }, at: [480, 160] },
    { nodeId: 'usecase', caption: { en: 'the official who carries out the day’s orders', vi: 'viên quan thi hành mệnh lệnh trong ngày' }, at: [570, 250] },
    { nodeId: 'entity', caption: { en: 'the inner citadel and its laws, unchanged by any visitor', vi: 'nội thành và luật lệ, không đổi vì bất kỳ người khách nào' }, at: [800, 120] },
  ],
  calls: [
    { id: 'petition', from: 'web', to: 'controller', d: 'M96,290 C150,250 200,240 246,248' },
    { id: 'input', from: 'controller', to: 'usecase', label: 'input', d: 'M294,248 C360,170 470,190 546,254' },
    { id: 'rules', from: 'usecase', to: 'entity', d: 'M596,226 C640,150 700,130 760,140' },
    { id: 'post', from: 'usecase', to: 'gateway', d: 'M556,226 C540,200 520,190 500,184' },
    { id: 'answer', from: 'sql', to: 'gateway', label: 'implements', d: 'M378,286 C400,230 430,200 458,180' },
    { id: 'fetch', from: 'sql', to: 'db', d: 'M336,318 C250,290 150,250 92,212' },
  ],
  steps: [
    {
      calls: ['petition', 'input'],
      nodes: ['web', 'controller', 'usecase'],
      at: [160, 120],
      caption: { en: 'A merchant asks for a loan at the outer gate. The messenger carries it inward, in the court’s own words.', vi: 'Một thương nhân xin vay ở cổng ngoài. Lính truyền tin mang lời ấy vào trong, bằng lời của triều đình.' },
    },
    {
      calls: ['rules'],
      nodes: ['usecase', 'entity'],
      at: [700, 300],
      caption: { en: 'The official checks the request against the laws of the inner citadel, which know nothing of merchants.', vi: 'Viên quan đối chiếu lời xin với luật lệ của nội thành, vốn không biết gì về thương nhân.' },
    },
    {
      calls: ['post'],
      nodes: ['usecase', 'gateway'],
      at: [380, 110],
      caption: { en: 'To record the loan, the official only posts a notice. He never walks out to the granary himself.', vi: 'Để ghi khoản vay, viên quan chỉ dán cáo thị. Ông không bao giờ tự đi ra kho thóc.' },
    },
    {
      calls: ['answer', 'fetch'],
      nodes: ['sql', 'gateway', 'db'],
      at: [240, 380],
      caption: { en: 'A porter from outside answers the notice and works with the granary. Every dependency points inward.', vi: 'Một phu từ bên ngoài đáp lời cáo thị và làm việc với kho thóc. Mọi sự phụ thuộc đều hướng vào trong.' },
    },
  ],
  untagged: [],
  Art: function CleanOnionArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <Cloud x={520} y={60} s={0.9} />
          <Hills y={230} amp={20} seed={14} step={100} color={TINT.green} />
          <rect x={0} y={378} width={960} height={62} fill={TINT.ground} />
          <rect x={RINGS[2]} y={300} width={960 - RINGS[2]} height={80} fill={TINT.yellow} opacity={0.6} />
          <line x1={0} y1={379} x2={960} y2={379} stroke={TINT.groundEdge} strokeWidth={3} />
          <Rampart x={RINGS[0]} y={FEET + 2} w={90} h={70} />
          <Rampart x={RINGS[1]} y={FEET + 2} w={80} h={80} />
          <Rampart x={RINGS[2]} y={FEET + 2} w={80} h={90} />
          <Caption x={100} y={424}>{vi ? 'Ngoài thành' : 'Outside'}</Caption>
          <Caption x={300} y={424}>{vi ? 'Thành ngoại' : 'Outer ring'}</Caption>
          <Caption x={524} y={424}>{vi ? 'Thành trung' : 'Middle ring'}</Caption>
          <Caption x={800} y={424}>{vi ? 'Nội thành' : 'Inner citadel'}</Caption>
        </Backdrop>

        {/* The granary outside the walls, on the hillside */}
        <Part node="db">
          <Granary cx={86} y={262} w={96} h={72} />
        </Part>

        {/* Merchants waiting at the outer gate */}
        <Part node="web">
          <Crowd x={64} y={FEET} count={3} s={0.95} spacing={30} seed={4} />
        </Part>

        {/* The gate messenger with his flag */}
        <Part node="controller">
          <Banner x={248} y={FEET} h={130} w={28} color={PIGMENT.yellow} trim={PIGMENT.red} />
          <Person x={276} y={FEET} s={1.05} robe={PIGMENT.red} pants={PIGMENT.redDark} hat="helmet" pose="point" />
        </Part>

        {/* A porter carrying grain between the walls */}
        <Part node="sql">
          <Person x={346} y={FEET} s={0.95} robe={PIGMENT.amber} pants={PIGMENT.woodDark} hat="nonLa" pose="hold" long={false}>
            <ShoulderLoad span={34} fill={PIGMENT.straw} />
          </Person>
        </Part>

        {/* The court's notice, posted inside the middle wall */}
        <Part node="gateway">
          <NoticeBoard x={486} y={FEET} w={90} h={66} notes={2} legs={60} />
        </Part>

        {/* The official of the middle ring */}
        <Part node="usecase">
          <Person x={572} y={FEET} s={1.1} robe={PIGMENT.blue} pants={PIGMENT.blueDark} hat="official" pose="stand" flip />
        </Part>

        {/* The inner citadel: the hall and the stele of laws */}
        <Part node="entity">
          <Hall cx={790} y={FEET} w={190} h={78} tiers={2} />
          <Stele x={914} y={FEET} w={44} h={72} lines={3} />
        </Part>
      </>
    )
  },
}

export default cleanOnion
