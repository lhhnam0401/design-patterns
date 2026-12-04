import { Person } from './print/figures'
import { GroundBand, LanternString } from './print/nature'
import { PIGMENT, TINT } from './print/pigments'
import { RolledScroll, Table } from './print/props'
import { Ledger } from './print/records'
import { Backdrop, Caption, Part } from './print/structure'
import type { SceneArtProps, SceneDefinition } from './types'
import { LockRack } from './parts-concurrency/register'

const FEET = 378
const READERS = [252, 316, 380] as const
const TABLE = { x: 420, w: 150 } as const
const SCRIBE = 650
const RACK = 840

const readWriteLock: SceneDefinition = {
  slug: 'read-write-lock',
  title: { en: 'Read–Write Lock: the village register', vi: 'Read–Write Lock: cuốn sổ làng' },
  setting: 'interior',
  pins: [
    { nodeId: 'client', caption: { en: 'the village chief who opens the hall', vi: 'ông lý trưởng mở cửa đình' }, at: [60, 330] },
    { nodeId: 'reader', methods: ['run'], caption: { en: 'many may read the same page at once', vi: 'nhiều người cùng đọc một trang được' }, at: [300, 220] },
    { nodeId: 'scribe', methods: ['run'], caption: { en: 'writes only when nobody is reading', vi: 'chỉ chép khi không còn ai đọc' }, at: [SCRIBE, 240], side: 'left' },
    { nodeId: 'register', methods: ['read', 'record'], caption: { en: 'the names and their count, always in step', vi: 'danh sách tên và số đếm, luôn khớp nhau' }, at: [495, 362] },
    { nodeId: 'lock', methods: ['acquireRead', 'releaseRead', 'acquireWrite', 'releaseWrite'], caption: { en: 'reading tallies for all, one brush for one', vi: 'thẻ đọc cho mọi người, một cây bút cho một người' }, at: [RACK, 150], side: 'left' },
  ],
  calls: [
    { id: 'run-readers', nodeId: 'reader', method: 'run', d: 'M110,290 C140,252 182,246 216,262' },
    { id: 'run-scribe', nodeId: 'scribe', method: 'run', d: 'M96,272 C180,110 530,104 620,226' },
    { id: 'read', nodeId: 'register', method: 'read', d: 'M396,284 C414,264 440,266 458,292' },
    { id: 'acquire-read', nodeId: 'lock', method: 'acquireRead', d: 'M560,300 C640,270 720,232 774,222' },
    { id: 'release-read', nodeId: 'lock', method: 'releaseRead', d: 'M574,338 C680,346 770,320 792,286' },
    { id: 'record', nodeId: 'register', method: 'record', d: 'M612,292 C596,274 570,276 552,296' },
    { id: 'acquire-write', nodeId: 'lock', method: 'acquireWrite', d: 'M560,290 C600,196 700,174 770,190' },
    { id: 'release-write', nodeId: 'lock', method: 'releaseWrite', d: 'M576,322 C690,322 770,300 786,262' },
  ],
  steps: [
    {
      calls: ['run-readers', 'run-scribe'],
      nodes: ['client', 'reader', 'scribe'],
      at: [140, 190],
      caption: { en: 'The hall opens: four villagers come to read the register, and the scribe comes with three new names.', vi: 'Đình mở cửa: bốn người làng tới đọc sổ, và thầy đồ tới với ba cái tên mới cần chép.' },
    },
    {
      calls: ['read', 'acquire-read'],
      nodes: ['reader', 'register', 'lock'],
      at: [420, 160],
      caption: { en: 'Each reader calls read(); the register takes a reading tally with acquireRead(). Three lean over the page together.', vi: 'Mỗi người gọi read(); cuốn sổ lấy một thẻ đọc bằng acquireRead(). Ba người cùng cúi xem một trang.' },
    },
    {
      calls: ['release-read'],
      nodes: ['register', 'lock', 'reader'],
      at: [880, 330],
      caption: { en: 'Done reading, each one hangs the tally back with releaseRead().', vi: 'Đọc xong, mỗi người treo thẻ lại bằng releaseRead().' },
    },
    {
      calls: ['record', 'acquire-write'],
      nodes: ['scribe', 'register', 'lock'],
      at: [530, 180],
      caption: { en: 'The scribe calls record(); acquireWrite() hands him the brush only when every tally is back, and nobody new may start reading.', vi: 'Thầy đồ gọi record(); acquireWrite() chỉ trao bút khi mọi thẻ đã về, và không ai được bắt đầu đọc thêm.' },
    },
    {
      calls: ['release-write'],
      nodes: ['register', 'lock', 'scribe'],
      at: [880, 250],
      caption: { en: 'Name and count both written, releaseWrite() hangs the brush up and the readers lean in again.', vi: 'Tên và số đếm đã ghi xong, releaseWrite() treo bút lại và mọi người lại cúi vào đọc.' },
    },
  ],
  focus: [260, 150, 600, 260],
  untagged: [],
  Art: function ReadWriteLockArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          {[150, 600, 940].map(x => (
            <rect key={x} x={x - 9} y={110} width={18} height={270} fill={TINT.red} />
          ))}
          <rect x={0} y={100} width={960} height={12} fill={TINT.amber} />
          <LanternString x0={170} x1={580} y={150} count={4} />
          <GroundBand color={TINT.amber} />
          <Caption x={495} y={424}>{vi ? 'Đình làng' : 'The communal house'}</Caption>
        </Backdrop>

        {/* The village chief, who opens the hall */}
        <Part node="client">
          <Person x={60} y={FEET} s={1.25} robe={PIGMENT.blue} pants={PIGMENT.blueDark} hat="official" pose="point" />
        </Part>

        {/* Readers leaning over the same page */}
        <Part node="reader">
          {READERS.map((x, i) => (
            <Person key={x} x={x} y={FEET + (i % 2) * 4} s={1.05} robe={[PIGMENT.amber, PIGMENT.green, PIGMENT.blue][i]} hat={i === 1 ? 'bun' : 'khanXep'} pose="reach" />
          ))}
        </Part>

        {/* The scribe waits with the new names rolled up */}
        <Part node="scribe">
          <Person x={SCRIBE} y={FEET} s={1.15} robe={PIGMENT.red} pants={PIGMENT.woodDark} hat="khanXep" pose="hold" flip>
            <RolledScroll x={-18} y={-56} w={36} ribbon={PIGMENT.yellow} />
          </Person>
        </Part>

        {/* The register on its low table */}
        <Part node="register">
          <Table x={TABLE.x} y={FEET} w={TABLE.w} h={38} />
          <Ledger x={TABLE.x + TABLE.w / 2} y={FEET - 50} w={110} h={50} rows={4} />
        </Part>

        {/* The rack: three reading tallies out, the brush still on its hook */}
        <Part node="lock">
          <LockRack x={RACK} y={FEET} top={200} tallies={4} out={3} />
        </Part>
      </>
    )
  },
}

export default readWriteLock
