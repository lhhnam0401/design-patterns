import { overlaps, type PxBox } from '../scenes/explorer/pinMetrics'
import { H, NAME_BREAKPOINT, W } from '../scenes/print/layout'

/** Checks shared by the pattern plates and the system design plates. */

const decode = (s: string) =>
  s.replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

/** True when `word` appears in `text` on its own, not inside a longer word. */
export const hasWord = (text: string, word: string) => new RegExp(`(^|[^\\w])${escape(word)}($|[^\\w])`).test(text)

/** Visible text of a rendered plate, without the accessible <title>. */
export function visibleText(html: string): string {
  const body = html.replace(/<title>[\s\S]*?<\/title>/g, '')
  return (body.match(/>([^<]+)</g) ?? []).map(s => decode(s.slice(1, -1))).join('\n')
}

/** Whether a pixel box stays inside a plate `width` px wide. */
export const inside = (box: PxBox, width: number) =>
  box.left >= 0 && box.top >= 0 && box.left + box.width <= width && box.top + box.height <= width * (H / W)

export function collisions(boxes: PxBox[]): string[] {
  const problems: string[] = []
  boxes.forEach((a, i) => boxes.slice(i + 1).forEach(b => {
    if (overlaps(a, b)) problems.push(`${a.id} overlaps ${b.id}`)
  }))
  return problems
}

/** Narrowest plate (320px page minus padding) and the width where name chips first appear. */
export const SMALL = 280
export const NAMED = NAME_BREAKPOINT
