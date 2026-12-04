import { Person } from '../print/figures'
import { GroundBand, Moon, Stars } from '../print/nature'
import { INK, PIGMENT, TINT } from '../print/pigments'
import { HangingScroll, Shelf, Table } from '../print/props'
import { Dispatch, Ledger } from '../print/records'
import { Basket } from '../print/market'
import { Backdrop, Caption, Part } from '../print/structure'
import type { SceneArtProps, TopicPlateDefinition } from '../types'

/** The wheel of the sixty-year cycle, `x, y` its centre. */
function CycleWheel({ x, y, r = 26 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={PIGMENT.white} stroke={INK} strokeWidth={2.2} />
      <circle cx={x} cy={y} r={r * 0.55} fill={PIGMENT.yellow} stroke={INK} strokeWidth={1.6} />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2
        const f = (n: number) => Math.round(n * 10) / 10
        return <line key={i} x1={f(x + Math.cos(a) * r * 0.55)} y1={f(y + Math.sin(a) * r * 0.55)} x2={f(x + Math.cos(a) * r)} y2={f(y + Math.sin(a) * r)} stroke={INK} strokeWidth={1.2} />
      })}
    </g>
  )
}

/** A carved printing block on a bench, `x` its left end, `y` the floor. */
function PrintingBench({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <Table x={x} y={y} w={110} h={30} />
      <rect x={x + 12} y={y - 52} width={50} height={18} fill={PIGMENT.wood} stroke={INK} strokeWidth={2} />
      {[0, 1, 2, 3].map(i => <line key={i} x1={x + 18 + i * 11} y1={y - 48} x2={x + 18 + i * 11} y2={y - 38} stroke={PIGMENT.woodDark} strokeWidth={2} />)}
      <rect x={x + 70} y={y - 46} width={32} height={12} fill={PIGMENT.white} stroke={INK} strokeWidth={1.6} />
    </g>
  )
}

