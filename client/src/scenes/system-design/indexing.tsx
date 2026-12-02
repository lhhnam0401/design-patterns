import { Hall } from '../print/architecture'
import { Person } from '../print/figures'
import { BlossomBranch, GroundBand } from '../print/nature'
import { INK, PAPER_LIGHT, PIGMENT } from '../print/pigments'
import { Table } from '../print/props'
import { DrawerCabinet, Ledger } from '../print/records'
import { Backdrop, Caption, Part } from '../print/structure'
import type { SceneArtProps, TopicPlateDefinition } from '../types'

/** The thick character dictionary on its stand, with the radical table tabbed at the front. */
function Dictionary({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path d={`M${x - 8},${y} L${x - 22},${y - 70} M${x + 8},${y} L${x + 22},${y - 70}`} stroke={INK} strokeWidth={5} strokeLinecap="round" />
      <path d={`M${x - 8},${y} L${x - 22},${y - 70} M${x + 8},${y} L${x + 22},${y - 70}`} stroke={PIGMENT.wood} strokeWidth={2.6} strokeLinecap="round" />
      <path d={`M${x - 70},${y - 64} L${x + 70},${y - 64} L${x + 74},${y - 82} L${x - 74},${y - 82} Z`} fill={PIGMENT.redDark} stroke={INK} strokeWidth={2.6} strokeLinejoin="round" />
      <path d={`M${x},${y - 84} Q${x - 34},${y - 96} ${x - 68},${y - 90} L${x - 68},${y - 128} Q${x - 34},${y - 134} ${x},${y - 122} Z`} fill={PAPER_LIGHT} stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
      <path d={`M${x},${y - 84} Q${x + 34},${y - 96} ${x + 68},${y - 90} L${x + 68},${y - 128} Q${x + 34},${y - 134} ${x},${y - 122} Z`} fill={PAPER_LIGHT} stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
      {[0, 1, 2].map(i => (
        <g key={i}>
          <path d={`M${x - 58 + i * 16},${y - 120 + i} l0,22`} stroke={INK} strokeWidth={3} />
          <path d={`M${x - 64 + i * 16},${y - 112 + i} l12,0`} stroke={INK} strokeWidth={2} />
          <path d={`M${x + 14 + i * 16},${y - 118} l0,20 M${x + 10 + i * 16},${y - 110} l8,0`} stroke={INK} strokeWidth={1.6} opacity={0.6} />
        </g>
      ))}
      {[0, 1, 2, 3].map(i => (
        <rect key={i} x={x - 66 + i * 14} y={y - 140} width={9} height={14} fill={[PIGMENT.red, PIGMENT.yellow, PIGMENT.green, PIGMENT.blue][i]} stroke={INK} strokeWidth={1.4} />
      ))}
    </g>
  )
}

const indexing: TopicPlateDefinition = {
  slug: 'indexing',
  title: { en: 'Indexing: looking up a character by its radical', vi: 'Chỉ mục: tra chữ Hán theo bộ thủ' },
  setting: 'interior',
  pins: [
    { nodeId: 'users', caption: { en: 'a pupil who needs a character', vi: 'cậu học trò cần tra một chữ' }, at: [56, 368], showName: false },
    { nodeId: 'api', caption: { en: 'the teacher who knows how to look it up', vi: 'thầy đồ biết cách tra' }, at: [190, 290], showName: false },
    { nodeId: 'db', caption: { en: 'the dictionary, opened at the radical table', vi: 'cuốn từ điển, mở ở bảng bộ thủ' }, at: [380, 200] },
    { nodeId: 'stream', caption: { en: 'the copyist who files every new character', vi: 'người chép xếp từng chữ mới vào bảng' }, at: [600, 300], showName: false },
    { nodeId: 'search', caption: { en: 'a card cabinet for finding any phrase', vi: 'tủ thẻ để tìm bất kỳ cụm chữ nào' }, at: [860, 220], side: 'left' },
  ],
  calls: [
    { id: 'ask', from: 'users', to: 'api', d: 'M90,288 C112,252 140,246 164,258' },
    { id: 'lookup', from: 'api', to: 'db', label: 'range read', d: 'M216,246 C260,196 300,190 334,214' },
    { id: 'new-edition', from: 'db', to: 'stream', label: 'changes', d: 'M450,280 C500,262 540,262 572,280' },
    { id: 'file', from: 'stream', to: 'search', d: 'M636,276 C690,246 740,244 780,262' },
    { id: 'phrase', from: 'api', to: 'search', label: 'full-text', d: 'M208,230 C330,72 680,60 800,170' },
  ],
  steps: [
    {
      calls: ['ask', 'lookup'],
      nodes: ['users', 'api', 'db'],
      at: [128, 186],
      caption: { en: 'Nobody reads the dictionary from page one: find the radical in the table at the front, count strokes, turn to the page.', vi: 'Không ai đọc từ điển từ trang đầu: tìm bộ thủ ở bảng đầu sách, đếm số nét, lật đúng trang.' },
    },
    {
      calls: ['new-edition', 'file'],
      nodes: ['db', 'stream', 'search'],
      at: [710, 170],
      caption: { en: 'Every character added to a new edition must also be filed in the tables: each write updates the index too.', vi: 'Mỗi chữ thêm vào lần in mới đều phải xếp vào bảng tra: mỗi lần ghi cũng phải cập nhật chỉ mục.' },
    },
    {
      calls: ['phrase'],
      nodes: ['api', 'search'],
      at: [500, 100],
      caption: { en: 'To find a phrase anywhere in the text, the teacher uses the card cabinet instead: a full-text index.', vi: 'Muốn tìm một cụm chữ ở bất cứ đâu, thầy dùng tủ thẻ: chỉ mục toàn văn.' },
    },
  ],
  untagged: [],
  Art: function IndexingArt({ lang }: SceneArtProps) {
    return (
      <>
        <Backdrop>
          <Hall cx={480} y={150} w={720} h={40} doors={7} glow={false} pale />
          <BlossomBranch x={940} y={110} s={0.8} flip />
          <GroundBand />
          <Caption x={300} y={424}>{lang === 'vi' ? 'Bộ thủ trước, rồi đến số nét' : 'Radical first, then stroke count'}</Caption>
        </Backdrop>

        {/* The pupil */}
        <Part node="users">
          <Person x={56} y={380} s={1.0} robe={PIGMENT.leaf} hat="topknot" long={false} pose="hold" />
        </Part>

        {/* The teacher */}
        <Part node="api">
          <Person x={190} y={380} s={1.25} robe={PIGMENT.blueDark} hat="khanXep" pose="point" />
        </Part>

        {/* The dictionary on its stand */}
        <Part node="db">
          <Dictionary x={380} y={380} />
        </Part>

        {/* The copyist at his desk */}
        <Part node="stream">
          <Table x={540} y={380} w={90} h={26} />
          <Ledger x={580} y={345} w={46} h={24} rows={3} />
          <Person x={626} y={380} s={1.05} robe={PIGMENT.amber} hat="khanXep" pose="work" flip />
        </Part>

        {/* The card cabinet */}
        <Part node="search">
          <DrawerCabinet x={800} y={380} w={130} h={156} cols={5} rows={6} open={[1, 3]} />
        </Part>
      </>
    )
  },
}

export default indexing
