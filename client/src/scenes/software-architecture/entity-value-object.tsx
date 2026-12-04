import { Person } from '../print/figures'
import { Hills, Paddy } from '../print/nature'
import { INK, PIGMENT, TINT } from '../print/pigments'
import { Table } from '../print/props'
import { SealStamp } from '../print/records'
import { Backdrop, Caption, Part } from '../print/structure'
import type { PlateDefinition, SceneArtProps, SceneCall } from '../types'

const FEET = 378

/** A red land-use certificate (sổ đỏ), lying open. `x` is its centre, `y` the table. */
function RedBook({ x, y, w = 70 }: { x: number; y: number; w?: number }) {
  return (
    <g stroke={INK} strokeLinejoin="round">
      <path d={`M${x - w / 2},${y} L${x - w / 2 + 6},${y - 30} L${x},${y - 26} L${x + w / 2 - 6},${y - 30} L${x + w / 2},${y} L${x},${y - 4} Z`} fill={PIGMENT.red} strokeWidth={2.4} />
      <path d={`M${x - w / 2 + 8},${y - 6} L${x - w / 2 + 12},${y - 26} L${x - 3},${y - 23} L${x - 3},${y - 6} Z`} fill={PIGMENT.white} strokeWidth={1.4} />
      <path d={`M${x + 3},${y - 6} L${x + 3},${y - 23} L${x + w / 2 - 12},${y - 26} L${x + w / 2 - 8},${y - 6} Z`} fill={PIGMENT.white} strokeWidth={1.4} />
      <circle cx={x + w / 4 - 2} cy={y - 15} r={4.5} fill={PIGMENT.red} strokeWidth={1} />
    </g>
  )
}

/** A small fan of 500,000 đồng notes. `x, y` is the bottom centre. */
function Notes({ x, y, count = 3 }: { x: number; y: number; count?: number }) {
  return (
    <g stroke={INK} strokeLinejoin="round">
      {Array.from({ length: count }, (_, i) => (
        <g key={i} transform={`rotate(${(i - (count - 1) / 2) * 12} ${x} ${y})`}>
          <rect x={x - 26} y={y - 22} width={52} height={22} rx={2} fill={PIGMENT.blue} strokeWidth={1.8} />
          <circle cx={x + 12} cy={y - 11} r={6} fill={TINT.blue} strokeWidth={1.2} />
          <line x1={x - 20} y1={y - 15} x2={x - 2} y2={y - 15} stroke={PIGMENT.white} strokeWidth={1.6} />
        </g>
      ))}
    </g>
  )
}

