// Meta Pixel ("teste mkt", conta CA - Pousada Bugaendrus) — instalado
// na Axis Viaje em 29/12/2026 por decisão de Adelci, para a Meta formar
// os grupos de remarketing (quem entrou, pesquisou, cadastrou, contatou).
// Sem dado pessoal: nenhum nome, e-mail ou WhatsApp vai nos eventos;
// autoConfig desligado para a Meta não raspar botões/formulários.
const PIXEL_ID = "1384485079728020";

type Fbq = ((...args: unknown[]) => void) & { queue?: unknown[]; loaded?: boolean; version?: string };
declare global {
  interface Window { fbq?: Fbq; _fbq?: Fbq }
}

let started = false;

export function initPixel(): void {
  if (started || typeof window === "undefined") return;
  started = true;
  const fbq: Fbq = function (...args: unknown[]) {
    (fbq.queue ??= []).push(args);
  };
  fbq.loaded = true;
  fbq.version = "2.0";
  window.fbq = fbq;
  window._fbq = fbq;
  const script = document.createElement("script");
  script.async = true;
  script.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(script);
  fbq("set", "autoConfig", false, PIXEL_ID);
  fbq("init", PIXEL_ID);
  fbq("track", "PageView");
}

export function pixelEvent(
  name: "Search" | "CompleteRegistration" | "Contact" | "Lead",
  params?: Record<string, string | number>,
): void {
  try {
    window.fbq?.("track", name, params ?? {});
  } catch {
    // Medição nunca quebra a experiência.
  }
}
