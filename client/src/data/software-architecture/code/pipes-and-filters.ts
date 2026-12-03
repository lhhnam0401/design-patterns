interface Batch {
  readonly name: string
  readonly kilos: number
  readonly stage: string
  readonly sheets: number
}

type Filter = (batches: Iterable<Batch>) => Iterable<Batch>

// The source: pours bundles of dó bark into the first pipe, one at a time.
function* bundles(stock: [string, number][]): Generator<Batch> {
  for (const [name, kilos] of stock) {
    console.log(`take bundle ${name}`)
    yield { name, kilos, stage: 'bark', sheets: 0 }
  }
}

// Filters: each reads batches from one pipe and yields them into the next.
// None of them knows which filter comes before or after it.
function* soak(batches: Iterable<Batch>): Generator<Batch> {
  for (const batch of batches) yield { ...batch, stage: 'soaked bark' }
}

function* pound(batches: Iterable<Batch>): Generator<Batch> {
  for (const batch of batches) yield { ...batch, stage: 'pulp' }
}

function atLeast(kilos: number): Filter {
  return function* keep(batches) {
    for (const batch of batches) {
      if (batch.kilos >= kilos) yield batch
      else console.log(`  ${batch.name}: only ${batch.kilos} kg of pulp, set aside`)
    }
  }
}

function scoop(sheetsPerKilo: number): Filter {
  return function* makeSheets(batches) {
    for (const batch of batches) yield { ...batch, stage: 'wet sheets', sheets: batch.kilos * sheetsPerKilo }
  }
}

function* dry(batches: Iterable<Batch>): Generator<Batch> {
  for (const batch of batches) yield { ...batch, stage: 'dry paper' }
}

function dye(colour: string): Filter {
  return function* colourSheets(batches) {
    for (const batch of batches) yield { ...batch, stage: `${batch.stage}, ${colour}` }
  }
}

// The pipeline only connects the pipes; it holds no papermaking knowledge.
function pipeline(source: Iterable<Batch>, ...filters: Filter[]): Iterable<Batch> {
  let stream = source
  for (const step of filters) stream = step(stream)
  return stream
}

const stock: [string, number][] = [['A', 3], ['B', 1], ['C', 5]]
for (const batch of pipeline(bundles(stock), soak, pound, atLeast(2), scoop(4), dry)) {
  console.log(`  ${batch.name}: ${batch.sheets} sheets of ${batch.stage}`)
}

// A new filter slots in without touching the others.
console.log('with a dye filter added:')
for (const batch of pipeline(bundles(stock.slice(0, 1)), soak, pound, scoop(4), dry, dye('indigo'))) {
  console.log(`  ${batch.name}: ${batch.sheets} sheets of ${batch.stage}`)
}
