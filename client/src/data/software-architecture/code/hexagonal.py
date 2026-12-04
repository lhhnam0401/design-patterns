from abc import ABC, abstractmethod


# Ports: what the core needs from the outside world, in the core's own words.
class Stock(ABC):
    @abstractmethod
    def available(self, item):
        ...

    @abstractmethod
    def take(self, item, kilos):
        ...


class Notifier(ABC):
    @abstractmethod
    def send(self, buyer, message):
        ...


# The core: market rules only. No database, no horn, no text parsing.
class OrderDesk:
    def __init__(self, stock, notifier):
        self.stock = stock
        self.notifier = notifier

    def place_order(self, buyer, item, kilos):
        if kilos <= 0:
            return "rejected: order at least 1 kg"
        left = self.stock.available(item)
        if left < kilos:
            self.notifier.send(buyer, f"only {left} kg of {item} left")
            return "rejected: not enough stock"
        self.stock.take(item, kilos)
        self.notifier.send(buyer, f"{kilos} kg of {item} loaded")
        return "accepted"


# Driven adapters: plug a port into one technology. Tests use the in-memory one.
class InMemoryStock(Stock):
    def __init__(self, kilos_by_item):
        self.kilos = dict(kilos_by_item)

    def available(self, item):
        return self.kilos.get(item, 0)

    def take(self, item, kilos):
        self.kilos[item] -= kilos


class HornNotifier(Notifier):
    def send(self, buyer, message):
        print(f"  [horn to {buyer}] {message}")


class SmsNotifier(Notifier):
    def __init__(self):
        self.outbox = []

    def send(self, buyer, message):
        self.outbox.append(f"SMS to {buyer}: {message}")


# Driving adapter: turns a line of text into a call on the core.
class TextOrderAdapter:
    def __init__(self, desk):
        self.desk = desk

    def handle(self, line):
        buyer, order = line.split(": ")
        kilos, item = order.split(" kg ")
        result = self.desk.place_order(buyer, item, int(kilos))
        print(f"{line} -> {result}")


stock = InMemoryStock({"mango": 50, "pomelo": 20})
landing = TextOrderAdapter(OrderDesk(stock, HornNotifier()))
landing.handle("Ba Tu: 30 kg mango")
landing.handle("Chu Nam: 25 kg mango")
landing.handle("Co Hai: 0 kg pomelo")

# Same core, another adapter: OrderDesk is not touched.
sms = SmsNotifier()
TextOrderAdapter(OrderDesk(stock, sms)).handle("Co Ba: 5 kg pomelo")
for message in sms.outbox:
    print(message)

# Output:
#   [horn to Ba Tu] 30 kg of mango loaded
# Ba Tu: 30 kg mango -> accepted
#   [horn to Chu Nam] only 20 kg of mango left
# Chu Nam: 25 kg mango -> rejected: not enough stock
# Co Hai: 0 kg pomelo -> rejected: order at least 1 kg
# Co Ba: 5 kg pomelo -> accepted
# SMS to Co Ba: 5 kg of pomelo loaded
