import { Crowd, Person } from '../print/figures'
import { Basket } from '../print/market'
import { GroundBand, Tree } from '../print/nature'
import { INK, PAPER_LIGHT, PIGMENT } from '../print/pigments'
import { Table } from '../print/props'
import { Abacus, Ledger } from '../print/records'
import { Backdrop, Caption, Part } from '../print/structure'
import type { SceneArtProps, TopicPlateDefinition } from '../types'

/** A bound book of sayings on a stand, `x` its centre and `y` the floor. */
function SayingsBook({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 4} y={y - 60} width={8} height={60} fill={PIGMENT.woodDark} stroke={INK} strokeWidth={2} />
      <path d={`M${x - 40},${y - 60} L${x + 40},${y - 60} L${x + 44},${y - 70} L${x - 44},${y - 70} Z`} fill={PIGMENT.wood} stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
      <rect x={x - 38} y={y - 112} width={76} height={42} rx={2} fill={PAPER_LIGHT} stroke={INK} strokeWidth={2.4} />
      <line x1={x} y1={y - 112} x2={x} y2={y - 70} stroke={INK} strokeWidth={2} />
      {[0, 1, 2].map(i => (
        <g key={i}>
          <line x1={x - 32} y1={y - 102 + i * 10} x2={x - 8} y2={y - 102 + i * 10} stroke={INK} strokeWidth={1.6} />
          <line x1={x + 8} y1={y - 102 + i * 10} x2={x + 30} y2={y - 102 + i * 10} stroke={INK} strokeWidth={1.6} />
        </g>
      ))}
      <rect x={x + 26} y={y - 118} width={8} height={14} fill={PIGMENT.red} stroke={INK} strokeWidth={1.4} />
    </g>
  )
}

