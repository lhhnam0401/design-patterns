import { Hut } from '../print/architecture'
import { Person } from '../print/figures'
import { Stall } from '../print/market'
import { GroundBand, Hills } from '../print/nature'
import { INK, PAPER_LIGHT, PIGMENT, TINT } from '../print/pigments'
import { Backdrop, Caption, Part } from '../print/structure'
import { Stool, TeaCup, Teapot } from './parts/street'
import type { PlateDefinition, SceneArtProps, SceneCall } from '../types'

const FEET = 378
const CARD = { x: 380, y: 130, w: 150, h: 70 } as const

const yagni: PlateDefinition<SceneCall> = {
  slug: 'yagni',
  title: { en: 'YAGNI: a stamp card for a tea stall', vi: 'YAGNI: tấm thẻ đóng dấu cho quán nước chè' },
  setting: 'dusk',
  pins: [
    { nodeId: 'client', caption: { en: 'Mr Ba, a regular, on his usual stool', vi: 'ông Ba, khách quen, ngồi ghế quen' }, at: [70, 200] },
    { nodeId: 'card', methods: ['stamp', 'freeCups'], caption: { en: 'ten cups, one free: the whole rule, and nothing more', vi: 'mười cốc, tặng một: toàn bộ quy tắc, không hơn' }, at: [420, 110] },
  ],
  calls: [
    { id: 'stamp', nodeId: 'card', method: 'stamp', d: 'M112,280 C190,230 280,214 360,190' },
    { id: 'free', nodeId: 'card', method: 'freeCups', d: 'M112,320 C230,340 400,320 450,214' },
  ],
  steps: [
    {
      calls: ['stamp'],
      nodes: ['client', 'card'],
      at: [230, 290],
      caption: { en: 'Every cup Mr Ba drinks gets one stamp on his card. Twelve cups, twelve stamps.', vi: 'Mỗi cốc ông Ba uống được đóng một dấu lên thẻ. Mười hai cốc, mười hai dấu.' },
    },
    {
      calls: ['free'],
      nodes: ['client', 'card'],
      at: [330, 380],
      caption: { en: 'How many free cups? Twelve stamps make one. No tiers, no points engine, no rooms nobody sleeps in.', vi: 'Được mấy cốc miễn phí? Mười hai dấu được một cốc. Không hạng thẻ, không hệ thống điểm, không phòng bỏ trống.' },
    },
  ],
  untagged: [],
  Art: function YagniArt({ lang }: SceneArtProps) {
    const vi = lang === 'vi'
    return (
      <>
        <Backdrop>
          <Hills y={250} amp={24} color={TINT.green} seed={4} step={100} />
          {/* A small house, with the place for a lean-to marked out but not built */}
          <Hut cx={790} y={FEET} w={130} h={84} pale />
          <path d="M860,300 L940,326 L940,378" fill="none" stroke={INK} strokeOpacity={0.45} strokeWidth={2} strokeDasharray="6 6" />
          <GroundBand />
          <Caption x={790} y={250}>{vi ? 'Nhà nhỏ, thêm gian sau' : 'Build small, add rooms later'}</Caption>
          <Caption x={330} y={424}>{vi ? 'Quán nước chè đầu ngõ' : 'The tea stall at the lane’s end'}</Caption>
        </Backdrop>

        {/* Mr Ba with his cup of green tea */}
        <Part node="client">
          <Stool x={74} y={FEET} w={36} h={24} />
          <Person x={74} y={FEET - 24} s={1.05} robe={PIGMENT.blue} pants={PIGMENT.blueDark} hat="khanXep" pose="hold" long={false}>
            <TeaCup x={0} y={-50} />
          </Person>
        </Part>

        {/* The tea stall and its one stamp card: ten boxes, one free cup */}
        <Part node="card">
          <Stall x={440} y={FEET} w={170} h={116} awning={PIGMENT.green}>
            <Teapot x={400} y={FEET - 34} />
            <TeaCup x={444} y={FEET - 34} />
            <TeaCup x={470} y={FEET - 34} />
          </Stall>
          <Person x={560} y={FEET} s={1.1} robe={PIGMENT.amber} pants={PIGMENT.woodDark} hat="nonLa" pose="reach" long={false} flip />
          <line x1={CARD.x + 20} y1={CARD.y + CARD.h} x2={CARD.x + 20} y2={FEET - 116} stroke={INK} strokeWidth={2} />
          <line x1={CARD.x + CARD.w - 20} y1={CARD.y + CARD.h} x2={CARD.x + CARD.w - 20} y2={FEET - 116} stroke={INK} strokeWidth={2} />
          <rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={4} fill={PAPER_LIGHT} stroke={INK} strokeWidth={2.6} />
          {Array.from({ length: 10 }, (_, i) => {
            const cx = CARD.x + 19 + (i % 5) * 28
            const cy = CARD.y + 20 + Math.floor(i / 5) * 30
            return (
              <g key={i}>
                <circle cx={cx} cy={cy} r={10} fill={i === 9 ? PIGMENT.yellow : PAPER_LIGHT} stroke={INK} strokeWidth={1.6} />
                <circle cx={cx} cy={cy} r={6} fill={PIGMENT.red} />
              </g>
            )
          })}
        </Part>
      </>
    )
  },
}

export default yagni
