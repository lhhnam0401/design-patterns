from dataclasses import dataclass


# Inside the aggregate. Outside code never holds a Dish it could change.
@dataclass(frozen=True)
class Dish:
    name: str
    price: int


# The aggregate root: the only way in, and the keeper of the rules.
class FeastTray:
    MIN_DISHES = 4

    def __init__(self, tray_id, budget):
        self.tray_id = tray_id
        self.budget = budget
        self._dishes = []
        self.served = False

    @property
    def dishes(self):
        return tuple(self._dishes)

    def total(self):
        return sum(dish.price for dish in self._dishes)

    def add_dish(self, name, price):
        if self.served:
            return "refused: tray already served"
        if self.total() + price > self.budget:
            return f"refused: would cost {self.total() + price}k, budget is {self.budget}k"
        self._dishes.append(Dish(name, price))
        return "ok"

    def serve(self):
        if len(self._dishes) < self.MIN_DISHES:
            return f"refused: a feast tray needs at least {self.MIN_DISHES} dishes"
        self.served = True
        return f"tray {self.tray_id} served: {len(self._dishes)} dishes, {self.total()}k"


# One repository per aggregate: whole trays in, whole trays out.
class TrayRepository:
    def __init__(self):
        self._trays = {}

    def save(self, tray):
        self._trays[tray.tray_id] = tray

    def get(self, tray_id):
        return self._trays[tray_id]


trays = TrayRepository()
tray = FeastTray("T-1", 600)
for name, price in [("boiled chicken", 250), ("sticky rice", 80), ("spring rolls", 150), ("pork roll", 200), ("bamboo soup", 100)]:
    print(f"add {name} {price}k -> {tray.add_dish(name, price)}")
trays.save(tray)

small = FeastTray("T-2", 600)
small.add_dish("sticky rice", 80)
print(small.serve())

loaded = trays.get("T-1")
print(loaded.serve())
print(f"add fruit 50k -> {loaded.add_dish('fruit', 50)}")
print(f"on the tray: {', '.join(dish.name for dish in loaded.dishes)}")

# Output:
# add boiled chicken 250k -> ok
# add sticky rice 80k -> ok
# add spring rolls 150k -> ok
# add pork roll 200k -> refused: would cost 680k, budget is 600k
# add bamboo soup 100k -> ok
# refused: a feast tray needs at least 4 dishes
# tray T-1 served: 4 dishes, 580k
# add fruit 50k -> refused: tray already served
# on the tray: boiled chicken, sticky rice, spring rolls, bamboo soup
