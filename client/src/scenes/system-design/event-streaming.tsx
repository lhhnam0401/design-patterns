import { Gate } from '../print/architecture'
import { Person } from '../print/figures'
import { GroundBand, Tree } from '../print/nature'
import { INK, PIGMENT } from '../print/pigments'
import { Stele } from '../print/records'
import { Backdrop, Caption, Part } from '../print/structure'
import type { SceneArtProps, TopicPlateDefinition } from '../types'

/** A stonemason's mallet and chisel, held in the hand. */
function Chisel() {
  return (
    <g>
      <line x1={22} y1={-54} x2={36} y2={-70} stroke={INK} strokeWidth={4} strokeLinecap="round" />
      <line x1={22} y1={-54} x2={36} y2={-70} stroke={PIGMENT.steel} strokeWidth={2} strokeLinecap="round" />
    </g>
  )
}

const eventStreaming: TopicPlateDefinition = {
  slug: 'event-streaming',
  title: { en: 'Event streaming: the doctoral steles at the Temple of Literature', vi: 'Luồng sự kiện: bia Tiến sĩ ở Văn Miếu' },
  setting: 'dawn',
  pins: [
    { nodeId: 'orders', caption: { en: 'a mason carving the newest examination', vi: 'thợ đá khắc khoa thi mới nhất' }, at: [60, 368] },
    { nodeId: 'payments', caption: { en: 'a second mason adding his own stele', vi: 'thợ đá thứ hai dựng thêm bia của mình' }, at: [180, 300], showName: false },
    { nodeId: 'log', caption: { en: 'the row of steles: only ever added to, never rewritten', vi: 'hàng bia: chỉ thêm vào, không bao giờ khắc lại' }, at: [380, 220] },
    { nodeId: 'search', caption: { en: 'a scholar reading at his own pace', vi: 'nho sinh đọc theo nhịp của mình' }, at: [620, 300], showName: false },
    { nodeId: 'analytics', caption: { en: 'a visitor who remembers where she stopped', vi: 'du khách nhớ mình đã đọc tới đâu' }, at: [740, 340], showName: false },
    { nodeId: 'fraud', caption: { en: 'a historian rereading from the very first stele', vi: 'nhà sử học đọc lại từ tấm bia đầu tiên' }, at: [884, 300], side: 'left', showName: false },
  ],
  calls: [
    { id: 'carve', from: 'orders', to: 'log', label: 'append', d: 'M92,282 C150,170 250,160 300,236' },
    { id: 'carve-2', from: 'payments', to: 'log', label: 'append', d: 'M210,290 C240,262 266,262 290,280' },
    { id: 'read-scholar', from: 'log', to: 'search', d: 'M480,290 C530,262 570,262 596,282' },
    { id: 'read-visitor', from: 'log', to: 'analytics', d: 'M470,250 C560,190 670,196 716,300' },
    { id: 'replay', from: 'log', to: 'fraud', d: 'M440,214 C560,110 790,110 860,262' },
  ],
  steps: [
    {
      calls: ['carve', 'carve-2'],
      nodes: ['orders', 'payments', 'log'],
      at: [140, 180],
      caption: { en: 'Each examination adds a new stele at the end of the row; none is ever carved over: an append-only log.', vi: 'Mỗi khoa thi dựng thêm một tấm bia ở cuối hàng; không tấm nào bị khắc lại: nhật ký chỉ ghi thêm.' },
    },
    {
      calls: ['read-scholar', 'read-visitor'],
      nodes: ['log', 'search', 'analytics'],
      at: [664, 214],
      caption: { en: 'Visitors read in any order and at any pace, each remembering where they stopped: their own offsets.', vi: 'Du khách đọc theo thứ tự và nhịp riêng, ai cũng nhớ mình dừng ở đâu: vị trí đọc riêng.' },
    },
    {
      calls: ['replay'],
      nodes: ['log', 'fraud'],
      at: [700, 110],
      caption: { en: 'A historian can start again from the first stele; reading takes nothing away from the next visitor.', vi: 'Nhà sử học có thể đọc lại từ tấm đầu; đọc rồi bia vẫn còn nguyên cho người sau.' },
    },
  ],
  untagged: [],
  Art: function EventStreamingArt({ lang }: SceneArtProps) {
    return (
      <>
        <Backdrop>
          <Gate cx={760} y={250} w={260} h={110} pale />
          <Tree x={560} y={250} s={0.9} pale />
          <Tree x={950} y={250} s={0.8} pale />
          <GroundBand />
          <Caption x={380} y={424}>{lang === 'vi' ? 'Bia cũ nhất ở đầu, bia mới nhất ở cuối' : 'Oldest stele first, newest last'}</Caption>
        </Backdrop>

        {/* The masons */}
        <Part node="orders">
          <Person x={60} y={380} s={1.2} robe={PIGMENT.amber} hat="khanXep" long={false} pose="work">
            <Chisel />
          </Person>
        </Part>
        <Part node="payments">
          <Person x={180} y={380} s={1.1} robe={PIGMENT.leaf} hat="nonLa" long={false} pose="work">
            <Chisel />
          </Person>
        </Part>

        {/* The row of steles, the newest at the end */}
        <Part node="log">
          {[0, 1, 2, 3].map(i => (
            <Stele key={i} x={300 + i * 54} y={380} w={40} h={84} lines={3} />
          ))}
        </Part>

        {/* The readers */}
        <Part node="search">
          <Person x={620} y={380} s={1.1} robe={PIGMENT.blue} hat="khanXep" pose="hold" />
        </Part>
        <Part node="analytics">
          <Person x={740} y={380} s={1.1} robe={PIGMENT.red} hat="bun" pose="point" flip />
        </Part>
        <Part node="fraud">
          <Person x={884} y={380} s={1.15} robe={PIGMENT.blueDark} hat="official" pose="hold" flip />
        </Part>
      </>
    )
  },
}

export default eventStreaming
