import threading
import time


# A counting semaphore: a board with a fixed number of parking tickets.
class Semaphore:
    def __init__(self, permits):
        self.permits = permits
        self.changed = threading.Condition()

    def acquire(self):
        with self.changed:
            while self.permits == 0:
                self.changed.wait()
            self.permits -= 1

    def release(self):
        with self.changed:
            self.permits += 1
            self.changed.notify()


# The lot hands out a ticket before a motorbike may enter, and takes it back on the way out.
class ParkingLot:
    def __init__(self, spaces):
        self.spaces = spaces
        self.tickets = Semaphore(spaces)
        self.count_lock = threading.Lock()
        self.parked = 0
        self.peak = 0
        self.visits = 0

    def park(self):
        self.tickets.acquire()
        try:
            with self.count_lock:
                self.parked += 1
                self.peak = max(self.peak, self.parked)
            time.sleep(0.03)  # the rider is at the market
            with self.count_lock:
                self.parked -= 1
                self.visits += 1
        finally:
            self.tickets.release()


class Rider:
    def __init__(self, name, lot):
        self.name = name
        self.lot = lot

    def run(self):
        self.lot.park()


lot = ParkingLot(spaces=3)
riders = [Rider(f"rider {number}", lot) for number in range(1, 9)]
threads = [threading.Thread(target=rider.run) for rider in riders]
for thread in threads:
    thread.start()
for thread in threads:
    thread.join()

# Which riders waited changes on every run; the limit and the totals do not.
print(f"{len(riders)} riders came for {lot.spaces} spaces")
print(f"Visits completed: {lot.visits}")
print(f"Most motorbikes parked at once: {lot.peak}")
print(f"Tickets back on the board: {lot.tickets.permits}")

# Output:
# 8 riders came for 3 spaces
# Visits completed: 8
# Most motorbikes parked at once: 3
# Tickets back on the board: 3
