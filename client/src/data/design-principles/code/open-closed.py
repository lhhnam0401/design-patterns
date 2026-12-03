from abc import ABC, abstractmethod


# Before: every new kind of extension means editing the price rules
# inside the house, the part of the code that already works.
class FixedHouse:
    def __init__(self):
        self.extensions = []

    def add(self, kind):
        self.extensions.append(kind)

    def total(self):
        total = 300
        for kind in self.extensions:
            if kind == "kitchen":
                total += 40
            elif kind == "veranda":
                total += 25
            else:
                raise ValueError(f"unknown extension: {kind}")
        return total


old = FixedHouse()
old.add("kitchen")
old.add("veranda")
print(f"Old house with {', '.join(old.extensions)}: {old.total()}m")


# After: the house is closed; each extension is new code behind one interface.
class Extension(ABC):
    @abstractmethod
    def cost(self):
        ...

    @abstractmethod
    def describe(self):
        ...


class KitchenLeanTo(Extension):
    def cost(self):
        return 40

    def describe(self):
        return "kitchen lean-to"


class Veranda(Extension):
    def cost(self):
        return 25

    def describe(self):
        return "front veranda"


class House:
    FRAME_COST = 300

    def __init__(self):
        self.extensions = []

    def add_extension(self, extension):
        self.extensions.append(extension)
        return self

    def total_cost(self):
        return self.FRAME_COST + sum(extension.cost() for extension in self.extensions)

    def plan(self):
        return ["three-room frame"] + [extension.describe() for extension in self.extensions]


# Added a year later as a new class; House is not edited.
class RiceLoft(Extension):
    def cost(self):
        return 30

    def describe(self):
        return "rice loft"


house = House().add_extension(KitchenLeanTo()).add_extension(Veranda())
print(f"{', '.join(house.plan())}: {house.total_cost()}m")
house.add_extension(RiceLoft())
print(f"{', '.join(house.plan())}: {house.total_cost()}m")

# Output:
# Old house with kitchen, veranda: 365m
# three-room frame, kitchen lean-to, front veranda: 365m
# three-room frame, kitchen lean-to, front veranda, rice loft: 395m
