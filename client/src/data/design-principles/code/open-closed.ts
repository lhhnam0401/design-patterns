// Before: every new kind of extension means editing the price rules
// inside the house, the part of the code that already works.
class FixedHouse {
  readonly extensions: string[] = []

  add(kind: string): void {
    this.extensions.push(kind)
  }

  total(): number {
    let total = 300
    for (const kind of this.extensions) {
      if (kind === 'kitchen') total += 40
      else if (kind === 'veranda') total += 25
      else throw new Error(`unknown extension: ${kind}`)
    }
    return total
  }
}

const old = new FixedHouse()
old.add('kitchen')
old.add('veranda')
console.log(`Old house with ${old.extensions.join(', ')}: ${old.total()}m`)

// After: the house is closed; each extension is new code behind one interface.
interface Extension {
  cost(): number
  describe(): string
}

class KitchenLeanTo implements Extension {
  cost(): number {
    return 40
  }

  describe(): string {
    return 'kitchen lean-to'
  }
}

class Veranda implements Extension {
  cost(): number {
    return 25
  }

  describe(): string {
    return 'front veranda'
  }
}

class House {
  private static readonly FRAME_COST = 300
  private readonly extensions: Extension[] = []

  addExtension(extension: Extension): this {
    this.extensions.push(extension)
    return this
  }

  totalCost(): number {
    return House.FRAME_COST + this.extensions.reduce((sum, extension) => sum + extension.cost(), 0)
  }

  plan(): string[] {
    return ['three-room frame', ...this.extensions.map(extension => extension.describe())]
  }
}

// Added a year later as a new class; House is not edited.
class RiceLoft implements Extension {
  cost(): number {
    return 30
  }

  describe(): string {
    return 'rice loft'
  }
}

const house = new House().addExtension(new KitchenLeanTo()).addExtension(new Veranda())
console.log(`${house.plan().join(', ')}: ${house.totalCost()}m`)
house.addExtension(new RiceLoft())
console.log(`${house.plan().join(', ')}: ${house.totalCost()}m`)
