import { Person } from '../print/figures'
import { Basket } from '../print/market'
import { GroundBand } from '../print/nature'
import { INK, PIGMENT, TINT } from '../print/pigments'
import { Table } from '../print/props'
import { Backdrop, Caption, Part } from '../print/structure'
import { Cart } from '../print/vehicles'
import { Bowl, Stool, TeaCup } from './parts/street'
import type { PlateDefinition, SceneArtProps, SceneCall } from '../types'

const FEET = 378
const POLE_Y = 250

const kiss: PlateDefinition<SceneCall> = {
  slug: 'kiss',
  title: { en: 'KISS: one bamboo pole and two baskets', vi: 'KISS: một chiếc đòn gánh và hai chiếc thúng' },
  setting: 'dusk',
  pins: [
    { nodeId: 'client', caption: { en: 'four friends at a bún chả lunch, splitting the bill', vi: 'bốn người bạn ăn bún chả, chia nhau trả tiền' }, at: [80, 200] },
    { nodeId: 'bill', methods: ['addItem', 'total', 'splitEvenly'], caption: { en: 'one pole carries the whole job: add, total, split', vi: 'một chiếc đòn gánh lo trọn việc: thêm món, cộng, chia' }, at: [520, 160] },
  ],
  calls: [
    { id: 'add', nodeId: 'bill', method: 'addItem', d: 'M250,300 C320,280 376,282 414,300' },
    { id: 'split', nodeId: 'bill', method: 'splitEvenly', d: 'M200,240 C290,150 420,150 486,214' },
    { id: 'total', nodeId: 'bill', method: 'total', d: 'M250,350 C360,392 540,392 610,346' },
  ],
  steps: [
    {
      calls: ['add'],
      nodes: ['client', 'bill'],
      at: [330, 250],
      caption: { en: 'Bún chả 160k, spring rolls 62k, iced tea 20k: each item goes into a basket.', vi: 'Bún chả 160 nghìn, nem rán 62 nghìn, trà đá 20 nghìn: món nào cũng bỏ vào thúng.' },
    },
    {
      calls: ['split'],
      nodes: ['client', 'bill'],
      at: [330, 130],
      caption: { en: 'Split four ways: 61k, 61k, 60k, 60k. No strategy, no registry, no context object.', vi: 'Chia bốn: 61, 61, 60, 60 nghìn. Không cần strategy, registry hay đối tượng ngữ cảnh.' },
    },
    {
      calls: ['total'],
      nodes: ['client', 'bill'],
      at: [430, 404],
      caption: { en: 'The total, 242k, is one more question for the same pole. The motorised trolley stays parked.', vi: 'Tổng 242 nghìn chỉ là một câu hỏi nữa cho cùng chiếc đòn gánh. Chiếc xe đẩy máy cứ để yên đó.' },
    },
  ],
  untagged: [],
  Art: function KissArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <rect x={660} y={110} width={320} height={270} fill={TINT.amber} stroke={INK} strokeOpacity={0.3} strokeWidth={1.5} />
          <Cart x={820} y={FEET} w={130} load={TINT.ink} pale />
          <GroundBand />
          <Caption x={820} y={250}>{vi ? 'Xe đẩy máy: thừa' : 'A trolley: too much'}</Caption>
          <Caption x={300} y={424}>{vi ? 'Bữa bún chả ven đường' : 'A street lunch of bún chả'}</Caption>
        </Backdrop>

        {/* Four friends round a low table */}
        <Part node="client">
          <Table x={90} y={FEET} w={130} h={28} />
          <Bowl x={130} y={FEET - 32} fill={PIGMENT.amber} />
          <TeaCup x={170} y={FEET - 32} />
          {[40, 90, 180, 230].map((x, i) => <Stool key={x} x={x} y={FEET} w={30} h={22} color={i % 2 ? PIGMENT.blue : PIGMENT.red} />)}
          <Person x={40} y={FEET - 22} s={0.95} robe={PIGMENT.blue} pants={PIGMENT.blueDark} long={false} />
          <Person x={86} y={FEET - 22} s={0.95} robe={PIGMENT.green} pants={PIGMENT.woodDark} hat="bun" long={false} pose="hold" />
          <Person x={190} y={FEET - 22} s={0.95} robe={PIGMENT.amber} pants={PIGMENT.woodDark} long={false} flip />
          <Person x={236} y={FEET - 22} s={0.95} robe={PIGMENT.red} pants={PIGMENT.woodDark} hat="nonLa" long={false} pose="reach" flip />
        </Part>

        {/* The bill: one bamboo pole on a market woman’s shoulder, two baskets on ropes */}
        <Part node="bill">
          <Person x={520} y={FEET} s={1.2} robe={PIGMENT.green} pants={PIGMENT.woodDark} hat="nonLa" long={false} pose="hold" />
          <line x1={420} y1={POLE_Y} x2={620} y2={POLE_Y} stroke={INK} strokeWidth={8} strokeLinecap="round" />
          <line x1={420} y1={POLE_Y} x2={620} y2={POLE_Y} stroke={PIGMENT.straw} strokeWidth={4} strokeLinecap="round" />
          {[436, 604].map(x => (
            <path key={x} d={`M${x},${POLE_Y} L${x - 20},${FEET - 44} M${x},${POLE_Y} L${x + 20},${FEET - 44}`} stroke={INK} strokeWidth={1.8} />
          ))}
          <Basket x={436} y={FEET - 4} w={58} fill={PIGMENT.leaf} />
          <Basket x={604} y={FEET - 4} w={58} fill={PIGMENT.amber} />
        </Part>
      </>
    )
  },
}

export default kiss
