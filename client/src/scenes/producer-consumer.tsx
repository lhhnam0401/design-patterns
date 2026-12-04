import { Person } from './print/figures'
import { Basket } from './print/market'
import { GroundBand, Hills, Sun } from './print/nature'
import { INK, PIGMENT } from './print/pigments'
import { Pot } from './print/props'
import { Backdrop, Caption, Part } from './print/structure'
import type { SceneArtProps, SceneDefinition } from './types'
import { Bundle, TeaRow } from './parts-concurrency/tea'

const FEET = 378
const PICKERS = [250, 345] as const
const BASKET = 520
const ROASTER = 760

const producerConsumer: SceneDefinition = {
  slug: 'producer-consumer',
  title: { en: 'Producer–Consumer: tea pickers, the basket and the roaster', vi: 'Producer–Consumer: người hái chè, sọt chè và người sao chè' },
  setting: 'dawn',
  pins: [
    { nodeId: 'client', caption: { en: 'the owner who sends everyone to work', vi: 'chủ đồi chè, người giao việc cho mọi người' }, at: [78, 352] },
    { nodeId: 'producer', methods: ['run'], caption: { en: 'two pickers, each at her own pace', vi: 'hai người hái, mỗi người một nhịp' }, at: [298, 262] },
    { nodeId: 'buffer', methods: ['put', 'take'], caption: { en: 'holds two bundles at most', vi: 'chứa nhiều nhất hai nắm' }, at: [520, 350] },
    { nodeId: 'consumer', methods: ['run'], caption: { en: 'roasts one bundle at a time, slower than picking', vi: 'sao từng nắm một, chậm hơn hái' }, at: [800, 262], side: 'left' },
  ],
  calls: [
    { id: 'start-pickers', nodeId: 'producer', method: 'run', d: 'M110,262 C150,226 184,222 214,236' },
    { id: 'start-roaster', nodeId: 'consumer', method: 'run', d: 'M96,236 C200,90 600,90 726,214' },
    { id: 'put', nodeId: 'buffer', method: 'put', d: 'M384,300 C430,284 466,288 492,306' },
    { id: 'take', nodeId: 'buffer', method: 'take', d: 'M718,300 C660,282 594,286 552,306' },
    { id: 'take-back', nodeId: 'buffer', method: 'take', kind: 'return', d: 'M556,332 C610,348 664,346 712,330' },
  ],
  steps: [
    {
      calls: ['start-pickers', 'start-roaster'],
      nodes: ['client', 'producer', 'consumer'],
      at: [250, 160],
      caption: { en: 'At dawn the owner sends Lan and Mai to the rows and the roaster to his pan; all three start at once.', vi: 'Sáng sớm, chủ đồi cho Lan và Mai ra luống, người sao chè ra bên chảo; cả ba cùng bắt đầu.' },
    },
    {
      calls: ['put'],
      nodes: ['producer', 'buffer'],
      at: [430, 190],
      caption: { en: 'Each picker drops a bundle into the basket with put() and goes back to picking without waiting for the roaster.', vi: 'Mỗi người hái bỏ một nắm vào sọt bằng put() rồi quay lại hái, không chờ người sao.' },
    },
    {
      calls: ['take', 'take-back'],
      nodes: ['buffer', 'consumer'],
      at: [640, 190],
      caption: { en: 'The roaster calls take() and gets the oldest bundle; if the basket is empty, he waits.', vi: 'Người sao gọi take() và nhận nắm cũ nhất; nếu sọt rỗng, anh đứng chờ.' },
    },
    {
      calls: ['put', 'take'],
      nodes: ['producer', 'buffer', 'consumer'],
      at: [540, 150],
      caption: { en: 'The basket is full: a picker stands and waits until the roaster takes one. Picking slows to the roaster’s pace.', vi: 'Sọt đã đầy: người hái đứng chờ tới khi người sao lấy bớt. Nhịp hái chậm lại theo nhịp sao.' },
    },
  ],
  focus: [200, 150, 640, 270],
  untagged: [],
  Art: function ProducerConsumerArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <Sun x={880} y={70} r={28} />
          <Hills y={250} amp={30} seed={41} step={100} />
          <Hills y={300} amp={18} seed={12} step={100} />
          <GroundBand />
          <TeaRow x0={150} x1={420} y={312} h={26} />
          <Caption x={290} y={424}>{vi ? 'Luống chè' : 'The tea rows'}</Caption>
          <Caption x={760} y={424}>{vi ? 'Lò sao' : 'The roasting shed'}</Caption>
        </Backdrop>

        {/* The owner of the hill, who starts everyone */}
        <Part node="client">
          <Person x={78} y={FEET} s={1.25} robe={PIGMENT.blue} pants={PIGMENT.blueDark} hat="khanXep" pose="point" />
        </Part>

        {/* Lan and Mai, picking with a bundle in hand */}
        <Part node="producer">
          {PICKERS.map((x, i) => (
            <g key={x}>
              <TeaRow x0={x - 46} x1={x + 46} y={FEET} h={30} />
              <Person x={x} y={FEET} s={1.1} robe={i === 0 ? PIGMENT.red : PIGMENT.amber} pants={PIGMENT.woodDark} hat="nonLa" long={false} pose="hold">
                <Bundle x={0} y={-56} />
              </Person>
            </g>
          ))}
        </Part>

        {/* The basket at the end of the row, with room for two bundles */}
        <Part node="buffer">
          <Basket x={BASKET} y={FEET} w={86} fill={PIGMENT.strawDark} />
          <Bundle x={BASKET - 16} y={FEET - 46} s={1.2} />
          <Bundle x={BASKET + 16} y={FEET - 44} s={1.2} />
        </Part>

        {/* The roaster under his shed, stirring the pan */}
        <Part node="consumer">
          <path d={`M${ROASTER - 110},${FEET - 150} L${ROASTER + 110},${FEET - 150} L${ROASTER + 130},${FEET - 120} L${ROASTER - 130},${FEET - 120} Z`} fill={PIGMENT.straw} stroke={INK} strokeWidth={2.6} strokeLinejoin="round" />
          {[-104, 104].map(dx => (
            <rect key={dx} x={ROASTER + dx - 4} y={FEET - 120} width={8} height={120} fill={PIGMENT.wood} stroke={INK} strokeWidth={2} />
          ))}
          <Pot x={ROASTER - 30} y={FEET} w={84} color={PIGMENT.iron} broth={PIGMENT.greenDark} />
          <Person x={ROASTER + 50} y={FEET} s={1.15} robe={PIGMENT.green} pants={PIGMENT.woodDark} hat="khanXep" pose="work" flip />
        </Part>
      </>
    )
  },
}

export default producerConsumer
