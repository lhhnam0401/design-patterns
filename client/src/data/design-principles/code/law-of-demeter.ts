class Household {
  readonly family: string
  readonly notices: string[] = []

  constructor(family: string) {
    this.family = family
  }

  receive(notice: string): void {
    this.notices.push(notice)
  }
}

// Before: the district officer walks through the commune, into each hamlet,
// into each house, and pins the notice up himself.
class OpenHamlet {
  readonly name: string
  readonly households: Household[]

  constructor(name: string, households: Household[]) {
    this.name = name
    this.households = households
  }
}

class OpenCommune {
  readonly hamlets: OpenHamlet[]

  constructor(hamlets: OpenHamlet[]) {
    this.hamlets = hamlets
  }
}

function oldAnnounce(commune: OpenCommune, notice: string): number {
  let delivered = 0
  for (const hamlet of commune.hamlets) {
    for (const house of hamlet.households) {
      house.notices.push(notice)
      delivered++
    }
  }
  return delivered
}

const ba = new Household('Ba')
const tu = new Household('Tu')
const nam = new Household('Nam')
const old = new OpenCommune([new OpenHamlet('Dong', [ba, tu]), new OpenHamlet('Doai', [nam])])
console.log(`Officer pinned the notice in ${oldAnnounce(old, 'Dyke work on Sunday')} houses himself`)

// After: each one talks only to the next: commune to hamlet head, head to houses.
class Hamlet {
  readonly name: string
  private readonly households: Household[]

  constructor(name: string, households: Household[]) {
    this.name = name
    this.households = households
  }

  announce(notice: string): number {
    for (const house of this.households) house.receive(notice)
    return this.households.length
  }
}

class Commune {
  private readonly hamlets: Hamlet[]

  constructor(hamlets: Hamlet[]) {
    this.hamlets = hamlets
  }

  announce(notice: string): number {
    return this.hamlets.reduce((sum, hamlet) => sum + hamlet.announce(notice), 0)
  }
}

const commune = new Commune([new Hamlet('Dong', [ba, tu]), new Hamlet('Doai', [nam])])
console.log(`Commune passed the notice to ${commune.announce('Vaccination day on Monday')} houses`)
console.log(`${ba.family}'s house has ${ba.notices.length} notices`)