const searchAutocomplete: TopicPlateDefinition = {
  slug: 'search-autocomplete',
  title: { en: 'Search autocomplete: finishing half a proverb', vi: 'Gợi ý tìm kiếm: nói nửa câu, người nghe nối nốt' },
  setting: 'dusk',
  pins: [
    { nodeId: 'user', caption: { en: 'someone starting a proverb', vi: 'người bắt đầu một câu tục ngữ' }, at: [50, 368], showName: false },
    { nodeId: 'cdn', caption: { en: 'a neighbour close by who finishes it at once', vi: 'người hàng xóm đứng gần nối ngay' }, at: [170, 300], showName: false },
    { nodeId: 'suggest', caption: { en: 'the listeners who know the popular endings', vi: 'những người nghe thuộc các câu quen' }, at: [300, 290], showName: false },
    { nodeId: 'snapshot', caption: { en: 'the book of sayings everyone learned from', vi: 'cuốn sách tục ngữ mọi người học theo' }, at: [440, 330], showName: false },
    { nodeId: 'builder', caption: { en: 'the scholar who compiles a new edition', vi: 'thầy đồ soạn lại bản mới' }, at: [570, 290], showName: false },
    { nodeId: 'counter', caption: { en: 'the tally of how often each saying is used', vi: 'bảng đếm mỗi câu được dùng bao nhiêu lần' }, at: [690, 340], showName: false },
    { nodeId: 'log', caption: { en: 'a basket of every saying overheard', vi: 'giỏ ghi mọi câu nghe được' }, at: [800, 300], showName: false },
    { nodeId: 'search', caption: { en: 'the old teacher asked for the whole saying', vi: 'ông giáo già được hỏi cả câu' }, at: [904, 250], side: 'left' },
  ],
  calls: [
    { id: 'begin', from: 'user', to: 'cdn', label: 'q=ph', d: 'M82,290 C104,256 128,250 148,262' },
    { id: 'pass', from: 'cdn', to: 'suggest', label: 'miss', d: 'M194,270 C226,250 256,250 276,264' },
    { id: 'load', from: 'snapshot', to: 'suggest', label: 'load new version', d: 'M410,290 C380,276 350,276 326,284' },
    { id: 'compile', from: 'builder', to: 'snapshot', d: 'M546,300 C516,296 490,300 470,312' },
    { id: 'tally', from: 'counter', to: 'builder', d: 'M666,322 C640,304 614,296 594,296' },
    { id: 'collect', from: 'log', to: 'counter', d: 'M776,312 C750,316 728,322 714,332' },
    { id: 'overhear', from: 'search', to: 'log', label: 'every search', d: 'M880,262 C860,270 840,280 824,290' },
    { id: 'ask', from: 'user', to: 'search', label: 'search', d: 'M70,264 C200,40 760,30 880,224' },
  ],
  steps: [
    {
      calls: ['begin', 'pass'],
      nodes: ['user', 'cdn', 'suggest'],
      at: [110, 190],
      caption: { en: '“Uống nước…”, and the listeners finish “…nhớ nguồn” at once: the best endings are kept at each beginning.', vi: '“Uống nước…”, người nghe nối ngay “…nhớ nguồn”: câu nối hay nhất được giữ sẵn ở mỗi phần đầu.' },
    },
    {
      calls: ['ask', 'overhear'],
      nodes: ['user', 'search', 'log'],
      at: [700, 120],
      caption: { en: 'Every full question to the old teacher is overheard and noted down.', vi: 'Mỗi lần hỏi ông giáo cả câu đều được nghe và ghi lại.' },
    },
    {
      calls: ['collect', 'tally'],
      nodes: ['log', 'counter', 'builder'],
      at: [744, 186],
      caption: { en: 'The notes are counted: the more often a saying is used, the higher it ranks.', vi: 'Các ghi chép được đếm: câu nào dùng càng nhiều thì xếp càng cao.' },
    },
    {
      calls: ['compile', 'load'],
      nodes: ['builder', 'snapshot', 'suggest'],
      at: [470, 210],
      caption: { en: 'A new edition is compiled and learned, so a brand-new expression only appears after the rebuild.', vi: 'Bản mới được soạn và học thuộc, nên câu nói mới chỉ xuất hiện sau khi soạn lại.' },
    },
  ],
  untagged: [],
  Art: function SearchAutocompleteArt({ lang }: SceneArtProps) {
    return (
      <>
        <Backdrop>
          <Tree x={380} y={300} s={1.0} pale />
          <GroundBand />
          <Caption x={300} y={424}>{lang === 'vi' ? 'Uống nước… nhớ nguồn' : 'Uống nước… nhớ nguồn: drink water, remember the source'}</Caption>
        </Backdrop>

        <Part node="user">
          <Person x={50} y={380} s={1.1} robe={PIGMENT.amber} hat="nonLa" long={false} pose="wave" />
        </Part>
        <Part node="cdn">
          <Person x={170} y={380} s={1.05} robe={PIGMENT.green} hat="bun" pose="point" flip />
        </Part>
        <Part node="suggest">
          <Crowd x={300} y={380} count={3} s={0.95} spacing={26} seed={84} />
        </Part>
        <Part node="snapshot">
          <SayingsBook x={440} y={380} />
        </Part>
        <Part node="builder">
          <Person x={570} y={380} s={1.1} robe={PIGMENT.blueDark} hat="khanXep" pose="work" flip />
        </Part>
        <Part node="counter">
          <Table x={650} y={380} w={80} h={26} />
          <Abacus x={660} y={345} w={60} h={34} />
        </Part>
        <Part node="log">
          <Basket x={800} y={380} w={52} fill={PIGMENT.white} />
          <Ledger x={800} y={346} w={30} h={16} rows={2} />
        </Part>
        <Part node="search">
          <Person x={904} y={380} s={1.15} robe={PIGMENT.redDark} hat="khanXep" pose="hold" flip />
        </Part>
      </>
    )
  },
}

export default searchAutocomplete
