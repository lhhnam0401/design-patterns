import { Gate, Hall } from './print/architecture'
import { Crowd, Person } from './print/figures'
import { GroundBand, Moon, Stars } from './print/nature'
import { PIGMENT } from './print/pigments'
import { Lantern } from './print/props'
import { Backdrop, Caption, Part } from './print/structure'
import type { SceneArtProps, SceneDefinition } from './types'
import { DoorBar, TempleKey } from './parts-concurrency/temple'

const FEET = 378
const GATE = 480
const KEEPER = 690

const doubleCheckedLocking: SceneDefinition = {
  slug: 'double-checked-locking',
  title: { en: 'Double-Checked Locking: the temple keeper looks through the door first', vi: 'Double-Checked Locking: ông từ nhìn qua cửa rồi mới lấy chìa' },
  setting: 'night',
  pins: [
    { nodeId: 'client', caption: { en: 'visitors at the door before dawn', vi: 'khách đứng trước cửa đền từ tờ mờ sáng' }, at: [130, 236] },
    { nodeId: 'gate', caption: { en: 'heavy to open, opened only once', vi: 'nặng nề khó mở, chỉ mở đúng một lần' }, at: [GATE, 170] },
    { nodeId: 'keeper', methods: ['openGate'], caption: { en: 'looks first, takes the key, looks again', vi: 'nhìn trước, lấy chìa, rồi nhìn lại lần nữa' }, at: [KEEPER, 240] },
  ],
  calls: [
    { id: 'early', nodeId: 'keeper', method: 'openGate', d: 'M220,320 C330,298 590,298 652,318' },
    { id: 'early-back', nodeId: 'keeper', method: 'openGate', kind: 'return', d: 'M652,350 C560,372 330,372 222,350' },
    { id: 'late', nodeId: 'keeper', method: 'openGate', d: 'M204,290 C320,244 590,244 654,290' },
  ],
  steps: [
    {
      calls: ['early'],
      nodes: ['client', 'keeper'],
      at: [300, 150],
      caption: { en: 'Eight visitors knock at the same moment, each calling openGate(). The keeper glances through the gap: still shut.', vi: 'Tám người khách gõ cửa cùng lúc, mỗi người gọi openGate(). Ông từ nhìn qua khe cửa: cổng vẫn đóng.' },
    },
    {
      calls: ['early'],
      nodes: ['keeper', 'gate'],
      at: [580, 300],
      caption: { en: 'Only then does he take the key, and with it in hand he looks once more. Still shut, so he unbars the gate.', vi: 'Lúc ấy ông mới lấy chìa, và khi chìa đã trong tay ông nhìn lại lần nữa. Vẫn đóng, nên ông tháo then mở cổng.' },
    },
    {
      calls: ['early-back'],
      nodes: ['keeper', 'gate', 'client'],
      at: [420, 392],
      caption: { en: 'Every early visitor gets the same gate. Whoever reached the key second looked again and found it already open.', vi: 'Khách tới sớm ai cũng gặp cùng một cổng. Ai cầm chìa sau thì nhìn lại và thấy cổng đã mở sẵn.' },
    },
    {
      calls: ['late', 'early-back'],
      nodes: ['client', 'keeper', 'gate'],
      at: [330, 270],
      caption: { en: 'Five more come later. The first glance shows the gate open, and openGate() returns it without the key.', vi: 'Năm người nữa tới muộn. Cái nhìn đầu tiên đã thấy cổng mở, và openGate() trả cổng về mà không cần chìa.' },
    },
  ],
  focus: [100, 130, 620, 260],
  untagged: [],
  Art: function DoubleCheckedLockingArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <Moon x={880} y={50} r={20} />
          <Stars seed={29} count={12} x0={260} x1={800} y0={14} y1={100} />
          <Hall cx={850} y={380} w={170} h={90} pale />
          <GroundBand />
          <Caption x={480} y={428}>{vi ? 'Đền làng, ngày mồng một' : 'The village temple, first of the month'}</Caption>
        </Backdrop>

        {/* The early visitors, gathered at the door */}
        <Part node="client">
          <Crowd x={130} y={FEET} count={4} s={1.1} spacing={34} seed={2} />
        </Part>

        {/* The three-entrance gate, its middle door now open and its bar set aside */}
        <Part node="gate">
          <Gate cx={GATE} y={FEET} w={230} h={150} />
          <DoorBar x={590} y={FEET} w={70} />
        </Part>

        {/* The temple keeper with his lantern and the one key */}
        <Part node="keeper">
          <Person x={KEEPER} y={FEET} s={1.2} robe={PIGMENT.amber} pants={PIGMENT.woodDark} hat="khanXep" pose="reach" flip>
            <TempleKey x={32} y={-60} s={0.9} />
          </Person>
          <Lantern x={KEEPER + 34} y={300} r={12} cord={20} shape="tall" />
        </Part>
      </>
    )
  },
}

export default doubleCheckedLocking
