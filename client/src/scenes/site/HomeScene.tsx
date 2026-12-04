import { useId } from 'react'
import { useTranslation } from 'react-i18next'
import { TRACK_ORDER, trackFolio } from '../../utils/routes'
import { BlossomBranch, Bamboo, GroundBand } from '../print/nature'
import { INK, PAPER_LIGHT, PIGMENT, TINT } from '../print/pigments'
import PlateFrame from '../print/PlateFrame'
import { SealMark } from '../print/records'
import type { SceneVariant } from '../types'
import DoFigure, { DoTypingArm } from './doFigure'

const DISPLAY = '"Fraunces Variable", Georgia, serif'

/** Where Đồ sits, and how large: the typing hand lands at (502, 302), on the laptop's keys. */
const DO = { x: 380, y: 372, s: 1.45 } as const

const PRINT = { y: 34, w: 78, h: 104, gap: 20, x0: 430 } as const
const PRINT_COLORS = [PIGMENT.red, PIGMENT.green, PIGMENT.amber, PIGMENT.blue] as const

/** The small picture on each print: what each collection works with. `x` is the print's centre. */
function PrintGlyph({ index, x }: { index: number; x: number }) {
  switch (index) {
    case 0: // Principles: a brush stroke, sealed.
      return (
        <g>
          <path d={`M${x - 19},${120} Q${x},${86} ${x + 19},${114}`} stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
          <SealMark x={x + 21} y={123} size={13} />
        </g>
      )
    case 1: // Patterns: a carved woodblock, printed again and again.
      return (
        <g>
          <rect x={x - 16} y={88} width={32} height={32} rx={2} fill={PIGMENT.wood} stroke={INK} strokeWidth={2} />
          <path d={`M${x - 5},88 L${x - 5},120 M${x + 6},88 L${x + 6},120 M${x - 16},99 L${x + 16},99 M${x - 16},110 L${x + 16},110`} stroke={PIGMENT.woodDark} strokeWidth={1.6} />
        </g>
      )
    case 2: // Architecture: a house frame.
      return (
        <g>
          <path d={`M${x - 22},106 L${x},88 L${x + 22},106 Z`} fill={PIGMENT.tile} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
          <rect x={x - 15} y={106} width={30} height={18} fill={TINT.amber} stroke={INK} strokeWidth={2} />
          <rect x={x - 4} y={112} width={8} height={12} fill={PIGMENT.woodDark} />
        </g>
      )
    default: // System design: linked nodes.
      return (
        <g>
          <path d={`M${x},92 L${x - 16},119 L${x + 16},119 Z`} fill="none" stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />
          <circle cx={x} cy={92} r={6.5} fill={PIGMENT.blue} stroke={INK} strokeWidth={1.6} />
          <circle cx={x - 16} cy={119} r={6.5} fill={PIGMENT.leaf} stroke={INK} strokeWidth={1.6} />
          <circle cx={x + 16} cy={119} r={6.5} fill={PIGMENT.yellow} stroke={INK} strokeWidth={1.6} />
        </g>
      )
  }
}

/** The four collections as prints hanging on the wall, 01 to 04 from left to right. */
function Prints() {
  return (
    <g data-scene-prints="true">
      {TRACK_ORDER.map((track, i) => {
        const x = PRINT.x0 + i * (PRINT.w + PRINT.gap)
        const cx = x + PRINT.w / 2
        const { y, w, h } = PRINT
        return (
          <g key={track}>
            <path d={`M${x + 3},${y - 4} L${cx},${y - 20} L${x + w - 3},${y - 4}`} stroke={INK} strokeWidth={1.3} fill="none" />
            <circle cx={cx} cy={y - 20} r={2.6} fill={INK} />
            <rect x={x} y={y} width={w} height={h} fill={PAPER_LIGHT} stroke={INK} strokeWidth={2.5} />
            <rect x={x + 6} y={y + 6} width={w - 12} height={h - 12} fill="none" stroke={PRINT_COLORS[i]} strokeWidth={2.5} />
            <rect x={x - 6} y={y - 6} width={w + 12} height={8} rx={4} fill={PIGMENT.wood} stroke={INK} strokeWidth={2} />
            <rect x={x - 6} y={y + h - 3} width={w + 12} height={8} rx={4} fill={PIGMENT.wood} stroke={INK} strokeWidth={2} />
            <text x={cx} y={y + 40} textAnchor="middle" fontFamily={DISPLAY} fontSize={27} fontWeight={600} fill={INK}>{trackFolio(track)}</text>
            <PrintGlyph index={i} x={cx} />
          </g>
        )
      })}
    </g>
  )
}

