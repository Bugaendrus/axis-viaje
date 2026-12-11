-- AXIS Travel — passeios, cardápios e roteiros (11/12/2026)
-- Referência legível: o servidor executa o equivalente sozinho na subida
-- (ensureTables em server/src/db.ts), inclusive em bancos já existentes.
-- Os dados iniciais (18 passeios, cardápios publicados, restaurantes de
-- Maracajaú) são carregados uma única vez pelo seedCatalog na subida,
-- guardados por um marcador em settings — edições do proprietário nunca
-- são sobrescritas.

CREATE TABLE IF NOT EXISTS tours (id SERIAL PRIMARY KEY, dest_id TEXT NOT NULL, name TEXT NOT NULL, tipo TEXT, descricao TEXT, preco DOUBLE PRECISION, preco_tipo TEXT NOT NULL DEFAULT 'pessoa', duracao TEXT, horario_saida TEXT, inclui TEXT, operadora TEXT, site TEXT, whats TEXT, tel TEXT, email TEXT, voucher TEXT, parceiro INTEGER NOT NULL DEFAULT 0, r_ext DOUBLE PRECISION, n_aval INTEGER, fonte_nota TEXT, fluxo DOUBLE PRECISION, pq TEXT, fonte TEXT, fonte_url TEXT, ativo INTEGER NOT NULL DEFAULT 1);
CREATE TABLE IF NOT EXISTS menu_items (id SERIAL PRIMARY KEY, establishment_id INTEGER NOT NULL, nome TEXT NOT NULL, descricao TEXT, preco DOUBLE PRECISION, categoria TEXT, ordem INTEGER NOT NULL DEFAULT 0);
CREATE TABLE IF NOT EXISTS itineraries (id SERIAL PRIMARY KEY, code TEXT NOT NULL, client_id INTEGER, client_name TEXT, dest_id TEXT NOT NULL, dest_name TEXT NOT NULL, nights INTEGER NOT NULL, motivation TEXT NOT NULL, profile TEXT NOT NULL, teto DOUBLE PRECISION NOT NULL, total_estimado DOUBLE PRECISION, items_json TEXT NOT NULL, created_at TIMESTAMPTZ NOT NULL DEFAULT now());

ALTER TABLE establishments ADD COLUMN IF NOT EXISTS site TEXT;
ALTER TABLE establishments ADD COLUMN IF NOT EXISTS whats TEXT;
ALTER TABLE establishments ADD COLUMN IF NOT EXISTS tel TEXT;
ALTER TABLE establishments ADD COLUMN IF NOT EXISTS email TEXT;
ALTER TABLE establishments ADD COLUMN IF NOT EXISTS endereco TEXT;
ALTER TABLE establishments ADD COLUMN IF NOT EXISTS cardapio_fonte TEXT;
ALTER TABLE establishments ADD COLUMN IF NOT EXISTS cardapio_url TEXT;

ALTER TABLE reservation_records ADD COLUMN IF NOT EXISTS kind TEXT NOT NULL DEFAULT 'hospedagem';
ALTER TABLE reservation_records ADD COLUMN IF NOT EXISTS tour_id INTEGER;
ALTER TABLE reservation_records ADD COLUMN IF NOT EXISTS establishment_id INTEGER;
ALTER TABLE reservation_records ADD COLUMN IF NOT EXISTS event_date TEXT;
ALTER TABLE reservation_records ADD COLUMN IF NOT EXISTS event_time TEXT;
ALTER TABLE reservation_records ADD COLUMN IF NOT EXISTS people INTEGER;
