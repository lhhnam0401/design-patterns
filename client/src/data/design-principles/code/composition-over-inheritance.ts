// Before: each mix of skills is a subclass, fixed when the class is written.
// Inlay without lacquer needs yet another class; a skill cannot be learned later.
class OldCarpenter {
  make(item: string): string {
    return `${item}, joined`
  }
}

class LacquerCarpenter extends OldCarpenter {
  override make(item: string): string {
    return `${super.make(item)}, lacquered`
  }
}

class InlayLacquerCarpenter extends LacquerCarpenter {
  override make(item: string): string {
    return `${super.make(item)}, inlaid with mother-of-pearl`
  }
}

console.log(new InlayLacquerCarpenter().make('tea tray'))

// After: a craftsman holds a kit of skills and applies them in order.
interface Skill {
  apply(work: string): string
}

class Joinery implements Skill {
  apply(work: string): string {
    return `${work}, joined`
  }
}

class Lacquer implements Skill {
  apply(work: string): string {
    return `${work}, lacquered`
  }
}

class PearlInlay implements Skill {
  apply(work: string): string {
    return `${work}, inlaid with mother-of-pearl`
  }
}

class Craftsman {
  private readonly name: string
  private readonly skills: Skill[]

  constructor(name: string, skills: Skill[]) {
    this.name = name
    this.skills = [...skills]
  }

  learn(skill: Skill): this {
    this.skills.push(skill)
    return this
  }

  make(item: string): string {
    const work = this.skills.reduce((current, skill) => skill.apply(current), item)
    return `${this.name}: ${work}`
  }
}

console.log(new Craftsman('Old Hai', [new Joinery(), new Lacquer(), new PearlInlay()]).make('tea tray'))
const apprentice = new Craftsman('Young Nam', [new Joinery(), new PearlInlay()])
console.log(apprentice.make('jewel box'))
console.log(apprentice.learn(new Lacquer()).make('jewel box'))