/** A round window onto a clump of bamboo. */
function RoundWindow({ clipId }: { clipId: string }) {
  const [cx, cy, r] = [150, 180, 64]
  return (
    <g>
      <defs>
        <clipPath id={clipId}><circle cx={cx} cy={cy} r={r} /></clipPath>
      </defs>
      <circle cx={cx} cy={cy} r={r} fill={TINT.blue} />
      <g clipPath={`url(#${clipId})`}>
        <Bamboo x={112} y={cy + r + 10} h={150} seed={4} count={4} />
      </g>
      <circle cx={cx} cy={cy} r={r + 4.5} fill="none" stroke={PIGMENT.wood} strokeWidth={9} />
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={INK} strokeWidth={2} />
      <circle cx={cx} cy={cy} r={r + 9} fill="none" stroke={INK} strokeWidth={2} />
    </g>
  )
}

/** The name block in the corner, as Đông Hồ prints carry their inscription. */
function Cartouche() {
  return (
    <g>
      <rect x={24} y={20} width={96} height={50} fill={PAPER_LIGHT} stroke={INK} strokeWidth={2.5} />
      <rect x={29} y={25} width={86} height={40} fill="none" stroke={INK} strokeWidth={1} />
      <text x={72} y={56} textAnchor="middle" fontFamily={DISPLAY} fontSize={30} fontWeight={600} fill={INK}>Đồ</text>
      <SealMark x={136} y={34} size={18} />
    </g>
  )
}

function Books() {
  return (
    <g>
      {([[196, 364, 60, 16, PIGMENT.blue], [201, 350, 52, 14, PIGMENT.green], [194, 338, 58, 12, PIGMENT.amber]] as const).map(([x, y, w, h, color]) => (
        <g key={y}>
          <rect x={x} y={y} width={w} height={h} rx={1.5} fill={color} stroke={INK} strokeWidth={2} />
          <line x1={x + w - 6} y1={y + 3} x2={x + w - 6} y2={y + h - 3} stroke={PAPER_LIGHT} strokeWidth={2} />
          <rect x={x + 8} y={y + h / 2 - 2} width={16} height={4} fill={PAPER_LIGHT} opacity={0.8} />
        </g>
      ))}
    </g>
  )
}

function Mat() {
  return (
    <g>
      <rect x={262} y={366} width={236} height={16} fill={PIGMENT.red} stroke={INK} strokeWidth={2.4} />
      <line x1={270} y1={374} x2={490} y2={374} stroke={PIGMENT.yellow} strokeWidth={2} strokeDasharray="12 6" />
    </g>
  )
}

/** A low án thư. The laptop, the mouse and the ink stone sit on its top at y = 314. */
function Desk() {
  return (
    <g>
      <rect x={442} y={324} width={12} height={56} fill={PIGMENT.woodDark} stroke={INK} strokeWidth={2} />
      <rect x={776} y={324} width={12} height={56} fill={PIGMENT.woodDark} stroke={INK} strokeWidth={2} />
      <rect x={454} y={324} width={322} height={10} fill={PIGMENT.woodDark} stroke={INK} strokeWidth={1.6} />
      <rect x={430} y={314} width={370} height={12} rx={2} fill={PIGMENT.wood} stroke={INK} strokeWidth={2.6} />
      <line x1={436} y1={318} x2={794} y2={318} stroke={PIGMENT.yellow} strokeOpacity={0.7} strokeWidth={1.4} />
    </g>
  )
}

