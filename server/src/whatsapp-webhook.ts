// Axis Viaje — receptor do webhook da API oficial do WhatsApp (Cloud API).
//
// Número institucional (84) 99483-3737, registrado na API oficial da Meta
// (decisão de Adelci, 24/12/2026: ligar a recepção). Este módulo é só a
// caixa de correio: recebe, confere a assinatura da Meta e registra cada
// mensagem/status na tabela whatsapp_inbox para leitura na Área do
// Proprietário (ação ownerWhatsappInbox). NÃO responde automaticamente —
// o ack opcional nasce desligado (WHATSAPP_ACK_ENABLED) e mesmo ligado só
// registra a intenção; o envio de verdade é etapa posterior, com texto
// aprovado por Adelci.
//
// Segredos (nunca em arquivo/chat — variáveis do serviço no Railway,
// preenchidas pelo fluxo seguro):
//   WHATSAPP_VERIFY_TOKEN  senha que nós inventamos; a mesma vai no painel
//                          da Meta (WhatsApp → Configuration → Webhook).
//   WHATSAPP_APP_SECRET    chave secreta do app (App settings → Basic),
//                          usada para conferir X-Hub-Signature-256.
// Sem WHATSAPP_APP_SECRET o POST é recusado (503): mensagem sem assinatura
// conferida não entra. Sem WHATSAPP_VERIFY_TOKEN o GET de verificação
// também é recusado — a Meta só confirma o webhook depois dos dois.

import { createHmac, timingSafeEqual } from "node:crypto";
import type { Db } from "./db";
import * as schema from "./schema";
import { maybePruneWhatsappInbox } from "./whatsapp-retention";

export const WHATSAPP_WEBHOOK_PATH = "/webhooks/whatsapp";

function text(body: string, status = 200): Response {
  return new Response(body, { status, headers: { "content-type": "text/plain; charset=utf-8" } });
}

function safeEqual(a: string, b: string): boolean {
  const ba = Buffer.from(a);
  const bb = Buffer.from(b);
  return ba.length === bb.length && timingSafeEqual(ba, bb);
}

/** GET de verificação da Meta: devolve hub.challenge se o token confere. */
export function handleWhatsappVerify(url: URL): Response {
  const expected = process.env.WHATSAPP_VERIFY_TOKEN;
  if (!expected) return text("webhook não configurado", 503);
  const mode = url.searchParams.get("hub.mode");
  const token = url.searchParams.get("hub.verify_token");
  const challenge = url.searchParams.get("hub.challenge");
  if (mode === "subscribe" && token && challenge && safeEqual(token, expected)) {
    return text(challenge);
  }
  return text("verificação recusada", 403);
}

function signatureOk(rawBody: string, header: string | null, secret: string): boolean {
  if (!header || !header.startsWith("sha256=")) return false;
  const expected = createHmac("sha256", secret).update(rawBody, "utf8").digest("hex");
  return safeEqual(header.slice("sha256=".length), expected);
}

type Json = Record<string, unknown>;

function asObj(v: unknown): Json | null {
  return typeof v === "object" && v !== null ? (v as Json) : null;
}
function asArr(v: unknown): unknown[] {
  return Array.isArray(v) ? v : [];
}
function asStr(v: unknown): string | null {
  return typeof v === "string" && v.length > 0 ? v : null;
}

/** Texto legível da mensagem, quando houver; mídia/botão viram rótulo. */
function messageText(msg: Json): string | null {
  const type = asStr(msg.type);
  if (type === "text") return asStr(asObj(msg.text)?.body);
  if (type === "button") return asStr(asObj(msg.button)?.text);
  if (type === "interactive") {
    const inter = asObj(msg.interactive);
    const reply = asObj(inter?.button_reply) ?? asObj(inter?.list_reply);
    return asStr(reply?.title) ?? asStr(reply?.id);
  }
  if (type && ["image", "audio", "video", "document", "sticker", "location", "contacts"].includes(type)) {
    const caption = asStr(asObj(msg[type])?.caption);
    return caption ? `[${type}] ${caption}` : `[${type}]`;
  }
  return type ? `[${type}]` : null;
}

