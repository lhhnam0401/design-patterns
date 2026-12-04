import { Person } from '../print/figures'
import { Grass, Hills } from '../print/nature'
import { INK, PIGMENT, TINT } from '../print/pigments'
import { Table } from '../print/props'
import { Ledger, Tally } from '../print/records'
import { Backdrop, Caption, Part, Signboard } from '../print/structure'
import type { PlateDefinition, SceneArtProps, SceneCall } from '../types'

const FEET = 378
/** Where each rule-keeper stands: leaf rule, and, or, not. */
const KEEPERS = { leaf: 400, and: 530, or: 660, not: 790 } as const

/** A fighting buffalo seen from the side, facing right. `x` is its centre, `y` the ground. */
function Buffalo({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} stroke={INK} strokeLinejoin="round">
      {[-34, -18, 18, 32].map(lx => <rect key={lx} x={lx - 5} y={-34} width={10} height={34} fill={PIGMENT.iron} strokeWidth={2} />)}
      <path d="M-48,-30 Q-52,-74 -10,-76 L30,-74 Q54,-70 52,-34 Q50,-24 30,-26 L-30,-26 Q-46,-24 -48,-30 Z" fill={PIGMENT.iron} strokeWidth={2.8} />
      <path d="M44,-66 Q70,-70 74,-48 Q74,-34 60,-36 L46,-44 Z" fill={PIGMENT.iron} strokeWidth={2.6} />
      <path d="M56,-66 Q48,-92 70,-96 M64,-62 Q84,-80 92,-62" fill="none" stroke={PIGMENT.white} strokeWidth={4} strokeLinecap="round" />
      <path d="M-48,-50 Q-62,-40 -58,-24" fill="none" strokeWidth={2.4} />
      <circle cx={62} cy={-56} r={2.4} fill={PIGMENT.white} stroke="none" />
    </g>
  )
}

