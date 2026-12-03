from dataclasses import dataclass


@dataclass(frozen=True)
class Buffalo:
    name: str
    age: int
    chest: int
    horns: str
    colour: str


# A specification: one business rule, usable in memory and as a query.
class Specification:
    def is_satisfied_by(self, buffalo):
        raise NotImplementedError

    def to_sql(self):
        raise NotImplementedError

    def and_also(self, other):
        return AndSpecification(self, other)

    def or_else(self, other):
        return OrSpecification(self, other)

    def negated(self):
        return NotSpecification(self)


class AndSpecification(Specification):
    def __init__(self, left, right):
        self.left, self.right = left, right

    def is_satisfied_by(self, buffalo):
        return self.left.is_satisfied_by(buffalo) and self.right.is_satisfied_by(buffalo)

    def to_sql(self):
        return f"({self.left.to_sql()} AND {self.right.to_sql()})"


class OrSpecification(Specification):
    def __init__(self, left, right):
        self.left, self.right = left, right

    def is_satisfied_by(self, buffalo):
        return self.left.is_satisfied_by(buffalo) or self.right.is_satisfied_by(buffalo)

    def to_sql(self):
        return f"({self.left.to_sql()} OR {self.right.to_sql()})"


class NotSpecification(Specification):
    def __init__(self, inner):
        self.inner = inner

    def is_satisfied_by(self, buffalo):
        return not self.inner.is_satisfied_by(buffalo)

    def to_sql(self):
        return f"NOT {self.inner.to_sql()}"


# Leaf rules, named in the breeders' own words.
class ChestAtLeast(Specification):
    def __init__(self, cm):
        self.cm = cm

    def is_satisfied_by(self, buffalo):
        return buffalo.chest >= self.cm

    def to_sql(self):
        return f"chest >= {self.cm}"


class AgeBetween(Specification):
    def __init__(self, low, high):
        self.low, self.high = low, high

    def is_satisfied_by(self, buffalo):
        return self.low <= buffalo.age <= self.high

    def to_sql(self):
        return f"age BETWEEN {self.low} AND {self.high}"


class HornsAre(Specification):
    def __init__(self, shape):
        self.shape = shape

    def is_satisfied_by(self, buffalo):
        return buffalo.horns == self.shape

    def to_sql(self):
        return f"horns = '{self.shape}'"


class ColourIs(Specification):
    def __init__(self, colour):
        self.colour = colour

    def is_satisfied_by(self, buffalo):
        return buffalo.colour == self.colour

    def to_sql(self):
        return f"colour = '{self.colour}'"


strong = ChestAtLeast(140).and_also(AgeBetween(4, 8))
good_horns = HornsAre("crescent").or_else(ChestAtLeast(150))
fighter = strong.and_also(good_horns).and_also(ColourIs("white").negated())

herd = [
    Buffalo("Ong Hien", 6, 145, "crescent", "black"),
    Buffalo("Ong Sam", 7, 155, "straight", "black"),
    Buffalo("Ong Bac", 5, 148, "crescent", "white"),
    Buffalo("Ong Non", 3, 142, "crescent", "black"),
    Buffalo("Ong Gay", 6, 141, "straight", "black"),
]
for buffalo in herd:
    verdict = "chosen" if fighter.is_satisfied_by(buffalo) else "not chosen"
    print(f"{buffalo.name}: {verdict}")

# The same rule, reused to search the breeders' records.
print(f"WHERE {fighter.to_sql()}")

# Output:
# Ong Hien: chosen
# Ong Sam: chosen
# Ong Bac: not chosen
# Ong Non: not chosen
# Ong Gay: not chosen
# WHERE (((chest >= 140 AND age BETWEEN 4 AND 8) AND (horns = 'crescent' OR chest >= 150)) AND NOT colour = 'white')
