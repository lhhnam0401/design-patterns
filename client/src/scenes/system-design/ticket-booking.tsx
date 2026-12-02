import { Gate, Hut } from '../print/architecture'
import { Crowd, Person } from '../print/figures'
import { GroundBand, LanternString } from '../print/nature'
import { INK, PAPER_LIGHT, PIGMENT } from '../print/pigments'
import { Table } from '../print/props'
import { CoinStack, Ledger } from '../print/records'
import { Backdrop, Caption, Part } from '../print/structure'
import { Train } from '../print/vehicles'
import type { SceneArtProps, TopicPlateDefinition } from '../types'

/** The seat chart pinned on the wall, sold seats inked in. */
function SeatChart({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 40} y={y} width={80} height={52} fill={PAPER_LIGHT} stroke={INK} strokeWidth={2.4} />
      {[0, 1, 2].flatMap(r => [0, 1, 2, 3, 4].map(c => (
        <rect key={`${r}${c}`} x={x - 34 + c * 14} y={y + 8 + r * 14} width={10} height={10} fill={(r * 5 + c) % 3 === 0 ? PAPER_LIGHT : PIGMENT.red} stroke={INK} strokeWidth={1} />
      )))}
    </g>
  )
}

const ticketBooking: TopicPlateDefinition = {
  slug: 'ticket-booking',
  title: { en: 'Ticket booking: the station hall before Tết', vi: 'Đặt vé: phòng bán vé ga tàu trước Tết' },
  setting: 'night',
  pins: [
    { nodeId: 'buyers', caption: { en: 'the crowd going home for Tết', vi: 'dòng người về quê ăn Tết' }, at: [56, 368], showName: false },
    { nodeId: 'waiting', caption: { en: 'the door that lets people in by number', vi: 'cửa cho người vào theo số thứ tự' }, at: [200, 230] },
    { nodeId: 'booking', caption: { en: 'the clerk at the ticket window', vi: 'người bán vé ở ô cửa' }, at: [370, 300], showName: false },
    { nodeId: 'seatCache', caption: { en: 'the seat chart on the wall', vi: 'sơ đồ ghế dán trên tường' }, at: [470, 160], showName: false },
    { nodeId: 'seats', caption: { en: 'the seat book, marked at the moment of sale', vi: 'sổ ghế, đánh dấu ngay lúc bán' }, at: [530, 340], showName: false },
    { nodeId: 'payments', caption: { en: 'the cash counter', vi: 'quầy thu tiền' }, at: [690, 300], showName: false },
    { nodeId: 'expiry', caption: { en: 'the clerk who puts unpaid seats back on sale', vi: 'người trả ghế chưa thanh toán về để bán lại' }, at: [880, 300], side: 'left', showName: false },
  ],
  calls: [
    { id: 'queue', from: 'buyers', to: 'waiting', d: 'M90,286 C120,240 150,228 172,232' },
    { id: 'admit', from: 'waiting', to: 'booking', label: 'admitted', d: 'M238,262 C290,250 330,260 350,280' },
    { id: 'chart', from: 'booking', to: 'seatCache', label: 'seat map', d: 'M380,254 C390,210 410,184 440,170' },
    { id: 'hold', from: 'booking', to: 'seats', label: 'hold if free', d: 'M400,320 C440,316 480,320 506,330' },
    { id: 'pay', from: 'booking', to: 'payments', label: 'idempotent', d: 'M396,272 C480,220 600,220 664,282' },
    { id: 'release', from: 'expiry', to: 'seats', label: 'release', d: 'M856,330 C760,380 620,384 556,350' },
  ],
  steps: [
    {
      calls: ['queue', 'admit'],
      nodes: ['buyers', 'waiting', 'booking'],
      at: [110, 190],
      caption: { en: 'The crowd is too big for the hall, so people are let in in batches with numbered tickets: a waiting room.', vi: 'Người quá đông, nên cho vào theo từng đợt với số thứ tự: phòng chờ.' },
    },
    {
      calls: ['chart', 'hold'],
      nodes: ['booking', 'seatCache', 'seats'],
      at: [300, 160],
      caption: { en: 'The clerk checks the chart, then marks the seat in the book at the moment of sale, so no seat is sold twice.', vi: 'Người bán xem sơ đồ, rồi đánh dấu ghế vào sổ đúng lúc bán, nên không ghế nào bán hai lần.' },
    },
    {
      calls: ['pay'],
      nodes: ['booking', 'payments'],
      at: [580, 200],
      caption: { en: 'The seat is held while the customer counts out the money, and paying twice never buys two tickets.', vi: 'Ghế được giữ trong lúc khách đếm tiền, và trả hai lần cũng không thành mua hai vé.' },
    },
    {
      calls: ['release'],
      nodes: ['expiry', 'seats'],
      at: [720, 400],
      caption: { en: 'If the customer walks away, the hold expires and the seat goes back on sale.', vi: 'Khách bỏ đi thì hết thời gian giữ, ghế được bán lại.' },
    },
  ],
  untagged: [],
  Art: function TicketBookingArt({ lang }: SceneArtProps) {
    return (
      <>
        <Backdrop>
          <LanternString x0={260} x1={900} y={22} sag={14} count={6} />
          <Train x={520} y={320} cars={2} carW={110} pale />
          <GroundBand />
          <Caption x={300} y={110}>{lang === 'vi' ? 'Vé tàu Tết' : 'Train tickets for Tết'}</Caption>
        </Backdrop>

        <Part node="buyers">
          <Crowd x={56} y={380} count={3} s={1.0} spacing={26} seed={101} />
        </Part>
        <Part node="waiting">
          <Gate cx={200} y={380} w={120} h={100} />
        </Part>
        <Part node="booking">
          <Hut cx={370} y={380} w={110} h={64} wall={PIGMENT.yellow} />
          <Person x={370} y={366} s={0.75} robe={PIGMENT.blue} hat="khanXep" pose="hold" />
        </Part>
        <Part node="seatCache">
          <SeatChart x={470} y={170} />
        </Part>
        <Part node="seats">
          <Table x={490} y={380} w={84} h={26} />
          <Ledger x={530} y={346} w={50} h={26} rows={4} struck={2} />
        </Part>
        <Part node="payments">
          <Table x={650} y={380} w={80} h={26} />
          <CoinStack x={676} y={346} count={4} />
          <Person x={740} y={380} s={1.0} robe={PIGMENT.green} hat="khanXep" pose="hold" flip />
        </Part>
        <Part node="expiry">
          <Person x={880} y={380} s={1.1} robe={PIGMENT.blueDark} hat="official" pose="point" flip />
        </Part>
      </>
    )
  },
}

export default ticketBooking
