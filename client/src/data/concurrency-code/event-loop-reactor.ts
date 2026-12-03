const sleep = (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms))

const PRICES: Record<string, number> = { tea: 5000, 'peanut candy': 3000 }

type StallEvent = [kind: string, payload: string | number]
type Handler = (payload: string | number) => void

// The reactor: one loop, one queue of events, one handler per kind of event.
// JavaScript already runs on an event loop; this class makes that loop visible.
class Reactor {
  handled = 0
  mostAtOnce = 0
  private runningNow = 0
  private readonly events: StallEvent[] = []
  private readonly handlers = new Map<string, Handler>()
  private wake: (() => void) | null = null

  register(kind: string, handler: Handler): void {
    this.handlers.set(kind, handler)
  }

  post(event: StallEvent): void {
    this.events.push(event)
    this.wake?.()
    this.wake = null
  }

  async run(): Promise<void> {
    for (;;) {
      while (this.events.length === 0) await new Promise<void>(resolve => { this.wake = resolve }) // wait for the next event
      const [kind, payload] = this.events.shift()!
      if (kind === 'close') return
      this.runningNow++
      this.mostAtOnce = Math.max(this.mostAtOnce, this.runningNow)
      this.handlers.get(kind)!(payload) // handlers must be short: nothing else runs meanwhile
      this.handled++
      this.runningNow--
    }
  }
}

// The tea stall: short handlers that only touch the stall's own state.
class TeaStall {
  readonly served: Record<string, number> = { tea: 0, 'peanut candy': 0 }
  cash = 0
  bills = 0

  constructor(reactor: Reactor) {
    reactor.register('tea', () => this.serveTea())
    reactor.register('peanut candy', () => this.serveCandy())
    reactor.register('pay', amount => this.takePayment(amount as number))
  }

  serveTea(): void {
    this.served.tea++
  }

  serveCandy(): void {
    this.served['peanut candy']++
  }

  takePayment(amount: number): void {
    this.cash += amount
    this.bills++
  }
}

// Customers call out orders whenever they like.
class Customer {
  private readonly name: string
  private readonly orders: string[]
  private readonly reactor: Reactor

  constructor(name: string, orders: string[], reactor: Reactor) {
    this.name = name
    this.orders = orders
    this.reactor = reactor
  }

  async run(): Promise<void> {
    for (const item of this.orders) {
      await sleep(5)
      this.reactor.post([item, this.name])
    }
    this.reactor.post(['pay', this.orders.reduce((sum, item) => sum + PRICES[item], 0)])
  }
}

async function main(): Promise<void> {
  const reactor = new Reactor()
  const stall = new TeaStall(reactor)
  const customers = [
    new Customer('Lan', ['tea', 'tea', 'peanut candy'], reactor),
    new Customer('Minh', ['tea', 'peanut candy'], reactor),
    new Customer('Hoa', ['tea', 'tea'], reactor),
  ]
  const loop = reactor.run()
  await Promise.all(customers.map(customer => customer.run()))
  reactor.post(['close', ''])
  await loop

  // The order in which calls arrive depends on timing; the totals do not.
  console.log(`Events handled: ${reactor.handled}`)
  console.log(`Served ${stall.served.tea} tea, ${stall.served['peanut candy']} peanut candy; ${stall.bills} bills paid`)
  console.log(`Cash in the tin: ${stall.cash} đồng`)
  console.log(`Most handlers running at once: ${reactor.mostAtOnce}`)
}

main()
