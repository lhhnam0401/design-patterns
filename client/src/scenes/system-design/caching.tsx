import { Crowd, Person } from '../print/figures'
import { Basket, ShoulderLoad, Stall } from '../print/market'
import { GroundBand, Hills, Sun } from '../print/nature'
import { INK, PIGMENT, TINT } from '../print/pigments'
import { Jar, Pot, Shelf } from '../print/props'
import { Backdrop, Caption, Part } from '../print/structure'
import type { SceneArtProps, TopicPlateDefinition } from '../types'

/** The chạn: a ventilated kitchen cupboard, `x` its left edge and `y` the floor. */
function Chan({ x, y }: { x: number; y: number }) {
  const w = 104
  const h = 150
  return (
    <g>
      <Shelf x={x} y={y} w={w} h={h} rows={3} />
      {/* Slatted doors, left open */}
      {[0, 1, 2, 3].map(i => (
        <line key={i} x1={x - 22 + i * 6} y1={y - h + 10} x2={x - 22 + i * 6} y2={y - 14} stroke={INK} strokeWidth={1.4} />
      ))}
      <rect x={x - 26} y={y - h + 6} width={26} height={h - 16} fill="none" stroke={INK} strokeWidth={2.2} />
      <Jar x={x + 28} y={y - 115} s={0.4} color={PIGMENT.amberDark} />
      <Jar x={x + 62} y={y - 115} s={0.4} color={PIGMENT.blue} />
      <Basket x={x + 52} y={y - 78} w={44} fill={PIGMENT.white} />
      {[0, 1, 2].map(i => (
        <ellipse key={i} cx={x + 32 + i * 18} cy={y - 46} rx={7} ry={9} fill={PIGMENT.white} stroke={INK} strokeWidth={1.6} />
      ))}
    </g>
  )
}

