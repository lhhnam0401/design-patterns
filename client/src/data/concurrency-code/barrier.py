import threading
import time


# A reusable barrier: each party that arrives waits until all have arrived,
# then everyone goes on together and the barrier resets for the next round.
class Barrier:
    def __init__(self, parties):
        self.parties = parties
        self.arrived = 0
        self.generation = 0
        self.changed = threading.Condition()

    def wait(self):
        with self.changed:
            generation = self.generation
            self.arrived += 1
            if self.arrived == self.parties:
                self.arrived = 0
                self.generation += 1  # open the gate and start a fresh round
                self.changed.notify_all()
                return
            while generation == self.generation:
                self.changed.wait()


# The feast keeps count of who has sat down in each round.
class Feast:
    def __init__(self, guests, rounds):
        self.barrier = Barrier(guests)
        self.lock = threading.Lock()
        self.seated = {course: 0 for course in rounds}
        self.early_bites = 0

    def sit_down(self, course):
        with self.lock:
            self.seated[course] += 1
        self.barrier.wait()  # nobody eats until the whole tray is seated

    def take_bite(self, course):
        with self.lock:
            if self.seated[course] < self.barrier.parties:
                self.early_bites += 1


class Guest:
    def __init__(self, name, delay, feast, courses):
        self.name = name
        self.delay = delay
        self.feast = feast
        self.courses = courses

    def run(self):
        for course in self.courses:
            time.sleep(self.delay)  # some guests walk slowly from the gate
            self.feast.sit_down(course)
            self.feast.take_bite(course)


courses = ["main tray", "sweet soup"]
feast = Feast(guests=4, rounds=courses)
guests = [Guest(name, delay, feast, courses) for name, delay in
          [("Grandpa Tư", 0.03), ("Aunt Ba", 0.01), ("Lan", 0.0), ("Minh", 0.02)]]
threads = [threading.Thread(target=guest.run) for guest in guests]
for thread in threads:
    thread.start()
for thread in threads:
    thread.join()

# Who sat down first changes on every run; the barrier's promise does not.
print(f"{len(guests)} guests at one tray, {len(courses)} courses")
for course in courses:
    print(f"{course}: {feast.seated[course]} seated before the first bite")
print(f"Anyone ate before the tray was full: {'yes' if feast.early_bites else 'no'}")

# Output:
# 4 guests at one tray, 2 courses
# main tray: 4 seated before the first bite
# sweet soup: 4 seated before the first bite
# Anyone ate before the tray was full: no
