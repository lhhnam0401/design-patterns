import { Person } from '../print/figures'
import { Basket } from '../print/market'
import { Hills, Sun } from '../print/nature'
import { INK, PIGMENT, TINT } from '../print/pigments'
import { Table } from '../print/props'
import { Backdrop, Caption, Part } from '../print/structure'
import type { SceneArtProps, TopicPlateDefinition } from '../types'

const FEET = 378

/** A bundle of dó bark tied with straw. `x` is its centre, `y` the ground. */
function BarkBundle({ x, y }: { x: number; y: number }) {
  return (
    <g stroke={INK} strokeLinejoin="round">
      {[-10, -4, 2, 8].map(dx => (
        <rect key={dx} x={x + dx - 3} y={y - 58} width={7} height={58} fill={dx % 4 ? PIGMENT.wood : PIGMENT.amber} strokeWidth={1.4} />
      ))}
      <rect x={x - 15} y={y - 40} width={30} height={6} fill={PIGMENT.straw} strokeWidth={1.4} />
      <rect x={x - 15} y={y - 18} width={30} height={6} fill={PIGMENT.straw} strokeWidth={1.4} />
    </g>
  )
}

/** A wide wooden vat (bể) of liquid. `x` is its centre, `y` the ground. */
function Vat({ x, y, w = 96, h = 50, liquid }: { x: number; y: number; w?: number; h?: number; liquid: string }) {
  return (
    <g stroke={INK} strokeLinejoin="round">
      <path d={`M${x - w / 2},${y - h} L${x - w / 2 + 6},${y} L${x + w / 2 - 6},${y} L${x + w / 2},${y - h} Z`} fill={PIGMENT.wood} strokeWidth={2.6} />
      {[0.3, 0.7].map(t => <line key={t} x1={x - w / 2 + 3} y1={y - h * t} x2={x + w / 2 - 3} y2={y - h * t} stroke={PIGMENT.iron} strokeWidth={3} />)}
      <ellipse cx={x} cy={y - h} rx={w / 2} ry={7} fill={liquid} strokeWidth={2.4} />
    </g>
  )
}

/** A bamboo drying rack with paper sheets pegged on it. `x` is its centre, `y` the ground. */
function DryingRack({ x, y, w = 110 }: { x: number; y: number; w?: number }) {
  return (
    <g stroke={INK} strokeLinejoin="round">
      {[x - w / 2, x + w / 2].map(px => <line key={px} x1={px} y1={y} x2={px} y2={y - 130} stroke={PIGMENT.strawDark} strokeWidth={5} strokeLinecap="round" />)}
      {[y - 124, y - 70].map(ry => (
        <g key={ry}>
          <line x1={x - w / 2} y1={ry} x2={x + w / 2} y2={ry} stroke={PIGMENT.strawDark} strokeWidth={4} />
          {[-0.32, 0, 0.32].map(t => <rect key={t} x={x + w * t - 15} y={ry + 2} width={30} height={40} fill={PIGMENT.white} strokeWidth={1.6} />)}
        </g>
      ))}
    </g>
  )
}

