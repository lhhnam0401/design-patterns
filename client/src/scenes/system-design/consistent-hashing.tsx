import { Hall } from '../print/architecture'
import { Person } from '../print/figures'
import { GroundBand, Moon, Stars } from '../print/nature'
import { INK, PAPER_LIGHT, PIGMENT, TINT } from '../print/pigments'
import { Scroll } from '../print/props'
import { Ledger } from '../print/records'
import { Backdrop, Caption, Part } from '../print/structure'
import type { SceneArtProps, TopicPlateDefinition } from '../types'

const CX = 400
const CY = 232
const R = 110

/** A point on the sixty-year ring, year 0 (Giáp Tý) at the top, walking clockwise. */
function onRing(year: number, r = R): [number, number] {
  const a = (year / 60) * Math.PI * 2 - Math.PI / 2
  return [CX + Math.cos(a) * r, CY + Math.sin(a) * r]
}

/** The years a keeper holds on the ring, drawn as seals in the keeper's colour. */
function Years({ years, color }: { years: number[]; color: string }) {
  return (
    <g>
      {years.map(y => {
        const [x, py] = onRing(y)
        return <rect key={y} x={x - 9} y={py - 9} width={18} height={18} rx={3} fill={color} stroke={INK} strokeWidth={2.2} transform={`rotate(45 ${x} ${py})`} />
      })}
    </g>
  )
}

/** A record keeper with his ledger, `x` where he stands. */
function Keeper({ x, robe, flip = false }: { x: number; robe: string; flip?: boolean }) {
  return (
    <g>
      <Person x={x} y={380} s={1.0} robe={robe} hat="khanXep" pose="hold" flip={flip} />
      <Ledger x={x} y={326} w={34} h={20} rows={2} />
    </g>
  )
}

const KEEPERS = {
  a: { color: PIGMENT.red, years: [3, 23, 43] },
  b: { color: PIGMENT.blue, years: [10, 31, 51] },
  c: { color: PIGMENT.green, years: [16, 37, 57] },
  d: { color: PIGMENT.yellow, years: [27, 47] },
} as const

const consistentHashing: TopicPlateDefinition = {
  slug: 'consistent-hashing',
  title: { en: 'Consistent hashing: record keepers on the sixty-year cycle', vi: 'Băm nhất quán: người giữ sổ trên vòng lục thập hoa giáp' },
  setting: 'night',
  pins: [
    { nodeId: 'app', caption: { en: 'the clerk filing each event by its year', vi: 'thư lại xếp mỗi việc theo năm xảy ra' }, at: [60, 368], showName: false },
    { nodeId: 'a', caption: { en: 'a keeper holding three years around the cycle', vi: 'người giữ sổ có ba năm rải trên vòng' }, at: [620, 246] },
    { nodeId: 'b', caption: { en: 'a second keeper, his years scattered too', vi: 'người thứ hai, các năm cũng rải đều' }, at: [720, 340], showName: false },
    { nodeId: 'c', caption: { en: 'a third keeper', vi: 'người giữ sổ thứ ba' }, at: [836, 300], showName: false },
    { nodeId: 'd', caption: { en: 'the newly appointed keeper, taking over only a few events', vi: 'người mới được cử, chỉ nhận lại vài việc' }, at: [914, 388], side: 'left', showName: false },
  ],
  calls: [
    { id: 'file-a', from: 'app', to: 'a', d: 'M92,282 C200,350 480,372 596,300' },
    { id: 'file-b', from: 'app', to: 'b', d: 'M96,262 C200,100 600,90 700,252' },
    { id: 'file-c', from: 'app', to: 'c', d: 'M94,252 C220,60 720,50 800,250' },
    { id: 'file-d', from: 'app', to: 'd', d: 'M92,242 C240,20 850,14 900,262' },
  ],
  steps: [
    {
      calls: ['file-a'],
      nodes: ['app', 'a'],
      at: [300, 400],
      caption: { en: 'Each event goes to the keeper whose year comes next, walking forward around the cycle.', vi: 'Mỗi việc giao cho người giữ năm kế tiếp, đi xuôi theo vòng.' },
    },
    {
      calls: ['file-b', 'file-c'],
      nodes: ['app', 'b', 'c'],
      at: [600, 110],
      caption: { en: 'Each keeper holds several scattered years, so the work is shared evenly: virtual nodes.', vi: 'Mỗi người giữ vài năm rải rác, nên việc được chia đều: nút ảo.' },
    },
    {
      calls: ['file-d'],
      nodes: ['app', 'd'],
      at: [800, 70],
      caption: { en: 'A new keeper takes only the events just before his own years; every other record stays where it was.', vi: 'Người mới chỉ nhận những việc ngay trước các năm của mình; mọi sổ khác giữ nguyên chỗ cũ.' },
    },
  ],
  untagged: [],
  Art: function ConsistentHashingArt({ lang }: SceneArtProps) {
    return (
      <>
        <Backdrop>
          <Moon x={900} y={50} r={18} />
          <Stars seed={41} count={10} x0={560} x1={940} y0={20} y1={90} />
          <Hall cx={760} y={250} w={330} h={40} doors={4} glow={false} pale />
          <GroundBand />
          {/* The sixty-year ring */}
          <circle cx={CX} cy={CY} r={R} fill="none" stroke={TINT.amber} strokeWidth={26} />
          <circle cx={CX} cy={CY} r={R + 13} fill="none" stroke={INK} strokeWidth={2} />
          <circle cx={CX} cy={CY} r={R - 13} fill={PAPER_LIGHT} stroke={INK} strokeWidth={2} />
          {Array.from({ length: 60 }, (_, i) => {
            const [x0, y0] = onRing(i, R - 13)
            const [x1, y1] = onRing(i, i % 5 === 0 ? R + 13 : R - 4)
            return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke={INK} strokeWidth={i % 5 === 0 ? 2 : 1} opacity={0.6} />
          })}
          {/* An event in year 25, walking forward to the next keeper's year */}
          <circle cx={onRing(25)[0]} cy={onRing(25)[1]} r={6} fill={INK} />
          <Caption x={CX} y={CY - 6}>{lang === 'vi' ? 'Lục thập' : 'Sixty'}</Caption>
          <Caption x={CX} y={CY + 18}>{lang === 'vi' ? 'hoa giáp' : 'years'}</Caption>
        </Backdrop>

        {/* The clerk with an event to file */}
        <Part node="app">
          <Person x={60} y={380} s={1.2} robe={PIGMENT.blueDark} hat="official" pose="hold" />
          <Scroll x={60} y={312} w={30} h={22} lines={2} />
        </Part>

        <Part node="a">
          <Years years={[...KEEPERS.a.years]} color={KEEPERS.a.color} />
          <Keeper x={620} robe={KEEPERS.a.color} />
        </Part>
        <Part node="b">
          <Years years={[...KEEPERS.b.years]} color={KEEPERS.b.color} />
          <Keeper x={720} robe={KEEPERS.b.color} />
        </Part>
        <Part node="c">
          <Years years={[...KEEPERS.c.years]} color={KEEPERS.c.color} />
          <Keeper x={820} robe={KEEPERS.c.color} />
        </Part>
        <Part node="d">
          <Years years={[...KEEPERS.d.years]} color={KEEPERS.d.color} />
          <Keeper x={910} robe={PIGMENT.amber} flip />
        </Part>
      </>
    )
  },
}

export default consistentHashing
