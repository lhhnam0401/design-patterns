type Entry = { count: number; query: string }

class TrieNode {
  readonly children = new Map<string, TrieNode>()
  top: Entry[] = [] // the k most popular queries below this node, best first
}

// Most popular first; equal counts in alphabetical order so the result never varies.
const byPopularity = (a: Entry, b: Entry) => b.count - a.count || (a.query < b.query ? -1 : a.query > b.query ? 1 : 0)

// A trie in which every node keeps its own top-k list, so a lookup never walks the subtree.
class Autocomplete {
  private readonly root = new TrieNode()
  private readonly k: number

  constructor(queryCounts: Record<string, number>, k: number) {
    this.k = k
    for (const [query, count] of Object.entries(queryCounts)) this.insert(query, count)
  }

  insert(query: string, count: number): void {
    let node = this.root
    for (const char of query) {
      let next = node.children.get(char)
      if (!next) {
        next = new TrieNode()
        node.children.set(char, next)
      }
      node = next
      node.top.push({ count, query })
      node.top.sort(byPopularity)
      node.top = node.top.slice(0, this.k)
    }
  }

  suggest(prefix: string): string[] {
    let node: TrieNode | undefined = this.root
    for (const char of prefix) {
      node = node.children.get(char)
      if (!node) return []
    }
    return node.top.map(entry => entry.query)
  }
}

const log: Record<string, number> = {
  'phở bò': 120, 'phở gà': 90, 'phở cuốn': 40, 'phố cổ hà nội': 70, 'phòng trọ': 60,
  'bánh mì': 150, 'bánh xèo': 80, 'bánh chưng': 30,
}

let index = new Autocomplete(log, 3)
for (const prefix of ['ph', 'phở', 'bánh', 'bún']) {
  const found = index.suggest(prefix).join(', ') || '(chưa có gợi ý)'
  console.log(`'${prefix}' → ${found}`)
}

// Tết is coming: the nightly rebuild picks up the new counts from the query log.
log['bánh chưng'] = 400
index = new Autocomplete(log, 3)
console.log(`Sau khi dựng lại: 'bánh' → ${index.suggest('bánh').join(', ')}`)
