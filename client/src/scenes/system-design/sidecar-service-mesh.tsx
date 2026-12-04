import { Hall } from '../print/architecture'
import { Person } from '../print/figures'
import { GroundBand, Hills, Sun, Tree } from '../print/nature'
import { INK, PIGMENT, TINT } from '../print/pigments'
import { Table } from '../print/props'
import { Dispatch, Ledger } from '../print/records'
import { Backdrop, Caption, Part } from '../print/structure'
import type { SceneArtProps, TopicPlateDefinition } from '../types'

/** A long-distance coach (xe khách) seen from the side, `x` its left end and `y` the road; the driver sits at the front window. */
function Coach({ x, y, w = 250, color, flip = false }: { x: number; y: number; w?: number; color: string; flip?: boolean }) {
  const h = 92
  const top = y - h - 14
  const front = flip ? x + 14 : x + w - 14
  return (
    <g>
      <rect x={x + 30} y={top - 16} width={w - 80} height={16} fill={PIGMENT.straw} stroke={INK} strokeWidth={2} />
      <rect x={x + 30} y={top - 16} width={(w - 80) / 3} height={16} fill={PIGMENT.amber} stroke={INK} strokeWidth={2} />
      <rect x={x} y={top} width={w} height={h} rx={14} fill={color} stroke={INK} strokeWidth={3} />
      <rect x={x + 4} y={top + h - 30} width={w - 8} height={8} fill={PIGMENT.white} />
      {Array.from({ length: Math.floor((w - 50) / 40) }, (_, i) => (
        <rect key={i} x={(flip ? x + 50 : x + 12) + i * 40} y={top + 12} width={30} height={30} rx={3} fill={TINT.blue} stroke={INK} strokeWidth={2} />
      ))}
      <rect x={flip ? x + 8 : x + w - 40} y={top + 10} width={32} height={40} rx={4} fill={TINT.blue} stroke={INK} strokeWidth={2} />
      <circle cx={front + (flip ? 12 : -12)} cy={top + 26} r={7} fill={PIGMENT.skin} stroke={INK} strokeWidth={1.6} />
      {[x + 46, x + w - 46].map(cx => (
        <g key={cx}>
          <circle cx={cx} cy={y - 14} r={16} fill={PIGMENT.iron} stroke={INK} strokeWidth={2.4} />
          <circle cx={cx} cy={y - 14} r={6} fill={PIGMENT.steel} />
        </g>
      ))}
    </g>
  )
}

