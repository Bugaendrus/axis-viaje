// Axis Viaje — retenção da caixa de entrada do WhatsApp.
//
// Decisão de Adelci (29/12/2026): mensagem com mais de 12 meses é apagada,
// EXCETO conversa de cliente cadastrado — o histórico de quem é cliente
// fica. A limpeza roda de forma oportunista (na chegada de webhook e na
// leitura da caixa na Área do Proprietário), no máximo uma vez por dia,
// com marcador na tabela settings — sem infraestrutura nova de cron.
// Só apaga linhas de whatsapp_inbox; nunca toca em cadastro, contato ou
// qualquer outra tabela. Falha aqui nunca quebra webhook nem leitura.

import { eq, inArray, isNotNull, lt } from "drizzle-orm";
import type { Db } from "./runtime";
import * as schema from "./schema";

const MARKER_KEY = "whatsapp_inbox_prune_last";
const DAY_MS = 24 * 60 * 60 * 1000;

/**
 * Chave canônica de telefone brasileiro para casar o número que a Meta
 * entrega (55 + DDD + 8 dígitos, sem o 9) com o número que o cliente
 * cadastrou (com ou sem 55, com ou sem o 9, com máscara).
 * Retorna DDD + 8 dígitos, ou null quando não dá para identificar com
 * segurança (sem DDD, tamanho estranho) — número não identificável nunca
 * casa com cadastro, então a mensagem dele segue a regra comum dos 12 meses.
 */
export function brPhoneKey(raw: string | null | undefined): string | null {
  if (!raw) return null;
  let digits = raw.replace(/\D/g, "");
  if ((digits.length === 12 || digits.length === 13) && digits.startsWith("55")) {
    digits = digits.slice(2);
  }
  if (digits.length === 11 && digits[2] === "9") {
    // Celular com o nono dígito: remove o 9 para igualar ao formato da Meta.
    digits = digits.slice(0, 2) + digits.slice(3);
  }
  if (digits.length !== 10) return null;
  return digits;
}

let running: Promise<void> | null = null;

/**
 * Apaga mensagens da caixa com mais de 12 meses, preservando as de
 * clientes cadastrados (clients.whatsapp e o WhatsApp de contatos feitos
 * já cadastrado, reservation_records.client_whats com client_id).
 * Throttle: no máximo uma execução por dia (marcador em settings).
 */
export function maybePruneWhatsappInbox(db: Db): Promise<void> {
  if (running) return running;
  running = (async () => {
    try {
      const marker = await db
        .select()
        .from(schema.settings)
        .where(eq(schema.settings.key, MARKER_KEY));
      const last = marker[0] ? Date.parse(marker[0].value) : NaN;
      if (Number.isFinite(last) && Date.now() - last < DAY_MS) return;

      const cutoff = new Date();
      cutoff.setFullYear(cutoff.getFullYear() - 1);

      const old = await db
        .select({ id: schema.whatsappInbox.id, fromNumber: schema.whatsappInbox.fromNumber })
        .from(schema.whatsappInbox)
        .where(lt(schema.whatsappInbox.createdAt, cutoff));
      if (old.length === 0) {
        await saveMarker(db);
        return;
      }

      const registered = new Set<string>();
      const clientRows = await db
        .select({ whatsapp: schema.clients.whatsapp })
        .from(schema.clients);
      for (const r of clientRows) {
        const key = brPhoneKey(r.whatsapp);
        if (key) registered.add(key);
      }
      const contactRows = await db
        .select({ clientWhats: schema.reservationRecords.clientWhats })
        .from(schema.reservationRecords)
        .where(isNotNull(schema.reservationRecords.clientId));
      for (const r of contactRows) {
        const key = brPhoneKey(r.clientWhats);
        if (key) registered.add(key);
      }

      const toDelete = old
        .filter((r) => {
          const key = brPhoneKey(r.fromNumber);
          return !key || !registered.has(key);
        })
        .map((r) => r.id);

      let deleted = 0;
      // Apaga em lotes para não montar uma query gigante se a caixa crescer.
      for (let i = 0; i < toDelete.length; i += 500) {
        const batch = toDelete.slice(i, i + 500);
        const res = await db
          .delete(schema.whatsappInbox)
          .where(inArray(schema.whatsappInbox.id, batch));
        deleted += (res as unknown as { count?: number }).count ?? batch.length;
      }
      await saveMarker(db);
      console.log(
        `Retenção WhatsApp: ${deleted} mensagem(ns) com mais de 12 meses apagada(s); ` +
          `${old.length - toDelete.length} preservada(s) por ser de cliente cadastrado.`,
      );
    } catch (err) {
      console.error("Retenção WhatsApp: falha na limpeza (nada apagado nesta rodada):", err);
    } finally {
      running = null;
    }
  })();
  return running;
}

async function saveMarker(db: Db): Promise<void> {
  await db
    .insert(schema.settings)
    .values({ key: MARKER_KEY, value: new Date().toISOString() })
    .onConflictDoUpdate({ target: schema.settings.key, set: { value: new Date().toISOString() } });
}
