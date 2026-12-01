SECONDS_PER_DAY = 100_000  # 86,400 rounded up: close enough, and easy to divide by
PEAK_FACTOR = 2  # the busiest hour carries about twice the average load
REPLICAS = 3  # every stored byte is kept three times


def group(number):
    """Whole number with dots between thousands, as Vietnamese writes it."""
    return f"{int(number + 0.5):,}".replace(",", ".")


def size(byte_count):
    """Bytes in decimal units (1 KB = 1,000 B), whole above 100, one decimal below."""
    value = float(byte_count)
    for unit in ["B", "KB", "MB", "GB", "TB", "PB"]:
        if value < 1000:
            break
        value /= 1000
    text = group(value) if value >= 100 else f"{value:.1f}".replace(".", ",")
    return f"{text} {unit}"


def ceil_div(a, b):
    return -(-a // b)


def plan_feast(guests, per_tray, trays_per_kitchen):
    """The wedding version: how many trays and kitchens to prepare."""
    trays = ceil_div(guests, per_tray)
    kitchens = ceil_div(trays, trays_per_kitchen)
    print(f"Cỗ cưới {group(guests)} khách: {trays} mâm, {kitchens} bếp")


def plan_service(daily_users, views_per_user, uploads_per_user, bytes_per_upload):
    """The same arithmetic for a photo-sharing service."""
    reads = daily_users * views_per_user / SECONDS_PER_DAY
    writes = daily_users * uploads_per_user / SECONDS_PER_DAY
    stored_per_day = daily_users * uploads_per_user * bytes_per_upload
    print(f"Đọc: {group(reads)}/giây, cao điểm {group(reads * PEAK_FACTOR)}/giây")
    print(f"Ghi: {group(writes)}/giây, cao điểm {group(writes * PEAK_FACTOR)}/giây")
    print(f"Ảnh mới mỗi ngày: {size(stored_per_day)}")
    print(f"Lưu trữ một năm, nhân {REPLICAS} bản: {size(stored_per_day * 365 * REPLICAS)}")
    print(f"Băng thông tải ảnh: {size(reads * bytes_per_upload)}/giây")


plan_feast(guests=600, per_tray=6, trays_per_kitchen=25)
plan_service(daily_users=10_000_000, views_per_user=20, uploads_per_user=0.2, bytes_per_upload=300_000)

# Output:
# Cỗ cưới 600 khách: 100 mâm, 4 bếp
# Đọc: 2.000/giây, cao điểm 4.000/giây
# Ghi: 20/giây, cao điểm 40/giây
# Ảnh mới mỗi ngày: 600 GB
# Lưu trữ một năm, nhân 3 bản: 657 TB
# Băng thông tải ảnh: 600 MB/giây
