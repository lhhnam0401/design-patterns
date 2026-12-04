class Aborted(Exception):
    pass


class Store:
    """Multi-version store: every committed write adds a version stamped with the commit time."""

    def __init__(self, data):
        self.clock = 0
        self.versions = {key: [(0, value)] for key, value in data.items()}

    def latest(self, key):
        return self.versions[key][-1]


class Transaction:
    """Reads a snapshot taken at begin; checks for conflicts only when it commits."""

    def __init__(self, store, level):
        self.store = store
        self.level = level          # "read committed", "snapshot" or "serializable"
        self.snapshot = store.clock
        self.writes = {}
        self.reads = set()

    def read(self, key):
        if key in self.writes:
            return self.writes[key]
        self.reads.add(key)
        if self.level == "read committed":     # no snapshot: whatever is committed right now
            return self.store.latest(key)[1]
        return next(v for ts, v in reversed(self.store.versions[key]) if ts <= self.snapshot)

    def write(self, key, value):
        self.writes[key] = value

    def commit(self):
        changed = {k for k in self.store.versions if self.store.latest(k)[0] > self.snapshot}
        if self.level != "read committed" and changed & set(self.writes):
            raise Aborted("someone else wrote the same row first")
        if self.level == "serializable" and changed & self.reads:
            raise Aborted("a row I read has changed since")
        self.store.clock += 1
        for key, value in self.writes.items():
            self.store.versions[key].append((self.store.clock, value))


def interleave(store, level, first, second):
    """Both transactions read before either commits, as two examiners working at the same moment."""
    t1, t2 = Transaction(store, level), Transaction(store, level)
    first(t1)
    second(t2)
    outcomes = []
    for name, t, body in [("T1", t1, first), ("T2", t2, second)]:
        try:
            t.commit()
            outcomes.append(f"{name} ghi xong")
        except Aborted:
            retry = Transaction(store, level)   # start again from a fresh snapshot
            body(retry)
            retry.commit()
            outcomes.append(f"{name} bị hủy, chạy lại")
    return ", ".join(outcomes)


def add_point(t):
    t.write("score", t.read("score") + 1)


for level in ["read committed", "snapshot"]:
    store = Store({"score": 7})
    outcome = interleave(store, level, add_point, add_point)
    print(f"Hai giám khảo cùng cộng 1 điểm, mức {level}: {outcome}; điểm cuối = {store.latest('score')[1]}")


def leave(me):
    def body(t):
        on_duty = t.read("giam-thi-A") + t.read("giam-thi-B")
        if on_duty >= 2:            # at least one invigilator must stay in the row
            t.write(me, 0)
    return body


for level in ["snapshot", "serializable"]:
    store = Store({"giam-thi-A": 1, "giam-thi-B": 1})
    outcome = interleave(store, level, leave("giam-thi-A"), leave("giam-thi-B"))
    left = store.latest("giam-thi-A")[1] + store.latest("giam-thi-B")[1]
    print(f"Hai giám thị cùng xin ra ngoài, mức {level}: {outcome}; còn {left} người trông thi")

# Output:
# Hai giám khảo cùng cộng 1 điểm, mức read committed: T1 ghi xong, T2 ghi xong; điểm cuối = 8
# Hai giám khảo cùng cộng 1 điểm, mức snapshot: T1 ghi xong, T2 bị hủy, chạy lại; điểm cuối = 9
# Hai giám thị cùng xin ra ngoài, mức snapshot: T1 ghi xong, T2 ghi xong; còn 0 người trông thi
# Hai giám thị cùng xin ra ngoài, mức serializable: T1 ghi xong, T2 bị hủy, chạy lại; còn 1 người trông thi
