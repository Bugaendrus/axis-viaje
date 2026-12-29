// Drizzle schema for Axis Viaje — PostgreSQL version (standalone deploy).
//
// clients / sessions: real client accounts with salted password hashes and
// server-side session tokens. destinations / hotels / establishments: the
// curated catalog seeded once from the owner's collected dataset and updated
// only by the weekly price refresh or owner edits. searches and
// reservation_records are the owner's tracking trail: every search and every
// direct-booking contact is recorded on the server. settings holds the owner
// password hash and the API keys (server-side only, never sent to the client).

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
  // Persistent login (owner requirement, 11/12/2026): a session lasts 30
  // days and is renewed on use (sliding expiry). expiresAt null = legacy
  // session created before this rule — it receives a 30-day expiry on its
  // next successful validation instead of being cut off. lastSeenAt is the
  // last validated use; the Owner Area shows only these technical facts
  // (counts and dates), never the token itself.
  expiresAt: timestamp("expires_at", { withTimezone: true, mode: "date" }),
  lastSeenAt: timestamp("last_seen_at", { withTimezone: true, mode: "date" }),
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
  // Referência dupla (decisão do proprietário, 19/12/2026): a diária de
  // ALTA TEMPORADA do destino, ao lado da referência comum (hotelDia).
  // Só é preenchida quando a fonte oficial publica as duas tabelas e a
  // atualização mensal captura as duas — nunca derivada por multiplicador.
  // Display-only: NÃO entra em nenhum cálculo de total; a pesquisa mostra
  // uma linha informativa sob os totais. NULL = ainda não coletada.
  // hotelDiaAltaNote é a fonte + data da captura (texto público).
  hotelDiaAlta: doublePrecision("hotel_dia_alta"),
  hotelDiaAltaNote: text("hotel_dia_alta_note"),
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
  mediaJson: text("media_json"),
});

export const hotels = pgTable("hotels", {
  id: serial("id").primaryKey(),
  destId: text("dest_id").notNull(),
  name: text("name").notNull(),
  tipo: text("tipo"),
  diaria: doublePrecision("diaria"),
  // Published rate in a FOREIGN currency, exactly as published (international
  // catalog, 13/12/2026): "US$ 120 (tarifa de referência, data fechada)".
  // Display-only — never converted, never feeds the R$ cost model; when it
  // is set, diaria stays null.
  diariaExt: text("diaria_ext"),
  nota: doublePrecision("nota"),
  aval: integer("aval"),
  fonteNota: text("fonte_nota"),
  // Google Places recollection for lodging (12/12/2026): the place id
  // matched by the owner-triggered recollection (target "hospedagens" of
  // ownerRefreshPlacesRatings) and the Places price level (0–4). The
  // price level is stored for future use — F_tarifa keeps being computed
  // from the published daily rate, as in the owner's document.
  priceLevel: integer("price_level"),
  placesId: text("places_id"),
  voucher: text("voucher"),
  // Partnership flag (owner decision, 14/12/2026): 1 only for a house
  // with REAL partnership — today only Pousada Bugaendrus. The voucher
  // above exists for EVERY house (reservation statistics) and is NOT
  // partnership. The flag feeds the ×1,05 factor of the Nota AXIS.
  parceiro: integer("parceiro").notNull().default(0),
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
  mediaJson: text("media_json"),
});

