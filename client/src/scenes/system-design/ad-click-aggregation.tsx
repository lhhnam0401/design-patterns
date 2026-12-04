import { Crowd, Person } from '../print/figures'
import { Stall } from '../print/market'
import { GroundBand, Hills, Sun } from '../print/nature'
import { INK, PIGMENT } from '../print/pigments'
import { Table } from '../print/props'
import { Abacus, Chest } from '../print/records'
import { Backdrop, Caption, Part } from '../print/structure'
import { Ferry, Ripples, River } from '../print/water'
import type { SceneArtProps, TopicPlateDefinition } from '../types'
import { PlankBoard, Slip, Tallies } from './parts/boards'

const adClickAggregation: TopicPlateDefinition = {
  slug: 'ad-click-aggregation',
  title: { en: 'Ad click aggregation: counting passengers at the ferry landing', vi: 'Tổng hợp lượt nhấp quảng cáo: đếm khách ở bến phà' },
  setting: 'dusk',
  pins: [
    { nodeId: 'users', caption: { en: 'passengers crossing the river', vi: 'khách qua sông' }, at: [62, 300] },
    { nodeId: 'click', caption: { en: 'the ticket seller at the landing', vi: 'người bán vé ở bến' }, at: [190, 240], showName: false },
    { nodeId: 'kafka', caption: { en: 'the string of torn stubs, in the order sold', vi: 'xâu cuống vé xé ra, đúng thứ tự bán' }, at: [300, 316], showName: false },
    { nodeId: 'flink', caption: { en: 'the clerk who marks each passenger by the hour', vi: 'người đánh dấu từng khách theo giờ' }, at: [410, 260], showName: false },
    { nodeId: 'olap', caption: { en: 'the hourly board anyone can glance at', vi: 'tấm bảng theo giờ ai cũng liếc được' }, at: [560, 200], showName: false },
    { nodeId: 'budget', caption: { en: 'the ferry company, adding trips when the count runs high', vi: 'công ty phà, thêm chuyến khi số khách lên cao' }, at: [880, 196], side: 'left', showName: false },
    { nodeId: 'lake', caption: { en: 'the box of stubs, every one kept', vi: 'hộp cuống vé, giữ đủ từng cái' }, at: [690, 340], showName: false },
    { nodeId: 'spark', caption: { en: 'the evening accountant who recounts the stubs', vi: 'kế toán buổi tối đếm lại cuống vé' }, at: [830, 300], side: 'left', showName: false },
  ],
  calls: [
    { id: 'board', from: 'users', to: 'click', label: 'click', d: 'M96,292 C120,262 144,250 164,248' },
    { id: 'tear', from: 'click', to: 'kafka', d: 'M222,250 C252,256 270,272 286,292' },
    { id: 'mark', from: 'kafka', to: 'flink', d: 'M322,298 C346,276 366,266 386,264' },
    { id: 'upsert', from: 'flink', to: 'olap', label: 'upsert', d: 'M432,244 C470,212 500,202 532,200' },
    { id: 'trips', from: 'flink', to: 'budget', d: 'M424,236 C520,110 760,110 856,182' },
    { id: 'keep', from: 'kafka', to: 'lake', label: 'archive', d: 'M326,330 C440,372 580,370 664,346' },
    { id: 'recount', from: 'lake', to: 'spark', d: 'M716,334 C746,318 776,306 802,302' },
    { id: 'correct', from: 'spark', to: 'olap', label: 'corrected', d: 'M808,280 C760,230 660,190 588,196' },
  ],
  steps: [
    {
      calls: ['board', 'tear'],
      nodes: ['users', 'click', 'kafka'],
      at: [140, 150],
      caption: { en: 'Each passenger buys a ticket; the stub goes on the string at once, so the boat can leave.', vi: 'Mỗi khách mua một vé; cuống vé xâu ngay vào dây, để phà kịp rời bến.' },
    },
    {
      calls: ['mark', 'upsert', 'trips'],
      nodes: ['kafka', 'flink', 'olap', 'budget'],
      at: [640, 100],
      caption: { en: 'The clerk marks the hour’s column on the board, and the company adds a trip when it fills: the streaming count.', vi: 'Người đánh dấu vạch vào cột của giờ trên bảng, cột đầy thì công ty thêm chuyến: số đếm theo luồng.' },
    },
    {
      calls: ['keep', 'recount'],
      nodes: ['kafka', 'lake', 'spark'],
      at: [520, 300],
      caption: { en: 'Every stub also drops into the box; at night the accountant counts them, throwing out stubs counted twice.', vi: 'Mọi cuống vé còn rơi vào hộp; tối đến kế toán đếm lại, bỏ những cuống bị đếm hai lần.' },
    },
    {
      calls: ['correct'],
      nodes: ['spark', 'olap'],
      at: [720, 150],
      caption: { en: 'Where the board and the stubs disagree, the stubs win: the village is billed from the recount.', vi: 'Chỗ nào bảng và cuống vé lệch nhau thì tin cuống vé: quyết toán với xã theo số đếm lại.' },
    },
  ],
  untagged: [],
  Art: function AdClickAggregationArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <Sun x={480} y={60} r={24} />
          <Hills y={220} amp={20} seed={41} step={100} />
          <River top={232} bottom={300} x0={620} />
          <GroundBand />
          <Caption x={300} y={424}>{vi ? 'Bến phà lúc chiều' : 'The ferry landing at dusk'}</Caption>
        </Backdrop>

        {/* Passengers queueing for the ferry */}
        <Part node="users">
          <Crowd x={62} y={380} count={3} s={0.95} spacing={28} seed={4} />
        </Part>

        {/* The ticket booth */}
        <Part node="click">
          <Stall x={196} y={380} w={110} h={120} awning={PIGMENT.blue}>
            <Slip x={176} y={334} />
            <Slip x={196} y={334} rotate={6} />
          </Stall>
          <Person x={210} y={350} s={0.8} robe={PIGMENT.red} hat="nonLa" pose="hold" />
        </Part>

        {/* The string of stubs, hung in the order they were torn */}
        <Part node="kafka">
          <rect x={296} y={270} width={7} height={110} fill={PIGMENT.woodDark} stroke={INK} strokeWidth={2} />
          <path d="M300,276 Q312,282 316,292" stroke={INK} strokeWidth={1.6} fill="none" />
          <line x1={316} y1={290} x2={316} y2={372} stroke={INK} strokeWidth={1.6} />
          {[0, 1, 2, 3].map(i => <Slip key={i} x={316} y={304 + i * 20} w={14} h={18} rotate={i % 2 ? 8 : -8} />)}
        </Part>

        {/* The clerk at the board */}
        <Part node="flink">
          <Person x={410} y={380} s={1.1} robe={PIGMENT.green} hat="khanXep" pose="reach" />
        </Part>

        {/* The hourly board */}
        <Part node="olap">
          <PlankBoard x={540} y={380} w={150} h={110} legs={60}>
            {[0, 1, 2].map(i => (
              <g key={i}>
                <line x1={480 + i * 44} y1={222} x2={480 + i * 44} y2={302} stroke={PAPER_FACE} strokeOpacity={0.5} strokeWidth={1.2} />
                <Tallies x={484 + i * 44} y={232} count={[9, 6, 3][i]} h={14} color={PAPER_FACE} />
              </g>
            ))}
          </PlankBoard>
        </Part>

        {/* The ferry company's boat, ready for another trip */}
        <Part node="budget">
          <Ripples x0={700} x1={940} y={276} />
          <Ferry x={720} y={276} w={200}>
            <Person x={880} y={258} s={0.6} robe={PIGMENT.blueDark} hat="official" pose="point" flip />
          </Ferry>
        </Part>

        {/* The stub box */}
        <Part node="lake">
          <Chest x={690} y={380} w={80} h={48} color={PIGMENT.redDark} open />
        </Part>

        {/* The evening accountant */}
        <Part node="spark">
          <Table x={770} y={380} w={110} h={28} />
          <Abacus x={782} y={350} w={70} h={42} />
          <Person x={890} y={380} s={1.05} robe={PIGMENT.amber} hat="topknot" pose="work" flip />
        </Part>
      </>
    )
  },
}

const PAPER_FACE = PIGMENT.white

export default adClickAggregation
