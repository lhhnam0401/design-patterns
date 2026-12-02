import { Gate, Hut, Wall } from '../print/architecture'
import { Person } from '../print/figures'
import { Basket, Stall } from '../print/market'
import { Bamboo, GroundBand, Sun, Tree } from '../print/nature'
import { PIGMENT } from '../print/pigments'
import { Table } from '../print/props'
import { Ledger, NoticeBoard, SealStamp } from '../print/records'
import { Backdrop, Caption, Part } from '../print/structure'
import { Motorbike } from '../print/vehicles'
import type { SceneArtProps, TopicPlateDefinition } from '../types'

const apiGateway: TopicPlateDefinition = {
  slug: 'api-gateway',
  title: { en: 'API gateway: the watchman at the village gate', vi: 'API gateway: tuần đinh ở cổng làng' },
  setting: 'dawn',
  pins: [
    { nodeId: 'mobile', caption: { en: 'a visitor who rides in', vi: 'khách đi xe máy tới' }, at: [50, 300] },
    { nodeId: 'web', caption: { en: 'a visitor who walks in', vi: 'khách đi bộ tới' }, at: [150, 368], showName: false },
    { nodeId: 'gateway', caption: { en: 'the watchman: one entrance for every visitor', vi: 'tuần đinh: một cổng cho mọi người khách' }, at: [300, 236] },
    { nodeId: 'idp', caption: { en: 'the official who vouches for a visitor’s papers', vi: 'lý trưởng xác nhận giấy tờ của khách' }, at: [430, 330], showName: false },
    { nodeId: 'orders', caption: { en: 'the household that sells', vi: 'nhà buôn bán' }, at: [570, 290], showName: false },
    { nodeId: 'users', caption: { en: 'the household that keeps the family register', vi: 'nhà giữ sổ hộ tịch' }, at: [716, 290], showName: false },
    { nodeId: 'search', caption: { en: 'the notice board where anything can be looked up', vi: 'bảng tin nơi tra được mọi điều' }, at: [880, 290], side: 'left', showName: false },
  ],
  calls: [
    { id: 'ride', from: 'mobile', to: 'gateway', d: 'M80,270 C140,190 220,180 262,232' },
    { id: 'walk', from: 'web', to: 'gateway', d: 'M176,290 C200,262 224,262 244,276' },
    { id: 'verify', from: 'gateway', to: 'idp', label: 'verify token', d: 'M352,268 C378,262 396,270 410,290' },
    { id: 'to-orders', from: 'gateway', to: 'orders', label: '/orders', d: 'M330,216 C400,160 500,160 552,252' },
    { id: 'to-users', from: 'gateway', to: 'users', label: '/users', d: 'M324,204 C420,118 620,116 696,252' },
    { id: 'to-search', from: 'gateway', to: 'search', label: '/search', d: 'M318,192 C440,70 780,64 860,252' },
  ],
  steps: [
    {
      calls: ['ride', 'walk'],
      nodes: ['mobile', 'web', 'gateway'],
      at: [140, 190],
      caption: { en: 'Whether they ride or walk, every visitor comes through the one gate, where the watchman asks who they are.', vi: 'Dù đi xe hay đi bộ, khách nào cũng qua một cổng, nơi tuần đinh hỏi là ai.' },
    },
    {
      calls: ['verify'],
      nodes: ['gateway', 'idp'],
      at: [470, 180],
      caption: { en: 'The official checks the papers once, so no household has to guard its own door against strangers.', vi: 'Lý trưởng xem giấy tờ một lần, nên nhà nào cũng không phải tự canh cửa với người lạ.' },
    },
    {
      calls: ['to-orders', 'to-users'],
      nodes: ['gateway', 'orders', 'users'],
      at: [640, 140],
      caption: { en: 'Then the watchman points each guest to the right household.', vi: 'Rồi tuần đinh chỉ mỗi người khách đến đúng nhà cần tìm.' },
    },
    {
      calls: ['to-search'],
      nodes: ['gateway', 'search'],
      at: [800, 90],
      caption: { en: 'The gate only directs; settling a dispute between families belongs inside, not at the gate.', vi: 'Cổng làng chỉ dẫn đường; việc phân xử giữa các nhà phải làm bên trong, không làm ở cổng.' },
    },
  ],
  untagged: [],
  Art: function ApiGatewayArt({ lang }: SceneArtProps) {
    return (
      <>
        <Backdrop>
          <Sun x={150} y={64} r={26} />
          <Bamboo x={370} y={340} h={130} seed={4} count={6} pale />
          <Wall x={372} y={346} w={588} h={30} pale />
          <Tree x={640} y={340} s={0.7} pale />
          <GroundBand />
          <Caption x={660} y={424}>{lang === 'vi' ? 'Trong làng' : 'Inside the village'}</Caption>
        </Backdrop>

        {/* A visitor on a motorbike */}
        <Part node="mobile">
          <Motorbike x={56} y={380} s={0.8} color={PIGMENT.blue} />
          <Person x={44} y={360} s={0.95} robe={PIGMENT.amber} hat="nonLa" long={false} pose="hold" />
        </Part>

        {/* A visitor on foot */}
        <Part node="web">
          <Person x={150} y={380} s={1.15} robe={PIGMENT.green} hat="bun" pose="stand" />
        </Part>

        {/* The village gate and its watchman */}
        <Part node="gateway">
          <Gate cx={300} y={380} w={150} h={110} />
          <Person x={248} y={380} s={1.05} robe={PIGMENT.red} pants={PIGMENT.redDark} hat="khanXep" pose="point" />
        </Part>

        {/* The official with his seal */}
        <Part node="idp">
          <Table x={404} y={380} w={64} h={24} />
          <SealStamp x={420} y={356} s={0.8} />
          <Person x={452} y={380} s={1.05} robe={PIGMENT.blueDark} hat="official" pose="hold" flip />
        </Part>

        {/* The household that sells */}
        <Part node="orders">
          <Stall x={570} y={380} w={110} h={96}>
            <Basket x={550} y={346} w={36} />
            <Basket x={590} y={346} w={36} fill={PIGMENT.leaf} />
          </Stall>
        </Part>

        {/* The household with the family register */}
        <Part node="users">
          <Hut cx={716} y={380} w={116} h={58} wall={PIGMENT.amber} />
          <Ledger x={700} y={366} w={34} h={20} rows={2} />
        </Part>

        {/* The village notice board */}
        <Part node="search">
          <NoticeBoard x={878} y={380} w={120} h={80} notes={3} />
        </Part>
      </>
    )
  },
}

export default apiGateway
