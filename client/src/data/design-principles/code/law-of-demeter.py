class Household:
    def __init__(self, family):
        self.family = family
        self.notices = []

    def receive(self, notice):
        self.notices.append(notice)


# Before: the district officer walks through the commune, into each hamlet,
# into each house, and pins the notice up himself.
class OpenHamlet:
    def __init__(self, name, households):
        self.name = name
        self.households = households


class OpenCommune:
    def __init__(self, hamlets):
        self.hamlets = hamlets


def old_announce(commune, notice):
    delivered = 0
    for hamlet in commune.hamlets:
        for house in hamlet.households:
            house.notices.append(notice)
            delivered += 1
    return delivered


ba, tu, nam = Household("Ba"), Household("Tu"), Household("Nam")
old = OpenCommune([OpenHamlet("Dong", [ba, tu]), OpenHamlet("Doai", [nam])])
print(f"Officer pinned the notice in {old_announce(old, 'Dyke work on Sunday')} houses himself")


# After: each one talks only to the next: commune to hamlet head, head to houses.
class Hamlet:
    def __init__(self, name, households):
        self.name = name
        self._households = households

    def announce(self, notice):
        for house in self._households:
            house.receive(notice)
        return len(self._households)


class Commune:
    def __init__(self, hamlets):
        self._hamlets = hamlets

    def announce(self, notice):
        return sum(hamlet.announce(notice) for hamlet in self._hamlets)


commune = Commune([Hamlet("Dong", [ba, tu]), Hamlet("Doai", [nam])])
print(f"Commune passed the notice to {commune.announce('Vaccination day on Monday')} houses")
print(f"{ba.family}'s house has {len(ba.notices)} notices")

# Output:
# Officer pinned the notice in 3 houses himself
# Commune passed the notice to 3 houses
# Ba's house has 2 notices
