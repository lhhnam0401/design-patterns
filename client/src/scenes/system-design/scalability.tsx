import { Granary, Hall } from '../print/architecture'
import { Crowd, Person } from '../print/figures'
import { GroundBand, Hills, LanternString } from '../print/nature'
import { INK, PIGMENT } from '../print/pigments'
import { Jar, Pot, Scroll, Table } from '../print/props'
import { Backdrop, Caption, Part } from '../print/structure'
import type { SceneArtProps, TopicPlateDefinition } from '../types'

const STOVES = { app1: 320, app2: 430, app3: 540 } as const
const COOK_ROBES = { app1: PIGMENT.blue, app2: PIGMENT.green, app3: PIGMENT.amber } as const

const scalability: TopicPlateDefinition = {
  slug: 'scalability',
  title: { en: 'Scalability: cooking for the village feast with more stoves', vi: 'Khả năng mở rộng: nấu cỗ làng bằng nhiều bếp' },
  setting: 'dusk',
  pins: [
    { nodeId: 'users', caption: { en: 'five hundred guests waiting at the trays', vi: 'năm trăm khách ngồi chờ bên mâm' }, at: [60, 368] },
    { nodeId: 'lb', caption: { en: 'hands each tray to whichever stove is free', vi: 'giao từng mâm cho bếp nào đang rảnh' }, at: [200, 300] },
    { nodeId: 'app1', caption: { en: 'a cook following the shared recipe', vi: 'một người nấu theo cùng công thức' }, at: [STOVES.app1, 364], showName: false },
    { nodeId: 'app2', caption: { en: 'a second stove, same recipe', vi: 'bếp thứ hai, cùng công thức' }, at: [STOVES.app2, 364], showName: false },
    { nodeId: 'app3', caption: { en: 'a third stove lit when the guests kept coming', vi: 'bếp thứ ba đỏ lửa khi khách vẫn kéo đến' }, at: [STOVES.app3, 364], showName: false },
    { nodeId: 'db', caption: { en: 'the one rice store every cook draws from', vi: 'kho gạo chung mà bếp nào cũng lấy' }, at: [716, 300] },
    { nodeId: 'r1', caption: { en: 'a jar kept topped up from the store', vi: 'chum gạo luôn được đong đầy từ kho' }, at: [832, 356], showName: false },
    { nodeId: 'r2', caption: { en: 'a second jar, ready if the store is shut', vi: 'chum thứ hai, sẵn sàng khi kho đóng cửa' }, at: [918, 356], showName: false },
  ],
  calls: [
    { id: 'order', from: 'users', to: 'lb', d: 'M110,262 C126,228 150,222 172,232' },
    { id: 'to-app1', from: 'lb', to: 'app1', d: 'M258,276 C276,252 290,242 304,238' },
    { id: 'to-app2', from: 'lb', to: 'app2', d: 'M248,250 C292,178 388,172 422,226' },
    { id: 'to-app3', from: 'lb', to: 'app3', d: 'M244,240 C296,128 500,120 534,226' },
    { id: 'rice-app2', from: 'app2', to: 'db', label: 'read / write', d: 'M462,330 C530,300 600,298 642,306' },
    { id: 'rice-app3', from: 'app3', to: 'db', d: 'M572,348 C600,352 622,352 644,346' },
    { id: 'fill-r1', from: 'db', to: 'r1', d: 'M788,312 C804,288 818,284 828,292' },
    { id: 'fill-r2', from: 'db', to: 'r2', d: 'M780,286 C826,226 892,228 912,290' },
  ],
  steps: [
    {
      calls: ['order'],
      nodes: ['users', 'lb'],
      at: [134, 214],
      caption: { en: 'Five hundred guests sit down, far more than one pot and one cook could ever feed in time.', vi: 'Năm trăm khách ngồi vào mâm, quá sức một nồi và một người nấu.' },
    },
    {
      calls: ['to-app1', 'to-app2', 'to-app3'],
      nodes: ['lb', 'app1', 'app2', 'app3'],
      at: [332, 170],
      caption: { en: 'Instead of a bigger pot, three stoves cook the same recipe, and any of them can take the next tray.', vi: 'Thay vì mua nồi to hơn, ba bếp nấu cùng một công thức, bếp nào cũng nhận được mâm tiếp theo.' },
    },
    {
      calls: ['rice-app2', 'rice-app3'],
      nodes: ['app2', 'app3', 'db'],
      at: [604, 270],
      caption: { en: 'Every stove draws rice from the same store, which now has to keep up with all of them.', vi: 'Bếp nào cũng lấy gạo từ cùng một kho, nên giờ kho phải theo kịp tất cả các bếp.' },
    },
    {
      calls: ['fill-r1', 'fill-r2'],
      nodes: ['db', 'r1', 'r2'],
      at: [856, 220],
      caption: { en: 'Two jars are kept filled from the store, so the feast goes on even if its door has to close.', vi: 'Hai chum được đong đầy từ kho, nên lỡ kho phải đóng cửa thì cỗ vẫn tiếp tục.' },
    },
  ],
  untagged: [],
  Art: function ScalabilityArt({ lang }: SceneArtProps) {
    return (
      <>
        <Backdrop>
          <Hills y={318} amp={34} seed={11} />
          <Hall cx={450} y={322} w={320} h={70} doors={4} glow={false} pale />
          <GroundBand />
          <LanternString x0={250} x1={620} y={18} sag={16} count={5} />
          <Caption x={450} y={118}>{lang === 'vi' ? 'Cỗ làng năm trăm khách' : 'A feast for five hundred'}</Caption>
        </Backdrop>

        {/* Guests waiting at a long tray */}
        <Part node="users">
          <Crowd x={68} y={376} count={3} s={1.25} spacing={38} seed={1} pose="hold" />
          <Table x={4} y={380} w={132} h={24} />
          {[30, 68, 106].map(bx => (
            <path key={bx} d={`M${bx - 11},343 Q${bx},355 ${bx + 11},343 Z`} fill={PIGMENT.white} stroke={INK} strokeWidth={1.8} />
          ))}
        </Part>

        {/* The woman handing out the work */}
        <Part node="lb">
          <Person x={200} y={380} s={1.4} robe={PIGMENT.red} pants={PIGMENT.redDark} hat="bun" pose="point" />
          <Scroll x={156} y={312} w={28} h={32} seal={false} lines={2} rotate={-8} />
        </Part>

        {/* Three stoves, three cooks, one recipe */}
        {(Object.keys(STOVES) as (keyof typeof STOVES)[]).map(node => (
          <Part key={node} node={node}>
            <Person x={STOVES[node]} y={352} s={1.2} robe={COOK_ROBES[node]} hat="khanXep" pose="work" />
            <Pot x={STOVES[node]} y={380} w={62} steam={false} />
          </Part>
        ))}

        {/* The shared rice store */}
        <Part node="db">
          <Granary cx={716} y={380} w={136} h={104} />
        </Part>

        {/* Two jars kept filled from it */}
        <Part node="r1">
          <Jar x={832} y={380} s={1.7} color={PIGMENT.amberDark} />
        </Part>
        <Part node="r2">
          <Jar x={918} y={380} s={1.7} color={PIGMENT.amberDark} />
        </Part>
      </>
    )
  },
}

export default scalability
