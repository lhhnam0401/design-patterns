import json
from dataclasses import asdict, dataclass


# DTOs: plain data crossing the boundary. No behaviour, no domain objects.
@dataclass(frozen=True)
class ResidenceRequest:
    citizen_id: str
    new_address: str


@dataclass(frozen=True)
class ResidenceReceipt:
    ok: bool
    message: str
    citizen_id: str
    address: str


# Domain entity: holds the rule, never leaves the service layer.
class Resident:
    def __init__(self, citizen_id, name, address):
        self.citizen_id = citizen_id
        self.name = name
        self.address = address
        self.moves = 0

    def move_to(self, address):
        if address == self.address:
            raise ValueError(f"{self.name} already lives at {address}")
        self.address = address
        self.moves += 1


class ResidentRegistry:
    def __init__(self, residents):
        self._residents = {resident.citizen_id: resident for resident in residents}

    def get(self, citizen_id):
        if citizen_id not in self._residents:
            raise LookupError(f"no resident {citizen_id}")
        return self._residents[citizen_id]

    def save(self, resident):
        self._residents[resident.citizen_id] = resident


# The service layer: one operation per thing the office can do for a citizen.
class RegistrationService:
    def __init__(self, registry):
        self.registry = registry

    def register_residence(self, request):
        address = request.new_address.strip()
        if not address:
            return ResidenceReceipt(False, "address is required", request.citizen_id, "")
        try:
            resident = self.registry.get(request.citizen_id)
            resident.move_to(address)
        except (LookupError, ValueError) as error:
            return ResidenceReceipt(False, str(error), request.citizen_id, "")
        self.registry.save(resident)
        return ResidenceReceipt(True, f"registered, move number {resident.moves}", resident.citizen_id, resident.address)


service = RegistrationService(ResidentRegistry([Resident("001", "Chi Mai", "12 Hang Bac")]))

# A web form, a kiosk or a batch file all call the same operation with a DTO.
for request in [
    ResidenceRequest("001", " 5 Ngo Huyen "),
    ResidenceRequest("001", "5 Ngo Huyen"),
    ResidenceRequest("999", "1 Trang Tien"),
    ResidenceRequest("001", "   "),
]:
    receipt = service.register_residence(request)
    print(json.dumps(asdict(receipt), separators=(",", ":")))

# Output:
# {"ok":true,"message":"registered, move number 1","citizen_id":"001","address":"5 Ngo Huyen"}
# {"ok":false,"message":"Chi Mai already lives at 5 Ngo Huyen","citizen_id":"001","address":""}
# {"ok":false,"message":"no resident 999","citizen_id":"999","address":""}
# {"ok":false,"message":"address is required","citizen_id":"001","address":""}
