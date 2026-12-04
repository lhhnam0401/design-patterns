const sleep = (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms))

type Bundle = string | null // null is the end-of-work marker

// The bounded buffer: pickers wait while it is full, the roaster while it is empty.
class TeaBasket {
  readonly capacity: number
  peak = 0
  private readonly items: Bundle[] = []
  private waiting: (() => void)[] = []

  constructor(capacity: number) {
    this.capacity = capacity
  }

  async put(bundle: Bundle): Promise<void> {
    while (this.items.length >= this.capacity) await this.changed()
    this.items.push(bundle)
    this.peak = Math.max(this.peak, this.items.length)
    this.wakeAll()
  }

  async take(): Promise<Bundle> {
    while (this.items.length === 0) await this.changed()
    const bundle = this.items.shift() as Bundle
    this.wakeAll()
    return bundle
  }

  // A promise that settles the next time the basket changes, like waiting on a condition.
  private changed(): Promise<void> {
    return new Promise(resolve => this.waiting.push(resolve))
  }

  private wakeAll(): void {
    const waiting = this.waiting
    this.waiting = []
    for (const wake of waiting) wake()
  }
}

// Producer: picks bundles at its own pace and drops each one in the basket.
class TeaPicker {
  readonly name: string
  readonly bundles: number
  private readonly basket: TeaBasket

  constructor(name: string, bundles: number, basket: TeaBasket) {
    this.name = name
    this.bundles = bundles
    this.basket = basket
  }

  async run(): Promise<void> {
    for (let number = 1; number <= this.bundles; number++) {
      await sleep(10) // picking takes a moment
      await this.basket.put(`${this.name}-${number}`)
    }
    await this.basket.put(null) // end-of-work marker, one per picker
  }
}

// Consumer: roasts whatever is in the basket, slower than the pickers pick.
class TeaRoaster {
  readonly roasted: string[] = []
  private readonly basket: TeaBasket
  private readonly pickers: number

  constructor(basket: TeaBasket, pickers: number) {
    this.basket = basket
    this.pickers = pickers
  }

  async run(): Promise<void> {
    let finished = 0
    while (finished < this.pickers) {
      const bundle = await this.basket.take()
      if (bundle === null) {
        finished++
        continue
      }
      await sleep(20) // roasting is slower than picking
      this.roasted.push(bundle)
    }
  }
}

async function main(): Promise<void> {
  const basket = new TeaBasket(2)
  const pickers = [new TeaPicker('Lan', 3, basket), new TeaPicker('Mai', 3, basket)]
  const roaster = new TeaRoaster(basket, pickers.length)

  await Promise.all([...pickers.map(picker => picker.run()), roaster.run()])

  // Workers interleave differently on every run, so print only what the pattern guarantees.
  console.log(pickers.map(picker => `${picker.name} picked ${picker.bundles} bundles`).join(', '))
  console.log(`Roasted ${roaster.roasted.length} bundles: ${[...roaster.roasted].sort().join(', ')}`)
  const inOrder = pickers.every(picker => {
    const roasted = roaster.roasted.filter(bundle => bundle.startsWith(picker.name))
    const picked = Array.from({ length: picker.bundles }, (_, index) => `${picker.name}-${index + 1}`)
    return roasted.join() === picked.join()
  })
  console.log(`Each picker's bundles roasted in picking order: ${inOrder ? 'yes' : 'no'}`)
  console.log(`Basket never held more than ${basket.capacity} bundles: ${basket.peak <= basket.capacity ? 'yes' : 'no'}`)
}

main()
