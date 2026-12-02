import { Hall } from '../print/architecture'
import { Person } from '../print/figures'
import { Stall } from '../print/market'
import { BlossomBranch, GroundBand } from '../print/nature'
import { PIGMENT } from '../print/pigments'
import { Table } from '../print/props'
import { CoinStack, Ledger, RedEnvelope, SealMark } from '../print/records'
import { Backdrop, Caption, Part } from '../print/structure'
import type { SceneArtProps, TopicPlateDefinition } from '../types'

const paymentSystem: TopicPlateDefinition = {
  slug: 'payment-system',
  title: { en: 'Payment system: lucky money and the savings-group book', vi: 'Hệ thống thanh toán: lì xì và sổ hụi' },
  setting: 'interior',
  pins: [
    { nodeId: 'app', caption: { en: 'grandmother with red envelopes', vi: 'bà cầm những phong bao lì xì' }, at: [56, 368], showName: false },
    { nodeId: 'gateway', caption: { en: 'the doorway where each envelope is numbered', vi: 'cửa nhà, nơi mỗi phong bao được ghi số' }, at: [180, 236], showName: false },
    { nodeId: 'payments', caption: { en: 'the organiser who handles every payment', vi: 'chủ hụi lo mọi khoản thu chi' }, at: [300, 300], showName: false },
    { nodeId: 'ledger', caption: { en: 'the writer who enters both sides of every move', vi: 'người ghi cả hai vế của mỗi khoản' }, at: [430, 300], showName: false },
    { nodeId: 'ledgerDb', caption: { en: 'the book that must always balance', vi: 'cuốn sổ luôn phải cân' }, at: [560, 340], showName: false },
    { nodeId: 'recon', caption: { en: 'members checking the book at each meeting', vi: 'các thành viên đối chiếu sổ mỗi kỳ họp' }, at: [700, 300], showName: false },
    { nodeId: 'provider', caption: { en: 'the goldsmith’s shop that holds the money', vi: 'tiệm vàng giữ tiền' }, at: [880, 236], side: 'left' },
  ],
  calls: [
    { id: 'give', from: 'app', to: 'gateway', label: 'POST + key', d: 'M88,286 C110,250 136,236 156,236' },
    { id: 'hand', from: 'gateway', to: 'payments', d: 'M206,252 C240,256 264,266 280,280' },
    { id: 'post', from: 'payments', to: 'ledger', label: 'post transfer', d: 'M326,286 C360,272 390,272 408,284' },
    { id: 'write', from: 'ledger', to: 'ledgerDb', label: 'one transaction', d: 'M454,306 C490,308 520,316 538,326' },
    { id: 'deposit', from: 'payments', to: 'provider', d: 'M318,262 C440,140 740,130 852,210' },
    { id: 'confirm', from: 'provider', to: 'payments', label: 'signed webhook', kind: 'return', d: 'M856,256 C700,210 460,200 330,276' },
    { id: 'check-book', from: 'recon', to: 'ledgerDb', d: 'M676,320 C640,330 610,336 586,340' },
    { id: 'check-shop', from: 'recon', to: 'provider', label: 'settlement files', d: 'M722,278 C770,240 810,232 852,240' },
  ],
  steps: [
    {
      calls: ['give', 'hand'],
      nodes: ['app', 'gateway', 'payments'],
      at: [96, 160],
      caption: { en: 'Each envelope gets a number at the door, so the same gift handed in twice is counted once.', vi: 'Mỗi phong bao được ghi số ở cửa, nên một món quà đưa hai lần vẫn chỉ tính một.' },
    },
    {
      calls: ['post', 'write'],
      nodes: ['payments', 'ledger', 'ledgerDb'],
      at: [496, 206],
      caption: { en: 'Every envelope given is an envelope received: both lines go in the book together, and the total is always zero.', vi: 'Phong bao trao đi là phong bao được nhận: hai dòng ghi vào sổ cùng lúc, và tổng luôn bằng không.' },
    },
    {
      calls: ['deposit', 'confirm'],
      nodes: ['payments', 'provider'],
      at: [600, 130],
      caption: { en: 'The money goes to the goldsmith, who sends back a stamped note confirming it arrived.', vi: 'Tiền được gửi ở tiệm vàng, tiệm gửi lại giấy có đóng dấu xác nhận đã nhận.' },
    },
    {
      calls: ['check-book', 'check-shop'],
      nodes: ['recon', 'ledgerDb', 'provider'],
      at: [790, 340],
      caption: { en: 'At each meeting members check the book against the shop’s records; a mistake gets a correcting line, never an eraser.', vi: 'Mỗi kỳ họp, các thành viên đối chiếu sổ với tiệm; sai thì thêm dòng sửa, không bao giờ tẩy xóa.' },
    },
  ],
  untagged: [],
  Art: function PaymentSystemArt({ lang }: SceneArtProps) {
    return (
      <>
        <Backdrop>
          <BlossomBranch x={20} y={40} s={0.9} />
          <Hall cx={300} y={170} w={440} h={40} doors={5} glow={false} pale />
          <GroundBand />
          <Caption x={480} y={424}>{lang === 'vi' ? 'Trao đi bao nhiêu, nhận về bấy nhiêu' : 'What one pocket gives, another receives'}</Caption>
        </Backdrop>

        <Part node="app">
          <Person x={56} y={380} s={1.1} robe={PIGMENT.redDark} hat="bun" pose="reach">
            <g transform="translate(34,-62)">
              <RedEnvelope x={0} y={0} s={0.7} rotate={-10} />
            </g>
          </Person>
        </Part>
        <Part node="gateway">
          <rect x={150} y={250} width={60} height={130} fill={PIGMENT.woodDark} stroke="none" opacity={0.15} />
          <path d="M146,380 L146,250 L214,250 L214,380" fill="none" stroke={PIGMENT.redDark} strokeWidth={10} />
          <SealMark x={180} y={270} size={14} />
        </Part>
        <Part node="payments">
          <Person x={300} y={380} s={1.15} robe={PIGMENT.blue} hat="bun" pose="hold" />
        </Part>
        <Part node="ledger">
          <Person x={430} y={380} s={1.05} robe={PIGMENT.amber} hat="khanXep" pose="work" />
        </Part>
        <Part node="ledgerDb">
          <Table x={510} y={380} w={100} h={28} />
          <Ledger x={560} y={343} w={64} h={34} rows={5} struck={3} />
        </Part>
        <Part node="recon">
          <Person x={680} y={380} s={1.0} robe={PIGMENT.green} hat="nonLa" pose="point" flip />
          <Person x={720} y={380} s={0.95} robe={PIGMENT.leaf} hat="bun" pose="hold" flip />
        </Part>
        <Part node="provider">
          <Stall x={870} y={380} w={130} h={110} awning={PIGMENT.yellowDark}>
            <CoinStack x={846} y={346} count={5} />
            <CoinStack x={880} y={346} count={3} />
          </Stall>
        </Part>
      </>
    )
  },
}

export default paymentSystem