const sidecarServiceMesh: TopicPlateDefinition = {
  slug: 'sidecar-service-mesh',
  title: { en: 'Sidecar and service mesh: the driver and the conductor', vi: 'Sidecar và service mesh: tài xế và phụ xe' },
  setting: 'dawn',
  pins: [
    { nodeId: 'checkout', caption: { en: 'the driver of the first coach, who only drives', vi: 'tài xế xe thứ nhất, chỉ lo lái' }, at: [130, 240], showName: false },
    { nodeId: 'p1', caption: { en: 'his conductor: tickets, luggage, calls ahead', vi: 'phụ xe của anh: vé, hành lý, gọi điện báo trước' }, at: [330, 260], showName: false },
    { nodeId: 'p2', caption: { en: 'the other coach’s conductor, who checks the receipt before taking the parcel', vi: 'phụ xe xe kia, xem biên nhận rồi mới nhận gói hàng' }, at: [630, 260], showName: false },
    { nodeId: 'payments', caption: { en: 'the driver of the second coach', vi: 'tài xế xe thứ hai' }, at: [830, 240], side: 'left', showName: false },
    { nodeId: 'cp', caption: { en: 'the coach company office, phoning new fares and routes to every conductor', vi: 'văn phòng nhà xe, gọi điện báo giá vé và lộ trình mới cho mọi phụ xe' }, at: [480, 140], showName: false },
    { nodeId: 'telemetry', caption: { en: 'the trip log at the rest stop', vi: 'sổ ghi chuyến ở trạm dừng' }, at: [480, 330], showName: false },
  ],
  calls: [
    { id: 'tell', from: 'checkout', to: 'p1', label: 'localhost', d: 'M156,252 C220,266 270,268 304,264' },
    { id: 'handOver', from: 'p1', to: 'p2', label: 'mTLS', d: 'M356,250 C440,220 530,220 604,250' },
    { id: 'deliver', from: 'p2', to: 'payments', d: 'M656,264 C720,268 770,262 804,250' },
    { id: 'logOne', from: 'p1', to: 'telemetry', d: 'M346,282 C380,312 420,326 454,330' },
    { id: 'logTwo', from: 'p2', to: 'telemetry', d: 'M614,282 C580,312 540,326 506,330' },
    { id: 'callOne', from: 'cp', to: 'p1', d: 'M456,148 C400,170 360,200 340,236' },
    { id: 'callTwo', from: 'cp', to: 'p2', d: 'M504,148 C560,170 600,200 620,236' },
  ],
  steps: [
    {
      calls: ['tell'],
      nodes: ['checkout', 'p1'],
      at: [230, 160],
      caption: { en: 'The driver has a parcel for the other coach; he just tells his conductor and keeps his eyes on the road.', vi: 'Tài xế có gói hàng gửi xe kia; anh chỉ dặn phụ xe rồi tiếp tục nhìn đường.' },
    },
    {
      calls: ['handOver', 'deliver'],
      nodes: ['p1', 'p2', 'payments'],
      at: [730, 160],
      caption: { en: 'Conductor to conductor, with a signed receipt checked on both sides, then into the second driver’s hands.', vi: 'Phụ xe trao cho phụ xe, hai bên kiểm biên nhận có chữ ký, rồi mới tới tay tài xế thứ hai.' },
    },
    {
      calls: ['logOne', 'logTwo'],
      nodes: ['p1', 'p2', 'telemetry'],
      at: [380, 380],
      caption: { en: 'Both conductors write the handover in the trip log at the rest stop.', vi: 'Cả hai phụ xe ghi lần giao nhận vào sổ chuyến ở trạm dừng.' },
    },
    {
      calls: ['callOne', 'callTwo'],
      nodes: ['cp', 'p1', 'p2'],
      at: [600, 110],
      caption: { en: 'The office phones every conductor once with the new fares; no driver needs to know.', vi: 'Văn phòng gọi điện dặn mọi phụ xe một lượt về giá vé mới; tài xế chẳng cần biết.' },
    },
  ],
  untagged: [],
  Art: function SidecarServiceMeshArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <Sun x={880} y={58} r={22} />
          <Hills y={220} amp={20} seed={57} step={100} />
          <Tree x={220} y={290} s={0.6} pale />
          <Tree x={760} y={290} s={0.6} pale />
          <GroundBand />
          <Caption x={480} y={424}>{vi ? 'Trạm dừng trên quốc lộ' : 'A rest stop on the highway'}</Caption>
        </Backdrop>

        {/* The first coach and its driver */}
        <Part node="checkout">
          <Coach x={10} y={380} w={260} color={PIGMENT.red} />
        </Part>

        {/* Its conductor */}
        <Part node="p1">
          <Person x={330} y={380} s={1.05} robe={PIGMENT.blue} hat="nonLa" pose="hold">
            <Dispatch x={0} y={-58} w={26} h={18} />
          </Person>
        </Part>

        {/* The other conductor */}
        <Part node="p2">
          <Person x={630} y={380} s={1.05} robe={PIGMENT.leaf} hat="nonLa" pose="reach" flip />
        </Part>

        {/* The second coach and its driver */}
        <Part node="payments">
          <Coach x={690} y={380} w={260} color={PIGMENT.blue} flip />
        </Part>

        {/* The company office */}
        <Part node="cp">
          <Hall cx={480} y={250} w={140} h={44} doors={3} glow={false} />
          <line x1={560} y1={250} x2={560} y2={150} stroke={PIGMENT.woodDark} strokeWidth={4} />
          <path d="M560,160 L620,190 M560,170 L620,200" stroke={INK} strokeWidth={1.2} />
        </Part>

        {/* The trip log on the rest-stop table */}
        <Part node="telemetry">
          <Table x={430} y={380} w={100} h={30} />
          <Ledger x={480} y={350} w={60} h={26} rows={3} />
        </Part>
      </>
    )
  },
}

export default sidecarServiceMesh
