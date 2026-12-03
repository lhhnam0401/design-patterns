# Stand-in for a table: prints the SQL a real database would receive.
class Table:
    def __init__(self):
        self.rows = {}

    def select(self, row_id):
        print(f"  SQL: SELECT * FROM villagers WHERE id = {row_id}")
        return dict(self.rows[row_id])

    def write(self, row):
        verb = "UPDATE" if row["id"] in self.rows else "INSERT"
        print(f"  SQL: {verb} villagers {row['id']}: {row['name']}, {row['hamlet']}")
        self.rows[row["id"]] = dict(row)


# Active Record: the object is a row, and it saves itself.
class ActiveVillager:
    def __init__(self, table, row_id, name, hamlet):
        self.table = table
        self.id = row_id
        self.name = name
        self.hamlet = hamlet

    @classmethod
    def find(cls, table, row_id):
        row = table.select(row_id)
        return cls(table, row["id"], row["name"], row["hamlet"])

    def save(self):
        self.table.write({"id": self.id, "name": self.name, "hamlet": self.hamlet})


# Data Mapper: the domain object knows nothing about storage...
class Villager:
    def __init__(self, villager_id, name, hamlet):
        self.id = villager_id
        self.name = name
        self.hamlet = hamlet

    def move_to(self, hamlet):
        if hamlet == self.hamlet:
            raise ValueError(f"{self.name} already lives in {hamlet}")
        self.hamlet = hamlet


# ...and a separate mapper copies it to and from rows, with an identity map.
class VillagerMapper:
    def __init__(self, table):
        self.table = table
        self.loaded = {}

    def find(self, villager_id):
        if villager_id not in self.loaded:
            row = self.table.select(villager_id)
            self.loaded[villager_id] = Villager(row["id"], row["name"], row["hamlet"])
        return self.loaded[villager_id]

    def insert(self, villager):
        self.table.write({"id": villager.id, "name": villager.name, "hamlet": villager.hamlet})
        self.loaded[villager.id] = villager

    def update(self, villager):
        self.table.write({"id": villager.id, "name": villager.name, "hamlet": villager.hamlet})


table = Table()

print("Active Record:")
ActiveVillager(table, 1, "Ong Ca", "Dong").save()
record = ActiveVillager.find(table, 1)
record.name = "Ong Ca Lon"
record.save()

print("Data Mapper:")
VillagerMapper(table).insert(Villager(2, "Ba Hai", "Tay"))
mapper = VillagerMapper(table)
first = mapper.find(2)
second = mapper.find(2)
print(f"  same object from both finds: {'yes' if first is second else 'no'}")
first.move_to("Dong")
mapper.update(first)

# Output:
# Active Record:
#   SQL: INSERT villagers 1: Ong Ca, Dong
#   SQL: SELECT * FROM villagers WHERE id = 1
#   SQL: UPDATE villagers 1: Ong Ca Lon, Dong
# Data Mapper:
#   SQL: INSERT villagers 2: Ba Hai, Tay
#   SQL: SELECT * FROM villagers WHERE id = 2
#   same object from both finds: yes
#   SQL: UPDATE villagers 2: Ba Hai, Dong
