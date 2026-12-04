import { Hut } from './print/architecture'
import { Person } from './print/figures'
import { Grass, GroundBand, Sun, Tree } from './print/nature'
import { PIGMENT } from './print/pigments'
import { Backdrop, Caption, Part } from './print/structure'
import type { SceneArtProps, SceneDefinition } from './types'
import { BridgeKey, Canal, KeyPost, MonkeyBridge } from './parts-concurrency/bridge'

const FEET = 378
const DECK = 316
const WAITING = [168, 232] as const
const CROSSING = 490
const POST = 294

const mutexMonitor: SceneDefinition = {
  slug: 'mutex-monitor',
  title: { en: 'Mutex and Monitor: the monkey bridge over the canal', vi: 'Mutex và Monitor: cây cầu khỉ bắc qua kênh' },
  setting: 'dawn',
  pins: [
    { nodeId: 'client', caption: { en: 'the elder who sends the villagers across', vi: 'cụ trưởng xóm, người bảo mọi người qua kênh' }, at: [70, 330] },
    { nodeId: 'villager', methods: ['run'], caption: { en: 'three villagers, each crossing four times', vi: 'ba người làng, mỗi người qua cầu bốn lần' }, at: [200, 240] },
    { nodeId: 'mutex', methods: ['acquire', 'release'], caption: { en: 'the one key: whoever holds it crosses', vi: 'chiếc chìa duy nhất: ai giữ chìa thì người đó qua' }, at: [POST, 170] },
    { nodeId: 'bridge', methods: ['cross', 'totalCrossings'], caption: { en: 'takes the key itself and counts every crossing', vi: 'tự lấy chìa và đếm từng lượt qua' }, at: [610, DECK] },
  ],
  calls: [
    { id: 'run', nodeId: 'villager', method: 'run', d: 'M118,286 C134,262 148,258 160,266' },
    { id: 'cross', nodeId: 'bridge', method: 'cross', d: 'M256,300 C296,270 350,270 404,300' },
    { id: 'acquire', nodeId: 'mutex', method: 'acquire', d: 'M372,302 C372,262 352,234 318,226' },
    { id: 'release', nodeId: 'mutex', method: 'release', d: 'M664,300 C650,160 420,150 322,206' },
    { id: 'total', nodeId: 'bridge', method: 'totalCrossings', d: 'M96,270 C150,96 560,84 620,284' },
  ],
  steps: [
    {
      calls: ['run'],
      nodes: ['client', 'villager'],
      at: [120, 180],
      caption: { en: 'At dawn the elder sends three villagers off; each must cross the canal four times.', vi: 'Sáng sớm, cụ trưởng xóm cho ba người làng lên đường; mỗi người phải qua kênh bốn lần.' },
    },
    {
      calls: ['cross', 'acquire'],
      nodes: ['villager', 'bridge', 'mutex'],
      at: [430, 236],
      caption: { en: 'A villager calls cross(); inside it the bridge takes the key with acquire(). Anyone who comes now waits on the bank.', vi: 'Một người gọi cross(); bên trong, cây cầu lấy chìa bằng acquire(). Ai tới lúc này phải đứng chờ trên bờ.' },
    },
    {
      calls: ['release'],
      nodes: ['bridge', 'mutex', 'villager'],
      at: [520, 160],
      caption: { en: 'On the far bank the bridge adds one to its count and hands the key back with release(); the next in line steps on.', vi: 'Sang tới bờ bên kia, cây cầu cộng thêm một lượt và trả chìa bằng release(); người kế tiếp bước lên.' },
    },
    {
      calls: ['total'],
      nodes: ['client', 'bridge'],
      at: [200, 110],
      caption: { en: 'At the end the elder asks totalCrossings(): twelve, and never two people on the pole at once.', vi: 'Cuối cùng cụ hỏi totalCrossings(): đủ mười hai lượt, và chưa bao giờ có hai người cùng trên cây tre.' },
    },
  ],
  focus: [150, 150, 560, 240],
  untagged: [],
  Art: function MutexMonitorArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <Sun x={860} y={70} r={26} />
          <GroundBand />
          <Canal x0={330} x1={650} y={380} depth={58} />
          <Grass x0={10} x1={300} seed={3} count={8} />
          <Grass x0={690} x1={950} seed={8} count={7} />
          <Hut cx={850} y={380} w={120} h={66} pale />
          <Tree x={730} y={380} s={0.9} pale />
          <Caption x={180} y={424}>{vi ? 'Con kênh' : 'The canal'}</Caption>
        </Backdrop>

        {/* The elder who sends everyone across */}
        <Part node="client">
          <Person x={70} y={FEET} s={1.25} robe={PIGMENT.blue} pants={PIGMENT.blueDark} hat="khanXep" pose="point" />
        </Part>

        {/* Two villagers wait on the bank; one is halfway across */}
        <Part node="villager">
          {WAITING.map((x, i) => (
            <Person key={x} x={x} y={FEET} s={1.1} robe={i === 0 ? PIGMENT.amber : PIGMENT.green} pants={PIGMENT.woodDark} hat="nonLa" long={false} />
          ))}
          <Person x={CROSSING} y={DECK - 2} s={1.05} robe={PIGMENT.red} pants={PIGMENT.woodDark} hat="nonLa" long={false} pose="reach" />
        </Part>

        {/* The bamboo pole, its stakes and the rail */}
        <Part node="bridge">
          <MonkeyBridge x0={310} x1={680} y={DECK} rail={266} base={430} />
        </Part>

        {/* The key post at the bridge head, and the key in the crossing villager's hand */}
        <Part node="mutex">
          <KeyPost x={POST} y={FEET} h={170} />
          <BridgeKey x={CROSSING + 36} y={262} />
        </Part>
      </>
    )
  },
}

export default mutexMonitor
