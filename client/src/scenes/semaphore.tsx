import { Stall } from './print/market'
import { Person } from './print/figures'
import { GroundBand, Hills, Sun } from './print/nature'
import { PIGMENT } from './print/pigments'
import { Backdrop, Caption, Part } from './print/structure'
import { Motorbike } from './print/vehicles'
import type { SceneArtProps, SceneDefinition } from './types'
import { LotFence, ParkingTicket, TicketBoard } from './parts-concurrency/parking'

const FEET = 378
const WAITING = [200, 300] as const
const BAYS = [470, 570, 670] as const
const BOARD = 830

const semaphore: SceneDefinition = {
  slug: 'semaphore',
  title: { en: 'Semaphore: parking tickets at the market lot', vi: 'Semaphore: thẻ giữ xe ở bãi chợ' },
  setting: 'dawn',
  pins: [
    { nodeId: 'client', caption: { en: 'market day: eight riders arrive together', vi: 'phiên chợ: tám người cùng tới' }, at: [60, 330] },
    { nodeId: 'rider', methods: ['run'], caption: { en: 'each parks once while the owner shops', vi: 'mỗi người gửi xe một lần rồi đi chợ' }, at: [250, 236] },
    { nodeId: 'lot', methods: ['park'], caption: { en: 'three spaces, never a fourth bike inside', vi: 'ba chỗ, không bao giờ có chiếc thứ tư' }, at: [470, 200] },
    { nodeId: 'semaphore', methods: ['acquire', 'release'], caption: { en: 'three tickets: no ticket, no space', vi: 'ba tấm thẻ: hết thẻ là hết chỗ' }, at: [BOARD, 140], side: 'left' },
  ],
  calls: [
    { id: 'run', nodeId: 'rider', method: 'run', d: 'M110,290 C128,262 148,258 164,270' },
    { id: 'park', nodeId: 'lot', method: 'park', d: 'M344,290 C370,262 400,262 424,286' },
    { id: 'acquire', nodeId: 'semaphore', method: 'acquire', d: 'M706,290 C730,250 758,236 790,236' },
    { id: 'release', nodeId: 'semaphore', method: 'release', d: 'M714,330 C770,336 812,310 818,262' },
  ],
  steps: [
    {
      calls: ['run'],
      nodes: ['client', 'rider'],
      at: [130, 190],
      caption: { en: 'Market day: eight riders reach the lot at the same moment, and there are three spaces.', vi: 'Phiên chợ: tám người tới bãi cùng một lúc, mà bãi chỉ có ba chỗ.' },
    },
    {
      calls: ['park', 'acquire'],
      nodes: ['rider', 'lot', 'semaphore'],
      at: [380, 180],
      caption: { en: 'Each rider calls park(); inside it the lot takes a ticket with acquire() before the bike goes in.', vi: 'Mỗi người gọi park(); bên trong, bãi lấy một thẻ bằng acquire() rồi mới cho xe vào.' },
    },
    {
      calls: ['park'],
      nodes: ['rider', 'semaphore'],
      at: [300, 140],
      caption: { en: 'The board is empty, so the next riders wait at the gate. Nobody counts spaces and nobody is sent away.', vi: 'Bảng đã hết thẻ, nên những người kế tiếp đứng chờ ở cổng. Không ai phải đếm chỗ, cũng không ai bị đuổi về.' },
    },
    {
      calls: ['release'],
      nodes: ['lot', 'semaphore', 'rider'],
      at: [770, 300],
      caption: { en: 'An owner fetches her bike; release() hangs the ticket back up and the first rider in line rolls in.', vi: 'Một người lấy xe ra; release() treo thẻ lại lên bảng và người đầu hàng chờ dắt xe vào.' },
    },
  ],
  focus: [200, 150, 600, 250],
  untagged: [],
  Art: function SemaphoreArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <Sun x={110} y={70} r={26} />
          <Hills y={300} amp={20} seed={9} step={100} />
          <GroundBand />
          <Stall x={900} y={380} w={110} h={96} pale />
          <Caption x={250} y={424}>{vi ? 'Cổng bãi' : 'The gate'}</Caption>
          <Caption x={570} y={424}>{vi ? 'Bãi giữ xe' : 'The parking lot'}</Caption>
        </Backdrop>

        {/* The market warden who opens the gate on market day */}
        <Part node="client">
          <Person x={60} y={FEET} s={1.25} robe={PIGMENT.blue} pants={PIGMENT.blueDark} hat="khanXep" pose="point" />
        </Part>

        {/* Riders waiting at the gate with their bikes */}
        <Part node="rider">
          {WAITING.map((x, i) => (
            <g key={x}>
              <Motorbike x={x} y={FEET} s={1.1} color={i === 0 ? PIGMENT.green : PIGMENT.blue} />
              <Person x={x - 12} y={FEET} s={1.05} robe={i === 0 ? PIGMENT.amber : PIGMENT.red} pants={PIGMENT.woodDark} hat="nonLa" long={false} pose="reach" />
            </g>
          ))}
        </Part>

        {/* The lot: fence, bays and the three bikes parked in them */}
        <Part node="lot">
          <LotFence x0={410} x1={730} y={348} bays={[...BAYS]} />
          {BAYS.map((x, i) => (
            <Motorbike key={x} x={x} y={FEET - 6} s={1.05} color={[PIGMENT.red, PIGMENT.yellowDark, PIGMENT.green][i]} />
          ))}
        </Part>

        {/* The ticket board with every hook empty, and the three tickets on the parked bikes */}
        <Part node="semaphore">
          <TicketBoard x={BOARD} y={FEET} top={176} hooks={3} hung={0} />
          {BAYS.map(x => (
            <ParkingTicket key={x} x={x - 14} y={FEET - 62} rotate={-8} />
          ))}
        </Part>
      </>
    )
  },
}

export default semaphore
