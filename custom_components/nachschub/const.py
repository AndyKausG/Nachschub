"""Constants for Nachschub."""

DOMAIN = "nachschub"
STORAGE_CATALOG = "nachschub.catalog"
STORAGE_LOG = "nachschub.log"
STORAGE_PHOTOS = "nachschub.photos"
MAX_PHOTO_CHARS = 300_000
SIGNAL_UPDATED = "nachschub_updated"
CONF_WARN_DAYS = "warn_days"
DEFAULT_WARN_DAYS = 3
# Log retention: entries older than this are dropped, but at least LOG_KEEP_MIN
# stay; merges are kept (they hold the snapshots needed for their undo).
LOG_KEEP_DAYS = 90
LOG_KEEP_MIN = 200
LOG_SAVE_DELAY = 5
