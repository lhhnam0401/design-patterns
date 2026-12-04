import queue
import threading

STOP = object()


# An actor owns its state and a mailbox. Others may only send it messages;
# its own thread takes them out one at a time, so the state needs no lock.
class Actor:
    def __init__(self):
        self.mailbox = queue.Queue()
        self.handled = 0
        self.thread = threading.Thread(target=self._loop)

    def start(self):
        self.thread.start()
        return self

    def send(self, message):
        self.mailbox.put(message)

    def stop(self):
        self.send(STOP)  # queued behind every message already sent
        self.thread.join()

    def receive(self, message):
        raise NotImplementedError

    def _loop(self):
        while True:
            message = self.mailbox.get()
            if message is STOP:
                return
            self.receive(message)
            self.handled += 1


# The village granary: only its own thread ever changes the rice count.
class Granary(Actor):
    def __init__(self):
        super().__init__()
        self.rice = 0
        self.deposits = 0

    def receive(self, message):
        kind, value = message
        if kind == "deposit":
            self.rice += value
            self.deposits += 1
        elif kind == "balance":
            value.put(self.rice)  # reply through the mailbox the asker gave us


# A household keeps half of each harvest and sends the other half to the granary.
class Household(Actor):
    def __init__(self, name, granary):
        super().__init__()
        self.name = name
        self.granary = granary
        self.stored = 0

    def receive(self, message):
        kind, kilograms = message
        if kind == "harvest":
            self.stored += kilograms // 2
            self.granary.send(("deposit", kilograms - kilograms // 2))


granary = Granary().start()
households = [Household("Lan", granary).start(), Household("Minh", granary).start()]
harvests = {"Lan": [4, 6, 2], "Minh": [8, 6, 4]}
for house in households:
    for kilograms in harvests[house.name]:
        house.send(("harvest", kilograms))
for house in households:
    house.stop()

reply = queue.Queue()
granary.send(("balance", reply))
balance = reply.get()
granary.stop()

# Messages from the two houses reach the granary in a different order on every run; the totals do not.
print(", ".join(f"{house.name}'s house keeps {house.stored} kg" for house in households))
print(f"Granary holds {balance} kg from {granary.deposits} deposits")
print(f"Messages handled: {granary.handled + sum(house.handled for house in households)}")

# Output:
# Lan's house keeps 6 kg, Minh's house keeps 9 kg
# Granary holds 15 kg from 6 deposits
# Messages handled: 13
