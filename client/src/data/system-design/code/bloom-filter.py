import math


def stable_hash(text):
    """32-bit FNV-1a, then MurmurHash3's final mix. Python's own hash() changes per process."""
    h = 2166136261
    for char in text:
        h ^= ord(char)
        h = (h * 16777619) & 0xFFFFFFFF
    h ^= h >> 16
    h = (h * 0x85EBCA6B) & 0xFFFFFFFF
    h ^= h >> 13
    h = (h * 0xC2B2AE35) & 0xFFFFFFFF
    h ^= h >> 16
    return h


class BloomFilter:
    """m bits and k hash positions per item. A 0 at any position means "never added"."""

    def __init__(self, bits, hashes):
        self.bits = bits
        self.hashes = hashes
        self.array = bytearray((bits + 7) // 8)

    def positions(self, item):
        # Double hashing: two base hashes give all k positions.
        h1 = stable_hash(item)
        h2 = stable_hash(item + "!") | 1
        return [(h1 + i * h2) % self.bits for i in range(self.hashes)]

    def add(self, item):
        for p in self.positions(item):
            self.array[p // 8] |= 1 << (p % 8)

    def might_contain(self, item):
        return all(self.array[p // 8] & (1 << (p % 8)) for p in self.positions(item))


def optimal(n, false_positive_rate):
    bits = math.ceil(-n * math.log(false_positive_rate) / math.log(2) ** 2)
    hashes = round(bits / n * math.log(2))
    return bits, hashes


bits, hashes = optimal(1000, 0.01)
gate = BloomFilter(bits, hashes)
for n in range(1000):
    gate.add(f"villager-{n}")

print(f"Bảng {bits} vạch ({len(gate.array)} byte), {hashes} nhát khắc cho mỗi người, đã ghi 1000 dân làng")
for name in ["villager-42", "villager-999", "stranger-7"]:
    answer = "có lẽ đã qua cổng" if gate.might_contain(name) else "chắc chắn chưa qua cổng"
    print(f"  {name}: {answer}")

missed = sum(1 for n in range(1000) if not gate.might_contain(f"villager-{n}"))
wrong = sum(1 for n in range(10000) if gate.might_contain(f"stranger-{n}"))
print(f"Dân làng bị bỏ sót: {missed}/1000")
print(f"Người lạ bị nhận nhầm: {wrong}/10000 ({wrong / 100:.2f}%, lý thuyết 1.00%)")

# Output:
# Bảng 9586 vạch (1199 byte), 7 nhát khắc cho mỗi người, đã ghi 1000 dân làng
#   villager-42: có lẽ đã qua cổng
#   villager-999: có lẽ đã qua cổng
#   stranger-7: chắc chắn chưa qua cổng
# Dân làng bị bỏ sót: 0/1000
# Người lạ bị nhận nhầm: 93/10000 (0.93%, lý thuyết 1.00%)