export const establishments = pgTable("establishments", {
  id: serial("id").primaryKey(),
  destId: text("dest_id").notNull(),
  name: text("name").notNull(),
  tipo: text("tipo"),
  rExt: doublePrecision("r_ext"),
  nAval: integer("n_aval"),
  fonteNota: text("fonte_nota"),
  // Google Places recollection (12/12/2026): the place id matched by the
  // owner-triggered recollection and the Places price level (0–4), which
  // feeds O_perfil when the ficha has no published ticket.
  priceLevel: integer("price_level"),
  placesId: text("places_id"),
  ticket: doublePrecision("ticket"),
  // Published average ticket in a FOREIGN currency, exactly as published
  // (international catalog, 13/12/2026). Display-only; ticket stays null.
  ticketExt: text("ticket_ext"),
  parceiro: integer("parceiro").notNull().default(0),
  voucher: text("voucher"),
  fluxo: doublePrecision("fluxo"),
  pq: text("pq"),
  site: text("site"),
  whats: text("whats"),
  tel: text("tel"),
  email: text("email"),
  endereco: text("endereco"),
  lat: doublePrecision("lat"),
  lon: doublePrecision("lon"),
  cardapioFonte: text("cardapio_fonte"),
  cardapioUrl: text("cardapio_url"),
  // Opening hours (owner decision, 14/12/2026): the itinerary must never
  // slot a restaurant at a time it does not open. horarioTxt is the short
  // display text ("Ter a Dom · 11h30–15h e 19h–23h"); abreAlmoco /
  // abreJantar are the structured per-slot flags the itinerary rotation
  // respects (1 = opens in the slot, 0 = does NOT open, NULL = hours not
  // confirmed yet — the house may enter the itinerary, but its item
  // carries the "confirmar o horário de funcionamento" warning). All
  // three stay NULL until the hours collection (Google Places + Google +
  // official sites) fills them — never invented.
  horarioTxt: text("horario_txt"),
  abreAlmoco: integer("abre_almoco"),
  abreJantar: integer("abre_jantar"),
  mediaJson: text("media_json"),
});

// Tours catalog per destination, registered by the Axis Viaje team (never by the
// partner). Prices are only what the operator publishes: precoTipo says
// whether the published price is per person, per vehicle or an entrance fee;
// preco null means "sob consulta / não publicado", never an estimate.
export const tours = pgTable("tours", {
  id: serial("id").primaryKey(),
  destId: text("dest_id").notNull(),
  name: text("name").notNull(),
  tipo: text("tipo"),
  descricao: text("descricao"),
  preco: doublePrecision("preco"),
  // Published price in a FOREIGN currency, exactly as published
  // (international catalog, 13/12/2026). Display-only; preco stays null.
  precoExt: text("preco_ext"),
  precoTipo: text("preco_tipo", { enum: ["pessoa", "veiculo", "entrada"] })
    .notNull()
    .default("pessoa"),
  duracao: text("duracao"),
  horarioSaida: text("horario_saida"),
  inclui: text("inclui"),
  operadora: text("operadora"),
  site: text("site"),
  whats: text("whats"),
  tel: text("tel"),
  email: text("email"),
  voucher: text("voucher"),
  parceiro: integer("parceiro").notNull().default(0),
  rExt: doublePrecision("r_ext"),
  nAval: integer("n_aval"),
  fonteNota: text("fonte_nota"),
  fluxo: doublePrecision("fluxo"),
  pq: text("pq"),
  fonte: text("fonte"),
  fonteUrl: text("fonte_url"),
  mediaJson: text("media_json"),
  ativo: integer("ativo").notNull().default(1),
});

// Restaurant menu items, registered by the Axis Viaje team from the house's
// published menu (source + consultation date on the establishment row).
// preco null means the dish is published without a price.
export const menuItems = pgTable("menu_items", {
  id: serial("id").primaryKey(),
  establishmentId: integer("establishment_id").notNull(),
  nome: text("nome").notNull(),
  descricao: text("descricao"),
  preco: doublePrecision("preco"),
  // Published price in a FOREIGN currency, exactly as published
  // (international catalog, 13/12/2026). Display-only; preco stays null.
  precoExt: text("preco_ext"),
  categoria: text("categoria"),
  ordem: integer("ordem").notNull().default(0),
});

