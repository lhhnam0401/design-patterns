import { useCallback } from 'react'
import { useTranslation } from 'react-i18next'
import type { Diagram } from '../types/pattern'
import { DiagramContent, Markers } from './diagram/DiagramCanvas'
import DiagramViewer from './diagram/DiagramViewer'
import { layoutDiagram, type NodeOffsets } from './diagram/layout'

/** The interactive UML class diagram on a pattern page. */
export default function PatternDiagram({ diagram, name }: { diagram: Diagram; name?: string }) {
  const { t } = useTranslation()
  const layoutFor = useCallback((offsets: NodeOffsets) => layoutDiagram(diagram, offsets), [diagram])
  return (
    <DiagramViewer
      label={name ? t('pattern.diagram.label_for', { name }) : t('pattern.diagram.label')}
      layoutFor={layoutFor}
      renderMarkers={prefix => <Markers prefix={prefix} />}
      renderContent={(layout, prefix, activeNodeId) => <DiagramContent layout={layout} markerPrefix={prefix} activeNodeId={activeNodeId} />}
    />
  )
}
