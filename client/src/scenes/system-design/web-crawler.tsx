import { Hut, Signpost } from '../print/architecture'
import { Crowd, Person } from '../print/figures'
import { Bamboo, GroundBand, Hills, Path, Sun } from '../print/nature'
import { PIGMENT } from '../print/pigments'
import { Scroll, Table } from '../print/props'
import { Chest, Ledger } from '../print/records'
import { Backdrop, Caption, Part } from '../print/structure'
import type { SceneArtProps, TopicPlateDefinition } from '../types'

const webCrawler: TopicPlateDefinition = {
  slug: 'web-crawler',
  title: { en: 'Web crawler: collecting folk songs village by village', vi: 'Trình thu thập web: đi sưu tầm ca dao từng làng' },
  setting: 'dawn',
  pins: [
    { nodeId: 'seeds', caption: { en: 'the first few villages to visit', vi: 'mấy làng đầu tiên cần đến' }, at: [50, 368], showName: false },
    { nodeId: 'frontier', caption: { en: 'the list of villages still to visit', vi: 'danh sách làng còn phải đến' }, at: [170, 300], showName: false },
    { nodeId: 'fetchers', caption: { en: 'collectors on the road, never the same village every day', vi: 'người sưu tầm trên đường, không đến một làng mỗi ngày' }, at: [300, 300], showName: false },
    { nodeId: 'dns', caption: { en: 'a signpost remembered from the last trip', vi: 'tấm biển chỉ đường nhớ từ chuyến trước' }, at: [410, 200], showName: false },
    { nodeId: 'web', caption: { en: 'a village whose people sing for the collector', vi: 'làng có người hát cho người sưu tầm nghe' }, at: [560, 260], showName: false },
    { nodeId: 'parser', caption: { en: 'the scribe writing each song down', vi: 'người chép từng bài hát' }, at: [700, 340], showName: false },
    { nodeId: 'html', caption: { en: 'the chest of written songs', vi: 'tráp đựng các bài đã chép' }, at: [810, 360], showName: false },
    { nodeId: 'seen', caption: { en: 'the notebook of songs already recorded', vi: 'sổ ghi những bài đã sưu tầm' }, at: [904, 280], side: 'left' },
  ],
  calls: [
    { id: 'start', from: 'seeds', to: 'frontier', d: 'M84,290 C110,260 134,256 150,268' },
    { id: 'next', from: 'frontier', to: 'fetchers', label: 'next URL', d: 'M200,280 C230,262 258,262 276,276' },
    { id: 'ask-way', from: 'fetchers', to: 'dns', d: 'M310,256 C330,220 360,204 384,204' },
    { id: 'visit', from: 'fetchers', to: 'web', label: 'GET page', d: 'M330,270 C420,226 490,226 530,250' },
    { id: 'bring', from: 'fetchers', to: 'parser', d: 'M320,320 C460,400 600,392 676,350' },
    { id: 'keep', from: 'parser', to: 'html', label: 'compressed', d: 'M730,330 C756,322 776,326 790,338' },
    { id: 'check', from: 'parser', to: 'seen', label: 'new links', d: 'M720,300 C780,250 840,240 876,258' },
    { id: 'queue', from: 'seen', to: 'frontier', label: 'unseen only', d: 'M890,230 C760,60 300,60 196,264' },
  ],
  steps: [
    {
      calls: ['start', 'next'],
      nodes: ['seeds', 'frontier', 'fetchers'],
      at: [110, 196],
      caption: { en: 'The trip starts from a few villages; the list of places still to visit is the frontier.', vi: 'Chuyến đi bắt đầu từ vài làng; danh sách nơi còn phải đến là biên giới thu thập.' },
    },
    {
      calls: ['ask-way', 'visit'],
      nodes: ['fetchers', 'dns', 'web'],
      at: [500, 150],
      caption: { en: 'A collector finds the way and visits, but never descends on the same village every day: politeness.', vi: 'Người sưu tầm tìm đường rồi đến làng, nhưng không ngày nào cũng tới một làng: phép lịch sự.' },
    },
    {
      calls: ['bring', 'keep'],
      nodes: ['fetchers', 'parser', 'html'],
      at: [560, 400],
      caption: { en: 'The songs are written down and kept in the chest.', vi: 'Các bài hát được chép lại và cất vào tráp.' },
    },
    {
      calls: ['check', 'queue'],
      nodes: ['parser', 'seen', 'frontier'],
      at: [600, 100],
      caption: { en: 'Singers mention other villages; only songs not yet in the notebook add a village to the list: deduplication.', vi: 'Người hát nhắc tới làng khác; chỉ bài chưa có trong sổ mới thêm làng vào danh sách: chống trùng lặp.' },
    },
  ],
  untagged: [],
  Art: function WebCrawlerArt({ lang }: SceneArtProps) {
    return (
      <>
        <Backdrop>
          <Sun x={60} y={56} r={22} />
          <Hills y={290} amp={26} seed={81} />
          <GroundBand />
          <Path points={[[0, 394], [300, 388], [600, 396], [960, 390]]} width={14} />
          <Bamboo x={480} y={384} h={110} seed={18} count={2} pale />
          <Caption x={300} y={424}>{lang === 'vi' ? 'Làng nào cũng có câu hát' : 'Every village has its songs'}</Caption>
        </Backdrop>

        <Part node="seeds">
          <Person x={50} y={380} s={1.1} robe={PIGMENT.blueDark} hat="khanXep" pose="hold" />
          <Scroll x={50} y={318} w={26} h={20} lines={2} />
        </Part>
        <Part node="frontier">
          <Table x={136} y={380} w={74} h={26} />
          <Scroll x={174} y={348} w={52} h={30} lines={4} seal={false} />
        </Part>
        <Part node="fetchers">
          <Person x={290} y={380} s={1.05} robe={PIGMENT.amber} hat="nonLa" long={false} pose="point" />
          <Person x={330} y={380} s={0.95} robe={PIGMENT.leaf} hat="nonLa" long={false} />
        </Part>
        <Part node="dns">
          <Signpost x={410} y={380} h={150} bw={70} bh={26} />
        </Part>
        <Part node="web">
          <Hut cx={570} y={380} w={110} h={56} wall={PIGMENT.straw} />
          <Crowd x={620} y={380} count={2} s={0.85} spacing={24} seed={74} />
        </Part>
        <Part node="parser">
          <Table x={660} y={380} w={70} h={26} />
          <Ledger x={694} y={347} w={40} h={22} rows={3} />
        </Part>
        <Part node="html">
          <Chest x={810} y={380} w={64} h={42} />
        </Part>
        <Part node="seen">
          <Person x={904} y={380} s={1.05} robe={PIGMENT.red} hat="bun" pose="hold" flip />
          <Ledger x={886} y={326} w={34} h={20} rows={2} />
        </Part>
      </>
    )
  },
}

export default webCrawler
