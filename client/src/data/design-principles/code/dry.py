# Before: the market fee rule is written twice. It was raised to 8%
# on the invoice, but the daily report still tells the old 10% version.
class OldInvoice:
    def fee(self, amount):
        return amount * 8 // 100


class OldDailyReport:
    def fees(self, amounts):
        return sum(amount * 10 // 100 for amount in amounts)


print(f"Invoice fee on 200k: {OldInvoice().fee(200)}k")
print(f"Report fee on 200k: {OldDailyReport().fees([200])}k")


# After: the rule has one authoritative home; everyone else asks it.
class MarketFee:
    RATE_PERCENT = 8

    def fee_for(self, amount):
        return amount * self.RATE_PERCENT // 100


class Invoice:
    def __init__(self, rule):
        self.rule = rule

    def total(self, amount):
        return amount + self.rule.fee_for(amount)


class DailyReport:
    def __init__(self, rule):
        self.rule = rule

    def fees_collected(self, amounts):
        return sum(self.rule.fee_for(amount) for amount in amounts)


rule = MarketFee()
print(f"Invoice for 200k: {Invoice(rule).total(200)}k")
print(f"Report fees on 200k and 150k: {DailyReport(rule).fees_collected([200, 150])}k")

# Output:
# Invoice fee on 200k: 16k
# Report fee on 200k: 20k
# Invoice for 200k: 216k
# Report fees on 200k and 150k: 28k
