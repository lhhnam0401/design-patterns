const withCommas = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',')

// Value objects: defined only by their values, immutable, freely replaceable.
class Money {
  readonly amount: number
  readonly currency: string

  constructor(amount: number, currency: string) {
    if (amount < 0) throw new Error('money cannot be negative')
    this.amount = amount
    this.currency = currency
    Object.freeze(this)
  }

  add(other: Money): Money {
    if (other.currency !== this.currency) throw new Error(`cannot add ${this.currency} and ${other.currency}`)
    return new Money(this.amount + other.amount, this.currency)
  }

  equals(other: Money): boolean {
    return this.amount === other.amount && this.currency === other.currency
  }

  toString(): string {
    return `${withCommas(this.amount)} ${this.currency}`
  }
}

class PlotAddress {
  readonly hamlet: string
  readonly plotNumber: number

  constructor(hamlet: string, plotNumber: number) {
    this.hamlet = hamlet
    this.plotNumber = plotNumber
    Object.freeze(this)
  }

  toString(): string {
    return `plot ${this.plotNumber}, ${this.hamlet}`
  }
}

// Entity: has an identity that lasts while its details change.
class LandCertificate {
  readonly number: string
  readonly address: PlotAddress
  owner: string
  readonly history: string[] = []

  constructor(number: string, address: PlotAddress, owner: string) {
    this.number = number
    this.address = address
    this.owner = owner
  }

  transferTo(newOwner: string, price: Money): void {
    this.history.push(`${this.owner} -> ${newOwner} for ${price}`)
    this.owner = newOwner
  }

  sameAs(other: LandCertificate): boolean {
    return this.number === other.number
  }
}

const yesNo = (value: boolean) => (value ? 'yes' : 'no')

const noteA = new Money(500_000, 'VND')
const noteB = new Money(500_000, 'VND')
console.log(`two 500,000 VND notes are interchangeable: ${yesNo(noteA.equals(noteB))}`)
console.log(`together: ${noteA.add(noteB)}`)
for (const attempt of [() => new Money(-1, 'VND'), () => noteA.add(new Money(20, 'USD'))]) {
  try {
    attempt()
  } catch (error) {
    console.log(`refused: ${(error as Error).message}`)
  }
}

const address = new PlotAddress('Thon Dong', 12)
const certificate = new LandCertificate('CN-0451', address, 'Ong Ca')
const loadedAgain = new LandCertificate('CN-0451', new PlotAddress('Thon Dong', 12), 'Ong Ca')
const twin = new LandCertificate('CN-0452', new PlotAddress('Thon Dong', 12), 'Ong Ca')

certificate.transferTo('Ba Hai', new Money(900_000_000, 'VND'))
console.log(`${certificate.number} for ${certificate.address} is now held by ${certificate.owner}`)
console.log(`  history: ${certificate.history[0]}`)
console.log(`same certificate as the copy loaded earlier: ${yesNo(certificate.sameAs(loadedAgain))}`)
console.log(`same certificate as CN-0452 with identical details: ${yesNo(twin.sameAs(loadedAgain))}`)
