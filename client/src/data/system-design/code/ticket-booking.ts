const HOLD_MINUTES = 10

type Seat = { state: 'trống' } | { state: 'đang giữ'; by: string; until: number } | { state: 'đã bán'; by: string }

// Seats are free, held for one customer until a deadline, or sold. Every change is a conditional update.
class Train {
  private readonly seats = new Map<string, Seat>()

  constructor(seats: string[]) {
    for (const seat of seats) this.seats.set(seat, { state: 'trống' })
  }

  hold(seat: string, customer: string, now: number): string {
    const info = this.seats.get(seat)!
    if (info.state === 'đã bán') return 'đã bán'
    if (info.state === 'đang giữ' && info.until > now && info.by !== customer) return `đang được giữ cho ${info.by}`
    this.seats.set(seat, { state: 'đang giữ', by: customer, until: now + HOLD_MINUTES })
    return `giữ chỗ tới phút ${now + HOLD_MINUTES}`
  }

  pay(seat: string, customer: string, now: number): string {
    const info = this.seats.get(seat)!
    if (info.state !== 'đang giữ' || info.by !== customer || info.until <= now) {
      return 'từ chối: không còn giữ chỗ, không thu tiền'
    }
    this.seats.set(seat, { state: 'đã bán', by: customer })
    return 'thanh toán xong, vé đã xuất'
  }
}

const se1 = new Train(['toa 5 / ghế 12', 'toa 5 / ghế 13'])
const steps: [number, string, 'hold' | 'pay', string][] = [
  [0, 'An', 'hold', 'toa 5 / ghế 12'],
  [1, 'Bình', 'hold', 'toa 5 / ghế 12'],
  [2, 'Bình', 'hold', 'toa 5 / ghế 13'],
  [5, 'An', 'pay', 'toa 5 / ghế 12'],
  [13, 'Cường', 'hold', 'toa 5 / ghế 13'],
  [14, 'Bình', 'pay', 'toa 5 / ghế 13'],
  [15, 'Cường', 'pay', 'toa 5 / ghế 13'],
]
for (const [now, customer, action, seat] of steps) {
  const result = action === 'hold' ? se1.hold(seat, customer, now) : se1.pay(seat, customer, now)
  const verb = action === 'hold' ? 'giữ' : 'trả tiền'
  console.log(`Phút ${String(now).padStart(2)}, ${customer} ${verb} ${seat}: ${result}`)
}
