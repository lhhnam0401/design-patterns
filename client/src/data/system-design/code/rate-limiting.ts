// Holds up to `capacity` passes; `refillPerSecond` passes come back every second.
class TokenBucket {
  tokens: number
  private updated = 0
  private readonly capacity: number
  private readonly rate: number

  constructor(capacity: number, refillPerSecond: number) {
    this.capacity = capacity
    this.rate = refillPerSecond
    this.tokens = capacity
  }

  allow(now: number): boolean {
    // Top the bucket up for the time since the last request, never above capacity.
    const elapsed = now - this.updated
    this.tokens = Math.min(this.capacity, this.tokens + elapsed * this.rate)
    this.updated = now
    if (this.tokens >= 1) {
      this.tokens -= 1
      return true
    }
    return false
  }
}

// Decimal comma, as Vietnamese writes it.
const fmt = (value: number, digits: number) => value.toFixed(digits).replace('.', ',')

const gate = new TokenBucket(3, 2)
const arrivals = [0, 0, 0, 0, 0.25, 0.5, 0.75, 1.0, 2.5, 2.5, 2.5, 2.5]

arrivals.forEach((now, index) => {
  const verdict = gate.allow(now) ? 'qua cửa ô' : 'phải chờ (429)'
  const cart = String(index + 1).padStart(2)
  console.log(`${fmt(now, 2)} s, xe ${cart}: ${verdict}, còn ${fmt(gate.tokens, 1)} thẻ`)
})
