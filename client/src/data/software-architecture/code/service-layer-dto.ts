// DTOs: plain data crossing the boundary. No behaviour, no domain objects.
interface ResidenceRequest {
  readonly citizen_id: string
  readonly new_address: string
}

interface ResidenceReceipt {
  readonly ok: boolean
  readonly message: string
  readonly citizen_id: string
  readonly address: string
}

class LookupError extends Error {}

// Domain entity: holds the rule, never leaves the service layer.
class Resident {
  readonly citizenId: string
  readonly name: string
  address: string
  moves = 0

  constructor(citizenId: string, name: string, address: string) {
    this.citizenId = citizenId
    this.name = name
    this.address = address
  }

  moveTo(address: string): void {
    if (address === this.address) throw new Error(`${this.name} already lives at ${address}`)
    this.address = address
    this.moves += 1
  }
}

class ResidentRegistry {
  private readonly residents: Map<string, Resident>

  constructor(residents: Resident[]) {
    this.residents = new Map(residents.map(resident => [resident.citizenId, resident]))
  }

  get(citizenId: string): Resident {
    const resident = this.residents.get(citizenId)
    if (!resident) throw new LookupError(`no resident ${citizenId}`)
    return resident
  }

  save(resident: Resident): void {
    this.residents.set(resident.citizenId, resident)
  }
}

// The service layer: one operation per thing the office can do for a citizen.
class RegistrationService {
  private readonly registry: ResidentRegistry

  constructor(registry: ResidentRegistry) {
    this.registry = registry
  }

  registerResidence(request: ResidenceRequest): ResidenceReceipt {
    const address = request.new_address.trim()
    if (!address) return { ok: false, message: 'address is required', citizen_id: request.citizen_id, address: '' }
    let resident: Resident
    try {
      resident = this.registry.get(request.citizen_id)
      resident.moveTo(address)
    } catch (error) {
      return { ok: false, message: (error as Error).message, citizen_id: request.citizen_id, address: '' }
    }
    this.registry.save(resident)
    return { ok: true, message: `registered, move number ${resident.moves}`, citizen_id: resident.citizenId, address: resident.address }
  }
}

const service = new RegistrationService(new ResidentRegistry([new Resident('001', 'Chi Mai', '12 Hang Bac')]))

// A web form, a kiosk or a batch file all call the same operation with a DTO.
const requests: ResidenceRequest[] = [
  { citizen_id: '001', new_address: ' 5 Ngo Huyen ' },
  { citizen_id: '001', new_address: '5 Ngo Huyen' },
  { citizen_id: '999', new_address: '1 Trang Tien' },
  { citizen_id: '001', new_address: '   ' },
]
for (const request of requests) {
  const receipt = service.registerResidence(request)
  console.log(JSON.stringify(receipt))
}
