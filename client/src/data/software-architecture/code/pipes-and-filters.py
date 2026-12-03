from dataclasses import dataclass, replace


@dataclass(frozen=True)
class Batch:
    name: str
    kilos: int
    stage: str = "bark"
    sheets: int = 0


# The source: pours bundles of dó bark into the first pipe, one at a time.
def bundles(stock):
    for name, kilos in stock:
        print(f"take bundle {name}")
        yield Batch(name, kilos)


# Filters: each reads batches from one pipe and yields them into the next.
# None of them knows which filter comes before or after it.
def soak(batches):
    for batch in batches:
        yield replace(batch, stage="soaked bark")


def pound(batches):
    for batch in batches:
        yield replace(batch, stage="pulp")


def at_least(kilos):
    def keep(batches):
        for batch in batches:
            if batch.kilos >= kilos:
                yield batch
            else:
                print(f"  {batch.name}: only {batch.kilos} kg of pulp, set aside")
    return keep


def scoop(sheets_per_kilo):
    def make_sheets(batches):
        for batch in batches:
            yield replace(batch, stage="wet sheets", sheets=batch.kilos * sheets_per_kilo)
    return make_sheets


def dry(batches):
    for batch in batches:
        yield replace(batch, stage="dry paper")


def dye(colour):
    def colour_sheets(batches):
        for batch in batches:
            yield replace(batch, stage=f"{batch.stage}, {colour}")
    return colour_sheets


# The pipeline only connects the pipes; it holds no papermaking knowledge.
def pipeline(source, *filters):
    stream = source
    for step in filters:
        stream = step(stream)
    return stream


stock = [("A", 3), ("B", 1), ("C", 5)]
for batch in pipeline(bundles(stock), soak, pound, at_least(2), scoop(4), dry):
    print(f"  {batch.name}: {batch.sheets} sheets of {batch.stage}")

# A new filter slots in without touching the others.
print("with a dye filter added:")
for batch in pipeline(bundles(stock[:1]), soak, pound, scoop(4), dry, dye("indigo")):
    print(f"  {batch.name}: {batch.sheets} sheets of {batch.stage}")

# Output:
# take bundle A
#   A: 12 sheets of dry paper
# take bundle B
#   B: only 1 kg of pulp, set aside
# take bundle C
#   C: 20 sheets of dry paper
# with a dye filter added:
# take bundle A
#   A: 12 sheets of dry paper, indigo
