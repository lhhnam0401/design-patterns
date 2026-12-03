from dataclasses import dataclass


# An event: a fact that happened. Never edited, never deleted.
@dataclass(frozen=True)
class Deed:
    year: int
    kind: str
    party: str
    area: int = 0

    def describe(self):
        if self.kind == "granted":
            return f"{self.year}: {self.area} sao granted to {self.party}"
        if self.kind == "sold":
            return f"{self.year}: sold to {self.party}"
        if self.kind == "split":
            return f"{self.year}: {self.area} sao split off by {self.party}"
        return f"{self.year}: inherited by {self.party}"


# The current state is not stored. It is rebuilt by replaying deeds in order.
class Plot:
    def __init__(self):
        self.owner = None
        self.area = 0
        self.version = 0

    @classmethod
    def replay(cls, deeds):
        plot = cls()
        for deed in deeds:
            plot.apply(deed)
        return plot

    def apply(self, deed):
        if deed.kind == "granted":
            self.owner, self.area = deed.party, deed.area
        elif deed.kind == "split":
            self.area -= deed.area
        else:
            self.owner = deed.party
        self.version += 1

    # Decisions check the rules against the replayed state and return a new deed.
    def sell(self, buyer, year):
        if buyer == self.owner:
            raise ValueError(f"{buyer} already owns this plot")
        return Deed(year, "sold", buyer)

    def split_off(self, area, year):
        if area >= self.area:
            raise ValueError(f"cannot split {area} sao from {self.area}")
        return Deed(year, "split", self.owner, area)

    def inherit(self, heir, year):
        return Deed(year, "inherited", heir)


# The event store: one append-only stream of deeds per plot.
class DeedChest:
    def __init__(self):
        self.streams = {}

    def load(self, plot_id):
        return list(self.streams.get(plot_id, []))

    def append(self, plot_id, expected_version, deed):
        stream = self.streams.setdefault(plot_id, [])
        if len(stream) != expected_version:
            raise ValueError(f"conflict: expected version {expected_version}, found {len(stream)}")
        stream.append(deed)


chest = DeedChest()
chest.append("plot-12", 0, Deed(1890, "granted", "Ong Ca", 10))
for decide in [lambda p: p.sell("Ong Hai", 1921), lambda p: p.split_off(3, 1950), lambda p: p.inherit("Chi Ba", 1987)]:
    plot = Plot.replay(chest.load("plot-12"))
    chest.append("plot-12", plot.version, decide(plot))

for deed in chest.load("plot-12"):
    print(deed.describe())

now = Plot.replay(chest.load("plot-12"))
print(f"Now: {now.owner} owns {now.area} sao (version {now.version})")

# Time travel: replay only the deeds up to a given year.
then = Plot.replay([deed for deed in chest.load("plot-12") if deed.year <= 1930])
print(f"In 1930: {then.owner} owned {then.area} sao")

# A writer holding an old copy is caught by the version check.
stale = Plot.replay(chest.load("plot-12")[:2])
try:
    chest.append("plot-12", stale.version, stale.sell("Ong Nam", 1990))
except ValueError as error:
    print(f"rejected: {error}")

# Output:
# 1890: 10 sao granted to Ong Ca
# 1921: sold to Ong Hai
# 1950: 3 sao split off by Ong Hai
# 1987: inherited by Chi Ba
# Now: Chi Ba owns 7 sao (version 4)
# In 1930: Ong Hai owned 10 sao
# rejected: conflict: expected version 2, found 4
