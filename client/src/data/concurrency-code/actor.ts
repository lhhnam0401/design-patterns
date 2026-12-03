type Message =
  | { kind: 'harvest'; kilograms: number }
  | { kind: 'deposit'; kilograms: number }
  | { kind: 'balance'; reply: (rice: number) => void }
  | { kind: 'stop' }

// An actor owns its state and a mailbox. Others may only send it messages; its own
// loop takes them out one at a time, so the state is never touched from outside.
abstract class Actor {
  handled = 0
  private readonly mailbox: Message[] = []
  private wake: (() => void) | null = null
  private finished: Promise<void> = Promise.resolve()

  start(): this {
    this.finished = this.loop()
    return this
  }

  send(message: Message): void {
    this.mailbox.push(message)
    this.wake?.()
    this.wake = null
  }

  async stop(): Promise<void> {
    this.send({ kind: 'stop' }) // queued behind every message already sent
    await this.finished
  }

  protected abstract receive(message: Message): void

  private async loop(): Promise<void> {
    for (;;) {
      while (this.mailbox.length === 0) await new Promise<void>(resolve => { this.wake = resolve })
      const message = this.mailbox.shift()!
      if (message.kind === 'stop') return
      this.receive(message)
      this.handled++
    }
  }
}

// The village granary: only its own loop ever changes the rice count.
class Granary extends Actor {
  deposits = 0
  private rice = 0

  protected receive(message: Message): void {
    if (message.kind === 'deposit') {
      this.rice += message.kilograms
      this.deposits++
    } else if (message.kind === 'balance') {
      message.reply(this.rice) // reply through the address the asker gave us
    }
  }
}

// A household keeps half of each harvest and sends the other half to the granary.
class Household extends Actor {
  readonly name: string
  stored = 0
  private readonly granary: Granary

  constructor(name: string, granary: Granary) {
    super()
    this.name = name
    this.granary = granary
  }

  protected receive(message: Message): void {
    if (message.kind === 'harvest') {
      const kept = Math.floor(message.kilograms / 2)
      this.stored += kept
      this.granary.send({ kind: 'deposit', kilograms: message.kilograms - kept })
    }
  }
}

async function main(): Promise<void> {
  const granary = new Granary().start()
  const households = [new Household('Lan', granary).start(), new Household('Minh', granary).start()]
  const harvests: Record<string, number[]> = { Lan: [4, 6, 2], Minh: [8, 6, 4] }
  for (const house of households) {
    for (const kilograms of harvests[house.name]) house.send({ kind: 'harvest', kilograms })
  }
  for (const house of households) await house.stop()

  const balance = await new Promise<number>(reply => granary.send({ kind: 'balance', reply }))
  await granary.stop()

  // Messages from the two houses may reach the granary in any order; the totals do not change.
  console.log(households.map(house => `${house.name}'s house keeps ${house.stored} kg`).join(', '))
  console.log(`Granary holds ${balance} kg from ${granary.deposits} deposits`)
  console.log(`Messages handled: ${granary.handled + households.reduce((sum, house) => sum + house.handled, 0)}`)
}

main()
