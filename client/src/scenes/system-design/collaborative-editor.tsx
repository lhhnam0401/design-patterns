import { Crowd, Person } from '../print/figures'
import { GroundBand, LanternString } from '../print/nature'
import { INK, PIGMENT, TINT } from '../print/pigments'
import { HangingScroll, Shelf, Table } from '../print/props'
import { Chest, Ledger } from '../print/records'
import { Backdrop, Caption, Part } from '../print/structure'
import type { SceneArtProps, TopicPlateDefinition } from '../types'

/** The big embroidery frame on trestles, with lotus, water and a crane in progress. `x` is its left end, `y` the floor. */
function EmbroideryFrame({ x, y, w = 170 }: { x: number; y: number; w?: number }) {
  const top = y - 92
  return (
    <g>
      {[x + 12, x + w - 20].map(lx => (
        <path key={lx} d={`M${lx},${y} L${lx + 4},${top + 20} L${lx + 8},${y}`} fill="none" stroke={INK} strokeWidth={3} />
      ))}
      <rect x={x} y={top} width={w} height={34} fill={PIGMENT.white} stroke={INK} strokeWidth={2.6} />
      <rect x={x - 6} y={top - 4} width={w + 12} height={6} fill={PIGMENT.wood} stroke={INK} strokeWidth={1.8} />
      <rect x={x - 6} y={top + 32} width={w + 12} height={6} fill={PIGMENT.wood} stroke={INK} strokeWidth={1.8} />
      {/* water */}
      <path d={`M${x + 8},${top + 28} q12,-6 24,0 t24,0 t24,0 t24,0`} stroke={PIGMENT.blue} strokeWidth={2.4} fill="none" />
      {/* lotus */}
      <path d={`M${x + 30},${top + 22} q-8,-14 0,-16 q8,2 0,16 Z`} fill={PIGMENT.pink} stroke={INK} strokeWidth={1.2} />
      <ellipse cx={x + 52} cy={top + 22} rx={10} ry={4} fill={PIGMENT.leaf} stroke={INK} strokeWidth={1.2} />
      {/* crane, half stitched */}
      <path d={`M${x + w - 50},${top + 24} q10,-14 26,-12 l8,-6`} stroke={INK} strokeWidth={1.8} fill="none" />
      <ellipse cx={x + w - 36} cy={top + 16} rx={10} ry={5} fill={PIGMENT.white} stroke={INK} strokeWidth={1.2} strokeDasharray="3 3" />
    </g>
  )
}

