import { Person } from '../print/figures'
import { GroundBand, Hills, Sun } from '../print/nature'
import { INK, PIGMENT, TINT } from '../print/pigments'
import { Table } from '../print/props'
import { Ledger, SealMark } from '../print/records'
import { Backdrop, Caption, Part } from '../print/structure'
import type { SceneArtProps, TopicPlateDefinition } from '../types'

/**
 * Registers stacked as a tree on a table: one total on top, two commune books, four hamlet books.
 * `x` is the centre, `y` the floor; `odd` marks the hamlet whose total disagrees (index 0–3).
 */
function RegisterTree({ x, y, odd }: { x: number; y: number; odd?: number }) {
  const top = y - 30
  const rows: [number, number][][] = [
    [[x, top - 132]],
    [[x - 50, top - 76], [x + 50, top - 76]],
    [[x - 75, top - 20], [x - 25, top - 20], [x + 25, top - 20], [x + 75, top - 20]],
  ]
  const oddParent = odd === undefined ? -1 : Math.floor(odd / 2)
  return (
    <g>
      <Table x={x - 110} y={y} w={220} h={30} />
      {rows.slice(1).map((row, r) => row.map(([cx, cy], i) => {
        const [px, py] = rows[r][Math.floor(i / 2)]
        return <line key={`${r}-${i}`} x1={px} y1={py} x2={cx} y2={cy - 24} stroke={INK} strokeWidth={1.6} strokeDasharray="4 4" />
      }))}
      {rows.map((row, r) => row.map(([cx, cy], i) => (
        <g key={`b${r}-${i}`}>
          <Ledger x={cx} y={cy} w={r === 2 ? 42 : 54} h={r === 2 ? 20 : 24} rows={2} />
          {odd !== undefined && ((r === 2 && i === odd) || (r === 1 && i === oddParent) || r === 0) && (
            <SealMark x={cx + (r === 2 ? 16 : 22)} y={cy - 22} size={10} />
          )}
        </g>
      )))}
    </g>
  )
}

const merkleTree: TopicPlateDefinition = {
  slug: 'merkle-tree',
  title: { en: 'Merkle tree: checking the district register against the commune', vi: 'Cây Merkle: đối chiếu sổ huyện với sổ xã' },
  setting: 'dawn',
  pins: [
    { nodeId: 'repair', caption: { en: 'the clerks who compare totals from the top down', vi: 'các thầy thư lại so con số tổng từ trên xuống' }, at: [480, 200], showName: false },
    { nodeId: 'a', caption: { en: 'the district’s books: one total, the communes, the hamlets', vi: 'sổ của huyện: con số tổng, các xã, các thôn' }, at: [200, 150], showName: false },
    { nodeId: 'b', caption: { en: 'the commune’s copy of the same books', vi: 'bản sổ sách tương ứng của xã' }, at: [760, 150], showName: false },
  ],
  calls: [
    { id: 'rootA', from: 'repair', to: 'a', label: 'hashes', d: 'M454,190 C380,160 300,146 228,148' },
    { id: 'rootB', from: 'repair', to: 'b', label: 'hashes', d: 'M506,190 C580,160 660,146 732,148' },
    { id: 'rootsA', from: 'a', to: 'repair', kind: 'return', d: 'M226,170 C300,200 380,210 452,210' },
    { id: 'rootsB', from: 'b', to: 'repair', kind: 'return', d: 'M734,170 C660,200 580,210 508,210' },
    { id: 'branchA', from: 'repair', to: 'a', label: 'hashes', d: 'M456,222 C380,240 300,250 250,262' },
    { id: 'branchB', from: 'repair', to: 'b', label: 'hashes', d: 'M504,222 C580,240 660,250 710,262' },
    { id: 'copy', from: 'a', to: 'b', label: 'mismatched ranges', d: 'M140,320 C300,410 640,410 690,320' },
  ],
  steps: [
    {
      calls: ['rootA', 'rootB', 'rootsA', 'rootsB'],
      nodes: ['repair', 'a', 'b'],
      at: [480, 110],
      caption: { en: 'The clerks compare the district total with the commune’s first. If they match, the whole book is skipped.', vi: 'Các thầy thư lại so con số tổng của huyện và xã trước. Khớp thì bỏ qua cả cuốn sổ.' },
    },
    {
      calls: ['branchA', 'branchB'],
      nodes: ['repair', 'a', 'b'],
      at: [480, 300],
      caption: { en: 'They differ, so only that branch is opened: one commune, then one hamlet. No one rereads every name.', vi: 'Tổng lệch, nên chỉ mở nhánh đó: một xã, rồi một thôn. Không ai phải đọc lại từng cái tên.' },
    },
    {
      calls: ['copy'],
      nodes: ['a', 'b'],
      at: [300, 400],
      caption: { en: 'Only the hamlet page that disagrees is copied across: minutes of checking instead of weeks.', vi: 'Chỉ trang của thôn bị lệch được chép sang: đối chiếu mất vài phút thay vì vài tuần.' },
    },
  ],
  untagged: [],
  Art: function MerkleTreeArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <Sun x={480} y={56} r={20} />
          <Hills y={170} amp={18} seed={36} step={100} color={TINT.amber} />
          <GroundBand />
          <Caption x={200} y={424}>{vi ? 'Huyện' : 'District'}</Caption>
          <Caption x={760} y={424}>{vi ? 'Xã' : 'Commune'}</Caption>
        </Backdrop>

        <Part node="a">
          <RegisterTree x={200} y={380} odd={2} />
        </Part>

        <Part node="b">
          <RegisterTree x={760} y={380} odd={2} />
        </Part>

        {/* The clerks between the tables */}
        <Part node="repair">
          <Person x={450} y={380} s={1.1} robe={PIGMENT.blueDark} hat="official" pose="point" />
          <Person x={512} y={380} s={1.05} robe={PIGMENT.green} hat="khanXep" pose="point" flip />
        </Part>
      </>
    )
  },
}

export default merkleTree
