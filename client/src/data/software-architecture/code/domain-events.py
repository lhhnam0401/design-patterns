from dataclasses import dataclass


# A domain event: a business fact, named in the past tense, immutable.
@dataclass(frozen=True)
class WeddingAnnounced:
    groom_household: str
    bride_household: str
    day: int


# An entity that records events instead of calling the neighbours itself.
class Household:
    def __init__(self, name, busy_days):
        self.name = name
        self.busy_days = set(busy_days)
        self._events = []

    def announce_wedding(self, bride, day):
        if day in self.busy_days or day in bride.busy_days:
            raise ValueError(f"day {day} is not free for both households")
        self.busy_days.add(day)
        bride.busy_days.add(day)
        self._events.append(WeddingAnnounced(self.name, bride.name, day))

    def pull_events(self):
        events, self._events = self._events, []
        return events


# A domain service: a rule that belongs to neither household alone.
class WeddingDateService:
    def choose_date(self, groom, bride, auspicious_days):
        for day in auspicious_days:
            if day not in groom.busy_days and day not in bride.busy_days:
                return day
        raise ValueError("no auspicious day is free for both households")


# Delivers events to whoever subscribed, after the change is done.
class EventDispatcher:
    def __init__(self):
        self._handlers = {}

    def subscribe(self, event_type, handler):
        self._handlers.setdefault(event_type, []).append(handler)

    def publish(self, events):
        for event in events:
            for handler in self._handlers.get(type(event), []):
                handler(event)


dispatcher = EventDispatcher()
dispatcher.subscribe(WeddingAnnounced, lambda e: print(f"  village hall: booked for day {e.day}"))
dispatcher.subscribe(WeddingAnnounced, lambda e: print(f"  neighbours: prepare gifts for {e.groom_household} and {e.bride_household}"))

groom = Household("Nha ong Tu", busy_days=[3, 8])
bride = Household("Nha ba Lan", busy_days=[5])
day = WeddingDateService().choose_date(groom, bride, auspicious_days=[3, 5, 12, 18])
print(f"auspicious day free for both: {day}")

groom.announce_wedding(bride, day)
print(f"{groom.name} announced a wedding; nobody has been told yet")
dispatcher.publish(groom.pull_events())
print(f"events still pending: {len(groom.pull_events())}")

try:
    groom.announce_wedding(bride, 12)
except ValueError as error:
    print(f"refused: {error}")

# Output:
# auspicious day free for both: 12
# Nha ong Tu announced a wedding; nobody has been told yet
#   village hall: booked for day 12
#   neighbours: prepare gifts for Nha ong Tu and Nha ba Lan
# events still pending: 0
# refused: day 12 is not free for both households
