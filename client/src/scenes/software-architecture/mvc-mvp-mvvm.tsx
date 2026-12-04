import { Hall } from '../print/architecture'
import { Crowd, Person } from '../print/figures'
import { Bamboo } from '../print/nature'
import { INK, PIGMENT, TINT } from '../print/pigments'
import { HangingScroll } from '../print/props'
import { Backdrop, Caption, Part } from '../print/structure'
import { Ripples, River } from '../print/water'
import type { SceneArtProps, TopicPlateDefinition } from '../types'

const FEET = 378
const WATER = 312
/** Where the bamboo screen hides the artisans from the audience. */
const SCREEN = 470

/** A wooden puppet buffalo, floating, facing left. `x` is its centre, `y` the waterline. */
function PuppetBuffalo({ x, y }: { x: number; y: number }) {
  return (
    <g stroke={INK} strokeLinejoin="round">
      <path d={`M${x - 30},${y} Q${x - 34},${y - 30} ${x - 8},${y - 32} L${x + 26},${y - 30} Q${x + 38},${y - 22} ${x + 32},${y} Z`} fill={PIGMENT.iron} strokeWidth={2.6} />
      <circle cx={x - 34} cy={y - 30} r={11} fill={PIGMENT.iron} strokeWidth={2.4} />
      <path d={`M${x - 42},${y - 38} Q${x - 52},${y - 52} ${x - 38},${y - 54} M${x - 28},${y - 40} Q${x - 22},${y - 56} ${x - 34},${y - 56}`} fill="none" stroke={PIGMENT.white} strokeWidth={3} strokeLinecap="round" />
      <circle cx={x - 37} cy={y - 32} r={2} fill={PIGMENT.white} stroke="none" />
    </g>
  )
}

/** A wooden frame with strings hanging from it: tilt the frame and every puppet on it follows. */
function StringFrame({ x, y }: { x: number; y: number }) {
  return (
    <g stroke={INK} strokeLinejoin="round">
      <rect x={x - 40} y={y - 6} width={80} height={10} fill={PIGMENT.wood} strokeWidth={2.2} transform={`rotate(-8 ${x} ${y})`} />
      {[-30, -10, 10, 30].map(dx => (
        <line key={dx} x1={x + dx} y1={y - dx * 0.14 + 4} x2={x + dx} y2={y + 54} strokeWidth={1.2} strokeDasharray="3 3" />
      ))}
      <rect x={x - 34} y={y + 54} width={68} height={8} fill={PIGMENT.yellow} strokeWidth={1.6} />
    </g>
  )
}

