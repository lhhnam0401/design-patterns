const BASE32 = '0123456789bcdefghjkmnpqrstuvwxyz'

// Interleaves longitude and latitude bits, five bits per character.
function geohash(lat: number, lon: number, precision: number): { code: string; height: number; width: number } {
  const latRange = [-90, 90]
  const lonRange = [-180, 180]
  let code = ''
  let bits = 0
  let value = 0
  let even = true
  while (code.length < precision) {
    const range = even ? lonRange : latRange
    const coord = even ? lon : lat
    const mid = (range[0] + range[1]) / 2
    if (coord >= mid) {
      value = value * 2 + 1
      range[0] = mid
    } else {
      value = value * 2
      range[1] = mid
    }
    even = !even
    bits++
    if (bits === 5) {
      code += BASE32[value]
      bits = 0
      value = 0
    }
  }
  return { code, height: latRange[1] - latRange[0], width: lonRange[1] - lonRange[0] }
}

// The cell containing the point plus its eight neighbours.
function searchCells(lat: number, lon: number, precision: number): string[] {
  const { height, width } = geohash(lat, lon, precision)
  const cells: string[] = []
  for (const dlat of [-height, 0, height]) {
    for (const dlon of [-width, 0, width]) {
      const cell = geohash(lat + dlat, lon + dlon, precision).code
      if (!cells.includes(cell)) cells.push(cell)
    }
  }
  return cells
}

// Haversine distance on a sphere of radius 6,371 km.
function distanceKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const rad = (deg: number) => deg * (Math.PI / 180) // same order as Python's math.radians
  const p1 = rad(lat1)
  const p2 = rad(lat2)
  const dp = p2 - p1
  const dl = rad(lon2 - lon1)
  const h = Math.sin(dp / 2) ** 2 + Math.cos(p1) * Math.cos(p2) * Math.sin(dl / 2) ** 2
  return 2 * 6371 * Math.asin(Math.sqrt(h))
}

const PRECISION = 6 // cells of about 1.2 km × 0.6 km
const drivers: Record<string, [number, number]> = {
  'Xe 1, Hàng Bạc': [21.0343, 105.8526],
  'Xe 2, Tràng Tiền': [21.0245, 105.856],
  'Xe 3, Văn Miếu': [21.0277, 105.8355],
  'Xe 4, Long Biên': [21.0435, 105.8622],
  'Xe 5, Tây Hồ': [21.068, 105.824],
}
// The index: geohash cell → drivers currently in it, updated as drivers move.
const cells = new Map<string, string[]>()
for (const [name, [lat, lon]] of Object.entries(drivers)) {
  const cell = geohash(lat, lon, PRECISION).code
  cells.set(cell, [...(cells.get(cell) ?? []), name])
}

const rider: [number, number] = [21.0287, 105.8524] // by Hoàn Kiếm Lake
const nearby = searchCells(...rider, PRECISION)
console.log(`Khách ở ô ${geohash(...rider, PRECISION).code}, tìm trong ${nearby.length} ô: ${nearby.join(' ')}`)

const candidates = nearby.flatMap(cell => cells.get(cell) ?? [])
const ownCell = cells.get(geohash(...rider, PRECISION).code) ?? []
console.log(`Chỉ xét ô của khách: ${ownCell.length} xe; xét cả ô lân cận: ${candidates.length} xe`)
const away = (name: string) => distanceKm(...rider, ...drivers[name])
for (const name of [...candidates].sort((x, y) => away(x) - away(y))) {
  console.log(`${name}: ${away(name).toFixed(2)} km`.replace('.', ','))
}
