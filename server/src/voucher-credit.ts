// Axis Viaje — voucher na pesquisa + crédito Axis (cashback).
//
// Decisões de Adelci (29/12/2026 17:08–17:29):
//  · voucher nasce na pesquisa/ficha (destino ou casa), código único,
//    validade de 12 meses, 1 por pessoa/casa/dia (anti-inflação);
//  · cashback de 4% em crédito Axis sobre reserva confirmada e paga,
//    SÓ para cliente cadastrado no momento do contato — reserva sem
//    cadastro não tem direito;
//  · teto de R$ 900/mês de crédito emitido; teto fechado, voucher novo
//    nasce sem garantia por conta da Axis e o texto muda na tela;
//  · saldo visível desde a 1ª reserva; uso liberado na 2ª reserva
//    (após 1 confirmada), crédito entra em até 7 dias pós check-out;
//  · crédito é dívida da Axis: parceria muda quem paga, nunca se o
//    cliente recebe. Confirmação de reserva é manual do proprietário.
//
// Dinheiro sempre em centavos inteiros. Ledger append-only.

import { and, desc, eq } from "drizzle-orm";
import type { Db } from "./runtime";
import * as schema from "./schema";

export const CASHBACK_PCT = 4;
export const MONTHLY_CAP_CENTS = 90000; // R$ 900,00
export const VALIDITY_MONTHS = 12;
export const CREDIT_DELAY_DAYS = 7;
// Tetos por pedido (propostos 29/12/2026 17:45, aguardando palavra final
// de Adelci): fraude individual rende trocado; teto mensal continua R$ 900.
export const CLAIM_CAP_CENTS_BY_KIND: Record<string, number> = {
  restaurante: 2000, // R$ 20,00 por pedido
  passeio: 2000, // R$ 20,00 por pedido
  hospedagem: 6000, // R$ 60,00 por pedido
};
export function claimCapCents(itemKind: string | null): number {
  return CLAIM_CAP_CENTS_BY_KIND[itemKind ?? ""] ?? CLAIM_CAP_CENTS_BY_KIND.hospedagem!;
}
/** 4% limitado ao teto por pedido do tipo de casa. */
export function creditForClaimCents(reservationValueCents: number, itemKind: string | null): number {
  return Math.min(Math.round((reservationValueCents * CASHBACK_PCT) / 100), claimCapCents(itemKind));
}
// Foto de presença obrigatória (Adelci 29/12/2026 17:42): recibo de papel
// de agente simples não basta em restaurante/passeio.
export const PRESENCE_PHOTO_KINDS = ["restaurante", "passeio"];

export type VoucherRow = typeof schema.vouchers.$inferSelect;

// Comprovação de presença por tipo de casa (Adelci, 29/12/2026 17:30):
// Pix/cartão não prova presença. O documento tem de mostrar que a pessoa
// esteve no estabelecimento.
export const PROOF_TYPES_BY_KIND: Record<string, string[]> = {
  hospedagem: ["fatura_estadia", "nota_estadia"],
  restaurante: ["cupom_fiscal", "nota_restaurante"],
  passeio: ["comprovante_operadora"],
};
export const PROOF_LABEL: Record<string, string> = {
  fatura_estadia: "Fatura da estadia (nome, datas e valor)",
  nota_estadia: "Nota da estadia (nome, datas e valor)",
  cupom_fiscal: "Cupom fiscal (CNPJ, data e valor)",
  nota_restaurante: "Nota do restaurante (CNPJ, data e valor)",
  comprovante_operadora: "Comprovante da operadora (nome e data do passeio)",
};
export type LedgerRow = typeof schema.creditLedger.$inferSelect;

/** Dia civil em America/Fortaleza (chave anti-inflação e teto mensal). */
export function fortalezaDayKey(d = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Fortaleza",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(d);
}

export function addMonths(d: Date, months: number): Date {
  const out = new Date(d);
  out.setMonth(out.getMonth() + months);
  return out;
}

function randomCode(): string {
  const alphabet = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  let tail = "";
  const buf = new Uint8Array(6);
  crypto.getRandomValues(buf);
  for (const b of buf) tail += alphabet[b % alphabet.length];
  return `AXIS-${new Date().getFullYear()}-${tail}`;
}

