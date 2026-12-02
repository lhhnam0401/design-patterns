import type { ComponentType } from 'react'
import type { LocalizedText } from '../types/pattern'

export type Lang = 'en' | 'vi'
export type SceneVariant = 'thumbnail' | 'feature' | 'detail'
export type Point = readonly [number, number]

export interface SceneArtProps {
  lang: Lang
}

/**
 * A lettered pin on one diagram node. The visible name is never written by hand:
 * it is the diagram node's label, and each entry in `methods` is shown as `.method()`.
 */
export interface ScenePin {
  nodeId: string
  methods?: string[]
  caption: LocalizedText
  /** Centre of the pin, on the object it names, in scene coordinates. */
  at: Point
  /** Which way the name chip extends from the pin. Defaults to 'right'. */
  side?: 'left' | 'right'
  /** Set to false to keep a pin letter-only in dense groups. */
  showName?: boolean
}

/** An arrow for one method call (or its return). The plate draws it; the art never does. */
export interface SceneCall {
  /** Unique within the scene; steps refer to it. */
  id: string
  /** The diagram node that owns `method`. */
  nodeId: string
  method: string
  /** SVG path in scene coordinates; the arrowhead sits at its end. */
  d: string
  /** Calls are solid, returns are dashed. Defaults to 'call'. */
  kind?: 'call' | 'return'
}

/**
 * An arrow along one edge of an architecture diagram: a request, or (dashed) its response.
 * A request belongs to the node that receives it, a response to the node that sends it back,
 * so both take that node's tone.
 */
export interface FlowCall {
  /** Unique within the scene; steps refer to it. */
  id: string
  /** Architecture node the arrow leaves. */
  from: string
  /** Architecture node the arrow reaches. */
  to: string
  /** What travels along it, in technical words shared by both languages, e.g. "GET menu:42". */
  label?: string
  /** SVG path in scene coordinates; the arrowhead sits at its end. */
  d: string
  /** Requests are solid, responses are dashed. Defaults to 'call'. */
  kind?: 'call' | 'return'
}

export type PlateCall = SceneCall | FlowCall

export const isFlowCall = (call: PlateCall): call is FlowCall => 'from' in call

/** One step of the walkthrough, in the order the TypeScript sample runs. */
export interface SceneStep {
  /** Ids of the arrows this step draws. */
  calls: string[]
  /** Diagram node ids this step lights. */
  nodes: string[]
  /** Centre of the numbered badge, in scene coordinates. */
  at: Point
  caption: LocalizedText
}

export type SceneSetting = 'night' | 'dusk' | 'dawn' | 'interior'

/** A plate: the drawing, its pins, its arrows and the walkthrough over them. */
export interface PlateDefinition<C extends PlateCall = PlateCall> {
  slug: string
  title: LocalizedText
  setting: SceneSetting
  pins: ScenePin[]
  calls: C[]
  steps: SceneStep[]
  /** Thumbnail crop as x, y, width, height in scene coordinates. */
  focus?: readonly [number, number, number, number]
  /** Diagram nodes deliberately not drawn, with the reason. */
  untagged: { nodeId: string; reason: string }[]
  /** The illustration only: top-level children must be Parts or Backdrops, with no code names. */
  Art: ComponentType<SceneArtProps>
}

/** A pattern plate: pins and arrows name classes and methods of the pattern's UML diagram. */
export interface SceneDefinition extends PlateDefinition<SceneCall> {
  /** Thumbnail crop as x, y, width, height in scene coordinates. */
  focus: readonly [number, number, number, number]
}

/** A system design plate: pins name boxes of the article's architecture diagram, arrows follow its edges. */
export type TopicPlateDefinition = PlateDefinition<FlowCall>
