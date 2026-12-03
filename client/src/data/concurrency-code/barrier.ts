const sleep = (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms))

// A reusable barrier: each party that arrives waits until all have arrived,
// then everyone goes on together and the barrier resets for the next round.
class Barrier {
  readonly parties: number
  private arrived = 0
  private waiting: (() => void)[] = []

  constructor(parties: number) {
    this.parties = parties
  }

  async wait(): Promise<void> {
    this.arrived++
    if (this.arrived === this.parties) {
      this.arrived = 0 // start a fresh round
      const waiting = this.waiting
      this.waiting = []
      for (const release of waiting) release()
      return
    }
    await new Promise<void>(resolve => this.waiting.push(resolve))
  }
}

// The feast keeps count of who has sat down in each round.
class Feast {
  readonly barrier: Barrier
  readonly seated: Record<string, number> = {}
  earlyBites = 0

  constructor(guests: number, rounds: string[]) {
    this.barrier = new Barrier(guests)
    for (const course of rounds) this.seated[course] = 0
  }

  async sitDown(course: string): Promise<void> {
    this.seated[course]++
    await this.barrier.wait() // nobody eats until the whole tray is seated
  }

  takeBite(course: string): void {
    if (this.seated[course] < this.barrier.parties) this.earlyBites++
  }
}

class Guest {
  readonly name: string
  private readonly delay: number
  private readonly feast: Feast
  private readonly courses: string[]

  constructor(name: string, delay: number, feast: Feast, courses: string[]) {
    this.name = name
    this.delay = delay
    this.feast = feast
    this.courses = courses
  }

  async run(): Promise<void> {
    for (const course of this.courses) {
      await sleep(this.delay) // some guests walk slowly from the gate
      await this.feast.sitDown(course)
      this.feast.takeBite(course)
    }
  }
}

async function main(): Promise<void> {
  const courses = ['main tray', 'sweet soup']
  const feast = new Feast(4, courses)
  const guests = ([['Grandpa Tư', 30], ['Aunt Ba', 10], ['Lan', 0], ['Minh', 20]] as const)
    .map(([name, delay]) => new Guest(name, delay, feast, courses))
  await Promise.all(guests.map(guest => guest.run()))

  // Who sat down first depends on timing; the barrier's promise does not.
  console.log(`${guests.length} guests at one tray, ${courses.length} courses`)
  for (const course of courses) console.log(`${course}: ${feast.seated[course]} seated before the first bite`)
  console.log(`Anyone ate before the tray was full: ${feast.earlyBites > 0 ? 'yes' : 'no'}`)
}

main()
