from collections import OrderedDict


class Database:
    """The slow source of truth (the market). Every read is counted."""

    def __init__(self, rows):
        self.rows = dict(rows)
        self.reads = 0

    def get(self, key):
        self.reads += 1
        return self.rows.get(key)


class LRUCache:
    """Holds at most `capacity` entries and drops the least recently used one (the cupboard)."""

    def __init__(self, capacity):
        self.capacity = capacity
        self.entries = OrderedDict()

    def get(self, key):
        if key not in self.entries:
            return None
        self.entries.move_to_end(key)  # now the most recently used
        return self.entries[key]

    def put(self, key, value):
        self.entries[key] = value
        self.entries.move_to_end(key)
        if len(self.entries) > self.capacity:
            oldest, _ = self.entries.popitem(last=False)
            print(f"→ bỏ khỏi chạn: {oldest}")

    def delete(self, key):
        self.entries.pop(key, None)


class Kitchen:
    """Cache-aside: look in the cupboard first, go to the market only on a miss."""

    def __init__(self, cache, market):
        self.cache = cache
        self.market = market
        self.hits = 0
        self.misses = 0

    def fetch(self, item):
        value = self.cache.get(item)
        if value is not None:
            self.hits += 1
            print(f"{item}: có sẵn trong chạn ({value})")
            return value
        self.misses += 1
        value = self.market.get(item)
        print(f"{item}: phải đi chợ ({value})")
        self.cache.put(item, value)
        return value

    def update_price(self, item, value):
        self.market.rows[item] = value  # write the source of truth first
        self.cache.delete(item)  # then drop the stale copy
        print(f"Giá {item} đổi: bỏ bản cũ trong chạn")


market = Database({"nước mắm": "45.000đ", "gạo": "18.000đ", "trứng": "3.500đ"})
kitchen = Kitchen(LRUCache(capacity=2), market)

for item in ["nước mắm", "gạo", "nước mắm", "trứng", "nước mắm"]:
    kitchen.fetch(item)

kitchen.update_price("nước mắm", "48.000đ")
kitchen.fetch("nước mắm")

print(f"Trúng: {kitchen.hits}, trượt: {kitchen.misses}, lượt đi chợ: {market.reads}")

# Output:
# nước mắm: phải đi chợ (45.000đ)
# gạo: phải đi chợ (18.000đ)
# nước mắm: có sẵn trong chạn (45.000đ)
# trứng: phải đi chợ (3.500đ)
# → bỏ khỏi chạn: gạo
# nước mắm: có sẵn trong chạn (45.000đ)
# Giá nước mắm đổi: bỏ bản cũ trong chạn
# nước mắm: phải đi chợ (48.000đ)
# Trúng: 2, trượt: 4, lượt đi chợ: 4
