import { Person } from './print/figures'
import { BraisedPorkBowl } from './print/food'
import { GroundBand, LanternString } from './print/nature'
import { PIGMENT, TINT } from './print/pigments'
import { Backdrop, Caption, Part } from './print/structure'
import type { SceneArtProps, SceneDefinition } from './types'
import { ChopstickTube, FeastTray, RiceBowl } from './parts-concurrency/feast'

const FEET = 378
const ARRIVING = [196, 256] as const
const SEATED = [392, 552] as const
const TRAY = 470
const TRAY_TOP = 344

const barrier: SceneDefinition = {
  slug: 'barrier',
  title: { en: 'Barrier: waiting for a full tray before the feast', vi: 'Barrier: chờ đủ mâm mới khai tiệc' },
  setting: 'interior',
  pins: [
    { nodeId: 'client', caption: { en: 'the host who invites four guests to the tray', vi: 'chủ nhà mời bốn người vào mâm' }, at: [60, 330] },
    { nodeId: 'guest', methods: ['run'], caption: { en: 'each walks in at their own pace', vi: 'mỗi người bước vào theo nhịp riêng' }, at: [226, 236] },
    { nodeId: 'barrier', methods: ['wait'], caption: { en: 'four pairs of chopsticks, untouched until four are seated', vi: 'bốn đôi đũa, chưa ai cầm khi chưa đủ bốn người' }, at: [TRAY, 200] },
    { nodeId: 'feast', methods: ['sitDown', 'takeBite'], caption: { en: 'the tray: main dishes first, sweet soup after', vi: 'mâm cỗ: món chính trước, chè sau' }, at: [TRAY, 394] },
  ],
  calls: [
    { id: 'run', nodeId: 'guest', method: 'run', d: 'M110,290 C130,262 152,258 168,268' },
    { id: 'sit-down', nodeId: 'feast', method: 'sitDown', d: 'M282,302 C310,322 334,332 362,338' },
    { id: 'wait', nodeId: 'barrier', method: 'wait', d: 'M590,348 C628,300 566,272 498,286' },
    { id: 'wait-back', nodeId: 'barrier', method: 'wait', kind: 'return', d: 'M442,286 C388,276 340,300 360,330' },
    { id: 'take-bite', nodeId: 'feast', method: 'takeBite', d: 'M560,290 C574,306 566,322 548,334' },
  ],
  steps: [
    {
      calls: ['run'],
      nodes: ['client', 'guest'],
      at: [130, 190],
      caption: { en: 'The host invites four guests to one tray. They walk in at their own pace: the young, the old, the early, the late.', vi: 'Chủ nhà mời bốn người vào một mâm. Mỗi người tới theo nhịp riêng: trẻ, già, sớm, muộn.' },
    },
    {
      calls: ['sit-down', 'wait'],
      nodes: ['guest', 'feast', 'barrier'],
      at: [320, 380],
      caption: { en: 'Each guest calls sitDown(); inside it the feast calls wait(), and the guest sits with hands in lap.', vi: 'Mỗi người gọi sitDown(); bên trong, mâm cỗ gọi wait(), và người ấy ngồi khoanh tay chờ.' },
    },
    {
      calls: ['wait-back'],
      nodes: ['barrier', 'feast', 'guest'],
      at: [640, 270],
      caption: { en: 'The fourth guest sits down, and wait() returns for all four at the same moment.', vi: 'Người thứ tư ngồi xuống, và wait() trả về cho cả bốn người cùng một lúc.' },
    },
    {
      calls: ['take-bite'],
      nodes: ['guest', 'feast'],
      at: [664, 350],
      caption: { en: 'Only now does anyone call takeBite(). Nobody ate while someone was still walking in.', vi: 'Tới lúc này mới có người gọi takeBite(). Không ai ăn khi vẫn còn người đang bước vào.' },
    },
    {
      calls: ['sit-down', 'wait', 'wait-back'],
      nodes: ['guest', 'feast', 'barrier'],
      at: [760, 200],
      caption: { en: 'The sweet soup arrives, and the same barrier makes all four wait again before the first spoonful.', vi: 'Chè được bưng lên, và vẫn barrier ấy bắt cả bốn người chờ nhau thêm lần nữa trước thìa đầu tiên.' },
    },
  ],
  focus: [150, 150, 600, 250],
  untagged: [],
  Art: function BarrierArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          {[330, 660, 930].map(x => (
            <rect key={x} x={x - 9} y={110} width={18} height={270} fill={TINT.red} />
          ))}
          <rect x={0} y={100} width={960} height={12} fill={TINT.amber} />
          <LanternString x0={170} x1={900} y={150} count={6} />
          <GroundBand color={TINT.amber} />
          <Caption x={790} y={424}>{vi ? 'Cỗ làng' : 'The village banquet'}</Caption>
        </Backdrop>

        {/* The host, inviting the guests in */}
        <Part node="client">
          <Person x={60} y={FEET} s={1.25} robe={PIGMENT.red} pants={PIGMENT.woodDark} hat="khanXep" pose="point" />
        </Part>

        {/* Two guests still walking in, two already seated with hands in lap */}
        <Part node="guest">
          {ARRIVING.map((x, i) => (
            <Person key={x} x={x} y={FEET} s={1.1} robe={i === 0 ? PIGMENT.blue : PIGMENT.amber} hat={i === 0 ? 'khanXep' : 'bun'} pose="stand" />
          ))}
          {SEATED.map((x, i) => (
            <Person key={x} x={x} y={FEET - 8} s={1.05} robe={i === 0 ? PIGMENT.green : PIGMENT.blueDark} hat={i === 0 ? 'bun' : 'khanXep'} pose="hold" flip={i === 1} />
          ))}
        </Part>

        {/* The tray, with the main dishes and a bowl for every guest */}
        <Part node="feast">
          <FeastTray x={TRAY} y={FEET} w={230} h={FEET - TRAY_TOP} />
          <BraisedPorkBowl x={TRAY - 66} y={TRAY_TOP - 10} />
          {[TRAY + 54, TRAY + 84].map(x => <RiceBowl key={x} x={x} y={TRAY_TOP - 8} />)}
        </Part>

        {/* The chopstick tube: four pairs nobody picks up until the tray is full */}
        <Part node="barrier">
          <ChopstickTube x={TRAY} y={TRAY_TOP} pairs={4} />
        </Part>
      </>
    )
  },
}

export default barrier
