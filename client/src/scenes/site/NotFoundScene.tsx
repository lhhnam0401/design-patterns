import { useTranslation } from 'react-i18next'
import { BlossomBranch, GroundBand } from '../print/nature'
import { INK, PAPER_LIGHT, PIGMENT, TINT } from '../print/pigments'
import PlateFrame from '../print/PlateFrame'
import { HangingScroll } from '../print/props'
import DoFigure from './doFigure'

const DISPLAY = '"Fraunces Variable", Georgia, serif'

/** An empty print frame on the wall, with only its number left: the page that is not there. */
function EmptyFrame({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  const cx = x + w / 2
  return (
    <g>
      <path d={`M${x + 4},${y - 5} L${cx},${y - 26} L${x + w - 4},${y - 5}`} stroke={INK} strokeWidth={1.4} fill="none" />
      <circle cx={cx} cy={y - 26} r={3} fill={INK} />
      <rect x={x} y={y} width={w} height={h} fill={PAPER_LIGHT} stroke={INK} strokeWidth={2.6} />
      <rect x={x + 10} y={y + 10} width={w - 20} height={h - 20} fill="none" stroke={TINT.ink} strokeWidth={2.4} strokeDasharray="10 7" />
      <rect x={x - 7} y={y - 7} width={w + 14} height={9} rx={4.5} fill={PIGMENT.wood} stroke={INK} strokeWidth={2} />
      <rect x={x - 7} y={y + h - 3} width={w + 14} height={9} rx={4.5} fill={PIGMENT.wood} stroke={INK} strokeWidth={2} />
      <text x={cx} y={y + h / 2 + 14} textAnchor="middle" fontFamily={DISPLAY} fontSize={44} fontWeight={600} fill={PIGMENT.red}>404</text>
    </g>
  )
}

/** The 404 page's plate: Đồ holds up a lantern to an empty frame among the prints. */
export default function NotFoundScene() {
  const { t } = useTranslation()
  return (
    <PlateFrame
      title={t('not_found.plate_title')}
      setting="dusk"
      variant="feature"
      art={(
        <>
          <BlossomBranch x={0} y={14} s={0.95} seed={11} />
          <HangingScroll x={180} y={70} w={70} h={110} lines={4} />
          <EmptyFrame x={500} y={62} w={170} h={200} />
          <HangingScroll x={760} y={70} w={70} h={110} lines={4} struck={2} />
          <GroundBand />
          <DoFigure x={330} y={380} s={1.4} pose="lantern" mood="puzzled" />
        </>
      )}
    />
  )
}