const collaborativeEditor: TopicPlateDefinition = {
  slug: 'collaborative-editor',
  title: { en: 'Collaborative editor: many needles on one embroidery', vi: 'Trình soạn thảo cộng tác: nhiều cây kim trên một bức tranh thêu' },
  setting: 'interior',
  pins: [
    { nodeId: 'clients', caption: { en: 'the embroiderers, each on her own corner', vi: 'những người thêu, mỗi người một góc tranh' }, at: [64, 300] },
    { nodeId: 'gw', caption: { en: 'the forewoman at the door, who sends each worker to the right frame', vi: 'chị trưởng xưởng ở cửa, đưa từng người tới đúng khung' }, at: [196, 250], showName: false },
    { nodeId: 'coord', caption: { en: 'the wall list of which master keeps which picture', vi: 'tờ danh sách trên tường: thợ cả nào giữ bức nào' }, at: [290, 150], showName: false },
    { nodeId: 'collab', caption: { en: 'the master who keeps the pattern and settles who stitches first', vi: 'người thợ cả giữ mẫu và quyết định ai thêu trước' }, at: [420, 236], showName: false },
    { nodeId: 'log', caption: { en: 'the book of every stitch, in order', vi: 'cuốn sổ ghi từng mũi thêu, theo thứ tự' }, at: [600, 300], showName: false },
    { nodeId: 'snap', caption: { en: 'the apprentice who traces the finished picture onto paper', vi: 'cậu học việc can lại bức tranh đã thêu lên giấy' }, at: [730, 236], showName: false },
    { nodeId: 'store', caption: { en: 'the chest of traced copies', vi: 'cái rương đựng các bản can' }, at: [880, 300], side: 'left', showName: false },
  ],
  calls: [
    { id: 'stitch', from: 'clients', to: 'gw', label: 'ops, presence', d: 'M94,288 C130,264 150,254 170,252' },
    { id: 'who', from: 'gw', to: 'coord', label: 'who owns?', d: 'M206,226 C220,190 240,166 264,156' },
    { id: 'send', from: 'gw', to: 'collab', d: 'M222,252 C290,250 350,244 392,238' },
    { id: 'echo', from: 'collab', to: 'gw', kind: 'return', d: 'M396,262 C340,286 260,284 216,270' },
    { id: 'show', from: 'gw', to: 'clients', kind: 'return', d: 'M172,270 C150,300 120,316 92,316' },
    { id: 'append', from: 'collab', to: 'log', label: 'append', d: 'M446,248 C500,270 540,290 574,298' },
    { id: 'trace', from: 'log', to: 'snap', d: 'M620,280 C650,250 680,238 704,236' },
    { id: 'file', from: 'snap', to: 'store', d: 'M756,240 C800,250 830,270 854,290' },
  ],
  steps: [
    {
      calls: ['stitch', 'who'],
      nodes: ['clients', 'gw', 'coord'],
      at: [120, 170],
      caption: { en: 'A worker arrives with a stitch to make; the forewoman checks the list for the master who holds that picture.', vi: 'Một người đến với mũi thêu định làm; chị trưởng xưởng xem danh sách để biết thợ cả nào giữ bức tranh ấy.' },
    },
    {
      calls: ['send', 'append'],
      nodes: ['gw', 'collab', 'log'],
      at: [520, 170],
      caption: { en: 'The master gives the stitch its turn, adjusts it if two needles met on one spot, and writes it in the book.', vi: 'Thợ cả xếp lượt cho mũi thêu, chỉnh lại nếu hai cây kim gặp nhau ở một chỗ, rồi ghi vào sổ.' },
    },
    {
      calls: ['echo', 'show'],
      nodes: ['collab', 'gw', 'clients'],
      at: [300, 340],
      caption: { en: 'Everyone else at the frame sees the new stitch, and sees each other’s hands moving: presence.', vi: 'Những người khác bên khung thấy mũi thêu mới, và thấy tay nhau đang di chuyển: hiện diện.' },
    },
    {
      calls: ['trace', 'file'],
      nodes: ['log', 'snap', 'store'],
      at: [830, 150],
      caption: { en: 'Now and then the apprentice traces the whole picture, so nobody has to replay every stitch from the first.', vi: 'Thỉnh thoảng cậu học việc can lại cả bức, để không ai phải làm lại từng mũi từ đầu.' },
    },
  ],
  untagged: [],
  Art: function CollaborativeEditorArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <path d="M0,110 L960,110 L960,380 L0,380 Z" fill={TINT.amber} opacity={0.45} />
          <LanternString x0={420} x1={960} y={60} count={4} />
          <GroundBand />
          <Caption x={480} y={424}>{vi ? 'Xưởng thêu' : 'The embroidery workshop'}</Caption>
        </Backdrop>

        {/* The embroiderers */}
        <Part node="clients">
          <Crowd x={64} y={380} count={2} s={0.95} spacing={40} seed={3} pose="work" />
        </Part>

        {/* The forewoman */}
        <Part node="gw">
          <Person x={196} y={380} s={1.15} robe={PIGMENT.red} hat="bun" pose="point" />
        </Part>

        {/* The list of who keeps which picture */}
        <Part node="coord">
          <HangingScroll x={262} y={122} w={60} h={64} lines={4} />
        </Part>

        {/* The master at the frame */}
        <Part node="collab">
          <EmbroideryFrame x={300} y={380} w={170} />
          <Person x={490} y={380} s={1.1} robe={PIGMENT.blueDark} hat="khanXep" pose="reach" flip />
        </Part>

        {/* The book of stitches */}
        <Part node="log">
          <Table x={556} y={380} w={92} h={30} />
          <Ledger x={602} y={346} w={64} h={30} rows={4} />
        </Part>

        {/* The apprentice tracing */}
        <Part node="snap">
          <Person x={730} y={380} s={0.95} robe={PIGMENT.leaf} hat="topknot" pose="work" />
          <rect x={746} y={318} width={40} height={28} fill={PIGMENT.white} stroke={INK} strokeWidth={1.8} transform="rotate(-8 766 332)" />
        </Part>

        {/* The chest of traced copies */}
        <Part node="store">
          <Shelf x={840} y={380} w={90} h={120} rows={2} />
          <Chest x={885} y={380} w={70} h={40} color={PIGMENT.redDark} />
        </Part>
      </>
    )
  },
}

export default collaborativeEditor
