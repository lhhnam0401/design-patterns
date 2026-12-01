class TokenBucket:
    """Holds up to `capacity` passes; `refill_per_second` passes come back every second."""

    def __init__(self, capacity, refill_per_second):
        self.capacity = capacity
        self.rate = refill_per_second
        self.tokens = capacity
        self.updated = 0.0

    def allow(self, now):
        # Top the bucket up for the time since the last request, never above capacity.
        elapsed = now - self.updated
        self.tokens = min(self.capacity, self.tokens + elapsed * self.rate)
        self.updated = now
        if self.tokens >= 1:
            self.tokens -= 1
            return True
        return False


def fmt(number, digits):
    """Decimal comma, as Vietnamese writes it."""
    return f"{number:.{digits}f}".replace(".", ",")


gate = TokenBucket(capacity=3, refill_per_second=2)
arrivals = [0, 0, 0, 0, 0.25, 0.5, 0.75, 1.0, 2.5, 2.5, 2.5, 2.5]

for cart, now in enumerate(arrivals, start=1):
    verdict = "qua cửa ô" if gate.allow(now) else "phải chờ (429)"
    print(f"{fmt(now, 2)} s, xe {cart:>2}: {verdict}, còn {fmt(gate.tokens, 1)} thẻ")

# Output:
# 0,00 s, xe  1: qua cửa ô, còn 2,0 thẻ
# 0,00 s, xe  2: qua cửa ô, còn 1,0 thẻ
# 0,00 s, xe  3: qua cửa ô, còn 0,0 thẻ
# 0,00 s, xe  4: phải chờ (429), còn 0,0 thẻ
# 0,25 s, xe  5: phải chờ (429), còn 0,5 thẻ
# 0,50 s, xe  6: qua cửa ô, còn 0,0 thẻ
# 0,75 s, xe  7: phải chờ (429), còn 0,5 thẻ
# 1,00 s, xe  8: qua cửa ô, còn 0,0 thẻ
# 2,50 s, xe  9: qua cửa ô, còn 2,0 thẻ
# 2,50 s, xe 10: qua cửa ô, còn 1,0 thẻ
# 2,50 s, xe 11: qua cửa ô, còn 0,0 thẻ
# 2,50 s, xe 12: phải chờ (429), còn 0,0 thẻ
