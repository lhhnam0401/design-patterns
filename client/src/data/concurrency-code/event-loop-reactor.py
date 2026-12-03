import queue
import threading
import time

PRICES = {"tea": 5000, "peanut candy": 3000}


# The reactor: one loop, one queue of events, one handler per kind of event.
# Any thread may post an event; only the loop thread ever runs a handler.
class Reactor:
    def __init__(self):
        self.events = queue.Queue()
        self.handlers = {}
        self.running_now = 0
        self.most_at_once = 0
        self.handled = 0

    def register(self, kind, handler):
        self.handlers[kind] = handler

    def post(self, event):
        self.events.put(event)

    def run(self):
        while True:
            kind, payload = self.events.get()  # wait for the next event
            if kind == "close":
                return
            self.running_now += 1
            self.most_at_once = max(self.most_at_once, self.running_now)
            self.handlers[kind](payload)  # handlers must be short: nothing else runs meanwhile
            self.handled += 1
            self.running_now -= 1


# The tea stall: short handlers that only touch the stall's own state.
class TeaStall:
    def __init__(self, reactor):
        self.served = {"tea": 0, "peanut candy": 0}
        self.cash = 0
        self.bills = 0
        reactor.register("tea", self.serve_tea)
        reactor.register("peanut candy", self.serve_candy)
        reactor.register("pay", self.take_payment)

    def serve_tea(self, customer):
        self.served["tea"] += 1

    def serve_candy(self, customer):
        self.served["peanut candy"] += 1

    def take_payment(self, amount):
        self.cash += amount
        self.bills += 1


# Customers sit on their own stools (threads) and call out orders whenever they like.
class Customer:
    def __init__(self, name, orders, reactor):
        self.name = name
        self.orders = orders
        self.reactor = reactor

    def run(self):
        for item in self.orders:
            time.sleep(0.005)
            self.reactor.post((item, self.name))
        self.reactor.post(("pay", sum(PRICES[item] for item in self.orders)))


reactor = Reactor()
stall = TeaStall(reactor)
customers = [
    Customer("Lan", ["tea", "tea", "peanut candy"], reactor),
    Customer("Minh", ["tea", "peanut candy"], reactor),
    Customer("Hoa", ["tea", "tea"], reactor),
]
loop = threading.Thread(target=reactor.run)
loop.start()
threads = [threading.Thread(target=customer.run) for customer in customers]
for thread in threads:
    thread.start()
for thread in threads:
    thread.join()
reactor.post(("close", None))
loop.join()

# The order in which calls arrive changes on every run; the totals do not.
print(f"Events handled: {reactor.handled}")
print(f"Served {stall.served['tea']} tea, {stall.served['peanut candy']} peanut candy; {stall.bills} bills paid")
print(f"Cash in the tin: {stall.cash} đồng")
print(f"Most handlers running at once: {reactor.most_at_once}")

# Output:
# Events handled: 10
# Served 5 tea, 2 peanut candy; 3 bills paid
# Cash in the tin: 31000 đồng
# Most handlers running at once: 1
