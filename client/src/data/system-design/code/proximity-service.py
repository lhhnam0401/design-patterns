import math

BASE32 = "0123456789bcdefghjkmnpqrstuvwxyz"


def geohash(lat, lon, precision):
    """Interleaves longitude and latitude bits, five bits per character."""
    lat_range, lon_range = [-90.0, 90.0], [-180.0, 180.0]
    code, bits, value, even = "", 0, 0, True
    while len(code) < precision:
        rng, coord = (lon_range, lon) if even else (lat_range, lat)
        mid = (rng[0] + rng[1]) / 2
        if coord >= mid:
            value, rng[0] = value * 2 + 1, mid
        else:
            value, rng[1] = value * 2, mid
        even, bits = not even, bits + 1
        if bits == 5:
            code, bits, value = code + BASE32[value], 0, 0
    return code, lat_range[1] - lat_range[0], lon_range[1] - lon_range[0]


def search_cells(lat, lon, precision):
    """The cell containing the point plus its eight neighbours."""
    _, height, width = geohash(lat, lon, precision)
    cells = []
    for dlat in (-height, 0, height):
        for dlon in (-width, 0, width):
            cell = geohash(lat + dlat, lon + dlon, precision)[0]
            if cell not in cells:
                cells.append(cell)
    return cells


def distance_km(lat1, lon1, lat2, lon2):
    """Haversine distance on a sphere of radius 6,371 km."""
    p1, p2 = math.radians(lat1), math.radians(lat2)
    dp, dl = p2 - p1, math.radians(lon2 - lon1)
    h = math.sin(dp / 2) ** 2 + math.cos(p1) * math.cos(p2) * math.sin(dl / 2) ** 2
    return 2 * 6371 * math.asin(math.sqrt(h))


PRECISION = 6  # cells of about 1.2 km × 0.6 km
drivers = {
    "Xe 1, Hàng Bạc": (21.0343, 105.8526),
    "Xe 2, Tràng Tiền": (21.0245, 105.8560),
    "Xe 3, Văn Miếu": (21.0277, 105.8355),
    "Xe 4, Long Biên": (21.0435, 105.8622),
    "Xe 5, Tây Hồ": (21.0680, 105.8240),
}
# The index: geohash cell → drivers currently in it, updated as drivers move.
cells = {}
for name, (lat, lon) in drivers.items():
    cells.setdefault(geohash(lat, lon, PRECISION)[0], []).append(name)

rider = (21.0287, 105.8524)  # by Hoàn Kiếm Lake
nearby = search_cells(*rider, PRECISION)
print(f"Khách ở ô {geohash(*rider, PRECISION)[0]}, tìm trong {len(nearby)} ô: {' '.join(nearby)}")

candidates = [name for cell in nearby for name in cells.get(cell, [])]
own_cell = cells.get(geohash(*rider, PRECISION)[0], [])
print(f"Chỉ xét ô của khách: {len(own_cell)} xe; xét cả ô lân cận: {len(candidates)} xe")
for name in sorted(candidates, key=lambda n: distance_km(*rider, *drivers[n])):
    print(f"{name}: {distance_km(*rider, *drivers[name]):.2f} km".replace(".", ","))

# Output:
# Khách ở ô w7er8s, tìm trong 9 ô: w7er87 w7er8e w7er8g w7er8k w7er8s w7er8u w7er8m w7er8t w7er8v
# Chỉ xét ô của khách: 0 xe; xét cả ô lân cận: 3 xe
# Xe 2, Tràng Tiền: 0,60 km
# Xe 1, Hàng Bạc: 0,62 km
# Xe 3, Văn Miếu: 1,76 km
