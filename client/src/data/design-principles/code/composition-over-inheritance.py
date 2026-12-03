from abc import ABC, abstractmethod


# Before: each mix of skills is a subclass, fixed when the class is written.
# Inlay without lacquer needs yet another class; a skill cannot be learned later.
class OldCarpenter:
    def make(self, item):
        return f"{item}, joined"


class LacquerCarpenter(OldCarpenter):
    def make(self, item):
        return f"{super().make(item)}, lacquered"


class InlayLacquerCarpenter(LacquerCarpenter):
    def make(self, item):
        return f"{super().make(item)}, inlaid with mother-of-pearl"


print(InlayLacquerCarpenter().make("tea tray"))


# After: a craftsman holds a kit of skills and applies them in order.
class Skill(ABC):
    @abstractmethod
    def apply(self, work):
        ...


class Joinery(Skill):
    def apply(self, work):
        return f"{work}, joined"


class Lacquer(Skill):
    def apply(self, work):
        return f"{work}, lacquered"


class PearlInlay(Skill):
    def apply(self, work):
        return f"{work}, inlaid with mother-of-pearl"


class Craftsman:
    def __init__(self, name, skills):
        self.name = name
        self.skills = list(skills)

    def learn(self, skill):
        self.skills.append(skill)
        return self

    def make(self, item):
        work = item
        for skill in self.skills:
            work = skill.apply(work)
        return f"{self.name}: {work}"


print(Craftsman("Old Hai", [Joinery(), Lacquer(), PearlInlay()]).make("tea tray"))
apprentice = Craftsman("Young Nam", [Joinery(), PearlInlay()])
print(apprentice.make("jewel box"))
print(apprentice.learn(Lacquer()).make("jewel box"))

# Output:
# tea tray, joined, lacquered, inlaid with mother-of-pearl
# Old Hai: tea tray, joined, lacquered, inlaid with mother-of-pearl
# Young Nam: jewel box, joined, inlaid with mother-of-pearl
# Young Nam: jewel box, joined, inlaid with mother-of-pearl, lacquered
