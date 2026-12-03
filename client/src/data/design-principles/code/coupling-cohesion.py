from abc import ABC, abstractmethod


# Before: a grab-bag of helpers that reach into any household's data.
# Unrelated chores share one place (low cohesion), and every helper
# depends on the layout of every house (high coupling).
def pay_bills(house, amount):
    house["cash"] -= amount


def borrow_rice(borrower, lender, kg):
    lender["rice"] -= kg
    borrower["rice"] += kg


ba = {"name": "Ba's house", "rice": 2, "cash": 100}
tu = {"name": "Tu's house", "rice": 4, "cash": 80}
pay_bills(ba, 30)
borrow_rice(ba, tu, 5)
print(f"{tu['name']} has {tu['rice']}kg of rice")


# After: each household keeps its own kitchen (high cohesion)
# and neighbours meet through one narrow role (low coupling).
class Lender(ABC):
    @abstractmethod
    def lend(self, kg):
        ...


class Household(Lender):
    def __init__(self, name, rice):
        self.name = name
        self._rice = rice

    def cook(self, kg):
        used = min(kg, self._rice)
        self._rice -= used
        return f"{self.name} cooks {used}kg, {self._rice}kg left"

    def lend(self, kg):
        given = min(kg, self._rice)
        self._rice -= given
        return given

    def borrow_from(self, neighbour, kg):
        received = neighbour.lend(kg)
        self._rice += received
        return f"{self.name} borrowed {received}kg"


ba_house = Household("Ba's house", 2)
tu_house = Household("Tu's house", 4)
print(ba_house.borrow_from(tu_house, 5))
print(ba_house.cook(3))
print(tu_house.cook(1))

# Output:
# Tu's house has -1kg of rice
# Ba's house borrowed 4kg
# Ba's house cooks 3kg, 3kg left
# Tu's house cooks 0kg, 0kg left
