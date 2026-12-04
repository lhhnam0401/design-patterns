class Random:
    """A tiny linear congruential generator, so Python and TypeScript draw the same numbers."""

    def __init__(self, seed):
        self.state = seed

    def below(self, n):
        self.state = (self.state * 1664525 + 1013904223) & 0xFFFFFFFF
        return (self.state >> 8) % n


def spread_rumour(nodes, fanout, rng):
    """Each round, every node that knows the news tells `fanout` random peers."""
    informed = {0}
    rounds = []
    while len(informed) < nodes:
        for _ in range(len(informed) * fanout):   # counted before anyone new can speak
            informed.add(rng.below(nodes))
        rounds.append(len(informed))
    return rounds


class Member:
    """Keeps a heartbeat counter for every peer, and when each counter last went up."""

    def __init__(self, name, everyone):
        self.name = name
        self.heartbeats = {peer: 0 for peer in everyone}
        self.updated = {peer: 0 for peer in everyone}

    def beat(self, now):
        self.heartbeats[self.name] += 1
        self.updated[self.name] = now

    def merge(self, table, now):
        for peer, beat in table.items():
            if beat > self.heartbeats[peer]:
                self.heartbeats[peer] = beat
                self.updated[peer] = now

    def dead(self, now, timeout):
        return [p for p in self.heartbeats if now - self.updated[p] > timeout]


rng = Random(2024)
rounds = spread_rumour(64, fanout=1, rng=rng)
print(f"Tin lành lan tới 64 nhà sau {len(rounds)} vòng: {rounds}")

names = [f"n{i}" for i in range(8)]
members = {name: Member(name, names) for name in names}
crashed, timeout = "n3", 6
first_suspicion = None
for now in range(1, 25):
    for name, member in members.items():
        if name == crashed and now > 4:      # n3 falls silent after round 4
            continue
        member.beat(now)
        peer = names[rng.below(len(names))]
        if peer != name and not (peer == crashed and now > 4):
            members[peer].merge(member.heartbeats, now)
    alive = [m for n, m in members.items() if n != crashed]
    verdicts = [m.dead(now, timeout) for m in alive]
    if all(v == [crashed] for v in verdicts):
        print(f"Vòng {now}: mọi nút còn sống đều coi {crashed} đã chết, không nút nào bị nghi oan")
        break
    if first_suspicion is None and any(verdicts):
        first_suspicion = now
        suspects = sorted({p for v in verdicts for p in v})
        print(f"Vòng {now}: nút đầu tiên nghi {suspects} đã chết (n3 im lặng từ vòng 5, ngưỡng {timeout} vòng)")

# Output:
# Tin lành lan tới 64 nhà sau 11 vòng: [2, 4, 8, 16, 25, 34, 49, 58, 62, 63, 64]
# Vòng 11: nút đầu tiên nghi ['n3'] đã chết (n3 im lặng từ vòng 5, ngưỡng 6 vòng)
# Vòng 15: mọi nút còn sống đều coi n3 đã chết, không nút nào bị nghi oan
