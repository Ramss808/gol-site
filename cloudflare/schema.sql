CREATE TABLE IF NOT EXISTS catalog (
  id TEXT PRIMARY KEY,
  kind TEXT NOT NULL CHECK (kind IN ('parts','machines','clients')),
  slug TEXT,
  data TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(kind, slug)
);
CREATE INDEX IF NOT EXISTS catalog_kind ON catalog(kind, created_at);
CREATE TABLE IF NOT EXISTS inquiries (
  id TEXT PRIMARY KEY,
  data TEXT NOT NULL,
  file TEXT,
  status TEXT NOT NULL DEFAULT 'new',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS limits (
  ip TEXT PRIMARY KEY,
  since INTEGER NOT NULL,
  hits INTEGER NOT NULL
);
