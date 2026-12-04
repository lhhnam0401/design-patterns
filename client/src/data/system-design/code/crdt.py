class GCounter:
    """Grow-only counter: each replica bumps only its own slot; merging takes the larger of each slot."""

    def __init__(self, replica):
        self.replica = replica
        self.slots = {}

    def increment(self, by=1):
        self.slots[self.replica] = self.slots.get(self.replica, 0) + by

    def merge(self, other):
        for name, count in other.slots.items():
            self.slots[name] = max(self.slots.get(name, 0), count)

    def value(self):
        return sum(self.slots.values())


class ORSet:
    """Observed-remove set: every add carries a unique tag; a remove deletes only the tags it has seen."""

    def __init__(self, replica):
        self.replica = replica
        self.counter = 0
        self.added = {}       # element -> tags
        self.removed = set()  # tags

    def add(self, element):
        self.counter += 1
        self.added.setdefault(element, set()).add(f"{self.replica}{self.counter}")

    def remove(self, element):
        self.removed |= self.added.get(element, set())

    def merge(self, other):
        for element, tags in other.added.items():
            self.added.setdefault(element, set()).update(tags)
        self.removed |= other.removed

    def elements(self):
        return sorted(e for e, tags in self.added.items() if tags - self.removed)


def copy_of(source, replica):
    clone = ORSet(replica)
    clone.merge(source)
    return clone


# Both villages start from the same three verses.
start = ORSet("start")
for verse in ["Bầu ơi thương lấy bí cùng", "Công cha như núi Thái Sơn", "Uống nước nhớ nguồn"]:
    start.add(verse)

dong, doai = copy_of(start, "dong"), copy_of(start, "doai")
dong.add("Nhiễu điều phủ lấy giá gương")         # làng Đông adds a verse
dong.remove("Uống nước nhớ nguồn")               # and drops one it thinks is a proverb, not a poem
doai.add("Uống nước nhớ nguồn")                  # làng Đoài, unaware, copies that verse again
doai.add("Ai ơi bưng bát cơm đầy")

ab = copy_of(dong, "x")
ab.merge(doai)
ba = copy_of(doai, "y")
ba.merge(dong)
same = "có" if ab.elements() == ba.elements() else "không"
print(f"Đông gộp Đoài và Đoài gộp Đông cho cùng kết quả: {same}")
for verse in ab.elements():
    print(f"  {verse}")

print("Câu “Uống nước nhớ nguồn” còn lại: lần chép của Đoài mang nhãn mới, Đông chưa từng thấy để xóa")

sung_dong, sung_doai = GCounter("dong"), GCounter("doai")
sung_dong.increment(3)
sung_doai.increment(5)
sung_dong.merge(sung_doai)
sung_dong.merge(sung_doai)   # a repeated merge changes nothing
print(f"Số buổi hát ví, gộp hai lần vẫn đúng: {sung_dong.value()}")

# Output:
# Đông gộp Đoài và Đoài gộp Đông cho cùng kết quả: có
#   Ai ơi bưng bát cơm đầy
#   Bầu ơi thương lấy bí cùng
#   Công cha như núi Thái Sơn
#   Nhiễu điều phủ lấy giá gương
#   Uống nước nhớ nguồn
# Câu “Uống nước nhớ nguồn” còn lại: lần chép của Đoài mang nhãn mới, Đông chưa từng thấy để xóa
# Số buổi hát ví, gộp hai lần vẫn đúng: 8
