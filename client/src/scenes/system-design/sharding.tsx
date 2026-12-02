import { Hall, Signpost } from '../print/architecture'
import { Crowd, Person } from '../print/figures'
import { Bamboo, GroundBand, Hills, Path, Sun } from '../print/nature'
import { PIGMENT } from '../print/pigments'
import { Table } from '../print/props'
import { Ledger } from '../print/records'
import { Backdrop, Caption, Part } from '../print/structure'
import type { SceneArtProps, TopicPlateDefinition } from '../types'

const sharding: TopicPlateDefinition = {
  slug: 'sharding',
  title: { en: 'Sharding: every village keeps its own census register', vi: 'Phân mảnh: mỗi làng giữ sổ đinh riêng' },
  setting: 'dawn',
  pins: [
    { nodeId: 'app', caption: { en: 'an official from the capital with questions', vi: 'quan từ kinh thành xuống hỏi' }, at: [56, 368], showName: false },
    { nodeId: 'router', caption: { en: 'the guide who knows which village to visit', vi: 'người dẫn đường biết phải đến làng nào' }, at: [190, 290] },
    { nodeId: 'map', caption: { en: 'the list of which family lives in which village', vi: 'danh sách nhà nào thuộc làng nào' }, at: [330, 340], showName: false },
    { nodeId: 's1', caption: { en: 'a quiet hamlet with a thin register', vi: 'xóm nhỏ, sổ đinh mỏng' }, at: [500, 260], showName: false },
    { nodeId: 's2', caption: { en: 'a farming village', vi: 'làng làm ruộng' }, at: [680, 316], showName: false },
    { nodeId: 's3', caption: { en: 'a booming market town, its register filling fast', vi: 'thị trấn có chợ, sổ đinh đầy rất nhanh' }, at: [870, 236], side: 'left' },
  ],
  calls: [
    { id: 'ask', from: 'app', to: 'router', d: 'M90,288 C112,252 140,246 164,258' },
    { id: 'lookup', from: 'router', to: 'map', label: 'lookup', d: 'M218,282 C254,268 286,276 304,300' },
    { id: 'hamlet', from: 'router', to: 's1', d: 'M214,246 C300,170 420,170 474,226' },
    { id: 'village', from: 'router', to: 's2', d: 'M210,236 C330,120 590,130 660,282' },
    { id: 'town', from: 'router', to: 's3', d: 'M206,226 C340,70 760,62 846,202' },
  ],
  steps: [
    {
      calls: ['ask', 'lookup'],
      nodes: ['app', 'router', 'map'],
      at: [120, 196],
      caption: { en: 'To find a man you must first know his village: the guide looks it up on the list.', vi: 'Muốn tìm một người phải biết người đó ở làng nào: người dẫn đường tra danh sách.' },
    },
    {
      calls: ['village'],
      nodes: ['router', 's2'],
      at: [580, 170],
      caption: { en: 'With the village known, the official goes straight to that one register: the village is the shard key.', vi: 'Biết làng rồi thì đi thẳng tới đúng cuốn sổ ấy: làng chính là khóa phân mảnh.' },
    },
    {
      calls: ['hamlet', 'village', 'town'],
      nodes: ['router', 's1', 's2', 's3'],
      at: [420, 110],
      caption: { en: 'How many men in the kingdom are of age? Every village must send its total: scatter-gather.', vi: 'Cả nước có bao nhiêu trai tráng đến tuổi? Làng nào cũng phải gửi số lên: hỏi rải rồi gom.' },
    },
    {
      calls: ['town'],
      nodes: ['router', 's3'],
      at: [760, 110],
      caption: { en: 'The market town fills its register far faster than the hamlet: a hot shard that may need splitting.', vi: 'Thị trấn có chợ đầy sổ nhanh hơn hẳn xóm nhỏ: mảnh nóng, có khi phải tách đôi.' },
    },
  ],
  untagged: [],
  Art: function ShardingArt({ lang }: SceneArtProps) {
    return (
      <>
        <Backdrop>
          <Sun x={60} y={60} r={24} />
          <Hills y={300} amp={26} seed={33} />
          <GroundBand />
          <Path points={[[0, 392], [300, 388], [600, 396], [960, 390]]} width={14} />
          <Bamboo x={584} y={384} h={110} seed={3} count={2} pale />
          <Bamboo x={770} y={384} h={110} seed={6} count={2} pale />
          <Caption x={480} y={60}>{lang === 'vi' ? 'Mỗi làng một cuốn sổ đinh' : 'One register per village'}</Caption>
        </Backdrop>

        {/* The official from the capital */}
        <Part node="app">
          <Person x={56} y={380} s={1.2} robe={PIGMENT.blueDark} hat="official" pose="hold" />
        </Part>

        {/* The guide at the crossroads */}
        <Part node="router">
          <Signpost x={232} y={380} h={110} bw={64} bh={26} />
          <Person x={190} y={380} s={1.25} robe={PIGMENT.red} pants={PIGMENT.redDark} hat="khanXep" pose="point" />
        </Part>

        {/* The list of villages */}
        <Part node="map">
          <Table x={292} y={380} w={80} h={26} />
          <Ledger x={332} y={345} w={46} h={26} rows={3} />
        </Part>

        {/* A quiet hamlet */}
        <Part node="s1">
          <Hall cx={500} y={380} w={100} h={40} doors={2} glow={false} />
          <Ledger x={500} y={404} w={30} h={16} rows={1} />
        </Part>

        {/* A farming village */}
        <Part node="s2">
          <Hall cx={680} y={380} w={120} h={46} doors={3} glow={false} tile={PIGMENT.tileDark} />
          <Ledger x={680} y={406} w={40} h={20} rows={2} />
        </Part>

        {/* The booming market town */}
        <Part node="s3">
          <Hall cx={870} y={380} w={150} h={56} tiers={2} doors={4} glow={false} />
          <Ledger x={850} y={410} w={52} h={26} rows={4} />
          <Ledger x={900} y={410} w={52} h={26} rows={4} />
          <Crowd x={810} y={380} count={2} s={0.75} spacing={22} seed={20} />
        </Part>
      </>
    )
  },
}

export default sharding