const materializedView: TopicPlateDefinition = {
  slug: 'materialized-view',
  title: { en: 'Materialized view: the perpetual almanac', vi: 'Khung nhìn tính sẵn: cuốn lịch vạn niên' },
  setting: 'night',
  pins: [
    { nodeId: 'orders', caption: { en: 'the moon watcher, noting every new and full moon', vi: 'người xem trăng, ghi từng lần trăng non, trăng tròn' }, at: [70, 200], showName: false },
    { nodeId: 'catalog', caption: { en: 'the scholar of the sixty-year can chi cycle', vi: 'nhà nho thuộc vòng can chi sáu mươi năm' }, at: [110, 320], showName: false },
    { nodeId: 'kafka', caption: { en: 'the basket of notes sent on to the printers', vi: 'thúng ghi chép gửi tới nhà in' }, at: [260, 300], showName: false },
    { nodeId: 'proj', caption: { en: 'the printer who works out every day once and carves the blocks', vi: 'người thợ in tính mọi ngày một lần rồi khắc ván' }, at: [420, 240], showName: false },
    { nodeId: 'history', caption: { en: 'the almanac: the lunar date of every solar day', vi: 'cuốn lịch: ngày âm của từng ngày dương' }, at: [600, 180], showName: false },
    { nodeId: 'sales', caption: { en: 'the page of good days for weddings', vi: 'trang ngày tốt để cưới hỏi' }, at: [620, 310], showName: false },
    { nodeId: 'api', caption: { en: 'a family turning to the right page', vi: 'gia đình giở đúng trang cần xem' }, at: [820, 250], side: 'left', showName: false },
  ],
  calls: [
    { id: 'moon', from: 'orders', to: 'kafka', d: 'M94,214 C160,240 210,268 236,290' },
    { id: 'cycle', from: 'catalog', to: 'kafka', d: 'M136,318 C170,314 210,306 234,302' },
    { id: 'notes', from: 'kafka', to: 'proj', d: 'M284,288 C330,262 370,248 394,244' },
    { id: 'printDays', from: 'proj', to: 'history', d: 'M444,226 C500,196 540,184 574,182' },
    { id: 'printGood', from: 'proj', to: 'sales', d: 'M446,256 C500,286 556,304 594,310' },
    { id: 'lookDay', from: 'api', to: 'history', d: 'M794,240 C730,206 670,190 628,184' },
    { id: 'lookGood', from: 'api', to: 'sales', d: 'M796,262 C740,290 690,306 648,310' },
  ],
  steps: [
    {
      calls: ['moon', 'cycle'],
      nodes: ['orders', 'catalog', 'kafka'],
      at: [180, 130],
      caption: { en: 'The source rules are real work: moon cycles from one scholar, the sixty-year cycle from another.', vi: 'Quy tắc gốc là phép tính thật sự: chu kỳ mặt trăng từ người này, vòng can chi sáu mươi năm từ người kia.' },
    },
    {
      calls: ['notes', 'printDays', 'printGood'],
      nodes: ['kafka', 'proj', 'history', 'sales'],
      at: [500, 120],
      caption: { en: 'The printer works out every day of every year once, laid out the way people ask. A corrected rule means a new edition.', vi: 'Thợ in tính mọi ngày của mọi năm một lần, bày đúng kiểu người ta hỏi. Sửa phép tính thì in ấn bản mới.' },
    },
    {
      calls: ['lookDay', 'lookGood'],
      nodes: ['api', 'history', 'sales'],
      at: [740, 140],
      caption: { en: 'Each household just opens the right page; nobody computes the moon at breakfast.', vi: 'Mỗi nhà chỉ việc giở đúng trang; chẳng ai tính tuần trăng mỗi sáng.' },
    },
  ],
  untagged: [],
  Art: function MaterializedViewArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <Moon x={150} y={64} r={22} />
          <Stars seed={5} count={14} />
          <path d="M520,150 L960,150 L960,380 L520,380 Z" fill={TINT.amber} opacity={0.5} />
          <GroundBand />
          <Caption x={740} y={424}>{vi ? 'Trong nhà, giở lịch' : 'At home, with the almanac'}</Caption>
        </Backdrop>

        {/* The moon watcher */}
        <Part node="orders">
          <Person x={70} y={300} s={0.95} robe={PIGMENT.blueDark} hat="khanXep" pose="wave" />
        </Part>

        {/* The scholar of the cycle */}
        <Part node="catalog">
          <Person x={150} y={380} s={1} robe={PIGMENT.green} hat="official" pose="hold" />
          <CycleWheel x={104} y={346} r={22} />
        </Part>

        {/* The basket of notes */}
        <Part node="kafka">
          <Basket x={262} y={380} w={56} fill={PIGMENT.straw} />
          <Dispatch x={250} y={352} w={26} h={16} rotate={-10} />
          <Dispatch x={274} y={348} w={26} h={16} rotate={8} />
        </Part>

        {/* The printer */}
        <Part node="proj">
          <PrintingBench x={340} y={380} />
          <Person x={470} y={380} s={1.1} robe={PIGMENT.amber} hat="topknot" pose="work" flip />
        </Part>

        {/* The almanac on the shelf */}
        <Part node="history">
          <Shelf x={560} y={240} w={90} h={70} rows={2} />
          <Ledger x={604} y={204} w={52} h={22} rows={3} />
        </Part>

        {/* The page of good days, hung on the wall */}
        <Part node="sales">
          <HangingScroll x={592} y={270} w={58} h={64} lines={3} struck={1} />
        </Part>

        {/* The family at the almanac */}
        <Part node="api">
          <Table x={740} y={380} w={110} h={32} />
          <Ledger x={796} y={348} w={56} h={24} rows={3} />
          <Person x={860} y={380} s={1.1} robe={PIGMENT.red} hat="bun" pose="reach" flip />
        </Part>
      </>
    )
  },
}

export default materializedView