/** Crédito emitido no mês civil corrente (Fortaleza), em centavos. */
export async function issuedThisMonthCents(db: Db, now = new Date()): Promise<number> {
  const monthKey = fortalezaDayKey(now).slice(0, 7);
  const rows = await db
    .select()
    .from(schema.creditLedger)
    .where(eq(schema.creditLedger.type, "emissao"));
  return rows
    .filter((r) => fortalezaDayKey(r.createdAt).slice(0, 7) === monthKey)
    .reduce((sum, r) => sum + r.amountCents, 0);
}

export async function capStatus(db: Db) {
  const issuedCents = await issuedThisMonthCents(db);
  return {
    capCents: MONTHLY_CAP_CENTS,
    issuedCents,
    remainingCents: Math.max(0, MONTHLY_CAP_CENTS - issuedCents),
    capReached: issuedCents >= MONTHLY_CAP_CENTS,
  };
}

export interface VoucherTarget {
  kind: "destino" | "casa";
  destId: string | null;
  destName: string | null;
  itemKind: "hospedagem" | "restaurante" | "passeio" | null;
  itemId: number | null;
  itemName: string | null;
  origin: "pesquisa" | "ficha" | "contato";
}

/**
 * Gera (ou devolve o já gerado hoje) o voucher da pessoa para o alvo.
 * Identidade: cadastro quando logado, senão a chave de visitante do
 * aparelho. Mesmo alvo no mesmo dia conta uma vez.
 */
export async function generateVoucher(
  db: Db,
  identity: { clientId: number | null; visitorKey: string | null },
  target: VoucherTarget,
): Promise<{ voucher: VoucherRow; created: boolean; capReached: boolean }> {
  const dayKey = fortalezaDayKey();
  const cap = await capStatus(db);
  const todays = await db
    .select()
    .from(schema.vouchers)
    .where(eq(schema.vouchers.dayKey, dayKey));
  const sameIdentity = (v: VoucherRow) =>
    identity.clientId !== null
      ? v.clientId === identity.clientId ||
        (identity.visitorKey !== null && v.visitorKey === identity.visitorKey)
      : identity.visitorKey !== null && v.visitorKey === identity.visitorKey;
  const existing = todays.find(
    (v) =>
      sameIdentity(v) &&
      v.kind === target.kind &&
      v.destId === target.destId &&
      v.itemKind === target.itemKind &&
      v.itemId === target.itemId &&
      v.status !== "cancelado",
  );
  if (existing) {
    // Cadastrando depois, o voucher do aparelho gruda na pessoa.
    if (identity.clientId !== null && existing.clientId === null) {
      await db
        .update(schema.vouchers)
        .set({ clientId: identity.clientId })
        .where(eq(schema.vouchers.id, existing.id));
      existing.clientId = identity.clientId;
    }
    return { voucher: existing, created: false, capReached: cap.capReached };
  }
  const now = new Date();
  for (let attempt = 0; attempt < 5; attempt++) {
    try {
      const inserted = await db
        .insert(schema.vouchers)
        .values({
          code: randomCode(),
          clientId: identity.clientId,
          visitorKey: identity.visitorKey,
          kind: target.kind,
          destId: target.destId,
          destName: target.destName,
          itemKind: target.itemKind,
          itemId: target.itemId,
          itemName: target.itemName,
          origin: target.origin,
          status: target.origin === "contato" ? "contato" : "gerado",
          cashbackGuaranteed: cap.capReached ? 0 : 1,
          cashbackEligible: 0,
          dayKey,
          contactedAt: target.origin === "contato" ? now : null,
          expiresAt: addMonths(now, VALIDITY_MONTHS),
        })
        .returning();
      return { voucher: inserted[0]!, created: true, capReached: cap.capReached };
    } catch {
      // Colisão de código (raríssima): tenta outro.
    }
  }
  throw new Error("Não foi possível gerar o voucher agora.");
}

/**
 * Contato com a casa: o voucher de pesquisa vira voucher de contato
 * (mesmo código). Elegibilidade ao cashback congela aqui: só com
 * cadastro vinculado neste momento.
 */
