# Before: one function reads the replies, decides the seating and words
# the chart. Changing the table size means reading past the parsing and the text.
def old_seating(rsvp_text, table_size):
    replies = [line.split(":") for line in rsvp_text.strip().split("\n")]
    coming = [name.strip() for name, answer in replies if answer.strip() == "yes"]
    lines = []
    for start in range(0, len(coming), table_size):
        lines.append(f"Table {start // table_size + 1}: {', '.join(coming[start:start + table_size])}")
    return lines


RSVP = """
Co Lan: yes
Chu Tu: no
Bac Hai: yes
Anh Nam: yes
"""

for line in old_seating(RSVP, 2):
    print(line)


# After: input, rules and display each live in their own part of the house.
class Guest:
    def __init__(self, name, coming):
        self.name = name
        self.coming = coming


class RsvpReader:
    """Input: knows the reply format and nothing about tables."""

    def read(self, text):
        guests = []
        for line in text.strip().split("\n"):
            name, answer = line.split(":")
            guests.append(Guest(name.strip(), answer.strip() == "yes"))
        return guests


class Seating:
    """Rules: decides who sits where, and nothing about text."""

    def __init__(self, table_size):
        self.table_size = table_size

    def assign(self, guests):
        coming = [guest.name for guest in guests if guest.coming]
        return [coming[start:start + self.table_size] for start in range(0, len(coming), self.table_size)]


class SeatingChart:
    """Display: words the chart, and nothing about the rules."""

    def render(self, tables):
        return [f"Table {number}: {', '.join(names)}" for number, names in enumerate(tables, start=1)]


guests = RsvpReader().read(RSVP)
chart = SeatingChart()
for table_size in [2, 3]:
    for line in chart.render(Seating(table_size).assign(guests)):
        print(line)

# Output:
# Table 1: Co Lan, Bac Hai
# Table 2: Anh Nam
# Table 1: Co Lan, Bac Hai
# Table 2: Anh Nam
# Table 1: Co Lan, Bac Hai, Anh Nam
