# Before: a loyalty "platform" for one tea stall. Currencies, tiers,
# storage backends and locales that nobody has asked for yet.
class LoyaltyProgram:
    def __init__(self, currency="VND", tiers=None, backend="memory", locale="vi"):
        self.currency = currency
        self.tiers = tiers or {"bronze": 10, "silver": 8, "gold": 6}
        self.backend = backend
        self.locale = locale
        self.cards = {}

    def add_stamp(self, customer, tier="bronze"):
        if self.backend != "memory":
            raise NotImplementedError(f"backend {self.backend}")
        self.cards[customer] = self.cards.get(customer, 0) + 1
        return self.cards[customer] % self.tiers[tier] == 0


program = LoyaltyProgram()
free = [program.add_stamp("Mr Ba") for _ in range(12)].count(True)
print(f"Mr Ba: 12 stamps, {free} free cup")


# After: what the stall needs today: ten cups, one free.
class StampCard:
    CUPS_PER_FREE = 10

    def __init__(self):
        self.stamps = 0

    def stamp(self):
        self.stamps += 1
        return self.stamps

    def free_cups(self):
        return self.stamps // self.CUPS_PER_FREE


card = StampCard()
for _ in range(12):
    card.stamp()
print(f"Mr Ba: {card.stamps} stamps, {card.free_cups()} free cup")

# Output:
# Mr Ba: 12 stamps, 1 free cup
# Mr Ba: 12 stamps, 1 free cup
