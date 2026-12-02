import { Person } from '../print/figures'
import { Basket, Stall } from '../print/market'
import { Cloud, GroundBand } from '../print/nature'
import { INK, PAPER_LIGHT, PIGMENT } from '../print/pigments'
import { Backdrop, Caption, Part } from '../print/structure'
import { Boat, Ripples, River } from '../print/water'
import type { SceneArtProps, TopicPlateDefinition } from '../types'

/** The price board hanging from a stall's awning, showing the price that stall believes. */
function PriceBoard({ x, y, price, fresh }: { x: number; y: number; price: string; fresh: boolean }) {
  return (
    <g>
      <line x1={x - 14} y1={y - 16} x2={x - 14} y2={y} stroke={INK} strokeWidth={1.6} />
      <line x1={x + 14} y1={y - 16} x2={x + 14} y2={y} stroke={INK} strokeWidth={1.6} />
      <rect x={x - 22} y={y} width={44} height={32} rx={3} fill={PAPER_LIGHT} stroke={INK} strokeWidth={2.4} />
      <rect x={x - 22} y={y} width={44} height={7} rx={2} fill={fresh ? PIGMENT.red : PIGMENT.stone} />
      <Caption x={x} y={y + 28} size={20} fill={fresh ? PIGMENT.redDark : PIGMENT.stoneDark}>{price}</Caption>
    </g>
  )
}

const capTheorem: TopicPlateDefinition = {
  slug: 'cap-theorem',
  title: { en: 'CAP theorem: two riverbank markets cut off by a flood', vi: 'Định lý CAP: hai chợ bên sông khi lũ cắt đường' },
  setting: 'dusk',
  pins: [
    { nodeId: 'clientA', caption: { en: 'a trader who raises the price of rice', vi: 'người buôn nâng giá gạo' }, at: [60, 300] },
    { nodeId: 'clientB', caption: { en: 'a buyer on the far bank asking the price', vi: 'người mua ở bờ bên kia hỏi giá' }, at: [890, 300], side: 'left' },
    { nodeId: 'n1', caption: { en: 'the stall where the new price is set', vi: 'sạp nơi giá mới được đặt' }, at: [190, 360] },
    { nodeId: 'n3', caption: { en: 'the next stall on the same bank, told at once', vi: 'sạp bên cạnh cùng bờ, được báo ngay' }, at: [330, 250] },
    { nodeId: 'n2', caption: { en: 'the far-bank stall, still on the old price', vi: 'sạp bờ bên kia, vẫn giữ giá cũ' }, at: [770, 360], side: 'left' },
  ],
  calls: [
    { id: 'write', from: 'clientA', to: 'n1', label: 'write x = 2', d: 'M92,280 C110,240 128,232 146,242' },
    { id: 'ack', from: 'n1', to: 'n3', label: 'ack', d: 'M232,256 C262,222 292,220 312,234' },
    { id: 'lost-n1', from: 'n1', to: 'n2', label: 'link lost', d: 'M218,236 C300,118 420,110 498,176' },
    { id: 'lost-n3', from: 'n3', to: 'n2', label: 'link lost', d: 'M352,244 C400,204 448,198 484,212' },
    { id: 'read', from: 'clientB', to: 'n2', label: 'read x', d: 'M872,270 C852,236 830,232 812,246' },
  ],
  steps: [
    {
      calls: ['write', 'ack'],
      nodes: ['clientA', 'n1', 'n3'],
      at: [120, 206],
      caption: { en: 'A trader raises the price of rice at one stall, and the stall next door on the same bank copies it at once.', vi: 'Người buôn nâng giá gạo ở một sạp, sạp bên cạnh cùng bờ chép theo ngay.' },
    },
    {
      calls: ['lost-n1', 'lost-n3'],
      nodes: ['n1', 'n3', 'n2'],
      at: [420, 150],
      caption: { en: 'The messengers cannot cross: the flood has stopped the ferry, so the far bank never hears of the new price.', vi: 'Người đưa tin không qua được: lũ làm phà ngừng chạy, bờ bên kia không biết giá mới.' },
    },
    {
      calls: ['read'],
      nodes: ['clientB', 'n2'],
      at: [850, 206],
      caption: { en: 'A buyer asks the far stall. It must choose: close until the ferry runs (CP), or sell at the old price (AP).', vi: 'Người mua hỏi sạp bên kia. Sạp phải chọn: đóng cửa chờ phà (CP), hay bán theo giá cũ (AP).' },
    },
  ],
  untagged: [],
  Art: function CapTheoremArt({ lang }: SceneArtProps) {
    return (
      <>
        <Backdrop>
          <Cloud x={300} y={60} s={1.1} />
          <Cloud x={700} y={48} s={0.9} />
          <GroundBand />
          <River top={226} bottom={440} x0={420} x1={604} seed={13} />
          <Ripples x0={430} x1={594} y={260} />
          <Ripples x0={430} x1={594} y={330} />
          <Boat x={512} y={300} w={92} pale />
          <line x1={556} y1={292} x2={610} y2={376} stroke={INK} strokeOpacity={0.4} strokeWidth={1.5} strokeDasharray="4 4" />
          <Caption x={512} y={112}>{lang === 'vi' ? 'Lũ làm phà ngừng chạy' : 'The flood has stopped the ferry'}</Caption>
        </Backdrop>

        {/* The trader on the near bank */}
        <Part node="clientA">
          <Person x={60} y={380} s={1.2} robe={PIGMENT.amber} hat="nonLa" long={false} pose="point" />
        </Part>

        {/* The stall where the new price is set */}
        <Part node="n1">
          <Stall x={190} y={380} w={110} h={100}>
            <Basket x={168} y={346} w={40} />
            <Basket x={212} y={346} w={40} />
          </Stall>
          <PriceBoard x={190} y={296} price="2" fresh />
        </Part>

        {/* The next stall on the same bank */}
        <Part node="n3">
          <Stall x={330} y={380} w={110} h={100} awning={PIGMENT.green}>
            <Basket x={330} y={346} w={44} />
          </Stall>
          <PriceBoard x={330} y={296} price="2" fresh />
        </Part>

        {/* The far-bank stall, still on the old price */}
        <Part node="n2">
          <Stall x={760} y={380} w={120} h={100} awning={PIGMENT.blue}>
            <Basket x={736} y={346} w={40} />
            <Basket x={782} y={346} w={40} />
          </Stall>
          <PriceBoard x={760} y={296} price="1" fresh={false} />
        </Part>

        {/* The buyer on the far bank */}
        <Part node="clientB">
          <Person x={890} y={380} s={1.2} robe={PIGMENT.green} hat="bun" pose="point" flip />
        </Part>
      </>
    )
  },
}

export default capTheorem
