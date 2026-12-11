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
CREATE TABLE IF NOT EXISTS sessions (token TEXT PRIMARY KEY, client_id INTEGER NOT NULL, created_at TIMESTAMPTZ NOT NULL DEFAULT now());
CREATE TABLE IF NOT EXISTS destinations (id TEXT PRIMARY KEY, name TEXT NOT NULL, micro TEXT NOT NULL, lat DOUBLE PRECISION NOT NULL, lon DOUBLE PRECISION NOT NULL, hotel_dia DOUBLE PRECISION, alim_dia DOUBLE PRECISION, taxa_fixa DOUBLE PRECISION NOT NULL DEFAULT 0, taxa_dia DOUBLE PRECISION NOT NULL DEFAULT 0, taxa_unica DOUBLE PRECISION NOT NULL DEFAULT 0, voo_base DOUBLE PRECISION, voo_km DOUBLE PRECISION, road_json TEXT, pop DOUBLE PRECISION, desloc DOUBLE PRECISION, nota DOUBLE PRECISION, fit_json TEXT, snap_json TEXT, snap_fr DOUBLE PRECISION, snap_hrec DOUBLE PRECISION, snap_note TEXT, transfer_h DOUBLE PRECISION NOT NULL DEFAULT 0, busca TEXT, img TEXT, alt TEXT);
CREATE TABLE IF NOT EXISTS hotels (id SERIAL PRIMARY KEY, dest_id TEXT NOT NULL, name TEXT NOT NULL, tipo TEXT, diaria DOUBLE PRECISION, nota DOUBLE PRECISION, aval INTEGER, fonte_nota TEXT, voucher TEXT, apelidos TEXT, site TEXT, reserva TEXT, tel TEXT, whats TEXT, whats_msg TEXT, email TEXT, agoda TEXT, endereco TEXT, lat DOUBLE PRECISION, lon DOUBLE PRECISION, pq TEXT);
CREATE TABLE IF NOT EXISTS establishments (id SERIAL PRIMARY KEY, dest_id TEXT NOT NULL, name TEXT NOT NULL, tipo TEXT, r_ext DOUBLE PRECISION, n_aval INTEGER, ticket DOUBLE PRECISION, parceiro INTEGER NOT NULL DEFAULT 0, voucher TEXT, fluxo DOUBLE PRECISION, pq TEXT);
CREATE TABLE IF NOT EXISTS searches (id SERIAL PRIMARY KEY, client_id INTEGER, client_name TEXT, origin_label TEXT NOT NULL, macro TEXT NOT NULL, micro_text TEXT, teto DOUBLE PRECISION NOT NULL, diarias INTEGER NOT NULL, motivation TEXT NOT NULL, profile TEXT NOT NULL, transport TEXT NOT NULL, best_dest_id TEXT, best_score DOUBLE PRECISION, best_verdict TEXT, created_at TIMESTAMPTZ NOT NULL DEFAULT now());
CREATE TABLE IF NOT EXISTS option_requests (id SERIAL PRIMARY KEY, code TEXT NOT NULL, client_id INTEGER, client_name TEXT, dest_id TEXT NOT NULL, dest_name TEXT NOT NULL, profile TEXT NOT NULL, note TEXT, created_at TIMESTAMPTZ NOT NULL DEFAULT now());
CREATE TABLE IF NOT EXISTS reservation_records (id SERIAL PRIMARY KEY, code TEXT NOT NULL, client_id INTEGER, client_name TEXT, hotel_id INTEGER, hotel_name TEXT NOT NULL, dest_id TEXT, channel TEXT NOT NULL, checkin TEXT, checkout TEXT, diaria DOUBLE PRECISION, nights INTEGER, total DOUBLE PRECISION, commission_pct DOUBLE PRECISION NOT NULL DEFAULT 9, commission_value DOUBLE PRECISION, voucher_code TEXT, status TEXT NOT NULL DEFAULT 'indicado', created_at TIMESTAMPTZ NOT NULL DEFAULT now());
`;

/** Creates the nine tables when the database is still empty (first boot). */
export async function ensureTables(): Promise<void> {
  await client.unsafe(CREATE_TABLES);
}
