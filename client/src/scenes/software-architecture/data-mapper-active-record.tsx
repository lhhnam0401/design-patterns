import { Person } from '../print/figures'
import { Paddy } from '../print/nature'
import { INK, PIGMENT, TINT } from '../print/pigments'
import { Table } from '../print/props'
import { Ledger } from '../print/records'
import { Backdrop, Caption, Part } from '../print/structure'
import { Cart } from '../print/vehicles'
import type { PlateDefinition, SceneArtProps, SceneCall } from '../types'

const FEET = 378

/** A small box of index cards, one per family. `x` is its centre, `y` the table. */
function CardBox({ x, y }: { x: number; y: number }) {
  return (
    <g stroke={INK} strokeLinejoin="round">
      {[-12, -4, 4, 12].map((dx, i) => (
        <rect key={dx} x={x + dx - 6} y={y - 34 + (i % 2) * 4} width={12} height={20} fill={i % 2 ? PIGMENT.straw : PIGMENT.white} strokeWidth={1.4} />
      ))}
      <rect x={x - 22} y={y - 18} width={44} height={18} fill={PIGMENT.wood} strokeWidth={2.2} />
    </g>
  )
}

const dataMapperActiveRecord: PlateDefinition<SceneCall> = {
  slug: 'data-mapper-active-record',
  title: { en: 'Data Mapper and Active Record: who writes in the village register', vi: 'Data Mapper và Active Record: ai ghi sổ hộ tịch của làng' },
  setting: 'dawn',
  pins: [
    { nodeId: 'client', caption: { en: 'the village official who needs a family’s details', vi: 'chức sắc trong làng cần thông tin một hộ' }, at: [56, 300] },
    { nodeId: 'active', methods: ['find', 'save'], caption: { en: 'a head of household who writes his own entry, knowing every column', vi: 'chủ hộ tự ghi dòng của mình, biết rõ từng cột' }, at: [300, 190] },
    { nodeId: 'table', methods: ['select', 'write'], caption: { en: 'the register itself: pages and columns', vi: 'chính cuốn sổ: các trang và các cột' }, at: [470, 290], showName: false },
    { nodeId: 'mapper', methods: ['find', 'update'], caption: { en: 'the clerk who copies changes in, with one card per family on the desk', vi: 'thư ký chép thay đổi vào sổ, trên bàn mỗi hộ một tấm thẻ' }, at: [640, 130], side: 'left' },
    { nodeId: 'villager', methods: ['moveTo'], caption: { en: 'a family just living its life, knowing nothing of the register', vi: 'một gia đình cứ sống, chẳng biết gì về sổ sách' }, at: [850, 250], side: 'left' },
  ],
  calls: [
    { id: 'a-find', nodeId: 'active', method: 'find', d: 'M86,290 C150,226 220,206 276,200' },
    { id: 'a-save', nodeId: 'active', method: 'save', d: 'M90,304 C160,262 226,240 282,226' },
    { id: 'a-write', nodeId: 'table', method: 'write', d: 'M332,250 C380,266 420,278 446,286' },
    { id: 'm-find', nodeId: 'mapper', method: 'find', d: 'M90,280 C250,60 500,60 616,116' },
    { id: 'select', nodeId: 'table', method: 'select', d: 'M612,200 C570,240 530,268 498,282' },
    { id: 'move', nodeId: 'villager', method: 'moveTo', d: 'M92,312 C350,400 700,370 836,270' },
    { id: 'update', nodeId: 'mapper', method: 'update', d: 'M88,270 C250,20 560,20 636,104' },
    { id: 'm-write', nodeId: 'table', method: 'write', d: 'M624,220 C584,270 540,302 498,302' },
  ],
  steps: [
    {
      calls: ['a-find', 'a-save', 'a-write'],
      nodes: ['client', 'active', 'table'],
      at: [200, 110],
      caption: { en: 'Active Record: the head of household finds his line and rewrites it himself. Quick, but he must know the register’s layout.', vi: 'Active Record: chủ hộ tự tìm dòng của mình và tự ghi lại. Nhanh, nhưng phải biết sổ kẻ ra sao.' },
    },
    {
      calls: ['m-find', 'select'],
      nodes: ['client', 'mapper', 'table'],
      at: [760, 60],
      caption: { en: 'Data Mapper: the clerk reads the register and keeps one card per family. Asked twice, he looks once.', vi: 'Data Mapper: thư ký đọc sổ và giữ mỗi hộ một tấm thẻ. Hỏi hai lần, ông chỉ tra một lần.' },
    },
    {
      calls: ['move'],
      nodes: ['client', 'villager'],
      at: [620, 380],
      caption: { en: 'The family moves to another hamlet. It just moves; it never opens the register.', vi: 'Gia đình chuyển sang xóm khác. Họ chỉ việc chuyển nhà, không hề mở sổ.' },
    },
    {
      calls: ['update', 'm-write'],
      nodes: ['client', 'mapper', 'table', 'villager'],
      at: [480, 60],
      caption: { en: 'The clerk copies the change into the right columns. If the register changes format, only he must learn it.', vi: 'Thư ký chép thay đổi vào đúng cột. Nếu sổ đổi mẫu, chỉ mình ông phải học lại.' },
    },
  ],
  untagged: [],
  Art: function DataMapperArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <rect x={0} y={378} width={960} height={62} fill={TINT.ground} />
          <line x1={0} y1={379} x2={960} y2={379} stroke={TINT.groundEdge} strokeWidth={3} />
          <Paddy x={760} y={220} w={200} h={50} rows={3} pale />
          <Caption x={230} y={424}>{vi ? 'Làng tự ghi sổ' : 'A village where families write'}</Caption>
          <Caption x={700} y={424}>{vi ? 'Làng có thư ký' : 'A village with a clerk'}</Caption>
        </Backdrop>

        {/* The village official */}
        <Part node="client">
          <Person x={60} y={FEET} s={1.1} robe={PIGMENT.red} pants={PIGMENT.redDark} hat="official" pose="point" />
        </Part>

        {/* A head of household, writing his own line */}
        <Part node="active">
          <Person x={330} y={FEET} s={1.1} robe={PIGMENT.blue} pants={PIGMENT.blueDark} hat="khanXep" pose="reach">
            <line x1={30} y1={-60} x2={42} y2={-74} stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
          </Person>
        </Part>

        {/* The register on a lectern between the two */}
        <Part node="table">
          <Table x={420} y={FEET} w={110} h={50} color={PIGMENT.woodDark} />
          <Ledger x={475} y={FEET - 54} w={90} h={50} rows={5} />
        </Part>

        {/* The clerk with his box of family cards */}
        <Part node="mapper">
          <Table x={560} y={FEET} w={90} h={36} />
          <CardBox x={590} y={FEET - 40} />
          <Person x={660} y={FEET} s={1.1} robe={PIGMENT.green} pants={PIGMENT.greenDark} hat="official" pose="work" flip />
        </Part>

        {/* A family moving house with their cart */}
        <Part node="villager">
          <Cart x={800} y={FEET} w={90} load={PIGMENT.straw} />
          <Person x={880} y={FEET} s={1} robe={PIGMENT.amber} pants={PIGMENT.woodDark} hat="nonLa" pose="hold" long={false} />
          <Person x={920} y={FEET} s={0.7} robe={PIGMENT.pink} pants={PIGMENT.woodDark} hat="none" pose="stand" long={false} />
        </Part>
      </>
    )
  },
}

export default dataMapperActiveRecord
