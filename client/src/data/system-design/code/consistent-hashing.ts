// 32-bit FNV-1a, then MurmurHash3's final mix so similar strings land far apart.
// Math.imul multiplies as 32-bit integers; `>>> 0` keeps the result unsigned.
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

// Each server owns many points on the ring; a key belongs to the next point clockwise.
class HashRing {
  private points: { position: number; server: string }[] = []
  private readonly virtualNodes: number

  constructor(servers: string[], virtualNodes: number) {
    this.virtualNodes = virtualNodes
    servers.forEach(server => this.add(server))
  }

  add(server: string): void {
    for (let i = 0; i < this.virtualNodes; i++) {
      this.points.push({ position: stableHash(`${server}#${i}`), server })
    }
    this.points.sort((a, b) => a.position - b.position || (a.server < b.server ? -1 : 1))
  }

  owner(key: string): string {
    const target = stableHash(key)
    let low = 0
    let high = this.points.length
    while (low < high) {
      // binary search for the first point at or after the key
      const mid = (low + high) >> 1
      if (this.points[mid].position < target) low = mid + 1
      else high = mid
    }
    return this.points[low % this.points.length].server // past the end: wrap around
  }
}

const modNOwner = (key: string, servers: string[]) => servers[stableHash(key) % servers.length]
const percent = (part: number, whole: number) => Math.round((part * 100) / whole)

const keys = Array.from({ length: 1000 }, (_, n) => `user-${n}`)
const servers = ['A', 'B', 'C']

const ring = new HashRing(servers, 100)
const before = new Map(keys.map(key => [key, ring.owner(key)]))
const spread = servers.map(s => `${s}=${keys.filter(k => before.get(k) === s).length}`).join(' ')
console.log(`Vòng băm, 3 máy: ${spread}`)

ring.add('D')
const moved = keys.filter(key => ring.owner(key) !== before.get(key)).length
console.log(`Thêm máy D vào vòng: ${moved}/1000 khóa đổi chỗ (${percent(moved, 1000)}%)`)

const grown = [...servers, 'D']
const movedMod = keys.filter(key => modNOwner(key, servers) !== modNOwner(key, grown)).length
console.log(`Chia lấy dư, 3 → 4 máy: ${movedMod}/1000 khóa đổi chỗ (${percent(movedMod, 1000)}%)`)
