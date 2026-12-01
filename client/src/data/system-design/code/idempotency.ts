// Charges a card at most once per idempotency key, however many times the request is retried.
class PaymentApi {
  private readonly results = new Map<string, { request: string; response: string }>()
  readonly charges: string[] = [] // what really happened at the card network

  charge(key: string, account: string, amount: number): string {
    const request = `${account}|${amount}`
    const seen = this.results.get(key)
    if (seen) {
      if (seen.request !== request) return '422: khóa này đã dùng cho một yêu cầu khác'
      return `${seen.response} (trả lại kết quả cũ)`
    }
    // In a real service the charge and the stored result are saved in one transaction.
    this.charges.push(request)
    const response = `200: đã thu ${group(amount)}đ của ${account}`
    this.results.set(key, { request, response })
    return response
  }
}

// Thousands separated by dots, as Vietnamese writes them.
function group(value: number): string {
  return String(value).replace(/\B(?=(\d{3})+(?!\d))/g, '.')
}

const api = new PaymentApi()

console.log('Lần 1:', api.charge('thue-2024-0015', 'Nhà ông Hai', 150_000))
console.log('Mạng chập chờn, app gửi lại:', api.charge('thue-2024-0015', 'Nhà ông Hai', 150_000))
console.log('Gửi lại lần nữa:', api.charge('thue-2024-0015', 'Nhà ông Hai', 150_000))
console.log('Cùng khóa, số tiền khác:', api.charge('thue-2024-0015', 'Nhà ông Hai', 300_000))
console.log('Khoản thu mới, khóa mới:', api.charge('thue-2024-0016', 'Nhà bà Ba', 90_000))
console.log(`Số lần thực sự thu tiền: ${api.charges.length}`)
