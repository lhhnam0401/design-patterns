import { Person } from '../print/figures'
import { Stall } from '../print/market'
import { GroundBand, Hills } from '../print/nature'
import { INK, PIGMENT, TINT } from '../print/pigments'
import { Table } from '../print/props'
import { Backdrop, Caption, Part, Signboard } from '../print/structure'
import type { PlateDefinition, SceneArtProps, SceneCall } from '../types'

const FEET = 378
const SKILLS = { joinery: 600, lacquer: 730, inlay: 860 } as const

/** A lacquered tea tray seen from the side. `x` is its centre, `y` its foot. */
function Tray({ x, y, w = 70, lacquer = false, inlay = false }: { x: number; y: number; w?: number; lacquer?: boolean; inlay?: boolean }) {
  return (
    <g>
      <path d={`M${x - w / 2},${y - 12} L${x + w / 2},${y - 12} L${x + w / 2 - 6},${y} L${x - w / 2 + 6},${y} Z`} fill={lacquer ? PIGMENT.redDark : PIGMENT.straw} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      {inlay && [-18, 0, 18].map(dx => <circle key={dx} cx={x + dx} cy={y - 6} r={3} fill={PIGMENT.white} stroke={INK} strokeWidth={1} />)}
    </g>
  )
}

/** A box of three tool slots: the craftsman's kit. `x` is its centre, `y` its foot. */
function ToolKit({ x, y, tools }: { x: number; y: number; tools: string[] }) {
  return (
    <g>
      {tools.map((color, i) => (
        <rect key={i} x={x - 26 + i * 18} y={y - 34} width={8} height={26} rx={2} fill={color} stroke={INK} strokeWidth={1.6} />
      ))}
      <rect x={x - 32} y={y - 16} width={64} height={16} fill={PIGMENT.wood} stroke={INK} strokeWidth={2.2} />
    </g>
  )
}

