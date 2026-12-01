class Ledger:
    """Double-entry: every transfer writes one debit and one matching credit, in one step."""

    def __init__(self):
        self.entries = []  # (transfer id, account, amount): negative is a debit, positive a credit
        self.done = set()  # idempotency: transfer ids already recorded

    def balance(self, account):
        return sum(amount for _, acc, amount in self.entries if acc == account)

    def transfer(self, transfer_id, source, target, amount, allow_negative=False):
        if transfer_id in self.done:
            return "bỏ qua: yêu cầu trùng"
        if not allow_negative and self.balance(source) < amount:
            return "từ chối: không đủ số dư"
        # Both rows are written together or not at all, as one database transaction would.
        self.entries += [(transfer_id, source, -amount), (transfer_id, target, amount)]
        self.done.add(transfer_id)
        return "đã ghi sổ"


def money(amount):
    return f"{amount:,}đ".replace(",", ".")


ledger = Ledger()
steps = [
    ("nap-01", "Ngân hàng (bên ngoài)", "Ví bà nội", 1_000_000, True),
    ("lixi-01", "Ví bà nội", "Ví bé Na", 200_000, False),
    ("lixi-01", "Ví bà nội", "Ví bé Na", 200_000, False),  # the app retried after a timeout
    ("lixi-02", "Ví bà nội", "Ví bé Bin", 500_000, False),
    ("lixi-03", "Ví bà nội", "Ví bé Tí", 500_000, False),
]
for transfer_id, source, target, amount, external in steps:
    print(f"{transfer_id}: {source} → {target} {money(amount)}: {ledger.transfer(transfer_id, source, target, amount, external)}")

for account in ["Ví bà nội", "Ví bé Na", "Ví bé Bin", "Ví bé Tí"]:
    print(f"{account}: {money(ledger.balance(account))}")
print(f"Tổng mọi bút toán: {sum(amount for _, _, amount in ledger.entries)}đ (luôn phải bằng 0)")

# Output:
# nap-01: Ngân hàng (bên ngoài) → Ví bà nội 1.000.000đ: đã ghi sổ
# lixi-01: Ví bà nội → Ví bé Na 200.000đ: đã ghi sổ
# lixi-01: Ví bà nội → Ví bé Na 200.000đ: bỏ qua: yêu cầu trùng
# lixi-02: Ví bà nội → Ví bé Bin 500.000đ: đã ghi sổ
# lixi-03: Ví bà nội → Ví bé Tí 500.000đ: từ chối: không đủ số dư
# Ví bà nội: 300.000đ
# Ví bé Na: 200.000đ
# Ví bé Bin: 500.000đ
# Ví bé Tí: 0đ
# Tổng mọi bút toán: 0đ (luôn phải bằng 0)
