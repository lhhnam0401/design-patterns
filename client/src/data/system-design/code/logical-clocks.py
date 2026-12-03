class LamportClock:
    """One counter: tick on every event, and jump past any timestamp that arrives in a letter."""

    def __init__(self):
        self.time = 0

    def tick(self):
        self.time += 1
        return self.time

    def receive(self, stamp):
        self.time = max(self.time, stamp) + 1
        return self.time


class VectorClock:
    """One counter per writer. Comparing two vectors tells "before", "after" or "concurrent"."""

    def __init__(self, me, everyone):
        self.me = me
        self.counts = {name: 0 for name in everyone}

    def tick(self):
        self.counts[self.me] += 1
        return dict(self.counts)

    def receive(self, stamp):
        for name, count in stamp.items():
            self.counts[name] = max(self.counts[name], count)
        return self.tick()


def compare(a, b):
    if a == b:
        return "giống nhau"
    if all(a[k] <= b[k] for k in a):
        return "xảy ra trước"
    if all(a[k] >= b[k] for k in a):
        return "xảy ra sau"
    return "đồng thời: phải hỏi lại người viết"


def show(stamp):
    return "[" + " ".join(f"{name}={count}" for name, count in stamp.items()) + "]"


# Lamport: mother in Hà Nội writes twice, the son in Sài Gòn replies after reading the second letter.
mother, son = LamportClock(), LamportClock()
first = mother.tick()
second = mother.tick()
diary = son.tick()                       # the son writes in his diary meanwhile
reply = son.receive(second)
print(f"Lamport: thư 1 = {first}, thư 2 = {second}, thư trả lời = {reply}")
print(f"Nhật ký của con = {diary} < thư 2 = {second}, dù hai việc chẳng liên quan: Lamport không thấy được")

# Vector clocks: who decides the date of the family's death anniversary?
people = ["me", "anh", "chi"]
me, anh, chi = (VectorClock(p, people) for p in people)
proposal = me.tick()                     # mother proposes the 12th
seen_by_anh = anh.receive(proposal)      # the brother reads it and agrees: the 12th
chi.receive(proposal)
from_chi = chi.tick()                    # the sister, not having seen his letter, asks for the 14th
print(f"Thư của mẹ {show(proposal)}, của anh {show(seen_by_anh)}, của chị {show(from_chi)}")
print(f"Mẹ so với anh: {compare(proposal, seen_by_anh)}")
print(f"Anh so với chị: {compare(seen_by_anh, from_chi)}")

me.receive(seen_by_anh)
merged = me.receive(from_chi)
print(f"Mẹ đọc cả hai rồi chốt ngày: {show(merged)}; thư của chị so với lời chốt: {compare(from_chi, merged)}")

# Output:
# Lamport: thư 1 = 1, thư 2 = 2, thư trả lời = 3
# Nhật ký của con = 1 < thư 2 = 2, dù hai việc chẳng liên quan: Lamport không thấy được
# Thư của mẹ [me=1 anh=0 chi=0], của anh [me=1 anh=1 chi=0], của chị [me=1 anh=0 chi=2]
# Mẹ so với anh: xảy ra trước
# Anh so với chị: đồng thời: phải hỏi lại người viết
# Mẹ đọc cả hai rồi chốt ngày: [me=3 anh=1 chi=2]; thư của chị so với lời chốt: xảy ra trước
