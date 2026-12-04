import { Person } from '../print/figures'
import { SquareCake } from '../print/food'
import { Kitchen } from '../print/food'
import { Stall } from '../print/market'
import { BlossomTree, GroundBand } from '../print/nature'
import { INK, PIGMENT } from '../print/pigments'
import { Table } from '../print/props'
import { Backdrop, Caption, Part, Signboard } from '../print/structure'
import type { PlateDefinition, SceneArtProps, SceneCall } from '../types'

const FEET = 378
const FAMILY = 600
const BAKERY = 830

/** The square wooden mould, open at the top. `x` is its centre, `y` its bottom edge. */
function Mould({ x, y, size = 30 }: { x: number; y: number; size?: number }) {
  return (
    <g fill="none" stroke={INK} strokeWidth={2.4} strokeLinejoin="round">
      <rect x={x - size / 2} y={y - size} width={size} height={size} fill={PIGMENT.wood} />
      <rect x={x - size / 2 + 5} y={y - size + 5} width={size - 10} height={size - 10} fill={PIGMENT.leaf} />
    </g>
  )
}

const dependencyInversion: PlateDefinition<SceneCall> = {
  slug: 'dependency-inversion',
  title: { en: 'Dependency Inversion: every kitchen packs to the feast’s mould', vi: 'Đảo ngược phụ thuộc: bếp nào cũng gói theo khuôn của cái Tết' },
  setting: 'dawn',
  pins: [
    { nodeId: 'client', caption: { en: 'the family head, who picks this year’s kitchen', vi: 'người chủ nhà, chọn bếp gói bánh năm nay' }, at: [64, 230] },
    { nodeId: 'feast', methods: ['prepare'], caption: { en: 'the altar’s feast: asks for cakes, never says whose hands', vi: 'mâm cỗ cúng: cần bánh, không cần biết tay ai gói' }, at: [300, 200] },
    { nodeId: 'maker', methods: ['packCake'], caption: { en: 'the square mould, owned by the feast', vi: 'chiếc khuôn vuông, thuộc về cái Tết' }, at: [560, 44], side: 'left' },
    { nodeId: 'family', caption: { en: 'grandma’s kitchen, packing to the mould', vi: 'bếp của bà, gói theo khuôn' }, at: [FAMILY, 250], side: 'left' },
    { nodeId: 'bakery', caption: { en: 'the bakery in the market, same mould', vi: 'lò bánh ngoài chợ, cùng chiếc khuôn' }, at: [BAKERY, 320], side: 'left' },
  ],
  calls: [
    { id: 'prepare', nodeId: 'feast', method: 'prepare', d: 'M104,300 C160,270 220,268 262,286' },
    { id: 'pack-family', nodeId: 'maker', method: 'packCake', d: 'M420,318 C470,300 512,300 540,316' },
    { id: 'pack-bakery', nodeId: 'maker', method: 'packCake', d: 'M410,282 C520,160 720,160 792,262' },
  ],
  steps: [
    {
      calls: ['prepare'],
      nodes: ['client', 'feast', 'family'],
      at: [170, 150],
      caption: { en: 'The family plugs grandma’s kitchen into the feast and asks it to prepare a pork and mung bean cake.', vi: 'Gia đình gắn bếp của bà vào cái Tết và nhờ chuẩn bị một chiếc bánh nhân thịt đậu xanh.' },
    },
    {
      calls: ['pack-family'],
      nodes: ['feast', 'maker', 'family'],
      at: [470, 380],
      caption: { en: 'The feast only asks for a cake packed in the mould; the kitchen packs it with its own hands.', vi: 'Cái Tết chỉ cần một chiếc bánh gói theo khuôn; bếp gói bằng đôi tay của mình.' },
    },
    {
      calls: ['prepare', 'pack-bakery'],
      nodes: ['client', 'feast', 'maker', 'bakery'],
      at: [690, 150],
      caption: { en: 'Grandma is unwell? Plug in the village bakery. Same mould, same square cake, and the feast does not change.', vi: 'Bà mệt ư? Gắn lò bánh trong làng vào. Cùng khuôn, cùng chiếc bánh vuông, và cái Tết không đổi gì.' },
    },
  ],
  untagged: [],
  Art: function DependencyInversionArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <BlossomTree x={460} y={FEET} s={0.9} pale />
          <GroundBand />
          <Caption x={480} y={424}>{vi ? 'Gói bánh chưng đón Tết' : 'Packing bánh chưng for Tết'}</Caption>
        </Backdrop>

        {/* The mould hangs above the two kitchens that fit themselves to it */}
        <Part node="maker">
          <Signboard x={715} w={280} tone="interface" span={[FAMILY, BAKERY]} ticks={[FAMILY, BAKERY]}>
            <Mould x={620} y={58} size={34} />
            <Caption x={740} y={53}>{vi ? 'Khuôn vuông' : 'The square mould'}</Caption>
          </Signboard>
        </Part>

        <Part node="client">
          <Person x={70} y={FEET} s={1.2} robe={PIGMENT.blue} pants={PIGMENT.blueDark} hat="khanXep" pose="point" />
        </Part>

        {/* The ancestors’ altar with the feast laid out */}
        <Part node="feast">
          <rect x={230} y={200} width={180} height={100} fill={PIGMENT.redDark} stroke={INK} strokeWidth={3} />
          <rect x={244} y={214} width={152} height={72} fill={PIGMENT.yellow} stroke={INK} strokeWidth={2} />
          <rect x={260} y={226} width={120} height={48} fill={PIGMENT.red} stroke={INK} strokeWidth={1.6} />
          <Table x={224} y={FEET} w={192} h={70} color={PIGMENT.redDark} />
          <SquareCake x={284} y={FEET - 74} size={40} />
          <SquareCake x={356} y={FEET - 74} size={40} />
          {[312, 320, 328].map(x => <line key={x} x1={x} y1={FEET - 74} x2={x} y2={FEET - 110} stroke={PIGMENT.red} strokeWidth={2} />)}
        </Part>

        {/* Grandma’s kitchen */}
        <Part node="family">
          <Kitchen x={FAMILY} y={FEET} w={140} h={112}>
            <Mould x={FAMILY - 16} y={FEET - 54} size={18} />
          </Kitchen>
          <Person x={FAMILY - 44} y={FEET} s={1} robe={PIGMENT.amber} pants={PIGMENT.woodDark} hat="bun" pose="work" />
        </Part>

        {/* The village bakery with its stack of square cakes */}
        <Part node="bakery">
          <Stall x={BAKERY} y={FEET} w={130} h={118} awning={PIGMENT.green}>
            <SquareCake x={BAKERY - 30} y={FEET - 34} size={30} />
            <SquareCake x={BAKERY + 4} y={FEET - 34} size={30} />
            <SquareCake x={BAKERY - 13} y={FEET - 64} size={30} />
            <Mould x={BAKERY + 38} y={FEET - 34} size={24} />
          </Stall>
        </Part>
      </>
    )
  },
}

export default dependencyInversion
