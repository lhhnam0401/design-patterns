EPOCH_MS = 1_704_067_200_000  # 2024-01-01 00:00 UTC: a custom epoch makes the 41 bits last longer
MACHINE_BITS = 10  # up to 1,024 machines
SEQUENCE_BITS = 12  # up to 4,096 IDs per machine per millisecond
MAX_SEQUENCE = (1 << SEQUENCE_BITS) - 1


class Snowflake:
    """64-bit IDs: 41 bits of milliseconds | 10 bits of machine | 12 bits of sequence."""

    def __init__(self, machine_id, clock):
        self.machine_id = machine_id
        self.clock = clock
        self.last_ms = -1
        self.sequence = 0

    def next_id(self):
        now = self.clock()
        if now < self.last_ms:
            raise RuntimeError("clock moved backwards: refusing to risk a duplicate")
        if now == self.last_ms:
            self.sequence = (self.sequence + 1) & MAX_SEQUENCE
            if self.sequence == 0:  # 4,096 IDs used in this millisecond: wait for the next one
                while now <= self.last_ms:
                    now = self.clock()
        else:
            self.sequence = 0
        self.last_ms = now
        return ((now - EPOCH_MS) << (MACHINE_BITS + SEQUENCE_BITS)) | (self.machine_id << SEQUENCE_BITS) | self.sequence


def decode(snowflake_id):
    return {
        "ms": snowflake_id >> (MACHINE_BITS + SEQUENCE_BITS),
        "machine": (snowflake_id >> SEQUENCE_BITS) & ((1 << MACHINE_BITS) - 1),
        "seq": snowflake_id & MAX_SEQUENCE,
    }


def fake_clock(times):
    """A clock that returns the given milliseconds in turn, so the output never changes."""
    ticks = iter(times)
    return lambda: next(ticks)


start = EPOCH_MS + 31_536_000_000  # exactly 365 days after the epoch
village_7 = Snowflake(machine_id=7, clock=fake_clock([start, start, start, start + 1]))
village_12 = Snowflake(machine_id=12, clock=fake_clock([start]))

ids = [village_7.next_id() for _ in range(4)] + [village_12.next_id()]
for snowflake_id in ids:
    parts = decode(snowflake_id)
    print(f"{snowflake_id}  ← ms {parts['ms']}, máy {parts['machine']}, thứ tự {parts['seq']}")

unique = "có" if len(set(ids)) == len(ids) else "không"
ordered = "có" if ids[:4] == sorted(ids[:4]) else "không"
print(f"Không trùng nhau: {unique}; tăng dần trên máy 7: {ordered}")
print(f"41 bit mili giây dùng được khoảng {(1 << 41) // 31_536_000_000} năm")

# Output:
# 132271570944028672  ← ms 31536000000, máy 7, thứ tự 0
# 132271570944028673  ← ms 31536000000, máy 7, thứ tự 1
# 132271570944028674  ← ms 31536000000, máy 7, thứ tự 2
# 132271570948222976  ← ms 31536000001, máy 7, thứ tự 0
# 132271570944049152  ← ms 31536000000, máy 12, thứ tự 0
# Không trùng nhau: có; tăng dần trên máy 7: có
# 41 bit mili giây dùng được khoảng 69 năm
