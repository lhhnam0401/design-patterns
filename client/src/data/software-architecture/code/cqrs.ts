// Commands ask to change something. The write side may refuse them.
class Contribute {
  readonly household: string
  readonly amount: number

  constructor(household: string, amount: number) {
    this.household = household
    this.amount = amount
  }

  describe(): string {
    return `${this.household} gives ${this.amount}k`
  }
}

class Spend {
  readonly purpose: string
  readonly amount: number

  constructor(purpose: string, amount: number) {
    this.purpose = purpose
    this.amount = amount
  }

  describe(): string {
    return `spend ${this.amount}k on ${this.purpose}`
  }
}

type Fact = { kind: 'contributed' | 'spent'; name: string; amount: number }

interface Projection {
  apply(fact: Fact): void
}

// Write side: the treasurer's ledger. It enforces the rules and records facts.
class TreasurerLedger {
  private balance = 0
  private readonly projections: Projection[]

  constructor(projections: Projection[]) {
    this.projections = projections
  }

  handle(command: Contribute | Spend): string {
    let fact: Fact
    if (command instanceof Contribute) {
      if (command.amount <= 0) return 'refused: amount must be positive'
      this.balance += command.amount
      fact = { kind: 'contributed', name: command.household, amount: command.amount }
    } else {
      if (command.amount > this.balance) return `refused: only ${this.balance}k in the fund`
      this.balance -= command.amount
      fact = { kind: 'spent', name: command.purpose, amount: command.amount }
    }
    for (const projection of this.projections) projection.apply(fact)
    return 'ok'
  }
}

// Read side: views shaped for the questions villagers ask, fed by facts.
class NoticeBoard implements Projection {
  private readonly byHousehold = new Map<string, number>()
  readonly spending: string[] = []

  apply(fact: Fact): void {
    if (fact.kind === 'contributed') {
      this.byHousehold.set(fact.name, (this.byHousehold.get(fact.name) ?? 0) + fact.amount)
    } else {
      this.spending.push(`${fact.name} ${fact.amount}k`)
    }
  }

  ranking(): [string, number][] {
    return [...this.byHousehold.entries()].sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0))
  }
}

class FundSummary implements Projection {
  totalIn = 0
  totalOut = 0

  apply(fact: Fact): void {
    if (fact.kind === 'contributed') this.totalIn += fact.amount
    else this.totalOut += fact.amount
  }
}

const board = new NoticeBoard()
const summary = new FundSummary()
const ledger = new TreasurerLedger([board, summary])

const commands = [
  new Contribute('Ong Tu', 500),
  new Contribute('Ba Lan', 300),
  new Contribute('Ong Tu', 200),
  new Spend('the well', 600),
  new Spend('a new drum', 500),
  new Contribute('Chu Ba', 0),
]
for (const command of commands) {
  console.log(`${command.describe()} -> ${ledger.handle(command)}`)
}

// Queries never touch the ledger; they read views built for them.
console.log('Notice board:')
for (const [household, total] of board.ranking()) console.log(`  ${household}: ${total}k`)
console.log(`Spent: ${board.spending.join(', ')}`)
console.log(`In ${summary.totalIn}k, out ${summary.totalOut}k, left ${summary.totalIn - summary.totalOut}k`)
