interface Buffalo {
  readonly name: string
  readonly age: number
  readonly chest: number
  readonly horns: string
  readonly colour: string
}

// A specification: one business rule, usable in memory and as a query.
abstract class Specification {
  abstract isSatisfiedBy(buffalo: Buffalo): boolean
  abstract toSql(): string

  andAlso(other: Specification): Specification {
    return new AndSpecification(this, other)
  }

  orElse(other: Specification): Specification {
    return new OrSpecification(this, other)
  }

  negated(): Specification {
    return new NotSpecification(this)
  }
}

class AndSpecification extends Specification {
  private readonly left: Specification
  private readonly right: Specification

  constructor(left: Specification, right: Specification) {
    super()
    this.left = left
    this.right = right
  }

  isSatisfiedBy(buffalo: Buffalo): boolean {
    return this.left.isSatisfiedBy(buffalo) && this.right.isSatisfiedBy(buffalo)
  }

  toSql(): string {
    return `(${this.left.toSql()} AND ${this.right.toSql()})`
  }
}

class OrSpecification extends Specification {
  private readonly left: Specification
  private readonly right: Specification

  constructor(left: Specification, right: Specification) {
    super()
    this.left = left
    this.right = right
  }

  isSatisfiedBy(buffalo: Buffalo): boolean {
    return this.left.isSatisfiedBy(buffalo) || this.right.isSatisfiedBy(buffalo)
  }

  toSql(): string {
    return `(${this.left.toSql()} OR ${this.right.toSql()})`
  }
}

class NotSpecification extends Specification {
  private readonly inner: Specification

  constructor(inner: Specification) {
    super()
    this.inner = inner
  }

  isSatisfiedBy(buffalo: Buffalo): boolean {
    return !this.inner.isSatisfiedBy(buffalo)
  }

  toSql(): string {
    return `NOT ${this.inner.toSql()}`
  }
}

// Leaf rules, named in the breeders' own words.
class ChestAtLeast extends Specification {
  private readonly cm: number

  constructor(cm: number) {
    super()
    this.cm = cm
  }

  isSatisfiedBy(buffalo: Buffalo): boolean {
    return buffalo.chest >= this.cm
  }

  toSql(): string {
    return `chest >= ${this.cm}`
  }
}

class AgeBetween extends Specification {
  private readonly low: number
  private readonly high: number

  constructor(low: number, high: number) {
    super()
    this.low = low
    this.high = high
  }

  isSatisfiedBy(buffalo: Buffalo): boolean {
    return this.low <= buffalo.age && buffalo.age <= this.high
  }

  toSql(): string {
    return `age BETWEEN ${this.low} AND ${this.high}`
  }
}

class HornsAre extends Specification {
  private readonly shape: string

  constructor(shape: string) {
    super()
    this.shape = shape
  }

  isSatisfiedBy(buffalo: Buffalo): boolean {
    return buffalo.horns === this.shape
  }

  toSql(): string {
    return `horns = '${this.shape}'`
  }
}

class ColourIs extends Specification {
  private readonly colour: string

  constructor(colour: string) {
    super()
    this.colour = colour
  }

  isSatisfiedBy(buffalo: Buffalo): boolean {
    return buffalo.colour === this.colour
  }

  toSql(): string {
    return `colour = '${this.colour}'`
  }
}

const strong = new ChestAtLeast(140).andAlso(new AgeBetween(4, 8))
const goodHorns = new HornsAre('crescent').orElse(new ChestAtLeast(150))
const fighter = strong.andAlso(goodHorns).andAlso(new ColourIs('white').negated())

const herd: Buffalo[] = [
  { name: 'Ong Hien', age: 6, chest: 145, horns: 'crescent', colour: 'black' },
  { name: 'Ong Sam', age: 7, chest: 155, horns: 'straight', colour: 'black' },
  { name: 'Ong Bac', age: 5, chest: 148, horns: 'crescent', colour: 'white' },
  { name: 'Ong Non', age: 3, chest: 142, horns: 'crescent', colour: 'black' },
  { name: 'Ong Gay', age: 6, chest: 141, horns: 'straight', colour: 'black' },
]
for (const buffalo of herd) {
  console.log(`${buffalo.name}: ${fighter.isSatisfiedBy(buffalo) ? 'chosen' : 'not chosen'}`)
}

// The same rule, reused to search the breeders' records.
console.log(`WHERE ${fighter.toSql()}`)
