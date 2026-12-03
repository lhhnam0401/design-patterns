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

// m bits and k hash positions per item. A 0 at any position means "never added".
class BloomFilter {
  readonly bits: number
  readonly hashes: number
  readonly array: Uint8Array

  constructor(bits: number, hashes: number) {
    this.bits = bits
    this.hashes = hashes
    this.array = new Uint8Array(Math.ceil(bits / 8))
  }

  private positions(item: string): number[] {
    // Double hashing: two base hashes give all k positions.
    const h1 = stableHash(item)
    const h2 = (stableHash(item + '!') | 1) >>> 0
    return Array.from({ length: this.hashes }, (_, i) => (h1 + i * h2) % this.bits)
  }

  add(item: string): void {
    for (const p of this.positions(item)) this.array[p >> 3] |= 1 << (p % 8)
  }

  mightContain(item: string): boolean {
    return this.positions(item).every(p => (this.array[p >> 3] & (1 << (p % 8))) !== 0)
  }
}

function optimal(n: number, falsePositiveRate: number): [bits: number, hashes: number] {
  const bits = Math.ceil((-n * Math.log(falsePositiveRate)) / Math.log(2) ** 2)
  return [bits, Math.round((bits / n) * Math.log(2))]
}

const [bits, hashes] = optimal(1000, 0.01)
const gate = new BloomFilter(bits, hashes)
for (let n = 0; n < 1000; n++) gate.add(`villager-${n}`)

console.log(`Bảng ${bits} vạch (${gate.array.length} byte), ${hashes} nhát khắc cho mỗi người, đã ghi 1000 dân làng`)
for (const name of ['villager-42', 'villager-999', 'stranger-7']) {
  const answer = gate.mightContain(name) ? 'có lẽ đã qua cổng' : 'chắc chắn chưa qua cổng'
  console.log(`  ${name}: ${answer}`)
}

let missed = 0
for (let n = 0; n < 1000; n++) if (!gate.mightContain(`villager-${n}`)) missed++
let wrong = 0
for (let n = 0; n < 10000; n++) if (gate.mightContain(`stranger-${n}`)) wrong++
console.log(`Dân làng bị bỏ sót: ${missed}/1000`)
console.log(`Người lạ bị nhận nhầm: ${wrong}/10000 (${(wrong / 100).toFixed(2)}%, lý thuyết 1.00%)`)
