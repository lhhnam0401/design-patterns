import { useEffect, useMemo, useState } from 'react'
import type { Diagram } from '../../types/pattern'
import { PlatePrint } from '../ScenePlate'
import type { Lang, PlateDefinition, SceneDefinition } from '../types'
import { highlightFor, OVERVIEW, type HighlightState } from './highlight'
import { HighlightContext } from './HighlightContext'
import Legend from './Legend'
import Pins from './Pins'
import StepPlayer from './StepPlayer'
import { patternSubject, type PlateSubject } from './subject'

interface ExplorerProps {
  definition: PlateDefinition
  subject: PlateSubject
  lang: Lang
}

/**
 * The example plate on a pattern or topic page: the drawing with its lettered pins and
 * step badges, the step player, and the legend. Pointing at a pin or a row lights that
 * object and its arrows; the step player lights one call at a time.
 */
export function PlateExplorer({ definition, subject, lang }: ExplorerProps) {
  const [state, setState] = useState<HighlightState>(OVERVIEW)
  const { nodes, vocabulary } = subject
  const highlight = useMemo(() => highlightFor(definition, state), [definition, state])
  // The drawing never changes on hover; only Parts and arrows re-render through the context.
  const plate = useMemo(
    () => <PlatePrint definition={definition} subject={subject} lang={lang} variant="detail" />,
    [definition, subject, lang],
  )

  useEffect(() => {
    if (!state.pressed) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setState(s => ({ ...s, pressed: null, hovered: null }))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [state.pressed])

  const onHover = (node: string | null) => setState(s => (s.hovered === node ? s : { ...s, hovered: node }))
  const onToggle = (node: string) => setState(s => ({ ...s, pressed: s.pressed === node ? null : node }))
  const onStep = (step: number | null) => setState(s => ({ ...s, step, pressed: null }))

  return (
    <figure className="@container mt-6 min-w-0" data-scene-explorer={definition.slug}>
      <div className="overflow-hidden rounded-lg border border-line bg-scene-paper">
        <div className="relative">
          <HighlightContext.Provider value={highlight}>{plate}</HighlightContext.Provider>
          <Pins
            definition={definition}
            nodes={nodes}
            highlight={highlight}
            step={state.step}
            onHover={onHover}
            onToggle={onToggle}
            onStep={onStep}
          />
        </div>
      </div>
      <StepPlayer definition={definition} nodes={nodes} vocabulary={vocabulary} lang={lang} step={state.step} onStep={onStep} />
      <Legend
        definition={definition}
        nodes={nodes}
        vocabulary={vocabulary}
        lang={lang}
        highlight={highlight}
        pressed={state.pressed}
        onHover={onHover}
        onToggle={onToggle}
      />
    </figure>
  )
}

interface Props {
  definition: SceneDefinition
  diagram: Diagram
  lang: Lang
}

/** A pattern's example plate, annotated against its UML diagram. */
export default function SceneExplorer({ definition, diagram, lang }: Props) {
  const subject = useMemo(() => patternSubject(diagram), [diagram])
  return <PlateExplorer definition={definition} subject={subject} lang={lang} />
}
