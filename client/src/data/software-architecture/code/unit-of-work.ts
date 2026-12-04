class StockItem {
  readonly sku: string
  quantity: number

  constructor(sku: string, quantity: number) {
    this.sku = sku
    this.quantity = quantity
  }
}

class Sale {
  readonly saleId: string
  readonly sku: string
  readonly quantity: number

  constructor(saleId: string, sku: string, quantity: number) {
    this.saleId = saleId
    this.sku = sku
    this.quantity = quantity
  }
}

type Statement = { kind: 'insert'; record: Sale } | { kind: 'update'; record: StockItem }

// Stand-in for a real database: applies a list of statements in one transaction.
class Database {
  readonly stock: Map<string, number>
  readonly sales: Sale[] = []

  constructor(stock: Record<string, number>) {
    this.stock = new Map(Object.entries(stock))
  }

  load(sku: string): StockItem {
    return new StockItem(sku, this.stock.get(sku)!)
  }

  execute(statements: Statement[]): void {
    console.log('  BEGIN')
    for (const statement of statements) {
      if (statement.kind === 'insert') {
        const sale = statement.record
        this.sales.push(sale)
        console.log(`  INSERT sale ${sale.saleId} ${sale.sku} x${sale.quantity}`)
      } else {
        const item = statement.record
        this.stock.set(item.sku, item.quantity)
        console.log(`  UPDATE stock ${item.sku} = ${item.quantity}`)
      }
    }
    console.log('  COMMIT')
  }
}

// The unit of work: remembers what changed, and writes it all once at the end.
class UnitOfWork {
  private readonly database: Database
  private readonly loaded = new Map<string, StockItem>()
  private readonly created: Sale[] = []
  private readonly dirty = new Map<string, StockItem>()

  constructor(database: Database) {
    this.database = database
  }

  get(sku: string): StockItem {
    if (!this.loaded.has(sku)) this.loaded.set(sku, this.database.load(sku))
    return this.loaded.get(sku)!
  }

  registerNew(record: Sale): void {
    this.created.push(record)
  }

  registerDirty(item: StockItem): void {
    this.dirty.set(item.sku, item)
  }

  commit(): void {
    const statements: Statement[] = [
      ...this.created.map((record): Statement => ({ kind: 'insert', record })),
      ...[...this.dirty.values()].map((record): Statement => ({ kind: 'update', record })),
    ]
    this.database.execute(statements)
  }
}

function sell(uow: UnitOfWork, saleId: string, sku: string, quantity: number): void {
  const item = uow.get(sku)
  if (quantity > item.quantity) throw new Error(`only ${item.quantity} ${sku} left`)
  item.quantity -= quantity
  uow.registerDirty(item)
  uow.registerNew(new Sale(saleId, sku, quantity))
}

const db = new Database({ rice: 50, fish: 10 })

console.log('basket 1:')
let uow = new UnitOfWork(db)
sell(uow, 'S1', 'rice', 5)
sell(uow, 'S2', 'rice', 3)
sell(uow, 'S3', 'fish', 2)
uow.commit()

console.log('basket 2:')
uow = new UnitOfWork(db)
try {
  sell(uow, 'S4', 'rice', 2)
  sell(uow, 'S5', 'fish', 9)
  uow.commit()
} catch (error) {
  console.log(`  refused: ${(error as Error).message}; nothing was written`)
}

console.log(`stock now: rice ${db.stock.get('rice')}, fish ${db.stock.get('fish')}, ${db.sales.length} sales`)