export async function markVoucherContact(
  db: Db,
  voucher: VoucherRow,
  clientId: number | null,
  reservationRecordId: number | null,
): Promise<VoucherRow> {
  const patch: Partial<VoucherRow> = {
    status: voucher.status === "confirmado" ? voucher.status : "contato",
    contactedAt: voucher.contactedAt ?? new Date(),
    reservationRecordId: reservationRecordId ?? voucher.reservationRecordId,
    cashbackEligible: clientId !== null ? 1 : voucher.cashbackEligible,
  };
  if (clientId !== null && voucher.clientId === null) patch.clientId = clientId;
  await db.update(schema.vouchers).set(patch).where(eq(schema.vouchers.id, voucher.id));
  return { ...voucher, ...patch };
}

export interface CreditSummary {
  balanceCents: number; // liberado e não expirado, líquido de usos
  pendingCents: number; // emitido, aguardando os 7 dias pós check-out
  confirmedReservations: number;
  canUse: boolean; // uso na 2ª reserva: após 1 confirmada
  nextExpiry: string | null;
  entries: Array<{
    id: number;
    type: string;
    amountCents: number;
    availableAt: string | null;
    expiresAt: string | null;
    note: string | null;
    createdAt: string;
  }>;
}

export async function creditSummary(db: Db, clientId: number): Promise<CreditSummary> {
  const now = new Date();
  const entries = await db
    .select()
    .from(schema.creditLedger)
    .where(eq(schema.creditLedger.clientId, clientId))
    .orderBy(desc(schema.creditLedger.id));
  const confirmed = await db
    .select()
    .from(schema.vouchers)
    .where(
      and(eq(schema.vouchers.clientId, clientId), eq(schema.vouchers.status, "confirmado")),
    );
  let balance = 0;
  let pending = 0;
  let nextExpiry: Date | null = null;
  for (const e of entries) {
    if (e.type === "emissao" || e.type === "ajuste") {
      if (e.expiresAt && e.expiresAt <= now) continue; // expirado não conta
      if (e.availableAt && e.availableAt > now) pending += e.amountCents;
      else {
        balance += e.amountCents;
        if (e.expiresAt && (!nextExpiry || e.expiresAt < nextExpiry)) nextExpiry = e.expiresAt;
      }
    } else if (e.type === "uso" || e.type === "expiracao") {
      balance -= e.amountCents;
    }
  }
  return {
    balanceCents: Math.max(0, balance),
    pendingCents: pending,
    confirmedReservations: confirmed.length,
    canUse: confirmed.length >= 1,
    nextExpiry: nextExpiry?.toISOString() ?? null,
    entries: entries.slice(0, 50).map((e) => ({
      id: e.id,
      type: e.type,
      amountCents: e.amountCents,
      availableAt: e.availableAt?.toISOString() ?? null,
      expiresAt: e.expiresAt?.toISOString() ?? null,
      note: e.note,
      createdAt: e.createdAt.toISOString(),
    })),
  };
}

/**
 * Aprovação do proprietário: emite 4% (limitado ao teto por pedido e
 * ao teto restante do mês)
 * com disponibilidade em check-out + 7 dias e validade de 12 meses.
 * Idempotente por voucher (índice único parcial no banco).
 */
export async function approveVoucherCredit(
  db: Db,
  voucher: VoucherRow,
  reservationValueCents: number,
): Promise<{ creditCents: number; capped: boolean }> {
  const wanted = creditForClaimCents(reservationValueCents, voucher.itemKind);
  const cap = await capStatus(db);
  const creditCents = Math.max(0, Math.min(wanted, cap.remainingCents));
  const checkout = voucher.claimCheckout ? new Date(`${voucher.claimCheckout}T12:00:00-03:00`) : new Date();
  const availableAt = new Date(checkout.getTime() + CREDIT_DELAY_DAYS * 24 * 3600 * 1000);
  const now = new Date();
  await db
    .insert(schema.creditLedger)
    .values({
      clientId: voucher.clientId!,
      voucherId: voucher.id,
      type: "emissao",
      amountCents: creditCents,
      reservationValueCents,
      availableAt: availableAt > now ? availableAt : now,
      expiresAt: addMonths(now, VALIDITY_MONTHS),
      note: `Cashback de ${CASHBACK_PCT}% — ${voucher.itemName ?? voucher.destName ?? "reserva"} (${voucher.code})`,
    })
    .onConflictDoNothing();
  await db
    .update(schema.vouchers)
    .set({ status: "confirmado" })
    .where(eq(schema.vouchers.id, voucher.id));
  return { creditCents, capped: creditCents < wanted };
}

