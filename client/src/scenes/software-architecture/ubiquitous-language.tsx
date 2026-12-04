import { Person } from '../print/figures'
import { Hills } from '../print/nature'
import { INK, PIGMENT, TINT } from '../print/pigments'
import { Jar, Scroll, Shelf } from '../print/props'
import { Backdrop, Caption, Part } from '../print/structure'
import type { SceneArtProps, TopicPlateDefinition } from '../types'

const FEET = 378

/** A potter's wheel with a pot taking shape. `x` is its centre, `y` the ground. */
function Wheel({ x, y }: { x: number; y: number }) {
  return (
    <g stroke={INK} strokeLinejoin="round">
      <rect x={x - 6} y={y - 36} width={12} height={36} fill={PIGMENT.woodDark} strokeWidth={2} />
      <ellipse cx={x} cy={y - 38} rx={34} ry={7} fill={PIGMENT.wood} strokeWidth={2.4} />
      <path d={`M${x - 14},${y - 42} Q${x - 22},${y - 62} ${x - 10},${y - 76} L${x + 10},${y - 76} Q${x + 22},${y - 62} ${x + 14},${y - 42} Z`} fill={PIGMENT.stone} strokeWidth={2.2} />
    </g>
  )
}

/** A dragon kiln (lò rồng) climbing a slope, with smoke from its chimney. `x` is its lower end, `y` the ground. */
function DragonKiln({ x, y, w = 150 }: { x: number; y: number; w?: number }) {
  return (
    <g stroke={INK} strokeLinejoin="round">
      <path d={`M${x},${y} L${x},${y - 34} Q${x + w * 0.5},${y - 86} ${x + w},${y - 96} L${x + w},${y} Z`} fill={PIGMENT.tile} strokeWidth={2.6} />
      {[0.2, 0.45, 0.7].map(t => (
        <path key={t} d={`M${x + w * t - 8},${y} L${x + w * t - 8},${y - 14} Q${x + w * t},${y - 24} ${x + w * t + 8},${y - 14} L${x + w * t + 8},${y} Z`} fill={PIGMENT.red} strokeWidth={1.8} />
      ))}
      <rect x={x + w - 26} y={y - 140} width={20} height={46} fill={PIGMENT.tileDark} strokeWidth={2.2} />
      <path d={`M${x + w - 16},${y - 146} q-12,-12 0,-24 q12,-12 0,-24`} fill="none" stroke={TINT.ink} strokeWidth={5} strokeLinecap="round" />
    </g>
  )
}

