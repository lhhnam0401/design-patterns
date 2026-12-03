def stable_hash(text):
    """32-bit FNV-1a, then MurmurHash3's final mix. A real system would use SHA-256."""
    h = 2166136261
    for char in text:
        h ^= ord(char)
        h = (h * 16777619) & 0xFFFFFFFF
    h ^= h >> 16
    h = (h * 0x85EBCA6B) & 0xFFFFFFFF
    h ^= h >> 13
    h = (h * 0xC2B2AE35) & 0xFFFFFFFF
    h ^= h >> 16
    return f"{h:08x}"


class MerkleTree:
    """levels[0] holds the leaf hashes; each level above hashes pairs from the level below."""

    def __init__(self, blocks):
        self.levels = [[stable_hash(block) for block in blocks]]
        while len(self.levels[-1]) > 1:
            below = self.levels[-1]
            self.levels.append([stable_hash(below[i] + below[i + 1]) for i in range(0, len(below), 2)])

    def root(self):
        return self.levels[-1][0]


def differing_blocks(a, b):
    """Walk down from the root, opening only the branches whose hashes disagree."""
    compared = 0
    suspects = [0]
    for level in range(len(a.levels) - 1, -1, -1):
        mismatched = []
        for index in suspects:
            compared += 1
            if a.levels[level][index] != b.levels[level][index]:
                mismatched.append(index)
        if level == 0:
            return mismatched, compared
        suspects = [child for index in mismatched for child in (2 * index, 2 * index + 1)]


# The district register and a commune's copy: 64 hamlets, households per hamlet.
district = [f"hamlet-{n}:households={40 + n}" for n in range(64)]
commune = list(district)
commune[5] = "hamlet-5:households=46"     # one birth recorded only in the commune
commune[41] = "hamlet-41:households=80"   # one family moved away

a, b = MerkleTree(district), MerkleTree(commune)
print(f"Gốc sổ huyện: {a.root()}  gốc sổ xã: {b.root()}")
blocks, compared = differing_blocks(a, b)
print(f"Thôn lệch: {blocks}, sau {compared} lần so mã băm (so từng thôn: 64)")

same, compared = differing_blocks(a, MerkleTree(list(district)))
print(f"Hai sổ khớp nhau: thôn lệch {same}, chỉ cần {compared} lần so")

# Output:
# Gốc sổ huyện: c565b42e  gốc sổ xã: 21b3240b
# Thôn lệch: [5, 41], sau 23 lần so mã băm (so từng thôn: 64)
# Hai sổ khớp nhau: thôn lệch [], chỉ cần 1 lần so
