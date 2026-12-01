class TrieNode:
    def __init__(self):
        self.children = {}
        self.top = []  # the k most popular (count, query) pairs below this node, best first


class Autocomplete:
    """A trie in which every node keeps its own top-k list, so a lookup never walks the subtree."""

    def __init__(self, query_counts, k):
        self.k = k
        self.root = TrieNode()
        for query, count in query_counts.items():
            self.insert(query, count)

    def insert(self, query, count):
        node = self.root
        for char in query:
            node = node.children.setdefault(char, TrieNode())
            node.top.append((count, query))
            # Most popular first; equal counts in alphabetical order so the result never varies.
            node.top.sort(key=lambda item: (-item[0], item[1]))
            del node.top[self.k:]

    def suggest(self, prefix):
        node = self.root
        for char in prefix:
            node = node.children.get(char)
            if node is None:
                return []
        return [query for _, query in node.top]


log = {
    "phở bò": 120, "phở gà": 90, "phở cuốn": 40, "phố cổ hà nội": 70, "phòng trọ": 60,
    "bánh mì": 150, "bánh xèo": 80, "bánh chưng": 30,
}

index = Autocomplete(log, k=3)
for prefix in ["ph", "phở", "bánh", "bún"]:
    found = ", ".join(index.suggest(prefix)) or "(chưa có gợi ý)"
    print(f"'{prefix}' → {found}")

# Tết is coming: the nightly rebuild picks up the new counts from the query log.
log["bánh chưng"] = 400
index = Autocomplete(log, k=3)
print(f"Sau khi dựng lại: 'bánh' → {', '.join(index.suggest('bánh'))}")

# Output:
# 'ph' → phở bò, phở gà, phố cổ hà nội
# 'phở' → phở bò, phở gà, phở cuốn
# 'bánh' → bánh mì, bánh xèo, bánh chưng
# 'bún' → (chưa có gợi ý)
# Sau khi dựng lại: 'bánh' → bánh chưng, bánh mì, bánh xèo