const compositionOverInheritance: PlateDefinition<SceneCall> = {
  slug: 'composition-over-inheritance',
  title: { en: 'Composition over Inheritance: a craftsman assembles his kit', vi: 'Kết hợp thay vì kế thừa: người thợ tự ghép bộ đồ nghề' },
  setting: 'dawn',
  pins: [
    { nodeId: 'client', caption: { en: 'the customer who orders a tray and a jewel box', vi: 'khách đặt một cái khay và một hộp nữ trang' }, at: [64, 220] },
    { nodeId: 'craftsman', methods: ['learn', 'make'], caption: { en: 'old Hai and his apprentice: each carries a kit of skills', vi: 'ông Hai và cậu học việc: mỗi người mang một bộ nghề' }, at: [380, 180] },
    { nodeId: 'skill', methods: ['apply'], caption: { en: 'any craft that can be applied to a piece of work', vi: 'bất kỳ nghề nào áp được lên món hàng' }, at: [560, 44], side: 'left' },
    { nodeId: 'joinery', caption: { en: 'joinery, learned from a master carpenter', vi: 'nghề mộc, học từ một ông thầy' }, at: [SKILLS.joinery, 330], showName: false },
    { nodeId: 'lacquer', caption: { en: 'lacquer, learned at a workshop in Hạ Thái', vi: 'sơn mài, học ở một xưởng Hạ Thái' }, at: [SKILLS.lacquer, 330], showName: false },
    { nodeId: 'inlay', caption: { en: 'mother-of-pearl inlay, learned in Chuôn Ngọ', vi: 'khảm trai, học ở Chuôn Ngọ' }, at: [SKILLS.inlay, 330], showName: false },
  ],
  calls: [
    { id: 'make', nodeId: 'craftsman', method: 'make', d: 'M112,262 C220,196 380,196 436,256' },
    { id: 'apply-joinery', nodeId: 'skill', method: 'apply', d: 'M470,262 C510,248 540,250 566,262' },
    { id: 'apply-lacquer', nodeId: 'skill', method: 'apply', d: 'M474,240 C540,170 640,172 700,236' },
    { id: 'apply-inlay', nodeId: 'skill', method: 'apply', d: 'M478,222 C560,110 780,110 836,232' },
    { id: 'learn', nodeId: 'craftsman', method: 'learn', d: 'M110,330 C150,394 210,396 240,350' },
    { id: 'make-apprentice', nodeId: 'craftsman', method: 'make', d: 'M108,300 C150,284 186,286 214,300' },
  ],
  steps: [
    {
      calls: ['make'],
      nodes: ['client', 'craftsman'],
      at: [170, 300],
      caption: { en: 'A customer orders a tea tray from old Hai, who has joinery, lacquer and inlay in his kit.', vi: 'Khách đặt ông Hai một cái khay trà; trong bộ nghề của ông có mộc, sơn mài và khảm trai.' },
    },
    {
      calls: ['apply-joinery', 'apply-lacquer', 'apply-inlay'],
      nodes: ['craftsman', 'skill', 'joinery', 'lacquer', 'inlay'],
      at: [480, 120],
      caption: { en: 'He applies each skill in turn: joined, then lacquered, then inlaid with mother-of-pearl.', vi: 'Ông áp từng nghề lần lượt: ghép mộc, rồi sơn mài, rồi khảm trai.' },
    },
    {
      calls: ['make-apprentice', 'apply-joinery', 'apply-inlay'],
      nodes: ['client', 'craftsman', 'skill', 'joinery', 'inlay'],
      at: [250, 160],
      caption: { en: 'Young Nam knows only joinery and inlay, so his jewel box comes out inlaid but bare of lacquer.', vi: 'Cậu Nam mới biết mộc và khảm trai, nên hộp nữ trang của cậu có khảm mà chưa sơn.' },
    },
    {
      calls: ['learn'],
      nodes: ['client', 'craftsman', 'lacquer'],
      at: [300, 398],
      caption: { en: 'A year later he learns lacquer. No new class of carpenter: one more skill goes into his kit.', vi: 'Một năm sau cậu học sơn mài. Không cần loại thợ mới: bộ nghề chỉ thêm một món.' },
    },
    {
      calls: ['make-apprentice', 'apply-joinery', 'apply-inlay', 'apply-lacquer'],
      nodes: ['craftsman', 'skill', 'joinery', 'inlay', 'lacquer'],
      at: [500, 230],
      caption: { en: 'The same jewel box now comes out joined, inlaid and lacquered.', vi: 'Cùng hộp nữ trang ấy giờ được ghép mộc, khảm trai và sơn mài.' },
    },
  ],
  untagged: [],
  Art: function CompositionOverInheritanceArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <Hills y={250} amp={30} color={TINT.green} seed={7} step={100} />
          <GroundBand />
          <Caption x={300} y={424}>{vi ? 'Xưởng thợ ở làng nghề' : 'A workshop in the craft village'}</Caption>
        </Backdrop>

        {/* The skill board hangs over exactly the three crafts */}
        <Part node="skill">
          <Signboard x={730} w={330} tone="interface" span={[SKILLS.joinery, SKILLS.inlay]} ticks={Object.values(SKILLS)}>
            <Caption x={745} y={53}>{vi ? 'Nghề học được' : 'A craft you can learn'}</Caption>
          </Signboard>
        </Part>

        {/* The customer, pointing at the order */}
        <Part node="client">
          <Person x={70} y={FEET} s={1.2} robe={PIGMENT.blue} pants={PIGMENT.blueDark} hat="khanXep" pose="point" />
        </Part>

        {/* Old Hai at his bench, and young Nam with a smaller kit */}
        <Part node="craftsman">
          <Person x={230} y={FEET} s={1.0} robe={PIGMENT.green} pants={PIGMENT.woodDark} hat="topknot" pose="hold" long={false}>
            <rect x={-14} y={-66} width={28} height={16} fill={PIGMENT.wood} stroke={INK} strokeWidth={1.8} />
          </Person>
          <ToolKit x={262} y={FEET} tools={[PIGMENT.wood, PIGMENT.white, TINT.ink]} />
          <Table x={340} y={FEET} w={140} h={36} />
          <Tray x={410} y={FEET - 40} lacquer inlay />
          <ToolKit x={370} y={FEET - 40} tools={[PIGMENT.wood, PIGMENT.redDark, PIGMENT.white]} />
          <Person x={460} y={FEET} s={1.2} robe={PIGMENT.amber} pants={PIGMENT.woodDark} hat="khanXep" pose="work" flip />
        </Part>

        {/* Joinery: planks, a saw and a chisel */}
        <Part node="joinery">
          <Stall x={SKILLS.joinery} y={FEET} w={104} h={120} awning={PIGMENT.wood}>
            <rect x={SKILLS.joinery - 40} y={FEET - 46} width={54} height={12} fill={PIGMENT.straw} stroke={INK} strokeWidth={1.8} />
            <path d={`M${SKILLS.joinery + 6},${FEET - 34} l30,-30 l6,6 l-30,30 Z`} fill={PIGMENT.steel} stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
            <path d={`M${SKILLS.joinery + 30},${FEET - 64} l8,-8`} stroke={PIGMENT.wood} strokeWidth={5} strokeLinecap="round" />
          </Stall>
        </Part>

        {/* Lacquer: a bowl of red lacquer and a black panel drying */}
        <Part node="lacquer">
          <Stall x={SKILLS.lacquer} y={FEET} w={104} h={120} awning={PIGMENT.redDark}>
            <rect x={SKILLS.lacquer - 38} y={FEET - 74} width={40} height={40} fill={PIGMENT.iron} stroke={INK} strokeWidth={2} />
            <path d={`M${SKILLS.lacquer - 30},${FEET - 46} q10,-16 24,-20`} stroke={PIGMENT.red} strokeWidth={3} fill="none" />
            <path d={`M${SKILLS.lacquer + 10},${FEET - 46} L${SKILLS.lacquer + 40},${FEET - 46} Q${SKILLS.lacquer + 38},${FEET - 34} ${SKILLS.lacquer + 25},${FEET - 34} Q${SKILLS.lacquer + 12},${FEET - 34} ${SKILLS.lacquer + 10},${FEET - 46} Z`} fill={PIGMENT.red} stroke={INK} strokeWidth={1.8} />
          </Stall>
        </Part>

        {/* Inlay: mother-of-pearl shells and a little inlaid box */}
        <Part node="inlay">
          <Stall x={SKILLS.inlay} y={FEET} w={104} h={120} awning={PIGMENT.blue}>
            {[-34, -20, -6].map(dx => (
              <path key={dx} d={`M${SKILLS.inlay + dx - 6},${FEET - 34} Q${SKILLS.inlay + dx},${FEET - 50} ${SKILLS.inlay + dx + 6},${FEET - 34} Z`} fill={PIGMENT.white} stroke={INK} strokeWidth={1.4} />
            ))}
            <rect x={SKILLS.inlay + 8} y={FEET - 56} width={32} height={22} fill={PIGMENT.woodDark} stroke={INK} strokeWidth={1.8} />
            {[16, 24, 32].map(dx => <circle key={dx} cx={SKILLS.inlay + dx} cy={FEET - 45} r={2.6} fill={PIGMENT.white} />)}
          </Stall>
        </Part>
      </>
    )
  },
}

export default compositionOverInheritance
