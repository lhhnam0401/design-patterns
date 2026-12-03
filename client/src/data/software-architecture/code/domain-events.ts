// A domain event: a business fact, named in the past tense, immutable.
class WeddingAnnounced {
  readonly groomHousehold: string
  readonly brideHousehold: string
  readonly day: number

  constructor(groomHousehold: string, brideHousehold: string, day: number) {
    this.groomHousehold = groomHousehold
    this.brideHousehold = brideHousehold
    this.day = day
    Object.freeze(this)
  }
}

// An entity that records events instead of calling the neighbours itself.
class Household {
  readonly name: string
  readonly busyDays: Set<number>
  private events: WeddingAnnounced[] = []

  constructor(name: string, busyDays: number[]) {
    this.name = name
    this.busyDays = new Set(busyDays)
  }

  announceWedding(bride: Household, day: number): void {
    if (this.busyDays.has(day) || bride.busyDays.has(day)) throw new Error(`day ${day} is not free for both households`)
    this.busyDays.add(day)
    bride.busyDays.add(day)
    this.events.push(new WeddingAnnounced(this.name, bride.name, day))
  }

  pullEvents(): WeddingAnnounced[] {
    const events = this.events
    this.events = []
    return events
  }
}

// A domain service: a rule that belongs to neither household alone.
class WeddingDateService {
  chooseDate(groom: Household, bride: Household, auspiciousDays: number[]): number {
    for (const day of auspiciousDays) {
      if (!groom.busyDays.has(day) && !bride.busyDays.has(day)) return day
    }
    throw new Error('no auspicious day is free for both households')
  }
}

type Handler = (event: WeddingAnnounced) => void
type EventType = new (...args: never[]) => WeddingAnnounced

// Delivers events to whoever subscribed, after the change is done.
class EventDispatcher {
  private readonly handlers = new Map<unknown, Handler[]>()

  subscribe(eventType: EventType, handler: Handler): void {
    this.handlers.set(eventType, [...(this.handlers.get(eventType) ?? []), handler])
  }

  publish(events: WeddingAnnounced[]): void {
    for (const event of events) {
      for (const handler of this.handlers.get(event.constructor) ?? []) handler(event)
    }
  }
}

const dispatcher = new EventDispatcher()
dispatcher.subscribe(WeddingAnnounced, e => console.log(`  village hall: booked for day ${e.day}`))
dispatcher.subscribe(WeddingAnnounced, e => console.log(`  neighbours: prepare gifts for ${e.groomHousehold} and ${e.brideHousehold}`))

const groom = new Household('Nha ong Tu', [3, 8])
const bride = new Household('Nha ba Lan', [5])
const day = new WeddingDateService().chooseDate(groom, bride, [3, 5, 12, 18])
console.log(`auspicious day free for both: ${day}`)

groom.announceWedding(bride, day)
console.log(`${groom.name} announced a wedding; nobody has been told yet`)
dispatcher.publish(groom.pullEvents())
console.log(`events still pending: ${groom.pullEvents().length}`)

try {
  groom.announceWedding(bride, 12)
} catch (error) {
  console.log(`refused: ${(error as Error).message}`)
}
