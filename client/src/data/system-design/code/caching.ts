// The slow source of truth (the market). Every read is counted.
class Database {
  readonly rows: Map<string, string>
  reads = 0

  constructor(rows: Record<string, string>) {
    this.rows = new Map(Object.entries(rows))
  }

  get(key: string): string | undefined {
    this.reads++
    return this.rows.get(key)
  }
}

// Holds at most `capacity` entries and drops the least recently used one (the cupboard).
// A Map remembers insertion order, so re-inserting a key marks it as the most recent.
class LRUCache {
  private readonly entries = new Map<string, string>()
  private readonly capacity: number

  constructor(capacity: number) {
    this.capacity = capacity
  }

  get(key: string): string | undefined {
    const value = this.entries.get(key)
    if (value === undefined) return undefined
    this.entries.delete(key)
    this.entries.set(key, value)
    return value
  }

  put(key: string, value: string): void {
    this.entries.delete(key)
    this.entries.set(key, value)
    if (this.entries.size > this.capacity) {
      const oldest = this.entries.keys().next().value as string
      this.entries.delete(oldest)
      console.log(`→ bỏ khỏi chạn: ${oldest}`)
    }
  }

  delete(key: string): void {
    this.entries.delete(key)
  }
}

// Cache-aside: look in the cupboard first, go to the market only on a miss.
class Kitchen {
  hits = 0
  misses = 0
  private readonly cache: LRUCache
  private readonly market: Database

  constructor(cache: LRUCache, market: Database) {
    this.cache = cache
    this.market = market
  }

  fetch(item: string): string | undefined {
    const cached = this.cache.get(item)
    if (cached !== undefined) {
      this.hits++
      console.log(`${item}: có sẵn trong chạn (${cached})`)
      return cached
    }
    this.misses++
    const value = this.market.get(item)
    console.log(`${item}: phải đi chợ (${value})`)
    if (value !== undefined) this.cache.put(item, value)
    return value
  }

  updatePrice(item: string, value: string): void {
    this.market.rows.set(item, value) // write the source of truth first
    this.cache.delete(item) // then drop the stale copy
    console.log(`Giá ${item} đổi: bỏ bản cũ trong chạn`)
  }
}

const market = new Database({ 'nước mắm': '45.000đ', 'gạo': '18.000đ', 'trứng': '3.500đ' })
const kitchen = new Kitchen(new LRUCache(2), market)

for (const item of ['nước mắm', 'gạo', 'nước mắm', 'trứng', 'nước mắm']) {
  kitchen.fetch(item)
}

kitchen.updatePrice('nước mắm', '48.000đ')
kitchen.fetch('nước mắm')

console.log(`Trúng: ${kitchen.hits}, trượt: ${kitchen.misses}, lượt đi chợ: ${market.reads}`)
