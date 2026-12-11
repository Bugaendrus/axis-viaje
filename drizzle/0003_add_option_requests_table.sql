CREATE TABLE option_requests (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  code TEXT NOT NULL,
  client_id INTEGER,
  client_name TEXT,
  dest_id TEXT NOT NULL,
  dest_name TEXT NOT NULL,
  profile TEXT NOT NULL,
  note TEXT,
  created_at INTEGER NOT NULL
);
