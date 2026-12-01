# A deliberately simplified Raft-style election: terms, one vote per node per term, and majorities.
# Real Raft also compares logs, sends heartbeats and replicates entries.


class Node:
    def __init__(self, name):
        self.name = name
        self.term = 0
        self.voted_for = {}  # term → candidate this node voted for

    def request_vote(self, candidate, term):
        if term < self.term:
            return False  # a candidate from an older term is ignored
        self.term = term
        if term in self.voted_for:
            return self.voted_for[term] == candidate  # only one vote per term
        self.voted_for[term] = candidate
        return True


class Cluster:
    def __init__(self, names):
        self.nodes = {name: Node(name) for name in names}
        self.majority = len(names) // 2 + 1
        self.reachable = {name: set(names) for name in names}

    def partition(self, *groups):
        for group in groups:
            for name in group:
                self.reachable[name] = set(group)

    def election(self, candidate):
        node = self.nodes[candidate]
        node.term += 1
        votes = [name for name in sorted(self.reachable[candidate])
                 if self.nodes[name].request_vote(candidate, node.term)]
        won = len(votes) >= self.majority
        verdict = "làm trưởng" if won else "không đủ đa số"
        print(f"Nhiệm kỳ {node.term}: {candidate} ứng cử, được {len(votes)}/{len(self.nodes)} phiếu "
              f"({', '.join(votes)}) → {verdict}")
        return won

    def write(self, leader, value):
        acks = len(self.reachable[leader])
        accepted = acks >= self.majority
        verdict = "ghi thành công" if accepted else "bị từ chối, không đủ đa số"
        print(f"{leader} ghi '{value}': {acks}/{len(self.nodes)} nút xác nhận → {verdict}")


village = Cluster(["A", "B", "C", "D", "E"])
village.election("C")  # C's timer runs out first
village.write("C", "thuế vụ mùa = 10%")

# The river floods: C and D are cut off from A, B and E.
village.partition(["C", "D"], ["A", "B", "E"])
village.election("A")  # the larger side elects a new leader in a newer term
village.write("C", "thuế vụ mùa = 12%")
village.write("A", "thuế vụ mùa = 11%")

# Output:
# Nhiệm kỳ 1: C ứng cử, được 5/5 phiếu (A, B, C, D, E) → làm trưởng
# C ghi 'thuế vụ mùa = 10%': 5/5 nút xác nhận → ghi thành công
# Nhiệm kỳ 2: A ứng cử, được 3/5 phiếu (A, B, E) → làm trưởng
# C ghi 'thuế vụ mùa = 12%': 2/5 nút xác nhận → bị từ chối, không đủ đa số
# A ghi 'thuế vụ mùa = 11%': 3/5 nút xác nhận → ghi thành công
