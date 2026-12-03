const sleep = (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms))

interface Task {
  run(): Promise<void>
}

// A fixed team of workers that take tasks from one shared queue. JavaScript has one
// thread, so each worker is an async loop; the pool still caps how many tasks run at once.
class ThreadPool {
  readonly size: number
  readonly workers: Promise<void>[]
  private readonly tasks: (Task | null)[] = []
  private waiting: (() => void)[] = []

  constructor(size: number) {
    this.size = size
    this.workers = Array.from({ length: size }, () => this.work())
  }

  submit(task: Task): void {
    this.enqueue(task)
  }

  async shutdown(): Promise<void> {
    for (let index = 0; index < this.size; index++) this.enqueue(null) // one stop signal per worker
    await Promise.all(this.workers)
  }

  private enqueue(task: Task | null): void {
    this.tasks.push(task)
    this.waiting.shift()?.() // wake one idle worker
  }

  private async work(): Promise<void> {
    for (;;) {
      while (this.tasks.length === 0) await new Promise<void>(resolve => this.waiting.push(resolve))
      const task = this.tasks.shift()
      if (!task) return
      await task.run()
    }
  }
}

// Shared tally of the day's work.
class Tally {
  plantingNow = 0
  mostAtOnce = 0
  area = 0
  readonly fields: string[] = []

  start(): void {
    this.plantingNow++
    this.mostAtOnce = Math.max(this.mostAtOnce, this.plantingNow)
  }

  finish(owner: string, area: number): void {
    this.plantingNow--
    this.fields.push(owner)
    this.area += area
  }
}

// One field to plant: the unit of work handed to the pool.
class FieldTask implements Task {
  private readonly owner: string
  private readonly area: number
  private readonly record: Tally

  constructor(owner: string, area: number, record: Tally) {
    this.owner = owner
    this.area = area
    this.record = record
  }

  async run(): Promise<void> {
    this.record.start()
    await sleep(5 * this.area) // bigger fields take longer
    this.record.finish(this.owner, this.area)
  }
}

async function main(): Promise<void> {
  const fields: [string, number][] = [['Lan', 4], ['Minh', 3], ['Hoa', 5], ['Tâm', 2], ['Bình', 4],
    ['Cúc', 3], ['Đào', 2], ['Sơn', 5], ['Hải', 3], ['Yến', 3]]
  const tally = new Tally()
  const pool = new ThreadPool(3)
  for (const [owner, area] of fields) pool.submit(new FieldTask(owner, area, tally))
  await pool.shutdown()

  // Which worker planted which field depends on timing; the totals do not.
  const everyOnce = [...tally.fields].sort().join() === fields.map(([owner]) => owner).sort().join()
  console.log(`${fields.length} fields planted by a team of ${pool.size}`)
  console.log(`Threads started: ${pool.workers.length}, not one per field`)
  console.log(`Total area: ${tally.area} sào`)
  console.log(`Most fields planted at once: ${tally.mostAtOnce}`)
  console.log(`Every field planted exactly once: ${everyOnce ? 'yes' : 'no'}`)
}

main()
