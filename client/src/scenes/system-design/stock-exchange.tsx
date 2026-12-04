import { Gate } from '../print/architecture'
import { Crowd, Person } from '../print/figures'
import { Basket, Stall } from '../print/market'
import { GroundBand, LanternString, Moon, Stars } from '../print/nature'
import { PIGMENT } from '../print/pigments'
import { Table } from '../print/props'
import { Ledger, Tally } from '../print/records'
import { Cart } from '../print/vehicles'
import { Backdrop, Caption, Part } from '../print/structure'
import type { SceneArtProps, TopicPlateDefinition } from '../types'
import { PlankBoard, Slip } from './parts/boards'

const stockExchange: TopicPlateDefinition = {
  slug: 'stock-exchange',
  title: { en: 'Stock exchange: midnight at the Long Biên wholesale market', vi: 'Sàn chứng khoán: nửa đêm ở chợ đầu mối Long Biên' },
  setting: 'night',
  pins: [
    { nodeId: 'brokers', caption: { en: 'traders and buyers with their carts and lists', vi: 'thương lái và người mua, với xe hàng và danh sách' }, at: [60, 300] },
    { nodeId: 'gw', caption: { en: 'the market gate, where each offer is heard and checked', vi: 'cổng chợ, nơi từng lời chào giá được nghe và kiểm tra' }, at: [190, 230], showName: false },
    { nodeId: 'seq', caption: { en: 'the market clerk who gives every offer a number', vi: 'người ghi sổ của chợ đánh số từng lời chào giá' }, at: [320, 250], showName: false },
    { nodeId: 'journal', caption: { en: 'the numbered ledger: who came first, if there is a dispute at dawn', vi: 'cuốn sổ có số thứ tự: ai tới trước, nếu rạng sáng có tranh chấp' }, at: [300, 346], showName: false },
    { nodeId: 'me', caption: { en: 'the stall owner, hearing offers one at a time and closing each deal', vi: 'chủ sạp, nghe lần lượt từng lời chào giá rồi chốt từng thương vụ' }, at: [500, 220], showName: false },
    { nodeId: 'standby', caption: { en: 'his wife, who reads the same ledger and could take over at once', vi: 'người vợ, đọc cùng cuốn sổ và có thể thay ngay' }, at: [560, 330], showName: false },
    { nodeId: 'md', caption: { en: 'the chalk board of prices everyone can see', vi: 'bảng giá viết phấn cho mọi người cùng xem' }, at: [730, 170], showName: false },
    { nodeId: 'reports', caption: { en: 'the boy who runs each confirmed deal back to the buyer', vi: 'cậu bé chạy báo từng thương vụ đã chốt về cho người mua' }, at: [870, 290], side: 'left', showName: false },
  ],
  calls: [
    { id: 'offer', from: 'brokers', to: 'gw', label: 'orders', d: 'M88,290 C120,256 146,238 164,232' },
    { id: 'check', from: 'gw', to: 'seq', d: 'M214,236 C250,244 276,248 294,250' },
    { id: 'write', from: 'seq', to: 'journal', d: 'M330,274 C334,296 328,314 318,326' },
    { id: 'number', from: 'seq', to: 'me', label: 'sequenced', d: 'M344,240 C400,222 440,218 474,220' },
    { id: 'follow', from: 'journal', to: 'standby', d: 'M326,354 C420,372 490,356 534,338' },
    { id: 'chalk', from: 'me', to: 'md', label: 'book updates', d: 'M524,206 C600,170 660,166 704,170' },
    { id: 'fill', from: 'me', to: 'reports', label: 'fills', d: 'M526,232 C660,280 790,300 846,294' },
  ],
  steps: [
    {
      calls: ['offer', 'check'],
      nodes: ['brokers', 'gw', 'seq'],
      at: [150, 140],
      caption: { en: 'Carts of fruit and buyers with lists arrive from midnight; each offer is heard at the gate and checked.', vi: 'Từ nửa đêm, xe hoa quả và người mua cầm danh sách kéo tới; lời chào giá nào cũng được nghe ở cổng và kiểm tra.' },
    },
    {
      calls: ['write', 'number'],
      nodes: ['seq', 'journal', 'me'],
      at: [400, 140],
      caption: { en: 'The clerk numbers each offer and writes it down before the stall hears it: the order is settled once, for good.', vi: 'Người ghi sổ đánh số và chép từng lời chào giá trước khi sạp nghe: thứ tự được chốt một lần, mãi mãi.' },
    },
    {
      calls: ['chalk', 'fill'],
      nodes: ['me', 'md', 'reports'],
      at: [640, 110],
      caption: { en: 'Highest bid first, and at equal price the earlier one: the deal is closed, chalked up and run back to the buyer.', vi: 'Trả giá cao nhất được trước, bằng giá thì ai đến trước được trước: thương vụ được chốt, ghi phấn và báo về người mua.' },
    },
    {
      calls: ['follow'],
      nodes: ['journal', 'standby'],
      at: [440, 400],
      caption: { en: 'His wife follows the same ledger line by line, so if he falls ill the stall never stops.', vi: 'Người vợ theo cùng cuốn sổ từng dòng, nên nếu chủ sạp ốm thì sạp vẫn không dừng.' },
    },
  ],
  untagged: [],
  Art: function StockExchangeArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <Moon x={880} y={56} r={20} />
          <Stars seed={9} count={10} x0={0} x1={800} />
          <LanternString x0={360} x1={960} y={84} count={5} />
          <GroundBand />
          <Caption x={720} y={428}>{vi ? 'Chợ đêm' : 'The night market'}</Caption>
        </Backdrop>

        {/* Traders with their carts */}
        <Part node="brokers">
          <Cart x={60} y={380} w={80} load={PIGMENT.yellow} />
          <Crowd x={60} y={380} count={2} s={0.85} spacing={36} seed={3} />
        </Part>

        {/* The market gate */}
        <Part node="gw">
          <Gate cx={190} y={380} w={110} h={100} />
        </Part>

        {/* The numbering clerk */}
        <Part node="seq">
          <Person x={330} y={340} s={0.9} robe={PIGMENT.blueDark} hat="official" pose="hold" />
          <Tally x={350} y={300} w={14} h={26} color={PIGMENT.yellow} />
        </Part>

        {/* The numbered ledger */}
        <Part node="journal">
          <Table x={262} y={380} w={80} h={22} />
          <Ledger x={300} y={358} w={56} h={22} rows={3} />
        </Part>

        {/* The stall owner */}
        <Part node="me">
          <Stall x={490} y={380} w={130} h={120} awning={PIGMENT.red}>
            <Basket x={456} y={346} w={40} fill={PIGMENT.yellow} />
            <Basket x={500} y={346} w={36} fill={PIGMENT.leaf} />
          </Stall>
          <Person x={530} y={336} s={0.75} robe={PIGMENT.amber} hat="khanXep" pose="point" />
        </Part>

        {/* His wife, the standby */}
        <Part node="standby">
          <Person x={590} y={380} s={0.9} robe={PIGMENT.pink} hat="bun" pose="hold" flip />
        </Part>

        {/* The chalk price board */}
        <Part node="md">
          <PlankBoard x={730} y={380} w={140} h={110} legs={80}>
            {[0, 1, 2, 3].map(i => (
              <g key={i}>
                <line x1={676} y1={210 + i * 20} x2={720} y2={210 + i * 20} stroke={PIGMENT.white} strokeWidth={2} strokeLinecap="round" />
                <line x1={740} y1={210 + i * 20} x2={740 + (4 - i) * 8} y2={210 + i * 20} stroke={PIGMENT.yellow} strokeWidth={2.4} strokeLinecap="round" />
              </g>
            ))}
          </PlankBoard>
        </Part>

        {/* The runner with the deal slip */}
        <Part node="reports">
          <Person x={870} y={380} s={0.85} robe={PIGMENT.leaf} hat="topknot" pose="hold" flip />
          <Slip x={870} y={330} />
        </Part>
      </>
    )
  },
}

export default stockExchange
