import { Roof } from '../print/architecture'
import { Crowd } from '../print/figures'
import { GroundBand, Hills, Path, Sun } from '../print/nature'
import { INK, PIGMENT } from '../print/pigments'
import { Backdrop, Caption, Part } from '../print/structure'
import type { SceneArtProps, TopicPlateDefinition } from '../types'

/** A brick pillar with mortar courses, `x` its left side and `y` the ground. Crumbling bricks show as gaps. */
function BrickPillar({ x, y, w = 50, h = 170, worn = false }: { x: number; y: number; w?: number; h?: number; worn?: boolean }) {
  return (
    <g>
      <rect x={x} y={y - h} width={w} height={h} fill={PIGMENT.tile} stroke={INK} strokeWidth={3} />
      {Array.from({ length: Math.floor(h / 14) }, (_, i) => (
        <g key={i}>
          <line x1={x} y1={y - 14 * (i + 1)} x2={x + w} y2={y - 14 * (i + 1)} stroke={PIGMENT.tileDark} strokeWidth={1.4} />
          <line x1={x + (i % 2 ? w / 3 : (2 * w) / 3)} y1={y - 14 * (i + 1)} x2={x + (i % 2 ? w / 3 : (2 * w) / 3)} y2={y - 14 * i} stroke={PIGMENT.tileDark} strokeWidth={1.2} />
        </g>
      ))}
      {worn && [30, 74, 120].map(dy => <rect key={dy} x={x + 8} y={y - dy - 10} width={16} height={9} fill={PIGMENT.stone} stroke={INK} strokeWidth={1} />)}
    </g>
  )
}

