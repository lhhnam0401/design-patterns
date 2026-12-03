from dataclasses import dataclass


@dataclass
class StockItem:
    sku: str
    quantity: int


@dataclass(frozen=True)
class Sale:
    sale_id: str
    sku: str
    quantity: int


# Stand-in for a real database: applies a list of statements in one transaction.
class Database:
    def __init__(self, stock):
        self.stock = dict(stock)
        self.sales = []

    def load(self, sku):
        return StockItem(sku, self.stock[sku])

    def execute(self, statements):
        print("  BEGIN")
        for kind, record in statements:
            if kind == "insert":
                self.sales.append(record)
                print(f"  INSERT sale {record.sale_id} {record.sku} x{record.quantity}")
            else:
                self.stock[record.sku] = record.quantity
                print(f"  UPDATE stock {record.sku} = {record.quantity}")
        print("  COMMIT")


# The unit of work: remembers what changed, and writes it all once at the end.
class UnitOfWork:
    def __init__(self, database):
        self.database = database
        self.loaded = {}
        self.new = []
        self.dirty = {}

    def get(self, sku):
        if sku not in self.loaded:
            self.loaded[sku] = self.database.load(sku)
        return self.loaded[sku]

    def register_new(self, record):
        self.new.append(record)

    def register_dirty(self, item):
        self.dirty[item.sku] = item

    def commit(self):
        statements = [("insert", record) for record in self.new]
        statements += [("update", item) for item in self.dirty.values()]
        self.database.execute(statements)


def sell(uow, sale_id, sku, quantity):
    item = uow.get(sku)
    if quantity > item.quantity:
        raise ValueError(f"only {item.quantity} {sku} left")
    item.quantity -= quantity
    uow.register_dirty(item)
    uow.register_new(Sale(sale_id, sku, quantity))


db = Database({"rice": 50, "fish": 10})

print("basket 1:")
uow = UnitOfWork(db)
sell(uow, "S1", "rice", 5)
sell(uow, "S2", "rice", 3)
sell(uow, "S3", "fish", 2)
uow.commit()

print("basket 2:")
uow = UnitOfWork(db)
try:
    sell(uow, "S4", "rice", 2)
    sell(uow, "S5", "fish", 9)
    uow.commit()
except ValueError as error:
    print(f"  refused: {error}; nothing was written")

print(f"stock now: rice {db.stock['rice']}, fish {db.stock['fish']}, {len(db.sales)} sales")

# Output:
# basket 1:
#   BEGIN
#   INSERT sale S1 rice x5
#   INSERT sale S2 rice x3
#   INSERT sale S3 fish x2
#   UPDATE stock rice = 42
#   UPDATE stock fish = 8
#   COMMIT
# basket 2:
#   refused: only 8 fish left; nothing was written
# stock now: rice 42, fish 8, 3 sales
