class StepFailed(Exception):
    pass


class Saga:
    """Runs local steps in order; if one fails, undoes the finished ones in reverse with compensations."""

    def __init__(self, name):
        self.name = name
        self.steps = []  # (description, action, compensation description)

    def step(self, description, action, compensation):
        self.steps.append((description, action, compensation))
        return self

    def run(self):
        print(f"== {self.name}")
        done = []
        for description, action, compensation in self.steps:
            try:
                action()
            except StepFailed as error:
                print(f"✗ {description}: {error}")
                for undo in reversed(done):
                    print(f"↩ bù trừ: {undo}")
                print("Kết quả: đã hủy, các bước trước đã được bù trừ")
                return False
            print(f"✓ {description}")
            done.append(compensation)
        print("Kết quả: hoàn tất")
        return True


def ok():
    pass


def fully_booked():
    raise StepFailed("nhà hàng đã kín lịch")


def wedding_booking(date, restaurant):
    """Each step is a local transaction in a different service; each has its own way to be undone."""
    return Saga(f"Đặt dịch vụ cưới ngày {date}") \
        .step("Ghi đơn đặt ở trạng thái CHỜ", ok, "đánh dấu đơn là ĐÃ HỦY") \
        .step("Thu tiền đặt cọc", ok, "hoàn tiền đặt cọc") \
        .step("Đặt nhà hàng tiệc cưới", restaurant, "hủy giữ chỗ nhà hàng") \
        .step("Đặt xe hoa", ok, "hủy xe hoa")


wedding_booking("12/10", ok).run()
wedding_booking("19/10", fully_booked).run()

# Output:
# == Đặt dịch vụ cưới ngày 12/10
# ✓ Ghi đơn đặt ở trạng thái CHỜ
# ✓ Thu tiền đặt cọc
# ✓ Đặt nhà hàng tiệc cưới
# ✓ Đặt xe hoa
# Kết quả: hoàn tất
# == Đặt dịch vụ cưới ngày 19/10
# ✓ Ghi đơn đặt ở trạng thái CHỜ
# ✓ Thu tiền đặt cọc
# ✗ Đặt nhà hàng tiệc cưới: nhà hàng đã kín lịch
# ↩ bù trừ: hoàn tiền đặt cọc
# ↩ bù trừ: đánh dấu đơn là ĐÃ HỦY
# Kết quả: đã hủy, các bước trước đã được bù trừ