interface InboxRow {
  wamid: string;
  kind: string;
  fromNumber: string | null;
  contactName: string | null;
  messageType: string | null;
  body: string | null;
  status: string | null;
  rawJson: string;
}

/** Extrai mensagens recebidas e status de entrega do payload da Meta. */
function extractRows(payload: Json): InboxRow[] {
  const rows: InboxRow[] = [];
  for (const entry of asArr(payload.entry)) {
    for (const change of asArr(asObj(entry)?.changes)) {
      const value = asObj(asObj(change)?.value);
      if (!value) continue;
      const names = new Map<string, string>();
      for (const c of asArr(value.contacts)) {
        const contact = asObj(c);
        const waId = asStr(contact?.wa_id);
        const name = asStr(asObj(contact?.profile)?.name);
        if (waId && name) names.set(waId, name);
      }
      for (const m of asArr(value.messages)) {
        const msg = asObj(m);
        const wamid = asStr(msg?.id);
        if (!msg || !wamid) continue;
        const from = asStr(msg.from);
        rows.push({
          wamid,
          kind: "message",
          fromNumber: from,
          contactName: from ? (names.get(from) ?? null) : null,
          messageType: asStr(msg.type),
          body: messageText(msg),
          status: null,
          rawJson: JSON.stringify(msg),
        });
      }
      for (const s of asArr(value.statuses)) {
        const st = asObj(s);
        const wamid = asStr(st?.id);
        const status = asStr(st?.status);
        if (!st || !wamid || !status) continue;
        rows.push({
          // Status repete o wamid da mensagem enviada; a chave composta
          // guarda cada transição (sent/delivered/read/failed) uma vez.
          wamid: `${wamid}:${status}`,
          kind: "status",
          fromNumber: asStr(st.recipient_id),
          contactName: null,
          messageType: null,
          body: null,
          status,
          rawJson: JSON.stringify(st),
        });
      }
    }
  }
  return rows;
}

/**
 * POST da Meta: confere a assinatura sobre o corpo cru, registra e
 * responde 200. Reentrega da Meta não duplica (wamid único, ON CONFLICT
 * DO NOTHING). Erro de registro devolve 500 para a Meta tentar de novo.
 */
export async function handleWhatsappWebhook(db: Db, req: Request): Promise<Response> {
  const secret = process.env.WHATSAPP_APP_SECRET;
  if (!secret) return text("webhook não configurado", 503);
  const raw = await req.text();
  if (!signatureOk(raw, req.headers.get("x-hub-signature-256"), secret)) {
    return text("assinatura inválida", 401);
  }
  let payload: Json | null = null;
  try {
    payload = asObj(JSON.parse(raw));
  } catch {
    return text("JSON inválido", 400);
  }
  if (!payload) return text("JSON inválido", 400);

  const rows = extractRows(payload);
  try {
    for (const row of rows) {
      await db
        .insert(schema.whatsappInbox)
        .values(row)
        .onConflictDoNothing({ target: schema.whatsappInbox.wamid });
    }
  } catch (err) {
    console.error("Falha ao registrar webhook do WhatsApp:", err);
    return text("erro ao registrar", 500);
  }

  // Retenção (decisão de Adelci, 29/12/2026): apaga caixa com mais de
  // 12 meses, exceto cliente cadastrado. Throttle diário interno; falha
  // aqui nunca muda a resposta para a Meta.
  await maybePruneWhatsappInbox(db);

  const messages = rows.filter((r) => r.kind === "message").length;
  if (messages > 0) {
    console.log(`Webhook WhatsApp: ${messages} mensagem(ns) registrada(s), sem resposta automática.`);
    if (process.env.WHATSAPP_ACK_ENABLED === "true") {
      // Ack opcional: por enquanto só registra a intenção no log. O envio
      // real entra depois, com texto aprovado e janela de 24h conferida.
      console.log("Webhook WhatsApp: ack ligado, mas envio ainda não implementado — nada enviado.");
    }
  }
  return text("ok");
}
