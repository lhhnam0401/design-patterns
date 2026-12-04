import { Hall, Hut } from '../print/architecture'
import { Person } from '../print/figures'
import { BlossomTree, GroundBand, Hills, Path, Sun } from '../print/nature'
import { INK, PIGMENT } from '../print/pigments'
import { Table } from '../print/props'
import { Ledger } from '../print/records'
import { Backdrop, Caption, Part } from '../print/structure'
import type { SceneArtProps, TopicPlateDefinition } from '../types'

/** An open songbook held in both hands, drawn in a Person's own coordinates. `struck` crosses out one line. */
function Songbook({ struck = false }: { struck?: boolean }) {
  return (
    <g>
      <path d="M-22,-66 L0,-60 L22,-66 L22,-46 L0,-40 L-22,-46 Z" fill={PIGMENT.white} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <line x1={0} y1={-60} x2={0} y2={-40} stroke={INK} strokeWidth={1.4} />
      {[0, 1].map(i => <line key={i} x1={-18} y1={-58 + i * 7} x2={-4} y2={-56 + i * 7} stroke={INK} strokeOpacity={0.5} strokeWidth={1.2} />)}
      {[0, 1].map(i => <line key={i} x1={4} y1={-56 + i * 7} x2={18} y2={-58 + i * 7} stroke={INK} strokeOpacity={0.5} strokeWidth={1.2} />)}
      {struck && <line x1={-19} y1={-52} x2={-3} y2={-49} stroke={PIGMENT.red} strokeWidth={2} />}
    </g>
  )
}

const crdt: TopicPlateDefinition = {
  slug: 'crdt',
  title: { en: 'CRDT: two villages’ books of ca dao', vi: 'CRDT: hai cuốn sổ ca dao của hai làng' },
  setting: 'dawn',
  pins: [
    { nodeId: 'phone', caption: { en: 'the keeper of the Đông village book, who struck one line out', vi: 'người giữ sổ làng Đông, đã gạch đi một câu' }, at: [96, 250] },
    { nodeId: 'laptop', caption: { en: 'the keeper of the Đoài village book, who copied that line again', vi: 'người giữ sổ làng Đoài, lại chép đúng câu ấy' }, at: [860, 250], side: 'left' },
    { nodeId: 'sync', caption: { en: 'the scribe on the road between, who carries the changes both ways', vi: 'người thư lại trên đường giữa hai làng, mang thay đổi đi cả hai chiều' }, at: [470, 290], showName: false },
    { nodeId: 'store', caption: { en: 'the merged book at the communal hall', vi: 'cuốn sổ đã gộp ở đình' }, at: [480, 160], showName: false },
  ],
  calls: [
    { id: 'east', from: 'phone', to: 'sync', label: 'updates', d: 'M124,262 C240,300 380,310 444,296' },
    { id: 'west', from: 'laptop', to: 'sync', label: 'updates', d: 'M832,262 C720,300 570,310 498,296' },
    { id: 'merge', from: 'sync', to: 'store', label: 'merge', d: 'M454,270 C440,230 446,200 460,180' },
    { id: 'toEast', from: 'sync', to: 'phone', kind: 'return', d: 'M446,316 C330,350 200,330 120,276' },
    { id: 'toWest', from: 'sync', to: 'laptop', kind: 'return', d: 'M496,316 C620,350 760,330 840,276' },
  ],
  steps: [
    {
      calls: ['east'],
      nodes: ['phone', 'sync'],
      at: [250, 360],
      caption: { en: 'Đông adds a verse and strikes out one it thinks is a proverb; the stroke applies only to the copy it has seen.', vi: 'Làng Đông chép thêm một câu và gạch một câu họ cho là tục ngữ; nét gạch chỉ áp dụng cho bản chép mình đã thấy.' },
    },
    {
      calls: ['west'],
      nodes: ['laptop', 'sync'],
      at: [700, 360],
      caption: { en: 'Unaware, Đoài copies that very verse from a wandering singer, with its own mark of who and when.', vi: 'Không hay biết, làng Đoài chép đúng câu ấy từ một người hát rong, kèm dấu ai chép và chép lúc nào.' },
    },
    {
      calls: ['merge'],
      nodes: ['sync', 'store'],
      at: [600, 130],
      caption: { en: 'Merged, no verse is lost: Đoài’s new copy survives Đông’s stroke, whichever book is opened first.', vi: 'Gộp lại, không câu nào mất: bản Đoài mới chép vẫn còn dù Đông đã gạch, bất kể sổ nào mở trước.' },
    },
    {
      calls: ['toEast', 'toWest'],
      nodes: ['sync', 'phone', 'laptop'],
      at: [360, 130],
      caption: { en: 'Both villages get the same book back; merging it twice changes nothing.', vi: 'Hai làng nhận lại cùng một cuốn sổ; gộp thêm lần nữa cũng không thay đổi gì.' },
    },
  ],
  untagged: [],
  Art: function CrdtArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <Sun x={480} y={60} r={22} />
          <Hills y={250} amp={24} seed={19} step={100} />
          <GroundBand />
          <Path points={[[0, 396], [240, 390], [480, 398], [720, 390], [960, 396]]} width={16} />
          <BlossomTree x={300} y={380} s={0.8} pale />
          <BlossomTree x={660} y={380} s={0.8} flower="mai" flip pale />
          <Caption x={110} y={424}>{vi ? 'Làng Đông' : 'Đông village'}</Caption>
          <Caption x={850} y={424}>{vi ? 'Làng Đoài' : 'Đoài village'}</Caption>
        </Backdrop>

        {/* Đông village and its book keeper */}
        <Part node="phone">
          <Hut cx={60} y={380} w={100} h={60} />
          <Person x={140} y={380} s={1.1} robe={PIGMENT.blue} hat="khanXep" pose="hold">
            <Songbook struck />
          </Person>
        </Part>

        {/* Đoài village and its book keeper */}
        <Part node="laptop">
          <Hut cx={900} y={380} w={100} h={60} />
          <Person x={820} y={380} s={1.1} robe={PIGMENT.green} hat="bun" pose="hold" flip>
            <Songbook />
          </Person>
        </Part>

        {/* The scribe on the road */}
        <Part node="sync">
          <Person x={470} y={380} s={1.05} robe={PIGMENT.amber} hat="nonLa" pose="hold">
            <Songbook />
          </Person>
        </Part>

        {/* The communal hall with the merged book */}
        <Part node="store">
          <Hall cx={480} y={250} w={150} h={40} doors={3} glow={false} />
          <Table x={446} y={252} w={68} h={14} />
          <Ledger x={480} y={236} w={50} h={18} rows={2} />
        </Part>
      </>
    )
  },
}

export default crdt
