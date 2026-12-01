const SECONDS_PER_DAY = 100_000 // 86,400 rounded up: close enough, and easy to divide by
const PEAK_FACTOR = 2 // the busiest hour carries about twice the average load
const REPLICAS = 3 // every stored byte is kept three times

// Whole number with dots between thousands, as Vietnamese writes it.
function group(value: number): string {
  return Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')
}

// Bytes in decimal units (1 KB = 1,000 B), whole above 100, one decimal below.
function size(bytes: number): string {
  const units = ['B', 'KB', 'MB', 'GB', 'TB', 'PB']
  let value = bytes
  let unit = 0
  while (value >= 1000 && unit < units.length - 1) {
    value /= 1000
    unit++
  }
  const text = value >= 100 ? group(value) : value.toFixed(1).replace('.', ',')
  return `${text} ${units[unit]}`
}

const ceilDiv = (a: number, b: number) => Math.ceil(a / b)

// The wedding version: how many trays and kitchens to prepare.
function planFeast(guests: number, perTray: number, traysPerKitchen: number): void {
  const trays = ceilDiv(guests, perTray)
  const kitchens = ceilDiv(trays, traysPerKitchen)
  console.log(`Cỗ cưới ${group(guests)} khách: ${trays} mâm, ${kitchens} bếp`)
}

// The same arithmetic for a photo-sharing service.
function planService(dailyUsers: number, viewsPerUser: number, uploadsPerUser: number, bytesPerUpload: number): void {
  const reads = (dailyUsers * viewsPerUser) / SECONDS_PER_DAY
  const writes = (dailyUsers * uploadsPerUser) / SECONDS_PER_DAY
  const storedPerDay = dailyUsers * uploadsPerUser * bytesPerUpload
  console.log(`Đọc: ${group(reads)}/giây, cao điểm ${group(reads * PEAK_FACTOR)}/giây`)
  console.log(`Ghi: ${group(writes)}/giây, cao điểm ${group(writes * PEAK_FACTOR)}/giây`)
  console.log(`Ảnh mới mỗi ngày: ${size(storedPerDay)}`)
  console.log(`Lưu trữ một năm, nhân ${REPLICAS} bản: ${size(storedPerDay * 365 * REPLICAS)}`)
  console.log(`Băng thông tải ảnh: ${size(reads * bytesPerUpload)}/giây`)
}

planFeast(600, 6, 25)
planService(10_000_000, 20, 0.2, 300_000)
