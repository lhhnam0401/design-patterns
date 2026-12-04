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


class HyperLogLog:
    """2^p registers; each keeps the longest run of leading zeros seen among the hashes routed to it."""

    def __init__(self, p):
        self.p = p
        self.m = 1 << p
        self.registers = [0] * self.m

    def add(self, item):
        h = stable_hash(item)
        index = h >> (32 - self.p)                 # first p bits choose the register
        rest = h & ((1 << (32 - self.p)) - 1)      # the other bits give the run of zeros
        rank = (32 - self.p) - rest.bit_length() + 1
        self.registers[index] = max(self.registers[index], rank)

    def estimate(self):
        alpha = 0.7213 / (1 + 1.079 / self.m)
        raw = alpha * self.m * self.m / sum(2.0 ** -r for r in self.registers)
        empty = self.registers.count(0)
        if raw <= 2.5 * self.m and empty:          # few items: count empty registers instead
            return self.m * math.log(self.m / empty)
        return raw


class CountMinSketch:
    """depth rows of width counters; an item adds 1 in one cell per row, and its count is the smallest."""

    def __init__(self, width, depth):
        self.width = width
        self.depth = depth
        self.rows = [[0] * width for _ in range(depth)]

    def cell(self, row, item):
        return stable_hash(f"{row}:{item}") % self.width

    def add(self, item):
        for row in range(self.depth):
            self.rows[row][self.cell(row, item)] += 1

    def count(self, item):
        return min(self.rows[row][self.cell(row, item)] for row in range(self.depth))


# 60,000 entries at the pagoda gate from 20,000 different pilgrims; 7919 shares no factor with 20,000.
visits = [f"pilgrim-{(i * 7919) % 20000}" for i in range(60000)]
hll = HyperLogLog(p=10)
for pilgrim in visits:
    hll.add(pilgrim)
estimate = int(hll.estimate() + 0.5)
error = abs(estimate - 20000) * 1000 // 20000
print(f"HyperLogLog, 1024 ô (1 KB): ước {estimate} khách, thật 20000, lệch {error // 10}.{error % 10}%")

# Offerings bought at 300 stalls; a cube makes low-numbered stalls sell far more.
sales = [f"stall-{((i * i) % 997) ** 3 * 300 // 997 ** 3}" for i in range(40000)]
exact = {}
for stall in sales:
    exact[stall] = exact.get(stall, 0) + 1
cms = CountMinSketch(width=256, depth=4)
for stall in sales:
    cms.add(stall)
print("Count-Min, 4 × 256 ô đếm:")
for stall in ["stall-0", "stall-2", "stall-94", "stall-150"]:
    print(f"  {stall}: ước {cms.count(stall)}, thật {exact.get(stall, 0)}")
over = sum(1 for stall in exact if cms.count(stall) < exact[stall])
print(f"Số quầy bị ước thấp hơn thật: {over}")

# Output:
# HyperLogLog, 1024 ô (1 KB): ước 20490 khách, thật 20000, lệch 2.4%
# Count-Min, 4 × 256 ô đếm:
#   stall-0: ước 6229, thật 6229
#   stall-2: ước 1203, thật 1123
#   stall-94: ước 321, thật 80
#   stall-150: ước 80, thật 80
# Số quầy bị ước thấp hơn thật: 0
