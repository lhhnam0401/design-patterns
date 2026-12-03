// One counter: tick on every event, and jump past any timestamp that arrives in a letter.
class LamportClock {
  time = 0

  tick(): number {
    this.time += 1
    return this.time
  }

  receive(stamp: number): number {
    this.time = Math.max(this.time, stamp) + 1
    return this.time
  }
}

type Stamp = Record<string, number>

// One counter per writer. Comparing two vectors tells "before", "after" or "concurrent".
class VectorClock {
  readonly me: string
  readonly counts: Stamp

  constructor(me: string, everyone: string[]) {
    this.me = me
    this.counts = Object.fromEntries(everyone.map(name => [name, 0]))
  }

  tick(): Stamp {
    this.counts[this.me] += 1
    return { ...this.counts }
  }

  receive(stamp: Stamp): Stamp {
    for (const [name, count] of Object.entries(stamp)) this.counts[name] = Math.max(this.counts[name], count)
    return this.tick()
  }
}

function compare(a: Stamp, b: Stamp): string {
  const keys = Object.keys(a)
  if (keys.every(k => a[k] === b[k])) return 'giống nhau'
  if (keys.every(k => a[k] <= b[k])) return 'xảy ra trước'
  if (keys.every(k => a[k] >= b[k])) return 'xảy ra sau'
  return 'đồng thời: phải hỏi lại người viết'
}

const show = (stamp: Stamp) => `[${Object.entries(stamp).map(([name, count]) => `${name}=${count}`).join(' ')}]`

// Lamport: mother in Hà Nội writes twice, the son in Sài Gòn replies after reading the second letter.
const mother = new LamportClock()
const son = new LamportClock()
const first = mother.tick()
const second = mother.tick()
const diary = son.tick() // the son writes in his diary meanwhile
const reply = son.receive(second)
console.log(`Lamport: thư 1 = ${first}, thư 2 = ${second}, thư trả lời = ${reply}`)
console.log(`Nhật ký của con = ${diary} < thư 2 = ${second}, dù hai việc chẳng liên quan: Lamport không thấy được`)

// Vector clocks: who decides the date of the family's death anniversary?
const people = ['me', 'anh', 'chi']
const [me, anh, chi] = people.map(p => new VectorClock(p, people))
const proposal = me.tick() // mother proposes the 12th
const seenByAnh = anh.receive(proposal) // the brother reads it and agrees: the 12th
chi.receive(proposal)
const fromChi = chi.tick() // the sister, not having seen his letter, asks for the 14th
console.log(`Thư của mẹ ${show(proposal)}, của anh ${show(seenByAnh)}, của chị ${show(fromChi)}`)
console.log(`Mẹ so với anh: ${compare(proposal, seenByAnh)}`)
console.log(`Anh so với chị: ${compare(seenByAnh, fromChi)}`)

me.receive(seenByAnh)
const merged = me.receive(fromChi)
console.log(`Mẹ đọc cả hai rồi chốt ngày: ${show(merged)}; thư của chị so với lời chốt: ${compare(fromChi, merged)}`)
