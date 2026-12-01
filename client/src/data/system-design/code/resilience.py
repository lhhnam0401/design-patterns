CLOSED, OPEN, HALF_OPEN = "CLOSED (cho qua)", "OPEN (chặn lại)", "HALF-OPEN (thử một lần)"


class CircuitBreaker:
    """Stops calling a failing dependency for a while, then lets one trial call through."""

    def __init__(self, failure_threshold, cooldown_ms):
        self.threshold = failure_threshold
        self.cooldown = cooldown_ms
        self.state = CLOSED
        self.failures = 0
        self.opened_at = 0

    def call(self, now, operation):
        if self.state == OPEN:
            if now - self.opened_at < self.cooldown:
                return "từ chối ngay, dùng kết quả dự phòng"
            self.state = HALF_OPEN  # cool-down over: allow one trial call
        trial = "lần thử: " if self.state == HALF_OPEN else ""
        if operation(now):
            self.state, self.failures = CLOSED, 0
            return trial + "thành công"
        self.failures += 1
        if self.state == HALF_OPEN or self.failures >= self.threshold:
            self.state, self.opened_at = OPEN, now
        return trial + "lỗi"


def backoff_ms(attempt, base=100, cap=1000):
    """Exponential backoff: 100, 200, 400 ... ms, never more than the cap. Add random jitter in real code."""
    return min(cap, base * 2 ** attempt)


def group(number):
    return f"{number:,}".replace(",", ".")


def recommendations(now):
    """The dependency is down until 3,000 ms, then recovers."""
    return now >= 3000


breaker = CircuitBreaker(failure_threshold=3, cooldown_ms=1000)
for now in [0, 100, 200, 300, 400, 1500, 2500, 3500, 3600]:
    result = breaker.call(now, recommendations)
    print(f"{group(now):>5} ms: {result:<35} → {breaker.state}")

schedule = ", ".join(f"{group(backoff_ms(attempt))} ms" for attempt in range(5))
print(f"Chờ trước mỗi lần thử lại: {schedule}")

# Output:
#     0 ms: lỗi                                 → CLOSED (cho qua)
#   100 ms: lỗi                                 → CLOSED (cho qua)
#   200 ms: lỗi                                 → OPEN (chặn lại)
#   300 ms: từ chối ngay, dùng kết quả dự phòng → OPEN (chặn lại)
#   400 ms: từ chối ngay, dùng kết quả dự phòng → OPEN (chặn lại)
# 1.500 ms: lần thử: lỗi                        → OPEN (chặn lại)
# 2.500 ms: lần thử: lỗi                        → OPEN (chặn lại)
# 3.500 ms: lần thử: thành công                 → CLOSED (cho qua)
# 3.600 ms: thành công                          → CLOSED (cho qua)
# Chờ trước mỗi lần thử lại: 100 ms, 200 ms, 400 ms, 800 ms, 1.000 ms