const mvcMvpMvvm: TopicPlateDefinition = {
  slug: 'mvc-mvp-mvvm',
  title: { en: 'MVC, MVP, MVVM: the water puppet show', vi: 'MVC, MVP, MVVM: buổi diễn múa rối nước' },
  setting: 'dusk',
  pins: [
    { nodeId: 'user', caption: { en: 'the audience on the bank', vi: 'khán giả trên bờ ao' }, at: [60, 300] },
    { nodeId: 'view', caption: { en: 'the puppets on the water: all you see, and they cannot move by themselves', vi: 'những con rối trên mặt nước: là tất cả những gì ta thấy, nhưng tự chúng không cử động được' }, at: [300, 230] },
    { nodeId: 'controller', caption: { en: 'an artisan who watches the drum and decides each move', vi: 'nghệ nhân nghe trống và quyết định từng động tác' }, at: [580, 150] },
    { nodeId: 'presenter', caption: { en: 'an artisan who tells a puppet exactly which arm to raise, with long rods', vi: 'nghệ nhân dùng sào dài bảo con rối giơ đúng tay nào, lúc nào' }, at: [700, 250] },
    { nodeId: 'viewmodel', caption: { en: 'an artisan who only tilts a frame; the puppets tied to it follow on their own', vi: 'nghệ nhân chỉ nghiêng cái khung; con rối buộc vào khung tự làm theo' }, at: [820, 330], side: 'left' },
    { nodeId: 'model', caption: { en: 'the story: the farmer, the buffalo, the harvest', vi: 'tích trò: anh nông dân, con trâu, mùa gặt' }, at: [900, 160], showName: false },
  ],
  calls: [
    { id: 'watch', from: 'user', to: 'view', d: 'M92,286 C150,240 220,230 272,238' },
    { id: 'input', from: 'view', to: 'controller', label: 'input', d: 'M330,206 C400,150 480,140 552,152' },
    { id: 'c-story', from: 'controller', to: 'model', d: 'M612,138 C700,100 800,110 874,150' },
    { id: 'p-story', from: 'presenter', to: 'model', d: 'M724,228 C780,204 840,188 878,178' },
    { id: 'show', from: 'presenter', to: 'view', label: 'show...', d: 'M676,262 C560,292 420,292 334,256' },
    { id: 'binds', from: 'view', to: 'viewmodel', label: 'binds', d: 'M316,262 C420,346 640,362 796,334' },
    { id: 'v-story', from: 'viewmodel', to: 'model', d: 'M846,306 C884,270 902,230 902,186' },
  ],
  steps: [
    {
      calls: ['watch'],
      nodes: ['user', 'view'],
      at: [150, 120],
      caption: { en: 'The audience only ever sees the puppets. Everything behind the bamboo screen is hidden.', vi: 'Khán giả chỉ thấy những con rối. Mọi thứ sau tấm mành tre đều được giấu kín.' },
    },
    {
      calls: ['input', 'c-story'],
      nodes: ['view', 'controller', 'model'],
      at: [460, 110],
      caption: { en: 'MVC: an artisan hears the drum, decides the move and changes the story; the puppets show the new scene.', vi: 'MVC: nghệ nhân nghe trống, quyết định động tác và đổi tình tiết; con rối diễn cảnh mới.' },
    },
    {
      calls: ['p-story', 'show'],
      nodes: ['presenter', 'model', 'view'],
      at: [560, 300],
      caption: { en: 'MVP: an artisan reads the story and steers the passive puppet with rods: raise this arm, now.', vi: 'MVP: nghệ nhân đọc tích trò rồi điều khiển con rối thụ động bằng sào: giơ tay này, ngay bây giờ.' },
    },
    {
      calls: ['binds', 'v-story'],
      nodes: ['view', 'viewmodel', 'model'],
      at: [900, 400],
      caption: { en: 'MVVM: the puppets are tied to a frame. The artisan tilts the frame from the story and they follow by themselves.', vi: 'MVVM: con rối buộc vào khung. Nghệ nhân nghiêng khung theo tích trò, con rối tự làm theo.' },
    },
  ],
  untagged: [],
  Art: function MvcMvpMvvmArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <Hall cx={600} y={WATER} w={380} h={110} tiers={2} pale />
          <rect x={0} y={WATER} width={960} height={128} fill={TINT.ground} />
          <River top={WATER} bottom={FEET} x0={130} x1={SCREEN + 10} seed={4} />
          <Ripples x0={200} x1={440} y={350} />
          <rect x={SCREEN - 6} y={200} width={16} height={FEET - 200} fill={TINT.green} stroke={INK} strokeOpacity={0.5} strokeWidth={1.6} />
          {Array.from({ length: 6 }, (_, i) => <line key={i} x1={SCREEN - 4 + i * 2.4} y1={204} x2={SCREEN - 4 + i * 2.4} y2={FEET} stroke={TINT.ink} strokeWidth={1} />)}
          <Bamboo x={30} y={WATER} h={150} count={3} pale />
          <line x1={0} y1={FEET + 1} x2={960} y2={FEET + 1} stroke={TINT.groundEdge} strokeWidth={3} />
          <Caption x={250} y={424}>{vi ? 'Ao làng: sân khấu' : 'The village pond: the stage'}</Caption>
          <Caption x={720} y={424}>{vi ? 'Sau tấm mành tre' : 'Behind the bamboo screen'}</Caption>
        </Backdrop>

        {/* The audience on the bank */}
        <Part node="user">
          <Crowd x={60} y={FEET} count={3} s={0.95} spacing={28} seed={11} />
        </Part>

        {/* The puppets on the water: a farmer and his buffalo */}
        <Part node="view">
          <Person x={260} y={WATER + 30} s={0.75} robe={PIGMENT.red} pants={PIGMENT.woodDark} hat="nonLa" pose="wave" long={false} />
          <PuppetBuffalo x={360} y={WATER + 28} />
        </Part>

        {/* The artisan who listens to the drum */}
        <Part node="controller">
          <Person x={580} y={WATER + 12} s={0.9} robe={PIGMENT.blue} pants={PIGMENT.blueDark} hat="khanXep" pose="point" flip />
          <ellipse cx={530} cy={WATER - 18} rx={18} ry={24} fill={PIGMENT.red} stroke={INK} strokeWidth={2.4} />
          <ellipse cx={530} cy={WATER - 18} rx={7} ry={24} fill={PIGMENT.straw} stroke={INK} strokeWidth={2} />
        </Part>

        {/* The artisan with long rods reaching under the screen */}
        <Part node="presenter">
          <line x1={672} y1={FEET - 50} x2={400} y2={WATER + 20} stroke={INK} strokeWidth={5} strokeLinecap="round" />
          <line x1={672} y1={FEET - 50} x2={400} y2={WATER + 20} stroke={PIGMENT.wood} strokeWidth={2.4} strokeLinecap="round" />
          <Person x={700} y={FEET} s={1} robe={PIGMENT.green} pants={PIGMENT.greenDark} hat="khanXep" pose="reach" flip />
        </Part>

        {/* The artisan who tilts a frame of strings */}
        <Part node="viewmodel">
          <StringFrame x={790} y={FEET - 120} />
          <Person x={840} y={FEET} s={1} robe={PIGMENT.amber} pants={PIGMENT.woodDark} hat="khanXep" pose="hold" flip />
        </Part>

        {/* The story, written on a scroll in the pavilion */}
        <Part node="model">
          <HangingScroll x={900} y={100} w={70} h={90} lines={4} />
        </Part>
      </>
    )
  },
}

export default mvcMvpMvvm
