from abc import ABC, abstractmethod


# Before: the owner sends for Mr Ba by name and calls his own way of working.
# When Mr Ba is away at a wedding, the doors wait for him.
class MrBaWorkshop:
    def __init__(self, free):
        self.free = free

    def make_door_ba_style(self, room):
        return f"Mr Ba fits a carved door to the {room}"


class OldHouseOwner:
    def __init__(self):
        self.carpenter = MrBaWorkshop(free=False)

    def fit_doors(self, rooms):
        if not self.carpenter.free:
            return ["Waiting for Mr Ba to come back"]
        return [self.carpenter.make_door_ba_style(room) for room in rooms]


for line in OldHouseOwner().fit_doors(["main room", "kitchen"]):
    print(line)


# After: the owner asks for "a carpenter"; any carpenter will do.
class Carpenter(ABC):
    @abstractmethod
    def make_door(self, room):
        ...

    @abstractmethod
    def is_free(self):
        ...


class MrBa(Carpenter):
    def __init__(self, free):
        self.free = free

    def make_door(self, room):
        return f"Mr Ba fits a carved door to the {room}"

    def is_free(self):
        return self.free


class MrTu(Carpenter):
    def __init__(self, free):
        self.free = free

    def make_door(self, room):
        return f"Mr Tu fits a plain door to the {room}"

    def is_free(self):
        return self.free


class Guild:
    def __init__(self, carpenters):
        self.carpenters = carpenters

    def find_free(self):
        return next(carpenter for carpenter in self.carpenters if carpenter.is_free())


class HouseOwner:
    def fit_doors(self, carpenter, rooms):
        return [carpenter.make_door(room) for room in rooms]


guild = Guild([MrBa(free=False), MrTu(free=True)])
for line in HouseOwner().fit_doors(guild.find_free(), ["main room", "kitchen"]):
    print(line)

# Output:
# Waiting for Mr Ba to come back
# Mr Tu fits a plain door to the main room
# Mr Tu fits a plain door to the kitchen