const caching: TopicPlateDefinition = {
  slug: 'caching',
  title: { en: 'Caching: the kitchen cupboard and the market', vi: 'Bộ nhớ đệm: cái chạn bếp và phiên chợ' },
  setting: 'dusk',
  pins: [
    { nodeId: 'users', caption: { en: 'the family waiting for dinner', vi: 'cả nhà chờ cơm' }, at: [56, 368] },
    { nodeId: 'lb', caption: { en: 'mother, who hands out the jobs', vi: 'mẹ, người chia việc' }, at: [180, 290], showName: false },
    { nodeId: 'app', caption: { en: 'the cook at the stove', vi: 'người nấu bên bếp lửa' }, at: [320, 330], showName: false },
    { nodeId: 'redis', caption: { en: 'the chạn: small, close, always checked first', vi: 'cái chạn: nhỏ, gần, luôn được xem trước' }, at: [470, 230] },
    { nodeId: 'db', caption: { en: 'the market: has everything, but a long walk', vi: 'chợ: có đủ thứ, nhưng phải đi xa' }, at: [710, 300], showName: false },
    { nodeId: 'replica', caption: { en: 'a street vendor who sells at yesterday’s market price', vi: 'gánh hàng rong bán theo giá chợ hôm qua' }, at: [884, 290], side: 'left', showName: false },
  ],
  calls: [
    { id: 'hungry', from: 'users', to: 'lb', label: 'HTTPS', d: 'M90,288 C110,252 136,246 158,258' },
    { id: 'assign', from: 'lb', to: 'app', d: 'M214,268 C246,252 274,260 292,290' },
    { id: 'get', from: 'app', to: 'redis', label: 'GET', d: 'M344,280 C372,236 404,224 436,232' },
    { id: 'hit', from: 'redis', to: 'app', kind: 'return', d: 'M424,300 C400,306 376,312 356,324' },
    { id: 'market', from: 'app', to: 'db', label: 'on miss', d: 'M330,250 C420,110 600,110 680,262' },
    { id: 'stock', from: 'app', to: 'redis', label: 'SET', d: 'M350,300 C380,284 404,280 426,286' },
    { id: 'copy', from: 'db', to: 'replica', label: 'replicates', d: 'M760,270 C792,248 820,248 846,262' },
    { id: 'forget', from: 'app', to: 'redis', label: 'DEL', d: 'M338,262 C360,206 400,190 440,200' },
  ],
  steps: [
    {
      calls: ['hungry', 'assign'],
      nodes: ['users', 'lb', 'app'],
      at: [110, 196],
      caption: { en: 'The family is hungry; mother sends the job to whichever cook is free.', vi: 'Cả nhà đói bụng; mẹ giao việc cho người nấu nào đang rảnh.' },
    },
    {
      calls: ['get', 'hit'],
      nodes: ['app', 'redis'],
      at: [380, 150],
      caption: { en: 'Cooking starts with reaching into the chạn; the eggs are there, so dinner is quick: a cache hit.', vi: 'Nấu cơm bắt đầu bằng việc mở chạn; trứng có sẵn, bữa cơm xong nhanh: trúng bộ nhớ đệm.' },
    },
    {
      calls: ['market', 'stock'],
      nodes: ['app', 'db', 'redis'],
      at: [580, 110],
      caption: { en: 'No fish sauce? Someone walks to the market, which takes far longer, and puts a bottle in the chạn for next time.', vi: 'Hết nước mắm? Phải ra chợ, mất thời gian hơn nhiều, rồi cất một chai vào chạn cho lần sau.' },
    },
    {
      calls: ['copy'],
      nodes: ['db', 'replica'],
      at: [800, 176],
      caption: { en: 'The street vendor sells at the market’s price, but only learns a new price some time later.', vi: 'Gánh hàng rong bán theo giá chợ, nhưng phải một lúc sau mới biết giá mới.' },
    },
    {
      calls: ['forget'],
      nodes: ['app', 'redis'],
      at: [300, 130],
      caption: { en: 'When the market raises the price, the price remembered at home is stale until someone crosses it out.', vi: 'Khi chợ tăng giá, giá nhớ ở nhà đã cũ cho đến khi có người gạch đi.' },
    },
  ],
  untagged: [],
  Art: function CachingArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <Sun x={860} y={66} r={26} />
          <Hills y={300} amp={24} seed={27} />
          {/* The kitchen wall and floor */}
          <path d="M0,150 L560,150 L560,380 L0,380 Z" fill={TINT.amber} opacity={0.55} />
          <path d="M-10,150 L280,104 L570,150 Z" fill={TINT.red} stroke={INK} strokeOpacity={0.4} strokeWidth={1.5} />
          <GroundBand />
          <Caption x={280} y={424}>{vi ? 'Trong bếp' : 'In the kitchen'}</Caption>
          <Caption x={790} y={424}>{vi ? 'Ngoài chợ' : 'At the market'}</Caption>
        </Backdrop>

        {/* The family */}
        <Part node="users">
          <Crowd x={56} y={380} count={3} s={1.05} spacing={30} seed={15} />
        </Part>

        {/* Mother, handing out the jobs */}
        <Part node="lb">
          <Person x={180} y={380} s={1.25} robe={PIGMENT.red} pants={PIGMENT.redDark} hat="bun" pose="point" />
        </Part>

        {/* The cook at the stove */}
        <Part node="app">
          <Pot x={290} y={380} w={64} steam={false} />
          <Person x={342} y={380} s={1.15} robe={PIGMENT.blue} hat="khanXep" pose="reach" />
        </Part>

        {/* The chạn */}
        <Part node="redis">
          <Chan x={420} y={380} />
        </Part>

        {/* The market */}
        <Part node="db">
          <Stall x={710} y={380} w={140} h={104}>
            <Jar x={672} y={346} s={0.45} color={PIGMENT.amberDark} />
            <Basket x={716} y={346} w={40} fill={PIGMENT.leaf} />
            <Basket x={752} y={346} w={36} fill={PIGMENT.white} />
          </Stall>
        </Part>

        {/* The street vendor */}
        <Part node="replica">
          <Person x={884} y={380} s={1.1} robe={PIGMENT.amber} hat="nonLa" long={false} pose="hold" flip>
            <ShoulderLoad span={34} fill={PIGMENT.leaf} />
          </Person>
        </Part>
      </>
    )
  },
}

export default caching
