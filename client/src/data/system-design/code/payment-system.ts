type Entry = { transferId: string; account: string; amount: number } // negative is a debit, positive a credit

// Double-entry: every transfer writes one debit and one matching credit, in one step.
class Ledger {
  readonly entries: Entry[] = []
  private readonly done = new Set<string>() // idempotency: transfer ids already recorded

  balance(account: string): number {
    return this.entries.filter(e => e.account === account).reduce((sum, e) => sum + e.amount, 0)
  }

  transfer(transferId: string, source: string, target: string, amount: number, allowNegative = false): string {
    if (this.done.has(transferId)) return 'bỏ qua: yêu cầu trùng'
    if (!allowNegative && this.balance(source) < amount) return 'từ chối: không đủ số dư'
    // Both rows are written together or not at all, as one database transaction would.
    this.entries.push({ transferId, account: source, amount: -amount }, { transferId, account: target, amount })
    this.done.add(transferId)
    return 'đã ghi sổ'
  }
}

const money = (amount: number) => `${String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, '.')}đ`

const ledger = new Ledger()
const steps: [string, string, string, number, boolean][] = [
  ['nap-01', 'Ngân hàng (bên ngoài)', 'Ví bà nội', 1_000_000, true],
  ['lixi-01', 'Ví bà nội', 'Ví bé Na', 200_000, false],
  ['lixi-01', 'Ví bà nội', 'Ví bé Na', 200_000, false], // the app retried after a timeout
  ['lixi-02', 'Ví bà nội', 'Ví bé Bin', 500_000, false],
  ['lixi-03', 'Ví bà nội', 'Ví bé Tí', 500_000, false],
]
for (const [transferId, source, target, amount, external] of steps) {
  const result = ledger.transfer(transferId, source, target, amount, external)
  console.log(`${transferId}: ${source} → ${target} ${money(amount)}: ${result}`)
}

for (const account of ['Ví bà nội', 'Ví bé Na', 'Ví bé Bin', 'Ví bé Tí']) {
  console.log(`${account}: ${money(ledger.balance(account))}`)
}
const total = ledger.entries.reduce((sum, e) => sum + e.amount, 0)
console.log(`Tổng mọi bút toán: ${total}đ (luôn phải bằng 0)`)
