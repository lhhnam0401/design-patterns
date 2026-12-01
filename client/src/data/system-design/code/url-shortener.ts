const ALPHABET = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'
const CODE_LENGTH = 7
const SPACE = 62n ** BigInt(CODE_LENGTH)
// Odd and not a multiple of 31, so it shares no factor with 62^7 = 2^7 × 31^7:
// multiplying by it reorders the IDs without ever mapping two of them to one code.
const SCRAMBLE = 3_141_592_653n

// Writes a number with 62 symbols, padded to a fixed length. BigInt keeps the arithmetic exact.
function encodeBase62(value: bigint): string {
  let digits = ''
  let rest = value
  while (rest > 0n) {
    digits = ALPHABET[Number(rest % 62n)] + digits
    rest /= 62n
  }
  return digits.padStart(CODE_LENGTH, ALPHABET[0])
}

// Thousands separated by dots, as Vietnamese writes them.
function group(value: bigint): string {
  return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')
}

// Gives each new URL the next ID, scrambles it so codes are not sequential, and stores the mapping.
class UrlShortener {
  private nextId: bigint
  private readonly byCode = new Map<string, string>()
  private readonly byUrl = new Map<string, string>()

  constructor(firstId: bigint) {
    this.nextId = firstId
  }

  shorten(longUrl: string): string {
    const existing = this.byUrl.get(longUrl) // the same URL keeps its code
    if (existing) return existing
    const code = encodeBase62((this.nextId * SCRAMBLE) % SPACE)
    this.nextId++
    this.byCode.set(code, longUrl)
    this.byUrl.set(longUrl, code)
    return code
  }

  resolve(code: string): string | undefined {
    return this.byCode.get(code)
  }
}

console.log(`Mã ${CODE_LENGTH} ký tự chứa được ${group(SPACE)} liên kết`)

const shortener = new UrlShortener(1_000_000n)
const books = [
  'https://example.com/van-hoc/tan-da/khoi-tinh-con-con',
  'https://example.com/van-hoc/tu-xuong/thuong-vo',
  'https://example.com/van-hoc/tan-da/thu-gui-nguoi-am-phu',
]
const codes = books.map(url => shortener.shorten(url))
books.forEach((url, i) => console.log(`sho.rt/${codes[i]} ← ${url}`))

console.log(`Rút gọn lại liên kết đầu tiên: vẫn là sho.rt/${shortener.shorten(books[0])}`)
console.log(`Mở sho.rt/${codes[1]} → ${shortener.resolve(codes[1])}`)
console.log(`Mở sho.rt/0000000 → ${shortener.resolve('0000000') ?? '404, không có liên kết này'}`)
