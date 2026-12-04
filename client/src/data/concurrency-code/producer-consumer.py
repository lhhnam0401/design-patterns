import threading
import time
from collections import deque


# The bounded buffer: pickers wait while it is full, the roaster while it is empty.
class TeaBasket:
    def __init__(self, capacity):
        self.capacity = capacity
        self.items = deque()
        self.peak = 0
        self.changed = threading.Condition()

    def put(self, bundle):
        with self.changed:
            while len(self.items) >= self.capacity:
                self.changed.wait()
            self.items.append(bundle)
            self.peak = max(self.peak, len(self.items))
            self.changed.notify_all()

    def take(self):
        with self.changed:
            while not self.items:
                self.changed.wait()
            bundle = self.items.popleft()
            self.changed.notify_all()
            return bundle


# Producer: picks bundles at its own pace and drops each one in the basket.
class TeaPicker:
    def __init__(self, name, bundles, basket):
        self.name = name
        self.bundles = bundles
        self.basket = basket

    def run(self):
        for number in range(1, self.bundles + 1):
            time.sleep(0.01)  # picking takes a moment
            self.basket.put(f"{self.name}-{number}")
        self.basket.put(None)  # end-of-work marker, one per picker


# Consumer: roasts whatever is in the basket, slower than the pickers pick.
class TeaRoaster:
    def __init__(self, basket, pickers):
        self.basket = basket
        self.pickers = pickers
        self.roasted = []

    def run(self):
        finished = 0
        while finished < self.pickers:
            bundle = self.basket.take()
            if bundle is None:
                finished += 1
                continue
            time.sleep(0.02)  # roasting is slower than picking
            self.roasted.append(bundle)


basket = TeaBasket(capacity=2)
pickers = [TeaPicker("Lan", 3, basket), TeaPicker("Mai", 3, basket)]
roaster = TeaRoaster(basket, len(pickers))

threads = [threading.Thread(target=worker.run) for worker in [*pickers, roaster]]
for thread in threads:
    thread.start()
for thread in threads:
    thread.join()

# Threads interleave differently on every run, so print only what the pattern guarantees.
print(", ".join(f"{picker.name} picked {picker.bundles} bundles" for picker in pickers))
print(f"Roasted {len(roaster.roasted)} bundles: {', '.join(sorted(roaster.roasted))}")
in_order = all(
    [bundle for bundle in roaster.roasted if bundle.startswith(picker.name)]
    == [f"{picker.name}-{number}" for number in range(1, picker.bundles + 1)]
    for picker in pickers
)
print(f"Each picker's bundles roasted in picking order: {'yes' if in_order else 'no'}")
print(f"Basket never held more than {basket.capacity} bundles: {'yes' if basket.peak <= basket.capacity else 'no'}")

# Output:
# Lan picked 3 bundles, Mai picked 3 bundles
# Roasted 6 bundles: Lan-1, Lan-2, Lan-3, Mai-1, Mai-2, Mai-3
# Each picker's bundles roasted in picking order: yes
# Basket never held more than 2 bundles: yes
