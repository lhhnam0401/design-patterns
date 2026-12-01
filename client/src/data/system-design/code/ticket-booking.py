HOLD_MINUTES = 10


class Train:
    """Seats are free, held for one customer until a deadline, or sold. Every change is a conditional update."""

    def __init__(self, seats):
        self.seats = {seat: {"state": "trống"} for seat in seats}

    def hold(self, seat, customer, now):
        info = self.seats[seat]
        if info["state"] == "đã bán":
            return "đã bán"
        if info["state"] == "đang giữ" and info["until"] > now and info["by"] != customer:
            return f"đang được giữ cho {info['by']}"
        self.seats[seat] = {"state": "đang giữ", "by": customer, "until": now + HOLD_MINUTES}
        return f"giữ chỗ tới phút {now + HOLD_MINUTES}"

    def pay(self, seat, customer, now):
        info = self.seats[seat]
        if info["state"] != "đang giữ" or info["by"] != customer or info["until"] <= now:
            return "từ chối: không còn giữ chỗ, không thu tiền"
        self.seats[seat] = {"state": "đã bán", "by": customer}
        return "thanh toán xong, vé đã xuất"


se1 = Train(["toa 5 / ghế 12", "toa 5 / ghế 13"])
steps = [
    (0, "An", "hold", "toa 5 / ghế 12"),
    (1, "Bình", "hold", "toa 5 / ghế 12"),
    (2, "Bình", "hold", "toa 5 / ghế 13"),
    (5, "An", "pay", "toa 5 / ghế 12"),
    (13, "Cường", "hold", "toa 5 / ghế 13"),
    (14, "Bình", "pay", "toa 5 / ghế 13"),
    (15, "Cường", "pay", "toa 5 / ghế 13"),
]
for now, customer, action, seat in steps:
    result = se1.hold(seat, customer, now) if action == "hold" else se1.pay(seat, customer, now)
    verb = "giữ" if action == "hold" else "trả tiền"
    print(f"Phút {now:>2}, {customer} {verb} {seat}: {result}")

# Output:
# Phút  0, An giữ toa 5 / ghế 12: giữ chỗ tới phút 10
# Phút  1, Bình giữ toa 5 / ghế 12: đang được giữ cho An
# Phút  2, Bình giữ toa 5 / ghế 13: giữ chỗ tới phút 12
# Phút  5, An trả tiền toa 5 / ghế 12: thanh toán xong, vé đã xuất
# Phút 13, Cường giữ toa 5 / ghế 13: giữ chỗ tới phút 23
# Phút 14, Bình trả tiền toa 5 / ghế 13: từ chối: không còn giữ chỗ, không thu tiền
# Phút 15, Cường trả tiền toa 5 / ghế 13: thanh toán xong, vé đã xuất
