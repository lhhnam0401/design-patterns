const sleep = (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms))

// The thing that is expensive to make: opening the temple takes real work.
class Gate {
  static openings = 0

  static async open(): Promise<Gate> {
    await sleep(20) // unbar the doors, light the incense
    Gate.openings++
    return new Gate()
  }
}

// The key: a lock that lets one task in at a time.
class Key {
  private tail: Promise<void> = Promise.resolve()

  async take(): Promise<() => void> {
    let giveBack!: () => void
    const previous = this.tail
    this.tail = new Promise(resolve => { giveBack = resolve })
    await previous
    return giveBack
  }
}

// The keeper looks through the door first, takes the key only when the gate seems shut,
// and looks again once he holds the key, because someone may have opened it meanwhile.
// Making the gate is async here, so without the key several tasks would open it at once.
class TempleKeeper {
  keyTaken = 0
  private gate: Gate | null = null
  private readonly key = new Key()

  async openGate(): Promise<Gate> {
    if (this.gate === null) { // first check, without the key: cheap
      const giveBack = await this.key.take()
      try {
        this.keyTaken++
        if (this.gate === null) this.gate = await Gate.open() // second check, holding the key: certain
      } finally {
        giveBack()
      }
    }
    return this.gate
  }
}

async function main(): Promise<void> {
  const keeper = new TempleKeeper()
  const seen: Gate[] = []
  const visit = async () => { seen.push(await keeper.openGate()) }

  // Eight early visitors wait at the door and all try at the same moment.
  await Promise.all(Array.from({ length: 8 }, visit))
  const keyTakenAtDawn = keeper.keyTaken

  // Five more come later, when the gate already stands open.
  await Promise.all(Array.from({ length: 5 }, visit))

  console.log(`Visitors: ${seen.length}`)
  console.log(`Gate opened: ${Gate.openings} time`)
  console.log(`Every visitor found the same gate: ${seen.every(gate => gate === seen[0]) ? 'yes' : 'no'}`)
  console.log(`Late visitors who needed the key: ${keeper.keyTaken - keyTakenAtDawn}`)
}

main()
