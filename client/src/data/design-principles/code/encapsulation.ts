// Before: the recipe and the stock lie open on the counter.
// Anyone can copy the recipe, and anyone can sell cakes that were never baked.
class OpenKitchen {
  recipe = ['toast the young rice', 'cook the mung beans', 'wrap in lotus leaf']
  stock = 0
}

const shop = new OpenKitchen()
console.log(`Recipe on the counter: ${shop.recipe.join(', ')}`)
shop.stock -= 5
console.log(`Stock after a careless sale: ${shop.stock}`)

// After: the bakery keeps its recipe and stock inside and guards the rules.
class FamilyBakery {
  private static readonly CAKES_PER_BATCH = 10
  private readonly recipe = ['toast the young rice', 'cook the mung beans', 'wrap in lotus leaf']
  private stock = 0

  bake(batches: number): string {
    const made = batches * FamilyBakery.CAKES_PER_BATCH
    this.stock += made
    return `Baked ${made} cakes (${this.recipe.length} secret steps)`
  }

  sell(count: number): string {
    if (count > this.stock) return `Only ${this.stock} cakes left`
    this.stock -= count
    return `Sold ${count} cakes`
  }

  inStock(): number {
    return this.stock
  }
}

const bakery = new FamilyBakery()
console.log(bakery.bake(2))
console.log(bakery.sell(5))
console.log(bakery.sell(30))
console.log(`In stock: ${bakery.inStock()}`)
