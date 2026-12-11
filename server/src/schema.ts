// Drizzle schema for AXIS Travel (server version).
//
// clients / sessions: real client accounts with salted password hashes and
// server-side session tokens. destinations / hotels / establishments: the
// curated catalog seeded once from the owner's collected dataset and updated
// only by the weekly price refresh or owner edits. searches and
// reservation_records are the owner's tracking trail: every search and every
// direct-booking contact is recorded on the server. settings holds the owner
// password hash and the API keys (server-side only, never sent to the client).

import { integer, real, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const clients = sqliteTable("clients", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  code: text("code").notNull(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  whatsapp: text("whatsapp").notNull(),
  homeCity: text("home_city").notNull(),
  motivation: text("motivation").notNull(),
  profile: text("profile").notNull(),
  passwordHash: text("password_hash").notNull(),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});

export const sessions = sqliteTable("sessions", {
  token: text("token").primaryKey(),
  clientId: integer("client_id").notNull(),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});

export const settings = sqliteTable("settings", {
  key: text("key").primaryKey(),
  value: text("value").notNull(),
});

export const destinations = sqliteTable("destinations", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  micro: text("micro").notNull(),
  lat: real("lat").notNull(),
  lon: real("lon").notNull(),
  hotelDia: real("hotel_dia"),
  alimDia: real("alim_dia"),
  taxaFixa: real("taxa_fixa").notNull().default(0),
  taxaDia: real("taxa_dia").notNull().default(0),
  taxaUnica: real("taxa_unica").notNull().default(0),
  vooBase: real("voo_base"),
  vooKm: real("voo_km"),
  roadJson: text("road_json"),
  pop: real("pop"),
  desloc: real("desloc"),
  nota: real("nota"),
  fitJson: text("fit_json"),
  snapJson: text("snap_json"),
  snapFr: real("snap_fr"),
  snapHrec: real("snap_hrec"),
  snapNote: text("snap_note"),
  transferH: real("transfer_h").notNull().default(0),
  busca: text("busca"),
  img: text("img"),
  alt: text("alt"),
});

export const hotels = sqliteTable("hotels", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  destId: text("dest_id").notNull(),
  name: text("name").notNull(),
  tipo: text("tipo"),
  diaria: real("diaria"),
  nota: real("nota"),
  aval: integer("aval"),
  fonteNota: text("fonte_nota"),
  voucher: text("voucher"),
  apelidos: text("apelidos"),
  site: text("site"),
  reserva: text("reserva"),
  tel: text("tel"),
  whats: text("whats"),
  whatsMsg: text("whats_msg"),
  email: text("email"),
  agoda: text("agoda"),
  endereco: text("endereco"),
  lat: real("lat"),
  lon: real("lon"),
  pq: text("pq"),
});

export const establishments = sqliteTable("establishments", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  destId: text("dest_id").notNull(),
  name: text("name").notNull(),
  tipo: text("tipo"),
  rExt: real("r_ext"),
  nAval: integer("n_aval"),
  ticket: real("ticket"),
  parceiro: integer("parceiro").notNull().default(0),
  voucher: text("voucher"),
  fluxo: real("fluxo"),
  pq: text("pq"),
});

export const searches = sqliteTable("searches", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  clientId: integer("client_id"),
  clientName: text("client_name"),
  originLabel: text("origin_label").notNull(),
  macro: text("macro").notNull(),
  microText: text("micro_text"),
  teto: real("teto").notNull(),
  diarias: integer("diarias").notNull(),
  motivation: text("motivation").notNull(),
  profile: text("profile").notNull(),
  transport: text("transport").notNull(),
  bestDestId: text("best_dest_id"),
  bestScore: real("best_score"),
  bestVerdict: text("best_verdict"),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});

export const optionRequests = sqliteTable("option_requests", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  code: text("code").notNull(),
  clientId: integer("client_id"),
  clientName: text("client_name"),
  destId: text("dest_id").notNull(),
  destName: text("dest_name").notNull(),
  profile: text("profile").notNull(),
  note: text("note"),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});

export const reservationRecords = sqliteTable("reservation_records", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  code: text("code").notNull(),
  clientId: integer("client_id"),
  clientName: text("client_name"),
  hotelId: integer("hotel_id"),
  hotelName: text("hotel_name").notNull(),
  destId: text("dest_id"),
  channel: text("channel").notNull(),
  checkin: text("checkin"),
  checkout: text("checkout"),
  diaria: real("diaria"),
  nights: integer("nights"),
  total: real("total"),
  commissionPct: real("commission_pct").notNull().default(9),
  commissionValue: real("commission_value"),
  voucherCode: text("voucher_code"),
  status: text("status", { enum: ["indicado", "confirmado", "cancelado"] })
    .notNull()
    .default("indicado"),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});
