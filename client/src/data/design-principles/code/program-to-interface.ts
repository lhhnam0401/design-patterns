// Before: the owner sends for Mr Ba by name and calls his own way of working.
// When Mr Ba is away at a wedding, the doors wait for him.
class MrBaWorkshop {
  readonly free: boolean

  constructor(free: boolean) {
    this.free = free
  }

  makeDoorBaStyle(room: string): string {
    return `Mr Ba fits a carved door to the ${room}`
  }
}

class OldHouseOwner {
  private readonly carpenter = new MrBaWorkshop(false)

  fitDoors(rooms: string[]): string[] {
    if (!this.carpenter.free) return ['Waiting for Mr Ba to come back']
    return rooms.map(room => this.carpenter.makeDoorBaStyle(room))
  }
}

for (const line of new OldHouseOwner().fitDoors(['main room', 'kitchen'])) console.log(line)

// After: the owner asks for "a carpenter"; any carpenter will do.
interface Carpenter {
  makeDoor(room: string): string
  isFree(): boolean
}

class MrBa implements Carpenter {
  private readonly free: boolean

  constructor(free: boolean) {
    this.free = free
  }

  makeDoor(room: string): string {
    return `Mr Ba fits a carved door to the ${room}`
  }

  isFree(): boolean {
    return this.free
  }
}

class MrTu implements Carpenter {
  private readonly free: boolean

  constructor(free: boolean) {
    this.free = free
  }

  makeDoor(room: string): string {
    return `Mr Tu fits a plain door to the ${room}`
  }

  isFree(): boolean {
    return this.free
  }
}

class Guild {
  private readonly carpenters: Carpenter[]

  constructor(carpenters: Carpenter[]) {
    this.carpenters = carpenters
  }

  findFree(): Carpenter {
    const carpenter = this.carpenters.find(candidate => candidate.isFree())
    if (!carpenter) throw new Error('every carpenter is busy')
    return carpenter
  }
}

class HouseOwner {
  fitDoors(carpenter: Carpenter, rooms: string[]): string[] {
    return rooms.map(room => carpenter.makeDoor(room))
  }
}

const guild = new Guild([new MrBa(false), new MrTu(true)])
for (const line of new HouseOwner().fitDoors(guild.findFree(), ['main room', 'kitchen'])) console.log(line)