const stranglerFig: TopicPlateDefinition = {
  slug: 'strangler-fig',
  title: { en: 'Strangler fig: the banyan that holds up the village gate', vi: 'Strangler fig: cây đa đỡ lấy cổng làng' },
  setting: 'dawn',
  pins: [
    { nodeId: 'users', caption: { en: 'villagers who walk through the gate every day', vi: 'dân làng ngày nào cũng đi qua cổng' }, at: [70, 290] },
    { nodeId: 'facade', caption: { en: 'the gate arch: everyone still passes the same way', vi: 'vòm cổng: ai cũng vẫn đi qua lối cũ' }, at: [430, 150], showName: false },
    { nodeId: 'legacy', caption: { en: 'the old brick pillar, still carrying most of the gate', vi: 'trụ gạch cũ, vẫn đỡ phần lớn cổng' }, at: [300, 260], showName: false },
    { nodeId: 'olddb', caption: { en: 'the old foundation under the bricks', vi: 'nền móng cũ dưới lớp gạch' }, at: [240, 350], showName: false },
    { nodeId: 'search', caption: { en: 'a banyan root grown into its own trunk, carrying one side', vi: 'một rễ đa đã thành thân riêng, đỡ một bên cổng' }, at: [560, 260], showName: false },
    { nodeId: 'cdc', caption: { en: 'the aerial roots that creep down along the old bricks', vi: 'những rễ phụ bò xuống dọc lớp gạch cũ' }, at: [680, 190], showName: false },
    { nodeId: 'newdb', caption: { en: 'the ground the new roots have gripped', vi: 'khoảng đất rễ mới đã bám chắc' }, at: [800, 340], side: 'left', showName: false },
  ],
  calls: [
    { id: 'walk', from: 'users', to: 'facade', d: 'M98,276 C200,200 330,160 404,152' },
    { id: 'old', from: 'facade', to: 'legacy', label: 'everything else', d: 'M410,170 C370,200 330,220 314,238' },
    { id: 'new', from: 'facade', to: 'search', label: '/search', d: 'M456,166 C500,190 530,214 548,238' },
    { id: 'rest', from: 'legacy', to: 'olddb', d: 'M290,284 C276,306 262,322 252,332' },
    { id: 'creep', from: 'olddb', to: 'cdc', label: 'changes', d: 'M264,360 C420,400 620,330 668,214' },
    { id: 'grip', from: 'cdc', to: 'newdb', d: 'M700,212 C740,250 770,290 786,318' },
    { id: 'stand', from: 'search', to: 'newdb', d: 'M584,274 C660,300 730,324 774,336' },
  ],
  steps: [
    {
      calls: ['walk', 'old', 'rest'],
      nodes: ['users', 'facade', 'legacy', 'olddb'],
      at: [180, 170],
      caption: { en: 'Villagers pass under the same arch as always; most of the weight still rests on the old brick pillar.', vi: 'Dân làng vẫn đi qua vòm cổng như mọi ngày; phần lớn sức nặng vẫn dồn lên trụ gạch cũ.' },
    },
    {
      calls: ['new', 'stand'],
      nodes: ['facade', 'search', 'newdb'],
      at: [560, 120],
      caption: { en: 'One root has become a trunk and carries its side alone, rooted where it could get a firm grip.', vi: 'Một rễ đã thành thân và tự đỡ một bên cổng, mọc ở chỗ bám chắc được.' },
    },
    {
      calls: ['creep', 'grip'],
      nodes: ['olddb', 'cdc', 'newdb'],
      at: [800, 130],
      caption: { en: 'Aerial roots creep along the old bricks into the ground, so the new trunks keep up while both stand together.', vi: 'Rễ phụ bò dọc lớp gạch cũ xuống đất, để thân mới luôn theo kịp trong lúc cũ và mới cùng đứng.' },
    },
  ],
  untagged: [],
  Art: function StranglerFigArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <Sun x={60} y={60} r={22} />
          <Hills y={240} amp={20} seed={66} step={100} />
          <GroundBand />
          <Path points={[[0, 396], [300, 392], [480, 398], [960, 392]]} width={16} />
          <Caption x={480} y={424}>{vi ? 'Cổng làng và cây đa' : 'The village gate and the banyan'}</Caption>
        </Backdrop>

        {/* Villagers walking to the gate */}
        <Part node="users">
          <Crowd x={70} y={380} count={3} s={0.9} spacing={28} seed={2} />
        </Part>

        {/* The banyan canopy and aerial roots */}
        <Part node="cdc">
          <path d="M500,150 C480,90 560,50 640,70 C700,40 800,50 830,100 C900,110 910,180 860,200 C820,230 700,220 640,210 C580,220 510,200 500,150 Z" fill={PIGMENT.leaf} stroke={INK} strokeWidth={3} />
          {[600, 640, 680, 720, 760].map((rx, i) => (
            <path key={rx} d={`M${rx},205 C${rx - 6},250 ${rx + 6},${290 + i * 6} ${rx - 2},${330 + (i % 2) * 20}`} stroke={PIGMENT.woodDark} strokeWidth={2.4} fill="none" />
          ))}
        </Part>

        {/* The arch and roof of the gate */}
        <Part node="facade">
          <Roof cx={430} y={190} w={260} h={44} />
          <rect x={330} y={190} width={200} height={18} fill={PIGMENT.tileDark} stroke={INK} strokeWidth={2.4} />
        </Part>

        {/* The old brick pillar */}
        <Part node="legacy">
          <BrickPillar x={300} y={380} w={52} h={172} worn />
        </Part>

        {/* The old foundation */}
        <Part node="olddb">
          <path d="M200,380 L360,380 L352,362 L208,362 Z" fill={PIGMENT.stone} stroke={INK} strokeWidth={2.4} />
          {[220, 250, 280, 310, 336].map(sx => <line key={sx} x1={sx} y1={362} x2={sx} y2={380} stroke={PIGMENT.stoneDark} strokeWidth={1.4} />)}
        </Part>

        {/* The banyan trunk that replaced the right pillar */}
        <Part node="search">
          <path d="M520,380 C530,320 520,260 536,208 L580,208 C594,260 586,320 600,380 Z" fill={PIGMENT.wood} stroke={INK} strokeWidth={3} />
          <path d="M540,220 C548,280 544,330 556,376 M570,220 C566,280 574,330 584,376" stroke={PIGMENT.woodDark} strokeWidth={2} fill="none" />
        </Part>

        {/* The ground the new roots grip */}
        <Part node="newdb">
          <path d="M700,380 C720,350 760,346 800,350 C840,346 880,356 900,380 Z" fill={PIGMENT.amberDark} stroke={INK} strokeWidth={2.4} />
          {[730, 770, 810, 850].map(rx => <path key={rx} d={`M${rx},380 q8,-14 18,-20`} stroke={PIGMENT.woodDark} strokeWidth={2.4} fill="none" />)}
        </Part>
      </>
    )
  },
}

export default stranglerFig
