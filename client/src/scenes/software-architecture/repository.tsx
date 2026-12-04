import { Person } from '../print/figures'
import { INK, PIGMENT, TINT } from '../print/pigments'
import { HangingScroll, Shelf, Table } from '../print/props'
import { Abacus, Ledger } from '../print/records'
import { Backdrop, Caption, Part, Signboard } from '../print/structure'
import type { PlateDefinition, SceneArtProps, SceneCall } from '../types'

const FEET = 378
const KEEPERS = { memory: 670, ledger: 850 } as const

/** A slate board on an easel, written in chalk: quick to read, wiped at the end of the day. */
function Slate({ x, y, w = 70, h = 52 }: { x: number; y: number; w?: number; h?: number }) {
  return (
    <g stroke={INK} strokeLinejoin="round">
      <path d={`M${x - w / 2 + 6},${y} L${x - 4},${y - h - 30} M${x + w / 2 - 6},${y} L${x + 4},${y - h - 30}`} stroke={PIGMENT.woodDark} strokeWidth={4} fill="none" />
      <rect x={x - w / 2} y={y - h - 36} width={w} height={h} fill={PIGMENT.iron} strokeWidth={3} />
      {[0, 1, 2].map(i => (
        <line key={i} x1={x - w / 2 + 10} y1={y - h - 22 + i * 13} x2={x + w / 2 - 14 - i * 6} y2={y - h - 22 + i * 13} stroke={PIGMENT.white} strokeWidth={2} strokeLinecap="round" />
      ))}
    </g>
  )
}

