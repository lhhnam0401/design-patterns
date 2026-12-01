// A deliberately simplified Raft-style election: terms, one vote per node per term, and majorities.
// Real Raft also compares logs, sends heartbeats and replicates entries.

class VoterNode {
  term = 0
  private readonly votedFor = new Map<number, string>() // term → candidate this node voted for

  requestVote(candidate: string, term: number): boolean {
    if (term < this.term) return false // a candidate from an older term is ignored
    this.term = term
    const earlier = this.votedFor.get(term)
    if (earlier !== undefined) return earlier === candidate // only one vote per term
    this.votedFor.set(term, candidate)
    return true
  }
}

class Cluster {
  private readonly nodes = new Map<string, VoterNode>()
  private readonly reachable = new Map<string, string[]>()
  private readonly majority: number

  constructor(names: string[]) {
    for (const name of names) {
      this.nodes.set(name, new VoterNode())
      this.reachable.set(name, [...names])
    }
    this.majority = Math.floor(names.length / 2) + 1
  }

  partition(...groups: string[][]): void {
    for (const group of groups) {
      for (const name of group) this.reachable.set(name, [...group])
    }
  }

  election(candidate: string): boolean {
    const node = this.nodes.get(candidate)!
    node.term += 1
    const votes = [...this.reachable.get(candidate)!]
      .sort()
      .filter(name => this.nodes.get(name)!.requestVote(candidate, node.term))
    const won = votes.length >= this.majority
    const verdict = won ? 'làm trưởng' : 'không đủ đa số'
    console.log(
      `Nhiệm kỳ ${node.term}: ${candidate} ứng cử, được ${votes.length}/${this.nodes.size} phiếu ` +
        `(${votes.join(', ')}) → ${verdict}`,
    )
    return won
  }

  write(leader: string, value: string): void {
    const acks = this.reachable.get(leader)!.length
    const verdict = acks >= this.majority ? 'ghi thành công' : 'bị từ chối, không đủ đa số'
    console.log(`${leader} ghi '${value}': ${acks}/${this.nodes.size} nút xác nhận → ${verdict}`)
  }
}

const village = new Cluster(['A', 'B', 'C', 'D', 'E'])
village.election('C') // C's timer runs out first
village.write('C', 'thuế vụ mùa = 10%')

// The river floods: C and D are cut off from A, B and E.
village.partition(['C', 'D'], ['A', 'B', 'E'])
village.election('A') // the larger side elects a new leader in a newer term
village.write('C', 'thuế vụ mùa = 12%')
village.write('A', 'thuế vụ mùa = 11%')
