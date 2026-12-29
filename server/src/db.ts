// PostgreSQL connection for the standalone server.
//
// DATABASE_URL is the only configuration: on Railway it is the reference
// variable ${{Postgres.DATABASE_URL}} pointing at the project's Postgres
// service. `prepare: false` keeps the driver compatible with pooled
// endpoints; the pool is small because this is a single-instance service.

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

const url = process.env.DATABASE_URL;
if (!url) {
  throw new Error(
    "DATABASE_URL não definida. No Railway, crie a variável DATABASE_URL=${{Postgres.DATABASE_URL}} no serviço do app.",
  );
}

const client = postgres(url, { max: Number(process.env.DATABASE_POOL_MAX ?? 5), prepare: false });

export const db = drizzle(client, { schema });
export type Db = typeof db;

const CREATE_TABLES = `
CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS clients (id SERIAL PRIMARY KEY, code TEXT NOT NULL, name TEXT NOT NULL, email TEXT NOT NULL UNIQUE, whatsapp TEXT NOT NULL, home_city TEXT NOT NULL, motivation TEXT NOT NULL, profile TEXT NOT NULL, password_hash TEXT NOT NULL, created_at TIMESTAMPTZ NOT NULL DEFAULT now());
CREATE TABLE IF NOT EXISTS sessions (token TEXT PRIMARY KEY, client_id INTEGER NOT NULL, created_at TIMESTAMPTZ NOT NULL DEFAULT now(), expires_at TIMESTAMPTZ, last_seen_at TIMESTAMPTZ);
CREATE TABLE IF NOT EXISTS destinations (id TEXT PRIMARY KEY, name TEXT NOT NULL, micro TEXT NOT NULL, lat DOUBLE PRECISION NOT NULL, lon DOUBLE PRECISION NOT NULL, hotel_dia DOUBLE PRECISION, alim_dia DOUBLE PRECISION, taxa_fixa DOUBLE PRECISION NOT NULL DEFAULT 0, taxa_dia DOUBLE PRECISION NOT NULL DEFAULT 0, taxa_unica DOUBLE PRECISION NOT NULL DEFAULT 0, voo_base DOUBLE PRECISION, voo_km DOUBLE PRECISION, road_json TEXT, pop DOUBLE PRECISION, desloc DOUBLE PRECISION, nota DOUBLE PRECISION, fit_json TEXT, snap_json TEXT, snap_fr DOUBLE PRECISION, snap_hrec DOUBLE PRECISION, snap_note TEXT, transfer_h DOUBLE PRECISION NOT NULL DEFAULT 0, busca TEXT, img TEXT, alt TEXT, media_json TEXT, hotel_dia_alta DOUBLE PRECISION, hotel_dia_alta_note TEXT);
CREATE TABLE IF NOT EXISTS hotels (id SERIAL PRIMARY KEY, dest_id TEXT NOT NULL, name TEXT NOT NULL, tipo TEXT, diaria DOUBLE PRECISION, diaria_ext TEXT, nota DOUBLE PRECISION, aval INTEGER, fonte_nota TEXT, price_level INTEGER, places_id TEXT, voucher TEXT, parceiro INTEGER NOT NULL DEFAULT 0, apelidos TEXT, site TEXT, reserva TEXT, tel TEXT, whats TEXT, whats_msg TEXT, email TEXT, agoda TEXT, endereco TEXT, lat DOUBLE PRECISION, lon DOUBLE PRECISION, pq TEXT, media_json TEXT);
CREATE TABLE IF NOT EXISTS establishments (id SERIAL PRIMARY KEY, dest_id TEXT NOT NULL, name TEXT NOT NULL, tipo TEXT, r_ext DOUBLE PRECISION, n_aval INTEGER, ticket DOUBLE PRECISION, ticket_ext TEXT, parceiro INTEGER NOT NULL DEFAULT 0, voucher TEXT, fluxo DOUBLE PRECISION, pq TEXT, site TEXT, whats TEXT, tel TEXT, email TEXT, endereco TEXT, lat DOUBLE PRECISION, lon DOUBLE PRECISION, fonte_nota TEXT, cardapio_fonte TEXT, cardapio_url TEXT, horario_txt TEXT, abre_almoco INTEGER, abre_jantar INTEGER, media_json TEXT);
CREATE TABLE IF NOT EXISTS tours (id SERIAL PRIMARY KEY, dest_id TEXT NOT NULL, name TEXT NOT NULL, tipo TEXT, descricao TEXT, preco DOUBLE PRECISION, preco_ext TEXT, preco_tipo TEXT NOT NULL DEFAULT 'pessoa', duracao TEXT, horario_saida TEXT, inclui TEXT, operadora TEXT, site TEXT, whats TEXT, tel TEXT, email TEXT, voucher TEXT, parceiro INTEGER NOT NULL DEFAULT 0, r_ext DOUBLE PRECISION, n_aval INTEGER, fonte_nota TEXT, fluxo DOUBLE PRECISION, pq TEXT, fonte TEXT, fonte_url TEXT, media_json TEXT, ativo INTEGER NOT NULL DEFAULT 1);
CREATE TABLE IF NOT EXISTS menu_items (id SERIAL PRIMARY KEY, establishment_id INTEGER NOT NULL, nome TEXT NOT NULL, descricao TEXT, preco DOUBLE PRECISION, preco_ext TEXT, categoria TEXT, ordem INTEGER NOT NULL DEFAULT 0);
CREATE TABLE IF NOT EXISTS itineraries (id SERIAL PRIMARY KEY, code TEXT NOT NULL, client_id INTEGER, client_name TEXT, dest_id TEXT NOT NULL, dest_name TEXT NOT NULL, nights INTEGER NOT NULL, motivation TEXT NOT NULL, profile TEXT NOT NULL, teto DOUBLE PRECISION NOT NULL, total_estimado DOUBLE PRECISION, items_json TEXT NOT NULL, created_at TIMESTAMPTZ NOT NULL DEFAULT now());
CREATE TABLE IF NOT EXISTS searches (id SERIAL PRIMARY KEY, client_id INTEGER, client_name TEXT, origin_label TEXT NOT NULL, macro TEXT NOT NULL, micro_text TEXT, teto DOUBLE PRECISION NOT NULL, diarias INTEGER NOT NULL, motivation TEXT NOT NULL, profile TEXT NOT NULL, transport TEXT NOT NULL, best_dest_id TEXT, best_score DOUBLE PRECISION, best_verdict TEXT, created_at TIMESTAMPTZ NOT NULL DEFAULT now());
CREATE TABLE IF NOT EXISTS option_requests (id SERIAL PRIMARY KEY, code TEXT NOT NULL, client_id INTEGER, client_name TEXT, dest_id TEXT NOT NULL, dest_name TEXT NOT NULL, profile TEXT NOT NULL, note TEXT, created_at TIMESTAMPTZ NOT NULL DEFAULT now());
CREATE TABLE IF NOT EXISTS reservation_records (id SERIAL PRIMARY KEY, code TEXT NOT NULL, client_id INTEGER, client_name TEXT, client_whats TEXT, kind TEXT NOT NULL DEFAULT 'hospedagem', hotel_id INTEGER, tour_id INTEGER, establishment_id INTEGER, hotel_name TEXT NOT NULL, dest_id TEXT, channel TEXT NOT NULL, checkin TEXT, checkout TEXT, event_date TEXT, event_time TEXT, people INTEGER, diaria DOUBLE PRECISION, nights INTEGER, total DOUBLE PRECISION, commission_pct DOUBLE PRECISION NOT NULL DEFAULT 9, commission_value DOUBLE PRECISION, voucher_code TEXT, status TEXT NOT NULL DEFAULT 'indicado', created_at TIMESTAMPTZ NOT NULL DEFAULT now());
-- In-place upgrade for databases created before passeios/cardápios/roteiros:
CREATE TABLE IF NOT EXISTS accesses (id SERIAL PRIMARY KEY, created_at TIMESTAMPTZ NOT NULL DEFAULT now());
CREATE TABLE IF NOT EXISTS assistant_messages (id SERIAL PRIMARY KEY, session_id TEXT NOT NULL, role TEXT NOT NULL, kind TEXT, text TEXT NOT NULL, created_at TIMESTAMPTZ NOT NULL DEFAULT now());
-- Caixa de entrada da API oficial do WhatsApp (24/12/2026): mensagens e
-- status recebidos pelo webhook, wamid único contra reentrega da Meta.
CREATE TABLE IF NOT EXISTS whatsapp_inbox (id SERIAL PRIMARY KEY, wamid TEXT NOT NULL UNIQUE, kind TEXT NOT NULL, from_number TEXT, contact_name TEXT, message_type TEXT, body TEXT, status TEXT, raw_json TEXT NOT NULL, created_at TIMESTAMPTZ NOT NULL DEFAULT now());
ALTER TABLE destinations ADD COLUMN IF NOT EXISTS media_json TEXT;
ALTER TABLE hotels ADD COLUMN IF NOT EXISTS media_json TEXT;
ALTER TABLE establishments ADD COLUMN IF NOT EXISTS media_json TEXT;
ALTER TABLE tours ADD COLUMN IF NOT EXISTS media_json TEXT;
ALTER TABLE establishments ADD COLUMN IF NOT EXISTS site TEXT;
ALTER TABLE establishments ADD COLUMN IF NOT EXISTS whats TEXT;
ALTER TABLE establishments ADD COLUMN IF NOT EXISTS tel TEXT;
ALTER TABLE establishments ADD COLUMN IF NOT EXISTS email TEXT;
ALTER TABLE establishments ADD COLUMN IF NOT EXISTS endereco TEXT;
ALTER TABLE establishments ADD COLUMN IF NOT EXISTS cardapio_fonte TEXT;
ALTER TABLE establishments ADD COLUMN IF NOT EXISTS cardapio_url TEXT;
ALTER TABLE establishments ADD COLUMN IF NOT EXISTS lat DOUBLE PRECISION;
ALTER TABLE establishments ADD COLUMN IF NOT EXISTS lon DOUBLE PRECISION;
ALTER TABLE establishments ADD COLUMN IF NOT EXISTS fonte_nota TEXT;
-- In-place upgrade for the Google Places recollection (12/12/2026): the
-- matched place id and the Places price level of each establishment.
ALTER TABLE establishments ADD COLUMN IF NOT EXISTS price_level INTEGER;
ALTER TABLE establishments ADD COLUMN IF NOT EXISTS places_id TEXT;
-- In-place upgrade for the Google Places recollection of LODGING
-- (12/12/2026): the matched place id and the Places price level of each
-- hotel/pousada, written by ownerRefreshPlacesRatings (target
-- "hospedagens").
ALTER TABLE hotels ADD COLUMN IF NOT EXISTS price_level INTEGER;
ALTER TABLE hotels ADD COLUMN IF NOT EXISTS places_id TEXT;
-- In-place upgrade for the partnership factor of the Nota AXIS (owner
-- decision, 14/12/2026): hotels gain the same parceiro flag that
-- establishments/tours already had. 0 on every existing row; the
-- one-time patch in seedCatalog marks the real partner (Pousada
-- Bugaendrus). Voucher is NOT partnership.
ALTER TABLE hotels ADD COLUMN IF NOT EXISTS parceiro INTEGER NOT NULL DEFAULT 0;
ALTER TABLE reservation_records ADD COLUMN IF NOT EXISTS client_whats TEXT;
ALTER TABLE reservation_records ADD COLUMN IF NOT EXISTS kind TEXT NOT NULL DEFAULT 'hospedagem';
ALTER TABLE reservation_records ADD COLUMN IF NOT EXISTS tour_id INTEGER;
ALTER TABLE reservation_records ADD COLUMN IF NOT EXISTS establishment_id INTEGER;
ALTER TABLE reservation_records ADD COLUMN IF NOT EXISTS event_date TEXT;
ALTER TABLE reservation_records ADD COLUMN IF NOT EXISTS event_time TEXT;
ALTER TABLE reservation_records ADD COLUMN IF NOT EXISTS people INTEGER;
-- In-place upgrade for databases created before persistent login (30-day
-- sliding sessions): legacy rows keep expires_at NULL and receive their
-- first 30-day expiry on the next successful validation.
ALTER TABLE sessions ADD COLUMN IF NOT EXISTS expires_at TIMESTAMPTZ;
ALTER TABLE sessions ADD COLUMN IF NOT EXISTS last_seen_at TIMESTAMPTZ;
-- Foreign-currency published prices, exactly as published (international
-- catalog, 13/12/2026): display-only text next to the numeric R$ columns.
ALTER TABLE hotels ADD COLUMN IF NOT EXISTS diaria_ext TEXT;
ALTER TABLE establishments ADD COLUMN IF NOT EXISTS ticket_ext TEXT;
-- In-place upgrade for restaurant opening hours (owner decision,
-- 14/12/2026): display text plus the per-slot flags (almoço/jantar) the
-- itinerary rotation respects. NULL on every existing row = hours not
-- confirmed yet; the hours collection fills them later, never invented.
ALTER TABLE establishments ADD COLUMN IF NOT EXISTS horario_txt TEXT;
ALTER TABLE establishments ADD COLUMN IF NOT EXISTS abre_almoco INTEGER;
ALTER TABLE establishments ADD COLUMN IF NOT EXISTS abre_jantar INTEGER;
ALTER TABLE tours ADD COLUMN IF NOT EXISTS preco_ext TEXT;
ALTER TABLE menu_items ADD COLUMN IF NOT EXISTS preco_ext TEXT;
-- In-place upgrade for the dual reference (owner decision, 19/12/2026):
-- the high-season nightly rate next to hotel_dia, filled by the monthly
-- update only when official sources publish both tables (common days and
-- high season). NULL on every existing row = not collected yet; the value
-- is never derived by a multiplier and never feeds the totals — the app
-- shows it as one informative line under the estimated totals.
ALTER TABLE destinations ADD COLUMN IF NOT EXISTS hotel_dia_alta DOUBLE PRECISION;
ALTER TABLE destinations ADD COLUMN IF NOT EXISTS hotel_dia_alta_note TEXT;
-- Voucher na pesquisa + crédito Axis (29/12/2026): tabelas novas, sem tocar
-- em linhas existentes. Ledger em centavos, append-only.
CREATE TABLE IF NOT EXISTS vouchers (id SERIAL PRIMARY KEY, code TEXT NOT NULL UNIQUE, client_id INTEGER, visitor_key TEXT, kind TEXT NOT NULL, dest_id TEXT, dest_name TEXT, item_kind TEXT, item_id INTEGER, item_name TEXT, origin TEXT NOT NULL DEFAULT 'pesquisa', status TEXT NOT NULL DEFAULT 'gerado', cashback_guaranteed INTEGER NOT NULL DEFAULT 1, cashback_eligible INTEGER NOT NULL DEFAULT 0, day_key TEXT NOT NULL, reservation_record_id INTEGER, claim_value_cents INTEGER, claim_checkout TEXT, claim_note TEXT, claimed_at TIMESTAMPTZ, contacted_at TIMESTAMPTZ, expires_at TIMESTAMPTZ NOT NULL, created_at TIMESTAMPTZ NOT NULL DEFAULT now());
CREATE INDEX IF NOT EXISTS vouchers_identity_day_idx ON vouchers (visitor_key, client_id, item_kind, item_id, dest_id, day_key);
CREATE TABLE IF NOT EXISTS credit_ledger (id SERIAL PRIMARY KEY, client_id INTEGER NOT NULL, voucher_id INTEGER, type TEXT NOT NULL, amount_cents INTEGER NOT NULL, reservation_value_cents INTEGER, available_at TIMESTAMPTZ, expires_at TIMESTAMPTZ, note TEXT, created_at TIMESTAMPTZ NOT NULL DEFAULT now());
CREATE UNIQUE INDEX IF NOT EXISTS credit_ledger_emissao_voucher_idx ON credit_ledger (voucher_id) WHERE type = 'emissao';
-- Comprovação de presença + não-acumulação (29/12/2026 17:30).
ALTER TABLE vouchers ADD COLUMN IF NOT EXISTS proof_type TEXT;
ALTER TABLE vouchers ADD COLUMN IF NOT EXISTS proof_ref TEXT;
ALTER TABLE vouchers ADD COLUMN IF NOT EXISTS proof_checked INTEGER NOT NULL DEFAULT 0;
ALTER TABLE vouchers ADD COLUMN IF NOT EXISTS proof_checked_at TIMESTAMPTZ;
ALTER TABLE vouchers ADD COLUMN IF NOT EXISTS house_discount_applied INTEGER NOT NULL DEFAULT 0;
ALTER TABLE vouchers ADD COLUMN IF NOT EXISTS house_discount_note TEXT;
-- Área do Parceiro, fase 1 (29/12/2026 18:08): tabelas novas, sem tocar
-- em linhas existentes. Login por casa criado pelo proprietário;
-- registro nasce na apresentação do voucher (código + valor), comissão
-- padrão 8% configurável por parceiro, contestação do cliente em 48h
-- (silêncio confirma). voucher_id único = um registro por voucher.
CREATE TABLE IF NOT EXISTS partner_accounts (id SERIAL PRIMARY KEY, item_kind TEXT NOT NULL, item_id INTEGER NOT NULL, item_name TEXT NOT NULL, dest_id TEXT, dest_name TEXT, email TEXT NOT NULL UNIQUE, password_hash TEXT NOT NULL, commission_pct DOUBLE PRECISION NOT NULL DEFAULT 8, active INTEGER NOT NULL DEFAULT 1, created_at TIMESTAMPTZ NOT NULL DEFAULT now());
CREATE TABLE IF NOT EXISTS partner_sessions (token TEXT PRIMARY KEY, partner_id INTEGER NOT NULL, created_at TIMESTAMPTZ NOT NULL DEFAULT now(), expires_at TIMESTAMPTZ, last_seen_at TIMESTAMPTZ);
CREATE TABLE IF NOT EXISTS partner_records (id SERIAL PRIMARY KEY, partner_id INTEGER NOT NULL, voucher_id INTEGER NOT NULL UNIQUE, code TEXT NOT NULL, client_id INTEGER, value_cents INTEGER NOT NULL, commission_cents INTEGER NOT NULL, credit_cents INTEGER NOT NULL DEFAULT 0, house_discount_applied INTEGER NOT NULL DEFAULT 0, status TEXT NOT NULL DEFAULT 'registrado', client_contest_note TEXT, client_claimed_value_cents INTEGER, client_contest_at TIMESTAMPTZ, week_key TEXT NOT NULL, created_at TIMESTAMPTZ NOT NULL DEFAULT now());
CREATE INDEX IF NOT EXISTS partner_records_partner_week_idx ON partner_records (partner_id, week_key);
CREATE INDEX IF NOT EXISTS partner_records_client_idx ON partner_records (client_id);
-- Guardas de upgrade em bancos onde uma versão parcial das tabelas do
-- parceiro já exista (mesmo padrão dos ALTERs acima).
ALTER TABLE partner_accounts ADD COLUMN IF NOT EXISTS commission_pct DOUBLE PRECISION NOT NULL DEFAULT 8;
ALTER TABLE partner_accounts ADD COLUMN IF NOT EXISTS active INTEGER NOT NULL DEFAULT 1;
ALTER TABLE partner_accounts ADD COLUMN IF NOT EXISTS dest_id TEXT;
ALTER TABLE partner_accounts ADD COLUMN IF NOT EXISTS dest_name TEXT;
ALTER TABLE partner_sessions ADD COLUMN IF NOT EXISTS expires_at TIMESTAMPTZ;
ALTER TABLE partner_sessions ADD COLUMN IF NOT EXISTS last_seen_at TIMESTAMPTZ;
ALTER TABLE partner_records ADD COLUMN IF NOT EXISTS credit_cents INTEGER NOT NULL DEFAULT 0;
ALTER TABLE partner_records ADD COLUMN IF NOT EXISTS house_discount_applied INTEGER NOT NULL DEFAULT 0;
ALTER TABLE partner_records ADD COLUMN IF NOT EXISTS client_contest_note TEXT;
ALTER TABLE partner_records ADD COLUMN IF NOT EXISTS client_claimed_value_cents INTEGER;
ALTER TABLE partner_records ADD COLUMN IF NOT EXISTS client_contest_at TIMESTAMPTZ;
ALTER TABLE partner_records ADD COLUMN IF NOT EXISTS week_key TEXT NOT NULL DEFAULT '';
`;

/** Creates the tables when the database is still empty (first boot) and
 * adds the passeios/cardápios/roteiros columns in place on older databases.
 * Existing rows are never touched; the tours/menus dataset itself is loaded
 * once by seedCatalog (settings marker) on boot. */
export async function ensureTables(): Promise<void> {
  await client.unsafe(CREATE_TABLES);
}
