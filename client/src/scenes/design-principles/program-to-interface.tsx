import { Hall } from '../print/architecture'
import { Person } from '../print/figures'
import { GroundBand, Tree } from '../print/nature'
import { INK, PAPER_LIGHT, PIGMENT } from '../print/pigments'
import { RedEnvelope } from '../print/records'
import { Backdrop, Caption, Part, Signboard } from '../print/structure'
import type { PlateDefinition, SceneArtProps, SceneCall } from '../types'

const FEET = 378
const BA = 690
const TU = 840

/** A carpenter’s saw and mallet, carried at the hip. Drawn in figure coordinates. */
function Tools() {
  return (
    <g>
      <path d="M14,-50 l22,-6 l2,8 l-22,6 Z" fill={PIGMENT.steel} stroke={INK} strokeWidth={1.4} strokeLinejoin="round" />
      <rect x={-30} y={-58} width={10} height={14} fill={PIGMENT.wood} stroke={INK} strokeWidth={1.4} />
      <line x1={-25} y1={-44} x2={-25} y2={-30} stroke={PIGMENT.woodDark} strokeWidth={3} />
    </g>
  )
}

const programToInterface: PlateDefinition<SceneCall> = {
  slug: 'program-to-interface',
  title: { en: 'Program to an Interface: send for “a carpenter”', vi: 'Lập trình theo giao diện: mời “một người thợ mộc”' },
  setting: 'dawn',
  pins: [
    { nodeId: 'client', caption: { en: 'the family that needs new doors', vi: 'gia đình cần cửa mới' }, at: [60, 260] },
    { nodeId: 'owner', methods: ['fitDoors'], caption: { en: 'the house only cares that the doors get made', vi: 'ngôi nhà chỉ cần cửa được đóng' }, at: [280, 200] },
    { nodeId: 'guild', methods: ['findFree'], caption: { en: 'the carpenters’ guild sends whoever is free', vi: 'phường mộc cử ai đang rảnh' }, at: [470, 120] },
    { nodeId: 'carpenter', methods: ['makeDoor', 'isFree'], caption: { en: '“a carpenter”: knows how to make a door, can say if he is free', vi: '“một người thợ mộc”: biết đóng cửa, nói được mình có rảnh không' }, at: [870, 84], side: 'left' },
    { nodeId: 'ba', caption: { en: 'Mr Ba, away at his nephew’s wedding', vi: 'ông Ba, đi ăn cưới cháu' }, at: [BA - 10, 250] },
    { nodeId: 'tu', caption: { en: 'Mr Tư, free, with his tools', vi: 'ông Tư, đang rảnh, mang đồ nghề' }, at: [TU, 300], side: 'left' },
  ],
  calls: [
    { id: 'find', nodeId: 'guild', method: 'findFree', d: 'M88,236 C190,80 360,70 420,170' },
    { id: 'free-ba', nodeId: 'carpenter', method: 'isFree', d: 'M540,250 C580,232 620,232 650,248' },
    { id: 'free-tu', nodeId: 'carpenter', method: 'isFree', d: 'M540,276 C620,338 740,342 806,322' },
    { id: 'fit', nodeId: 'owner', method: 'fitDoors', d: 'M98,306 C150,286 196,286 234,304' },
    { id: 'door', nodeId: 'carpenter', method: 'makeDoor', d: 'M320,346 C500,414 720,414 812,354' },
  ],
  steps: [
    {
      calls: ['find'],
      nodes: ['client', 'guild'],
      at: [200, 120],
      caption: { en: 'Instead of sending for Mr Ba by name, the family asks the guild for any carpenter who is free.', vi: 'Thay vì gọi đích danh ông Ba, gia đình nhờ phường mộc cử bất kỳ ai đang rảnh.' },
    },
    {
      calls: ['free-ba', 'free-tu'],
      nodes: ['guild', 'carpenter', 'ba', 'tu'],
      at: [600, 180],
      caption: { en: 'The guild asks each in turn. Mr Ba is away at a wedding; Mr Tư is free.', vi: 'Phường hỏi lần lượt từng người. Ông Ba đi ăn cưới; ông Tư đang rảnh.' },
    },
    {
      calls: ['fit', 'door'],
      nodes: ['client', 'owner', 'carpenter', 'tu'],
      at: [420, 330],
      caption: { en: 'The house hands its rooms to “a carpenter”. Mr Tư fits plain doors to the main room and the kitchen.', vi: 'Ngôi nhà giao các gian cho “một người thợ mộc”. Ông Tư lắp cửa trơn cho gian chính và gian bếp.' },
    },
  ],
  untagged: [],
  Art: function ProgramToInterfaceArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <Tree x={930} y={FEET} s={0.9} pale />
          <GroundBand />
          <Caption x={480} y={424}>{vi ? 'Nhờ phường mộc đóng cửa' : 'Asking the carpenters’ guild for doors'}</Caption>
        </Backdrop>

        <Part node="carpenter">
          <Signboard x={760} w={250} tone="interface" span={[BA, TU]} ticks={[BA, TU]}>
            <Caption x={780} y={53}>{vi ? 'Một thợ mộc' : 'A carpenter'}</Caption>
          </Signboard>
        </Part>

        <Part node="client">
          <Person x={64} y={FEET} s={1.15} robe={PIGMENT.blue} pants={PIGMENT.blueDark} hat="khanXep" pose="point" />
        </Part>

        {/* The owner’s house with two empty doorways */}
        <Part node="owner">
          <rect x={160} y={240} width={190} height={FEET - 240} fill={PIGMENT.straw} stroke={INK} strokeWidth={3} />
          <path d="M140,246 L190,196 L320,196 L370,246 Z" fill={PIGMENT.tile} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
          {[180, 270].map(x => <rect key={x} x={x} y={280} width={60} height={FEET - 280} fill={PIGMENT.iron} stroke={INK} strokeWidth={2.2} />)}
          <Person x={330} y={FEET} s={1.05} robe={PIGMENT.amber} pants={PIGMENT.woodDark} hat="bun" pose="reach" />
        </Part>

        {/* The guild hall */}
        <Part node="guild">
          <Hall cx={470} y={FEET} w={110} h={86} roofH={50} doors={2} />
        </Part>

        {/* Mr Ba, leaving for a wedding with a red envelope */}
        <Part node="ba">
          <Person x={BA} y={FEET} s={1.15} robe={PIGMENT.redDark} pants={PIGMENT.woodDark} hat="khanXep" pose="hold" flip>
            <RedEnvelope x={0} y={-56} s={0.8} />
          </Person>
        </Part>

        {/* Mr Tư, free, with saw and mallet and a door panel */}
        <Part node="tu">
          <Person x={TU} y={FEET} s={1.15} robe={PIGMENT.green} pants={PIGMENT.woodDark} hat="nonLa" pose="work" long={false} flip>
            <Tools />
          </Person>
          <rect x={TU + 26} y={FEET - 90} width={36} height={90} fill={PIGMENT.wood} stroke={INK} strokeWidth={2.4} />
          <rect x={TU + 32} y={FEET - 82} width={24} height={34} fill={PAPER_LIGHT} stroke={INK} strokeWidth={1.4} />
        </Part>
      </>
    )
  },
}

export default programToInterface
