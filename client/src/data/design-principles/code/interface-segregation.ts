// Before: one wide office interface. The hamlet post only records births,
// yet it must carry a land method it can never honour.
interface AllPurposeOffice {
  registerBirth(baby: string): string
  transferLand(plot: string, buyer: string): string
}

class OldHamletPost implements AllPurposeOffice {
  registerBirth(baby: string): string {
    return `Birth of ${baby} noted at the hamlet`
  }

  transferLand(): string {
    throw new Error('land goes to the commune')
  }
}

const post: AllPurposeOffice = new OldHamletPost()
console.log(post.registerBirth('Be Na'))
try {
  post.transferLand('plot 7', 'Mr Ba')
} catch (error) {
  console.log(`Refused: ${(error as Error).message}`)
}

// After: one small interface per role; each client asks only for its role.
interface BirthRegistry {
  registerBirth(baby: string): string
}

interface LandRegistry {
  transferLand(plot: string, buyer: string): string
}

class HamletPost implements BirthRegistry {
  registerBirth(baby: string): string {
    return `Birth of ${baby} noted at the hamlet`
  }
}

class CommuneOffice implements BirthRegistry, LandRegistry {
  registerBirth(baby: string): string {
    return `Birth of ${baby} entered in the commune book`
  }

  transferLand(plot: string, buyer: string): string {
    return `${plot} now belongs to ${buyer}`
  }
}

class Midwife {
  reportBirth(registry: BirthRegistry, baby: string): string {
    return registry.registerBirth(baby)
  }
}

class Surveyor {
  recordSale(registry: LandRegistry, plot: string, buyer: string): string {
    return registry.transferLand(plot, buyer)
  }
}

const midwife = new Midwife()
const commune = new CommuneOffice()
console.log(midwife.reportBirth(new HamletPost(), 'Be Na'))
console.log(midwife.reportBirth(commune, 'Be Bong'))
console.log(new Surveyor().recordSale(commune, 'Plot 7', 'Mr Ba'))
