import { Crowd, Person } from '../print/figures'
import { GroundBand, Hills, Paddy, Sun } from '../print/nature'
import { INK, PIGMENT, TINT } from '../print/pigments'
import { Table } from '../print/props'
import { Ledger, Tally } from '../print/records'
import { Backdrop, Caption, Part } from '../print/structure'
import type { SceneArtProps, TopicPlateDefinition } from '../types'
import { Buffalo } from './parts/animals'

/** The calendar of the 24 solar terms, hung on a post: a wheel of marks, some ringed as due. */
function TermCalendar({ x, y }: { x: number; y: number }) {
  const r = 40
  return (
    <g>
      <rect x={x - 4} y={y - 6} width={8} height={380 - y + 6} fill={PIGMENT.woodDark} stroke={INK} strokeWidth={2} />
      <rect x={x - 54} y={y} width={108} height={104} rx={4} fill={PIGMENT.white} stroke={INK} strokeWidth={2.6} />
      <rect x={x - 54} y={y} width={108} height={12} rx={3} fill={PIGMENT.red} stroke={INK} strokeWidth={1.6} />
      <circle cx={x} cy={y + 58} r={r} fill="none" stroke={INK} strokeWidth={1.6} />
      <circle cx={x} cy={y + 58} r={10} fill={PIGMENT.yellow} stroke={INK} strokeWidth={1.4} />
      {Array.from({ length: 24 }, (_, i) => {
        const a = (i / 24) * Math.PI * 2 - Math.PI / 2
        const due = i === 2 || i === 3
        return (
          <circle
            key={i}
            cx={Math.round((x + Math.cos(a) * (r - 6)) * 10) / 10}
            cy={Math.round((y + 58 + Math.sin(a) * (r - 6)) * 10) / 10}
            r={due ? 4 : 2.4}
            fill={due ? PIGMENT.red : INK}
          />
        )
      })}
    </g>
  )
}

