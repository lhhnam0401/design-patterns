class StepFailed extends Error {}

interface Step {
  description: string
  action: () => void
  compensation: string
}

// Runs local steps in order; if one fails, undoes the finished ones in reverse with compensations.
class Saga {
  private readonly steps: Step[] = []
  private readonly name: string

  constructor(name: string) {
    this.name = name
  }

  step(description: string, action: () => void, compensation: string): this {
    this.steps.push({ description, action, compensation })
    return this
  }

  run(): boolean {
    console.log(`== ${this.name}`)
    const done: string[] = []
    for (const { description, action, compensation } of this.steps) {
      try {
        action()
      } catch (error) {
        if (!(error instanceof StepFailed)) throw error
        console.log(`✗ ${description}: ${error.message}`)
        for (const undo of [...done].reverse()) console.log(`↩ bù trừ: ${undo}`)
        console.log('Kết quả: đã hủy, các bước trước đã được bù trừ')
        return false
      }
      console.log(`✓ ${description}`)
      done.push(compensation)
    }
    console.log('Kết quả: hoàn tất')
    return true
  }
}

const ok = () => {}
const fullyBooked = () => {
  throw new StepFailed('nhà hàng đã kín lịch')
}

// Each step is a local transaction in a different service; each has its own way to be undone.
function weddingBooking(date: string, restaurant: () => void): Saga {
  return new Saga(`Đặt dịch vụ cưới ngày ${date}`)
    .step('Ghi đơn đặt ở trạng thái CHỜ', ok, 'đánh dấu đơn là ĐÃ HỦY')
    .step('Thu tiền đặt cọc', ok, 'hoàn tiền đặt cọc')
    .step('Đặt nhà hàng tiệc cưới', restaurant, 'hủy giữ chỗ nhà hàng')
    .step('Đặt xe hoa', ok, 'hủy xe hoa')
}

weddingBooking('12/10', ok).run()
weddingBooking('19/10', fullyBooked).run()
