from abc import ABC, abstractmethod


# Before: the wedding builds its own partners, so they cannot be swapped,
# and a rehearsal cannot run without hiring the real band.
class HallKitchen:
    def cook(self, guests):
        return f"Hall kitchen cooks for {guests} guests"


class BrassBand:
    def perform(self):
        return "The brass band plays"


class OldWedding:
    def __init__(self):
        self.kitchen = HallKitchen()
        self.band = BrassBand()

    def hold(self, guests):
        return [self.kitchen.cook(guests), self.band.perform()]


for line in OldWedding().hold(120):
    print(line)


# After: the wedding receives its partners; the matchmaker does the wiring.
class Caterer(ABC):
    @abstractmethod
    def serve(self, guests):
        ...


class Music(ABC):
    @abstractmethod
    def play(self):
        ...


class VillageCaterer(Caterer):
    def serve(self, guests):
        return f"Village cooks serve {guests} guests"


class QuanHoSingers(Music):
    def play(self):
        return "Quan ho singers trade love duets"


class SilentMusic(Music):
    def play(self):
        return "(rehearsal: no music)"


class Wedding:
    def __init__(self, caterer, music):
        self.caterer = caterer
        self.music = music

    def hold(self, guests):
        return [self.caterer.serve(guests), self.music.play()]


class Matchmaker:
    """The one place that decides who works with whom."""

    def arrange(self):
        return Wedding(VillageCaterer(), QuanHoSingers())


for line in Matchmaker().arrange().hold(120):
    print(line)
for line in Wedding(VillageCaterer(), SilentMusic()).hold(10):
    print(line)

# Output:
# Hall kitchen cooks for 120 guests
# The brass band plays
# Village cooks serve 120 guests
# Quan ho singers trade love duets
# Village cooks serve 10 guests
# (rehearsal: no music)
