class Household {
  readonly householdId: string
  readonly hamlet: string
  readonly head: string
  readonly members: string[]

  constructor(householdId: string, hamlet: string, head: string, members?: string[]) {
    this.householdId = householdId
    this.hamlet = hamlet
    this.head = head
    this.members = [...(members ?? [head])]
  }

  addMember(name: string): void {
    if (this.members.includes(name)) throw new Error(`${name} is already registered`)
    this.members.push(name)
  }
}

// The repository: households as a collection, in the domain's words.
interface HouseholdRepository {
  get(householdId: string): Household
  save(household: Household): void
  findByHamlet(hamlet: string): Household[]
}

class InMemoryHouseholdRepository implements HouseholdRepository {
  private readonly households = new Map<string, Household>()

  get(householdId: string): Household {
    const household = this.households.get(householdId)
    if (!household) throw new Error(`no household ${householdId}`)
    return household
  }

  save(household: Household): void {
    this.households.set(household.householdId, household)
  }

  findByHamlet(hamlet: string): Household[] {
    return [...this.households.values()].filter(h => h.hamlet === hamlet)
  }
}

// Keeps each household as one line of a register book: "id|hamlet|member,member".
// Turning lines into households and back happens here and nowhere else.
class LedgerBookRepository implements HouseholdRepository {
  private readonly rows: string[] = []

  get(householdId: string): Household {
    for (const row of this.rows) {
      const [rowId, hamlet, members] = row.split('|')
      if (rowId === householdId) {
        const names = members.split(',')
        return new Household(rowId, hamlet, names[0], names)
      }
    }
    throw new Error(`no household ${householdId}`)
  }

  save(household: Household): void {
    const row = `${household.householdId}|${household.hamlet}|${household.members.join(',')}`
    const index = this.rows.findIndex(existing => existing.split('|')[0] === household.householdId)
    if (index >= 0) this.rows[index] = row
    else this.rows.push(row)
    console.log(`  book line: ${row}`)
  }

  findByHamlet(hamlet: string): Household[] {
    return this.rows.filter(row => row.split('|')[1] === hamlet).map(row => this.get(row.split('|')[0]))
  }
}

// Business code sees only the repository interface.
class VillageOffice {
  private readonly households: HouseholdRepository

  constructor(households: HouseholdRepository) {
    this.households = households
  }

  registerBirth(householdId: string, name: string): string {
    const household = this.households.get(householdId)
    household.addMember(name)
    this.households.save(household)
    return `${name} entered in household ${householdId} (${household.members.length} people)`
  }
}

for (const repository of [new InMemoryHouseholdRepository(), new LedgerBookRepository()]) {
  console.log(repository.constructor.name)
  repository.save(new Household('D-01', 'Dong', 'Ong Ba'))
  repository.save(new Household('T-07', 'Tay', 'Ba Nam', ['Ba Nam', 'Chi Hoa']))
  const office = new VillageOffice(repository)
  console.log(office.registerBirth('T-07', 'Be Na'))
  const heads = repository.findByHamlet('Tay').map(h => h.head).join(', ')
  console.log(`Tay hamlet: ${heads}`)
}
