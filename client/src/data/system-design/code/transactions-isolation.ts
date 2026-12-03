class Aborted extends Error {}

type Level = 'read committed' | 'snapshot' | 'serializable'

// Multi-version store: every committed write adds a version stamped with the commit time.
class Store {
  clock = 0
  readonly versions: Map<string, [ts: number, value: number][]>

  constructor(data: Record<string, number>) {
    this.versions = new Map(Object.entries(data).map(([key, value]) => [key, [[0, value]]]))
  }

  latest(key: string): [ts: number, value: number] {
    const list = this.versions.get(key)!
    return list[list.length - 1]
  }
}

// Reads a snapshot taken at begin; checks for conflicts only when it commits.
class Transaction {
  readonly store: Store
  readonly level: Level
  readonly snapshot: number
  readonly writes = new Map<string, number>()
  readonly reads = new Set<string>()

  constructor(store: Store, level: Level) {
    this.store = store
    this.level = level
    this.snapshot = store.clock
  }

  read(key: string): number {
    if (this.writes.has(key)) return this.writes.get(key)!
    this.reads.add(key)
    if (this.level === 'read committed') return this.store.latest(key)[1] // no snapshot: whatever is committed now
    return [...this.store.versions.get(key)!].reverse().find(([ts]) => ts <= this.snapshot)![1]
  }

  write(key: string, value: number): void {
    this.writes.set(key, value)
  }

  commit(): void {
    const changed = [...this.store.versions.keys()].filter(k => this.store.latest(k)[0] > this.snapshot)
    if (this.level !== 'read committed' && changed.some(k => this.writes.has(k))) {
      throw new Aborted('someone else wrote the same row first')
    }
    if (this.level === 'serializable' && changed.some(k => this.reads.has(k))) {
      throw new Aborted('a row I read has changed since')
    }
    this.store.clock += 1
    for (const [key, value] of this.writes) this.store.versions.get(key)!.push([this.store.clock, value])
  }
}

type Body = (t: Transaction) => void

// Both transactions read before either commits, as two examiners working at the same moment.
function interleave(store: Store, level: Level, first: Body, second: Body): string {
  const t1 = new Transaction(store, level)
  const t2 = new Transaction(store, level)
  first(t1)
  second(t2)
  const outcomes: string[] = []
  for (const [name, t, body] of [['T1', t1, first], ['T2', t2, second]] as const) {
    try {
      t.commit()
      outcomes.push(`${name} ghi xong`)
    } catch (error) {
      if (!(error instanceof Aborted)) throw error
      const retry = new Transaction(store, level) // start again from a fresh snapshot
      body(retry)
      retry.commit()
      outcomes.push(`${name} bị hủy, chạy lại`)
    }
  }
  return outcomes.join(', ')
}

const addPoint: Body = t => t.write('score', t.read('score') + 1)

for (const level of ['read committed', 'snapshot'] as const) {
  const store = new Store({ score: 7 })
  const outcome = interleave(store, level, addPoint, addPoint)
  console.log(`Hai giám khảo cùng cộng 1 điểm, mức ${level}: ${outcome}; điểm cuối = ${store.latest('score')[1]}`)
}

const leave = (me: string): Body => t => {
  const onDuty = t.read('giam-thi-A') + t.read('giam-thi-B')
  if (onDuty >= 2) t.write(me, 0) // at least one invigilator must stay in the row
}

for (const level of ['snapshot', 'serializable'] as const) {
  const store = new Store({ 'giam-thi-A': 1, 'giam-thi-B': 1 })
  const outcome = interleave(store, level, leave('giam-thi-A'), leave('giam-thi-B'))
  const left = store.latest('giam-thi-A')[1] + store.latest('giam-thi-B')[1]
  console.log(`Hai giám thị cùng xin ra ngoài, mức ${level}: ${outcome}; còn ${left} người trông thi`)
}