const pipesAndFilters: TopicPlateDefinition = {
  slug: 'pipes-and-filters',
  title: { en: 'Pipes and filters: making dó paper in Bưởi', vi: 'Ống và bộ lọc: làm giấy dó ở làng Bưởi' },
  setting: 'dawn',
  pins: [
    { nodeId: 'source', caption: { en: 'bundles of dó bark, the raw material', vi: 'những bó vỏ cây dó, nguyên liệu thô' }, at: [50, 300] },
    { nodeId: 'soak', caption: { en: 'a vat of lime water where the bark is softened', vi: 'bể nước vôi để ngâm mềm vỏ dó' }, at: [190, 200] },
    { nodeId: 'pound', caption: { en: 'the pounding block, where bark becomes pulp', vi: 'cối giã, nơi vỏ dó thành bột' }, at: [330, 290] },
    { nodeId: 'keep', caption: { en: 'a worker who sets aside batches too small to use', vi: 'người thợ bỏ riêng những mẻ quá ít' }, at: [450, 190] },
    { nodeId: 'scoop', caption: { en: 'the vat where a bamboo screen lifts out thin sheets', vi: 'bể seo, nơi liềm tre vớt lên từng tờ mỏng' }, at: [600, 290] },
    { nodeId: 'dry', caption: { en: 'racks where the sheets are pressed and dried in the sun', vi: 'giàn phơi, nơi giấy được ép rồi phơi nắng' }, at: [740, 190] },
    { nodeId: 'sink', caption: { en: 'the finished stack of paper', vi: 'chồng giấy thành phẩm' }, at: [880, 290], showName: false },
  ],
  calls: [
    { id: 'in', from: 'source', to: 'soak', label: 'Batch', d: 'M80,290 C110,240 140,220 166,214' },
    { id: 'soaked', from: 'soak', to: 'pound', label: 'Batch', d: 'M214,222 C250,250 280,270 306,282' },
    { id: 'pulp', from: 'pound', to: 'keep', label: 'Batch', d: 'M354,270 C380,230 400,210 426,200' },
    { id: 'kept', from: 'keep', to: 'scoop', d: 'M474,208 C510,240 550,270 578,282' },
    { id: 'sheets', from: 'scoop', to: 'dry', label: 'Batch', d: 'M624,272 C660,230 690,210 716,200' },
    { id: 'done', from: 'dry', to: 'sink', label: 'Batch', d: 'M764,206 C800,240 830,270 858,284' },
  ],
  steps: [
    {
      calls: ['in', 'soaked'],
      nodes: ['source', 'soak', 'pound'],
      at: [130, 120],
      caption: { en: 'Bark goes into lime water, then on to the pounding block. Each worker only knows the material in and out.', vi: 'Vỏ dó vào bể nước vôi, rồi sang cối giã. Mỗi người thợ chỉ cần biết vật liệu vào và ra trông thế nào.' },
    },
    {
      calls: ['pulp', 'kept'],
      nodes: ['pound', 'keep', 'scoop'],
      at: [520, 110],
      caption: { en: 'A batch too small to make a sheet is set aside; the rest flows on. Nobody upstream has to change.', vi: 'Mẻ quá ít không đủ làm một tờ thì bị bỏ riêng; phần còn lại chảy tiếp. Không ai ở khâu trước phải đổi cách làm.' },
    },
    {
      calls: ['sheets', 'done'],
      nodes: ['scoop', 'dry', 'sink'],
      at: [800, 110],
      caption: { en: 'Sheets are lifted, dried and stacked. One bundle can be drying while the next is still being pounded.', vi: 'Giấy được seo, phơi rồi xếp chồng. Mẻ này đang phơi thì mẻ sau vẫn đang được giã.' },
    },
  ],
  untagged: [],
  Art: function PipesAndFiltersArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <Sun x={880} y={66} r={26} />
          <Hills y={220} amp={22} seed={12} step={100} color={TINT.green} />
          <rect x={0} y={378} width={960} height={62} fill={TINT.ground} />
          <line x1={0} y1={379} x2={960} y2={379} stroke={TINT.groundEdge} strokeWidth={3} />
          <Caption x={480} y={424}>{vi ? 'Làng giấy Bưởi, mỗi khâu một người' : 'The paper village of Bưởi, one worker to each step'}</Caption>
        </Backdrop>

        {/* Bundles of bark waiting */}
        <Part node="source">
          <BarkBundle x={40} y={FEET} />
          <BarkBundle x={76} y={FEET} />
        </Part>

        {/* The lime-water vat and its worker */}
        <Part node="soak">
          <Vat x={180} y={FEET} w={90} liquid={PIGMENT.white} />
          <Person x={244} y={FEET} s={0.95} robe={PIGMENT.blue} pants={PIGMENT.blueDark} hat="nonLa" pose="work" flip long={false} />
        </Part>

        {/* The pounding block with a long pestle */}
        <Part node="pound">
          <rect x={300} y={FEET - 24} width={44} height={24} fill={PIGMENT.stone} stroke={INK} strokeWidth={2.4} />
          <ellipse cx={322} cy={FEET - 24} rx={22} ry={5} fill={PIGMENT.straw} stroke={INK} strokeWidth={1.8} />
          <line x1={330} y1={FEET - 28} x2={362} y2={FEET - 130} stroke={INK} strokeWidth={7} strokeLinecap="round" />
          <line x1={330} y1={FEET - 28} x2={362} y2={FEET - 130} stroke={PIGMENT.wood} strokeWidth={3.4} strokeLinecap="round" />
          <Person x={372} y={FEET} s={1} robe={PIGMENT.red} pants={PIGMENT.woodDark} hat="khanXep" pose="hold" flip long={false} />
        </Part>

        {/* The worker who sorts out small batches */}
        <Part node="keep">
          <Basket x={430} y={FEET} w={44} fill={PIGMENT.straw} />
          <Basket x={492} y={FEET} w={30} fill={PIGMENT.stone} />
          <Person x={462} y={FEET} s={0.95} robe={PIGMENT.amber} pants={PIGMENT.woodDark} hat="nonLa" pose="reach" long={false} />
        </Part>

        {/* The sheet-forming vat with its bamboo screen */}
        <Part node="scoop">
          <Vat x={590} y={FEET} w={100} liquid={TINT.blue} />
          <rect x={560} y={FEET - 66} width={60} height={8} fill={PIGMENT.straw} stroke={INK} strokeWidth={1.8} transform={`rotate(-6 590 ${FEET - 62})`} />
          <Person x={652} y={FEET} s={0.95} robe={PIGMENT.green} pants={PIGMENT.greenDark} hat="khanXep" pose="hold" flip long={false} />
        </Part>

        {/* Drying racks in the sun */}
        <Part node="dry">
          <DryingRack x={760} y={FEET} w={110} />
        </Part>

        {/* The finished stack of paper */}
        <Part node="sink">
          <Table x={846} y={FEET} w={90} h={36} color={PIGMENT.woodDark} />
          {[0, 1, 2, 3, 4].map(i => (
            <rect key={i} x={856 + (i % 2) * 3} y={FEET - 46 - i * 7} width={66} height={7} fill={PIGMENT.white} stroke={INK} strokeWidth={1.4} />
          ))}
        </Part>
      </>
    )
  },
}

export default pipesAndFilters
