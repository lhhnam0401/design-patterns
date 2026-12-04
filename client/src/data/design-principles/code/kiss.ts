// Before: a strategy, a registry and a context to split one bill evenly.
// Four types to read, and the rounding bug hides between them.
interface SplitStrategy {
  shares(total: number, people: number): number[]
}

class EqualSplit implements SplitStrategy {
  shares(total: number, people: number): number[] {
    return Array.from({ length: people }, () => Math.floor(total / people))
  }
}

class SplitStrategyRegistry {
  private readonly strategies = new Map<string, () => SplitStrategy>()

  register(name: string, factory: () => SplitStrategy): void {
    this.strategies.set(name, factory)
  }

  create(name: string): SplitStrategy {
    const factory = this.strategies.get(name)
    if (!factory) throw new Error(`no strategy: ${name}`)
    return factory()
  }
}

class BillSplitContext {
  private readonly strategy: SplitStrategy

  constructor(registry: SplitStrategyRegistry, name: string) {
    this.strategy = registry.create(name)
  }

  execute(total: number, people: number): number[] {
    return this.strategy.shares(total, people)
  }
}

const registry = new SplitStrategyRegistry()
registry.register('equal', () => new EqualSplit())
const oldShares = new BillSplitContext(registry, 'equal').execute(242, 4)
console.log(`Each pays: ${oldShares.map(share => `${share}k`).join(', ')}`)

// After: one small class that says what it does.
class Bill {
  private readonly items: [name: string, price: number][] = []

  addItem(name: string, price: number): this {
    this.items.push([name, price])
    return this
  }

  total(): number {
    return this.items.reduce((sum, [, price]) => sum + price, 0)
  }

  splitEvenly(people: number): number[] {
    const share = Math.floor(this.total() / people)
    const rest = this.total() % people
    return Array.from({ length: people }, (_, i) => (i < rest ? share + 1 : share))
  }
}

const bill = new Bill().addItem('bun cha', 160).addItem('spring rolls', 62).addItem('iced tea', 20)
const shares = bill.splitEvenly(4)
console.log(`Bill ${bill.total()}k, each pays: ${shares.map(share => `${share}k`).join(', ')}`)
