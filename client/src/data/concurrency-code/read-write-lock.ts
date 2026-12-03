const sleep = (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms))

// Many readers or one writer, never both. A waiting writer stops new readers from
// slipping in, so a steady stream of readers cannot keep the writer out forever.
class ReadWriteLock {
  private readers = 0
  private writing = false
  private writersWaiting = 0
  private waiting: (() => void)[] = []

  async acquireRead(): Promise<void> {
    while (this.writing || this.writersWaiting > 0) await this.changed()
    this.readers++
  }

  releaseRead(): void {
    this.readers--
    if (this.readers === 0) this.wakeAll()
  }

  async acquireWrite(): Promise<void> {
    this.writersWaiting++
    while (this.writing || this.readers > 0) await this.changed()
    this.writersWaiting--
    this.writing = true
  }

  releaseWrite(): void {
    this.writing = false
    this.wakeAll()
  }

  // Waiting on a condition: a promise that settles the next time the lock changes.
  private changed(): Promise<void> {
    return new Promise(resolve => this.waiting.push(resolve))
  }

  private wakeAll(): void {
    const waiting = this.waiting
    this.waiting = []
    for (const wake of waiting) wake()
  }
}

// The village register. Reading takes the shared side of the lock, recording the exclusive side.
class VillageRegister {
  count = 0 // written after the name, so a torn read would see them disagree
  mostReaders = 0
  tornReads = 0
  sharedWrites = 0
  private readonly lock = new ReadWriteLock()
  private readonly names: string[] = []
  private readingNow = 0

  async read(): Promise<number> {
    await this.lock.acquireRead()
    try {
      this.readingNow++
      this.mostReaders = Math.max(this.mostReaders, this.readingNow)
      if (this.names.length !== this.count) this.tornReads++
      await sleep(20) // reading a page takes a while
      this.readingNow--
      return this.count
    } finally {
      this.lock.releaseRead()
    }
  }

  async record(name: string): Promise<void> {
    await this.lock.acquireWrite()
    try {
      if (this.readingNow > 0) this.sharedWrites++
      this.names.push(name)
      await sleep(10) // the ink is still wet
      this.count++
    } finally {
      this.lock.releaseWrite()
    }
  }
}

class Reader {
  readonly visits: number
  private readonly register: VillageRegister

  constructor(register: VillageRegister, visits: number) {
    this.register = register
    this.visits = visits
  }

  async run(): Promise<void> {
    for (let visit = 0; visit < this.visits; visit++) await this.register.read()
  }
}

class Scribe {
  readonly names: string[]
  private readonly register: VillageRegister

  constructor(register: VillageRegister, names: string[]) {
    this.register = register
    this.names = names
  }

  async run(): Promise<void> {
    for (const name of this.names) {
      await sleep(15)
      await this.register.record(name)
    }
  }
}

async function main(): Promise<void> {
  const register = new VillageRegister()
  const readers = Array.from({ length: 4 }, () => new Reader(register, 3))
  const scribe = new Scribe(register, ['Lan', 'Minh', 'Hoa'])
  await Promise.all([...readers.map(reader => reader.run()), scribe.run()])

  // How reads and writes interleave depends on timing; these facts do not.
  const visits = readers.reduce((sum, reader) => sum + reader.visits, 0)
  console.log(`${readers.length} readers opened the register ${visits} times`)
  console.log(`Scribe recorded ${scribe.names.length} names; the register holds ${register.count}`)
  console.log(`Several readers at once: ${register.mostReaders > 1 ? 'yes' : 'no'}`)
  console.log(`Anyone read a half-written entry: ${register.tornReads > 0 ? 'yes' : 'no'}`)
  console.log(`The scribe ever wrote while someone read: ${register.sharedWrites > 0 ? 'yes' : 'no'}`)
}

main()
