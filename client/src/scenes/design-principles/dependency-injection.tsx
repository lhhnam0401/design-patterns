import { Person } from '../print/figures'
import { BlossomBranch, GroundBand, LanternString } from '../print/nature'
import { INK, PAPER_SHADE, PIGMENT, TINT } from '../print/pigments'
import { Pot, Table } from '../print/props'
import { Backdrop, Caption, Part, Signboard } from '../print/structure'
import { Bowl } from './parts/street'
import type { PlateDefinition, SceneArtProps, SceneCall } from '../types'

const FEET = 378
const COOKS = 560
const SINGERS = 720
const SILENT = 870

const dependencyInjection: PlateDefinition<SceneCall> = {
  slug: 'dependency-injection',
  title: { en: 'Dependency Injection: the matchmaker brings the partners', vi: 'Tiêm phụ thuộc: bà mối đưa người đến' },
  setting: 'dawn',
  pins: [
    { nodeId: 'client', caption: { en: 'the two families, who ask for a wedding', vi: 'hai gia đình, nhờ lo một đám cưới' }, at: [60, 300] },
    { nodeId: 'matchmaker', methods: ['arrange'], caption: { en: 'knows the whole village and decides who works with whom', vi: 'biết cả làng và quyết định ai làm việc với ai' }, at: [200, 190] },
    { nodeId: 'wedding', methods: ['hold'], caption: { en: 'says what it needs: someone to cook, something to listen to', vi: 'chỉ nói mình cần gì: người nấu cỗ, tiếng nhạc' }, at: [380, 250] },
    { nodeId: 'caterer', methods: ['serve'], caption: { en: 'whoever cooks the feast', vi: 'bất kỳ ai nấu cỗ' }, at: [500, 44], side: 'left' },
    { nodeId: 'music', methods: ['play'], caption: { en: 'whoever fills the courtyard with sound, or silence', vi: 'bất kỳ ai lo tiếng nhạc, hay sự im lặng' }, at: [900, 84], side: 'left' },
    { nodeId: 'village', caption: { en: 'the village cooks', vi: 'các bà nấu cỗ trong làng' }, at: [COOKS, 320], showName: false },
    { nodeId: 'quanho', caption: { en: 'quan họ singers trading love duets', vi: 'liền anh liền chị quan họ hát đối' }, at: [SINGERS, 320], showName: false },
    { nodeId: 'silent', caption: { en: 'the rehearsal stand-in: a covered drum', vi: 'người đứng thay khi tổng duyệt: chiếc trống phủ khăn' }, at: [SILENT, 320], showName: false },
  ],
  calls: [
    { id: 'arrange', nodeId: 'matchmaker', method: 'arrange', d: 'M96,268 C124,240 148,236 172,246' },
    { id: 'hold', nodeId: 'wedding', method: 'hold', d: 'M84,222 C130,110 290,110 346,214' },
    { id: 'serve', nodeId: 'caterer', method: 'serve', d: 'M440,300 C480,282 504,284 526,298' },
    { id: 'play-quanho', nodeId: 'music', method: 'play', d: 'M440,270 C520,180 640,180 694,252' },
    { id: 'play-silent', nodeId: 'music', method: 'play', d: 'M444,250 C540,124 800,124 852,262' },
  ],
  steps: [
    {
      calls: ['arrange'],
      nodes: ['client', 'matchmaker', 'wedding', 'village', 'quanho'],
      at: [120, 120],
      caption: { en: 'The families ask the matchmaker. She picks the village cooks and the quan họ singers and hands both to the wedding.', vi: 'Hai nhà nhờ bà mối. Bà chọn các bà nấu cỗ và nhóm quan họ, rồi trao cả hai cho đám cưới.' },
    },
    {
      calls: ['hold', 'serve', 'play-quanho'],
      nodes: ['client', 'wedding', 'caterer', 'music', 'village', 'quanho'],
      at: [470, 170],
      caption: { en: 'On the day, the wedding for 120 guests asks whoever cooks to serve and whoever plays to play. It never went looking for them.', vi: 'Đến ngày, đám cưới 120 khách nhờ người nấu dọn cỗ, người hát cất tiếng. Nó chưa từng phải tự đi tìm họ.' },
    },
    {
      calls: ['hold', 'serve', 'play-silent'],
      nodes: ['client', 'wedding', 'caterer', 'music', 'village', 'silent'],
      at: [640, 210],
      caption: { en: 'For a rehearsal of 10, the families hand it a silent stand-in instead. The wedding cannot tell the difference.', vi: 'Buổi tổng duyệt 10 người, hai nhà trao cho nó một người đứng thay im lặng. Đám cưới không nhận ra khác biệt.' },
    },
  ],
  untagged: [],
  Art: function DependencyInjectionArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <BlossomBranch x={0} y={110} s={0.8} />
          <LanternString x0={260} x1={460} y={130} sag={12} count={3} />
          <GroundBand />
          <Caption x={420} y={424}>{vi ? 'Đám cưới ở sân đình' : 'A wedding in the village courtyard'}</Caption>
        </Backdrop>

        <Part node="caterer">
          <Signboard x={560} w={150} tone="interface" span={[COOKS, COOKS]} ticks={[COOKS]}>
            <Caption x={575} y={53}>{vi ? 'Ai nấu cỗ' : 'Who cooks'}</Caption>
          </Signboard>
        </Part>

        <Part node="music">
          <Signboard x={795} w={230} tone="interface" span={[SINGERS, SILENT]} ticks={[SINGERS, SILENT]}>
            <Caption x={780} y={53}>{vi ? 'Ai lo tiếng nhạc' : 'Who plays'}</Caption>
          </Signboard>
        </Part>

        {/* The two families’ elders */}
        <Part node="client">
          <Person x={46} y={FEET} s={1.05} robe={PIGMENT.blue} pants={PIGMENT.blueDark} hat="khanXep" />
          <Person x={92} y={FEET} s={1.05} robe={PIGMENT.amber} pants={PIGMENT.woodDark} hat="bun" pose="reach" />
        </Part>

        {/* The matchmaker with her betel tray and fan */}
        <Part node="matchmaker">
          <Person x={210} y={FEET} s={1.2} robe={PIGMENT.woodDark} pants={PIGMENT.iron} hat="bun" pose="hold">
            <ellipse cx={0} cy={-58} rx={18} ry={5} fill={PIGMENT.red} stroke={INK} strokeWidth={1.6} />
            <circle cx={-6} cy={-63} r={3.4} fill={PIGMENT.leaf} stroke={INK} strokeWidth={1} />
            <circle cx={6} cy={-63} r={3.4} fill={PIGMENT.yellow} stroke={INK} strokeWidth={1} />
          </Person>
        </Part>

        {/* The wedding: the couple under a red canopy, the feast table set */}
        <Part node="wedding">
          {[300, 470].map(x => <rect key={x} x={x - 3} y={190} width={6} height={FEET - 190} fill={PIGMENT.wood} stroke={INK} strokeWidth={2} />)}
          <path d="M284,204 L300,182 L470,182 L486,204 Z" fill={PIGMENT.red} stroke={INK} strokeWidth={2.6} strokeLinejoin="round" />
          <path d="M300,204 Q330,214 360,204 Q385,214 410,204 Q440,214 470,204" fill="none" stroke={PIGMENT.yellow} strokeWidth={3} />
          <Table x={318} y={FEET} w={134} h={30} color={PIGMENT.redDark} />
          <Bowl x={352} y={FEET - 34} fill={PIGMENT.yellow} />
          <Bowl x={418} y={FEET - 34} fill={PIGMENT.leaf} />
          <Person x={350} y={FEET - 36} s={0.95} robe={PIGMENT.red} pants={PIGMENT.redDark} hat="khanXep" hatColor={PIGMENT.yellow} />
          <Person x={420} y={FEET - 36} s={0.95} robe={PIGMENT.blue} pants={PIGMENT.blueDark} hat="khanXep" />
        </Part>

        {/* The village cooks at the pot */}
        <Part node="village">
          <Pot x={COOKS - 6} y={FEET} w={60} broth={PIGMENT.amber} />
          <Person x={COOKS + 34} y={FEET} s={1.05} robe={PIGMENT.green} pants={PIGMENT.woodDark} hat="nonLa" pose="work" flip long={false} />
        </Part>

        {/* Quan họ singers in nón quai thao */}
        <Part node="quanho">
          <Person x={SINGERS - 24} y={FEET} s={1.05} robe={PIGMENT.amberDark} pants={PIGMENT.iron} hat="nonLa" hatColor={PIGMENT.straw} pose="hold" />
          <Person x={SINGERS + 24} y={FEET} s={1.05} robe={PIGMENT.blue} pants={PIGMENT.iron} hat="khanXep" pose="hold" />
        </Part>

        {/* The rehearsal stand-in: a drum under a cloth, a helper waiting */}
        <Part node="silent">
          <rect x={SILENT - 18} y={FEET - 30} width={6} height={30} fill={PIGMENT.wood} stroke={INK} strokeWidth={1.8} />
          <rect x={SILENT + 12} y={FEET - 30} width={6} height={30} fill={PIGMENT.wood} stroke={INK} strokeWidth={1.8} />
          <ellipse cx={SILENT} cy={FEET - 52} rx={28} ry={24} fill={PIGMENT.red} stroke={INK} strokeWidth={2.4} />
          <path d={`M${SILENT - 32},${FEET - 46} Q${SILENT},${FEET - 92} ${SILENT + 32},${FEET - 46} L${SILENT + 26},${FEET - 30} L${SILENT - 26},${FEET - 30} Z`} fill={PAPER_SHADE} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
          <path d={`M${SILENT - 18},${FEET - 60} l36,0`} stroke={TINT.ink} strokeWidth={2} />
          <Person x={SILENT + 52} y={FEET} s={0.95} robe={PIGMENT.straw} pants={PIGMENT.woodDark} pose="stand" flip />
        </Part>
      </>
    )
  },
}

export default dependencyInjection
