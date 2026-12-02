import { Hall, Hut } from '../print/architecture'
import { Person } from '../print/figures'
import { GroundBand, Hills, Path, Sun } from '../print/nature'
import { INK, PAPER_LIGHT, PIGMENT } from '../print/pigments'
import { Table } from '../print/props'
import { Chest, Ledger } from '../print/records'
import { Backdrop, Caption, Part } from '../print/structure'
import type { SceneArtProps, TopicPlateDefinition } from '../types'

/** A single loose page of the family register. */
function Page({ x, y, rotate = 0 }: { x: number; y: number; rotate?: number }) {
  return (
    <g transform={`rotate(${rotate} ${x} ${y})`}>
      <rect x={x - 12} y={y - 30} width={24} height={30} fill={PAPER_LIGHT} stroke={INK} strokeWidth={1.8} />
      {[0, 1, 2].map(i => <line key={i} x1={x - 7 + i * 7} y1={y - 25} x2={x - 7 + i * 7} y2={y - 6} stroke={INK} strokeWidth={1.4} />)}
    </g>
  )
}

const fileSync: TopicPlateDefinition = {
  slug: 'file-sync',
  title: { en: 'File sync: the clan register kept by every branch', vi: 'Đồng bộ tệp: gia phả mỗi chi một bản' },
  setting: 'dawn',
  pins: [
    { nodeId: 'laptop', caption: { en: 'a branch with news of a birth', vi: 'một chi có tin sinh con' }, at: [56, 368] },
    { nodeId: 'meta', caption: { en: 'the head branch, which records every change', vi: 'chi trưởng, nơi ghi mọi thay đổi' }, at: [240, 230], showName: false },
    { nodeId: 'metaDb', caption: { en: 'the journal of changes', vi: 'sổ ghi các thay đổi' }, at: [380, 340], showName: false },
    { nodeId: 'blocks', caption: { en: 'the chest of pages, only new ones added', vi: 'tráp đựng các trang, chỉ thêm trang mới' }, at: [520, 330], showName: false },
    { nodeId: 'notify', caption: { en: 'the messenger who tells the other branches', vi: 'người đưa tin báo các chi khác' }, at: [690, 290], showName: false },
    { nodeId: 'phone', caption: { en: 'another branch, keeping its own copy', vi: 'một chi khác, giữ bản riêng' }, at: [880, 250], side: 'left' },
  ],
  calls: [
    { id: 'commit', from: 'laptop', to: 'meta', label: 'commit v8', d: 'M90,286 C130,220 170,206 206,218' },
    { id: 'pages', from: 'laptop', to: 'blocks', label: 'missing chunks', d: 'M84,318 C220,420 420,410 492,350' },
    { id: 'record', from: 'meta', to: 'metaDb', d: 'M290,280 C322,288 346,300 360,318' },
    { id: 'tell', from: 'meta', to: 'notify', label: 'file changed', d: 'M300,210 C420,140 600,150 668,262' },
    { id: 'reach', from: 'notify', to: 'phone', label: 'sync now', d: 'M720,274 C770,250 810,240 846,246' },
    { id: 'pull', from: 'phone', to: 'meta', label: 'changes', d: 'M870,214 C760,60 380,56 266,196' },
  ],
  steps: [
    {
      calls: ['commit', 'pages'],
      nodes: ['laptop', 'meta', 'blocks'],
      at: [130, 180],
      caption: { en: 'A child is born; the branch sends the news to the head branch, and only the new page, not the whole book.', vi: 'Có cháu mới chào đời; chi ấy báo cho chi trưởng, và chỉ gửi trang mới, không gửi cả cuốn.' },
    },
    {
      calls: ['record', 'tell'],
      nodes: ['meta', 'metaDb', 'notify'],
      at: [480, 200],
      caption: { en: 'The head branch notes the change in its journal and sends a messenger to the other branches.', vi: 'Chi trưởng ghi thay đổi vào sổ và sai người báo tin cho các chi khác.' },
    },
    {
      calls: ['reach', 'pull'],
      nodes: ['notify', 'phone', 'meta'],
      at: [800, 150],
      caption: { en: 'Each branch fetches only what changed; if two branches wrote different things, both notes are kept side by side.', vi: 'Mỗi chi chỉ lấy phần đã đổi; nếu hai chi ghi khác nhau, cả hai ghi chú được giữ cạnh nhau.' },
    },
  ],
  untagged: [],
  Art: function FileSyncArt({ lang }: SceneArtProps) {
    return (
      <>
        <Backdrop>
          <Sun x={480} y={50} r={22} />
          <Hills y={300} amp={24} seed={97} />
          <GroundBand />
          <Path points={[[560, 396], [700, 390], [960, 396]]} width={14} />
          <Caption x={300} y={424}>{lang === 'vi' ? 'Nhà thờ họ' : 'The clan hall'}</Caption>
        </Backdrop>

        <Part node="laptop">
          <Person x={56} y={380} s={1.15} robe={PIGMENT.leaf} hat="khanXep" pose="hold" />
          <Page x={56} y={340} rotate={-6} />
        </Part>
        <Part node="meta">
          <Hall cx={250} y={380} w={150} h={52} tiers={2} doors={3} glow={false} />
        </Part>
        <Part node="metaDb">
          <Table x={340} y={380} w={80} h={26} />
          <Ledger x={380} y={346} w={46} h={26} rows={4} />
        </Part>
        <Part node="blocks">
          <Chest x={520} y={380} w={80} h={48} open />
          <Page x={508} y={344} rotate={-10} />
          <Page x={532} y={342} rotate={8} />
        </Part>
        <Part node="notify">
          <Person x={690} y={380} s={1.05} robe={PIGMENT.amber} hat="nonLa" long={false} pose="point" />
        </Part>
        <Part node="phone">
          <Hut cx={860} y={380} w={130} h={62} wall={PIGMENT.straw} />
          <Person x={920} y={380} s={0.95} robe={PIGMENT.blue} hat="khanXep" pose="hold" flip />
        </Part>
      </>
    )
  },
}

export default fileSync
