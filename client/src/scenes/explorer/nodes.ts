import type { Diagram, DiagramNode } from '../../types/pattern'
import type { Tone } from '../print/pigments'
import { isFlowCall, type PlateCall, type PlateDefinition } from '../types'

/** Diagram labels starting with "Client" stand for client code, not a class. */
export function isClientLabel(label: string): boolean {
  return /^Client\b/.test(label)
}

/** The role a node plays, which picks its tone and shape mark. A node with role Client counts as the client. */
export function toneOf(node: DiagramNode | undefined): Tone {
  if (!node) return 'class'
  if (isClientLabel(node.label) || node.role === 'Client') return 'client'
  return node.kind
}

/** Pins are lettered A, B, C… in the order the scene lists them. */
export const pinLetter = (index: number) => String.fromCharCode(65 + index)

export function nodeMap(diagram: Diagram): Map<string, DiagramNode> {
  return new Map(diagram.nodes.map(node => [node.id, node]))
}

/** All a plate needs to know about one node it pins: the visible name and the tone that marks its kind. */
export interface SubjectNode {
  label: string
  tone: Tone
}

/**
 * The node an arrow belongs to, whose tone it takes: the owner of the method for a
 * method call; for a flow, the node that receives a request or sends back a response.
 */
export function callOwner(call: PlateCall): string {
  if (!isFlowCall(call)) return call.nodeId
  return call.kind === 'return' ? call.from : call.to
}

/**
 * Whether pointing at `node` lights this arrow. For a pattern, an object's arrows are the
 * calls to its own methods; for an architecture, a box's arrows are every edge it is on.
 */
export function callTouches(call: PlateCall, node: string): boolean {
  if (!isFlowCall(call)) return call.nodeId === node
  return call.from === node || call.to === node
}

const labelOf = (nodes: ReadonlyMap<string, { label: string }>, id: string) => nodes.get(id)?.label ?? id

/** `Label.method()` for a method call, `From → To · label` for a flow, as the step player and legend print them. */
export function callLabel(call: PlateCall, nodes: ReadonlyMap<string, { label: string }>): string {
  if (!isFlowCall(call)) return `${labelOf(nodes, call.nodeId)}.${call.method}()`
  const route = `${labelOf(nodes, call.from)} → ${labelOf(nodes, call.to)}`
  return call.label ? `${route} · ${call.label}` : route
}

/**
 * The code chips for one step, deduplicated. Method returns are left out (the call already
 * names the method); flow responses stay, since what comes back is part of the flow.
 */
export function stepChips(definition: PlateDefinition, stepIndex: number, nodes: ReadonlyMap<string, { label: string }>): string[] {
  const step = definition.steps[stepIndex]
  if (!step) return []
  const byId = new Map<string, PlateCall>(definition.calls.map(call => [call.id, call]))
  const chips = step.calls
    .map(id => byId.get(id))
    .filter((call): call is PlateCall => !!call && (isFlowCall(call) || (call.kind ?? 'call') === 'call'))
    .map(call => callLabel(call, nodes))
  return [...new Set(chips)]
}
