// Before: the understudy inherits from the lead singer but breaks the
// lead's promise to sing, so code written for LeadSinger fails with it.
class LeadSinger {
  readonly name: string

  constructor(name: string) {
    this.name = name
  }

  sing(verse: string): string {
    return `${this.name} sings ${verse}`
  }
}

class MimeUnderstudy extends LeadSinger {
  override sing(): string {
    throw new Error(`${this.name} only mimes`)
  }
}

function oldShow(cast: LeadSinger[], verse: string): void {
  for (const singer of cast) {
    try {
      console.log(singer.sing(verse))
    } catch (error) {
      console.log(`Show stopped: ${(error as Error).message}`)
      return
    }
  }
}

oldShow([new LeadSinger('Dao Hai'), new MimeUnderstudy('Dao Tu')], 'the lament at the pagoda gate')

// After: Performer states the promise; every subtype keeps it,
// and the mime gets a role of its own instead of a broken one.
/** Contract: performs any scene it is given and returns the line the audience hears. */
abstract class Performer {
  readonly name: string

  constructor(name: string) {
    this.name = name
  }

  abstract perform(scene: string): string
}

class LeadActor extends Performer {
  perform(scene: string): string {
    return `${this.name} sings ${scene}`
  }
}

class Understudy extends Performer {
  perform(scene: string): string {
    return `${this.name} sings ${scene}, a beat slower`
  }
}

/** Not a Performer: the clown has a different job, so it is not forced into that type. */
class Clown {
  readonly name: string

  constructor(name: string) {
    this.name = name
  }

  jest(): string {
    return `${this.name} tells a joke between the acts`
  }
}

class Show {
  private readonly lead: Performer

  constructor(lead: Performer) {
    this.lead = lead
  }

  run(scenes: string[]): string[] {
    return scenes.map(scene => this.lead.perform(scene))
  }
}

const scenes = ['the lament at the pagoda gate', 'the farewell by the river']
for (const lead of [new LeadActor('Dao Hai'), new Understudy('Dao Tu')]) {
  for (const line of new Show(lead).run(scenes)) console.log(line)
}
console.log(new Clown('Anh He').jest())
