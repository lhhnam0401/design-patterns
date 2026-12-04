const sleep = (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms))

// A placeholder for a result that does not exist yet: the ticket from the tailor.
// JavaScript's own Promise is a future; this class shows the two sides it hides.
class Future<T> {
  private done = false
  private readonly settled: Promise<T>
  private resolve!: (value: T) => void
  private reject!: (error: Error) => void

  constructor() {
    this.settled = new Promise<T>((resolve, reject) => {
      this.resolve = resolve
      this.reject = reject
    })
    this.settled.catch(() => {}) // the error is reported to whoever asks for the result
  }

  complete(value: T): void {
    this.done = true
    this.resolve(value)
  }

  fail(error: Error): void {
    this.done = true
    this.reject(error)
  }

  isDone(): boolean {
    return this.done
  }

  result(): Promise<T> {
    return this.settled // wait until the work is finished, then return or throw
  }
}

// The tailor takes an order, hands back a ticket at once and sews in the background.
class TailorShop {
  tickets = 0
  private silkLeft: number

  constructor(silkLeft: number) {
    this.silkLeft = silkLeft
  }

  order(customer: string, fabric: string): Future<string> {
    const ticket = new Future<string>()
    this.tickets++
    void this.sew(customer, fabric, ticket)
    return ticket
  }

  private async sew(customer: string, fabric: string, ticket: Future<string>): Promise<void> {
    await sleep(30) // cutting and sewing take a while
    if (fabric === 'silk' && this.silkLeft === 0) {
      ticket.fail(new Error('no silk left in that colour'))
      return
    }
    if (fabric === 'silk') this.silkLeft--
    ticket.complete(`${fabric} áo dài for ${customer}`)
  }
}

async function main(): Promise<void> {
  const shop = new TailorShop(1)
  const lan = shop.order('Lan', 'silk')
  const hoa = shop.order('Hoa', 'velvet')
  console.log(`Tickets issued: ${shop.tickets}`)
  console.log(`Lan's áo dài ready right after ordering: ${lan.isDone() ? 'yes' : 'no'}`)

  // The customers go to the market meanwhile; collecting the ticket waits only if needed.
  await sleep(10)
  console.log(`Lan collected: ${await lan.result()}`)
  console.log(`Hoa collected: ${await hoa.result()}`)

  const mai = shop.order('Mai', 'silk')
  try {
    await mai.result()
  } catch (error) {
    console.log(`Mai's ticket came back with an error: ${(error as Error).message}`)
  }
}

main()
