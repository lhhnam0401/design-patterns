from abc import ABC, abstractmethod


# Before: the understudy inherits from the lead singer but breaks the
# lead's promise to sing, so code written for LeadSinger fails with it.
class LeadSinger:
    def __init__(self, name):
        self.name = name

    def sing(self, verse):
        return f"{self.name} sings {verse}"


class MimeUnderstudy(LeadSinger):
    def sing(self, verse):
        raise RuntimeError(f"{self.name} only mimes")


def old_show(cast, verse):
    for singer in cast:
        try:
            print(singer.sing(verse))
        except RuntimeError as error:
            print(f"Show stopped: {error}")
            return


old_show([LeadSinger("Dao Hai"), MimeUnderstudy("Dao Tu")], "the lament at the pagoda gate")


# After: Performer states the promise; every subtype keeps it,
# and the mime gets a role of its own instead of a broken one.
class Performer(ABC):
    """Contract: performs any scene it is given and returns the line the audience hears."""

    def __init__(self, name):
        self.name = name

    @abstractmethod
    def perform(self, scene):
        ...


class LeadActor(Performer):
    def perform(self, scene):
        return f"{self.name} sings {scene}"


class Understudy(Performer):
    def perform(self, scene):
        return f"{self.name} sings {scene}, a beat slower"


class Clown:
    """Not a Performer: the clown has a different job, so it is not forced into that type."""

    def __init__(self, name):
        self.name = name

    def jest(self):
        return f"{self.name} tells a joke between the acts"


class Show:
    def __init__(self, lead):
        self.lead = lead

    def run(self, scenes):
        return [self.lead.perform(scene) for scene in scenes]


scenes = ["the lament at the pagoda gate", "the farewell by the river"]
for lead in [LeadActor("Dao Hai"), Understudy("Dao Tu")]:
    for line in Show(lead).run(scenes):
        print(line)
print(Clown("Anh He").jest())

# Output:
# Dao Hai sings the lament at the pagoda gate
# Show stopped: Dao Tu only mimes
# Dao Hai sings the lament at the pagoda gate
# Dao Hai sings the farewell by the river
# Dao Tu sings the lament at the pagoda gate, a beat slower
# Dao Tu sings the farewell by the river, a beat slower
# Anh He tells a joke between the acts