// Day-by-day itineraries the client generated and chose to save (editable
// suggestion, stored as JSON items), so the owner can see the demand.
export const itineraries = pgTable("itineraries", {
  id: serial("id").primaryKey(),
  code: text("code").notNull(),
  clientId: integer("client_id"),
  clientName: text("client_name"),
  destId: text("dest_id").notNull(),
  destName: text("dest_name").notNull(),
  nights: integer("nights").notNull(),
  motivation: text("motivation").notNull(),
  profile: text("profile").notNull(),
  teto: doublePrecision("teto").notNull(),
  totalEstimado: doublePrecision("total_estimado"),
  itemsJson: text("items_json").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true, mode: "date" }).notNull().defaultNow(),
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
  // WhatsApp of whoever made the contact: the registered client's number
  // when logged in, or the light identification (name + WhatsApp) a visitor
  // chose to leave at the contact moment — never a gate (owner rule,
  // 12/12/2026: every contact registers, identification is asked, not forced).
  clientWhats: text("client_whats"),
  // kind: hospedagem (hotel), passeio (tour) or restaurante (table). The
  // hotel_name column holds the item name snapshot for every kind.
  kind: text("kind", { enum: ["hospedagem", "passeio", "restaurante"] })
    .notNull()
    .default("hospedagem"),
  hotelId: integer("hotel_id"),
  tourId: integer("tour_id"),
  establishmentId: integer("establishment_id"),
  hotelName: text("hotel_name").notNull(),
  destId: text("dest_id"),
  channel: text("channel").notNull(),
  checkin: text("checkin"),
  checkout: text("checkout"),
  eventDate: text("event_date"),
  eventTime: text("event_time"),
  people: integer("people"),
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

// Aggregate access counter for owner statistics (acessos -> cadastrados ->
// pesquisas -> contatos). One row per app opening, timestamp only: no
// personal data, no visitor identification (LGPD-friendly by design).
export const accesses = pgTable("accesses", {
  id: serial("id").primaryKey(),
  createdAt: timestamp("created_at", { withTimezone: true, mode: "date" }).notNull().defaultNow(),
});

// Assistente Axis (protótipo, decisão do proprietário em 15/12/2026): o log
// de conversas do chat — uma linha por mensagem (visitante e assistente),
// agrupadas por session_id (gerado no cliente, sem dado pessoal). Serve a
// dois fins: a trava anti-abuso (máx. de mensagens do visitante por
// conversa, contadas no servidor) e a auditoria do proprietário, que lê as
// perguntas e respostas na Área do Proprietário. `kind` é o tipo de
// pergunta que o motor determinístico reconheceu (custo, motivos,
// extracao, contato, fora-da-base...) — nunca o conteúdo interno do
// modelo, que a assistente jamais revela.
export const assistantMessages = pgTable("assistant_messages", {
  id: serial("id").primaryKey(),
  sessionId: text("session_id").notNull(),
  role: text("role").notNull(),
  kind: text("kind"),
  text: text("text").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true, mode: "date" }).notNull().defaultNow(),
});

// Caixa de entrada da API oficial do WhatsApp (número institucional
// 99483-3737, decisão de Adelci em 24/12/2026): uma linha por mensagem
// recebida e por transição de status (sent/delivered/read/failed), gravada
// pelo webhook em server/src/whatsapp-webhook.ts depois de conferir a
// assinatura da Meta. `wamid` é único — reentrega da Meta não duplica.
// Leitura só na Área do Proprietário (ação ownerWhatsappInbox); nenhuma
// resposta automática sai daqui.
export const whatsappInbox = pgTable("whatsapp_inbox", {
  id: serial("id").primaryKey(),
  wamid: text("wamid").notNull().unique(),
  kind: text("kind").notNull(),
  fromNumber: text("from_number"),
  contactName: text("contact_name"),
  messageType: text("message_type"),
  body: text("body"),
  status: text("status"),
  rawJson: text("raw_json").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true, mode: "date" }).notNull().defaultNow(),
});

