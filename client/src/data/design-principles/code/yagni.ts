// Before: a loyalty "platform" for one tea stall. Currencies, tiers,
// storage backends and locales that nobody has asked for yet.
type Tier = 'bronze' | 'silver' | 'gold'

class LoyaltyProgram {
  readonly currency: string
  readonly tiers: Record<Tier, number>
  readonly backend: string
  readonly locale: string
  private readonly cards = new Map<string, number>()

  constructor(currency = 'VND', tiers?: Record<Tier, number>, backend = 'memory', locale = 'vi') {
    this.currency = currency
    this.tiers = tiers ?? { bronze: 10, silver: 8, gold: 6 }
    this.backend = backend
    this.locale = locale
  }

  addStamp(customer: string, tier: Tier = 'bronze'): boolean {
    if (this.backend !== 'memory') throw new Error(`backend ${this.backend}`)
    const count = (this.cards.get(customer) ?? 0) + 1
    this.cards.set(customer, count)
    return count % this.tiers[tier] === 0
  }
}

const program = new LoyaltyProgram()
const free = Array.from({ length: 12 }, () => program.addStamp('Mr Ba')).filter(Boolean).length
console.log(`Mr Ba: 12 stamps, ${free} free cup`)

// After: what the stall needs today: ten cups, one free.
class StampCard {
  private static readonly CUPS_PER_FREE = 10
  stamps = 0

  stamp(): number {
    this.stamps += 1
    return this.stamps
  }

  freeCups(): number {
    return Math.floor(this.stamps / StampCard.CUPS_PER_FREE)
  }
}

const card = new StampCard()
for (let i = 0; i < 12; i++) card.stamp()
console.log(`Mr Ba: ${card.stamps} stamps, ${card.freeCups()} free cup`)