const jobScheduler: TopicPlateDefinition = {
  slug: 'job-scheduler',
  title: { en: 'Job scheduler: the calendar of the 24 solar terms', vi: 'Bộ lập lịch công việc: lịch 24 tiết khí' },
  setting: 'dawn',
  pins: [
    { nodeId: 'clients', caption: { en: 'the family, asking for work to be put on the calendar', vi: 'người trong nhà nhờ ghi việc vào lịch' }, at: [60, 300], showName: false },
    { nodeId: 'api', caption: { en: 'the father who writes each job down', vi: 'người cha ghi lại từng việc' }, at: [180, 256], showName: false },
    { nodeId: 'db', caption: { en: 'the solar-term calendar: every job with its due day', vi: 'cuốn lịch tiết khí: mỗi việc một ngày tới hạn' }, at: [300, 150], showName: false },
    { nodeId: 'coord', caption: { en: 'the grandfather who decides which son reads which page', vi: 'ông nội phân cho mỗi người con đọc phần lịch nào' }, at: [360, 300], showName: false },
    { nodeId: 'sched', caption: { en: 'the sons who read the calendar every morning for what is due', vi: 'những người con sáng nào cũng xem lịch tìm việc tới hạn' }, at: [490, 250], showName: false },
    { nodeId: 'queue', caption: { en: 'each household’s tokens, waiting their turn for the buffalo', vi: 'thẻ của từng nhà, chờ lượt mượn trâu' }, at: [640, 200], showName: false },
    { nodeId: 'workers', caption: { en: 'the ploughman and the buffalo, doing the job', vi: 'người cày và con trâu, làm việc' }, at: [830, 270], side: 'left', showName: false },
  ],
  calls: [
    { id: 'ask', from: 'clients', to: 'api', label: 'create job', d: 'M90,290 C120,266 140,258 154,256' },
    { id: 'write', from: 'api', to: 'db', d: 'M196,234 C220,190 250,164 274,154' },
    { id: 'claim', from: 'sched', to: 'coord', d: 'M466,262 C430,282 410,292 388,298' },
    { id: 'due', from: 'sched', to: 'db', label: 'due jobs', d: 'M470,228 C430,180 370,156 328,152' },
    { id: 'run', from: 'sched', to: 'queue', label: 'runs', d: 'M514,240 C560,214 590,204 614,202' },
    { id: 'plough', from: 'queue', to: 'workers', d: 'M664,212 C720,236 770,256 804,266' },
  ],
  steps: [
    {
      calls: ['ask', 'write'],
      nodes: ['clients', 'api', 'db'],
      at: [140, 170],
      caption: { en: 'Sow before Thanh minh, fertilise at Mang chủng: each job goes on the calendar with its due day.', vi: 'Cấy trước Thanh minh, bón phân theo Mang chủng: mỗi việc được ghi vào lịch cùng ngày tới hạn.' },
    },
    {
      calls: ['claim', 'due'],
      nodes: ['sched', 'coord', 'db'],
      at: [420, 120],
      caption: { en: 'Each son reads only his own part; if two think they must fertilise one field, the notch on the field post stops a double dose.', vi: 'Mỗi người con chỉ xem phần của mình; nếu hai người cùng tưởng phải bón một thửa, vết khắc trên cọc ruộng ngăn bón hai lần.' },
    },
    {
      calls: ['run', 'plough'],
      nodes: ['sched', 'queue', 'workers'],
      at: [720, 150],
      caption: { en: 'The buffalo is lent house by house in turn, so nobody waits all season; a rained-out job is tried again a day later.', vi: 'Trâu được cho mượn theo lượt từng nhà, không nhà nào phải chờ cả mùa; việc hỏng vì mưa thì làm lại hôm sau.' },
    },
  ],
  untagged: [],
  Art: function JobSchedulerArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <Sun x={880} y={60} r={22} />
          <Hills y={220} amp={20} seed={88} step={100} />
          <GroundBand />
          <Caption x={480} y={424}>{vi ? 'Một năm hai mươi bốn tiết' : 'Twenty-four terms a year'}</Caption>
        </Backdrop>

        <Part node="clients">
          <Crowd x={60} y={380} count={2} s={0.95} spacing={38} seed={2} />
        </Part>

        {/* The father writing at a low table */}
        <Part node="api">
          <Table x={150} y={380} w={70} h={24} />
          <Ledger x={186} y={356} w={40} h={20} rows={2} />
          <Person x={210} y={380} s={1} robe={PIGMENT.blueDark} hat="khanXep" pose="work" flip />
        </Part>

        {/* The solar-term calendar */}
        <Part node="db">
          <TermCalendar x={300} y={110} />
        </Part>

        {/* The grandfather with the tokens */}
        <Part node="coord">
          <Person x={370} y={380} s={1} robe={PIGMENT.amberDark} hat="khanXep" pose="hold" />
          <Tally x={392} y={340} w={14} h={30} color={PIGMENT.yellow} />
        </Part>

        {/* The sons reading the calendar */}
        <Part node="sched">
          <Person x={470} y={380} s={1.05} robe={PIGMENT.green} hat="topknot" pose="point" flip />
          <Person x={516} y={380} s={1} robe={PIGMENT.leaf} hat="topknot" pose="stand" flip />
        </Part>

        {/* Tokens waiting for the buffalo, one row per household */}
        <Part node="queue">
          <line x1={590} y1={240} x2={700} y2={240} stroke={INK} strokeWidth={2} />
          {[590, 700].map(px => <rect key={px} x={px - 4} y={230} width={8} height={150} fill={PIGMENT.woodDark} stroke={INK} strokeWidth={2} />)}
          {[PIGMENT.red, PIGMENT.yellow, PIGMENT.blue].map((color, row) =>
            Array.from({ length: 3 - row }, (_, i) => (
              <Tally key={`${row}-${i}`} x={612 + i * 26} y={280 + row * 34} w={14} h={28} color={color} />
            )),
          )}
        </Part>

        {/* The ploughman and buffalo */}
        <Part node="workers">
          <Paddy x={730} y={330} w={210} h={44} rows={1} water={TINT.blue} />
          <Buffalo x={800} y={368} />
          <Person x={900} y={372} s={0.95} robe={PIGMENT.blue} hat="nonLa" pose="work" flip />
        </Part>
      </>
    )
  },
}

export default jobScheduler
