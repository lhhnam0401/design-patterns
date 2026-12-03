// Before: the market fee rule is written twice. It was raised to 8%
// on the invoice, but the daily report still tells the old 10% version.
class OldInvoice {
  fee(amount: number): number {
    return Math.floor((amount * 8) / 100)
  }
}

class OldDailyReport {
  fees(amounts: number[]): number {
    return amounts.reduce((sum, amount) => sum + Math.floor((amount * 10) / 100), 0)
  }
}

console.log(`Invoice fee on 200k: ${new OldInvoice().fee(200)}k`)
console.log(`Report fee on 200k: ${new OldDailyReport().fees([200])}k`)

// After: the rule has one authoritative home; everyone else asks it.
class MarketFee {
  private static readonly RATE_PERCENT = 8

  feeFor(amount: number): number {
    return Math.floor((amount * MarketFee.RATE_PERCENT) / 100)
  }
}

class Invoice {
  private readonly rule: MarketFee

  constructor(rule: MarketFee) {
    this.rule = rule
  }

  total(amount: number): number {
    return amount + this.rule.feeFor(amount)
  }
}

class DailyReport {
  private readonly rule: MarketFee

  constructor(rule: MarketFee) {
    this.rule = rule
  }

  feesCollected(amounts: number[]): number {
    return amounts.reduce((sum, amount) => sum + this.rule.feeFor(amount), 0)
  }
}

const rule = new MarketFee()
console.log(`Invoice for 200k: ${new Invoice(rule).total(200)}k`)
console.log(`Report fees on 200k and 150k: ${new DailyReport(rule).feesCollected([200, 150])}k`)
