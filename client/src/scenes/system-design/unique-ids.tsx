import { Hall } from '../print/architecture'
import { Person } from '../print/figures'
import { Bamboo, GroundBand, Hills, Sun } from '../print/nature'
import { INK, PAPER_LIGHT, PIGMENT } from '../print/pigments'
import { Shelf, Table } from '../print/props'
import { Chest, SealMark, Stele } from '../print/records'
import { Backdrop, Caption, Part } from '../print/structure'
import type { SceneArtProps, TopicPlateDefinition } from '../types'

/** A numbered deed slip with its seal. */
function Deed({ x, y, rotate = 0 }: { x: number; y: number; rotate?: number }) {
  return (
    <g transform={`rotate(${rotate} ${x} ${y})`}>
      <rect x={x - 16} y={y - 22} width={32} height={22} fill={PAPER_LIGHT} stroke={INK} strokeWidth={1.8} />
      <line x1={x - 11} y1={y - 15} x2={x + 6} y2={y - 15} stroke={INK} strokeWidth={1.4} />
      <line x1={x - 11} y1={y - 9} x2={x + 2} y2={y - 9} stroke={INK} strokeWidth={1.4} />
      <SealMark x={x + 9} y={y - 7} size={7} />
    </g>
  )
}

const uniqueIds: TopicPlateDefinition = {
  slug: 'unique-ids',
  title: { en: 'Unique IDs: numbering land deeds in every village at once', vi: 'ID duy nhất: đánh số văn tự ở mọi làng cùng lúc' },
  setting: 'dawn',
  pins: [
    { nodeId: 'registry', caption: { en: 'the district list, where no two villages share a name', vi: 'danh sách của huyện, không hai làng nào trùng tên' }, at: [90, 250] },
    { nodeId: 'orders', caption: { en: 'the clerk of one village, numbering his own deeds', vi: 'thư lại một làng tự đánh số văn tự' }, at: [330, 300], showName: false },
    { nodeId: 'payments', caption: { en: 'the clerk of another village, at the same moment', vi: 'thư lại làng khác, cùng lúc ấy' }, at: [560, 300], showName: false },
    { nodeId: 'db', caption: { en: 'the archive where all the deeds are kept, sorted by number', vi: 'kho lưu văn tự, xếp theo số' }, at: [850, 250], side: 'left' },
  ],
  calls: [
    { id: 'claim-1', from: 'orders', to: 'registry', label: 'claim ID at start', d: 'M300,262 C240,200 170,196 130,226' },
    { id: 'claim-2', from: 'payments', to: 'registry', label: 'claim ID at start', d: 'M540,250 C420,140 220,130 120,206' },
    { id: 'file-1', from: 'orders', to: 'db', label: 'insert', d: 'M362,254 C480,170 700,166 800,226' },
    { id: 'file-2', from: 'payments', to: 'db', label: 'insert', d: 'M594,270 C660,250 740,250 790,268' },
  ],
  steps: [
    {
      calls: ['claim-1', 'claim-2'],
      nodes: ['orders', 'payments', 'registry'],
      at: [250, 120],
      caption: { en: 'Each village has a name the district has registered, given once, never shared: the machine ID.', vi: 'Mỗi làng có một tên được huyện ghi nhận, cấp một lần, không làng nào trùng: mã máy.' },
    },
    {
      calls: ['file-1', 'file-2'],
      nodes: ['orders', 'payments', 'db'],
      at: [690, 150],
      caption: { en: 'Year, village, place in the register: two clerks number deeds at once and never clash, and numbers sort by date.', vi: 'Năm, tên làng, số thứ tự: hai thư lại đánh số cùng lúc không trùng, và số xếp gần đúng theo ngày.' },
    },
  ],
  untagged: [],
  Art: function UniqueIdsArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <Sun x={480} y={58} r={24} />
          <Hills y={300} amp={24} seed={57} />
          <Bamboo x={444} y={384} h={130} seed={10} count={3} pale />
          <GroundBand />
          <Caption x={300} y={418}>{vi ? 'Thìn · Đông Ngạc · 15' : 'Dragon · Đông Ngạc · 15'}</Caption>
          <Caption x={610} y={418}>{vi ? 'Thìn · Phù Lưu · 15' : 'Dragon · Phù Lưu · 15'}</Caption>
        </Backdrop>

        {/* The district list of village names */}
        <Part node="registry">
          <Hall cx={90} y={380} w={150} h={50} doors={2} glow={false} />
          <Stele x={90} y={392} w={36} h={50} lines={3} />
        </Part>

        {/* The clerk of one village */}
        <Part node="orders">
          <Table x={290} y={380} w={80} h={26} />
          <Deed x={316} y={345} rotate={-6} />
          <Person x={366} y={380} s={1.05} robe={PIGMENT.blue} hat="khanXep" pose="work" flip />
        </Part>

        {/* The clerk of another village */}
        <Part node="payments">
          <Table x={520} y={380} w={80} h={26} />
          <Deed x={546} y={345} rotate={5} />
          <Person x={596} y={380} s={1.05} robe={PIGMENT.green} hat="khanXep" pose="work" flip />
        </Part>

        {/* The deed archive */}
        <Part node="db">
          <Shelf x={780} y={380} w={140} h={130} rows={2} />
          {[0, 1, 2].map(i => <Chest key={i} x={810 + i * 40} y={336} w={34} h={24} color={[PIGMENT.red, PIGMENT.redDark, PIGMENT.amber][i]} />)}
          {[0, 1, 2].map(i => <Chest key={i} x={810 + i * 40} y={293} w={34} h={24} color={[PIGMENT.amber, PIGMENT.red, PIGMENT.redDark][i]} />)}
        </Part>
      </>
    )
  },
}

export default uniqueIds
