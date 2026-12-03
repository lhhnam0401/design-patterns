// Grow-only counter: each replica bumps only its own slot; merging takes the larger of each slot.
class GCounter {
  readonly replica: string
  readonly slots = new Map<string, number>()

  constructor(replica: string) {
    this.replica = replica
  }

  increment(by = 1): void {
    this.slots.set(this.replica, (this.slots.get(this.replica) ?? 0) + by)
  }

  merge(other: GCounter): void {
    for (const [name, count] of other.slots) this.slots.set(name, Math.max(this.slots.get(name) ?? 0, count))
  }

  value(): number {
    return [...this.slots.values()].reduce((sum, n) => sum + n, 0)
  }
}

// Observed-remove set: every add carries a unique tag; a remove deletes only the tags it has seen.
class ORSet {
  readonly replica: string
  private counter = 0
  readonly added = new Map<string, Set<string>>() // element -> tags
  readonly removed = new Set<string>() // tags

  constructor(replica: string) {
    this.replica = replica
  }

  private tagsOf(element: string): Set<string> {
    if (!this.added.has(element)) this.added.set(element, new Set())
    return this.added.get(element)!
  }

  add(element: string): void {
    this.counter += 1
    this.tagsOf(element).add(`${this.replica}${this.counter}`)
  }

  remove(element: string): void {
    for (const tag of this.added.get(element) ?? []) this.removed.add(tag)
  }

  merge(other: ORSet): void {
    for (const [element, tags] of other.added) for (const tag of tags) this.tagsOf(element).add(tag)
    for (const tag of other.removed) this.removed.add(tag)
  }

  elements(): string[] {
    return [...this.added]
      .filter(([, tags]) => [...tags].some(tag => !this.removed.has(tag)))
      .map(([element]) => element)
      .sort()
  }
}

function copyOf(source: ORSet, replica: string): ORSet {
  const clone = new ORSet(replica)
  clone.merge(source)
  return clone
}

// Both villages start from the same three verses.
const start = new ORSet('start')
for (const verse of ['Bầu ơi thương lấy bí cùng', 'Công cha như núi Thái Sơn', 'Uống nước nhớ nguồn']) start.add(verse)

const dong = copyOf(start, 'dong')
const doai = copyOf(start, 'doai')
dong.add('Nhiễu điều phủ lấy giá gương') // làng Đông adds a verse
dong.remove('Uống nước nhớ nguồn') // and drops one it thinks is a proverb, not a poem
doai.add('Uống nước nhớ nguồn') // làng Đoài, unaware, copies that verse again
doai.add('Ai ơi bưng bát cơm đầy')

const ab = copyOf(dong, 'x')
ab.merge(doai)
const ba = copyOf(doai, 'y')
ba.merge(dong)
const same = ab.elements().join('|') === ba.elements().join('|') ? 'có' : 'không'
console.log(`Đông gộp Đoài và Đoài gộp Đông cho cùng kết quả: ${same}`)
for (const verse of ab.elements()) console.log(`  ${verse}`)
console.log('Câu “Uống nước nhớ nguồn” còn lại: lần chép của Đoài mang nhãn mới, Đông chưa từng thấy để xóa')

const sungDong = new GCounter('dong')
const sungDoai = new GCounter('doai')
sungDong.increment(3)
sungDoai.increment(5)
sungDong.merge(sungDoai)
sungDong.merge(sungDoai) // a repeated merge changes nothing
console.log(`Số buổi hát ví, gộp hai lần vẫn đúng: ${sungDong.value()}`)
