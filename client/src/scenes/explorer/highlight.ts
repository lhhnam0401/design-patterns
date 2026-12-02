import type { PlateDefinition } from '../types'
import { callTouches } from './nodes'

export interface HighlightState {
  /** Node under the pointer or keyboard focus, on a pin or a legend row. */
  hovered: string | null
  /** Node whose legend row is pressed. */
  pressed: string | null
  /** Index into `definition.steps`, or null for the overview. */
  step: number | null
}

export interface Highlight {
  nodes: ReadonlySet<string>
  calls: ReadonlySet<string>
}

export const OVERVIEW: HighlightState = { hovered: null, pressed: null, step: null }

/**
 * What the plate lights, in priority order: the hovered object, then the pressed
 * legend row, then the selected step. Null means the overview: nothing is dimmed.
 * An object's arrows are the calls to its own methods; a box's arrows are the edges it is on.
 */
export function highlightFor(definition: PlateDefinition, state: HighlightState): Highlight | null {
  const node = state.hovered ?? state.pressed
  if (node) {
    return {
      nodes: new Set([node]),
      calls: new Set(definition.calls.filter(call => callTouches(call, node)).map(call => call.id)),
    }
  }
  if (state.step !== null) {
    const step = definition.steps[state.step]
    if (step) return { nodes: new Set(step.nodes), calls: new Set(step.calls) }
  }
  return null
}
