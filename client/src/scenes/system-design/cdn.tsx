import { Hut } from '../print/architecture'
import { Crowd, Person } from '../print/figures'
import { Sack, Stall } from '../print/market'
import { Cloud, GroundBand, Hills, Path } from '../print/nature'
import { PIGMENT } from '../print/pigments'
import { Jar } from '../print/props'
import { Backdrop, Caption, Part } from '../print/structure'
import { Cart } from '../print/vehicles'
import type { SceneArtProps, TopicPlateDefinition } from '../types'

/** A row of small fish-sauce jars on a stall counter, `x` the centre and `y` the counter top. */
function JarRow({ x, y, count = 3 }: { x: number; y: number; count?: number }) {
  return (
    <g>
      {Array.from({ length: count }, (_, i) => (
        <Jar key={i} x={x + (i - (count - 1) / 2) * 24} y={y} s={0.42} color={PIGMENT.amberDark} />
      ))}
    </g>
  )
}

const cdn: TopicPlateDefinition = {
  slug: 'cdn',
  title: { en: 'CDN: fish sauce sold at every provincial market', vi: 'CDN: nước mắm bán sẵn ở chợ mọi tỉnh' },
  setting: 'dawn',
  pins: [
    { nodeId: 'hn', caption: { en: 'buyers in the north', vi: 'người mua ngoài Bắc' }, at: [50, 368], showName: false },
    { nodeId: 'edgeHn', caption: { en: 'the market close to home in the north', vi: 'chợ gần nhà ngoài Bắc' }, at: [166, 262] },
    { nodeId: 'sg', caption: { en: 'buyers in the south', vi: 'người mua trong Nam' }, at: [296, 368], showName: false },
    { nodeId: 'edgeSg', caption: { en: 'the market close to home in the south', vi: 'chợ gần nhà trong Nam' }, at: [414, 312], showName: false },
    { nodeId: 'shield', caption: { en: 'the wholesale market that restocks both', vi: 'chợ đầu mối cấp hàng cho cả hai' }, at: [570, 330], showName: false },
    { nodeId: 'origin', caption: { en: 'the producer on the island, where it is made', vi: 'nhà làm mắm ngoài đảo, nơi làm ra hàng' }, at: [730, 236], side: 'left' },
    { nodeId: 'files', caption: { en: 'the vats of fish sauce themselves', vi: 'chính những thùng mắm' }, at: [884, 340], side: 'left', showName: false },
  ],
  calls: [
    { id: 'buy-hn', from: 'hn', to: 'edgeHn', label: '~10 ms', d: 'M84,290 C100,262 116,258 132,266' },
    { id: 'buy-sg', from: 'sg', to: 'edgeSg', label: '~10 ms', d: 'M330,292 C346,266 362,262 378,270' },
    { id: 'restock-hn', from: 'edgeHn', to: 'shield', label: 'miss', d: 'M200,250 C320,150 470,150 548,290' },
    { id: 'restock-sg', from: 'edgeSg', to: 'shield', label: 'miss', d: 'M452,278 C480,262 506,266 530,292' },
    { id: 'order', from: 'shield', to: 'origin', label: 'miss', d: 'M600,300 C640,250 680,252 714,284' },
    { id: 'draw', from: 'origin', to: 'files', d: 'M768,262 C800,250 826,256 846,278' },
  ],
  steps: [
    {
      calls: ['buy-hn', 'buy-sg'],
      nodes: ['hn', 'edgeHn', 'sg', 'edgeSg'],
      at: [256, 176],
      caption: { en: 'Buyers in the north and in the south each buy a bottle at the market near home, a short walk away.', vi: 'Người mua ngoài Bắc và trong Nam đều mua chai mắm ở chợ gần nhà, chỉ đi vài bước.' },
    },
    {
      calls: ['restock-hn', 'restock-sg'],
      nodes: ['edgeHn', 'edgeSg', 'shield'],
      at: [380, 118],
      caption: { en: 'When a market runs out, it reorders from the wholesale market the next time someone asks: pull.', vi: 'Chợ nào hết hàng thì lần tới có người hỏi mới lấy thêm từ chợ đầu mối: kiểu kéo (pull).' },
    },
    {
      calls: ['order', 'draw'],
      nodes: ['shield', 'origin', 'files'],
      at: [810, 150],
      caption: { en: 'Only the wholesale market goes back to the producer, who fills bottles from the vats.', vi: 'Chỉ chợ đầu mối mới quay về nhà làm mắm, nơi mắm được rót từ thùng ra chai.' },
    },
  ],
  untagged: [],
  Art: function CdnArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <Cloud x={120} y={56} s={0.9} />
          <Cloud x={600} y={48} s={1} />
          <Hills y={296} amp={26} seed={19} />
          <GroundBand />
          <Path points={[[0, 396], [300, 390], [600, 398], [960, 390]]} width={14} />
          <Caption x={110} y={424}>{vi ? 'Chợ ngoài Bắc' : 'Northern market'}</Caption>
          <Caption x={356} y={424}>{vi ? 'Chợ trong Nam' : 'Southern market'}</Caption>
          <Caption x={570} y={424}>{vi ? 'Chợ đầu mối' : 'Wholesale'}</Caption>
          <Caption x={800} y={424}>{vi ? 'Nhà làm mắm' : 'The producer'}</Caption>
        </Backdrop>

        <Part node="hn">
          <Crowd x={50} y={380} count={2} s={1.1} spacing={30} seed={6} />
        </Part>
        <Part node="edgeHn">
          <Stall x={166} y={380} w={100} h={96}>
            <JarRow x={166} y={346} />
          </Stall>
        </Part>

        <Part node="sg">
          <Crowd x={296} y={380} count={2} s={1.1} spacing={30} seed={12} />
        </Part>
        <Part node="edgeSg">
          <Stall x={414} y={380} w={100} h={96} awning={PIGMENT.blue}>
            <JarRow x={414} y={346} />
          </Stall>
        </Part>

        {/* The wholesale market: sacks and a loaded cart */}
        <Part node="shield">
          <Cart x={560} y={380} w={90} load={PIGMENT.amber} />
          <Sack x={622} y={380} s={0.7} color={PIGMENT.straw} tag={PIGMENT.red} />
        </Part>

        {/* The producer at work */}
        <Part node="origin">
          <Person x={736} y={380} s={1.2} robe={PIGMENT.blueDark} hat="nonLa" long={false} pose="work" />
        </Part>

        {/* The vats */}
        <Part node="files">
          <Hut cx={880} y={380} w={140} h={60} wall={PIGMENT.straw} />
          {[826, 880, 934].map(jx => <Jar key={jx} x={jx} y={384} s={0.95} color={PIGMENT.amberDark} />)}
        </Part>
      </>
    )
  },
}

export default cdn
