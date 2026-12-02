import { Hall } from '../print/architecture'
import { Person } from '../print/figures'
import { GroundBand, Tree } from '../print/nature'
import { INK, PAPER_LIGHT, PIGMENT } from '../print/pigments'
import { Table } from '../print/props'
import { Chest, CoinStack, Ledger, SealMark, SealStamp } from '../print/records'
import { Backdrop, Caption, Part } from '../print/structure'
import { Cart } from '../print/vehicles'
import type { SceneArtProps, TopicPlateDefinition } from '../types'

/** A tax receipt stamped with the official seal, held up in the hand. */
function Receipt() {
  return (
    <g>
      <rect x={26} y={-90} width={26} height={34} fill={PAPER_LIGHT} stroke={INK} strokeWidth={1.8} />
      <line x1={30} y1={-82} x2={46} y2={-82} stroke={INK} strokeWidth={1.4} />
      <line x1={30} y1={-76} x2={44} y2={-76} stroke={INK} strokeWidth={1.4} />
      <SealMark x={42} y={-64} size={8} />
    </g>
  )
}

const idempotency: TopicPlateDefinition = {
  slug: 'idempotency',
  title: { en: 'Idempotency: the stamped tax receipt', vi: 'Tính lũy đẳng: biên lai thuế đóng triện' },
  setting: 'dawn',
  pins: [
    { nodeId: 'app', caption: { en: 'a villager, unsure whether she has paid', vi: 'người dân không chắc mình đã nộp chưa' }, at: [56, 368], showName: false },
    { nodeId: 'api', caption: { en: 'the tax clerk with the official seal', vi: 'thư lại thu thuế cầm triện' }, at: [210, 290] },
    { nodeId: 'keys', caption: { en: 'the register of every receipt number issued', vi: 'sổ ghi mọi số biên lai đã cấp' }, at: [360, 340], showName: false },
    { nodeId: 'ledger', caption: { en: 'the tax chest, paid into once', vi: 'hòm thuế, chỉ nộp một lần' }, at: [540, 300], showName: false },
    { nodeId: 'card', caption: { en: 'the provincial treasury the money is sent to', vi: 'kho bạc tỉnh, nơi tiền được gửi lên' }, at: [850, 236], side: 'left', showName: false },
  ],
  calls: [
    { id: 'pay', from: 'app', to: 'api', label: 'POST + key', d: 'M90,288 C116,252 150,246 178,258' },
    { id: 'check', from: 'api', to: 'keys', label: 'seen this key?', d: 'M240,284 C276,270 316,278 338,306' },
    { id: 'record', from: 'api', to: 'ledger', label: 'same transaction', d: 'M236,250 C330,180 460,186 514,262' },
    { id: 'send', from: 'api', to: 'card', label: 'charge once', d: 'M230,232 C380,90 720,84 820,206' },
  ],
  steps: [
    {
      calls: ['pay', 'check'],
      nodes: ['app', 'api', 'keys'],
      at: [130, 190],
      caption: { en: 'The villager brings her tax and a receipt number; the clerk first checks whether that number was already issued.', vi: 'Người dân mang tiền thuế kèm số biên lai; thư lại tra xem số ấy đã cấp chưa.' },
    },
    {
      calls: ['record', 'send'],
      nodes: ['api', 'ledger', 'card'],
      at: [420, 130],
      caption: { en: 'A new number: the money goes in the chest, the receipt is stamped, and the province is paid once.', vi: 'Số mới: tiền vào hòm thuế, biên lai được đóng triện, và nộp lên tỉnh đúng một lần.' },
    },
    {
      calls: ['pay', 'check'],
      nodes: ['app', 'api', 'keys'],
      at: [300, 200],
      caption: { en: 'She comes back with the same stamped receipt: the clerk finds it in the register and does not collect again.', vi: 'Người dân quay lại với biên lai đã đóng triện: thư lại thấy trong sổ và không thu lần nữa.' },
    },
  ],
  untagged: [],
  Art: function IdempotencyArt({ lang }: SceneArtProps) {
    return (
      <>
        <Backdrop>
          <Hall cx={300} y={250} w={420} h={50} doors={5} glow={false} pale />
          <Tree x={680} y={330} s={0.9} pale />
          <GroundBand />
          <Caption x={300} y={424}>{lang === 'vi' ? 'Có triện thì không thu lại' : 'A stamped receipt is never paid twice'}</Caption>
        </Backdrop>

        {/* The villager with her receipt */}
        <Part node="app">
          <Person x={56} y={380} s={1.15} robe={PIGMENT.leaf} hat="nonLa" long={false} pose="reach">
            <Receipt />
          </Person>
        </Part>

        {/* The clerk and his seal */}
        <Part node="api">
          <Person x={210} y={380} s={1.2} robe={PIGMENT.blueDark} hat="khanXep" pose="hold" />
          <SealStamp x={244} y={340} s={0.7} />
        </Part>

        {/* The register of receipts */}
        <Part node="keys">
          <Table x={318} y={380} w={84} h={26} />
          <Ledger x={360} y={345} w={52} h={28} rows={4} struck={1} />
        </Part>

        {/* The tax chest */}
        <Part node="ledger">
          <Chest x={540} y={380} w={90} h={52} />
          <CoinStack x={594} y={380} count={5} />
        </Part>

        {/* The provincial treasury */}
        <Part node="card">
          <Hall cx={850} y={380} w={160} h={56} tiers={2} doors={3} glow={false} />
          <Cart x={730} y={380} w={74} load={PIGMENT.yellow} />
        </Part>
      </>
    )
  },
}

export default idempotency
