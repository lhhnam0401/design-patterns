const CLOSED = 'CLOSED (cho qua)'
const OPEN = 'OPEN (chặn lại)'
const HALF_OPEN = 'HALF-OPEN (thử một lần)'

// Stops calling a failing dependency for a while, then lets one trial call through.
class CircuitBreaker {
  state = CLOSED
  private failures = 0
  private openedAt = 0
  private readonly threshold: number
  private readonly cooldown: number

  constructor(failureThreshold: number, cooldownMs: number) {
    this.threshold = failureThreshold
    this.cooldown = cooldownMs
  }

  call(now: number, operation: (now: number) => boolean): string {
    if (this.state === OPEN) {
      if (now - this.openedAt < this.cooldown) return 'từ chối ngay, dùng kết quả dự phòng'
      this.state = HALF_OPEN // cool-down over: allow one trial call
    }
    const trial = this.state === HALF_OPEN ? 'lần thử: ' : ''
    if (operation(now)) {
      this.state = CLOSED
      this.failures = 0
      return `${trial}thành công`
    }
    this.failures++
    if (this.state === HALF_OPEN || this.failures >= this.threshold) {
      this.state = OPEN
      this.openedAt = now
    }
    return `${trial}lỗi`
  }
}

// Exponential backoff: 100, 200, 400 ... ms, never more than the cap. Add random jitter in real code.
const backoffMs = (attempt: number, base = 100, cap = 1000) => Math.min(cap, base * 2 ** attempt)

const group = (value: number) => String(value).replace(/\B(?=(\d{3})+(?!\d))/g, '.')

// The dependency is down until 3,000 ms, then recovers.
const recommendations = (now: number) => now >= 3000

const breaker = new CircuitBreaker(3, 1000)
for (const now of [0, 100, 200, 300, 400, 1500, 2500, 3500, 3600]) {
  const result = breaker.call(now, recommendations)
  console.log(`${group(now).padStart(5)} ms: ${result.padEnd(35)} → ${breaker.state}`)
}

const schedule = [0, 1, 2, 3, 4].map(attempt => `${group(backoffMs(attempt))} ms`).join(', ')
console.log(`Chờ trước mỗi lần thử lại: ${schedule}`)
