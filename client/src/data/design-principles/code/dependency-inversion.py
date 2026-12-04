from abc import ABC, abstractmethod


# Before: the feast (high-level policy) builds one particular kitchen
# and calls its private habits, so the policy depends on the detail.
class HouseholdKitchen:
    def wrap_her_way(self, filling):
        return f"{filling} cake, wrapped grandma's way"


class OldTetFeast:
    def __init__(self):
        self.kitchen = HouseholdKitchen()

    def prepare(self, fillings):
        return [self.kitchen.wrap_her_way(filling) for filling in fillings]


for cake in OldTetFeast().prepare(["pork and mung bean"]):
    print(cake)


# After: the feast owns the mould (CakeMaker); kitchens depend on it too.
class CakeMaker(ABC):
    """Defined by the feast, beside it: the mould every kitchen packs into."""

    @abstractmethod
    def pack_cake(self, filling):
        ...


class TetFeast:
    def __init__(self, maker):
        self.maker = maker

    def prepare(self, fillings):
        return [self.maker.pack_cake(filling) for filling in fillings]


class FamilyKitchen(CakeMaker):
    def pack_cake(self, filling):
        return f"{filling} cake, packed in the family mould"


class VillageBakery(CakeMaker):
    def pack_cake(self, filling):
        return f"{filling} cake, packed at the village bakery in the same mould"


for maker in [FamilyKitchen(), VillageBakery()]:
    for cake in TetFeast(maker).prepare(["pork and mung bean"]):
        print(cake)

# Output:
# pork and mung bean cake, wrapped grandma's way
# pork and mung bean cake, packed in the family mould
# pork and mung bean cake, packed at the village bakery in the same mould
