import { Hall } from '../print/architecture'
import { Crowd, Person } from '../print/figures'
import { GroundBand } from '../print/nature'
import { INK, PAPER_LIGHT, PIGMENT } from '../print/pigments'
import { RolledScroll, Scroll, Shelf, Table } from '../print/props'
import { Chest, DrawerCabinet, Ledger } from '../print/records'
import { Backdrop, Caption, Part } from '../print/structure'
import type { SceneArtProps, TopicPlateDefinition } from '../types'

/** A land register laid open, every row ruled into the same columns. */
function ColumnRegister({ x, y, w = 120, h = 60 }: { x: number; y: number; w?: number; h?: number }) {
  const left = x - w / 2
  const top = y - h
  return (
    <g>
      <rect x={left} y={top} width={w} height={h} fill={PAPER_LIGHT} stroke={INK} strokeWidth={2.6} />
      <line x1={x} y1={top} x2={x} y2={y} stroke={INK} strokeWidth={2} />
      {[1, 2, 3].map(c => (
        <g key={c}>
          <line x1={left + (c * w) / 8} y1={top + 6} x2={left + (c * w) / 8} y2={y - 6} stroke={PIGMENT.red} strokeWidth={1.2} />
          <line x1={x + (c * w) / 8} y1={top + 6} x2={x + (c * w) / 8} y2={y - 6} stroke={PIGMENT.red} strokeWidth={1.2} />
        </g>
      ))}
      {[1, 2, 3, 4].map(r => (
        <line key={r} x1={left + 4} y1={top + r * (h / 5)} x2={left + w - 4} y2={top + r * (h / 5)} stroke={INK} strokeWidth={1.2} opacity={0.6} />
      ))}
    </g>
  )
}

const sqlVsNosql: TopicPlateDefinition = {
  slug: 'sql-vs-nosql',
  title: { en: 'SQL and NoSQL: the land register and the family chest', vi: 'SQL và NoSQL: sổ địa bạ và cái tráp' },
  setting: 'interior',
  pins: [
    { nodeId: 'users', caption: { en: 'villagers with questions', vi: 'dân làng cần tra cứu' }, at: [56, 368], showName: false },
    { nodeId: 'app', caption: { en: 'the clerk who knows where each answer is kept', vi: 'thư lại biết câu trả lời nằm ở đâu' }, at: [190, 290], showName: false },
    { nodeId: 'sql', caption: { en: 'the land register: same columns for every plot', vi: 'sổ địa bạ: thửa nào cũng cùng các cột' }, at: [350, 250] },
    { nodeId: 'docs', caption: { en: 'a family chest: each paper its own shape', vi: 'cái tráp: mỗi giấy tờ một kiểu' }, at: [530, 340], showName: false },
    { nodeId: 'wide', caption: { en: 'shelves of rolls, one row per village', vi: 'giá sổ cuộn, mỗi làng một hàng' }, at: [690, 236], showName: false },
    { nodeId: 'kv', caption: { en: 'a cabinet of labelled drawers, opened by name', vi: 'tủ ngăn kéo có nhãn, mở theo tên' }, at: [876, 236], side: 'left', showName: false },
  ],
  calls: [
    { id: 'ask', from: 'users', to: 'app', d: 'M90,288 C112,252 140,246 164,258' },
    { id: 'register', from: 'app', to: 'sql', label: 'transactions', d: 'M214,252 C250,206 290,200 318,222' },
    { id: 'chest', from: 'app', to: 'docs', d: 'M218,270 C320,230 450,236 506,306' },
    { id: 'rolls', from: 'app', to: 'wide', d: 'M210,232 C320,110 560,104 660,200' },
    { id: 'drawer', from: 'app', to: 'kv', d: 'M206,222 C340,60 760,52 850,196' },
  ],
  steps: [
    {
      calls: ['ask', 'register'],
      nodes: ['users', 'app', 'sql'],
      at: [130, 196],
      caption: { en: 'Every plot in the register has the same columns, so any question can be answered by reading down them: a table with a schema.', vi: 'Thửa đất nào trong sổ cũng cùng các cột, nên hỏi gì cũng tra được theo cột: bảng có lược đồ.' },
    },
    {
      calls: ['chest'],
      nodes: ['app', 'docs'],
      at: [440, 196],
      caption: { en: 'A family chest holds a deed, letters, a page of genealogy, each its own shape: a document store.', vi: 'Cái tráp đựng văn tự, thư từ, trang gia phả, mỗi thứ một kiểu: kho tài liệu.' },
    },
    {
      calls: ['rolls', 'drawer'],
      nodes: ['app', 'wide', 'kv'],
      at: [780, 120],
      caption: { en: 'Grabbing one item is quick when you know which drawer to open; asking across all of them is slow.', vi: 'Biết ngăn nào thì lấy rất nhanh; nhưng hỏi chung cho tất cả thì phải mở từng ngăn.' },
    },
  ],
  untagged: [],
  Art: function SqlVsNosqlArt({ lang }: SceneArtProps) {
    return (
      <>
        <Backdrop>
          <Hall cx={480} y={150} w={700} h={40} doors={7} glow={false} pale />
          <GroundBand />
          <Caption x={480} y={34}>{lang === 'vi' ? 'Phòng lưu trữ của làng' : 'The village record room'}</Caption>
        </Backdrop>

        {/* Villagers with questions */}
        <Part node="users">
          <Crowd x={56} y={380} count={2} s={1.1} spacing={30} seed={18} />
        </Part>

        {/* The clerk */}
        <Part node="app">
          <Person x={190} y={380} s={1.25} robe={PIGMENT.blueDark} hat="official" pose="point" />
        </Part>

        {/* The land register on its desk */}
        <Part node="sql">
          <Table x={290} y={380} w={130} h={30} />
          <ColumnRegister x={355} y={340} />
          <Ledger x={330} y={278} w={44} h={22} rows={2} />
        </Part>

        {/* The family chest, open */}
        <Part node="docs">
          <Chest x={530} y={380} w={96} h={56} open />
          <Scroll x={508} y={300} w={32} h={26} lines={2} rotate={-12} />
          <Scroll x={548} y={296} w={28} h={34} lines={3} rotate={10} seal={false} />
        </Part>

        {/* Shelves of rolled registers */}
        <Part node="wide">
          <Shelf x={630} y={380} w={120} h={150} rows={3} />
          {[0, 1, 2].flatMap(r => [0, 1, 2, 3].map(c => (
            <RolledScroll key={`${r}-${c}`} x={648 + c * 26} y={276 + r * 37} w={20} ribbon={[PIGMENT.red, PIGMENT.blue, PIGMENT.green][r]} />
          )))}
        </Part>

        {/* The cabinet of labelled drawers */}
        <Part node="kv">
          <DrawerCabinet x={810} y={380} w={130} h={150} cols={4} rows={5} open={[2, 1]} />
        </Part>
      </>
    )
  },
}

export default sqlVsNosql
