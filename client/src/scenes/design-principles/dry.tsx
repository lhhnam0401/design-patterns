import { Person } from '../print/figures'
import { Basket, Stall } from '../print/market'
import { GroundBand, LanternString } from '../print/nature'
import { INK, PIGMENT, TINT } from '../print/pigments'
import { Scroll, Table } from '../print/props'
import { Abacus, Ledger, Stele } from '../print/records'
import { Backdrop, Caption, Part } from '../print/structure'
import type { PlateDefinition, SceneArtProps, SceneCall } from '../types'

const FEET = 378

const dry: PlateDefinition<SceneCall> = {
  slug: 'dry',
  title: { en: 'DRY: one written book, not a tale told twice', vi: 'DRY: một cuốn sách viết sẵn, không phải chuyện kể hai lần' },
  setting: 'dawn',
  pins: [
    { nodeId: 'client', caption: { en: 'a trader settling up at the market office', vi: 'người buôn đến tính tiền ở ban quản lý chợ' }, at: [70, 230] },
    { nodeId: 'invoice', methods: ['total'], caption: { en: 'writes one trader’s bill, fee included', vi: 'viết hóa đơn cho một người, có cả phí chợ' }, at: [290, 190] },
    { nodeId: 'fee', methods: ['feeFor'], caption: { en: 'the one written book: the rate and the rule live here alone', vi: 'cuốn sách duy nhất: mức phí và quy tắc chỉ nằm ở đây' }, at: [520, 260] },
    { nodeId: 'report', methods: ['feesCollected'], caption: { en: 'adds up the day’s fees for the market board', vi: 'cộng phí cả ngày để báo ban quản lý' }, at: [800, 190], side: 'left' },
  ],
  calls: [
    { id: 'total', nodeId: 'invoice', method: 'total', d: 'M108,300 C160,280 210,280 248,296' },
    { id: 'fee-invoice', nodeId: 'fee', method: 'feeFor', d: 'M370,346 C410,362 446,362 476,346' },
    { id: 'collected', nodeId: 'report', method: 'feesCollected', d: 'M92,216 C220,70 640,70 720,250' },
    { id: 'fee-report', nodeId: 'fee', method: 'feeFor', d: 'M690,346 C650,362 610,362 572,346' },
  ],
  steps: [
    {
      calls: ['total'],
      nodes: ['client', 'invoice'],
      at: [180, 150],
      caption: { en: 'A trader sells 200k of goods and asks for an invoice.', vi: 'Một người buôn bán được 200 nghìn và xin hóa đơn.' },
    },
    {
      calls: ['fee-invoice'],
      nodes: ['invoice', 'fee'],
      at: [400, 290],
      caption: { en: 'The clerk does not keep the rate in her head; she looks it up in the book: 8%, so 216k.', vi: 'Người viết hóa đơn không tự nhớ mức phí; cô tra trong sách: 8%, thành 216 nghìn.' },
    },
    {
      calls: ['collected'],
      nodes: ['client', 'report'],
      at: [650, 130],
      caption: { en: 'At closing, the day’s report adds up the fees on 200k and 150k of sales.', vi: 'Cuối buổi, báo cáo ngày cộng phí trên hai khoản 200 và 150 nghìn.' },
    },
    {
      calls: ['fee-report'],
      nodes: ['report', 'fee'],
      at: [640, 320],
      caption: { en: 'It reads the same book, so when the rate changes both answers change together.', vi: 'Nó đọc cùng một cuốn sách, nên khi mức phí đổi thì cả hai câu trả lời cùng đổi.' },
    },
  ],
  untagged: [],
  Art: function DryArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <Stall x={140} y={FEET} w={120} h={110} pale />
          <LanternString x0={220} x1={900} y={110} sag={14} count={6} />
          <GroundBand />
          <Caption x={520} y={424}>{vi ? 'Ban quản lý chợ' : 'The market office'}</Caption>
        </Backdrop>

        {/* The trader with her basket of goods */}
        <Part node="client">
          <Person x={70} y={FEET} s={1.2} robe={PIGMENT.amber} pants={PIGMENT.woodDark} hat="nonLa" pose="reach" long={false} />
          <Basket x={30} y={FEET} w={40} fill={PIGMENT.leaf} />
        </Part>

        {/* The invoice clerk at her low table */}
        <Part node="invoice">
          <Table x={250} y={FEET} w={110} h={34} />
          <Scroll x={270} y={FEET - 74} w={48} h={34} lines={3} seal />
          <Person x={360} y={FEET} s={1.1} robe={PIGMENT.blue} pants={PIGMENT.blueDark} hat="bun" pose="work" flip />
        </Part>

        {/* The one written book of the rule, on a stele everyone reads from */}
        <Part node="fee">
          <Stele x={524} y={FEET} w={70} h={110} lines={4} />
          <path d="M498,250 L550,250 L550,264 L498,264 Z" fill={TINT.red} stroke={INK} strokeWidth={1.6} />
        </Part>

        {/* The report keeper with ledger and abacus */}
        <Part node="report">
          <Person x={700} y={FEET} s={1.1} robe={PIGMENT.green} pants={PIGMENT.woodDark} hat="khanXep" pose="work" />
          <Table x={730} y={FEET} w={160} h={34} />
          <Ledger x={780} y={FEET - 40} w={70} h={40} rows={4} />
          <Abacus x={826} y={FEET - 38} w={60} h={40} />
        </Part>
      </>
    )
  },
}

export default dry
