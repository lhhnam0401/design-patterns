import { Hall, Hut } from '../print/architecture'
import { Person } from '../print/figures'
import { GroundBand, Hills, Path, Sun } from '../print/nature'
import { INK, PIGMENT, TINT } from '../print/pigments'
import { Table } from '../print/props'
import { Dispatch, Ledger } from '../print/records'
import { Backdrop, Caption, Part } from '../print/structure'
import type { SceneArtProps, TopicPlateDefinition } from '../types'

/** A mailbox on a post at the gate, `x` the post and `y` the ground. */
function GateMailbox({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 4} y={y - 90} width={8} height={90} fill={PIGMENT.woodDark} stroke={INK} strokeWidth={2} />
      <rect x={x - 22} y={y - 124} width={44} height={36} rx={3} fill={PIGMENT.green} stroke={INK} strokeWidth={2.6} />
      <rect x={x - 12} y={y - 112} width={24} height={4} fill={INK} />
      <path d={`M${x - 26},${y - 124} L${x},${y - 138} L${x + 26},${y - 124} Z`} fill={PIGMENT.tile} stroke={INK} strokeWidth={2} />
    </g>
  )
}

const outboxCdc: TopicPlateDefinition = {
  slug: 'outbox-cdc',
  title: { en: 'Outbox and CDC: the mailbox at the gate', vi: 'Outbox và CDC: hòm thư ở cổng nhà' },
  setting: 'dawn',
  pins: [
    { nodeId: 'api', caption: { en: 'the letter writer, who does not stop work to run to the post office', vi: 'người viết thư, không bỏ dở việc để chạy ra bưu điện' }, at: [96, 260], showName: false },
    { nodeId: 'db', caption: { en: 'the family book and the mailbox, filled in one act', vi: 'sổ gia đình và hòm thư, ghi và bỏ trong cùng một việc' }, at: [250, 220], showName: false },
    { nodeId: 'cdc', caption: { en: 'the postman on his round, who empties the box', vi: 'bác đưa thư đi vòng qua, lấy hết thư trong hòm' }, at: [420, 260], showName: false },
    { nodeId: 'kafka', caption: { en: 'the post office, sorting letters for every relative', vi: 'bưu điện, chia thư cho từng nhà họ hàng' }, at: [590, 190], showName: false },
    { nodeId: 'billing', caption: { en: 'an uncle who remembers which letters he has already read', vi: 'người chú nhớ lá thư nào mình đã đọc' }, at: [770, 210], showName: false },
    { nodeId: 'shipping', caption: { en: 'a cousin who does the same', vi: 'người em họ cũng làm như vậy' }, at: [880, 310], side: 'left', showName: false },
  ],
  calls: [
    { id: 'commit', from: 'api', to: 'db', label: 'COMMIT', d: 'M120,248 C160,226 196,220 224,220' },
    { id: 'round', from: 'db', to: 'cdc', label: 'log', d: 'M274,230 C320,246 360,256 394,258' },
    { id: 'post', from: 'cdc', to: 'kafka', label: 'publish', d: 'M440,244 C490,210 530,196 564,192' },
    { id: 'uncle', from: 'kafka', to: 'billing', d: 'M616,188 C680,186 720,196 744,206' },
    { id: 'cousin', from: 'kafka', to: 'shipping', d: 'M606,214 C680,280 790,306 854,310' },
    { id: 'again', from: 'kafka', to: 'shipping', d: 'M600,220 C640,330 790,350 858,328' },
  ],
  steps: [
    {
      calls: ['commit'],
      nodes: ['api', 'db'],
      at: [150, 160],
      caption: { en: 'The writer notes the news in the family book and drops the letter in the gate box in one act: they can never disagree.', vi: 'Người viết ghi tin vào sổ gia đình và bỏ thư vào hòm ở cổng trong cùng một việc: hai thứ không thể lệch nhau.' },
    },
    {
      calls: ['round', 'post'],
      nodes: ['db', 'cdc', 'kafka'],
      at: [420, 150],
      caption: { en: 'The postman comes by on his own round, empties the box and carries everything on to the post office.', vi: 'Bác đưa thư tự đi vòng qua, lấy hết thư trong hòm rồi mang tới bưu điện.' },
    },
    {
      calls: ['uncle', 'cousin', 'again'],
      nodes: ['kafka', 'billing', 'shipping'],
      at: [740, 380],
      caption: { en: 'Unsure whether he took a letter, the postman takes it again; relatives spot one already read and ignore it.', vi: 'Không chắc đã lấy lá thư nào chưa, bác lấy lại; họ hàng nhận ra lá thư đã đọc rồi và bỏ qua: bên nhận lũy đẳng.' },
    },
  ],
  untagged: [],
  Art: function OutboxCdcArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <Sun x={880} y={60} r={22} />
          <Hills y={220} amp={22} seed={46} step={100} />
          <GroundBand />
          <Path points={[[200, 394], [480, 388], [960, 396]]} width={14} />
          <Caption x={480} y={424}>{vi ? 'Thư nhà' : 'Letters home'}</Caption>
        </Backdrop>

        {/* The letter writer at home */}
        <Part node="api">
          <Hut cx={60} y={380} w={110} h={66} wall={TINT.yellow} />
          <Table x={70} y={380} w={60} h={20} />
          <Person x={110} y={380} s={1} robe={PIGMENT.blue} hat="bun" pose="work" />
        </Part>

        {/* The family book and the gate mailbox */}
        <Part node="db">
          <GateMailbox x={250} y={380} />
          <Ledger x={200} y={358} w={40} h={20} rows={2} />
          <Dispatch x={250} y={238} w={22} h={14} rotate={-20} />
        </Part>

        {/* The postman */}
        <Part node="cdc">
          <Person x={420} y={380} s={1.1} robe={PIGMENT.green} hat="helmet" hatColor={PIGMENT.greenDark} pose="hold" />
          <rect x={432} y={320} width={26} height={22} rx={3} fill={PIGMENT.amberDark} stroke={INK} strokeWidth={2} />
        </Part>

        {/* The post office */}
        <Part node="kafka">
          <Hall cx={590} y={380} w={140} h={60} doors={3} wall={PIGMENT.yellow} />
        </Part>

        {/* The relatives */}
        <Part node="billing">
          <Hut cx={770} y={300} w={90} h={50} />
          <Person x={730} y={330} s={0.8} robe={PIGMENT.amber} hat="khanXep" pose="hold" />
        </Part>
        <Part node="shipping">
          <Person x={880} y={380} s={1.05} robe={PIGMENT.red} hat="nonLa" pose="hold" flip>
            <Dispatch x={0} y={-58} w={24} h={16} />
          </Person>
        </Part>
      </>
    )
  },
}

export default outboxCdc
