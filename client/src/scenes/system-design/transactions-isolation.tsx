import { Person } from '../print/figures'
import { Banner, Table } from '../print/props'
import { GroundBand, Hills, Sun } from '../print/nature'
import { INK, PIGMENT, TINT } from '../print/pigments'
import { Ledger, SealMark } from '../print/records'
import { Backdrop, Caption, Part } from '../print/structure'
import type { SceneArtProps, TopicPlateDefinition } from '../types'

/** A candidate's exam tent (lều thi), `x` its centre and `y` the ground. */
function Tent({ x, y, w = 70, h = 70, pale = false }: { x: number; y: number; w?: number; h?: number; pale?: boolean }) {
  const line = pale ? { stroke: INK, strokeOpacity: 0.5, strokeWidth: 1.5 } : { stroke: INK, strokeWidth: 2.6 }
  return (
    <g>
      <path d={`M${x - w / 2},${y} L${x},${y - h} L${x + w / 2},${y} Z`} fill={pale ? TINT.yellow : PIGMENT.straw} {...line} strokeLinejoin="round" />
      <path d={`M${x - w / 6},${y} L${x},${y - h * 0.5} L${x + w / 6},${y} Z`} fill={pale ? TINT.ink : PIGMENT.strawDark} {...line} strokeLinejoin="round" />
      <line x1={x} y1={y - h} x2={x} y2={y - h - 10} stroke={INK} strokeWidth={2} strokeOpacity={pale ? 0.5 : 1} />
    </g>
  )
}

/** Exam papers pinned in versions, each newer one stamped; the oldest are faded. `x` is the left post, `y` the ground. */
function VersionRack({ x, y }: { x: number; y: number }) {
  return (
    <g>
      {[x, x + 130].map(px => <rect key={px} x={px} y={y - 190} width={8} height={190} fill={PIGMENT.woodDark} stroke={INK} strokeWidth={2} />)}
      <line x1={x} y1={y - 180} x2={x + 138} y2={y - 180} stroke={INK} strokeWidth={2} />
      {[0, 1, 2, 3].map(i => (
        <g key={i} opacity={i < 2 ? 0.5 : 1}>
          <rect x={x + 14 + i * 28} y={y - 176} width={24} height={34} fill={PIGMENT.white} stroke={INK} strokeWidth={1.6} />
          <SealMark x={x + 26 + i * 28} y={y - 150} size={8} />
        </g>
      ))}
    </g>
  )
}

