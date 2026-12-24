// Axis Viaje — standalone HTTP server (Bun).
//
// One process serves everything the published app needs:
//   POST /actions   JSON action dispatch: { action, args } -> the action's
//                   zod-validated response, or { error } with a 4xx/5xx.
//   GET  /healthz   plain "ok" for the Railway healthcheck.
//   GET  /*         the built client (client/dist) with SPA fallback.
//
// The catalog is seeded from seed.ts on first boot when the destinations
// table is empty; when the owner imports axis-railway-import.sql first,
// the seed step sees the rows and changes nothing.

import { existsSync } from "node:fs";
import { join } from "node:path";
import { ZodError } from "zod";
import { Actions } from "./actions";
import { db, ensureTables } from "./db";
import { makeCtx } from "./runtime";
import { WHATSAPP_WEBHOOK_PATH, handleWhatsappVerify, handleWhatsappWebhook } from "./whatsapp-webhook";

const PORT = Number(process.env.PORT ?? 8080);
const CLIENT_DIST = join(import.meta.dir, "..", "..", "client", "dist");

const ctx = makeCtx(db);

await ensureTables();
try {
  const seeded = await Actions.seedCatalog.handler(ctx, {});
  console.log(
    seeded.seeded
      ? `Catálogo AXIS semeado: ${seeded.destinations} destinos, ${seeded.hotels} hospedagens, ${seeded.establishments} estabelecimentos, ${seeded.tours} passeios, ${seeded.menuItems} pratos de cardápio.`
      : `Catálogo AXIS já presente: ${seeded.destinations} destinos, ${seeded.hotels} hospedagens, ${seeded.establishments} estabelecimentos, ${seeded.tours} passeios, ${seeded.menuItems} pratos de cardápio.`,
  );
} catch (err) {
  console.error("Falha ao verificar o catálogo inicial:", err);
}

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8" },
  });
}

function zodMessage(err: ZodError): string {
  const issue = err.issues[0];
  if (!issue) return "Dados inválidos. Confira os campos e tente de novo.";
  const path = issue.path.join(".");
  return path ? `${path}: ${issue.message}` : issue.message;
}

async function dispatch(body: unknown): Promise<Response> {
  if (typeof body !== "object" || body === null) {
    return json({ error: "Corpo da requisição inválido." }, 400);
  }
  const { action, args } = body as { action?: unknown; args?: unknown };
  if (typeof action !== "string" || !(action in Actions)) {
    return json({ error: "Ação desconhecida." }, 404);
  }
  const def = Actions[action as keyof typeof Actions];
  let parsed: unknown;
  try {
    parsed = def.request.parse(args ?? {});
  } catch (err) {
    if (err instanceof ZodError) return json({ error: zodMessage(err) }, 400);
    throw err;
  }
  try {
    const result = await (def.handler as (c: typeof ctx, a: unknown) => Promise<unknown>)(ctx, parsed);
    return json(def.response.parse(result));
  } catch (err) {
    if (err instanceof ZodError) {
      console.error(`Resposta inválida da ação ${action}:`, err.issues);
      return json({ error: "O servidor retornou dados inválidos. Tente de novo." }, 500);
    }
    console.error(`Erro na ação ${action}:`, err);
    return json({ error: err instanceof Error ? err.message : "Erro inesperado no servidor." }, 500);
  }
}

const server = Bun.serve({
  port: PORT,
  async fetch(req) {
    const url = new URL(req.url);
    if (url.pathname === "/healthz") {
      return new Response("ok", { headers: { "content-type": "text/plain" } });
    }
    // Recepção da API oficial do WhatsApp (24/12/2026): GET é a
    // verificação da Meta, POST são mensagens/status assinados. Sem os
    // segredos nas variáveis do serviço, o módulo recusa (503).
    if (url.pathname === WHATSAPP_WEBHOOK_PATH) {
      if (req.method === "GET") return handleWhatsappVerify(url);
      if (req.method === "POST") return handleWhatsappWebhook(db, req);
      return new Response("Method not allowed", { status: 405 });
    }
    if (url.pathname === "/actions") {
      if (req.method !== "POST") return json({ error: "Método não permitido." }, 405);
      let body: unknown;
      try {
        body = await req.json();
      } catch {
        return json({ error: "JSON inválido." }, 400);
      }
      return dispatch(body);
    }
    if (req.method !== "GET" && req.method !== "HEAD") {
      return new Response("Not found", { status: 404 });
    }
    const rel = url.pathname === "/" ? "index.html" : url.pathname.slice(1);
    const filePath = join(CLIENT_DIST, rel);
    if (existsSync(filePath)) {
      // PWA: manifest needs its JSON type; the service worker must never be
      // served from a stale HTTP cache or updates stop arriving.
      if (rel === "manifest.webmanifest") {
        return new Response(Bun.file(filePath), {
          headers: { "content-type": "application/manifest+json", "cache-control": "no-cache" },
        });
      }
      if (rel === "sw.js") {
        return new Response(Bun.file(filePath), {
          headers: { "content-type": "text/javascript", "cache-control": "no-cache" },
        });
      }
      return new Response(Bun.file(filePath));
    }
    // SPA fallback: unknown paths without a file extension get the app.
    if (!rel.includes(".")) {
      const index = join(CLIENT_DIST, "index.html");
      if (existsSync(index)) return new Response(Bun.file(index));
    }
    return new Response("Not found", { status: 404 });
  },
});

console.log(`Axis Viaje no ar na porta ${server.port} (ações em POST /actions).`);
