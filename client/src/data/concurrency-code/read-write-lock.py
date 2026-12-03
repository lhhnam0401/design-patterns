import threading
import time


# Many readers or one writer, never both. A waiting writer stops new readers from
# slipping in, so a steady stream of readers cannot keep the writer out forever.
class ReadWriteLock:
    def __init__(self):
        self.changed = threading.Condition()
        self.readers = 0
        self.writing = False
        self.writers_waiting = 0

    def acquire_read(self):
        with self.changed:
            while self.writing or self.writers_waiting:
                self.changed.wait()
            self.readers += 1

    def release_read(self):
        with self.changed:
            self.readers -= 1
            if self.readers == 0:
                self.changed.notify_all()

    def acquire_write(self):
        with self.changed:
            self.writers_waiting += 1
            while self.writing or self.readers:
                self.changed.wait()
            self.writers_waiting -= 1
            self.writing = True

    def release_write(self):
        with self.changed:
            self.writing = False
            self.changed.notify_all()


# The village register. Reading takes the shared side of the lock, recording the exclusive side.
class VillageRegister:
    def __init__(self):
        self.lock = ReadWriteLock()
        self.names = []
        self.count = 0  # written after the name, so a torn read would see them disagree
        self.stats = threading.Lock()
        self.reading_now = 0
        self.most_readers = 0
        self.torn_reads = 0
        self.shared_writes = 0

    def read(self):
        self.lock.acquire_read()
        try:
            with self.stats:
                self.reading_now += 1
                self.most_readers = max(self.most_readers, self.reading_now)
            if len(self.names) != self.count:
                self.torn_reads += 1
            time.sleep(0.02)  # reading a page takes a while
            with self.stats:
                self.reading_now -= 1
            return self.count
        finally:
            self.lock.release_read()

    def record(self, name):
        self.lock.acquire_write()
        try:
            if self.reading_now:
                self.shared_writes += 1
            self.names.append(name)
            time.sleep(0.01)  # the ink is still wet
            self.count += 1
        finally:
            self.lock.release_write()


class Reader:
    def __init__(self, register, visits):
        self.register = register
        self.visits = visits

    def run(self):
        for _ in range(self.visits):
            self.register.read()


class Scribe:
    def __init__(self, register, names):
        self.register = register
        self.names = names

    def run(self):
        for name in self.names:
            time.sleep(0.015)
            self.register.record(name)


register = VillageRegister()
readers = [Reader(register, 3) for _ in range(4)]
scribe = Scribe(register, ["Lan", "Minh", "Hoa"])
threads = [threading.Thread(target=worker.run) for worker in [*readers, scribe]]
for thread in threads:
    thread.start()
for thread in threads:
    thread.join()

# How reads and writes interleave changes on every run; these facts do not.
print(f"{len(readers)} readers opened the register {sum(reader.visits for reader in readers)} times")
print(f"Scribe recorded {len(scribe.names)} names; the register holds {register.count}")
print(f"Several readers at once: {'yes' if register.most_readers > 1 else 'no'}")
print(f"Anyone read a half-written entry: {'yes' if register.torn_reads else 'no'}")
print(f"The scribe ever wrote while someone read: {'yes' if register.shared_writes else 'no'}")

# Output:
# 4 readers opened the register 12 times
# Scribe recorded 3 names; the register holds 3
# Several readers at once: yes
# Anyone read a half-written entry: no
# The scribe ever wrote while someone read: no