const entityValueObject: PlateDefinition<SceneCall> = {
  slug: 'entity-value-object',
  title: { en: 'Entity and value object: the red book and the banknotes', vi: 'Entity và value object: sổ đỏ và tờ bạc' },
  setting: 'dawn',
  pins: [
    { nodeId: 'client', caption: { en: 'the land officer handling a sale', vi: 'cán bộ địa chính lo việc mua bán' }, at: [56, 300] },
    { nodeId: 'cert', methods: ['transferTo', 'sameAs'], caption: { en: 'the red book: its number names it for life, whoever owns the land', vi: 'sổ đỏ: số sổ gắn với nó suốt đời, ai giữ đất cũng vậy' }, at: [320, 190] },
    { nodeId: 'money', methods: ['add'], caption: { en: 'banknotes: any 500,000 note is as good as another', vi: 'tờ bạc: tờ 500.000 nào cũng như tờ nào' }, at: [520, 300] },
    { nodeId: 'address', caption: { en: 'the plot’s hamlet and number, a value written on the book', vi: 'tên xóm và số thửa, một giá trị ghi trên sổ' }, at: [800, 130], side: 'left' },
  ],
  calls: [
    { id: 'add', nodeId: 'money', method: 'add', d: 'M90,304 C250,364 420,344 494,312' },
    { id: 'transfer', nodeId: 'cert', method: 'transferTo', d: 'M86,284 C150,222 230,202 292,198' },
    { id: 'same', nodeId: 'cert', method: 'sameAs', d: 'M90,270 C150,172 230,152 296,168' },
  ],
  steps: [
    {
      calls: ['add'],
      nodes: ['client', 'money'],
      at: [260, 390],
      caption: { en: 'The price is counted out in notes. Swap one note for another of the same value and nobody minds.', vi: 'Tiền được đếm bằng các tờ bạc. Đổi tờ này lấy tờ khác cùng mệnh giá cũng chẳng ai bận tâm.' },
    },
    {
      calls: ['transfer'],
      nodes: ['client', 'cert', 'money', 'address'],
      at: [180, 120],
      caption: { en: 'The land is sold. A new owner is written in and the price recorded, yet it is still the same red book.', vi: 'Đất được bán. Tên chủ mới được ghi vào, giá tiền được ghi lại, nhưng vẫn là cuốn sổ đỏ ấy.' },
    },
    {
      calls: ['same'],
      nodes: ['client', 'cert'],
      at: [480, 100],
      caption: { en: 'Two neighbouring books with the same owner and area are still two books: only the number tells them apart.', vi: 'Hai cuốn sổ của hai thửa liền kề, cùng chủ, cùng diện tích, vẫn là hai cuốn: chỉ số sổ phân biệt chúng.' },
    },
  ],
  untagged: [],
  Art: function EntityValueObjectArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <Hills y={230} amp={22} seed={31} step={100} color={TINT.green} />
          <rect x={0} y={150} width={640} height={230} fill={TINT.amber} opacity={0.5} />
          <rect x={632} y={150} width={14} height={230} fill={TINT.red} stroke={INK} strokeOpacity={0.5} strokeWidth={1.6} />
          <rect x={0} y={378} width={960} height={62} fill={TINT.ground} />
          <line x1={0} y1={379} x2={960} y2={379} stroke={TINT.groundEdge} strokeWidth={3} />
          <Caption x={320} y={424}>{vi ? 'Phòng địa chính xã' : 'The commune land office'}</Caption>
          <Caption x={800} y={424}>{vi ? 'Thửa ruộng' : 'The plot of land'}</Caption>
        </Backdrop>

        {/* The land officer */}
        <Part node="client">
          <Person x={60} y={FEET} s={1.1} robe={PIGMENT.green} pants={PIGMENT.greenDark} hat="official" pose="point" />
        </Part>

        {/* Two red books on the table: same owner, same area, two certificates */}
        <Part node="cert">
          <Table x={230} y={FEET} w={170} h={40} />
          <RedBook x={280} y={FEET - 44} />
          <RedBook x={360} y={FEET - 44} w={60} />
          <SealStamp x={250} y={FEET - 44} s={0.8} />
        </Part>

        {/* The buyer counting out notes */}
        <Part node="money">
          <Table x={460} y={FEET} w={110} h={34} color={PIGMENT.woodDark} />
          <Notes x={492} y={FEET - 38} />
          <Notes x={540} y={FEET - 38} count={2} />
          <Person x={600} y={FEET} s={1.05} robe={PIGMENT.amber} pants={PIGMENT.woodDark} hat="nonLa" pose="reach" flip />
        </Part>

        {/* The plot itself, with its numbered stake */}
        <Part node="address">
          <Paddy x={680} y={310} w={260} h={60} rows={4} />
          <line x1={800} y1={FEET} x2={800} y2={262} stroke={PIGMENT.woodDark} strokeWidth={5} strokeLinecap="round" />
          <rect x={782} y={244} width={36} height={24} fill={PIGMENT.white} stroke={INK} strokeWidth={1.8} />
          <line x1={788} y1={252} x2={812} y2={252} stroke={INK} strokeWidth={1.4} />
          <line x1={788} y1={260} x2={806} y2={260} stroke={INK} strokeWidth={1.4} />
        </Part>
      </>
    )
  },
}

export default entityValueObject
