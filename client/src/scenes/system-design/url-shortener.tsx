import { Hall } from '../print/architecture'
import { Crowd, Person } from '../print/figures'
import { GroundBand } from '../print/nature'
import { INK, PIGMENT } from '../print/pigments'
import { HangingScroll, Table } from '../print/props'
import { Abacus, Ledger, Tally } from '../print/records'
import { Basket } from '../print/market'
import { Backdrop, Caption, Part } from '../print/structure'
import type { SceneArtProps, TopicPlateDefinition } from '../types'

const urlShortener: TopicPlateDefinition = {
  slug: 'url-shortener',
  title: { en: 'URL shortener: pen names and the register of writers', vi: 'Rút gọn URL: bút danh và sổ ghi tên tác giả' },
  setting: 'interior',
  pins: [
    { nodeId: 'users', caption: { en: 'readers asking for a pen name', vi: 'độc giả hỏi một bút danh' }, at: [50, 368], showName: false },
    { nodeId: 'lb', caption: { en: 'the doorkeeper who sends each reader on', vi: 'người gác cửa chỉ từng độc giả vào đúng chỗ' }, at: [160, 300], showName: false },
    { nodeId: 'redirect', caption: { en: 'the clerk who turns a pen name into a full name', vi: 'thư lại đổi bút danh ra tên thật' }, at: [280, 330], showName: false },
    { nodeId: 'cache', caption: { en: 'the famous pen names, known by heart', vi: 'những bút danh nổi tiếng, thuộc lòng' }, at: [372, 150], showName: false },
    { nodeId: 'db', caption: { en: 'the register tying each pen name to its writer', vi: 'cuốn sổ nối mỗi bút danh với tác giả' }, at: [470, 330], showName: false },
    { nodeId: 'clicks', caption: { en: 'a basket of chits, one for each ask', vi: 'giỏ thẻ, mỗi lần hỏi một thẻ' }, at: [590, 190], showName: false },
    { nodeId: 'counter', caption: { en: 'the tallier counting the chits later', vi: 'người đếm thẻ làm sau' }, at: [660, 340], showName: false },
    { nodeId: 'links', caption: { en: 'the registrar who grants new pen names', vi: 'người đăng ký cấp bút danh mới' }, at: [790, 290], showName: false },
    { nodeId: 'ids', caption: { en: 'a block of numbers reserved in advance', vi: 'một xấp số được giữ trước' }, at: [904, 340], side: 'left', showName: false },
  ],
  calls: [
    { id: 'visit', from: 'users', to: 'lb', label: 'GET /5v1ymHu', d: 'M84,290 C104,256 124,250 140,260' },
    { id: 'route', from: 'lb', to: 'redirect', d: 'M184,282 C214,270 240,276 256,300' },
    { id: 'recall', from: 'redirect', to: 'cache', label: 'code → URL', d: 'M290,262 C300,210 320,180 344,166' },
    { id: 'miss', from: 'redirect', to: 'db', label: 'on miss', d: 'M310,300 C360,280 410,282 440,304' },
    { id: 'chit', from: 'redirect', to: 'clicks', label: 'click', d: 'M300,256 C380,140 500,130 560,170' },
    { id: 'count', from: 'clicks', to: 'counter', d: 'M606,222 C630,250 646,274 652,306' },
    { id: 'new', from: 'lb', to: 'links', label: 'POST', d: 'M176,262 C320,50 680,50 770,262' },
    { id: 'number', from: 'links', to: 'ids', label: 'next block', d: 'M822,300 C850,290 868,300 880,316' },
    { id: 'register', from: 'links', to: 'db', label: 'insert', d: 'M760,320 C680,390 560,392 500,350' },
  ],
  steps: [
    {
      calls: ['visit', 'route', 'recall'],
      nodes: ['users', 'lb', 'redirect', 'cache'],
      at: [210, 190],
      caption: { en: 'A reader asks for Tản Đà; the name is famous, so the clerk answers from memory at once: a cache hit.', vi: 'Độc giả hỏi Tản Đà; bút danh nổi tiếng nên thư lại trả lời ngay theo trí nhớ: trúng bộ nhớ đệm.' },
    },
    {
      calls: ['miss'],
      nodes: ['redirect', 'db'],
      at: [380, 390],
      caption: { en: 'An obscure pen name sends him to the register instead: a cache miss.', vi: 'Một bút danh ít người biết thì phải tra sổ: trượt bộ nhớ đệm.' },
    },
    {
      calls: ['chit', 'count'],
      nodes: ['redirect', 'clicks', 'counter'],
      at: [470, 110],
      caption: { en: 'Each ask drops a chit in the basket, counted later without holding up the reader.', vi: 'Mỗi lần hỏi bỏ một thẻ vào giỏ, đếm sau mà không bắt độc giả chờ.' },
    },
    {
      calls: ['new', 'number', 'register'],
      nodes: ['lb', 'links', 'ids', 'db'],
      at: [860, 200],
      caption: { en: 'A new writer gets a pen name no one else has, taken from a block of numbers set aside in advance.', vi: 'Tác giả mới được cấp bút danh không trùng ai, lấy từ một xấp số giữ sẵn.' },
    },
  ],
  untagged: [],
  Art: function UrlShortenerArt({ lang }: SceneArtProps) {
    return (
      <>
        <Backdrop>
          <Hall cx={480} y={120} w={760} h={30} doors={8} glow={false} pale />
          <GroundBand />
          <Caption x={480} y={424}>{lang === 'vi' ? 'Tản Đà là Nguyễn Khắc Hiếu' : 'Tản Đà is Nguyễn Khắc Hiếu'}</Caption>
        </Backdrop>

        <Part node="users">
          <Crowd x={50} y={380} count={2} s={1.0} spacing={28} seed={52} />
        </Part>
        <Part node="lb">
          <Person x={160} y={380} s={1.15} robe={PIGMENT.red} pants={PIGMENT.redDark} hat="khanXep" pose="point" />
        </Part>
        <Part node="redirect">
          <Person x={280} y={380} s={1.1} robe={PIGMENT.blueDark} hat="khanXep" pose="hold" />
        </Part>

        {/* The famous names, hung on the wall */}
        <Part node="cache">
          <HangingScroll x={340} y={140} w={64} h={72} lines={4} />
        </Part>

        <Part node="db">
          <Table x={420} y={380} w={100} h={30} />
          <Ledger x={470} y={341} w={64} h={34} rows={5} />
        </Part>

        {/* The basket of chits on a hook */}
        <Part node="clicks">
          <line x1={590} y1={140} x2={590} y2={172} stroke={INK} strokeWidth={2} />
          <Basket x={590} y={218} w={50} fill={PIGMENT.straw} />
        </Part>

        <Part node="counter">
          <Table x={610} y={380} w={90} h={26} />
          <Abacus x={618} y={345} w={60} h={34} />
          <Person x={706} y={380} s={1.0} robe={PIGMENT.amber} hat="khanXep" pose="work" flip />
        </Part>

        <Part node="links">
          <Person x={790} y={380} s={1.15} robe={PIGMENT.green} hat="official" pose="hold" />
        </Part>

        <Part node="ids">
          {[0, 1, 2, 3].map(i => <Tally key={i} x={888 + i * 12} y={380 - (i % 2) * 4} w={10} h={44} color={PIGMENT.straw} />)}
        </Part>
      </>
    )
  },
}

export default urlShortener
