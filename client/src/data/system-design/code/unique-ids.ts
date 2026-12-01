// IDs are 64-bit, beyond the 53 bits a JavaScript number holds exactly, so all the arithmetic uses BigInt.
const EPOCH_MS = 1_704_067_200_000n // 2024-01-01 00:00 UTC: a custom epoch makes the 41 bits last longer
const MACHINE_BITS = 10n // up to 1,024 machines
const SEQUENCE_BITS = 12n // up to 4,096 IDs per machine per millisecond
const MAX_SEQUENCE = (1n << SEQUENCE_BITS) - 1n

// 64-bit IDs: 41 bits of milliseconds | 10 bits of machine | 12 bits of sequence.
class Snowflake {
  private lastMs = -1n
  private sequence = 0n
  private readonly machineId: bigint
  private readonly clock: () => bigint

  constructor(machineId: bigint, clock: () => bigint) {
    this.machineId = machineId
    this.clock = clock
  }

  nextId(): bigint {
    let now = this.clock()
    if (now < this.lastMs) throw new Error('clock moved backwards: refusing to risk a duplicate')
    if (now === this.lastMs) {
      this.sequence = (this.sequence + 1n) & MAX_SEQUENCE
      if (this.sequence === 0n) {
        // 4,096 IDs used in this millisecond: wait for the next one
        while (now <= this.lastMs) now = this.clock()
      }
    } else {
      this.sequence = 0n
    }
    this.lastMs = now
    return ((now - EPOCH_MS) << (MACHINE_BITS + SEQUENCE_BITS)) | (this.machineId << SEQUENCE_BITS) | this.sequence
  }
}

function decode(id: bigint) {
  return {
    ms: id >> (MACHINE_BITS + SEQUENCE_BITS),
    machine: (id >> SEQUENCE_BITS) & ((1n << MACHINE_BITS) - 1n),
    seq: id & MAX_SEQUENCE,
  }
}

// A clock that returns the given milliseconds in turn, so the output never changes.
function fakeClock(times: bigint[]): () => bigint {
  let i = 0
  return () => times[i++]
}

const start = EPOCH_MS + 31_536_000_000n // exactly 365 days after the epoch
const village7 = new Snowflake(7n, fakeClock([start, start, start, start + 1n]))
const village12 = new Snowflake(12n, fakeClock([start]))

const ids = [village7.nextId(), village7.nextId(), village7.nextId(), village7.nextId(), village12.nextId()]
for (const id of ids) {
  const parts = decode(id)
  console.log(`${id}  ← ms ${parts.ms}, máy ${parts.machine}, thứ tự ${parts.seq}`)
}

const firstFour = ids.slice(0, 4)
const unique = new Set(ids).size === ids.length ? 'có' : 'không'
const ordered = firstFour.every((id, i) => i === 0 || firstFour[i - 1] < id) ? 'có' : 'không'
console.log(`Không trùng nhau: ${unique}; tăng dần trên máy 7: ${ordered}`)
console.log(`41 bit mili giây dùng được khoảng ${(1n << 41n) / 31_536_000_000n} năm`)