const repository: PlateDefinition<SceneCall> = {
  slug: 'repository',
  title: { en: 'Repository: the register keeper at the communal house', vi: 'Repository: người giữ sổ bộ ở đình làng' },
  setting: 'interior',
  pins: [
    { nodeId: 'client', caption: { en: 'a father come to record his newborn', vi: 'người cha đến khai sinh cho con' }, at: [80, 330] },
    { nodeId: 'office', methods: ['registerBirth'], caption: { en: 'the clerk who knows the rules, not the books', vi: 'thư ký biết lệ làng, không biết sổ xếp ra sao' }, at: [290, 250] },
    { nodeId: 'household', methods: ['addMember'], caption: { en: 'one family’s page, changed only through its own rules', vi: 'trang của một hộ, chỉ đổi theo lệ của chính hộ ấy' }, at: [430, 340] },
    { nodeId: 'repo', methods: ['get', 'save', 'findByHamlet'], caption: { en: 'the keeper: the only one who knows how the books are arranged', vi: 'người giữ sổ: người duy nhất biết sổ xếp thế nào' }, at: [760, 140], side: 'left' },
    { nodeId: 'memory', caption: { en: 'a slate kept in memory, handy for practice', vi: 'tấm bảng đá ghi tạm, tiện để tập' }, at: [670, 290], showName: false },
    { nodeId: 'ledger', caption: { en: 'the bound books, one line per family', vi: 'những cuốn sổ bộ, mỗi hộ một dòng' }, at: [850, 290], showName: false },
  ],
  calls: [
    { id: 'register', nodeId: 'office', method: 'registerBirth', d: 'M112,280 C160,240 210,234 254,244' },
    { id: 'get', nodeId: 'repo', method: 'get', d: 'M318,222 C390,140 500,96 576,82' },
    { id: 'add', nodeId: 'household', method: 'addMember', d: 'M330,282 C364,298 384,312 402,328' },
    { id: 'save', nodeId: 'repo', method: 'save', d: 'M300,216 C340,110 470,60 570,56' },
    { id: 'find', nodeId: 'repo', method: 'findByHamlet', d: 'M92,282 C150,90 440,20 566,36' },
  ],
  steps: [
    {
      calls: ['register'],
      nodes: ['client', 'office'],
      at: [180, 180],
      caption: { en: 'A father asks the clerk to record a newborn in his family.', vi: 'Người cha nhờ thư ký ghi tên đứa con mới sinh vào hộ nhà mình.' },
    },
    {
      calls: ['get'],
      nodes: ['office', 'repo', 'memory', 'ledger'],
      at: [450, 200],
      caption: { en: 'The clerk asks the keeper for that family by its number. Slate or bound book, the request is the same.', vi: 'Thư ký hỏi người giữ sổ về hộ ấy theo mã số. Bảng đá hay sổ đóng quyển, lời hỏi vẫn y như nhau.' },
    },
    {
      calls: ['add'],
      nodes: ['office', 'household'],
      at: [330, 404],
      caption: { en: 'The family’s page adds the child itself, by its own rules; the clerk never writes in the book.', vi: 'Trang của hộ tự thêm tên đứa trẻ theo lệ của mình; thư ký không bao giờ viết vào sổ.' },
    },
    {
      calls: ['save'],
      nodes: ['office', 'repo', 'household'],
      at: [520, 200],
      caption: { en: 'The page goes back to the keeper, who files it on the right shelf.', vi: 'Trang sổ được trả lại người giữ sổ, người cất nó vào đúng ngăn.' },
    },
    {
      calls: ['find'],
      nodes: ['client', 'repo'],
      at: [880, 150],
      caption: { en: 'Asked for every family in the west hamlet, the keeper alone knows where to look.', vi: 'Được hỏi mọi hộ ở xóm Tây, chỉ người giữ sổ biết phải tìm ở đâu.' },
    },
  ],
  untagged: [],
  Art: function RepositoryArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          {/* Inside the communal house: back wall, lacquered columns, a scroll on the wall */}
          <rect x={0} y={96} width={960} height={284} fill={TINT.amber} opacity={0.6} />
          {[150, 560].map(x => (
            <rect key={x} x={x - 9} y={96} width={18} height={284} fill={PIGMENT.red} stroke={INK} strokeWidth={2.4} />
          ))}
          <HangingScroll x={330} y={110} w={64} h={70} lines={3} />
          <rect x={0} y={378} width={960} height={62} fill={TINT.ground} />
          <line x1={0} y1={379} x2={960} y2={379} stroke={INK} strokeWidth={2.4} />
          <Caption x={160} y={424}>{vi ? 'Gian giữa của đình' : 'The main hall'}</Caption>
          <Caption x={760} y={424}>{vi ? 'Phòng giữ sổ' : 'The record room'}</Caption>
        </Backdrop>

        {/* The father, holding his newborn */}
        <Part node="client">
          <Person x={80} y={FEET} s={1.2} robe={PIGMENT.blue} pants={PIGMENT.blueDark} hat="khanXep" pose="hold">
            <ellipse cx={0} cy={-58} rx={14} ry={9} fill={PIGMENT.pink} stroke={INK} strokeWidth={1.8} />
            <circle cx={-10} cy={-62} r={6} fill={PIGMENT.skin} stroke={INK} strokeWidth={1.6} />
          </Person>
        </Part>

        {/* The clerk at his table */}
        <Part node="office">
          <Table x={220} y={FEET} w={130} h={36} />
          <Person x={300} y={FEET} s={1.2} robe={PIGMENT.green} pants={PIGMENT.greenDark} hat="official" pose="point" flip />
        </Part>

        {/* The family's page, open on the table */}
        <Part node="household">
          <Table x={386} y={FEET} w={90} h={30} color={PIGMENT.woodDark} />
          <Ledger x={430} y={FEET - 36} w={60} h={34} rows={3} />
          <rect x={398} y={FEET - 40} width={64} height={6} fill={PIGMENT.red} stroke={INK} strokeWidth={1.6} />
        </Part>

        {/* The keeper's board hangs over the two ways the books can be kept */}
        <Part node="repo">
          <Signboard x={760} w={300} tone="interface" span={[KEEPERS.memory, KEEPERS.ledger]} ticks={Object.values(KEEPERS)}>
            <Caption x={760} y={53}>{vi ? 'Ai giữ sổ cũng hỏi như nhau' : 'Ask any keeper the same way'}</Caption>
          </Signboard>
        </Part>

        {/* Kept in memory: a slate, with a young keeper beside it */}
        <Part node="memory">
          <Slate x={KEEPERS.memory - 26} y={FEET} />
          <Person x={KEEPERS.memory + 34} y={FEET} s={1.05} robe={PIGMENT.amber} pants={PIGMENT.woodDark} hat="topknot" pose="point" flip />
        </Part>

        {/* Kept in bound books: shelves of registers, with an abacus to count lines */}
        <Part node="ledger">
          <Shelf x={KEEPERS.ledger - 56} y={FEET} w={112} h={150} rows={3} />
          {[0, 1, 2].map(row => (
            <g key={row}>
              {[0, 1, 2, 3].map(i => (
                <rect key={i} x={KEEPERS.ledger - 46 + i * 24} y={FEET - 140 + row * 48} width={18} height={34} fill={i % 2 ? PIGMENT.red : PIGMENT.blue} stroke={INK} strokeWidth={1.6} />
              ))}
            </g>
          ))}
          <Abacus x={KEEPERS.ledger - 40} y={FEET - 152} w={80} h={30} />
        </Part>
      </>
    )
  },
}

export default repository
