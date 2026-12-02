import { Hall, Hut, Signpost } from '../print/architecture'
import { Person } from '../print/figures'
import { Bamboo, GroundBand, Hills, Path, Sun } from '../print/nature'
import { PIGMENT } from '../print/pigments'
import { Backdrop, Caption, Part } from '../print/structure'
import type { SceneArtProps, TopicPlateDefinition } from '../types'

const dns: TopicPlateDefinition = {
  slug: 'dns',
  title: { en: 'DNS: asking the way to Mr Hai’s house', vi: 'DNS: hỏi đường đến nhà ông Hai' },
  setting: 'dawn',
  pins: [
    { nodeId: 'browser', caption: { en: 'a visitor who knows only the name', vi: 'người khách chỉ biết mỗi cái tên' }, at: [56, 368] },
    { nodeId: 'resolver', caption: { en: 'the helpful neighbour who does all the asking', vi: 'người hàng xóm nhiệt tình đi hỏi giúp' }, at: [190, 290] },
    { nodeId: 'root', caption: { en: 'the province: knows only which district to ask', vi: 'tỉnh: chỉ biết nên hỏi huyện nào' }, at: [360, 340], showName: false },
    { nodeId: 'tld', caption: { en: 'the district: knows which hamlet', vi: 'huyện: biết đúng xóm nào' }, at: [520, 340], showName: false },
    { nodeId: 'auth', caption: { en: 'a neighbour in the hamlet who knows the gate', vi: 'người trong xóm biết tận cổng nhà' }, at: [684, 340], showName: false },
    { nodeId: 'web', caption: { en: 'Mr Hai’s house, the place actually visited', vi: 'nhà ông Hai, nơi thật sự cần đến' }, at: [872, 250], side: 'left' },
  ],
  calls: [
    { id: 'ask', from: 'browser', to: 'resolver', label: 'shop.example.vn?', d: 'M90,288 C110,250 140,242 166,258' },
    { id: 'province', from: 'resolver', to: 'root', label: 'who has .vn?', d: 'M214,248 C252,196 304,194 334,240' },
    { id: 'district', from: 'resolver', to: 'tld', label: 'example.vn?', d: 'M212,236 C290,138 444,136 500,260' },
    { id: 'hamlet', from: 'resolver', to: 'auth', label: 'shop?', d: 'M208,226 C320,96 600,92 664,262' },
    { id: 'visit', from: 'browser', to: 'web', label: 'connect', d: 'M66,262 C190,30 730,22 838,230' },
  ],
  steps: [
    {
      calls: ['ask'],
      nodes: ['browser', 'resolver'],
      at: [100, 196],
      caption: { en: 'The visitor knows only a name, so a helpful neighbour sets off to find out where Mr Hai lives.', vi: 'Người khách chỉ biết tên, nên một người hàng xóm nhiệt tình đi hỏi giúp xem ông Hai ở đâu.' },
    },
    {
      calls: ['province'],
      nodes: ['resolver', 'root'],
      at: [270, 160],
      caption: { en: 'The province does not know Mr Hai, but knows which district to ask.', vi: 'Tỉnh không biết ông Hai, nhưng biết nên hỏi huyện nào.' },
    },
    {
      calls: ['district', 'hamlet'],
      nodes: ['resolver', 'tld', 'auth'],
      at: [600, 150],
      caption: { en: 'The district names the hamlet, and there a neighbour points straight to the gate.', vi: 'Huyện chỉ ra xóm, và trong xóm có người chỉ tận cổng nhà.' },
    },
    {
      calls: ['visit'],
      nodes: ['browser', 'web'],
      at: [760, 96],
      caption: { en: 'The visitor walks straight there; the neighbour remembers the way for the next one, until the news goes stale (TTL).', vi: 'Khách đi thẳng tới nơi; người hàng xóm nhớ đường cho người sau, cho đến khi tin cũ đi (TTL).' },
    },
  ],
  untagged: [],
  Art: function DnsArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <Sun x={480} y={60} r={26} />
          <Hills y={290} amp={30} seed={11} />
          <GroundBand />
          <Path points={[[0, 392], [240, 388], [480, 396], [720, 388], [960, 392]]} width={16} />
          <Bamboo x={590} y={384} h={120} seed={8} count={2} pale />
          <Caption x={360} y={424}>{vi ? 'Tỉnh' : 'Province'}</Caption>
          <Caption x={520} y={424}>{vi ? 'Huyện' : 'District'}</Caption>
          <Caption x={684} y={424}>{vi ? 'Xóm' : 'Hamlet'}</Caption>
          <Caption x={868} y={424}>{vi ? 'Nhà ông Hai' : 'Mr Hai’s house'}</Caption>
        </Backdrop>

        {/* The visitor, who knows only a name */}
        <Part node="browser">
          <Person x={56} y={380} s={1.2} robe={PIGMENT.amber} hat="nonLa" long={false} pose="hold" />
        </Part>

        {/* The neighbour who goes asking */}
        <Part node="resolver">
          <Person x={190} y={380} s={1.3} robe={PIGMENT.red} pants={PIGMENT.redDark} hat="khanXep" pose="point" />
        </Part>

        {/* The province office */}
        <Part node="root">
          <Hall cx={360} y={380} w={136} h={56} tiers={2} doors={3} glow={false} />
        </Part>

        {/* The district office */}
        <Part node="tld">
          <Hall cx={520} y={380} w={112} h={50} doors={2} glow={false} tile={PIGMENT.tileDark} />
        </Part>

        {/* A neighbour in the hamlet, pointing the way */}
        <Part node="auth">
          <Signpost x={652} y={380} h={96} bw={60} bh={26} />
          <Person x={700} y={380} s={1.1} robe={PIGMENT.green} hat="bun" pose="point" />
        </Part>

        {/* Mr Hai's house */}
        <Part node="web">
          <Hut cx={872} y={380} w={130} h={64} wall={PIGMENT.amber} />
          <Person x={930} y={380} s={0.9} robe={PIGMENT.blue} hat="khanXep" pose="wave" flip />
        </Part>
      </>
    )
  },
}

export default dns
