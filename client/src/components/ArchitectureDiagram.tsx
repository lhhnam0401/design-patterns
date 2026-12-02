import { useCallback } from 'react'
import { useTranslation } from 'react-i18next'
import { ARCH_EDGE_KINDS, type ArchEdgeKind, type ArchitectureDiagram as Diagram } from '../types/systemDesign'
import { ArchitectureContent, ArchMarkers } from './diagram/ArchitectureCanvas'
import { ARCH_ARROW, layoutArchitecture } from './diagram/architectureLayout'
import DiagramViewer from './diagram/DiagramViewer'
import type { NodeOffsets } from './diagram/layout'

/** A short sample of an edge style for the legend, drawn in the surrounding text colour. */
function EdgeSample({ kind }: { kind: ArchEdgeKind }) {
  const arrow = ARCH_ARROW[kind]
  const head = (name: 'filled' | 'open', x: number, dir: 1 | -1) =>
    name === 'filled'
      ? <path d={`M${x},5 L${x - 7 * dir},1.5 L${x - 7 * dir},8.5 Z`} fill="currentColor" />
      : <path d={`M${x - 6 * dir},1.5 L${x},5 L${x - 6 * dir},8.5`} fill="none" stroke="currentColor" strokeWidth="1.2" />
  return (
    <svg width="40" height="10" viewBox="0 0 40 10" aria-hidden="true" className="shrink-0">
      <line x1={arrow.start ? 3 : 1} y1="5" x2="37" y2="5" stroke="currentColor" strokeWidth="1.5" strokeDasharray={arrow.dash} />
      {head(arrow.end, 39, 1)}
      {arrow.start && head(arrow.start, 1, -1)}
    </svg>
  )
}

/** The interactive architecture diagram on a system design article, with a key to the arrows it uses. */
export default function ArchitectureDiagram({ diagram, name }: { diagram: Diagram; name?: string }) {
  const { t } = useTranslation()
  const layoutFor = useCallback((offsets: NodeOffsets) => layoutArchitecture(diagram, offsets), [diagram])
  const used = ARCH_EDGE_KINDS.filter(kind => diagram.edges.some(edge => edge.kind === kind))

  return (
    <figure>
      <DiagramViewer
        label={name ? t('system_design.diagram.label_for', { name }) : t('system_design.diagram.label')}
        layoutFor={layoutFor}
        renderMarkers={prefix => <ArchMarkers prefix={prefix} />}
        renderContent={(layout, prefix, activeNodeId) => (
          <ArchitectureContent layout={layout} markerPrefix={prefix} activeNodeId={activeNodeId} />
        )}
      />
      {used.length > 0 && (
        <figcaption className="mt-3">
          <span className="sr-only">{t('system_design.diagram.legend')}: </span>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-ink-muted">
            {used.map(kind => (
              <li key={kind} className="flex items-center gap-2">
                <EdgeSample kind={kind} />
                <span>{t(`system_design.diagram.edges.${kind}`)}</span>
              </li>
            ))}
          </ul>
        </figcaption>
      )}
    </figure>
  )
}
