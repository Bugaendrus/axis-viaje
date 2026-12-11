// Drizzle schema for AXIS Travel — PostgreSQL version (standalone deploy).
//
// Same tables, columns and meaning as the Muse version; only the dialect
// changes: serial primary keys, double precision for the real columns and
// timestamptz creation instants. The database is the Railway PostgreSQL
// service, reached through DATABASE_URL (see db.ts).

import { doublePrecision, integer, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export const clients = pgTable("clients", {
  id: serial("id").primaryKey(),
  code: text("code").notNull(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  whatsapp: text("whatsapp").notNull(),
  homeCity: text("home_city").notNull(),
  motivation: text("motivation").notNull(),
  profile: text("profile").notNull(),
  passwordHash: text("password_hash").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true, mode: "date" }).notNull().defaultNow(),
});

export const sessions = pgTable("sessions", {
  token: text("token").primaryKey(),
  clientId: integer("client_id").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true, mode: "date" }).notNull().defaultNow(),
});

export const settings = pgTable("settings", {
  key: text("key").primaryKey(),
  value: text("value").notNull(),
});

export const destinations = pgTable("destinations", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  micro: text("micro").notNull(),
  lat: doublePrecision("lat").notNull(),
  lon: doublePrecision("lon").notNull(),
  hotelDia: doublePrecision("hotel_dia"),
  alimDia: doublePrecision("alim_dia"),
  taxaFixa: doublePrecision("taxa_fixa").notNull().default(0),
  taxaDia: doublePrecision("taxa_dia").notNull().default(0),
  taxaUnica: doublePrecision("taxa_unica").notNull().default(0),
  vooBase: doublePrecision("voo_base"),
  vooKm: doublePrecision("voo_km"),
  roadJson: text("road_json"),
  pop: doublePrecision("pop"),
  desloc: doublePrecision("desloc"),
  nota: doublePrecision("nota"),
  fitJson: text("fit_json"),
  snapJson: text("snap_json"),
  snapFr: doublePrecision("snap_fr"),
  snapHrec: doublePrecision("snap_hrec"),
  snapNote: text("snap_note"),
  transferH: doublePrecision("transfer_h").notNull().default(0),
  busca: text("busca"),
  img: text("img"),
  alt: text("alt"),
});

export const hotels = pgTable("hotels", {
  id: serial("id").primaryKey(),
  destId: text("dest_id").notNull(),
  name: text("name").notNull(),
  tipo: text("tipo"),
  diaria: doublePrecision("diaria"),
  nota: doublePrecision("nota"),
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
  lat: doublePrecision("lat"),
  lon: doublePrecision("lon"),
  pq: text("pq"),
});

export const establishments = pgTable("establishments", {
  id: serial("id").primaryKey(),
  destId: text("dest_id").notNull(),
  name: text("name").notNull(),
  tipo: text("tipo"),
  rExt: doublePrecision("r_ext"),
  nAval: integer("n_aval"),
  ticket: doublePrecision("ticket"),
  parceiro: integer("parceiro").notNull().default(0),
  voucher: text("voucher"),
  fluxo: doublePrecision("fluxo"),
  pq: text("pq"),
});

export const searches = pgTable("searches", {
  id: serial("id").primaryKey(),
  clientId: integer("client_id"),
  clientName: text("client_name"),
  originLabel: text("origin_label").notNull(),
  macro: text("macro").notNull(),
  microText: text("micro_text"),
  teto: doublePrecision("teto").notNull(),
  diarias: integer("diarias").notNull(),
  motivation: text("motivation").notNull(),
  profile: text("profile").notNull(),
  transport: text("transport").notNull(),
  bestDestId: text("best_dest_id"),
  bestScore: doublePrecision("best_score"),
  bestVerdict: text("best_verdict"),
  createdAt: timestamp("created_at", { withTimezone: true, mode: "date" }).notNull().defaultNow(),
});

export const optionRequests = pgTable("option_requests", {
  id: serial("id").primaryKey(),
  code: text("code").notNull(),
  clientId: integer("client_id"),
  clientName: text("client_name"),
  destId: text("dest_id").notNull(),
  destName: text("dest_name").notNull(),
  profile: text("profile").notNull(),
  note: text("note"),
  createdAt: timestamp("created_at", { withTimezone: true, mode: "date" }).notNull().defaultNow(),
});

export const reservationRecords = pgTable("reservation_records", {
  id: serial("id").primaryKey(),
  code: text("code").notNull(),
  clientId: integer("client_id"),
  clientName: text("client_name"),
  hotelId: integer("hotel_id"),
  hotelName: text("hotel_name").notNull(),
  destId: text("dest_id"),
  channel: text("channel").notNull(),
  checkin: text("checkin"),
  checkout: text("checkout"),
  diaria: doublePrecision("diaria"),
  nights: integer("nights"),
  total: doublePrecision("total"),
  commissionPct: doublePrecision("commission_pct").notNull().default(9),
  commissionValue: doublePrecision("commission_value"),
  voucherCode: text("voucher_code"),
  status: text("status", { enum: ["indicado", "confirmado", "cancelado"] })
    .notNull()
    .default("indicado"),
  createdAt: timestamp("created_at", { withTimezone: true, mode: "date" }).notNull().defaultNow(),
});
