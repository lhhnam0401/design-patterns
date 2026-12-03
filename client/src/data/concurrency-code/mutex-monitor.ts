const sleep = (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms))

// The mutex: one key to the bridge. Whoever holds it crosses; everyone else waits.
// JavaScript runs one task at a time, but any `await` lets another task run, so a
// read-wait-write sequence still needs a lock.
class Mutex {
  private locked = false
  private waiting: (() => void)[] = []

  async acquire(): Promise<void> {
    if (!this.locked) {
      this.locked = true
      return
    }
    await new Promise<void>(resolve => this.waiting.push(resolve))
  }

  release(): void {
    const next = this.waiting.shift()
    if (next) next() // hand the key straight to the next in line
    else this.locked = false
  }
}

// The monitor: the bridge keeps its own state and takes the mutex in every method,
// so callers cannot forget to lock.
class MonkeyBridge {
  peak = 0
  private readonly mutex = new Mutex()
  private crossings = 0
  private onBridge = 0

  async cross(): Promise<void> {
    await this.mutex.acquire()
    try {
      this.onBridge++
      this.peak = Math.max(this.peak, this.onBridge)
      const count = this.crossings
      await sleep(5) // a few careful steps on the bamboo
      this.crossings = count + 1 // read, wait, write: only safe under the lock
      this.onBridge--
    } finally {
      this.mutex.release()
    }
  }

  async totalCrossings(): Promise<number> {
    await this.mutex.acquire()
    try {
      return this.crossings
    } finally {
      this.mutex.release()
    }
  }
}

// A task that crosses the bridge several times.
class Villager {
  readonly name: string
  readonly trips: number
  private readonly bridge: MonkeyBridge

  constructor(name: string, trips: number, bridge: MonkeyBridge) {
    this.name = name
    this.trips = trips
    this.bridge = bridge
  }

  async run(): Promise<void> {
    for (let trip = 0; trip < this.trips; trip++) await this.bridge.cross()
  }
}

async function main(): Promise<void> {
  const bridge = new MonkeyBridge()
  const villagers = [new Villager('Lan', 4, bridge), new Villager('Minh', 4, bridge), new Villager('Hoa', 4, bridge)]
  await Promise.all(villagers.map(villager => villager.run()))

  // Who crosses when depends on timing; the counts and the limit do not.
  console.log(villagers.map(villager => `${villager.name} crossed ${villager.trips} times`).join(', '))
  console.log(`Crossings recorded: ${await bridge.totalCrossings()}`)
  console.log(`Most people on the bridge at once: ${bridge.peak}`)
}

main()
