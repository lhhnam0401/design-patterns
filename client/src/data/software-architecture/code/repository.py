from abc import ABC, abstractmethod


class Household:
    def __init__(self, household_id, hamlet, head, members=None):
        self.household_id = household_id
        self.hamlet = hamlet
        self.head = head
        self.members = list(members or [head])

    def add_member(self, name):
        if name in self.members:
            raise ValueError(f"{name} is already registered")
        self.members.append(name)


# The repository: households as a collection, in the domain's words.
class HouseholdRepository(ABC):
    @abstractmethod
    def get(self, household_id):
        ...

    @abstractmethod
    def save(self, household):
        ...

    @abstractmethod
    def find_by_hamlet(self, hamlet):
        ...


class InMemoryHouseholdRepository(HouseholdRepository):
    def __init__(self):
        self.households = {}

    def get(self, household_id):
        return self.households[household_id]

    def save(self, household):
        self.households[household.household_id] = household

    def find_by_hamlet(self, hamlet):
        return [h for h in self.households.values() if h.hamlet == hamlet]


# Keeps each household as one line of a register book: "id|hamlet|member,member".
# Turning lines into households and back happens here and nowhere else.
class LedgerBookRepository(HouseholdRepository):
    def __init__(self):
        self.rows = []

    def get(self, household_id):
        for row in self.rows:
            row_id, hamlet, members = row.split("|")
            if row_id == household_id:
                names = members.split(",")
                return Household(row_id, hamlet, names[0], names)
        raise KeyError(household_id)

    def save(self, household):
        row = f"{household.household_id}|{household.hamlet}|{','.join(household.members)}"
        ids = [existing.split("|")[0] for existing in self.rows]
        if household.household_id in ids:
            self.rows[ids.index(household.household_id)] = row
        else:
            self.rows.append(row)
        print(f"  book line: {row}")

    def find_by_hamlet(self, hamlet):
        return [self.get(row.split("|")[0]) for row in self.rows if row.split("|")[1] == hamlet]


# Business code sees only the repository interface.
class VillageOffice:
    def __init__(self, households):
        self.households = households

    def register_birth(self, household_id, name):
        household = self.households.get(household_id)
        household.add_member(name)
        self.households.save(household)
        return f"{name} entered in household {household_id} ({len(household.members)} people)"


for repository in (InMemoryHouseholdRepository(), LedgerBookRepository()):
    print(type(repository).__name__)
    repository.save(Household("D-01", "Dong", "Ong Ba"))
    repository.save(Household("T-07", "Tay", "Ba Nam", ["Ba Nam", "Chi Hoa"]))
    office = VillageOffice(repository)
    print(office.register_birth("T-07", "Be Na"))
    heads = ", ".join(h.head for h in repository.find_by_hamlet("Tay"))
    print(f"Tay hamlet: {heads}")

# Output:
# InMemoryHouseholdRepository
# Be Na entered in household T-07 (3 people)
# Tay hamlet: Ba Nam
# LedgerBookRepository
#   book line: D-01|Dong|Ong Ba
#   book line: T-07|Tay|Ba Nam,Chi Hoa
#   book line: T-07|Tay|Ba Nam,Chi Hoa,Be Na
# Be Na entered in household T-07 (3 people)
# Tay hamlet: Ba Nam
