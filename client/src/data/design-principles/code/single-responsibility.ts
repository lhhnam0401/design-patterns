type Size = 'small' | 'large'

// Before: one class cooks, keeps the books and words the receipt,
// so the cook, the bookkeeper and the customers can each force a change.
class AllInOneStall {
  private readonly sales: number[] = []

  serve(dish: string, size: Size): string {
    const broth = dish === 'tai' ? 'beef broth' : 'chicken broth'
    const price = size === 'large' ? 45 : 35
    this.sales.push(price)
    return `Pho ${dish} (${size}) with ${broth}: ${price}k`
  }
}

console.log(new AllInOneStall().serve('tai', 'large'))

// After: one class per reason to change; the stall only coordinates.
class Bowl {
  readonly dish: string
  readonly size: Size
  readonly broth: string

  constructor(dish: string, size: Size, broth: string) {
    this.dish = dish
    this.size = size
    this.broth = broth
  }
}

/** Changes when the recipe changes. */
class PhoCook {
  cook(dish: string, size: Size): Bowl {
    const broth = dish === 'tai' ? 'beef broth' : 'chicken broth'
    return new Bowl(dish, size, broth)
  }
}

/** Changes when the bookkeeper changes the price list or the accounts. */
class Ledger {
  private static readonly PRICES: Record<Size, number> = { small: 35, large: 45 }
  private readonly sales: number[] = []

  record(bowl: Bowl): number {
    const price = Ledger.PRICES[bowl.size]
    this.sales.push(price)
    return price
  }

  total(): number {
    return this.sales.reduce((sum, price) => sum + price, 0)
  }
}

/** Changes when customers want the receipt worded differently. */
class ReceiptPrinter {
  formatReceipt(bowl: Bowl, price: number): string {
    return `Pho ${bowl.dish} (${bowl.size}) with ${bowl.broth}: ${price}k`
  }
}

class PhoStall {
  private readonly cook: PhoCook
  private readonly ledger: Ledger
  private readonly printer: ReceiptPrinter

  constructor(cook: PhoCook, ledger: Ledger, printer: ReceiptPrinter) {
    this.cook = cook
    this.ledger = ledger
    this.printer = printer
  }

  serve(dish: string, size: Size): string {
    const bowl = this.cook.cook(dish, size)
    const price = this.ledger.record(bowl)
    return this.printer.formatReceipt(bowl, price)
  }
}

const ledger = new Ledger()
const stall = new PhoStall(new PhoCook(), ledger, new ReceiptPrinter())
console.log(stall.serve('tai', 'large'))
console.log(stall.serve('ga', 'small'))
console.log(`Day's takings: ${ledger.total()}k`)
