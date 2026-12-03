from abc import ABC, abstractmethod


# Before: a strategy, a registry and a context to split one bill evenly.
# Four classes to read, and the rounding bug hides between them.
class SplitStrategy(ABC):
    @abstractmethod
    def shares(self, total, people):
        ...


class EqualSplit(SplitStrategy):
    def shares(self, total, people):
        return [total // people] * people


class SplitStrategyRegistry:
    def __init__(self):
        self.strategies = {}

    def register(self, name, factory):
        self.strategies[name] = factory

    def create(self, name):
        return self.strategies[name]()


class BillSplitContext:
    def __init__(self, registry, name):
        self.strategy = registry.create(name)

    def execute(self, total, people):
        return self.strategy.shares(total, people)


registry = SplitStrategyRegistry()
registry.register("equal", EqualSplit)
old_shares = BillSplitContext(registry, "equal").execute(242, 4)
print(f"Each pays: {', '.join(f'{share}k' for share in old_shares)}")


# After: one small class that says what it does.
class Bill:
    def __init__(self):
        self.items = []

    def add_item(self, name, price):
        self.items.append((name, price))
        return self

    def total(self):
        return sum(price for _, price in self.items)

    def split_evenly(self, people):
        share, rest = divmod(self.total(), people)
        return [share + 1 if i < rest else share for i in range(people)]


bill = Bill().add_item("bun cha", 160).add_item("spring rolls", 62).add_item("iced tea", 20)
shares = bill.split_evenly(4)
print(f"Bill {bill.total()}k, each pays: {', '.join(f'{share}k' for share in shares)}")

# Output:
# Each pays: 60k, 60k, 60k, 60k
# Bill 242k, each pays: 61k, 61k, 60k, 60k
