class Replica:
    def __init__(self, name):
        self.name = name
        self.data = {}  # key → (value, version)
        self.up = True

    def put(self, key, value, version):
        if not self.up:
            return False
        stored = self.data.get(key)
        if stored is None or stored[1] < version:  # never let an older write overwrite a newer one
            self.data[key] = (value, version)
        return True

    def get(self, key):
        return self.data.get(key, (None, 0)) if self.up else None


class QuorumStore:
    """N replicas; a write needs W acknowledgements and a read waits for R answers."""

    def __init__(self, replicas, w):
        self.replicas = {replica.name: replica for replica in replicas}
        self.w = w
        self.version = 0

    def put(self, key, value):
        self.version += 1
        acks = [r.name for r in self.replicas.values() if r.put(key, value, self.version)]
        verdict = "thành công" if len(acks) >= self.w else "thất bại"
        print(f"GHI {key} = {value} (v{self.version}): {len(acks)}/{len(self.replicas)} xác nhận → {verdict}")

    def get(self, key, ask, r):
        answers = []  # (replica, (value, version)) from the first r replicas that answer
        for name in ask:
            answer = self.replicas[name].get(key)
            if answer is not None:
                answers.append((self.replicas[name], answer))
            if len(answers) == r:
                break
        value, version = max((answer for _, answer in answers), key=lambda a: a[1])
        stale = [replica for replica, answer in answers if answer[1] < version]
        for replica in stale:  # read repair: bring lagging replicas up to date
            replica.put(key, value, version)
        repaired = f", sửa bản cũ ở {', '.join(r.name for r in stale)}" if stale else ""
        asked = "+".join(replica.name for replica, _ in answers)
        print(f"ĐỌC {key} với R={r} từ {asked}: {value} (v{version}){repaired}")


a, b, c = Replica("A"), Replica("B"), Replica("C")
store = QuorumStore([a, b, c], w=2)

store.put("giỏ:an", "1 bánh chưng")
c.up = False  # replica C is down during the next write
store.put("giỏ:an", "2 bánh chưng")
c.up = True  # C is back, still holding version 1

store.get("giỏ:an", ask=["C"], r=1)  # R + W = 3 = N: no overlap guaranteed, so this can be stale
store.get("giỏ:an", ask=["C", "A"], r=2)  # R + W = 4 > N: always overlaps the latest write
store.get("giỏ:an", ask=["C"], r=1)  # read repair has already fixed C

# Output:
# GHI giỏ:an = 1 bánh chưng (v1): 3/3 xác nhận → thành công
# GHI giỏ:an = 2 bánh chưng (v2): 2/3 xác nhận → thành công
# ĐỌC giỏ:an với R=1 từ C: 1 bánh chưng (v1)
# ĐỌC giỏ:an với R=2 từ C+A: 2 bánh chưng (v2), sửa bản cũ ở C
# ĐỌC giỏ:an với R=1 từ C: 2 bánh chưng (v2)
