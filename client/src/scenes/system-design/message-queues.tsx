import { Hut } from '../print/architecture'
import { Person } from '../print/figures'
import { GroundBand, Hills, Path, Sun } from '../print/nature'
import { PIGMENT } from '../print/pigments'
import { Table } from '../print/props'
import { Dispatch } from '../print/records'
import { Backdrop, Caption, Part } from '../print/structure'
import { Horse } from '../print/vehicles'
import type { SceneArtProps, TopicPlateDefinition } from '../types'

/** A relay courier on horseback carrying a dispatch. */
function Courier({ x, coat, robe, flip = false }: { x: number; coat: string; robe: string; flip?: boolean }) {
  return (
    <Horse x={x} y={380} s={0.9} color={coat} flip={flip}>
      <Person x={0} y={-62} s={0.72} robe={robe} hat="nonLa" long={false} pose="hold" />
    </Horse>
  )
}

const messageQueues: TopicPlateDefinition = {
  slug: 'message-queues',
  title: { en: 'Message queues: relay stations on the Mandarin Road', vi: 'Hàng đợi thông điệp: các trạm dịch trên đường Thiên lý' },
  setting: 'dawn',
  pins: [
    { nodeId: 'checkout', caption: { en: 'the court, which sends and does not wait', vi: 'triều đình gửi đi rồi không chờ' }, at: [60, 368] },
    { nodeId: 'topic', caption: { en: 'the relay station where dispatches wait safely', vi: 'trạm dịch, nơi công văn chờ an toàn' }, at: [236, 222] },
    { nodeId: 'stock', caption: { en: 'a fresh courier riding north', vi: 'lính trạm mới phi ngựa ra Bắc' }, at: [420, 340], showName: false },
    { nodeId: 'stats', caption: { en: 'another courier riding south', vi: 'lính trạm khác phi vào Nam' }, at: [580, 340], showName: false },
    { nodeId: 'email', caption: { en: 'a courier stopped by the flood', vi: 'lính trạm bị lũ chặn đường' }, at: [740, 340], showName: false },
    { nodeId: 'dlq', caption: { en: 'the desk where undeliverable dispatches are set aside', vi: 'bàn để riêng công văn không chuyển được' }, at: [890, 300], side: 'left', showName: false },
  ],
  calls: [
    { id: 'send', from: 'checkout', to: 'topic', label: 'publish', d: 'M94,288 C130,236 180,226 206,244' },
    { id: 'north', from: 'topic', to: 'stock', d: 'M286,270 C330,240 370,240 396,262' },
    { id: 'south', from: 'topic', to: 'stats', d: 'M280,236 C380,150 500,150 556,256' },
    { id: 'flooded', from: 'topic', to: 'email', d: 'M276,224 C400,100 640,100 716,256' },
    { id: 'set-aside', from: 'email', to: 'dlq', label: 'after 5 failures', d: 'M790,300 C820,278 846,278 866,292' },
  ],
  steps: [
    {
      calls: ['send'],
      nodes: ['checkout', 'topic'],
      at: [130, 190],
      caption: { en: 'The court hands its dispatch to the first station and goes back to work; it does not wait for the province to read it.', vi: 'Triều đình giao công văn cho trạm đầu rồi làm việc khác; không chờ tỉnh đọc xong.' },
    },
    {
      calls: ['north', 'south'],
      nodes: ['topic', 'stock', 'stats'],
      at: [430, 150],
      caption: { en: 'Fresh couriers carry copies on, and every handover is written down: an acknowledgement.', vi: 'Lính trạm mới mang công văn đi tiếp, lần bàn giao nào cũng được ghi lại: xác nhận đã nhận.' },
    },
    {
      calls: ['flooded'],
      nodes: ['topic', 'email'],
      at: [620, 100],
      caption: { en: 'When floods close the road, the dispatch waits safely at the station until it reopens: buffering.', vi: 'Lũ chặn đường thì công văn nằm yên ở trạm chờ đường thông: đệm hàng đợi.' },
    },
    {
      calls: ['set-aside'],
      nodes: ['email', 'dlq'],
      at: [830, 200],
      caption: { en: 'A dispatch that cannot be delivered is set aside for an official, not left blocking the couriers behind it.', vi: 'Công văn không chuyển được thì để riêng cho quan xem, không chặn những lính trạm phía sau.' },
    },
  ],
  untagged: [],
  Art: function MessageQueuesArt({ lang }: SceneArtProps) {
    return (
      <>
        <Backdrop>
          <Sun x={80} y={60} r={24} />
          <Hills y={300} amp={30} seed={51} />
          <GroundBand />
          <Path points={[[0, 394], [320, 388], [640, 396], [960, 390]]} width={16} />
          <path d="M680,384 Q740,374 800,384 L800,396 Q740,388 680,396 Z" fill={PIGMENT.blue} opacity={0.35} />
          <Caption x={480} y={424}>{lang === 'vi' ? 'Đường Thiên lý' : 'The Mandarin Road'}</Caption>
        </Backdrop>

        {/* The court official with a dispatch */}
        <Part node="checkout">
          <Person x={60} y={380} s={1.2} robe={PIGMENT.blueDark} hat="official" pose="hold" />
          <Dispatch x={60} y={318} w={34} h={22} rotate={-4} />
        </Part>

        {/* The relay station */}
        <Part node="topic">
          <Hut cx={236} y={380} w={130} h={66} wall={PIGMENT.straw} />
          {[0, 1, 2].map(i => <Dispatch key={i} x={206 + i * 26} y={364 - (i % 2) * 6} w={24} h={16} rotate={i * 6 - 6} />)}
        </Part>

        <Part node="stock">
          <Courier x={420} coat={PIGMENT.amber} robe={PIGMENT.red} />
        </Part>
        <Part node="stats">
          <Courier x={580} coat={PIGMENT.woodDark} robe={PIGMENT.green} />
        </Part>
        <Part node="email">
          <Courier x={740} coat={PIGMENT.stone} robe={PIGMENT.blue} flip />
        </Part>

        {/* The desk for dispatches that could not be delivered */}
        <Part node="dlq">
          <Table x={846} y={380} w={70} h={26} />
          <Dispatch x={870} y={340} w={30} h={20} rotate={8} />
          <Person x={924} y={380} s={1.05} robe={PIGMENT.blueDark} hat="official" pose="hold" flip />
        </Part>
      </>
    )
  },
}

export default messageQueues
