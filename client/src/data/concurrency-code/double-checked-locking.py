import threading
import time


# The thing that is expensive to make: opening the temple takes real work.
class Gate:
    openings = 0

    def __init__(self):
        time.sleep(0.02)  # unbar the doors, light the incense
        Gate.openings += 1


# The keeper looks through the door first, takes the key only when the gate seems shut,
# and looks again once he holds the key, because someone may have opened it meanwhile.
class TempleKeeper:
    def __init__(self):
        self._gate = None
        self._key = threading.Lock()
        self.key_taken = 0

    def open_gate(self):
        if self._gate is None:  # first check, without the key: cheap
            with self._key:
                self.key_taken += 1
                if self._gate is None:  # second check, holding the key: certain
                    self._gate = Gate()
        return self._gate


keeper = TempleKeeper()
seen = []
seen_lock = threading.Lock()


def visit():
    gate = keeper.open_gate()
    with seen_lock:
        seen.append(gate)


# Eight early visitors wait at the door and all try at the same moment.
dawn = threading.Event()


def early_visit():
    dawn.wait()
    visit()


early = [threading.Thread(target=early_visit) for _ in range(8)]
for thread in early:
    thread.start()
dawn.set()
for thread in early:
    thread.join()
key_taken_at_dawn = keeper.key_taken

# Five more come later, when the gate already stands open.
late = [threading.Thread(target=visit) for _ in range(5)]
for thread in late:
    thread.start()
for thread in late:
    thread.join()

# How many early visitors reached for the key changes on every run; the rest does not.
print(f"Visitors: {len(seen)}")
print(f"Gate opened: {Gate.openings} time")
print(f"Every visitor found the same gate: {'yes' if all(gate is seen[0] for gate in seen) else 'no'}")
print(f"Late visitors who needed the key: {keeper.key_taken - key_taken_at_dawn}")

# Output:
# Visitors: 13
# Gate opened: 1 time
# Every visitor found the same gate: yes
# Late visitors who needed the key: 0
