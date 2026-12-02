import { useMemo } from 'react'
import type { Diagram } from '../types/pattern'
import { callOwner } from './explorer/nodes'
import { patternSubject, type PlateSubject } from './explorer/subject'
import { CallPath } from './print/arrows'
import PlateFrame from './print/PlateFrame'
import type { Lang, PlateDefinition, SceneDefinition, SceneVariant } from './types'

interface PrintProps {
  definition: PlateDefinition
  subject: PlateSubject
  lang: Lang
  variant?: SceneVariant
}

/**
 * Draws a plate: the art plus the call arrows, each in the tone of the node it belongs to.
 * Thumbnails crop to the scene's focus and drop arrows and captions; pins and steps live in the explorer.
 */
export function PlatePrint({ definition, subject, lang, variant = 'detail' }: PrintProps) {
  const { Art } = definition
  const thumbnail = variant === 'thumbnail'

  return (
    <PlateFrame
      title={definition.title[lang]}
      setting={definition.setting}
      variant={variant}
      view={thumbnail ? definition.focus : undefined}
      art={<Art lang={lang} />}
      calls={thumbnail ? undefined : definition.calls.map(call => (
        <CallPath key={call.id} id={call.id} d={call.d} tone={subject.nodes.get(callOwner(call))?.tone ?? 'class'} kind={call.kind} />
      ))}
    />
  )
}

interface Props {
  definition: SceneDefinition
  diagram: Diagram
  lang: Lang
  variant?: SceneVariant
}

/** A pattern's plate, annotated against its UML diagram. */
export default function ScenePlate({ definition, diagram, lang, variant = 'detail' }: Props) {
  const subject = useMemo(() => patternSubject(diagram), [diagram])
  return <PlatePrint definition={definition} subject={subject} lang={lang} variant={variant} />
}