// Voucher na pesquisa + crédito Axis (decisões de Adelci, 29/12/2026):
// voucher nasce na pesquisa/ficha (destino ou casa), código único, validade
// 12 meses, 1 por pessoa/casa/dia. Cashback de 4% em crédito Axis sobre
// reserva confirmada, SÓ para cliente cadastrado no momento do contato,
// teto de R$ 900/mês de crédito emitido, saldo visível desde a 1ª reserva
// e uso liberado na 2ª reserva (após 1 confirmada). O crédito é dívida da
// Axis: parceria muda quem paga, nunca se o cliente recebe. Ledger em
// centavos, append-only; confirmação de reserva é manual do proprietário.
export const vouchers = pgTable("vouchers", {
  id: serial("id").primaryKey(),
  code: text("code").notNull().unique(),
  clientId: integer("client_id"),
  visitorKey: text("visitor_key"),
  kind: text("kind", { enum: ["destino", "casa"] }).notNull(),
  destId: text("dest_id"),
  destName: text("dest_name"),
  itemKind: text("item_kind", { enum: ["hospedagem", "restaurante", "passeio"] }),
  itemId: integer("item_id"),
  itemName: text("item_name"),
  origin: text("origin", { enum: ["pesquisa", "ficha", "contato"] }).notNull().default("pesquisa"),
  status: text("status", {
    enum: ["gerado", "contato", "reserva_pendente", "confirmado", "recusado", "cancelado"],
  })
    .notNull()
    .default("gerado"),
  // Garantia de cashback por conta da Axis no nascimento do voucher
  // (teto do mês ainda aberto). 0 = nasceu após o teto, texto já avisou.
  cashbackGuaranteed: integer("cashback_guaranteed").notNull().default(1),
  // Elegibilidade: 1 somente se havia cadastro vinculado no contato.
  // Reserva sem cadastro não tem direito (decisão 29/12/2026 17:29).
  cashbackEligible: integer("cashback_eligible").notNull().default(0),
  dayKey: text("day_key").notNull(),
  reservationRecordId: integer("reservation_record_id"),
  claimValueCents: integer("claim_value_cents"),
  claimCheckout: text("claim_checkout"),
  claimNote: text("claim_note"),
  // Comprovação de presença (Adelci, 29/12/2026 17:30): crédito só com
  // documento que prova que esteve no estabelecimento — comprovante de
  // Pix/cartão NÃO basta. Tipo conforme a casa: hospedagem fatura/nota da
  // estadia (nome+datas+valor); restaurante cupom/nota (CNPJ+data+valor);
  // passeio comprovante da operadora (nome+data). proofRef é a referência
  // digitada pelo cliente (número/data/valor); a foto vai pelo WhatsApp
  // da Axis com o código do voucher. Proprietário confere e marca.
  proofType: text("proof_type", {
    enum: ["fatura_estadia", "nota_estadia", "cupom_fiscal", "nota_restaurante", "comprovante_operadora"],
  }),
  proofRef: text("proof_ref"),
  proofChecked: integer("proof_checked").notNull().default(0),
  proofCheckedAt: timestamp("proof_checked_at", { withTimezone: true, mode: "date" }),
  // Não-acumulação: desconto da casa aplicado (ex.: desconto de cadastro
  // da Bugaendrus) => maior vantagem vale, crédito NÃO é emitido; o
  // voucher continua contando como demanda da casa.
  houseDiscountApplied: integer("house_discount_applied").notNull().default(0),
  houseDiscountNote: text("house_discount_note"),
  claimedAt: timestamp("claimed_at", { withTimezone: true, mode: "date" }),
  contactedAt: timestamp("contacted_at", { withTimezone: true, mode: "date" }),
  expiresAt: timestamp("expires_at", { withTimezone: true, mode: "date" }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true, mode: "date" }).notNull().defaultNow(),
});

export const creditLedger = pgTable("credit_ledger", {
  id: serial("id").primaryKey(),
  clientId: integer("client_id").notNull(),
  voucherId: integer("voucher_id"),
  type: text("type", { enum: ["emissao", "uso", "expiracao", "ajuste"] }).notNull(),
  amountCents: integer("amount_cents").notNull(),
  reservationValueCents: integer("reservation_value_cents"),
  availableAt: timestamp("available_at", { withTimezone: true, mode: "date" }),
  expiresAt: timestamp("expires_at", { withTimezone: true, mode: "date" }),
  note: text("note"),
  createdAt: timestamp("created_at", { withTimezone: true, mode: "date" }).notNull().defaultNow(),
});

