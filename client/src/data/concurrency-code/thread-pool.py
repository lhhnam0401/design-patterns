import queue
import threading
import time


# A fixed team of worker threads that take tasks from one shared queue.
class ThreadPool:
    def __init__(self, size):
        self.size = size
        self.tasks = queue.Queue()
        self.workers = [threading.Thread(target=self._work) for _ in range(size)]
        for worker in self.workers:
            worker.start()

    def submit(self, task):
        self.tasks.put(task)

    def shutdown(self):
        for _ in self.workers:
            self.tasks.put(None)  # one stop signal per worker, after all real tasks
        for worker in self.workers:
            worker.join()

    def _work(self):
        while True:
            task = self.tasks.get()
            if task is None:
                return
            task.run()


# One field to plant: the unit of work handed to the pool.
class FieldTask:
    def __init__(self, owner, area, record):
        self.owner = owner
        self.area = area
        self.record = record

    def run(self):
        self.record.start()
        time.sleep(0.005 * self.area)  # bigger fields take longer
        self.record.finish(self.owner, self.area)


# Shared tally of the day's work, guarded by its own lock.
class Tally:
    def __init__(self):
        self.lock = threading.Lock()
        self.planting_now = 0
        self.most_at_once = 0
        self.fields = []
        self.area = 0

    def start(self):
        with self.lock:
            self.planting_now += 1
            self.most_at_once = max(self.most_at_once, self.planting_now)

    def finish(self, owner, area):
        with self.lock:
            self.planting_now -= 1
            self.fields.append(owner)
            self.area += area


fields = [("Lan", 4), ("Minh", 3), ("Hoa", 5), ("Tâm", 2), ("Bình", 4),
          ("Cúc", 3), ("Đào", 2), ("Sơn", 5), ("Hải", 3), ("Yến", 3)]
tally = Tally()
pool = ThreadPool(size=3)
for owner, area in fields:
    pool.submit(FieldTask(owner, area, tally))
pool.shutdown()

# Which worker planted which field changes on every run; the totals do not.
print(f"{len(fields)} fields planted by a team of {pool.size}")
print(f"Threads started: {len(pool.workers)}, not one per field")
print(f"Total area: {tally.area} sào")
print(f"Most fields planted at once: {tally.most_at_once}")
print(f"Every field planted exactly once: {'yes' if sorted(tally.fields) == sorted(owner for owner, _ in fields) else 'no'}")

# Output:
# 10 fields planted by a team of 3
# Threads started: 3, not one per field
# Total area: 34 sào
# Most fields planted at once: 3
# Every field planted exactly once: yes