const ubiquitousLanguage: TopicPlateDefinition = {
  slug: 'ubiquitous-language',
  title: { en: 'Ubiquitous language: the potters’ words in Bát Tràng', vi: 'Ngôn ngữ chung: tiếng nhà nghề ở Bát Tràng' },
  setting: 'dawn',
  pins: [
    { nodeId: 'experts', caption: { en: 'the master potter, who knows the trade words', vi: 'nghệ nhân gốm, người nắm tiếng nhà nghề' }, at: [60, 300] },
    { nodeId: 'devs', caption: { en: 'young people with notebooks, asking what each word means', vi: 'những người trẻ cầm sổ, hỏi từng chữ nghĩa là gì' }, at: [220, 200] },
    { nodeId: 'glossary', caption: { en: 'the board of agreed words: crackle glaze, dragon kiln, leather-hard', vi: 'tấm bảng các từ đã thống nhất: men rạn, lò rồng, da trâu' }, at: [390, 120] },
    { nodeId: 'model', caption: { en: 'the pieces themselves, named with exactly those words', vi: 'chính các món gốm, gọi bằng đúng những từ ấy' }, at: [560, 280] },
    { nodeId: 'tests', caption: { en: 'checks written as plain sentences the master can read', vi: 'các phép thử viết thành câu mà nghệ nhân đọc được' }, at: [720, 180], showName: false },
    { nodeId: 'events', caption: { en: 'the kiln fires, and everyone hears about it in the same words', vi: 'lò đã đốt, và ai cũng nghe tin bằng cùng những từ ấy' }, at: [870, 140], showName: false },
  ],
  calls: [
    { id: 'words', from: 'experts', to: 'glossary', label: 'words', d: 'M90,286 C160,200 280,140 360,128' },
    { id: 'questions', from: 'devs', to: 'glossary', label: 'questions', d: 'M246,176 C290,150 330,140 364,140' },
    { id: 'names', from: 'glossary', to: 'model', label: 'names', d: 'M410,146 C470,190 520,240 548,262' },
    { id: 'check', from: 'model', to: 'tests', d: 'M590,256 C630,220 670,200 700,190' },
    { id: 'fired', from: 'model', to: 'events', d: 'M600,272 C700,256 800,206 850,160' },
  ],
  steps: [
    {
      calls: ['words', 'questions'],
      nodes: ['experts', 'devs', 'glossary'],
      at: [140, 110],
      caption: { en: 'The master gives the trade words; the newcomers ask until each word is pinned down on the board.', vi: 'Nghệ nhân đưa ra tiếng nhà nghề; người mới hỏi cho đến khi từng chữ được ghi rõ lên bảng.' },
    },
    {
      calls: ['names'],
      nodes: ['glossary', 'model'],
      at: [480, 340],
      caption: { en: 'Every piece is called by a word from the board. Nobody invents “item” or “status”.', vi: 'Mỗi món gốm được gọi bằng một từ trên bảng. Không ai tự đặt ra “item” hay “status”.' },
    },
    {
      calls: ['check', 'fired'],
      nodes: ['model', 'tests', 'events'],
      at: [800, 360],
      caption: { en: 'Checks read like sentences, and the kiln’s news uses the same words, so the master can say what is wrong.', vi: 'Phép thử đọc như câu nói, tin từ lò cũng dùng cùng những từ ấy, nên nghệ nhân chỉ ra được chỗ sai.' },
    },
  ],
  untagged: [],
  Art: function UbiquitousLanguageArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <Hills y={230} amp={18} seed={19} step={100} color={TINT.green} />
          <rect x={0} y={378} width={960} height={62} fill={TINT.ground} />
          <line x1={0} y1={379} x2={960} y2={379} stroke={TINT.groundEdge} strokeWidth={3} />
          <Caption x={300} y={424}>{vi ? 'Xưởng gốm Bát Tràng' : 'A pottery workshop in Bát Tràng'}</Caption>
          <Caption x={820} y={424}>{vi ? 'Lò rồng' : 'The dragon kiln'}</Caption>
        </Backdrop>

        {/* The master potter at the wheel */}
        <Part node="experts">
          <Wheel x={100} y={FEET} />
          <Person x={46} y={FEET} s={1.05} robe={PIGMENT.amber} pants={PIGMENT.woodDark} hat="khanXep" pose="work" />
        </Part>

        {/* Two young people with notebooks */}
        <Part node="devs">
          <Person x={200} y={FEET} s={1} robe={PIGMENT.blue} pants={PIGMENT.blueDark} pose="hold" long={false}>
            <rect x={-10} y={-68} width={20} height={14} fill={PIGMENT.white} stroke={INK} strokeWidth={1.6} />
          </Person>
          <Person x={250} y={FEET} s={0.95} robe={PIGMENT.green} pants={PIGMENT.greenDark} pose="point" long={false} />
        </Part>

        {/* The board of agreed words, written in the potters' own Vietnamese */}
        <Part node="glossary">
          {[350, 434].map(x => <line key={x} x1={x} y1={FEET} x2={x} y2={FEET - 150} stroke={PIGMENT.woodDark} strokeWidth={6} />)}
          <rect x={322} y={FEET - 230} width={140} height={100} rx={4} fill={PIGMENT.white} stroke={INK} strokeWidth={3} />
          <rect x={324} y={FEET - 228} width={136} height={8} fill={PIGMENT.red} />
          <Caption x={392} y={FEET - 196} anchor="middle">men rạn</Caption>
          <Caption x={392} y={FEET - 172} anchor="middle">lò rồng</Caption>
          <Caption x={392} y={FEET - 148} anchor="middle">da trâu</Caption>
        </Part>

        {/* Finished pieces on the shelf, crackle glaze and all */}
        <Part node="model">
          <Shelf x={500} y={FEET} w={130} h={120} rows={2} />
          {[0, 1].map(row => [0, 1, 2].map(i => (
            <Jar key={`${row}${i}`} x={524 + i * 41} y={FEET - 8 - row * 44} s={0.7} color={[PIGMENT.blue, PIGMENT.straw, PIGMENT.green][(i + row) % 3]} glaze={PIGMENT.white} />
          )))}
        </Part>

        {/* An apprentice reading a check aloud */}
        <Part node="tests">
          <Person x={710} y={FEET} s={1} robe={PIGMENT.red} pants={PIGMENT.woodDark} hat="topknot" pose="hold" />
          <Scroll x={690} y={FEET - 84} w={40} h={28} lines={3} seal={false} />
        </Part>

        {/* The dragon kiln, smoke rising */}
        <Part node="events">
          <DragonKiln x={790} y={FEET} w={150} />
        </Part>
      </>
    )
  },
}

export default ubiquitousLanguage
