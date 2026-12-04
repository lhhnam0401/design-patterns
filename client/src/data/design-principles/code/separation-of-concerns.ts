// Before: one function reads the replies, decides the seating and words
// the chart. Changing the table size means reading past the parsing and the text.
function oldSeating(rsvpText: string, tableSize: number): string[] {
  const replies = rsvpText.trim().split('\n').map(line => line.split(':'))
  const coming = replies.filter(([, answer]) => answer.trim() === 'yes').map(([name]) => name.trim())
  const lines: string[] = []
  for (let start = 0; start < coming.length; start += tableSize) {
    lines.push(`Table ${start / tableSize + 1}: ${coming.slice(start, start + tableSize).join(', ')}`)
  }
  return lines
}

const RSVP = `
Co Lan: yes
Chu Tu: no
Bac Hai: yes
Anh Nam: yes
`

for (const line of oldSeating(RSVP, 2)) console.log(line)

// After: input, rules and display each live in their own part of the house.
class Guest {
  readonly name: string
  readonly coming: boolean

  constructor(name: string, coming: boolean) {
    this.name = name
    this.coming = coming
  }
}

/** Input: knows the reply format and nothing about tables. */
class RsvpReader {
  read(text: string): Guest[] {
    return text.trim().split('\n').map(line => {
      const [name, answer] = line.split(':')
      return new Guest(name.trim(), answer.trim() === 'yes')
    })
  }
}

/** Rules: decides who sits where, and nothing about text. */
class Seating {
  private readonly tableSize: number

  constructor(tableSize: number) {
    this.tableSize = tableSize
  }

  assign(guests: Guest[]): string[][] {
    const coming = guests.filter(guest => guest.coming).map(guest => guest.name)
    const tables: string[][] = []
    for (let start = 0; start < coming.length; start += this.tableSize) tables.push(coming.slice(start, start + this.tableSize))
    return tables
  }
}

/** Display: words the chart, and nothing about the rules. */
class SeatingChart {
  render(tables: string[][]): string[] {
    return tables.map((names, i) => `Table ${i + 1}: ${names.join(', ')}`)
  }
}

const guests = new RsvpReader().read(RSVP)
const chart = new SeatingChart()
for (const tableSize of [2, 3]) {
  for (const line of chart.render(new Seating(tableSize).assign(guests))) console.log(line)
}
