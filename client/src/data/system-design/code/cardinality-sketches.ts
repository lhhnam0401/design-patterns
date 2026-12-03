// 32-bit FNV-1a, then MurmurHash3's final mix. Math.imul multiplies as 32-bit integers.
function stableHash(text: string): number {
  let h = 2166136261
  for (const char of text) {
    h ^= char.codePointAt(0)!
    h = Math.imul(h, 16777619) >>> 0
  }
  h ^= h >>> 16
  h = Math.imul(h, 0x85ebca6b) >>> 0
  h ^= h >>> 13
  h = Math.imul(h, 0xc2b2ae35) >>> 0
  h ^= h >>> 16
  return h >>> 0
}

// 2^p registers; each keeps the longest run of leading zeros seen among the hashes routed to it.
class HyperLogLog {
  readonly p: number
  readonly m: number
  readonly registers: number[]

  constructor(p: number) {
    this.p = p
    this.m = 1 << p
    this.registers = new Array<number>(this.m).fill(0)
  }

  add(item: string): void {
    const h = stableHash(item)
    const index = h >>> (32 - this.p) // first p bits choose the register
    const rest = h & ((1 << (32 - this.p)) - 1) // the other bits give the run of zeros
    const bitLength = rest === 0 ? 0 : 32 - Math.clz32(rest)
    const rank = 32 - this.p - bitLength + 1
    this.registers[index] = Math.max(this.registers[index], rank)
  }

  estimate(): number {
    const alpha = 0.7213 / (1 + 1.079 / this.m)
    const raw = (alpha * this.m * this.m) / this.registers.reduce((sum, r) => sum + 2 ** -r, 0)
    const empty = this.registers.filter(r => r === 0).length
    if (raw <= 2.5 * this.m && empty > 0) return this.m * Math.log(this.m / empty) // few items: count empty registers
    return raw
  }
}

// depth rows of width counters; an item adds 1 in one cell per row, and its count is the smallest.
class CountMinSketch {
  readonly width: number
  readonly rows: number[][]

  constructor(width: number, depth: number) {
    this.width = width
    this.rows = Array.from({ length: depth }, () => new Array<number>(width).fill(0))
  }

  private cell(row: number, item: string): number {
    return stableHash(`${row}:${item}`) % this.width
  }

  add(item: string): void {
    this.rows.forEach((counters, row) => { counters[this.cell(row, item)] += 1 })
  }

  count(item: string): number {
    return Math.min(...this.rows.map((counters, row) => counters[this.cell(row, item)]))
  }
}

// 60,000 entries at the pagoda gate from 20,000 different pilgrims; 7919 shares no factor with 20,000.
const visits = Array.from({ length: 60000 }, (_, i) => `pilgrim-${(i * 7919) % 20000}`)
const hll = new HyperLogLog(10)
for (const pilgrim of visits) hll.add(pilgrim)
const estimate = Math.floor(hll.estimate() + 0.5)
const error = Math.floor((Math.abs(estimate - 20000) * 1000) / 20000)
console.log(`HyperLogLog, 1024 ô (1 KB): ước ${estimate} khách, thật 20000, lệch ${Math.floor(error / 10)}.${error % 10}%`)

// Offerings bought at 300 stalls; a cube makes low-numbered stalls sell far more.
const sales = Array.from({ length: 40000 }, (_, i) => {
  const r = (i * i) % 997
  return `stall-${Math.floor((r ** 3 * 300) / 997 ** 3)}`
})
const exact = new Map<string, number>()
for (const stall of sales) exact.set(stall, (exact.get(stall) ?? 0) + 1)
const cms = new CountMinSketch(256, 4)
for (const stall of sales) cms.add(stall)
console.log('Count-Min, 4 × 256 ô đếm:')
for (const stall of ['stall-0', 'stall-2', 'stall-94', 'stall-150']) {
  console.log(`  ${stall}: ước ${cms.count(stall)}, thật ${exact.get(stall) ?? 0}`)
}
const over = [...exact].filter(([stall, n]) => cms.count(stall) < n).length
console.log(`Số quầy bị ước thấp hơn thật: ${over}`)
