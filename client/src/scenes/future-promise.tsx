import { Person } from './print/figures'
import { GroundBand, LanternString } from './print/nature'
import { PIGMENT, TINT } from './print/pigments'
import { Shelf, Table } from './print/props'
import { Backdrop, Caption, Part } from './print/structure'
import type { SceneArtProps, SceneDefinition } from './types'
import { AoDai, ClothBolt, DressRack, Ticket } from './parts-concurrency/tailor'

const FEET = 378
const COUNTER = { x: 290, w: 190 } as const
const TAILOR = 420
const RACK = { x0: 690, x1: 900, bar: 172 } as const

const futurePromise: SceneDefinition = {
  slug: 'future-promise',
  title: { en: 'Future / Promise: the ticket from the áo dài tailor', vi: 'Future / Promise: phiếu hẹn ở tiệm may áo dài' },
  setting: 'interior',
  pins: [
    { nodeId: 'client', caption: { en: 'Lan orders, keeps the ticket, goes to the market', vi: 'Lan đặt may, giữ phiếu rồi đi chợ' }, at: [80, 330] },
    { nodeId: 'shop', methods: ['order'], caption: { en: 'hands out the ticket at once, sews later', vi: 'đưa phiếu ngay, may sau' }, at: [TAILOR, 220] },
    { nodeId: 'future', methods: ['complete', 'fail', 'isDone', 'result'], caption: { en: 'the ticket: a dress, or bad news, on its way', vi: 'tấm phiếu: chiếc áo, hoặc tin xấu, đang tới' }, at: [760, 140], side: 'left' },
  ],
  calls: [
    { id: 'order', nodeId: 'shop', method: 'order', d: 'M130,290 C170,262 222,262 262,286' },
    { id: 'order-back', nodeId: 'shop', method: 'order', kind: 'return', d: 'M262,318 C222,340 170,338 130,316' },
    { id: 'is-done', nodeId: 'future', method: 'isDone', d: 'M112,268 C200,96 560,80 700,190' },
    { id: 'complete', nodeId: 'future', method: 'complete', d: 'M500,290 C560,252 630,248 690,264' },
    { id: 'result', nodeId: 'future', method: 'result', d: 'M126,302 C200,402 620,404 718,346' },
    { id: 'result-back', nodeId: 'future', method: 'result', kind: 'return', d: 'M740,330 C700,300 640,300 600,330' },
    { id: 'fail', nodeId: 'future', method: 'fail', d: 'M484,262 C540,200 630,190 700,214' },
  ],
  steps: [
    {
      calls: ['order', 'order-back'],
      nodes: ['client', 'shop', 'future'],
      at: [200, 220],
      caption: { en: 'Lan picks the silk and order() hands her a ticket at once. The dress does not exist yet.', vi: 'Lan chọn lụa và order() đưa ngay cho cô một tấm phiếu. Chiếc áo lúc ấy chưa hề có.' },
    },
    {
      calls: ['is-done'],
      nodes: ['client', 'future'],
      at: [330, 120],
      caption: { en: 'She asks isDone(): not yet. So she goes to the market and has lunch instead of standing at the counter.', vi: 'Cô hỏi isDone(): chưa xong. Thế là cô đi chợ, ăn trưa, chứ không đứng chờ ở quầy.' },
    },
    {
      calls: ['complete'],
      nodes: ['shop', 'future'],
      at: [600, 300],
      caption: { en: 'In the workshop the tailor finishes and calls complete(): the dress hangs under Lan’s ticket.', vi: 'Trong xưởng, thợ may xong và gọi complete(): chiếc áo được treo dưới tấm phiếu của Lan.' },
    },
    {
      calls: ['result', 'result-back'],
      nodes: ['client', 'future'],
      at: [450, 350],
      caption: { en: 'In the afternoon result() gives her exactly the dress her ticket stands for; had it not been ready, she would sit and wait.', vi: 'Buổi chiều, result() trao cô đúng chiếc áo của tấm phiếu ấy; nếu chưa xong, cô sẽ ngồi chờ thêm.' },
    },
    {
      calls: ['fail'],
      nodes: ['shop', 'future', 'client'],
      at: [560, 170],
      caption: { en: 'Mai orders silk after the last bolt is gone: the shop calls fail(), and her result() brings the error, not a dress.', vi: 'Mai đặt áo lụa khi xấp cuối đã hết: tiệm gọi fail(), và result() của cô trả về lỗi chứ không phải chiếc áo.' },
    },
  ],
  focus: [150, 140, 600, 250],
  untagged: [],
  Art: function FuturePromiseArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <rect x={0} y={100} width={960} height={12} fill={TINT.amber} />
          <LanternString x0={170} x1={600} y={146} count={4} />
          <Shelf x={540} y={FEET} w={110} h={200} rows={3} pale />
          <GroundBand color={TINT.amber} />
          <Caption x={380} y={424}>{vi ? 'Tiệm may Hội An' : 'A Hội An tailor'}</Caption>
        </Backdrop>

        {/* Lan, with the ticket in her hand */}
        <Part node="client">
          <Person x={80} y={FEET} s={1.25} robe={PIGMENT.pink} pants={PIGMENT.woodDark} hat="nonLa" pose="reach" />
        </Part>

        {/* The shop: counter, bolts of cloth and the tailor with her tape */}
        <Part node="shop">
          <Table x={COUNTER.x} y={FEET} w={COUNTER.w} h={48} color={PIGMENT.wood} />
          <ClothBolt x={COUNTER.x + 14} y={FEET - 57} w={56} color={PIGMENT.blue} />
          <ClothBolt x={COUNTER.x + 20} y={FEET - 75} w={50} color={PIGMENT.red} />
          <Person x={TAILOR} y={FEET} s={1.15} robe={PIGMENT.green} pants={PIGMENT.woodDark} hat="bun" pose="hold" flip>
            <path d="M-10,-56 Q0,-40 10,-56 M-10,-56 L-14,-24" stroke={PIGMENT.yellow} strokeWidth={3} fill="none" strokeLinecap="round" />
          </Person>
        </Part>

        {/* The ticket: Lan's copy, and the rack where finished dresses hang under their tickets */}
        <Part node="future">
          <Ticket x={128} y={300} rotate={-12} s={0.9} />
          <DressRack x0={RACK.x0} x1={RACK.x1} y={FEET} bar={RACK.bar} />
          <AoDai x={750} y={RACK.bar + 4} color={PIGMENT.red} />
          <Ticket x={750} y={RACK.bar + 182} />
          <path d={`M840,${RACK.bar + 4} q0,-8 6,-8 M810,${RACK.bar + 18} L840,${RACK.bar + 8} L870,${RACK.bar + 18}`} stroke={PIGMENT.woodDark} strokeWidth={3} fill="none" strokeLinecap="round" />
          <Ticket x={840} y={RACK.bar + 40} rotate={6} />
        </Part>
      </>
    )
  },
}

export default futurePromise