const specification: PlateDefinition<SceneCall> = {
  slug: 'specification',
  title: { en: 'Specification: choosing fighting buffaloes at Đồ Sơn', vi: 'Specification: chọn trâu chọi ở Đồ Sơn' },
  setting: 'dawn',
  pins: [
    { nodeId: 'client', caption: { en: 'a breeder choosing animals for the festival', vi: 'người nuôi trâu chọn con đi hội' }, at: [56, 300] },
    { nodeId: 'buffalo', caption: { en: 'a buffalo to be judged', vi: 'một con trâu cần xem xét' }, at: [200, 200] },
    { nodeId: 'spec', methods: ['isSatisfiedBy', 'toSql', 'andAlso', 'negated'], caption: { en: 'the breeders’ rules: each says yes or no about one buffalo, and they combine', vi: 'lệ chọn trâu: mỗi điều nói có hay không về một con trâu, và các điều ghép được với nhau' }, at: [430, 44] },
    { nodeId: 'leaf', caption: { en: 'one simple rule: a chest at least this broad', vi: 'một điều đơn giản: ngực ít nhất rộng chừng này' }, at: [KEEPERS.leaf, 250], showName: false },
    { nodeId: 'and', caption: { en: 'two rules tied together: both must hold', vi: 'hai điều buộc vào nhau: phải đúng cả hai' }, at: [KEEPERS.and, 250], showName: false },
    { nodeId: 'or', caption: { en: 'two rules side by side: either will do', vi: 'hai điều đặt cạnh nhau: đúng một điều là được' }, at: [KEEPERS.or, 250], showName: false },
    { nodeId: 'not', caption: { en: 'a rule turned around: never a pale coat', vi: 'một điều lật ngược: không lấy trâu da bạc' }, at: [KEEPERS.not, 250], showName: false },
  ],
  calls: [
    { id: 'and', nodeId: 'spec', method: 'andAlso', d: 'M90,290 C250,332 420,322 512,282' },
    { id: 'not', nodeId: 'spec', method: 'negated', d: 'M92,302 C300,352 650,352 772,282' },
    { id: 'check', nodeId: 'spec', method: 'isSatisfiedBy', d: 'M88,282 C110,240 140,222 176,214' },
    { id: 'sql', nodeId: 'spec', method: 'toSql', d: 'M92,276 C300,130 760,120 880,290' },
  ],
  steps: [
    {
      calls: ['and', 'not'],
      nodes: ['client', 'spec', 'leaf', 'and', 'not'],
      at: [250, 120],
      caption: { en: 'The breeder builds one rule from small ones: broad chest, and good horns, and not a pale coat.', vi: 'Người nuôi ghép một điều lớn từ những điều nhỏ: ngực rộng, và sừng đẹp, và không da bạc.' },
    },
    {
      calls: ['check'],
      nodes: ['client', 'spec', 'buffalo'],
      at: [120, 150],
      caption: { en: 'Walking through the herd, he checks one animal at a time against that rule.', vi: 'Đi một vòng quanh đàn, ông xét từng con theo điều ấy.' },
    },
    {
      calls: ['sql'],
      nodes: ['client', 'spec'],
      at: [880, 140],
      caption: { en: 'The same rule is read out to the record keeper, who finds every buffalo in the books that matches.', vi: 'Cùng điều ấy được đọc cho người giữ sổ, để tìm trong sổ mọi con trâu khớp.' },
    },
  ],
  untagged: [],
  Art: function SpecificationArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <Hills y={220} amp={22} seed={52} step={100} color={TINT.green} />
          <rect x={0} y={378} width={960} height={62} fill={TINT.ground} />
          <line x1={0} y1={379} x2={960} y2={379} stroke={TINT.groundEdge} strokeWidth={3} />
          <Grass x0={0} x1={300} y={FEET + 2} count={8} />
          <Caption x={160} y={424}>{vi ? 'Đàn trâu' : 'The herd'}</Caption>
          <Caption x={600} y={424}>{vi ? 'Các cụ giữ lệ chọn trâu' : 'The elders who keep the rules'}</Caption>
        </Backdrop>

        {/* The breeder */}
        <Part node="client">
          <Person x={56} y={FEET} s={1.1} robe={PIGMENT.blue} pants={PIGMENT.blueDark} hat="nonLa" pose="point" />
        </Part>

        {/* A buffalo of the herd */}
        <Part node="buffalo">
          <Buffalo x={200} y={FEET} s={1.1} />
        </Part>

        {/* The breeders' rules, hung over the four elders who keep them; the record keeper's book */}
        <Part node="spec">
          <Signboard x={595} w={300} tone="abstract" span={[KEEPERS.leaf, KEEPERS.not]} ticks={Object.values(KEEPERS)}>
            <Caption x={595} y={53}>{vi ? 'Lệ chọn trâu' : 'The breeders’ rules'}</Caption>
          </Signboard>
          <Table x={860} y={FEET} w={90} h={34} color={PIGMENT.woodDark} />
          <Ledger x={904} y={FEET - 38} w={60} h={32} rows={3} />
        </Part>

        {/* A simple rule: the measuring cord for the chest */}
        <Part node="leaf">
          <Person x={KEEPERS.leaf} y={FEET} s={1} robe={PIGMENT.red} pants={PIGMENT.woodDark} hat="khanXep" pose="hold">
            <ellipse cx={0} cy={-56} rx={16} ry={10} fill="none" stroke={PIGMENT.strawDark} strokeWidth={3} />
          </Person>
        </Part>

        {/* Two tallies tied together: and */}
        <Part node="and">
          <Person x={KEEPERS.and} y={FEET} s={1} robe={PIGMENT.green} pants={PIGMENT.greenDark} hat="khanXep" pose="hold">
            <Tally x={-6} y={-40} w={12} h={34} color={PIGMENT.yellow} />
            <Tally x={6} y={-40} w={12} h={34} color={PIGMENT.yellow} />
            <line x1={-14} y1={-56} x2={14} y2={-56} stroke={PIGMENT.red} strokeWidth={3} />
          </Person>
        </Part>

        {/* Two tallies held apart: or */}
        <Part node="or">
          <Person x={KEEPERS.or} y={FEET} s={1} robe={PIGMENT.amber} pants={PIGMENT.woodDark} hat="khanXep" pose="hold">
            <Tally x={-14} y={-40} w={12} h={34} color={PIGMENT.yellow} />
            <Tally x={14} y={-40} w={12} h={34} color={PIGMENT.yellow} />
          </Person>
        </Part>

        {/* A pale swatch, struck through: not */}
        <Part node="not">
          <Person x={KEEPERS.not} y={FEET} s={1} robe={PIGMENT.blue} pants={PIGMENT.blueDark} hat="khanXep" pose="hold">
            <rect x={-14} y={-68} width={28} height={22} fill={PIGMENT.pink} stroke={INK} strokeWidth={1.8} />
            <line x1={-18} y1={-44} x2={18} y2={-70} stroke={PIGMENT.red} strokeWidth={3.4} strokeLinecap="round" />
          </Person>
        </Part>
      </>
    )
  },
}

export default specification
