import { Hut, Wall } from '../print/architecture'
import { Person } from '../print/figures'
import { Basket } from '../print/market'
import { GroundBand, Moon, Stars } from '../print/nature'
import { INK, PIGMENT } from '../print/pigments'
import { Jar, Lantern, Pot } from '../print/props'
import { Backdrop, Caption, Part, Signboard } from '../print/structure'
import type { PlateDefinition, SceneArtProps, SceneCall } from '../types'

const FEET = 378
const BA = 300
const TU = 740

const couplingCohesion: PlateDefinition<SceneCall> = {
  slug: 'coupling-cohesion',
  title: { en: 'Coupling and cohesion: neighbours who lend, kitchens of their own', vi: 'Liên kết và gắn kết: hàng xóm cho vay, bếp nhà nào nhà nấy' },
  setting: 'night',
  pins: [
    { nodeId: 'client', caption: { en: 'the evening’s story: who borrows, who cooks', vi: 'chuyện buổi tối: ai mượn gạo, ai nấu cơm' }, at: [70, 230] },
    { nodeId: 'house', methods: ['cook', 'lend', 'borrowFrom'], caption: { en: 'each house keeps its own rice jar, stove and lending', vi: 'mỗi nhà giữ hũ gạo, bếp lửa và việc cho vay của mình' }, at: [360, 180] },
    { nodeId: 'lender', methods: ['lend'], caption: { en: 'the only thing one neighbour knows of another: she can lend', vi: 'điều duy nhất nhà này biết về nhà kia: nhà ấy cho vay được' }, at: [420, 84] },
  ],
  calls: [
    { id: 'borrow', nodeId: 'house', method: 'borrowFrom', d: 'M112,250 C200,140 380,140 452,262' },
    { id: 'lend', nodeId: 'lender', method: 'lend', d: 'M500,286 C540,266 590,266 624,282' },
    { id: 'lend-back', nodeId: 'lender', method: 'lend', kind: 'return', d: 'M626,326 C590,346 540,346 504,330' },
    { id: 'cook-ba', nodeId: 'house', method: 'cook', d: 'M110,330 C140,350 170,352 196,342' },
    { id: 'cook-tu', nodeId: 'house', method: 'cook', d: 'M96,214 C220,96 760,96 852,300' },
  ],
  steps: [
    {
      calls: ['borrow'],
      nodes: ['client', 'house'],
      at: [280, 120],
      caption: { en: 'Ba’s house is short of rice and goes to borrow 5 kg from the house next door.', vi: 'Nhà ông Ba hết gạo, sang mượn nhà bên cạnh 5 cân.' },
    },
    {
      calls: ['lend', 'lend-back'],
      nodes: ['house', 'lender'],
      at: [560, 230],
      caption: { en: 'She asks; Tư’s house scoops from its own jar and hands over the 4 kg it has. Nobody else touches the jar.', vi: 'Bà hỏi; nhà ông Tư tự xúc từ hũ của mình và đưa 4 cân đang có. Không ai khác đụng vào hũ.' },
    },
    {
      calls: ['cook-ba'],
      nodes: ['client', 'house'],
      at: [160, 400],
      caption: { en: 'Ba’s house cooks 3 kg in its own kitchen.', vi: 'Nhà ông Ba nấu 3 cân trong bếp nhà mình.' },
    },
    {
      calls: ['cook-tu'],
      nodes: ['client', 'house'],
      at: [760, 160],
      caption: { en: 'Tư’s house has nothing left to cook: its rice and its kitchen changed together, in one place.', vi: 'Nhà ông Tư không còn gạo để nấu: gạo và bếp của nhà ấy thay đổi cùng nhau, ở cùng một chỗ.' },
    },
  ],
  untagged: [],
  Art: function CouplingCohesionArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <Moon x={880} y={46} r={22} />
          <Stars seed={5} count={10} x0={680} x1={840} y0={12} y1={86} />
          <GroundBand />
          <Wall x={500} y={FEET} w={40} h={30} pale />
          <Caption x={520} y={424}>{vi ? 'Tối lửa tắt đèn có nhau' : 'Neighbours when the lights go out'}</Caption>
        </Backdrop>

        {/* One narrow role hangs over both houses: each can lend */}
        <Part node="lender">
          <Signboard x={510} w={260} tone="interface" span={[BA, TU]} ticks={[BA, TU]}>
            <Caption x={530} y={53}>{vi ? 'Hỏi mượn, đừng tự xúc' : 'Ask, never scoop'}</Caption>
          </Signboard>
        </Part>

        {/* Someone telling the evening’s story with a lantern */}
        <Part node="client">
          <Person x={74} y={FEET} s={1.2} robe={PIGMENT.blue} pants={PIGMENT.blueDark} hat="khanXep" pose="reach">
            <Lantern x={34} y={-50} r={10} cord={10} />
          </Person>
        </Part>

        {/* Two households: each with its own house, stove, rice jar and its own person at the gate */}
        <Part node="house">
          <Hut cx={BA} y={FEET} w={150} h={90} />
          <Pot x={210} y={FEET} w={46} broth={PIGMENT.white} />
          <Jar x={388} y={FEET} s={1} color={PIGMENT.amberDark} />
          <Person x={470} y={FEET} s={1.1} robe={PIGMENT.red} pants={PIGMENT.woodDark} hat="bun" pose="hold" long={false}>
            <path d="M-14,-56 L14,-56 Q12,-44 0,-44 Q-12,-44 -14,-56 Z" fill={PIGMENT.straw} stroke={INK} strokeWidth={1.6} />
          </Person>

          <Hut cx={TU} y={FEET} w={150} h={90} />
          <Pot x={862} y={FEET} w={46} broth={PIGMENT.iron} steam={false} fire={false} />
          <Jar x={652} y={FEET} s={1} color={PIGMENT.amberDark} />
          <Person x={612} y={FEET} s={1.1} robe={PIGMENT.green} pants={PIGMENT.woodDark} hat="bun" pose="reach" flip>
            <circle cx={30} cy={-62} r={6} fill={PIGMENT.white} stroke={INK} strokeWidth={1.4} />
          </Person>
          <Basket x={540} y={FEET} w={40} fill={PIGMENT.white} />
        </Part>
      </>
    )
  },
}

export default couplingCohesion
