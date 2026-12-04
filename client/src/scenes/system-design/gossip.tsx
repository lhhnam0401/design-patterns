import { Hut } from '../print/architecture'
import { Crowd, Person } from '../print/figures'
import { Basket, Stall } from '../print/market'
import { GroundBand, Hills, Sun, Tree } from '../print/nature'
import { INK, PIGMENT } from '../print/pigments'
import { Jar } from '../print/props'
import { Backdrop, Caption, Part } from '../print/structure'
import type { SceneArtProps, TopicPlateDefinition } from '../types'

/** A low stone well curb, `x` its centre and `y` the ground. */
function WellCurb({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 28} y={y - 26} width={56} height={26} fill={PIGMENT.stone} stroke={INK} strokeWidth={2.4} />
      <ellipse cx={x} cy={y - 26} rx={28} ry={6} fill={PIGMENT.blueDark} stroke={INK} strokeWidth={2} />
    </g>
  )
}

const gossip: TopicPlateDefinition = {
  slug: 'gossip',
  title: { en: 'Gossip: good news travels far', vi: 'Gossip: tiếng lành đồn xa' },
  setting: 'dawn',
  pins: [
    { nodeId: 'a', caption: { en: 'a newcomer at the well, passing on what she heard', vi: 'người mới đến ở bên giếng, kể lại điều mình nghe' }, at: [110, 260], showName: false },
    { nodeId: 'seed', caption: { en: 'the tea-stall lady everyone knows, where newcomers first say hello', vi: 'bà hàng nước ai cũng biết, nơi người mới đến chào hỏi đầu tiên' }, at: [340, 220], showName: false },
    { nodeId: 'c', caption: { en: 'old Mr Tư’s house, its door shut for three days', vi: 'nhà cụ Tư, cửa đóng đã ba ngày' }, at: [610, 250], showName: false },
    { nodeId: 'b', caption: { en: 'a neighbour at the market, who tells two more', vi: 'người hàng xóm ở chợ, lại kể cho hai người nữa' }, at: [830, 240], side: 'left', showName: false },
  ],
  calls: [
    { id: 'join', from: 'a', to: 'seed', label: 'join', d: 'M136,246 C200,210 270,206 312,214' },
    { id: 'welcome', from: 'seed', to: 'a', kind: 'return', d: 'M318,240 C260,270 190,276 136,268' },
    { id: 'tell', from: 'a', to: 'b', label: 'gossip tables', d: 'M120,234 C260,90 680,80 808,220' },
    { id: 'knock', from: 'b', to: 'c', label: 'ping', d: 'M806,252 C740,270 680,264 636,254' },
    { id: 'ask', from: 'a', to: 'c', label: 'indirect ping', d: 'M134,280 C280,340 500,330 586,266' },
  ],
  steps: [
    {
      calls: ['join', 'welcome'],
      nodes: ['a', 'seed'],
      at: [220, 150],
      caption: { en: 'A newcomer stops first at the tea stall everyone knows, and learns who lives where.', vi: 'Người mới đến ghé trước quán nước ai cũng biết, và biết được ai ở đâu.' },
    },
    {
      calls: ['tell'],
      nodes: ['a', 'b'],
      at: [470, 100],
      caption: { en: 'She tells two neighbours; each tells two more at the market. By evening the whole village knows, with nobody in charge.', vi: 'Chị kể cho hai người hàng xóm, mỗi người lại kể cho hai người nữa ở chợ. Tới chiều cả làng đều biết, chẳng ai điều phối.' },
    },
    {
      calls: ['knock'],
      nodes: ['b', 'c'],
      at: [720, 160],
      caption: { en: 'Mr Tư has not come to the tea stall for three days; someone knocks, and nobody answers.', vi: 'Ba ngày không thấy cụ Tư ra quán nước; có người sang gõ cửa, không ai thưa.' },
    },
    {
      calls: ['ask'],
      nodes: ['a', 'c'],
      at: [380, 330],
      caption: { en: 'Only when another neighbour checks too does the village accept he has gone to live with his daughter in the city.', vi: 'Chỉ khi một người hàng xóm khác cũng xác nhận, cả làng mới chấp nhận cụ đã lên thành phố ở với con gái.' },
    },
  ],
  untagged: [],
  Art: function GossipArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <Sun x={60} y={60} r={22} />
          <Hills y={240} amp={22} seed={71} step={100} />
          <Tree x={470} y={380} s={1.1} pale />
          <GroundBand />
          <Caption x={480} y={424}>{vi ? 'Tiếng lành đồn xa' : 'Good news travels far'}</Caption>
        </Backdrop>

        {/* The newcomer at the well */}
        <Part node="a">
          <WellCurb x={60} y={380} />
          <Person x={110} y={380} s={1.1} robe={PIGMENT.leaf} hat="nonLa" pose="wave" />
        </Part>

        {/* The tea stall */}
        <Part node="seed">
          <Stall x={340} y={380} w={120} h={110} awning={PIGMENT.green}>
            <Jar x={314} y={346} s={0.4} color={PIGMENT.amberDark} />
            <Jar x={344} y={346} s={0.32} color={PIGMENT.blue} />
          </Stall>
          <Person x={372} y={350} s={0.8} robe={PIGMENT.amber} hat="bun" pose="hold" />
        </Part>

        {/* Mr Tư's house, door shut */}
        <Part node="c">
          <Hut cx={610} y={380} w={120} h={70} />
          <line x1={598} y1={340} x2={622} y2={366} stroke={PIGMENT.redDark} strokeWidth={3} />
          <line x1={622} y1={340} x2={598} y2={366} stroke={PIGMENT.redDark} strokeWidth={3} />
        </Part>

        {/* The neighbours at the market */}
        <Part node="b">
          <Basket x={760} y={380} w={44} fill={PIGMENT.yellow} />
          <Person x={830} y={380} s={1.1} robe={PIGMENT.red} hat="bun" pose="point" flip />
          <Crowd x={900} y={380} count={2} s={0.85} spacing={30} seed={5} flip />
        </Part>
      </>
    )
  },
}

export default gossip
