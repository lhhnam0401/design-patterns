interface Row {
  id: number
  name: string
  hamlet: string
}

// Stand-in for a table: prints the SQL a real database would receive.
class Table {
  private readonly rows = new Map<number, Row>()

  select(rowId: number): Row {
    console.log(`  SQL: SELECT * FROM villagers WHERE id = ${rowId}`)
    return { ...this.rows.get(rowId)! }
  }

  write(row: Row): void {
    const verb = this.rows.has(row.id) ? 'UPDATE' : 'INSERT'
    console.log(`  SQL: ${verb} villagers ${row.id}: ${row.name}, ${row.hamlet}`)
    this.rows.set(row.id, { ...row })
  }
}

// Active Record: the object is a row, and it saves itself.
class ActiveVillager {
  private readonly table: Table
  readonly id: number
  name: string
  hamlet: string

  constructor(table: Table, id: number, name: string, hamlet: string) {
    this.table = table
    this.id = id
    this.name = name
    this.hamlet = hamlet
  }

  static find(table: Table, rowId: number): ActiveVillager {
    const row = table.select(rowId)
    return new ActiveVillager(table, row.id, row.name, row.hamlet)
  }

  save(): void {
    this.table.write({ id: this.id, name: this.name, hamlet: this.hamlet })
  }
}

// Data Mapper: the domain object knows nothing about storage...
class Villager {
  readonly id: number
  readonly name: string
  hamlet: string

  constructor(id: number, name: string, hamlet: string) {
    this.id = id
    this.name = name
    this.hamlet = hamlet
  }

  moveTo(hamlet: string): void {
    if (hamlet === this.hamlet) throw new Error(`${this.name} already lives in ${hamlet}`)
    this.hamlet = hamlet
  }
}

// ...and a separate mapper copies it to and from rows, with an identity map.
class VillagerMapper {
  private readonly table: Table
  private readonly loaded = new Map<number, Villager>()

  constructor(table: Table) {
    this.table = table
  }

  find(villagerId: number): Villager {
    if (!this.loaded.has(villagerId)) {
      const row = this.table.select(villagerId)
      this.loaded.set(villagerId, new Villager(row.id, row.name, row.hamlet))
    }
    return this.loaded.get(villagerId)!
  }

  insert(villager: Villager): void {
    this.table.write({ id: villager.id, name: villager.name, hamlet: villager.hamlet })
    this.loaded.set(villager.id, villager)
  }

  update(villager: Villager): void {
    this.table.write({ id: villager.id, name: villager.name, hamlet: villager.hamlet })
  }
}

const table = new Table()

console.log('Active Record:')
new ActiveVillager(table, 1, 'Ong Ca', 'Dong').save()
const record = ActiveVillager.find(table, 1)
record.name = 'Ong Ca Lon'
record.save()

console.log('Data Mapper:')
new VillagerMapper(table).insert(new Villager(2, 'Ba Hai', 'Tay'))
const mapper = new VillagerMapper(table)
const first = mapper.find(2)
const second = mapper.find(2)
console.log(`  same object from both finds: ${first === second ? 'yes' : 'no'}`)
first.moveTo('Dong')
mapper.update(first)
