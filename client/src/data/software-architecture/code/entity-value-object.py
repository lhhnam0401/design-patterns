from dataclasses import dataclass


# Value objects: defined only by their values, immutable, freely replaceable.
@dataclass(frozen=True)
class Money:
    amount: int
    currency: str

    def __post_init__(self):
        if self.amount < 0:
            raise ValueError("money cannot be negative")

    def add(self, other):
        if other.currency != self.currency:
            raise ValueError(f"cannot add {self.currency} and {other.currency}")
        return Money(self.amount + other.amount, self.currency)

    def __str__(self):
        return f"{self.amount:,} {self.currency}"


@dataclass(frozen=True)
class PlotAddress:
    hamlet: str
    plot_number: int

    def __str__(self):
        return f"plot {self.plot_number}, {self.hamlet}"


# Entity: has an identity that lasts while its details change.
class LandCertificate:
    def __init__(self, number, address, owner):
        self.number = number
        self.address = address
        self.owner = owner
        self.history = []

    def transfer_to(self, new_owner, price):
        self.history.append(f"{self.owner} -> {new_owner} for {price}")
        self.owner = new_owner

    def same_as(self, other):
        return self.number == other.number


note_a = Money(500_000, "VND")
note_b = Money(500_000, "VND")
print(f"two 500,000 VND notes are interchangeable: {'yes' if note_a == note_b else 'no'}")
print(f"together: {note_a.add(note_b)}")
for attempt in [lambda: Money(-1, "VND"), lambda: note_a.add(Money(20, "USD"))]:
    try:
        attempt()
    except ValueError as error:
        print(f"refused: {error}")

address = PlotAddress("Thon Dong", 12)
certificate = LandCertificate("CN-0451", address, "Ong Ca")
loaded_again = LandCertificate("CN-0451", PlotAddress("Thon Dong", 12), "Ong Ca")
twin = LandCertificate("CN-0452", PlotAddress("Thon Dong", 12), "Ong Ca")

certificate.transfer_to("Ba Hai", Money(900_000_000, "VND"))
print(f"{certificate.number} for {certificate.address} is now held by {certificate.owner}")
print(f"  history: {certificate.history[0]}")
print(f"same certificate as the copy loaded earlier: {'yes' if certificate.same_as(loaded_again) else 'no'}")
print(f"same certificate as CN-0452 with identical details: {'yes' if twin.same_as(loaded_again) else 'no'}")

# Output:
# two 500,000 VND notes are interchangeable: yes
# together: 1,000,000 VND
# refused: money cannot be negative
# refused: cannot add VND and USD
# CN-0451 for plot 12, Thon Dong is now held by Ba Hai
#   history: Ong Ca -> Ba Hai for 900,000,000 VND
# same certificate as the copy loaded earlier: yes
# same certificate as CN-0452 with identical details: no
