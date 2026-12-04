import { Granary, Roof } from '../print/architecture'
import { Person } from '../print/figures'
import { Bamboo, GroundBand } from '../print/nature'
import { INK, PAPER_LIGHT, PIGMENT } from '../print/pigments'
import { Pot } from '../print/props'
import { Backdrop, Caption, Part, Signboard } from '../print/structure'
import type { PlateDefinition, SceneArtProps, SceneCall } from '../types'

const FEET = 378
const EXT = { kitchen: 540, veranda: 690, loft: 845 } as const
const FRAME = { left: 190, right: 470, eave: 230 } as const

const openClosed: PlateDefinition<SceneCall> = {
  slug: 'open-closed',
  title: { en: 'Open–Closed: new timber against an unchanged frame', vi: 'Đóng–mở: thêm gỗ mới, khung nhà giữ nguyên' },
  setting: 'dawn',
  pins: [
    { nodeId: 'client', caption: { en: 'the family, adding rooms as it grows', vi: 'gia đình, thêm gian khi đông người' }, at: [60, 200] },
    { nodeId: 'house', methods: ['addExtension', 'totalCost', 'plan'], caption: { en: 'the three-room frame: nobody saws through a column', vi: 'khung nhà ba gian: không ai cưa cột' }, at: [320, 140] },
    { nodeId: 'ext', methods: ['cost', 'describe'], caption: { en: 'the joints the builder left: anything that rests there has a cost and a name', vi: 'mộng chờ thợ cả để sẵn: thứ gì gác vào đó đều có giá và có tên' }, at: [560, 44], side: 'left' },
    { nodeId: 'kitchen', caption: { en: 'a kitchen lean-to (chái)', vi: 'chái bếp' }, at: [EXT.kitchen, 300], showName: false },
    { nodeId: 'veranda', caption: { en: 'a front veranda', vi: 'hiên trước' }, at: [EXT.veranda, 300], showName: false },
    { nodeId: 'loft', caption: { en: 'a rice loft, added a year later', vi: 'gác lúa, thêm vào một năm sau' }, at: [EXT.loft, 230], showName: false },
  ],
  calls: [
    { id: 'add', nodeId: 'house', method: 'addExtension', d: 'M96,262 C140,232 180,228 214,242' },
    { id: 'plan', nodeId: 'house', method: 'plan', d: 'M84,226 C120,150 210,130 260,170' },
    { id: 'total', nodeId: 'house', method: 'totalCost', d: 'M100,326 C150,352 200,352 230,336' },
    { id: 'describe-kitchen', nodeId: 'ext', method: 'describe', d: 'M440,236 C470,220 494,222 512,238' },
    { id: 'describe-veranda', nodeId: 'ext', method: 'describe', d: 'M444,214 C520,150 620,150 676,232' },
    { id: 'cost-kitchen', nodeId: 'ext', method: 'cost', d: 'M460,354 C484,368 504,368 520,356' },
    { id: 'cost-veranda', nodeId: 'ext', method: 'cost', d: 'M462,366 C540,400 620,400 670,362' },
    { id: 'cost-loft', nodeId: 'ext', method: 'cost', d: 'M466,372 C600,418 790,418 840,350' },
  ],
  steps: [
    {
      calls: ['add'],
      nodes: ['client', 'house', 'kitchen', 'veranda'],
      at: [170, 300],
      caption: { en: 'The family adds a kitchen lean-to and a veranda, each resting on a joint the builder left.', vi: 'Gia đình dựng chái bếp và hiên trước, mỗi thứ gác vào một mộng chờ thợ cả để sẵn.' },
    },
    {
      calls: ['plan', 'describe-kitchen', 'describe-veranda'],
      nodes: ['client', 'house', 'ext', 'kitchen', 'veranda'],
      at: [450, 190],
      caption: { en: 'Asked for its plan, the house lists its frame, then asks each addition to describe itself.', vi: 'Khi được hỏi sơ đồ, ngôi nhà kể khung của mình, rồi nhờ từng phần thêm tự giới thiệu.' },
    },
    {
      calls: ['total', 'cost-kitchen', 'cost-veranda'],
      nodes: ['client', 'house', 'ext', 'kitchen', 'veranda'],
      at: [620, 380],
      caption: { en: 'For the total, it adds each addition’s own cost to the frame: 300 + 40 + 25 = 365.', vi: 'Để tính tổng, nó cộng giá riêng của từng phần vào khung: 300 + 40 + 25 = 365.' },
    },
    {
      calls: ['add', 'total', 'cost-kitchen', 'cost-veranda', 'cost-loft'],
      nodes: ['client', 'house', 'ext', 'kitchen', 'veranda', 'loft'],
      at: [760, 150],
      caption: { en: 'A year later the rice loft is new timber, one new class. The frame is not reopened, and the total becomes 395.', vi: 'Một năm sau, gác lúa là gỗ mới, một lớp mới. Khung nhà không phải mở ra, và tổng thành 395.' },
    },
  ],
  untagged: [],
  Art: function OpenClosedArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <Bamboo x={920} y={FEET} h={190} count={3} pale />
          <GroundBand />
          <Caption x={300} y={424}>{vi ? 'Nhà ba gian và những gian chái' : 'A three-room house and its additions'}</Caption>
        </Backdrop>

        <Part node="ext">
          <Signboard x={700} w={290} tone="interface" span={[EXT.kitchen, EXT.loft]} ticks={Object.values(EXT)}>
            <Caption x={720} y={53}>{vi ? 'Mộng chờ' : 'A joint left ready'}</Caption>
          </Signboard>
        </Part>

        <Part node="client">
          <Person x={64} y={FEET} s={1.2} robe={PIGMENT.blue} pants={PIGMENT.blueDark} hat="khanXep" pose="point" />
        </Part>

        {/* The three-room frame: four columns, a beam, the roof */}
        <Part node="house">
          <rect x={FRAME.left - 10} y={FEET - 10} width={FRAME.right - FRAME.left + 20} height={10} fill={PIGMENT.stone} stroke={INK} strokeWidth={2.2} />
          {[0, 1, 2].map(i => {
            const pitch = (FRAME.right - FRAME.left) / 3
            return <rect key={i} x={FRAME.left + i * pitch + 10} y={FRAME.eave + 30} width={pitch - 20} height={FEET - 10 - FRAME.eave - 30} fill={PAPER_LIGHT} stroke={INK} strokeWidth={1.8} />
          })}
          {[0, 1, 2, 3].map(i => (
            <rect key={i} x={FRAME.left + i * ((FRAME.right - FRAME.left) / 3) - 5} y={FRAME.eave} width={10} height={FEET - 10 - FRAME.eave} fill={PIGMENT.wood} stroke={INK} strokeWidth={2.4} />
          ))}
          <rect x={FRAME.left - 10} y={FRAME.eave - 6} width={FRAME.right - FRAME.left + 20} height={10} fill={PIGMENT.woodDark} stroke={INK} strokeWidth={2.4} />
          <Roof cx={(FRAME.left + FRAME.right) / 2} y={FRAME.eave - 4} w={FRAME.right - FRAME.left + 40} h={70} />
          {/* Notches left in the outer column for the additions */}
          {[262, 300, 338].map(y => <rect key={y} x={FRAME.right + 3} y={y} width={6} height={8} fill={PIGMENT.woodDark} stroke={INK} strokeWidth={1.2} />)}
        </Part>

        {/* The kitchen lean-to resting on the frame’s side */}
        <Part node="kitchen">
          <path d={`M${FRAME.right + 6},258 L${EXT.kitchen + 56},284 L${EXT.kitchen + 56},292 L${FRAME.right + 6},270 Z`} fill={PIGMENT.strawDark} stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
          <rect x={EXT.kitchen + 44} y={288} width={8} height={FEET - 288} fill={PIGMENT.wood} stroke={INK} strokeWidth={2} />
          <Pot x={EXT.kitchen + 4} y={FEET} w={48} broth={PIGMENT.amber} />
        </Part>

        {/* The veranda: a raised floor under a low roof */}
        <Part node="veranda">
          <rect x={EXT.veranda - 56} y={FEET - 18} width={112} height={18} fill={PIGMENT.stone} stroke={INK} strokeWidth={2.4} />
          {[-48, 48].map(dx => <rect key={dx} x={EXT.veranda + dx - 4} y={286} width={8} height={FEET - 18 - 286} fill={PIGMENT.wood} stroke={INK} strokeWidth={2} />)}
          <Roof cx={EXT.veranda} y={290} w={130} h={34} ornaments={false} />
        </Part>

        {/* The rice loft, raised on posts */}
        <Part node="loft">
          <Granary cx={EXT.loft} y={FEET} w={96} h={70} />
        </Part>
      </>
    )
  },
}

export default openClosed
