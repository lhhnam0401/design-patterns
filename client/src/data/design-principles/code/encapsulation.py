# Before: the recipe and the stock lie open on the counter.
# Anyone can copy the recipe, and anyone can sell cakes that were never baked.
class OpenKitchen:
    def __init__(self):
        self.recipe = ["toast the young rice", "cook the mung beans", "wrap in lotus leaf"]
        self.stock = 0


shop = OpenKitchen()
print(f"Recipe on the counter: {', '.join(shop.recipe)}")
shop.stock -= 5
print(f"Stock after a careless sale: {shop.stock}")


# After: the bakery keeps its recipe and stock inside and guards the rules.
class FamilyBakery:
    CAKES_PER_BATCH = 10

    def __init__(self):
        self._recipe = ["toast the young rice", "cook the mung beans", "wrap in lotus leaf"]
        self._stock = 0

    def bake(self, batches):
        made = batches * self.CAKES_PER_BATCH
        self._stock += made
        return f"Baked {made} cakes ({len(self._recipe)} secret steps)"

    def sell(self, count):
        if count > self._stock:
            return f"Only {self._stock} cakes left"
        self._stock -= count
        return f"Sold {count} cakes"

    def in_stock(self):
        return self._stock


bakery = FamilyBakery()
print(bakery.bake(2))
print(bakery.sell(5))
print(bakery.sell(30))
print(f"In stock: {bakery.in_stock()}")

# Output:
# Recipe on the counter: toast the young rice, cook the mung beans, wrap in lotus leaf
# Stock after a careless sale: -5
# Baked 20 cakes (3 secret steps)
# Sold 5 cakes
# Only 15 cakes left
# In stock: 15
