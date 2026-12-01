type Active = Record<string, number>

interface Balancer {
  pick(active: Active): string
}

// Takes turns: boat A, B, C, then A again.
class RoundRobin implements Balancer {
  private turn = 0
  private readonly servers: string[]

  constructor(servers: string[]) {
    this.servers = servers
  }

  pick(): string {
    const server = this.servers[this.turn % this.servers.length]
    this.turn++
    return server
  }
}

// Sends the request to the server with the fewest requests still in progress.
class LeastConnections implements Balancer {
  private readonly servers: string[]

  constructor(servers: string[]) {
    this.servers = servers
  }

  pick(active: Active): string {
    let best = this.servers[0]
    for (const server of this.servers) {
      if (active[server] < active[best]) best = server // ties go to the first
    }
    return best
  }
}

// Weighted round robin that spreads the heavy server's turns out instead of bunching them.
class SmoothWeighted implements Balancer {
  private readonly weights: Record<string, number>
  private readonly current: Record<string, number> = {}

  constructor(weights: Record<string, number>) {
    this.weights = weights
    for (const server of Object.keys(weights)) this.current[server] = 0
  }

  pick(): string {
    const servers = Object.keys(this.weights)
    const total = servers.reduce((sum, server) => sum + this.weights[server], 0)
    for (const server of servers) this.current[server] += this.weights[server]
    let best = servers[0]
    for (const server of servers) {
      if (this.current[server] > this.current[best]) best = server // ties go to the first
    }
    this.current[best] -= total
    return best
  }
}

// Request t arrives at second t and keeps its server busy for durations[t] seconds.
function simulate(name: string, balancer: Balancer, servers: string[], durations: number[]): void {
  let running: { end: number; server: string }[] = []
  const picks: string[] = []
  durations.forEach((duration, now) => {
    running = running.filter(job => job.end > now)
    const active: Active = Object.fromEntries(servers.map(server => [server, 0]))
    for (const job of running) active[job.server]++
    const server = balancer.pick(active)
    running.push({ end: now + duration, server })
    picks.push(server)
  })
  const counts = servers.map(server => `${server}=${picks.filter(p => p === server).length}`).join(', ')
  console.log(`${name}: ${picks.join(' ')}  (${counts})`)
}

const boats = ['A', 'B', 'C']
// The first passenger group is slow to board and keeps boat A busy for a long time.
const durations = [6, 1, 2, 1, 3, 1, 1, 2, 1]

simulate('Lần lượt', new RoundRobin(boats), boats, durations)
simulate('Ít khách nhất', new LeastConnections(boats), boats, durations)
simulate('Theo sức chở 3:1:1', new SmoothWeighted({ A: 3, B: 1, C: 1 }), boats, Array(10).fill(1))
