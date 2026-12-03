// Inside the aggregate. Outside code never holds a Dish it could change.
class Dish {
  readonly name: string
  readonly price: number

  constructor(name: string, price: number) {
    this.name = name
    this.price = price
    Object.freeze(this)
  }
}

// The aggregate root: the only way in, and the keeper of the rules.
class FeastTray {
  static readonly MIN_DISHES = 4
  readonly trayId: string
  readonly budget: number
  private readonly items: Dish[] = []
  private served = false

  constructor(trayId: string, budget: number) {
    this.trayId = trayId
    this.budget = budget
  }

  get dishes(): readonly Dish[] {
    return [...this.items]
  }

  total(): number {
    return this.items.reduce((sum, dish) => sum + dish.price, 0)
  }

  addDish(name: string, price: number): string {
    if (this.served) return 'refused: tray already served'
    if (this.total() + price > this.budget) return `refused: would cost ${this.total() + price}k, budget is ${this.budget}k`
    this.items.push(new Dish(name, price))
    return 'ok'
  }

  serve(): string {
    if (this.items.length < FeastTray.MIN_DISHES) return `refused: a feast tray needs at least ${FeastTray.MIN_DISHES} dishes`
    this.served = true
    return `tray ${this.trayId} served: ${this.items.length} dishes, ${this.total()}k`
  }
}

// One repository per aggregate: whole trays in, whole trays out.
class TrayRepository {
  private readonly trays = new Map<string, FeastTray>()

  save(tray: FeastTray): void {
    this.trays.set(tray.trayId, tray)
  }

  get(trayId: string): FeastTray {
    const tray = this.trays.get(trayId)
    if (!tray) throw new Error(`no tray ${trayId}`)
    return tray
  }
}

const trays = new TrayRepository()
const tray = new FeastTray('T-1', 600)
const order: [string, number][] = [['boiled chicken', 250], ['sticky rice', 80], ['spring rolls', 150], ['pork roll', 200], ['bamboo soup', 100]]
for (const [name, price] of order) console.log(`add ${name} ${price}k -> ${tray.addDish(name, price)}`)
trays.save(tray)

const small = new FeastTray('T-2', 600)
small.addDish('sticky rice', 80)
console.log(small.serve())

const loaded = trays.get('T-1')
console.log(loaded.serve())
console.log(`add fruit 50k -> ${loaded.addDish('fruit', 50)}`)
console.log(`on the tray: ${loaded.dishes.map(dish => dish.name).join(', ')}`)
