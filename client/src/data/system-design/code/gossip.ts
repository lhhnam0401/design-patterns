// A tiny linear congruential generator, so Python and TypeScript draw the same numbers.
class Random {
  private state: number

  constructor(seed: number) {
    this.state = seed
  }

  below(n: number): number {
    this.state = (Math.imul(this.state, 1664525) + 1013904223) >>> 0
    return (this.state >>> 8) % n
  }
}

// Each round, every node that knows the news tells `fanout` random peers.
function spreadRumour(nodes: number, fanout: number, rng: Random): number[] {
  const informed = new Set([0])
  const rounds: number[] = []
  while (informed.size < nodes) {
    const tellers = informed.size * fanout // counted before anyone new can speak
    for (let i = 0; i < tellers; i++) informed.add(rng.below(nodes))
    rounds.push(informed.size)
  }
  return rounds
}

// Keeps a heartbeat counter for every peer, and when each counter last went up.
class Member {
  readonly name: string
  readonly heartbeats: Record<string, number>
  readonly updated: Record<string, number>

  constructor(name: string, everyone: string[]) {
    this.name = name
    this.heartbeats = Object.fromEntries(everyone.map(peer => [peer, 0]))
    this.updated = Object.fromEntries(everyone.map(peer => [peer, 0]))
  }

  beat(now: number): void {
    this.heartbeats[this.name] += 1
    this.updated[this.name] = now
  }

  merge(table: Record<string, number>, now: number): void {
    for (const [peer, beat] of Object.entries(table)) {
      if (beat > this.heartbeats[peer]) {
        this.heartbeats[peer] = beat
        this.updated[peer] = now
      }
    }
  }

  dead(now: number, timeout: number): string[] {
    return Object.keys(this.heartbeats).filter(p => now - this.updated[p] > timeout)
  }
}

const rng = new Random(2024)
const rounds = spreadRumour(64, 1, rng)
console.log(`Tin lành lan tới 64 nhà sau ${rounds.length} vòng: [${rounds.join(', ')}]`)

const names = Array.from({ length: 8 }, (_, i) => `n${i}`)
const members = new Map(names.map(name => [name, new Member(name, names)]))
const crashed = 'n3'
const timeout = 6
let firstSuspicion: number | null = null
for (let now = 1; now < 25; now++) {
  for (const [name, member] of members) {
    if (name === crashed && now > 4) continue // n3 falls silent after round 4
    member.beat(now)
    const peer = names[rng.below(names.length)]
    if (peer !== name && !(peer === crashed && now > 4)) members.get(peer)!.merge(member.heartbeats, now)
  }
  const verdicts = [...members].filter(([n]) => n !== crashed).map(([, m]) => m.dead(now, timeout))
  if (verdicts.every(v => v.length === 1 && v[0] === crashed)) {
    console.log(`Vòng ${now}: mọi nút còn sống đều coi ${crashed} đã chết, không nút nào bị nghi oan`)
    break
  }
  if (firstSuspicion === null && verdicts.some(v => v.length > 0)) {
    firstSuspicion = now
    const suspects = [...new Set(verdicts.flat())].sort().map(p => `'${p}'`)
    console.log(`Vòng ${now}: nút đầu tiên nghi [${suspects.join(', ')}] đã chết (n3 im lặng từ vòng 5, ngưỡng ${timeout} vòng)`)
  }
}
