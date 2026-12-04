import { Hall, Hut } from '../print/architecture'
import { Person } from '../print/figures'
import { GroundBand, Hills } from '../print/nature'
import { INK, PAPER_LIGHT, PIGMENT, TINT } from '../print/pigments'
import { Backdrop, Caption, Part, Signboard } from '../print/structure'
import type { PlateDefinition, SceneArtProps, SceneCall } from '../types'

const FEET = 378
const HAMLET = 300
const COMMUNE = 630

/** A short form: a slip of paper with a few lines. `x, y` is its centre. */
function Slip({ x, y, w = 22, h = 28, lines = 2 }: { x: number; y: number; w?: number; h?: number; lines?: number }) {
  return (
    <g>
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} fill={PAPER_LIGHT} stroke={INK} strokeWidth={1.6} />
      {Array.from({ length: lines }, (_, i) => (
        <line key={i} x1={x - w / 2 + 4} y1={y - h / 2 + 8 + i * 7} x2={x + w / 2 - 4} y2={y - h / 2 + 8 + i * 7} stroke={INK} strokeOpacity={0.6} strokeWidth={1.2} />
      ))}
    </g>
  )
}

const interfaceSegregation: PlateDefinition<SceneCall> = {
  slug: 'interface-segregation',
  title: { en: 'Interface Segregation: a short slip for each errand', vi: 'Tách giao diện: mỗi việc một tờ khai ngắn' },
  setting: 'dawn',
  pins: [
    { nodeId: 'midwife', methods: ['reportBirth'], caption: { en: 'carries only the birth slip', vi: 'chỉ cầm tờ khai sinh' }, at: [80, 200] },
    { nodeId: 'birth', methods: ['registerBirth'], caption: { en: 'the short birth slip: name the baby, nothing else', vi: 'tờ khai sinh ngắn: ghi tên em bé, không gì khác' }, at: [230, 84] },
    { nodeId: 'land', methods: ['transferLand'], caption: { en: 'the land form: a plot and its new owner', vi: 'tờ khai đất: thửa đất và chủ mới' }, at: [600, 84] },
    { nodeId: 'hamlet', caption: { en: 'a small post that can only note births', vi: 'trạm thôn nhỏ, chỉ ghi được khai sinh' }, at: [HAMLET, 260] },
    { nodeId: 'commune', caption: { en: 'the commune office takes both forms', vi: 'ủy ban xã nhận cả hai loại giấy' }, at: [COMMUNE - 10, 180] },
    { nodeId: 'surveyor', methods: ['recordSale'], caption: { en: 'carries only the land form', vi: 'chỉ cầm tờ khai đất' }, at: [880, 260], side: 'left' },
  ],
  calls: [
    { id: 'register-hamlet', nodeId: 'birth', method: 'registerBirth', d: 'M112,320 C160,300 200,300 240,316' },
    { id: 'register-commune', nodeId: 'birth', method: 'registerBirth', d: 'M106,262 C220,130 440,130 540,236' },
    { id: 'transfer', nodeId: 'land', method: 'transferLand', d: 'M846,322 C800,302 760,302 728,318' },
  ],
  steps: [
    {
      calls: ['register-hamlet'],
      nodes: ['midwife', 'birth', 'hamlet'],
      at: [190, 300],
      caption: { en: 'Bé Na is born. The midwife hands the birth slip to the hamlet post, which handles nothing else.', vi: 'Bé Na chào đời. Bà đỡ đưa tờ khai sinh cho trạm thôn, nơi không lo việc gì khác.' },
    },
    {
      calls: ['register-commune'],
      nodes: ['midwife', 'birth', 'commune'],
      at: [440, 170],
      caption: { en: 'For Bé Bông she takes the same slip to the commune office. She never sees its land forms.', vi: 'Với bé Bông, bà mang cùng tờ khai ấy lên ủy ban xã. Bà không bao giờ thấy giấy tờ đất ở đó.' },
    },
    {
      calls: ['transfer'],
      nodes: ['surveyor', 'land', 'commune'],
      at: [760, 340],
      caption: { en: 'The surveyor brings only the land form: plot 7 now belongs to Mr Ba.', vi: 'Người đo đạc chỉ mang tờ khai đất: thửa số 7 giờ thuộc về ông Ba.' },
    },
  ],
  untagged: [],
  Art: function InterfaceSegregationArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <Hills y={240} amp={26} color={TINT.green} seed={11} step={100} />
          <GroundBand />
          <Caption x={460} y={424}>{vi ? 'Giấy tờ ở làng xã' : 'Paperwork in the commune'}</Caption>
        </Backdrop>

        <Part node="birth">
          <Signboard x={330} w={240} tone="interface" span={[HAMLET, COMMUNE - 10]} ticks={[HAMLET, COMMUNE - 10]}>
            <Caption x={350} y={53}>{vi ? 'Tờ khai sinh' : 'A birth slip'}</Caption>
          </Signboard>
        </Part>

        <Part node="land">
          <Signboard x={COMMUNE + 10} w={170} tone="interface" span={[COMMUNE + 10, COMMUNE + 10]} ticks={[COMMUNE + 10]}>
            <Caption x={COMMUNE + 38} y={53}>{vi ? 'Tờ khai đất' : 'A land form'}</Caption>
          </Signboard>
        </Part>

        {/* The midwife with a newborn and her one slip */}
        <Part node="midwife">
          <Person x={80} y={FEET} s={1.2} robe={PIGMENT.red} pants={PIGMENT.woodDark} hat="bun" pose="hold">
            <ellipse cx={0} cy={-58} rx={14} ry={8} fill={PIGMENT.white} stroke={INK} strokeWidth={1.6} />
            <circle cx={-8} cy={-60} r={5} fill={PIGMENT.skin} stroke={INK} strokeWidth={1.2} />
          </Person>
          <Slip x={116} y={FEET - 60} />
        </Part>

        {/* The hamlet post: a small hut with a desk */}
        <Part node="hamlet">
          <Hut cx={HAMLET} y={FEET} w={120} h={80} />
          <Slip x={HAMLET + 42} y={FEET - 54} w={18} h={22} />
        </Part>

        {/* The commune office */}
        <Part node="commune">
          <Hall cx={COMMUNE} y={FEET} w={200} h={100} roofH={60} doors={3} />
        </Part>

        {/* The surveyor with his measuring pole and land form */}
        <Part node="surveyor">
          <Person x={880} y={FEET} s={1.2} robe={PIGMENT.green} pants={PIGMENT.woodDark} hat="nonLa" pose="hold" long={false} flip>
            <line x1={-24} y1={-130} x2={-24} y2={0} stroke={INK} strokeWidth={5} strokeLinecap="round" />
            <line x1={-24} y1={-130} x2={-24} y2={0} stroke={PIGMENT.yellow} strokeWidth={2.6} strokeLinecap="round" />
            {[-110, -80, -50, -20].map(y => <line key={y} x1={-27} y1={y} x2={-21} y2={y} stroke={PIGMENT.red} strokeWidth={3} />)}
          </Person>
          <Slip x={846} y={FEET - 60} w={26} h={30} lines={3} />
        </Part>
      </>
    )
  },
}

export default interfaceSegregation
