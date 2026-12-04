import { Granary, Hut } from './print/architecture'
import { Person } from './print/figures'
import { GroundBand, Hills, Sun } from './print/nature'
import { PIGMENT } from './print/pigments'
import { Sack } from './print/market'
import { Dispatch } from './print/records'
import { Backdrop, Caption, Part, Signboard } from './print/structure'
import type { SceneArtProps, SceneDefinition } from './types'
import { Mailbox } from './parts-concurrency/mailbox'

const FEET = 378
const HOUSES = [300, 480] as const
const GRANARY = 780

const actor: SceneDefinition = {
  slug: 'actor',
  title: { en: 'Actor: every house its own mailbox', vi: 'Actor: mỗi nhà một hòm thư' },
  setting: 'dawn',
  pins: [
    { nodeId: 'client', caption: { en: 'sends the harvests, then asks for the total', vi: 'gửi lúa thu hoạch, rồi hỏi tổng số' }, at: [60, 330] },
    { nodeId: 'actor', methods: ['start', 'send', 'stop'], caption: { en: 'a mailbox and its own pair of hands', vi: 'một hòm thư và đôi tay riêng' }, at: [370, 44], side: 'left' },
    { nodeId: 'household', methods: ['receive'], caption: { en: 'keeps half, sends half on to the granary', vi: 'giữ một nửa, gửi nửa kia tới kho' }, at: [300, 222] },
    { nodeId: 'granary', methods: ['receive'], caption: { en: 'records each deposit slip in turn', vi: 'ghi sổ lần lượt từng phiếu gửi thóc' }, at: [GRANARY, 190], side: 'left' },
  ],
  calls: [
    { id: 'start', nodeId: 'actor', method: 'start', d: 'M96,268 C110,150 230,90 372,56' },
    { id: 'send-harvest', nodeId: 'actor', method: 'send', d: 'M118,290 C150,262 186,258 212,272' },
    { id: 'receive-house', nodeId: 'household', method: 'receive', d: 'M240,270 C254,250 270,250 280,262' },
    { id: 'send-deposit', nodeId: 'actor', method: 'send', d: 'M530,300 C580,262 640,262 670,282' },
    { id: 'receive-granary', nodeId: 'granary', method: 'receive', d: 'M700,262 C712,240 726,236 738,244' },
    { id: 'stop', nodeId: 'actor', method: 'stop', d: 'M120,300 C200,200 300,120 440,74' },
  ],
  steps: [
    {
      calls: ['start'],
      nodes: ['client', 'actor', 'household', 'granary'],
      at: [200, 120],
      caption: { en: 'start() gives each house and the granary its own mailbox and its own pair of hands.', vi: 'start() cho mỗi nhà và kho thóc một hòm thư riêng và một đôi tay riêng.' },
    },
    {
      calls: ['send-harvest', 'receive-house'],
      nodes: ['client', 'actor', 'household'],
      at: [150, 220],
      caption: { en: 'Harvests go into each house’s box with send(). The house reads its notes one by one in receive().', vi: 'Lúa thu hoạch được báo vào hòm thư từng nhà bằng send(). Mỗi nhà đọc lần lượt từng mảnh giấy trong receive().' },
    },
    {
      calls: ['send-deposit', 'receive-granary'],
      nodes: ['household', 'actor', 'granary'],
      at: [580, 300],
      caption: { en: 'Each house keeps half and sends a deposit slip to the granary. Nobody walks in to move another’s rice.', vi: 'Mỗi nhà giữ một nửa và gửi phiếu gửi thóc tới kho. Không ai bước vào dời thóc của nhà khác.' },
    },
    {
      calls: ['stop'],
      nodes: ['client', 'actor', 'granary'],
      at: [560, 120],
      caption: { en: 'The client asks the granary for its balance with a reply address, then calls stop(). Not one lock was needed.', vi: 'Client hỏi kho số dư, kèm địa chỉ trả lời, rồi gọi stop(). Không cần tới một chiếc khóa nào.' },
    },
  ],
  focus: [180, 110, 620, 260],
  untagged: [],
  Art: function ActorArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <Sun x={900} y={150} r={24} />
          <Hills y={280} amp={24} seed={31} step={100} />
          <GroundBand />
          <Caption x={540} y={424}>{vi ? 'Xóm làng' : 'The hamlet'}</Caption>
        </Backdrop>

        {/* The rule every one of them follows: a mailbox and its own pair of hands */}
        <Part node="actor">
          <Signboard x={540} w={300} tone="abstract" span={[HOUSES[0], GRANARY]} ticks={[...HOUSES, GRANARY]}>
            <Caption x={540} y={53}>{vi ? 'Mỗi nhà một hòm thư' : 'Every house its own mailbox'}</Caption>
          </Signboard>
        </Part>

        {/* The hamlet head who sends the harvests */}
        <Part node="client">
          <Person x={60} y={FEET} s={1.25} robe={PIGMENT.blue} pants={PIGMENT.blueDark} hat="khanXep" pose="point" />
        </Part>

        {/* Two households, each with its mailbox, and a child running a slip to the granary */}
        <Part node="household">
          {HOUSES.map((x, i) => (
            <g key={x}>
              <Hut cx={x} y={FEET} w={110} h={72} wall={i === 0 ? PIGMENT.straw : PIGMENT.amber} />
              <Mailbox x={x - 74} y={FEET} h={62} notes={2 - i} />
              <Sack x={x + 44} y={FEET} s={0.6} />
            </g>
          ))}
          <Person x={590} y={FEET} s={0.72} robe={PIGMENT.red} pants={PIGMENT.woodDark} hat="none" long={false} pose="reach">
            <Dispatch x={36} y={-60} w={24} h={16} />
          </Person>
        </Part>

        {/* The village granary, with its own mailbox and the keeper's slips inside */}
        <Part node="granary">
          <Granary cx={GRANARY} y={FEET} w={140} h={104} />
          <Mailbox x={690} y={FEET} h={70} notes={3} color={PIGMENT.green} />
        </Part>
      </>
    )
  },
}

export default actor
