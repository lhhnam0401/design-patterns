# Before: one class cooks, keeps the books and words the receipt,
# so the cook, the bookkeeper and the customers can each force a change.
class AllInOneStall:
    def __init__(self):
        self.sales = []

    def serve(self, dish, size):
        broth = "beef broth" if dish == "tai" else "chicken broth"
        price = 45 if size == "large" else 35
        self.sales.append(price)
        return f"Pho {dish} ({size}) with {broth}: {price}k"


print(AllInOneStall().serve("tai", "large"))


# After: one class per reason to change; the stall only coordinates.
class Bowl:
    def __init__(self, dish, size, broth):
        self.dish = dish
        self.size = size
        self.broth = broth


class PhoCook:
    """Changes when the recipe changes."""

    def cook(self, dish, size):
        broth = "beef broth" if dish == "tai" else "chicken broth"
        return Bowl(dish, size, broth)


class Ledger:
    """Changes when the bookkeeper changes the price list or the accounts."""

    PRICES = {"small": 35, "large": 45}

    def __init__(self):
        self.sales = []

    def record(self, bowl):
        price = self.PRICES[bowl.size]
        self.sales.append(price)
        return price

    def total(self):
        return sum(self.sales)


class ReceiptPrinter:
    """Changes when customers want the receipt worded differently."""

    def format_receipt(self, bowl, price):
        return f"Pho {bowl.dish} ({bowl.size}) with {bowl.broth}: {price}k"


class PhoStall:
    def __init__(self, cook, ledger, printer):
        self.cook = cook
        self.ledger = ledger
        self.printer = printer

    def serve(self, dish, size):
        bowl = self.cook.cook(dish, size)
        price = self.ledger.record(bowl)
        return self.printer.format_receipt(bowl, price)


ledger = Ledger()
stall = PhoStall(PhoCook(), ledger, ReceiptPrinter())
print(stall.serve("tai", "large"))
print(stall.serve("ga", "small"))
print(f"Day's takings: {ledger.total()}k")

# Output:
# Pho tai (large) with beef broth: 45k
# Pho tai (large) with beef broth: 45k
# Pho ga (small) with chicken broth: 35k
# Day's takings: 80k