/** The laptop: on its screen, a small class diagram in the site's diagram tones, and a line of code. */
function Laptop() {
  return (
    <g>
      <rect x={492} y={160} width={170} height={137} rx={8} fill={PIGMENT.iron} stroke={INK} strokeWidth={3} />
      <circle cx={577} cy={166} r={1.6} fill={PIGMENT.ironLight} />
      <rect x={503} y={172} width={148} height={114} fill={PAPER_LIGHT} />
      {/* An interface, realized by an abstract class and a class. */}
      <rect x={547} y={182} width={60} height={24} fill={TINT.amber} stroke={PIGMENT.amber} strokeWidth={2} />
      <line x1={552} y1={194} x2={602} y2={194} stroke={PIGMENT.amber} strokeWidth={1.5} />
      <path d="M577,216 L577,226 M541,236 L541,226 L613,226 L613,236" stroke={INK} strokeWidth={1.6} strokeDasharray="4 3" fill="none" />
      <path d="M570,216 L584,216 L577,206 Z" fill={PAPER_LIGHT} stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
      <rect x={513} y={236} width={56} height={22} fill={TINT.green} stroke={PIGMENT.green} strokeWidth={2} />
      <rect x={585} y={236} width={56} height={22} fill={TINT.red} stroke={PIGMENT.red} strokeWidth={2} />
      <line x1={518} y1={247} x2={562} y2={247} stroke={PIGMENT.green} strokeWidth={1.5} />
      <line x1={590} y1={247} x2={634} y2={247} stroke={PIGMENT.red} strokeWidth={1.5} />
      <rect x={513} y={268} width={40} height={5} fill={PIGMENT.red} />
      <rect x={559} y={268} width={28} height={5} fill={PIGMENT.green} />
      <rect x={593} y={268} width={18} height={5} fill={PIGMENT.amber} />
      <rect x={616} y={264} width={4} height={12} fill={INK} />
      {/* The keyboard deck. */}
      <path d="M478,314 L676,314 L662,297 L492,297 Z" fill={PIGMENT.steel} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
      <path d="M500,302 L654,302 M496,308 L658,308" stroke={PIGMENT.stoneDark} strokeWidth={1.6} strokeDasharray="8 3" />
    </g>
  )
}

/** A Đông Hồ mouse at the laptop's side, its tail plugged in for a cable. `x, y` is under its belly. */
function Mouse({ x, y, s = 1.5 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-11,-5 Q-16,2 -21,-2" stroke={INK} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      <path d="M-11,-5 Q-16,2 -21,-2" stroke={PIGMENT.stone} strokeWidth={1.6} fill="none" strokeLinecap="round" />
      <ellipse cx={0} cy={-7} rx={11} ry={7.5} fill={PIGMENT.stone} stroke={INK} strokeWidth={1.6} />
      <circle cx={9} cy={-17} r={4} fill={PIGMENT.stone} stroke={INK} strokeWidth={1.3} />
      <circle cx={9} cy={-17} r={2} fill={PIGMENT.pink} />
      <circle cx={12} cy={-10} r={6.5} fill={PIGMENT.stone} stroke={INK} strokeWidth={1.6} />
      <circle cx={15} cy={-11} r={1.3} fill={INK} />
      <circle cx={19} cy={-8.5} r={1.4} fill={INK} />
      <path d="M-3,-1 l0,2 M5,-1 l0,2" stroke={INK} strokeWidth={1.4} strokeLinecap="round" />
    </g>
  )
}

/** Ink stone with a brush resting in it: the old tools beside the new. `x` is the stone's left end. */
function InkStone({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <line x1={x + 12} y1={y - 12} x2={x + 34} y2={y - 52} stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <line x1={x + 12} y1={y - 12} x2={x + 34} y2={y - 52} stroke={PIGMENT.wood} strokeWidth={3} strokeLinecap="round" />
      <path d={`M${x + 34},${y - 52} l5,-9`} stroke={INK} strokeWidth={5} strokeLinecap="round" />
      <rect x={x} y={y - 12} width={36} height={12} rx={3} fill={PIGMENT.iron} stroke={INK} strokeWidth={1.8} />
      <ellipse cx={x + 22} cy={y - 8} rx={8} ry={2.4} fill={INK} />
    </g>
  )
}

/** The home page's plate: Đồ at the desk, typing, under four prints that stand for the four collections. */
export default function HomeScene({ variant = 'feature' }: { variant?: SceneVariant }) {
  const { t } = useTranslation()
  const clipId = 'home-window-' + useId().replace(/[^a-zA-Z0-9_-]/g, '')
  return (
    <PlateFrame
      title={t('landing.plate_title')}
      setting="interior"
      variant={variant}
      art={(
        <>
          <RoundWindow clipId={clipId} />
          <Cartouche />
          <Prints />
          <BlossomBranch x={960} y={14} s={0.95} flip seed={7} />
          <GroundBand />
          <Books />
          <Mat />
          <DoFigure x={DO.x} y={DO.y} s={DO.s} pose="seated" />
          <Desk />
          <Laptop />
          <DoTypingArm x={DO.x} y={DO.y} s={DO.s} />
          <Mouse x={700} y={314} />
          <InkStone x={742} y={314} />
        </>
      )}
    />
  )
}
