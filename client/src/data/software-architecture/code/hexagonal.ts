// Ports: what the core needs from the outside world, in the core's own words.
interface Stock {
  available(item: string): number
  take(item: string, kilos: number): void
}

interface Notifier {
  send(buyer: string, message: string): void
}

// The core: market rules only. No database, no horn, no text parsing.
class OrderDesk {
  private readonly stock: Stock
  private readonly notifier: Notifier

  constructor(stock: Stock, notifier: Notifier) {
    this.stock = stock
    this.notifier = notifier
  }

  placeOrder(buyer: string, item: string, kilos: number): string {
    if (kilos <= 0) return 'rejected: order at least 1 kg'
    const left = this.stock.available(item)
    if (left < kilos) {
      this.notifier.send(buyer, `only ${left} kg of ${item} left`)
      return 'rejected: not enough stock'
    }
    this.stock.take(item, kilos)
    this.notifier.send(buyer, `${kilos} kg of ${item} loaded`)
    return 'accepted'
  }
}

// Driven adapters: plug a port into one technology. Tests use the in-memory one.
class InMemoryStock implements Stock {
  private readonly kilos: Map<string, number>

  constructor(kilosByItem: Record<string, number>) {
    this.kilos = new Map(Object.entries(kilosByItem))
  }

  available(item: string): number {
    return this.kilos.get(item) ?? 0
  }

  take(item: string, kilos: number): void {
    this.kilos.set(item, this.available(item) - kilos)
  }
}

class HornNotifier implements Notifier {
  send(buyer: string, message: string): void {
    console.log(`  [horn to ${buyer}] ${message}`)
  }
}

class SmsNotifier implements Notifier {
  readonly outbox: string[] = []

  send(buyer: string, message: string): void {
    this.outbox.push(`SMS to ${buyer}: ${message}`)
  }
}

// Driving adapter: turns a line of text into a call on the core.
class TextOrderAdapter {
  private readonly desk: OrderDesk

  constructor(desk: OrderDesk) {
    this.desk = desk
  }

  handle(line: string): void {
    const [buyer, order] = line.split(': ')
    const [kilos, item] = order.split(' kg ')
    const result = this.desk.placeOrder(buyer, item, Number(kilos))
    console.log(`${line} -> ${result}`)
  }
}

const stock = new InMemoryStock({ mango: 50, pomelo: 20 })
const landing = new TextOrderAdapter(new OrderDesk(stock, new HornNotifier()))
landing.handle('Ba Tu: 30 kg mango')
landing.handle('Chu Nam: 25 kg mango')
landing.handle('Co Hai: 0 kg pomelo')

// Same core, another adapter: OrderDesk is not touched.
const sms = new SmsNotifier()
new TextOrderAdapter(new OrderDesk(stock, sms)).handle('Co Ba: 5 kg pomelo')
for (const message of sms.outbox) console.log(message)
