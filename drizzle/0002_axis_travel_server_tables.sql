DROP TABLE IF EXISTS entry_details;
--> statement-breakpoint
DROP TABLE IF EXISTS entries;
--> statement-breakpoint
CREATE TABLE clients (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  code TEXT NOT NULL,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  whatsapp TEXT NOT NULL,
  home_city TEXT NOT NULL,
  motivation TEXT NOT NULL,
  profile TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  created_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE TABLE sessions (
  token TEXT PRIMARY KEY,
  client_id INTEGER NOT NULL,
  created_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE TABLE settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);
--> statement-breakpoint
CREATE TABLE destinations (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  micro TEXT NOT NULL,
  lat REAL NOT NULL,
  lon REAL NOT NULL,
  hotel_dia REAL,
  alim_dia REAL,
  taxa_fixa REAL NOT NULL DEFAULT 0,
  taxa_dia REAL NOT NULL DEFAULT 0,
  taxa_unica REAL NOT NULL DEFAULT 0,
  voo_base REAL,
  voo_km REAL,
  road_json TEXT,
  pop REAL,
  desloc REAL,
  nota REAL,
  fit_json TEXT,
  snap_json TEXT,
  snap_fr REAL,
  snap_hrec REAL,
  snap_note TEXT,
  transfer_h REAL NOT NULL DEFAULT 0,
  busca TEXT,
  img TEXT,
  alt TEXT
);
--> statement-breakpoint
CREATE TABLE hotels (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  dest_id TEXT NOT NULL,
  name TEXT NOT NULL,
  tipo TEXT,
  diaria REAL,
  nota REAL,
  aval INTEGER,
  fonte_nota TEXT,
  voucher TEXT,
  apelidos TEXT,
  site TEXT,
  reserva TEXT,
  tel TEXT,
  whats TEXT,
  whats_msg TEXT,
  email TEXT,
  agoda TEXT,
  endereco TEXT,
  lat REAL,
  lon REAL,
  pq TEXT
);
--> statement-breakpoint
CREATE TABLE establishments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  dest_id TEXT NOT NULL,
  name TEXT NOT NULL,
  tipo TEXT,
  r_ext REAL,
  n_aval INTEGER,
  ticket REAL,
  parceiro INTEGER NOT NULL DEFAULT 0,
  voucher TEXT,
  fluxo REAL,
  pq TEXT
);
--> statement-breakpoint
CREATE TABLE searches (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  client_id INTEGER,
  client_name TEXT,
  origin_label TEXT NOT NULL,
  macro TEXT NOT NULL,
  micro_text TEXT,
  teto REAL NOT NULL,
  diarias INTEGER NOT NULL,
  motivation TEXT NOT NULL,
  profile TEXT NOT NULL,
  transport TEXT NOT NULL,
  best_dest_id TEXT,
  best_score REAL,
  best_verdict TEXT,
  created_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE TABLE reservation_records (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  code TEXT NOT NULL,
  client_id INTEGER,
  client_name TEXT,
  hotel_id INTEGER,
  hotel_name TEXT NOT NULL,
  dest_id TEXT,
  channel TEXT NOT NULL,
  checkin TEXT,
  checkout TEXT,
  diaria REAL,
  nights INTEGER,
  total REAL,
  commission_pct REAL NOT NULL DEFAULT 9,
  commission_value REAL,
  voucher_code TEXT,
  status TEXT NOT NULL DEFAULT 'indicado',
  created_at INTEGER NOT NULL
);
