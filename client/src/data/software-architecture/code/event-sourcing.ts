type DeedKind = 'granted' | 'sold' | 'split' | 'inherited'

// An event: a fact that happened. Never edited, never deleted.
class Deed {
  readonly year: number
  readonly kind: DeedKind
  readonly party: string
  readonly area: number

  constructor(year: number, kind: DeedKind, party: string, area = 0) {
    this.year = year
    this.kind = kind
    this.party = party
    this.area = area
  }

  describe(): string {
    if (this.kind === 'granted') return `${this.year}: ${this.area} sao granted to ${this.party}`
    if (this.kind === 'sold') return `${this.year}: sold to ${this.party}`
    if (this.kind === 'split') return `${this.year}: ${this.area} sao split off by ${this.party}`
    return `${this.year}: inherited by ${this.party}`
  }
}

// The current state is not stored. It is rebuilt by replaying deeds in order.
class Plot {
  owner = ''
  area = 0
  version = 0

  static replay(deeds: Deed[]): Plot {
    const plot = new Plot()
    for (const deed of deeds) plot.apply(deed)
    return plot
  }

  apply(deed: Deed): void {
    if (deed.kind === 'granted') {
      this.owner = deed.party
      this.area = deed.area
    } else if (deed.kind === 'split') {
      this.area -= deed.area
    } else {
      this.owner = deed.party
    }
    this.version += 1
  }

  // Decisions check the rules against the replayed state and return a new deed.
  sell(buyer: string, year: number): Deed {
    if (buyer === this.owner) throw new Error(`${buyer} already owns this plot`)
    return new Deed(year, 'sold', buyer)
  }

  splitOff(area: number, year: number): Deed {
    if (area >= this.area) throw new Error(`cannot split ${area} sao from ${this.area}`)
    return new Deed(year, 'split', this.owner, area)
  }

  inherit(heir: string, year: number): Deed {
    return new Deed(year, 'inherited', heir)
  }
}

// The event store: one append-only stream of deeds per plot.
class DeedChest {
  private readonly streams = new Map<string, Deed[]>()

  load(plotId: string): Deed[] {
    return [...(this.streams.get(plotId) ?? [])]
  }

  append(plotId: string, expectedVersion: number, deed: Deed): void {
    const stream = this.streams.get(plotId) ?? []
    this.streams.set(plotId, stream)
    if (stream.length !== expectedVersion) {
      throw new Error(`conflict: expected version ${expectedVersion}, found ${stream.length}`)
    }
    stream.push(deed)
  }
}

const chest = new DeedChest()
chest.append('plot-12', 0, new Deed(1890, 'granted', 'Ong Ca', 10))
const decisions: ((plot: Plot) => Deed)[] = [
  plot => plot.sell('Ong Hai', 1921),
  plot => plot.splitOff(3, 1950),
  plot => plot.inherit('Chi Ba', 1987),
]
for (const decide of decisions) {
  const plot = Plot.replay(chest.load('plot-12'))
  chest.append('plot-12', plot.version, decide(plot))
}

for (const deed of chest.load('plot-12')) console.log(deed.describe())

const now = Plot.replay(chest.load('plot-12'))
console.log(`Now: ${now.owner} owns ${now.area} sao (version ${now.version})`)

// Time travel: replay only the deeds up to a given year.
const then = Plot.replay(chest.load('plot-12').filter(deed => deed.year <= 1930))
console.log(`In 1930: ${then.owner} owned ${then.area} sao`)

// A writer holding an old copy is caught by the version check.
const stale = Plot.replay(chest.load('plot-12').slice(0, 2))
try {
  chest.append('plot-12', stale.version, stale.sell('Ong Nam', 1990))
} catch (error) {
  console.log(`rejected: ${(error as Error).message}`)
}
