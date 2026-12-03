from dataclasses import dataclass


# Commands ask to change something. The write side may refuse them.
@dataclass(frozen=True)
class Contribute:
    household: str
    amount: int

    def describe(self):
        return f"{self.household} gives {self.amount}k"


@dataclass(frozen=True)
class Spend:
    purpose: str
    amount: int

    def describe(self):
        return f"spend {self.amount}k on {self.purpose}"


# Write side: the treasurer's ledger. It enforces the rules and records facts.
class TreasurerLedger:
    def __init__(self, projections):
        self.balance = 0
        self.projections = projections

    def handle(self, command):
        if isinstance(command, Contribute):
            if command.amount <= 0:
                return "refused: amount must be positive"
            self.balance += command.amount
            fact = ("contributed", command.household, command.amount)
        else:
            if command.amount > self.balance:
                return f"refused: only {self.balance}k in the fund"
            self.balance -= command.amount
            fact = ("spent", command.purpose, command.amount)
        for projection in self.projections:
            projection.apply(fact)
        return "ok"


# Read side: views shaped for the questions villagers ask, fed by facts.
class NoticeBoard:
    def __init__(self):
        self.by_household = {}
        self.spending = []

    def apply(self, fact):
        kind, name, amount = fact
        if kind == "contributed":
            self.by_household[name] = self.by_household.get(name, 0) + amount
        else:
            self.spending.append(f"{name} {amount}k")

    def ranking(self):
        return sorted(self.by_household.items(), key=lambda pair: (-pair[1], pair[0]))


class FundSummary:
    def __init__(self):
        self.total_in = 0
        self.total_out = 0

    def apply(self, fact):
        kind, _, amount = fact
        if kind == "contributed":
            self.total_in += amount
        else:
            self.total_out += amount


board = NoticeBoard()
summary = FundSummary()
ledger = TreasurerLedger([board, summary])

commands = [
    Contribute("Ong Tu", 500),
    Contribute("Ba Lan", 300),
    Contribute("Ong Tu", 200),
    Spend("the well", 600),
    Spend("a new drum", 500),
    Contribute("Chu Ba", 0),
]
for command in commands:
    print(f"{command.describe()} -> {ledger.handle(command)}")

# Queries never touch the ledger; they read views built for them.
print("Notice board:")
for household, total in board.ranking():
    print(f"  {household}: {total}k")
print(f"Spent: {', '.join(board.spending)}")
print(f"In {summary.total_in}k, out {summary.total_out}k, left {summary.total_in - summary.total_out}k")

# Output:
# Ong Tu gives 500k -> ok
# Ba Lan gives 300k -> ok
# Ong Tu gives 200k -> ok
# spend 600k on the well -> ok
# spend 500k on a new drum -> refused: only 400k in the fund
# Chu Ba gives 0k -> refused: amount must be positive
# Notice board:
#   Ong Tu: 700k
#   Ba Lan: 300k
# Spent: the well 600k
# In 1000k, out 600k, left 400k
