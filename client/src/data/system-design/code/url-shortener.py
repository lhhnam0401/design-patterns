ALPHABET = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"
CODE_LENGTH = 7
SPACE = 62 ** CODE_LENGTH
# Odd and not a multiple of 31, so it shares no factor with 62^7 = 2^7 × 31^7:
# multiplying by it reorders the IDs without ever mapping two of them to one code.
SCRAMBLE = 3_141_592_653


def encode_base62(number):
    """Writes a number with 62 symbols, padded to a fixed length."""
    digits = []
    while number > 0:
        number, remainder = divmod(number, 62)
        digits.append(ALPHABET[remainder])
    return "".join(reversed(digits)).rjust(CODE_LENGTH, ALPHABET[0])


def group(number):
    """Thousands separated by dots, as Vietnamese writes them."""
    return f"{number:,}".replace(",", ".")


class UrlShortener:
    """Gives each new URL the next ID, scrambles it so codes are not sequential, and stores the mapping."""

    def __init__(self, first_id):
        self.next_id = first_id
        self.by_code = {}
        self.by_url = {}

    def shorten(self, long_url):
        if long_url in self.by_url:  # the same URL keeps its code
            return self.by_url[long_url]
        code = encode_base62(self.next_id * SCRAMBLE % SPACE)
        self.next_id += 1
        self.by_code[code] = long_url
        self.by_url[long_url] = code
        return code

    def resolve(self, code):
        return self.by_code.get(code)


print(f"Mã {CODE_LENGTH} ký tự chứa được {group(SPACE)} liên kết")

shortener = UrlShortener(first_id=1_000_000)
books = [
    "https://example.com/van-hoc/tan-da/khoi-tinh-con-con",
    "https://example.com/van-hoc/tu-xuong/thuong-vo",
    "https://example.com/van-hoc/tan-da/thu-gui-nguoi-am-phu",
]
codes = [shortener.shorten(url) for url in books]
for url, code in zip(books, codes):
    print(f"sho.rt/{code} ← {url}")

print(f"Rút gọn lại liên kết đầu tiên: vẫn là sho.rt/{shortener.shorten(books[0])}")
print(f"Mở sho.rt/{codes[1]} → {shortener.resolve(codes[1])}")
print(f"Mở sho.rt/0000000 → {shortener.resolve('0000000') or '404, không có liên kết này'}")

# Output:
# Mã 7 ký tự chứa được 3.521.614.606.208 liên kết
# sho.rt/5v1ymHu ← https://example.com/van-hoc/tan-da/khoi-tinh-con-con
# sho.rt/5ysaasJ ← https://example.com/van-hoc/tu-xuong/thuong-vo
# sho.rt/5BSLYdY ← https://example.com/van-hoc/tan-da/thu-gui-nguoi-am-phu
# Rút gọn lại liên kết đầu tiên: vẫn là sho.rt/5v1ymHu
# Mở sho.rt/5ysaasJ → https://example.com/van-hoc/tu-xuong/thuong-vo
# Mở sho.rt/0000000 → 404, không có liên kết này
