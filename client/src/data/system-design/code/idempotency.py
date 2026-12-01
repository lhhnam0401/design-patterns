class PaymentApi:
    """Charges a card at most once per idempotency key, however many times the request is retried."""

    def __init__(self):
        self.results = {}  # idempotency key → (request, stored response)
        self.charges = []  # what really happened at the card network

    def charge(self, key, account, amount):
        request = (account, amount)
        if key in self.results:
            seen_request, response = self.results[key]
            if seen_request != request:
                return "422: khóa này đã dùng cho một yêu cầu khác"
            return f"{response} (trả lại kết quả cũ)"
        # In a real service the charge and the stored result are saved in one transaction.
        self.charges.append(request)
        response = f"200: đã thu {amount:,}đ của {account}".replace(",", ".")
        self.results[key] = (request, response)
        return response


api = PaymentApi()

print("Lần 1:", api.charge("thue-2024-0015", "Nhà ông Hai", 150_000))
print("Mạng chập chờn, app gửi lại:", api.charge("thue-2024-0015", "Nhà ông Hai", 150_000))
print("Gửi lại lần nữa:", api.charge("thue-2024-0015", "Nhà ông Hai", 150_000))
print("Cùng khóa, số tiền khác:", api.charge("thue-2024-0015", "Nhà ông Hai", 300_000))
print("Khoản thu mới, khóa mới:", api.charge("thue-2024-0016", "Nhà bà Ba", 90_000))
print(f"Số lần thực sự thu tiền: {len(api.charges)}")

# Output:
# Lần 1: 200: đã thu 150.000đ của Nhà ông Hai
# Mạng chập chờn, app gửi lại: 200: đã thu 150.000đ của Nhà ông Hai (trả lại kết quả cũ)
# Gửi lại lần nữa: 200: đã thu 150.000đ của Nhà ông Hai (trả lại kết quả cũ)
# Cùng khóa, số tiền khác: 422: khóa này đã dùng cho một yêu cầu khác
# Khoản thu mới, khóa mới: 200: đã thu 90.000đ của Nhà bà Ba
# Số lần thực sự thu tiền: 2
