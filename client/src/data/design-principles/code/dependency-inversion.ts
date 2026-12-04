// Before: the feast (high-level policy) builds one particular kitchen
// and calls its private habits, so the policy depends on the detail.
class HouseholdKitchen {
  wrapHerWay(filling: string): string {
    return `${filling} cake, wrapped grandma's way`
  }
}

class OldTetFeast {
  private readonly kitchen = new HouseholdKitchen()

  prepare(fillings: string[]): string[] {
    return fillings.map(filling => this.kitchen.wrapHerWay(filling))
  }
}

for (const cake of new OldTetFeast().prepare(['pork and mung bean'])) console.log(cake)

// After: the feast owns the mould (CakeMaker); kitchens depend on it too.
/** Defined by the feast, beside it: the mould every kitchen packs into. */
interface CakeMaker {
  packCake(filling: string): string
}

class TetFeast {
  private readonly maker: CakeMaker

  constructor(maker: CakeMaker) {
    this.maker = maker
  }

  prepare(fillings: string[]): string[] {
    return fillings.map(filling => this.maker.packCake(filling))
  }
}

class FamilyKitchen implements CakeMaker {
  packCake(filling: string): string {
    return `${filling} cake, packed in the family mould`
  }
}

class VillageBakery implements CakeMaker {
  packCake(filling: string): string {
    return `${filling} cake, packed at the village bakery in the same mould`
  }
}

for (const maker of [new FamilyKitchen(), new VillageBakery()]) {
  for (const cake of new TetFeast(maker).prepare(['pork and mung bean'])) console.log(cake)
}
