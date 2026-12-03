import threading
import time


# The mutex: one key to the bridge. Whoever holds it crosses; everyone else waits.
class Mutex:
    def __init__(self):
        self._lock = threading.Lock()

    def acquire(self):
        self._lock.acquire()

    def release(self):
        self._lock.release()


# The monitor: the bridge keeps its own state and takes the mutex in every method,
# so callers cannot forget to lock.
class MonkeyBridge:
    def __init__(self):
        self.mutex = Mutex()
        self.crossings = 0
        self.on_bridge = 0
        self.peak = 0

    def cross(self):
        self.mutex.acquire()
        try:
            self.on_bridge += 1
            self.peak = max(self.peak, self.on_bridge)
            count = self.crossings
            time.sleep(0.005)  # a few careful steps on the bamboo
            self.crossings = count + 1  # read, wait, write: only safe under the lock
            self.on_bridge -= 1
        finally:
            self.mutex.release()

    def total_crossings(self):
        self.mutex.acquire()
        try:
            return self.crossings
        finally:
            self.mutex.release()


# A thread that crosses the bridge several times.
class Villager:
    def __init__(self, name, trips, bridge):
        self.name = name
        self.trips = trips
        self.bridge = bridge

    def run(self):
        for _ in range(self.trips):
            self.bridge.cross()


bridge = MonkeyBridge()
villagers = [Villager("Lan", 4, bridge), Villager("Minh", 4, bridge), Villager("Hoa", 4, bridge)]
threads = [threading.Thread(target=villager.run) for villager in villagers]
for thread in threads:
    thread.start()
for thread in threads:
    thread.join()

# Who crosses when changes on every run; the counts and the limit do not.
print(", ".join(f"{villager.name} crossed {villager.trips} times" for villager in villagers))
print(f"Crossings recorded: {bridge.total_crossings()}")
print(f"Most people on the bridge at once: {bridge.peak}")

# Output:
# Lan crossed 4 times, Minh crossed 4 times, Hoa crossed 4 times
# Crossings recorded: 12
# Most people on the bridge at once: 1
