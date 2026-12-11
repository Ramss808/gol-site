CREATE TABLE IF NOT EXISTS admin_auth (
  id INTEGER PRIMARY KEY CHECK(id=1),
  password_hash TEXT,
  reset_digest TEXT,
  reset_expires INTEGER NOT NULL DEFAULT 0,
  reset_sent INTEGER NOT NULL DEFAULT 0
);
INSERT OR IGNORE INTO admin_auth(id) VALUES(1);
