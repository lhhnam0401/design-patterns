const sleep = (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms))

// A counting semaphore: a board with a fixed number of parking tickets.
class Semaphore {
  permits: number
  private waiting: (() => void)[] = []

  constructor(permits: number) {
    this.permits = permits
  }

  async acquire(): Promise<void> {
    if (this.permits > 0) {
      this.permits--
      return
    }
    await new Promise<void>(resolve => this.waiting.push(resolve))
  }

  release(): void {
    const next = this.waiting.shift()
    if (next) next() // the returned ticket goes straight to the next rider in line
    else this.permits++
  }
}

// The lot hands out a ticket before a motorbike may enter, and takes it back on the way out.
class ParkingLot {
  readonly spaces: number
  readonly tickets: Semaphore
  peak = 0
  visits = 0
  private parked = 0

  constructor(spaces: number) {
    this.spaces = spaces
    this.tickets = new Semaphore(spaces)
  }

  async park(): Promise<void> {
    await this.tickets.acquire()
    try {
      this.parked++
      this.peak = Math.max(this.peak, this.parked)
      await sleep(30) // the rider is at the market
      this.parked--
      this.visits++
    } finally {
      this.tickets.release()
    }
  }
}

class Rider {
  readonly name: string
  private readonly lot: ParkingLot

  constructor(name: string, lot: ParkingLot) {
    this.name = name
    this.lot = lot
  }

  run(): Promise<void> {
    return this.lot.park()
  }
}

async function main(): Promise<void> {
  const lot = new ParkingLot(3)
  const riders = Array.from({ length: 8 }, (_, index) => new Rider(`rider ${index + 1}`, lot))
  await Promise.all(riders.map(rider => rider.run()))

  // Which riders waited depends on timing; the limit and the totals do not.
  console.log(`${riders.length} riders came for ${lot.spaces} spaces`)
  console.log(`Visits completed: ${lot.visits}`)
  console.log(`Most motorbikes parked at once: ${lot.peak}`)
  console.log(`Tickets back on the board: ${lot.tickets.permits}`)
}

main()
