from abc import ABC, abstractmethod


# Before: one wide office interface. The hamlet post only records births,
# yet it must carry a land method it can never honour.
class AllPurposeOffice(ABC):
    @abstractmethod
    def register_birth(self, baby):
        ...

    @abstractmethod
    def transfer_land(self, plot, buyer):
        ...


class OldHamletPost(AllPurposeOffice):
    def register_birth(self, baby):
        return f"Birth of {baby} noted at the hamlet"

    def transfer_land(self, plot, buyer):
        raise NotImplementedError("land goes to the commune")


post = OldHamletPost()
print(post.register_birth("Be Na"))
try:
    post.transfer_land("plot 7", "Mr Ba")
except NotImplementedError as error:
    print(f"Refused: {error}")


# After: one small interface per role; each client asks only for its role.
class BirthRegistry(ABC):
    @abstractmethod
    def register_birth(self, baby):
        ...


class LandRegistry(ABC):
    @abstractmethod
    def transfer_land(self, plot, buyer):
        ...


class HamletPost(BirthRegistry):
    def register_birth(self, baby):
        return f"Birth of {baby} noted at the hamlet"


class CommuneOffice(BirthRegistry, LandRegistry):
    def register_birth(self, baby):
        return f"Birth of {baby} entered in the commune book"

    def transfer_land(self, plot, buyer):
        return f"{plot} now belongs to {buyer}"


class Midwife:
    def report_birth(self, registry, baby):
        return registry.register_birth(baby)


class Surveyor:
    def record_sale(self, registry, plot, buyer):
        return registry.transfer_land(plot, buyer)


midwife = Midwife()
commune = CommuneOffice()
print(midwife.report_birth(HamletPost(), "Be Na"))
print(midwife.report_birth(commune, "Be Bong"))
print(Surveyor().record_sale(commune, "Plot 7", "Mr Ba"))

# Output:
# Birth of Be Na noted at the hamlet
# Refused: land goes to the commune
# Birth of Be Na noted at the hamlet
# Birth of Be Bong entered in the commune book
# Plot 7 now belongs to Mr Ba
