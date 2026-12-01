type Versioned = { value: string | null; version: number }

class Replica {
  up = true
  private readonly data = new Map<string, Versioned>()
  readonly name: string

  constructor(name: string) {
    this.name = name
  }

  put(key: string, value: string | null, version: number): boolean {
    if (!this.up) return false
    const stored = this.data.get(key)
    // never let an older write overwrite a newer one
    if (stored === undefined || stored.version < version) this.data.set(key, { value, version })
    return true
  }

  get(key: string): Versioned | null {
    if (!this.up) return null
    return this.data.get(key) ?? { value: null, version: 0 }
  }
}

// N replicas; a write needs W acknowledgements and a read waits for R answers.
class QuorumStore {
  private version = 0
  private readonly replicas: Map<string, Replica>
  private readonly w: number

  constructor(replicas: Replica[], w: number) {
    this.replicas = new Map(replicas.map(replica => [replica.name, replica]))
    this.w = w
  }

  put(key: string, value: string): void {
    this.version++
    const acks = [...this.replicas.values()].filter(r => r.put(key, value, this.version))
    const verdict = acks.length >= this.w ? 'thành công' : 'thất bại'
    console.log(`GHI ${key} = ${value} (v${this.version}): ${acks.length}/${this.replicas.size} xác nhận → ${verdict}`)
  }

  get(key: string, ask: string[], r: number): void {
    const answers: { replica: Replica; answer: Versioned }[] = [] // from the first r replicas that answer
    for (const name of ask) {
      const replica = this.replicas.get(name)!
      const answer = replica.get(key)
      if (answer !== null) answers.push({ replica, answer })
      if (answers.length === r) break
    }
    const newest = answers.reduce((best, a) => (a.answer.version > best.version ? a.answer : best), answers[0].answer)
    const stale = answers.filter(a => a.answer.version < newest.version).map(a => a.replica)
    for (const replica of stale) replica.put(key, newest.value, newest.version) // read repair
    const repaired = stale.length > 0 ? `, sửa bản cũ ở ${stale.map(r => r.name).join(', ')}` : ''
    const asked = answers.map(a => a.replica.name).join('+')
    console.log(`ĐỌC ${key} với R=${r} từ ${asked}: ${newest.value} (v${newest.version})${repaired}`)
  }
}

const a = new Replica('A')
const b = new Replica('B')
const c = new Replica('C')
const store = new QuorumStore([a, b, c], 2)

store.put('giỏ:an', '1 bánh chưng')
c.up = false // replica C is down during the next write
store.put('giỏ:an', '2 bánh chưng')
c.up = true // C is back, still holding version 1

store.get('giỏ:an', ['C'], 1) // R + W = 3 = N: no overlap guaranteed, so this can be stale
store.get('giỏ:an', ['C', 'A'], 2) // R + W = 4 > N: always overlaps the latest write
store.get('giỏ:an', ['C'], 1) // read repair has already fixed C
