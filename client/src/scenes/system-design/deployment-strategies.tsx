import { Crowd, Person } from '../print/figures'
import { Basket } from '../print/market'
import { Cloud, GroundBand, Hills, Paddy, Sun } from '../print/nature'
import { INK, PIGMENT } from '../print/pigments'
import { Ledger } from '../print/records'
import { Backdrop, Caption, Part } from '../print/structure'
import { SluiceGate } from '../print/water'
import type { SceneArtProps, TopicPlateDefinition } from '../types'

/** A bamboo measuring stick planted in a field, marked every ten units. `x` is its foot, `y` the ground. */
function MeasuringStick({ x, y, h = 90 }: { x: number; y: number; h?: number }) {
  return (
    <g>
      <rect x={x - 3} y={y - h} width={6} height={h} fill={PIGMENT.straw} stroke={INK} strokeWidth={1.8} />
      {Array.from({ length: Math.floor(h / 14) }, (_, i) => (
        <line key={i} x1={x - 3} y1={y - 10 - i * 14} x2={x + 5} y2={y - 10 - i * 14} stroke={i % 2 ? INK : PIGMENT.red} strokeWidth={2} />
      ))}
    </g>
  )
}

const deploymentStrategies: TopicPlateDefinition = {
  slug: 'deployment-strategies',
  title: { en: 'Deployment strategies: trying a new rice in one corner of the field', vi: 'Chiến lược triển khai: cấy thử giống lúa mới ở một góc ruộng' },
  setting: 'dawn',
  pins: [
    { nodeId: 'users', caption: { en: 'the transplanters, bundles of seedlings in hand', vi: 'thợ cấy, tay ôm bó mạ' }, at: [64, 300] },
    { nodeId: 'lb', caption: { en: 'the farmer’s wife who decides how many bundles go where', vi: 'người vợ chia bao nhiêu bó mạ cho mỗi nơi' }, at: [196, 250], showName: false },
    { nodeId: 'stable', caption: { en: 'the main field of the old, trusted rice', vi: 'cánh đồng chính cấy giống cũ đáng tin' }, at: [470, 190] },
    { nodeId: 'canary', caption: { en: 'the corner plot with the new rice', vi: 'góc ruộng cấy giống mới' }, at: [330, 310], showName: false },
    { nodeId: 'flags', caption: { en: 'the plot’s sluice gate: open or shut without replanting', vi: 'cửa cống của thửa ruộng: mở hay đóng mà không phải cấy lại' }, at: [476, 314], showName: false },
    { nodeId: 'metrics', caption: { en: 'the measuring stick and the notebook of how each field grows', vi: 'cây thước cắm ruộng và cuốn sổ ghi lúa lên thế nào' }, at: [660, 270], showName: false },
    { nodeId: 'controller', caption: { en: 'the farmer who compares the two and decides', vi: 'người nông dân so hai bên rồi quyết định' }, at: [840, 250], side: 'left', showName: false },
  ],
  calls: [
    { id: 'bring', from: 'users', to: 'lb', d: 'M94,290 C130,262 150,254 170,252' },
    { id: 'most', from: 'lb', to: 'stable', label: '90%', d: 'M212,226 C280,180 380,176 442,186' },
    { id: 'few', from: 'lb', to: 'canary', label: '10%', d: 'M220,266 C250,290 280,306 304,310' },
    { id: 'gate', from: 'canary', to: 'flags', label: 'flag rules', d: 'M356,318 C392,330 424,328 450,318' },
    { id: 'growOld', from: 'stable', to: 'metrics', d: 'M496,198 C560,214 610,236 638,254' },
    { id: 'growNew', from: 'canary', to: 'metrics', d: 'M340,336 C420,380 560,370 638,286' },
    { id: 'compare', from: 'controller', to: 'metrics', label: 'compare', d: 'M814,252 C760,244 720,254 688,264' },
  ],
  steps: [
    {
      calls: ['bring', 'most', 'few'],
      nodes: ['users', 'lb', 'stable', 'canary'],
      at: [270, 140],
      caption: { en: 'Most bundles go to the main field as always; only a corner gets the new rice: the canary.', vi: 'Phần lớn bó mạ vẫn cấy cánh đồng chính như mọi năm; chỉ một góc được cấy giống mới: canary.' },
    },
    {
      calls: ['gate'],
      nodes: ['canary', 'flags'],
      at: [404, 394],
      caption: { en: 'The corner’s sluice gate can be opened or shut in a moment, without pulling up a single seedling: a feature flag.', vi: 'Cửa cống của góc ruộng có thể mở hay đóng trong chốc lát, không phải nhổ cây mạ nào: feature flag.' },
    },
    {
      calls: ['growOld', 'growNew', 'compare'],
      nodes: ['stable', 'canary', 'metrics', 'controller'],
      at: [740, 150],
      caption: { en: 'Week by week the farmer compares the two: if the corner thrives, more field next season; if it fails, only a corner is lost.', vi: 'Từng tuần, ông so hai bên: góc ruộng tốt tươi thì vụ sau cấy rộng hơn; hỏng thì chỉ mất một góc ruộng.' },
    },
  ],
  untagged: [],
  Art: function DeploymentStrategiesArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <Sun x={880} y={58} r={22} />
          <Cloud x={420} y={66} s={0.8} />
          <Hills y={170} amp={20} seed={61} step={100} />
          <GroundBand />
          <Caption x={480} y={424}>{vi ? 'Đầu vụ chiêm' : 'Early in the spring season'}</Caption>
        </Backdrop>

        {/* The transplanters */}
        <Part node="users">
          <Crowd x={64} y={380} count={2} s={0.95} spacing={38} seed={4} pose="hold" />
          <Basket x={64} y={380} w={34} fill={PIGMENT.leaf} />
        </Part>

        {/* The farmer's wife dividing the bundles */}
        <Part node="lb">
          <Person x={196} y={380} s={1.15} robe={PIGMENT.red} hat="nonLa" pose="point" />
        </Part>

        {/* The main field */}
        <Part node="stable">
          <Paddy x={290} y={200} w={330} h={56} rows={3} />
        </Part>

        {/* The corner plot with the new rice */}
        <Part node="canary">
          <Paddy x={290} y={290} w={110} h={48} rows={2} plant={PIGMENT.yellow} />
        </Part>

        {/* The corner's sluice gate */}
        <Part node="flags">
          <SluiceGate x={476} y={380} w={60} h={70} open />
        </Part>

        {/* The measuring stick and notebook */}
        <Part node="metrics">
          <MeasuringStick x={640} y={380} h={110} />
          <Ledger x={690} y={380} w={56} h={26} rows={3} />
        </Part>

        {/* The farmer deciding */}
        <Part node="controller">
          <Person x={840} y={380} s={1.2} robe={PIGMENT.amber} hat="nonLa" pose="point" flip />
        </Part>
      </>
    )
  },
}

export default deploymentStrategies
