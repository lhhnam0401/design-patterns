import type { LocalizedProse, LocalizedText, ProseBlock } from '../types/pattern'
import type { ComparisonTable, Figure } from '../types/systemDesign'

/** Shorthand used by the system design articles to keep English and Vietnamese side by side. */
export type Pair = readonly [en: string, vi: string]

/** A paragraph, or a bulleted list when given an array. */
type Block = string | readonly string[]

export const text = ([en, vi]: Pair): LocalizedText => ({ en, vi })

const blocks = (items: readonly Block[]): ProseBlock[] =>
  items.map(item => (typeof item === 'string' ? { type: 'paragraph', text: item } : { type: 'list', items: [...item] }))

export const prose = (en: readonly Block[], vi: readonly Block[]): LocalizedProse => ({ en: blocks(en), vi: blocks(vi) })

export const table = (caption: Pair, columns: readonly Pair[], rows: readonly (readonly Pair[])[]): ComparisonTable => ({
  caption: text(caption),
  columns: columns.map(text),
  rows: rows.map(row => row.map(text)),
})

export const figure = (label: Pair, value: Pair, derivation?: Pair): Figure => ({
  label: text(label),
  value: text(value),
  ...(derivation ? { derivation: text(derivation) } : {}),
})
