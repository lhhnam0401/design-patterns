import { Gate } from '../print/architecture'
import { Crowd, Person } from '../print/figures'
import { Sack, Stall } from '../print/market'
import { GroundBand, LanternString } from '../print/nature'
import { INK, PIGMENT } from '../print/pigments'
import { Jar, Shelf } from '../print/props'
import { Chest } from '../print/records'
import { Backdrop, Caption, Part } from '../print/structure'
import type { SceneArtProps, TopicPlateDefinition } from '../types'

/** A silver bracelet laid on a counter. */
function Bracelet({ x, y }: { x: number; y: number }) {
  return <ellipse cx={x} cy={y - 6} rx={11} ry={5} fill="none" stroke={INK} strokeWidth={4.4} />
}

const microservices: TopicPlateDefinition = {
  slug: 'microservices',
  title: { en: 'Microservices: the trade streets of the old quarter', vi: 'Microservices: những phố hàng trong khu phố cổ' },
  setting: 'dusk',
  pins: [
    { nodeId: 'client', caption: { en: 'shoppers buying for a wedding', vi: 'người đi mua sắm cho đám cưới' }, at: [50, 368], showName: false },
    { nodeId: 'gateway', caption: { en: 'the old gate into the quarter', vi: 'cửa ô dẫn vào khu phố' }, at: [176, 236] },
    { nodeId: 'registry', caption: { en: 'a local who knows which street sells what', vi: 'người trong phố biết phố nào bán gì' }, at: [320, 300], showName: false },
    { nodeId: 'orders', caption: { en: 'the silver street, one trade only', vi: 'phố Hàng Bạc, chỉ một nghề' }, at: [470, 250], showName: false },
    { nodeId: 'ordersDb', caption: { en: 'the silver street’s own stockroom', vi: 'kho riêng của phố Hàng Bạc' }, at: [596, 340], showName: false },
    { nodeId: 'payments', caption: { en: 'the sugar street, with its own trade', vi: 'phố Hàng Đường, nghề riêng của phố' }, at: [740, 250], showName: false },
    { nodeId: 'paymentsDb', caption: { en: 'the sugar street’s own store', vi: 'kho riêng của phố Hàng Đường' }, at: [890, 340], side: 'left', showName: false },
  ],
  calls: [
    { id: 'enter', from: 'client', to: 'gateway', label: 'HTTPS', d: 'M84,288 C104,248 126,236 146,244' },
    { id: 'ask', from: 'gateway', to: 'registry', label: 'where is orders?', d: 'M222,262 C256,250 284,256 300,276' },
    { id: 'go', from: 'gateway', to: 'orders', d: 'M204,216 C280,140 400,140 446,214' },
    { id: 'pay', from: 'orders', to: 'payments', label: 'gRPC', d: 'M500,224 C580,160 660,160 712,222' },
    { id: 'stock-silver', from: 'orders', to: 'ordersDb', d: 'M520,300 C544,292 562,296 574,312' },
    { id: 'stock-sugar', from: 'payments', to: 'paymentsDb', d: 'M792,300 C818,292 840,296 856,312' },
  ],
  steps: [
    {
      calls: ['enter', 'ask'],
      nodes: ['client', 'gateway', 'registry'],
      at: [92, 160],
      caption: { en: 'Shoppers come in through the gate and ask a local where silver is sold: service discovery.', vi: 'Người mua vào qua cửa ô và hỏi người trong phố chỗ nào bán bạc: khám phá dịch vụ.' },
    },
    {
      calls: ['go', 'stock-silver'],
      nodes: ['gateway', 'orders', 'ordersDb'],
      at: [330, 120],
      caption: { en: 'Each street does one trade and keeps its own stock, so it can grow or change without rebuilding the quarter.', vi: 'Mỗi phố làm một nghề và giữ kho riêng, nên mở rộng hay đổi mới mà không phải xây lại cả khu.' },
    },
    {
      calls: ['pay', 'stock-sugar'],
      nodes: ['orders', 'payments', 'paymentsDb'],
      at: [610, 130],
      caption: { en: 'One wedding means many streets; if one is closed today, the list cannot be finished: a cascading failure.', vi: 'Một đám cưới phải đi nhiều phố; một phố đóng cửa là danh sách mua dở dang: lỗi dây chuyền.' },
    },
  ],
  untagged: [],
  Art: function MicroservicesArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <LanternString x0={380} x1={940} y={24} sag={14} count={5} />
          <GroundBand />
          <Caption x={530} y={424}>{vi ? 'Hàng Bạc' : 'Silver Street'}</Caption>
          <Caption x={810} y={424}>{vi ? 'Hàng Đường' : 'Sugar Street'}</Caption>
        </Backdrop>

        <Part node="client">
          <Crowd x={50} y={380} count={2} s={1.05} spacing={28} seed={42} />
        </Part>

        {/* The gate into the quarter */}
        <Part node="gateway">
          <Gate cx={176} y={380} w={130} h={104} />
        </Part>

        {/* A local who knows the quarter */}
        <Part node="registry">
          <Person x={320} y={380} s={1.15} robe={PIGMENT.amber} hat="khanXep" pose="point" />
        </Part>

        {/* The silver street */}
        <Part node="orders">
          <Stall x={470} y={380} w={120} h={110} awning={PIGMENT.blue}>
            <Bracelet x={448} y={346} />
            <Bracelet x={478} y={346} />
            <Bracelet x={506} y={346} />
          </Stall>
        </Part>
        <Part node="ordersDb">
          <Chest x={600} y={380} w={64} h={42} color={PIGMENT.blueDark} />
          <Chest x={600} y={338} w={52} h={34} color={PIGMENT.blue} />
        </Part>

        {/* The sugar street */}
        <Part node="payments">
          <Stall x={740} y={380} w={120} h={110} awning={PIGMENT.red}>
            <Jar x={718} y={346} s={0.42} color={PIGMENT.amber} />
            <Jar x={760} y={346} s={0.42} color={PIGMENT.amberDark} />
          </Stall>
        </Part>
        <Part node="paymentsDb">
          <Shelf x={856} y={380} w={84} h={100} rows={1} />
          <Sack x={878} y={376} s={0.5} color={PIGMENT.white} tag={PIGMENT.red} />
          <Sack x={878} y={330} s={0.5} color={PIGMENT.white} tag={PIGMENT.red} />
        </Part>
      </>
    )
  },
}

export default microservices
