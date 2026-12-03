// Before: a grab-bag of helpers that reach into any household's data.
// Unrelated chores share one place (low cohesion), and every helper
// depends on the layout of every house (high coupling).
type HouseData = { name: string; rice: number; cash: number }

function payBills(house: HouseData, amount: number): void {
  house.cash -= amount
}

function borrowRice(borrower: HouseData, lender: HouseData, kg: number): void {
  lender.rice -= kg
  borrower.rice += kg
}

const ba: HouseData = { name: "Ba's house", rice: 2, cash: 100 }
const tu: HouseData = { name: "Tu's house", rice: 4, cash: 80 }
payBills(ba, 30)
borrowRice(ba, tu, 5)
console.log(`${tu.name} has ${tu.rice}kg of rice`)

// After: each household keeps its own kitchen (high cohesion)
// and neighbours meet through one narrow role (low coupling).
interface Lender {
  lend(kg: number): number
}

class Household implements Lender {
  readonly name: string
  private rice: number

  constructor(name: string, rice: number) {
    this.name = name
    this.rice = rice
  }

  cook(kg: number): string {
    const used = Math.min(kg, this.rice)
    this.rice -= used
    return `${this.name} cooks ${used}kg, ${this.rice}kg left`
  }

  lend(kg: number): number {
    const given = Math.min(kg, this.rice)
    this.rice -= given
    return given
  }

  borrowFrom(neighbour: Lender, kg: number): string {
    const received = neighbour.lend(kg)
    this.rice += received
    return `${this.name} borrowed ${received}kg`
  }
}

const baHouse = new Household("Ba's house", 2)
const tuHouse = new Household("Tu's house", 4)
console.log(baHouse.borrowFrom(tuHouse, 5))
console.log(baHouse.cook(3))
console.log(tuHouse.cook(1))
