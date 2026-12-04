import type { ArchEdge, ArchNode, ArchNodeKind } from '../../types/systemDesign'
import {
  ARCH_ARROW, ARCH_CAPTION, ARCH_FONT, ARCH_HEADER_H, CYLINDER_CAP, DETAIL_LINE_H, DETAIL_PAD_TOP,
  type ArchitectureLayout, type ArchMetrics, type MarkerName,
} from './architectureLayout'
import { FONT, type PlacedEdge, type PlacedNode } from './layout'

type Shape = 'box' | 'soft' | 'cylinder' | 'queue'

interface NodeStyle {
  shape: Shape
  stroke: string
  /** Header band colour; boxes without a band print their text in the label colour. */
  band?: string
  bandText?: string
  dashed?: boolean
}

const LINE = 'var(--diagram-line)'
const LABEL = 'var(--diagram-label)'
const RAISED = 'var(--diagram-raised)'
const SURFACE = 'var(--diagram-surface)'
const GREEN = 'var(--diagram-abstract)'
const RED = 'var(--diagram-class)'
const OCHRE = 'var(--diagram-interface)'

const STYLE: Record<ArchNodeKind, NodeStyle> = {
  client: { shape: 'soft', stroke: LINE },
  external: { shape: 'soft', stroke: LINE, dashed: true },
  cdn: { shape: 'box', stroke: GREEN, band: GREEN, bandText: 'var(--support-ink)' },
  gateway: { shape: 'box', stroke: GREEN, band: GREEN, bandText: 'var(--support-ink)' },
  balancer: { shape: 'box', stroke: GREEN, band: GREEN, bandText: 'var(--support-ink)' },
  service: { shape: 'box', stroke: RED, band: RED, bandText: 'var(--accent-ink)' },
  cache: { shape: 'box', stroke: OCHRE, band: OCHRE, bandText: 'var(--support-ink)' },
  queue: { shape: 'queue', stroke: GREEN, band: GREEN, bandText: 'var(--support-ink)' },
  database: { shape: 'cylinder', stroke: OCHRE },
  storage: { shape: 'cylinder', stroke: OCHRE },
  // Inside one application: parts and the domain in red, adapters in green, ports as dashed ochre boundaries.
  component: { shape: 'box', stroke: RED, band: RED, bandText: 'var(--accent-ink)' },
  domain: { shape: 'box', stroke: RED, band: RED, bandText: 'var(--accent-ink)' },
  adapter: { shape: 'box', stroke: GREEN, band: GREEN, bandText: 'var(--support-ink)' },
  port: { shape: 'box', stroke: OCHRE, band: OCHRE, bandText: 'var(--support-ink)', dashed: true },
}

const RADIUS = 4
const SOFT_RADIUS = 14
const markerId = (prefix: string, name: MarkerName) => `${prefix}-arch-${name}`

export function ArchMarkers({ prefix }: { prefix: string }) {
  return (
    <defs>
      <marker id={markerId(prefix, 'filled')} markerWidth="10" markerHeight="8" refX="9" refY="4" orient="auto-start-reverse">
        <path d="M0,0 L9,4 L0,8 Z" fill={LINE} />
      </marker>
      <marker id={markerId(prefix, 'open')} markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto-start-reverse">
        <path d="M0,0 L8,4 L0,8" fill="none" stroke={LINE} strokeWidth="1.3" />
      </marker>
    </defs>
  )
}

function Outline({ shape, x, y, w, h, style, active }: {
  shape: Shape; x: number; y: number; w: number; h: number; style: NodeStyle; active: boolean
}) {
  const strokeWidth = active ? 2.5 : 1.5
  if (shape === 'cylinder') {
    const c = CYLINDER_CAP
    const r = w / 2
    return (
      <>
        <path
          d={`M${x},${y + c} A${r},${c} 0 0 1 ${x + w},${y + c} V${y + h - c} A${r},${c} 0 0 1 ${x},${y + h - c} Z`}
          fill={RAISED} stroke={style.stroke} strokeWidth={strokeWidth}
        />
        <ellipse cx={x + r} cy={y + c} rx={r} ry={c} fill={RAISED} stroke={style.stroke} strokeWidth={strokeWidth} />
      </>
    )
  }
  const rx = shape === 'soft' ? SOFT_RADIUS : RADIUS
  return (
    <rect
      x={x} y={y} width={w} height={h} rx={rx}
      fill={RAISED} stroke={style.stroke} strokeWidth={strokeWidth}
      strokeDasharray={style.dashed ? '6,4' : undefined}
    />
  )
}

