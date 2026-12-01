from bisect import bisect_left


def stable_hash(text):
    """32-bit FNV-1a, then MurmurHash3's final mix so similar strings land far apart.
    Python's own hash() is randomised per process, so it cannot place keys on a shared ring."""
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


class HashRing:
    """Each server owns many points on the ring; a key belongs to the next point clockwise."""

    def __init__(self, servers, virtual_nodes):
        self.virtual_nodes = virtual_nodes
        self.points = []  # sorted (position, server)
        for server in servers:
            self.add(server)

    def add(self, server):
        for i in range(self.virtual_nodes):
            self.points.append((stable_hash(f"{server}#{i}"), server))
        self.points.sort()

    def owner(self, key):
        index = bisect_left(self.points, (stable_hash(key), ""))
        return self.points[index % len(self.points)][1]  # past the end: wrap around


def mod_n_owner(key, servers):
    return servers[stable_hash(key) % len(servers)]


def percent(part, whole):
    return int(part * 100 / whole + 0.5)


keys = [f"user-{n}" for n in range(1000)]
servers = ["A", "B", "C"]

ring = HashRing(servers, virtual_nodes=100)
before = {key: ring.owner(key) for key in keys}
spread = " ".join(f"{s}={sum(1 for k in keys if before[k] == s)}" for s in servers)
print(f"Vòng băm, 3 máy: {spread}")

ring.add("D")
moved = sum(1 for key in keys if ring.owner(key) != before[key])
print(f"Thêm máy D vào vòng: {moved}/1000 khóa đổi chỗ ({percent(moved, 1000)}%)")

grown = servers + ["D"]
moved_mod = sum(1 for key in keys if mod_n_owner(key, servers) != mod_n_owner(key, grown))
print(f"Chia lấy dư, 3 → 4 máy: {moved_mod}/1000 khóa đổi chỗ ({percent(moved_mod, 1000)}%)")

# Output:
# Vòng băm, 3 máy: A=346 B=325 C=329
# Thêm máy D vào vòng: 255/1000 khóa đổi chỗ (26%)
# Chia lấy dư, 3 → 4 máy: 745/1000 khóa đổi chỗ (75%)
