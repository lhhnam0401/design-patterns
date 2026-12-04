type Entry = [negScore: number, reachedAt: number, team: string]

// Entries sort by score (high first), then by who reached that score first.
const before = (a: Entry, b: Entry) => a[0] - b[0] || a[1] - b[1]

// First index whose item is not before `target`, like Python's bisect_left.
function bisectLeft<T>(items: T[], target: T, less: (a: T, b: T) => boolean): number {
  let low = 0
  let high = items.length
  while (low < high) {
    const mid = (low + high) >> 1
    if (less(items[mid], target)) low = mid + 1
    else high = mid
  }
  return low
}

// A sorted set: entries ordered by score (high first), then by who reached it first.
class Leaderboard {
  readonly entries: Entry[] = []
  readonly current = new Map<string, Entry>()
  private clock = 0

  add(team: string, points: number): number {
    this.clock += 1
    const old = this.current.get(team)
    let score = points
    if (old) {
      this.entries.splice(this.indexOf(old), 1)
      score += -old[0]
    }
    const entry: Entry = [-score, this.clock, team]
    this.entries.splice(this.indexOf(entry), 0, entry)
    this.current.set(team, entry)
    return score
  }

  private indexOf(entry: Entry): number {
    return bisectLeft(this.entries, entry, (a, b) => before(a, b) < 0)
  }

  rank(team: string): number {
    return this.indexOf(this.current.get(team)!) + 1
  }

  top(n: number): [team: string, score: number][] {
    return this.entries.slice(0, n).map(([neg, , team]) => [team, -neg])
  }
}

// Rank by score range: count teams in higher buckets, then search only inside one bucket.
class BucketedRanks {
  readonly width: number
  readonly buckets = new Map<number, number[]>() // bucket -> scores, high first, stored negated

  constructor(width: number) {
    this.width = width
  }

  private bucketOf(score: number): number[] {
    const key = Math.floor(score / this.width)
    if (!this.buckets.has(key)) this.buckets.set(key, [])
    return this.buckets.get(key)!
  }

  add(score: number): void {
    const bucket = this.bucketOf(score)
    bucket.splice(bisectLeft(bucket, -score, (a, b) => a < b), 0, -score)
  }

  remove(score: number): void {
    const bucket = this.bucketOf(score)
    bucket.splice(bisectLeft(bucket, -score, (a, b) => a < b), 1)
  }

  rank(score: number): number {
    const mine = Math.floor(score / this.width)
    let higher = 0
    for (const [key, bucket] of this.buckets) if (key > mine) higher += bucket.length
    return higher + bisectLeft(this.bucketOf(score), -score, (a, b) => a < b) + 1
  }
}

const board = new Leaderboard()
const buckets = new BucketedRanks(100)
const villages = ['Đông Xá', 'Thôn Đoài', 'Kim Liên', 'Bát Tràng', 'Phù Đổng', 'Thổ Hà', 'Vạn Phúc', 'Chèm']
let seed = 7
for (let lap = 1; lap <= 5; lap++) {
  for (const team of villages) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0 // same draws in both languages
    const old = board.current.get(team)
    if (old) buckets.remove(-old[0])
    buckets.add(board.add(team, 20 + ((seed >>> 8) % 41)))
  }
  const [leader, score] = board.top(1)[0]
  console.log(`Hết vòng ${lap}: dẫn đầu ${leader} (${score} điểm)`)
}

console.log('Ba thuyền đầu:', board.top(3).map(([team, score]) => `${team} ${score}`).join(', '))
const me = 'Kim Liên'
console.log(`${me} đứng hạng ${board.rank(me)}; tính theo khoảng điểm: hạng ${buckets.rank(-board.current.get(me)![0])}`)
const i = board.rank(me) - 1
for (const [neg, , team] of board.entries.slice(i - 1, i + 2)) console.log(`  hạng ${board.rank(team)}: ${team} ${-neg}`)
