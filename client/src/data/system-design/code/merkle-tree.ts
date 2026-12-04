// 32-bit FNV-1a, then MurmurHash3's final mix. A real system would use SHA-256.
function stableHash(text: string): string {
  let h = 2166136261
  for (const char of text) {
    h ^= char.codePointAt(0)!
    h = Math.imul(h, 16777619) >>> 0
  }
  h ^= h >>> 16
  h = Math.imul(h, 0x85ebca6b) >>> 0
  h ^= h >>> 13
  h = Math.imul(h, 0xc2b2ae35) >>> 0
  h ^= h >>> 16
  return (h >>> 0).toString(16).padStart(8, '0')
}

// levels[0] holds the leaf hashes; each level above hashes pairs from the level below.
class MerkleTree {
  readonly levels: string[][]

  constructor(blocks: string[]) {
    this.levels = [blocks.map(stableHash)]
    while (this.levels[this.levels.length - 1].length > 1) {
      const below = this.levels[this.levels.length - 1]
      const above: string[] = []
      for (let i = 0; i < below.length; i += 2) above.push(stableHash(below[i] + below[i + 1]))
      this.levels.push(above)
    }
  }

  root(): string {
    return this.levels[this.levels.length - 1][0]
  }
}

// Walk down from the root, opening only the branches whose hashes disagree.
function differingBlocks(a: MerkleTree, b: MerkleTree): [blocks: number[], compared: number] {
  let compared = 0
  let suspects = [0]
  for (let level = a.levels.length - 1; ; level--) {
    const mismatched: number[] = []
    for (const index of suspects) {
      compared++
      if (a.levels[level][index] !== b.levels[level][index]) mismatched.push(index)
    }
    if (level === 0) return [mismatched, compared]
    suspects = mismatched.flatMap(index => [2 * index, 2 * index + 1])
  }
}

// The district register and a commune's copy: 64 hamlets, households per hamlet.
const district = Array.from({ length: 64 }, (_, n) => `hamlet-${n}:households=${40 + n}`)
const commune = [...district]
commune[5] = 'hamlet-5:households=46' // one birth recorded only in the commune
commune[41] = 'hamlet-41:households=80' // one family moved away

const a = new MerkleTree(district)
const b = new MerkleTree(commune)
console.log(`Gốc sổ huyện: ${a.root()}  gốc sổ xã: ${b.root()}`)
const [blocks, compared] = differingBlocks(a, b)
console.log(`Thôn lệch: [${blocks.join(', ')}], sau ${compared} lần so mã băm (so từng thôn: 64)`)

const [same, comparedSame] = differingBlocks(a, new MerkleTree([...district]))
console.log(`Hai sổ khớp nhau: thôn lệch [${same.join(', ')}], chỉ cần ${comparedSame} lần so`)
