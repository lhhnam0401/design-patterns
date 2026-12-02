import { Hut } from '../print/architecture'
import { Crowd, Person } from '../print/figures'
import { BlossomTree, GroundBand, LanternString } from '../print/nature'
import { INK, PIGMENT } from '../print/pigments'
import { Lantern, Table } from '../print/props'
import { Ledger } from '../print/records'
import { Backdrop, Caption, Part } from '../print/structure'
import type { SceneArtProps, TopicPlateDefinition } from '../types'

/** A round betrothal tray covered with red cloth, carried on the head. */
function GiftTray() {
  return (
    <g>
      <path d="M-18,-104 Q0,-128 18,-104 Z" fill={PIGMENT.red} stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />
      <rect x={-20} y={-106} width={40} height={6} rx={2} fill={PIGMENT.yellow} stroke={INK} strokeWidth={1.6} />
    </g>
  )
}

const distributedTransactions: TopicPlateDefinition = {
  slug: 'distributed-transactions',
  title: { en: 'Distributed transactions: a marriage agreed stage by stage', vi: 'Giao dịch phân tán: chuyện cưới hỏi qua từng lễ' },
  setting: 'dusk',
  pins: [
    { nodeId: 'client', caption: { en: 'the groom’s family, wanting a wedding', vi: 'nhà trai muốn tổ chức đám cưới' }, at: [56, 368], showName: false },
    { nodeId: 'saga', caption: { en: 'the matchmaker who carries each stage through', vi: 'bà mối lo trọn từng lễ' }, at: [190, 290] },
    { nodeId: 'db', caption: { en: 'the family book noting which stage is done', vi: 'sổ nhà ghi lễ nào đã xong' }, at: [326, 340], showName: false },
    { nodeId: 'pay', caption: { en: 'the betrothal gifts carried on trays', vi: 'lễ vật ăn hỏi bưng trên mâm' }, at: [500, 260], showName: false },
    { nodeId: 'stock', caption: { en: 'the bride’s house, keeping the date free', vi: 'nhà gái giữ ngày lành' }, at: [690, 236], showName: false },
    { nodeId: 'ship', caption: { en: 'the wedding procession, booked last', vi: 'đoàn rước dâu, đặt sau cùng' }, at: [880, 290], side: 'left', showName: false },
  ],
  calls: [
    { id: 'begin', from: 'client', to: 'saga', d: 'M90,288 C112,252 140,246 164,258' },
    { id: 'note', from: 'saga', to: 'db', label: '1. PENDING', d: 'M218,282 C254,266 286,274 302,304' },
    { id: 'gifts', from: 'saga', to: 'pay', label: '2. charge', d: 'M212,246 C300,170 420,166 470,226' },
    { id: 'date', from: 'saga', to: 'stock', label: '3. reserve', d: 'M208,234 C330,110 590,104 666,206' },
    { id: 'procession', from: 'saga', to: 'ship', label: '4. book courier', d: 'M204,222 C340,50 790,44 856,254' },
    { id: 'return-gifts', from: 'saga', to: 'pay', label: 'compensate', d: 'M222,300 C320,350 420,350 470,300' },
  ],
  steps: [
    {
      calls: ['begin', 'note'],
      nodes: ['client', 'saga', 'db'],
      at: [120, 190],
      caption: { en: 'The matchmaker takes on the match and notes in the family book that it has begun.', vi: 'Bà mối nhận lời se duyên và ghi vào sổ nhà rằng việc đã bắt đầu.' },
    },
    {
      calls: ['gifts'],
      nodes: ['saga', 'pay'],
      at: [360, 140],
      caption: { en: 'The engagement, with its trays of gifts, is agreed and celebrated on its own day: one local transaction.', vi: 'Lễ ăn hỏi với các mâm lễ vật được thống nhất và làm trong ngày riêng: một giao dịch cục bộ.' },
    },
    {
      calls: ['date', 'procession'],
      nodes: ['saga', 'stock', 'ship'],
      at: [740, 110],
      caption: { en: 'Then the date is set and the procession booked, each stage settled on its own.', vi: 'Sau đó định ngày và đặt đoàn rước dâu, mỗi lễ xong việc của lễ ấy.' },
    },
    {
      calls: ['return-gifts'],
      nodes: ['saga', 'pay'],
      at: [420, 404],
      caption: { en: 'If plans fall apart, nobody pretends the engagement never happened: the gifts are returned, a compensation.', vi: 'Nếu dở dang, không ai coi như chưa từng ăn hỏi: lễ vật được trả lại, đó là bù trừ.' },
    },
  ],
  untagged: [],
  Art: function DistributedTransactionsArt({ lang }: SceneArtProps) {
    return (
      <>
        <Backdrop>
          <LanternString x0={560} x1={940} y={110} sag={12} count={4} />
          <BlossomTree x={600} y={380} s={0.8} pale />
          <GroundBand />
          <Caption x={300} y={60}>{lang === 'vi' ? 'Dạm ngõ, ăn hỏi, rồi mới cưới' : 'First visit, engagement, then the wedding'}</Caption>
        </Backdrop>

        {/* The groom's family */}
        <Part node="client">
          <Crowd x={56} y={380} count={2} s={1.1} spacing={30} seed={24} />
        </Part>

        {/* The matchmaker */}
        <Part node="saga">
          <Person x={190} y={380} s={1.25} robe={PIGMENT.pink} pants={PIGMENT.redDark} hat="bun" pose="point" />
        </Part>

        {/* The family book */}
        <Part node="db">
          <Table x={290} y={380} w={76} h={26} />
          <Ledger x={328} y={345} w={46} h={26} rows={3} />
        </Part>

        {/* The gift bearers */}
        <Part node="pay">
          {[0, 1, 2].map(i => (
            <Person key={i} x={456 + i * 40} y={380} s={0.95} robe={PIGMENT.red} hat="none" pose="hold">
              <GiftTray />
            </Person>
          ))}
        </Part>

        {/* The bride's house */}
        <Part node="stock">
          <Hut cx={700} y={380} w={130} h={66} wall={PIGMENT.straw} />
          <Lantern x={650} y={290} r={10} cord={8} />
          <Lantern x={750} y={290} r={10} cord={8} />
        </Part>

        {/* The procession, waiting to set off */}
        <Part node="ship">
          <Crowd x={860} y={380} count={3} s={0.95} spacing={28} seed={31} flip />
        </Part>
      </>
    )
  },
}

export default distributedTransactions
