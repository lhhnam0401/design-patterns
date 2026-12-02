import { Hall } from '../print/architecture'
import { Person } from '../print/figures'
import { Basket } from '../print/market'
import { GroundBand, Hills, Path, Sun } from '../print/nature'
import { PIGMENT } from '../print/pigments'
import { Scroll, Table } from '../print/props'
import { Ledger, NoticeBoard } from '../print/records'
import { Backdrop, Caption, Part } from '../print/structure'
import type { SceneArtProps, TopicPlateDefinition } from '../types'

const newsFeed: TopicPlateDefinition = {
  slug: 'news-feed',
  title: { en: 'News feed: notices copied to every household’s gate', vi: 'Bảng tin: thông báo chép tới cổng từng nhà' },
  setting: 'dawn',
  pins: [
    { nodeId: 'author', caption: { en: 'a villager with news to share', vi: 'người dân có tin muốn báo' }, at: [46, 368], showName: false },
    { nodeId: 'posts', caption: { en: 'the clerk at the communal house', vi: 'thư lại ở đình làng' }, at: [150, 300], showName: false },
    { nodeId: 'postsDb', caption: { en: 'the board at the communal house, keeping every notice', vi: 'bảng tin ở đình, giữ mọi thông báo' }, at: [262, 230], showName: false },
    { nodeId: 'events', caption: { en: 'a basket of new notices waiting to go out', vi: 'giỏ thông báo mới chờ mang đi' }, at: [372, 340], showName: false },
    { nodeId: 'fanout', caption: { en: 'messengers who copy each notice to every gate', vi: 'người đưa tin chép thông báo tới từng cổng' }, at: [480, 290], showName: false },
    { nodeId: 'graph', caption: { en: 'the list of who wants whose news', vi: 'danh sách nhà nào muốn nghe tin của ai' }, at: [590, 340], showName: false },
    { nodeId: 'feedCache', caption: { en: 'the small board at a household’s gate', vi: 'tấm bảng nhỏ ở cổng nhà' }, at: [710, 240], showName: false },
    { nodeId: 'feed', caption: { en: 'a grandchild who reads the board aloud', vi: 'đứa cháu đọc to bảng tin' }, at: [810, 300], showName: false },
    { nodeId: 'reader', caption: { en: 'grandmother, hearing the news at home', vi: 'bà nghe tin ngay ở nhà' }, at: [912, 368], side: 'left' },
  ],
  calls: [
    { id: 'write', from: 'author', to: 'posts', label: 'POST /posts', d: 'M78,290 C96,258 116,252 132,262' },
    { id: 'pin', from: 'posts', to: 'postsDb', d: 'M170,262 C190,226 212,216 234,222' },
    { id: 'basket', from: 'posts', to: 'events', d: 'M178,300 C250,350 310,352 346,336' },
    { id: 'collect', from: 'events', to: 'fanout', d: 'M396,316 C420,296 440,290 458,294' },
    { id: 'who', from: 'fanout', to: 'graph', label: 'followers', d: 'M508,304 C540,300 560,310 572,324' },
    { id: 'copy', from: 'fanout', to: 'feedCache', label: 'push IDs', d: 'M500,256 C560,180 640,180 684,222' },
    { id: 'ask', from: 'reader', to: 'feed', label: 'GET /feed', d: 'M886,300 C866,280 850,278 836,284' },
    { id: 'read', from: 'feed', to: 'feedCache', d: 'M790,272 C770,252 752,248 736,252' },
  ],
  steps: [
    {
      calls: ['write', 'pin', 'basket'],
      nodes: ['author', 'posts', 'postsDb', 'events'],
      at: [100, 190],
      caption: { en: 'A notice is pinned on the board at the communal house and dropped in the basket of news to send out.', vi: 'Thông báo được dán lên bảng ở đình và bỏ vào giỏ tin chờ mang đi.' },
    },
    {
      calls: ['collect', 'who', 'copy'],
      nodes: ['events', 'fanout', 'graph', 'feedCache'],
      at: [560, 150],
      caption: { en: 'Messengers check who wants this news and copy it onto each household’s gate board: fan-out on write.', vi: 'Người đưa tin xem nhà nào muốn tin này rồi chép lên bảng ở cổng từng nhà: phát tán khi ghi.' },
    },
    {
      calls: ['ask', 'read'],
      nodes: ['reader', 'feed', 'feedCache'],
      at: [870, 200],
      caption: { en: 'Reading is instant, because the news is already at home; the chief’s notices stay on the big board for all to glance at.', vi: 'Đọc tin tức thì, vì tin đã ở sẵn nhà; thông báo của lý trưởng vẫn để ở bảng lớn cho mọi người xem.' },
    },
  ],
  untagged: [],
  Art: function NewsFeedArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <Sun x={880} y={56} r={22} />
          <Hills y={290} amp={24} seed={71} />
          <Hall cx={200} y={270} w={260} h={44} doors={3} glow={false} pale />
          <GroundBand />
          <Path points={[[300, 394], [500, 388], [700, 396], [960, 390]]} width={14} />
          <Caption x={200} y={424}>{vi ? 'Đình làng' : 'Communal house'}</Caption>
          <Caption x={810} y={424}>{vi ? 'Ở nhà' : 'At home'}</Caption>
        </Backdrop>

        <Part node="author">
          <Person x={46} y={380} s={1.05} robe={PIGMENT.amber} hat="nonLa" long={false} pose="hold" />
          <Scroll x={46} y={318} w={24} h={18} lines={2} />
        </Part>
        <Part node="posts">
          <Person x={150} y={380} s={1.1} robe={PIGMENT.blueDark} hat="khanXep" pose="reach" />
        </Part>
        <Part node="postsDb">
          <NoticeBoard x={262} y={380} w={110} h={86} notes={4} />
        </Part>
        <Part node="events">
          <Basket x={372} y={380} w={52} fill={PIGMENT.white} />
        </Part>
        <Part node="fanout">
          <Person x={466} y={380} s={1.0} robe={PIGMENT.red} hat="nonLa" long={false} pose="hold" />
          <Person x={500} y={380} s={0.95} robe={PIGMENT.green} hat="nonLa" long={false} pose="point" />
        </Part>
        <Part node="graph">
          <Table x={560} y={380} w={64} h={24} />
          <Ledger x={592} y={347} w={40} h={22} rows={3} />
        </Part>
        <Part node="feedCache">
          <NoticeBoard x={712} y={380} w={70} h={56} notes={2} legs={60} />
        </Part>
        <Part node="feed">
          <Person x={810} y={380} s={0.9} robe={PIGMENT.leaf} hat="topknot" long={false} pose="point" flip />
        </Part>
        <Part node="reader">
          <Person x={912} y={380} s={1.1} robe={PIGMENT.blue} hat="bun" pose="stand" flip />
        </Part>
      </>
    )
  },
}

export default newsFeed