// Área do Parceiro, fase 1 (decisão de Adelci, 29/12/2026 18:08): login
// por casa (hospedagem/restaurante/passeio), criado só pelo proprietário.
// O parceiro vê SOMENTE a própria casa: demanda agregada (vouchers,
// contatos, cadastros, pesquisas do destino) sem dado pessoal — nome
// (primeiro nome) + código só nos registros que ele mesmo lançou. Nada de
// foto do cliente (LGPD). O registro nasce na apresentação do voucher: a
// casa digita código + valor pago; comissão padrão de 8% (configurável
// pelo proprietário por parceiro) e crédito Axis de 4% ao cliente quando
// elegível/garantido e sem desconto da casa (não acumula — maior
// vantagem vale). Cliente pode contestar o valor registrado em até 48h;
// silêncio no prazo confirma o registro (promoção preguiçosa na leitura).
// Fechamento semanal agregado por parceiro/semana (week_key ISO em
// America/Fortaleza) alimenta a notificação de demanda em lote semanal —
// fase 1 só monta a visão do proprietário; o envio vem depois.
export const partnerAccounts = pgTable("partner_accounts", {
  id: serial("id").primaryKey(),
  itemKind: text("item_kind", { enum: ["hospedagem", "restaurante", "passeio"] }).notNull(),
  itemId: integer("item_id").notNull(),
  itemName: text("item_name").notNull(),
  destId: text("dest_id"),
  destName: text("dest_name"),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  // Comissão Axis sobre o valor registrado pela casa. Padrão 8%; o
  // proprietário ajusta por parceiro (ownerSetPartner). Nunca vai ao
  // cliente: parceria/comissão só na Área do Parceiro e do Proprietário.
  commissionPct: doublePrecision("commission_pct").notNull().default(8),
  active: integer("active").notNull().default(1),
  createdAt: timestamp("created_at", { withTimezone: true, mode: "date" }).notNull().defaultNow(),
});

// Sessão do parceiro: mesmo desenho da sessão do cliente (token opaco,
// 30 dias com renovação deslizante, last_seen_at). Desativar o parceiro
// apaga as sessões e partnerFromToken confere `active` a cada uso.
export const partnerSessions = pgTable("partner_sessions", {
  token: text("token").primaryKey(),
  partnerId: integer("partner_id").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true, mode: "date" }).notNull().defaultNow(),
  expiresAt: timestamp("expires_at", { withTimezone: true, mode: "date" }),
  lastSeenAt: timestamp("last_seen_at", { withTimezone: true, mode: "date" }),
});

// Registro lançado pela casa na apresentação do voucher. voucher_id é
// ÚNICO: um voucher vira no máximo um registro (trava anti-duplicado e
// anti-subregistro se lê no ratio registros/(contatos||vouchers)).
// Dinheiro em centavos inteiros. status: registrado (janela de 48h para
// o cliente contestar o valor) -> contestado (cliente apontou outro
// valor/nota; resolução é do proprietário) ou confirmado (48h de
// silêncio, promovido na leitura).
export const partnerRecords = pgTable("partner_records", {
  id: serial("id").primaryKey(),
  partnerId: integer("partner_id").notNull(),
  voucherId: integer("voucher_id").notNull().unique(),
  code: text("code").notNull(),
  clientId: integer("client_id"),
  valueCents: integer("value_cents").notNull(),
  commissionCents: integer("commission_cents").notNull(),
  creditCents: integer("credit_cents").notNull().default(0),
  // Vantagem da casa aplicada (desconto da própria casa): não acumula
  // com o crédito Axis — credit_cents fica 0 e o aviso diz por quê.
  houseDiscountApplied: integer("house_discount_applied").notNull().default(0),
  status: text("status", { enum: ["registrado", "contestado", "confirmado"] })
    .notNull()
    .default("registrado"),
  clientContestNote: text("client_contest_note"),
  clientClaimedValueCents: integer("client_claimed_value_cents"),
  clientContestAt: timestamp("client_contest_at", { withTimezone: true, mode: "date" }),
  weekKey: text("week_key").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true, mode: "date" }).notNull().defaultNow(),
});