const transactionsIsolation: TopicPlateDefinition = {
  slug: 'transactions-isolation',
  title: { en: 'Transactions and isolation: the tents of the provincial exam', vi: 'Giao dịch và mức cô lập: lều thi Hương' },
  setting: 'dawn',
  pins: [
    { nodeId: 'app', caption: { en: 'a candidate in his own tent with his own paper', vi: 'sĩ tử trong lều riêng với bản đề riêng' }, at: [110, 290] },
    { nodeId: 'tx', caption: { en: 'the examiner’s clerk, who hands out papers and accepts them back', vi: 'thư lại trường thi, phát đề và nhận bài' }, at: [320, 240], showName: false },
    { nodeId: 'rows', caption: { en: 'every version of the score sheet, each stamped by whoever wrote it', vi: 'mọi bản của tờ điểm, bản nào cũng đóng dấu người viết' }, at: [540, 170], showName: false },
    { nodeId: 'wal', caption: { en: 'the register where every accepted paper is entered first', vi: 'cuốn sổ ghi mọi bài được nhận, trước tiên' }, at: [520, 330], showName: false },
    { nodeId: 'vacuum', caption: { en: 'the servant who clears away versions nobody is still reading', vi: 'người lính hầu dọn đi những bản không còn ai đọc' }, at: [760, 250], side: 'left', showName: false },
  ],
  calls: [
    { id: 'begin', from: 'app', to: 'tx', label: 'BEGIN … COMMIT', d: 'M138,280 C200,256 260,244 294,242' },
    { id: 'read', from: 'tx', to: 'rows', label: 'read / new version', d: 'M340,222 C400,180 470,170 514,170' },
    { id: 'snapshot', from: 'rows', to: 'tx', kind: 'return', d: 'M520,190 C460,214 390,236 346,244' },
    { id: 'write', from: 'tx', to: 'rows', label: 'read / new version', d: 'M334,216 C380,150 470,140 520,152' },
    { id: 'log', from: 'tx', to: 'wal', label: 'commit record', d: 'M344,256 C410,290 460,316 494,326' },
    { id: 'done', from: 'tx', to: 'app', kind: 'return', d: 'M298,258 C250,280 180,296 138,298' },
    { id: 'sweep', from: 'vacuum', to: 'rows', d: 'M738,240 C680,200 610,180 566,174' },
  ],
  steps: [
    {
      calls: ['begin', 'read', 'snapshot'],
      nodes: ['app', 'tx', 'rows'],
      at: [210, 170],
      caption: { en: 'Each candidate works from his own view of the papers: nobody sees his neighbour’s, nobody changes his: a snapshot.', vi: 'Mỗi sĩ tử làm bài trên cái nhìn riêng: không thấy bài người bên cạnh, không ai sửa được bài mình: ảnh chụp.' },
    },
    {
      calls: ['write', 'log', 'done'],
      nodes: ['tx', 'rows', 'wal', 'app'],
      at: [420, 110],
      caption: { en: 'Handing in adds a new stamped version; if the total changed since he read it, the clerk refuses the second sheet.', vi: 'Nộp bài thêm một bản mới có đóng dấu; nếu con số tổng đã đổi từ lúc đọc, thư lại từ chối tờ thứ hai.' },
    },
    {
      calls: ['sweep'],
      nodes: ['vacuum', 'rows'],
      at: [680, 130],
      caption: { en: 'Old versions stay until no one still reads them, then the servant clears them away.', vi: 'Những bản cũ được giữ tới khi không còn ai đọc, rồi người lính hầu dọn đi.' },
    },
  ],
  untagged: [],
  Art: function TransactionsIsolationArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <Sun x={880} y={58} r={22} />
          <Hills y={230} amp={20} seed={12} step={100} />
          <Tent x={170} y={300} w={56} h={54} pale />
          <Tent x={230} y={300} w={56} h={54} pale />
          <Tent x={860} y={320} w={60} h={58} pale />
          <Banner x={420} y={300} h={150} w={30} color={TINT.red} pale />
          <GroundBand />
          <Caption x={480} y={424}>{vi ? 'Trường thi Hương' : 'The provincial exam ground'}</Caption>
        </Backdrop>

        {/* The candidate in his tent */}
        <Part node="app">
          <Tent x={70} y={380} w={110} h={110} />
          <Person x={120} y={380} s={0.95} robe={PIGMENT.blue} hat="khanXep" pose="work" />
        </Part>

        {/* The examiner's clerk */}
        <Part node="tx">
          <Table x={280} y={380} w={90} h={30} />
          <Person x={330} y={350} s={0.9} robe={PIGMENT.redDark} hat="official" pose="hold" />
        </Part>

        {/* Versions of the score sheet */}
        <Part node="rows">
          <VersionRack x={470} y={380} />
        </Part>

        {/* The register */}
        <Part node="wal">
          <Table x={480} y={380} w={90} h={26} />
          <Ledger x={524} y={354} w={58} h={24} rows={3} />
        </Part>

        {/* The servant clearing old versions */}
        <Part node="vacuum">
          <Person x={760} y={380} s={1.05} robe={PIGMENT.stoneDark} hat="topknot" pose="work" flip />
          <path d="M720,380 L736,330" stroke={PIGMENT.woodDark} strokeWidth={4} />
          <path d="M712,384 L728,384 L724,370 Z" fill={PIGMENT.straw} stroke={INK} strokeWidth={1.6} />
        </Part>
      </>
    )
  },
}

export default transactionsIsolation
