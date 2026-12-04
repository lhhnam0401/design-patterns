from bisect import bisect_left, insort


class Leaderboard:
    """A sorted set: entries ordered by score (high first), then by who reached it first."""

    def __init__(self):
        self.entries = []   # sorted (-score, reached_at, team)
        self.current = {}   # team -> its entry
        self.clock = 0

    def add(self, team, points):
        self.clock += 1
        old = self.current.get(team)
        score = points
        if old:
            self.entries.pop(bisect_left(self.entries, old))
            score += -old[0]
        entry = (-score, self.clock, team)
        insort(self.entries, entry)
        self.current[team] = entry
        return score

    def rank(self, team):
        return bisect_left(self.entries, self.current[team]) + 1

    def top(self, n):
        return [(team, -neg) for neg, _, team in self.entries[:n]]


class BucketedRanks:
    """Rank by score range: count teams in higher buckets, then search only inside one bucket."""

    def __init__(self, width):
        self.width = width
        self.buckets = {}   # bucket -> sorted scores, high first, stored negated

    def add(self, score):
        insort(self.buckets.setdefault(score // self.width, []), -score)

    def remove(self, score):
        bucket = self.buckets[score // self.width]
        bucket.pop(bisect_left(bucket, -score))

    def rank(self, score):
        higher = sum(len(b) for k, b in self.buckets.items() if k > score // self.width)
        return higher + bisect_left(self.buckets[score // self.width], -score) + 1


board = Leaderboard()
buckets = BucketedRanks(width=100)
villages = ["Đông Xá", "Thôn Đoài", "Kim Liên", "Bát Tràng", "Phù Đổng", "Thổ Hà", "Vạn Phúc", "Chèm"]
seed = 7
for lap in range(1, 6):
    for team in villages:
        seed = (seed * 1664525 + 1013904223) & 0xFFFFFFFF   # same draws in both languages
        old = board.current.get(team)
        if old:
            buckets.remove(-old[0])
        buckets.add(board.add(team, 20 + (seed >> 8) % 41))
    leader, score = board.top(1)[0]
    print(f"Hết vòng {lap}: dẫn đầu {leader} ({score} điểm)")

print("Ba thuyền đầu:", ", ".join(f"{team} {score}" for team, score in board.top(3)))
me = "Kim Liên"
print(f"{me} đứng hạng {board.rank(me)}; tính theo khoảng điểm: hạng {buckets.rank(-board.current[me][0])}")
i = board.rank(me) - 1
for neg, _, team in board.entries[i - 1:i + 2]:
    print(f"  hạng {board.rank(team)}: {team} {-neg}")

# Output:
# Hết vòng 1: dẫn đầu Thổ Hà (59 điểm)
# Hết vòng 2: dẫn đầu Vạn Phúc (89 điểm)
# Hết vòng 3: dẫn đầu Thổ Hà (141 điểm)
# Hết vòng 4: dẫn đầu Thôn Đoài (184 điểm)
# Hết vòng 5: dẫn đầu Vạn Phúc (230 điểm)
# Ba thuyền đầu: Vạn Phúc 230, Thổ Hà 228, Thôn Đoài 221
# Kim Liên đứng hạng 5; tính theo khoảng điểm: hạng 5
#   hạng 4: Chèm 200
#   hạng 5: Kim Liên 186
#   hạng 6: Đông Xá 181
