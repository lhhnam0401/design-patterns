import threading
import time


# A placeholder for a result that does not exist yet: the ticket from the tailor.
class Future:
    def __init__(self):
        self._ready = threading.Event()
        self._value = None
        self._error = None

    def complete(self, value):
        self._value = value
        self._ready.set()

    def fail(self, error):
        self._error = error
        self._ready.set()

    def is_done(self):
        return self._ready.is_set()

    def result(self):
        self._ready.wait()  # block until the work is finished, then return or raise
        if self._error is not None:
            raise self._error
        return self._value


# The tailor takes an order, hands back a ticket at once and sews on another thread.
class TailorShop:
    def __init__(self, silk_left):
        self.silk_left = silk_left
        self.lock = threading.Lock()
        self.tickets = 0

    def order(self, customer, fabric):
        ticket = Future()
        with self.lock:
            self.tickets += 1
        threading.Thread(target=self._sew, args=(customer, fabric, ticket)).start()
        return ticket

    def _sew(self, customer, fabric, ticket):
        time.sleep(0.03)  # cutting and sewing take a while
        with self.lock:
            if fabric == "silk" and self.silk_left == 0:
                ticket.fail(ValueError("no silk left in that colour"))
                return
            if fabric == "silk":
                self.silk_left -= 1
        ticket.complete(f"{fabric} áo dài for {customer}")


shop = TailorShop(silk_left=1)
lan = shop.order("Lan", "silk")
hoa = shop.order("Hoa", "velvet")
print(f"Tickets issued: {shop.tickets}")
print(f"Lan's áo dài ready right after ordering: {'yes' if lan.is_done() else 'no'}")

# The customers go to the market meanwhile; collecting the ticket waits only if needed.
time.sleep(0.01)
print(f"Lan collected: {lan.result()}")
print(f"Hoa collected: {hoa.result()}")

mai = shop.order("Mai", "silk")
try:
    mai.result()
except ValueError as error:
    print(f"Mai's ticket came back with an error: {error}")

# Output:
# Tickets issued: 2
# Lan's áo dài ready right after ordering: no
# Lan collected: silk áo dài for Lan
# Hoa collected: velvet áo dài for Hoa
# Mai's ticket came back with an error: no silk left in that colour
