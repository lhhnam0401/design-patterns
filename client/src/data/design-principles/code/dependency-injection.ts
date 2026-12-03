// Before: the wedding builds its own partners, so they cannot be swapped,
// and a rehearsal cannot run without hiring the real band.
class HallKitchen {
  cook(guests: number): string {
    return `Hall kitchen cooks for ${guests} guests`
  }
}

class BrassBand {
  perform(): string {
    return 'The brass band plays'
  }
}

class OldWedding {
  private readonly kitchen = new HallKitchen()
  private readonly band = new BrassBand()

  hold(guests: number): string[] {
    return [this.kitchen.cook(guests), this.band.perform()]
  }
}

for (const line of new OldWedding().hold(120)) console.log(line)

// After: the wedding receives its partners; the matchmaker does the wiring.
interface Caterer {
  serve(guests: number): string
}

interface Music {
  play(): string
}

class VillageCaterer implements Caterer {
  serve(guests: number): string {
    return `Village cooks serve ${guests} guests`
  }
}

class QuanHoSingers implements Music {
  play(): string {
    return 'Quan ho singers trade love duets'
  }
}

class SilentMusic implements Music {
  play(): string {
    return '(rehearsal: no music)'
  }
}

class Wedding {
  private readonly caterer: Caterer
  private readonly music: Music

  constructor(caterer: Caterer, music: Music) {
    this.caterer = caterer
    this.music = music
  }

  hold(guests: number): string[] {
    return [this.caterer.serve(guests), this.music.play()]
  }
}

/** The one place that decides who works with whom. */
class Matchmaker {
  arrange(): Wedding {
    return new Wedding(new VillageCaterer(), new QuanHoSingers())
  }
}

for (const line of new Matchmaker().arrange().hold(120)) console.log(line)
for (const line of new Wedding(new VillageCaterer(), new SilentMusic()).hold(10)) console.log(line)
