import { Hall, Hut } from '../print/architecture'
import { Person } from '../print/figures'
import { GroundBand, Hills, Moon, Path } from '../print/nature'
import { PIGMENT, TINT } from '../print/pigments'
import { Table } from '../print/props'
import { Dispatch, SealStamp } from '../print/records'
import { Backdrop, Caption, Part } from '../print/structure'
import type { SceneArtProps, TopicPlateDefinition } from '../types'

const logicalClocks: TopicPlateDefinition = {
  slug: 'logical-clocks',
  title: { en: 'Logical clocks: family letters with no dates', vi: 'Đồng hồ logic: những lá thư nhà không ghi ngày' },
  setting: 'dusk',
  pins: [
    { nodeId: 'client', caption: { en: 'the mother, proposing the death-anniversary feast', vi: 'người mẹ, đề nghị ngày làm giỗ' }, at: [70, 334] },
    { nodeId: 'coord', caption: { en: 'the post clerk who stamps each letter with what its writer had read', vi: 'người ở bưu cục đóng dấu lên mỗi lá thư: người viết đã đọc những gì' }, at: [250, 250], showName: false },
    { nodeId: 'r1', caption: { en: 'the son’s house in Hà Nội: “the twelfth is fine”', vi: 'nhà con trai ở Hà Nội: “ngày mười hai được ạ”' }, at: [520, 190], showName: false },
    { nodeId: 'r2', caption: { en: 'the aunt’s house in Huế, keeping a copy of every letter', vi: 'nhà dì ở Huế, giữ bản chép của mọi lá thư' }, at: [690, 300], showName: false },
    { nodeId: 'r3', caption: { en: 'the daughter’s house in Sài Gòn: “can we make it the fourteenth?”', vi: 'nhà con gái ở Sài Gòn: “dời sang ngày mười bốn được không?”' }, at: [870, 230], side: 'left', showName: false },
  ],
  calls: [
    { id: 'propose', from: 'client', to: 'coord', label: 'put with context', d: 'M100,320 C150,276 190,250 224,250' },
    { id: 'toHanoi', from: 'coord', to: 'r1', d: 'M272,232 C340,180 430,170 494,184' },
    { id: 'toHue', from: 'coord', to: 'r2', d: 'M276,262 C400,300 560,310 664,302' },
    { id: 'toSaigon', from: 'coord', to: 'r3', d: 'M268,228 C400,100 760,100 850,210' },
    { id: 'sonReply', from: 'r1', to: 'coord', kind: 'return', d: 'M496,204 C420,226 330,240 278,246' },
    { id: 'daughterReply', from: 'r3', to: 'coord', kind: 'return', d: 'M846,246 C700,250 420,262 278,258' },
    { id: 'both', from: 'coord', to: 'client', kind: 'return', d: 'M226,268 C180,300 130,330 98,336' },
  ],
  steps: [
    {
      calls: ['propose', 'toHanoi', 'toHue', 'toSaigon'],
      nodes: ['client', 'coord', 'r1', 'r2', 'r3'],
      at: [400, 120],
      caption: { en: 'Mother proposes the twelfth; the letter is numbered one higher than the last she read and copied to every house.', vi: 'Mẹ đề nghị ngày mười hai; lá thư được đánh số cao hơn một so với lá cuối mẹ đã đọc, rồi gửi tới mọi nhà.' },
    },
    {
      calls: ['sonReply', 'daughterReply'],
      nodes: ['r1', 'r3', 'coord'],
      at: [600, 330],
      caption: { en: 'Both children reply, each having read the proposal but not each other: their counts are concurrent.', vi: 'Hai người con cùng trả lời, đều đã đọc thư đề nghị nhưng chưa thấy thư của nhau: hai vector là đồng thời.' },
    },
    {
      calls: ['both'],
      nodes: ['coord', 'client'],
      at: [140, 190],
      caption: { en: 'Both letters go back to Mother together; she decides, instead of letting the later arrival win.', vi: 'Cả hai lá thư cùng về tay mẹ; mẹ tự quyết, chứ không để lá đến sau thì thắng.' },
    },
  ],
  untagged: [],
  Art: function LogicalClocksArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <Moon x={880} y={60} r={20} />
          <Hills y={240} amp={30} seed={23} step={100} />
          <GroundBand />
          <Path points={[[0, 396], [300, 390], [620, 398], [960, 392]]} width={14} />
          <Caption x={520} y={424}>{vi ? 'Hà Nội · Huế · Sài Gòn' : 'Hà Nội · Huế · Sài Gòn'}</Caption>
        </Backdrop>

        {/* Mother writing at home */}
        <Part node="client">
          <Person x={70} y={380} s={1.1} robe={PIGMENT.red} hat="bun" pose="hold">
            <Dispatch x={0} y={-58} w={26} h={18} />
          </Person>
        </Part>

        {/* The post clerk */}
        <Part node="coord">
          <Table x={200} y={380} w={100} h={30} />
          <SealStamp x={226} y={350} s={0.8} />
          <Dispatch x={262} y={344} w={30} h={20} rotate={-6} />
          <Person x={250} y={350} s={0.9} robe={PIGMENT.blueDark} hat="official" pose="work" />
        </Part>

        {/* The son in Hà Nội */}
        <Part node="r1">
          <Hall cx={520} y={290} w={120} h={40} doors={2} glow={false} />
        </Part>

        {/* The aunt in Huế */}
        <Part node="r2">
          <Hut cx={690} y={380} w={110} h={64} wall={TINT.yellow} />
        </Part>

        {/* The daughter in Sài Gòn */}
        <Part node="r3">
          <Hut cx={880} y={320} w={100} h={56} stilts={18} />
          <Person x={830} y={380} s={0.9} robe={PIGMENT.green} hat="nonLa" pose="hold" />
        </Part>
      </>
    )
  },
}

export default logicalClocks