export function ArchNodeBox({ placed, active = false }: { placed: PlacedNode<ArchNode, ArchMetrics>; active?: boolean }) {
  const { node, rect, metrics } = placed
  const { x, y, width: w, height: h } = rect
  const style = STYLE[node.kind]
  const centerX = x + w / 2
  const top = y + metrics.top
  const headText = style.band ? style.bandText : LABEL
  const captionFill = style.band ? style.bandText : style.stroke
  const detailTop = top + ARCH_HEADER_H

  return (
    <g data-node-id={node.id} data-kind={node.kind} style={{ cursor: active ? 'grabbing' : 'move', touchAction: 'none' }}>
      <Outline shape={style.shape} x={x} y={y} w={w} h={h} style={style} active={active} />
      {style.band && (
        <>
          <rect x={x} y={y} width={w} height={ARCH_HEADER_H} rx={RADIUS} fill={style.band} />
          <rect x={x} y={y + ARCH_HEADER_H - RADIUS} width={w} height={RADIUS} fill={style.band} />
        </>
      )}
      <text
        x={centerX} y={top + 15} textAnchor="middle" fontSize={ARCH_FONT.caption}
        letterSpacing="0.08em" fill={captionFill} opacity={0.86}
      >
        {ARCH_CAPTION[node.kind]}
      </text>
      <text x={centerX} y={top + 32} textAnchor="middle" fontSize={ARCH_FONT.label} fontWeight="bold" fill={headText}>
        {node.label}
      </text>

      {node.detail?.map((line, index) => (
        <text
          key={index}
          x={centerX}
          y={detailTop + DETAIL_PAD_TOP + index * DETAIL_LINE_H + 12}
          textAnchor="middle"
          fontSize={ARCH_FONT.detail}
          fill={LABEL}
        >
          {line}
        </text>
      ))}

      {metrics.slotsH > 0 && (
        <g aria-hidden="true">
          {[-2, -1, 0, 1, 2].map(i => (
            <rect
              key={i}
              x={centerX + i * 14 - 5} y={y + h - metrics.slotsH + 1}
              width={10} height={7} rx={1}
              fill="none" stroke={style.stroke} strokeWidth={1}
            />
          ))}
        </g>
      )}
    </g>
  )
}

export function ArchEdgeLine({ placed, markerPrefix }: { placed: PlacedEdge<ArchEdge>; markerPrefix: string }) {
  const { edge, x1, y1, x2, y2, label } = placed
  const arrow = ARCH_ARROW[edge.kind]
  return (
    <g data-edge-kind={edge.kind}>
      <line
        x1={x1} y1={y1} x2={x2} y2={y2}
        stroke={LINE}
        strokeWidth={1.5}
        strokeDasharray={arrow.dash}
        markerEnd={`url(#${markerId(markerPrefix, arrow.end)})`}
        markerStart={arrow.start ? `url(#${markerId(markerPrefix, arrow.start)})` : undefined}
      />
      {label && edge.label && (
        <>
          <rect x={label.x} y={label.y} width={label.width} height={label.height} rx={2} fill={SURFACE} opacity={0.96} />
          <text x={label.x + label.width / 2} y={label.y + label.height / 2 + 3.5} textAnchor="middle" fontSize={FONT.edgeLabel} fill={LABEL}>
            {edge.label}
          </text>
        </>
      )}
    </g>
  )
}

export function ArchitectureContent({ layout, markerPrefix, activeNodeId }: {
  layout: ArchitectureLayout
  markerPrefix: string
  activeNodeId?: string | null
}) {
  const nodes = activeNodeId
    ? [...layout.nodes.filter(node => node.node.id !== activeNodeId), ...layout.nodes.filter(node => node.node.id === activeNodeId)]
    : layout.nodes
  return (
    <>
      {layout.edges.map((edge, index) => <ArchEdgeLine key={index} placed={edge} markerPrefix={markerPrefix} />)}
      {nodes.map(node => <ArchNodeBox key={node.node.id} placed={node} active={node.node.id === activeNodeId} />)}
    </>
  )
}
