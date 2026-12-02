import { Hall } from '../print/architecture'
import { Person } from '../print/figures'
import { GroundBand, Tree } from '../print/nature'
import { INK, PIGMENT } from '../print/pigments'
import { HangingScroll, Scroll, Table } from '../print/props'
import { Backdrop, Caption, Part } from '../print/structure'
import type { SceneArtProps, TopicPlateDefinition } from '../types'

/** A carved woodblock (mộc bản) standing on a table, `x` its centre and `y` the table top. */
function Woodblock({ x, y, w = 70, h = 90, fresh = false }: { x: number; y: number; w?: number; h?: number; fresh?: boolean }) {
  const left = x - w / 2
  const top = y - h
  return (
    <g>
      <rect x={left} y={top} width={w} height={h} rx={3} fill={PIGMENT.wood} stroke={INK} strokeWidth={2.8} />
      <rect x={left + 7} y={top + 8} width={w - 14} height={h - 16} fill={PIGMENT.amber} stroke={INK} strokeWidth={1.6} />
      {[0, 1, 2, 3].map(c => (
        <g key={c}>
          {[0, 1, 2, 3, 4].map(r => (
            <rect key={r} x={left + 12 + c * ((w - 24) / 4)} y={top + 14 + r * ((h - 28) / 5)} width={(w - 24) / 4 - 5} height={(h - 28) / 5 - 5} fill={INK} opacity={0.7} />
          ))}
        </g>
      ))}
      {fresh && <rect x={left + 12} y={top + 14} width={(w - 24) / 4 - 5} height={(h - 28) / 5 - 5} fill={PIGMENT.red} />}
    </g>
  )
}

const replication: TopicPlateDefinition = {
  slug: 'replication',
  title: { en: 'Replication: the court woodblocks and their prints', vi: 'Nhân bản: mộc bản triều Nguyễn và những bản in' },
  setting: 'dawn',
  pins: [
    { nodeId: 'app', caption: { en: 'the court scholar bringing a correction', vi: 'quan văn mang lời hiệu đính' }, at: [56, 368], showName: false },
    { nodeId: 'primary', caption: { en: 'the carved block, the only place corrections are made', vi: 'bản khắc gốc, nơi duy nhất được sửa' }, at: [220, 250] },
    { nodeId: 'standby', caption: { en: 'a twin block, carved stroke for stroke at the same time', vi: 'bản khắc đôi, khắc từng nét cùng lúc' }, at: [400, 330], showName: false },
    { nodeId: 'replica', caption: { en: 'prints sent out to be read, sometimes a little old', vi: 'bản in gửi đi cho người đọc, có khi hơi cũ' }, at: [640, 236], showName: false },
    { nodeId: 'reports', caption: { en: 'a reader who studies the prints, never the block', vi: 'người đọc xem bản in, không đụng tới bản khắc' }, at: [870, 290], side: 'left' },
  ],
  calls: [
    { id: 'correct', from: 'app', to: 'primary', label: 'writes', d: 'M90,288 C120,236 156,222 188,236' },
    { id: 'twin', from: 'primary', to: 'standby', label: 'synchronous', d: 'M260,280 C300,262 340,268 368,300' },
    { id: 'print', from: 'primary', to: 'replica', label: 'asynchronous', d: 'M250,226 C340,130 520,130 610,206' },
    { id: 'read', from: 'reports', to: 'replica', label: 'reads', d: 'M836,262 C780,236 730,232 690,244' },
  ],
  steps: [
    {
      calls: ['correct'],
      nodes: ['app', 'primary'],
      at: [120, 190],
      caption: { en: 'A correction is carved into the block and nowhere else: the block leads.', vi: 'Lời hiệu đính được khắc vào bản gốc và không ở đâu khác: bản khắc là bản dẫn đầu.' },
    },
    {
      calls: ['twin'],
      nodes: ['primary', 'standby'],
      at: [320, 186],
      caption: { en: 'A twin block is carved stroke for stroke at the same time, so if one is lost the other takes over.', vi: 'Một bản khắc đôi được khắc từng nét cùng lúc, nên mất bản này còn bản kia thay thế.' },
    },
    {
      calls: ['print'],
      nodes: ['primary', 'replica'],
      at: [430, 110],
      caption: { en: 'Prints are pulled later and sent out, so a print taken before a correction still shows the old text.', vi: 'Bản in được in sau rồi gửi đi, nên bản in trước khi sửa vẫn mang chữ cũ.' },
    },
    {
      calls: ['read'],
      nodes: ['reports', 'replica'],
      at: [770, 170],
      caption: { en: 'Readers study the prints and never touch the block: reads go to the replicas.', vi: 'Người đọc xem bản in, không đụng tới bản khắc: việc đọc dồn sang bản sao.' },
    },
  ],
  untagged: [],
  Art: function ReplicationArt({ lang }: SceneArtProps) {
    return (
      <>
        <Backdrop>
          <Hall cx={300} y={170} w={440} h={46} tiers={2} doors={5} glow={false} pale />
          <Tree x={900} y={200} s={0.8} pale />
          <GroundBand />
          <line x1={540} y1={196} x2={760} y2={196} stroke={INK} strokeWidth={1.6} />
          <Caption x={300} y={424}>{lang === 'vi' ? 'Sửa trên bản khắc, đọc trên bản in' : 'Correct the block, read the prints'}</Caption>
        </Backdrop>

        {/* The court scholar */}
        <Part node="app">
          <Person x={56} y={380} s={1.2} robe={PIGMENT.blueDark} hat="official" pose="hold" />
          <Scroll x={56} y={310} w={30} h={22} lines={2} />
        </Part>

        {/* The carved block and its carver */}
        <Part node="primary">
          <Table x={164} y={380} w={110} h={30} />
          <Woodblock x={210} y={341} fresh />
          <Person x={288} y={380} s={1.05} robe={PIGMENT.amber} hat="khanXep" long={false} pose="work" flip />
        </Part>

        {/* The twin block */}
        <Part node="standby">
          <Table x={350} y={380} w={100} h={30} />
          <Woodblock x={400} y={341} fresh />
        </Part>

        {/* Prints drying on the line */}
        <Part node="replica">
          {[0, 1, 2].map(i => (
            <HangingScroll key={i} x={560 + i * 66} y={200} w={50} h={66} lines={3} struck={i === 2 ? undefined : 0} />
          ))}
        </Part>

        {/* The reader */}
        <Part node="reports">
          <Table x={800} y={380} w={80} h={26} />
          <Person x={880} y={380} s={1.15} robe={PIGMENT.green} hat="khanXep" pose="hold" flip />
        </Part>
      </>
    )
  },
}

export default replication
