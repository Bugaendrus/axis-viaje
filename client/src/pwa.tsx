// PWA: install prompt + "Instalar o aplicativo" section.
//
// On the public site (axis-viaje.com.br) the manifest + service worker make
// the app installable on the phone's home screen — golden compass icon, full
// screen, no app store. Android/Chrome fires `beforeinstallprompt`, which we
// capture and replay from the button; iPhone/Safari has no such prompt, so
// the button opens simple step-by-step instructions instead.

import { useEffect, useState } from "react";
import { GhostButton, GoldButton, LOGO_SYMBOL } from "./ui";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

let deferredPrompt: BeforeInstallPromptEvent | null = null;

if (typeof window !== "undefined") {
  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredPrompt = event as BeforeInstallPromptEvent;
    window.dispatchEvent(new Event("axis-install-available"));
  });
  window.addEventListener("appinstalled", () => {
    deferredPrompt = null;
    window.dispatchEvent(new Event("axis-install-done"));
  });
}

/**
 * Point the page at the PWA manifest and register the service worker
 * (installability + offline shell). The manifest link is injected at runtime
 * because the HTML bundler would try to resolve it as a bundled asset; the
 * files themselves (manifest.webmanifest, sw.js, icons/) are served from the
 * site root. Silent no-op where unsupported.
 */
export function registerServiceWorker() {
  if (!document.querySelector('link[rel="manifest"]')) {
    const link = document.createElement("link");
    link.rel = "manifest";
    link.href = "./manifest.webmanifest";
    document.head.appendChild(link);
  }
  if (!("serviceWorker" in navigator)) return;
  if (window.location.protocol !== "https:" && window.location.hostname !== "localhost") return;
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {
      /* sem service worker o site continua funcionando normalmente */
    });
  });
}

function isStandalone(): boolean {
  if (typeof window === "undefined") return false;
  const nav = window.navigator as Navigator & { standalone?: boolean };
  return window.matchMedia("(display-mode: standalone)").matches || nav.standalone === true;
}

function platform(): "iphone" | "android" | "outro" {
  const ua = window.navigator.userAgent;
  if (/iphone|ipad|ipod/i.test(ua)) return "iphone";
  if (/android/i.test(ua)) return "android";
  return "outro";
}

export function InstallAppSection() {
  const [canPrompt, setCanPrompt] = useState<boolean>(() => deferredPrompt !== null);
  const [installed, setInstalled] = useState<boolean>(() => isStandalone());
  const [showSteps, setShowSteps] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const device = typeof window !== "undefined" ? platform() : "outro";

  useEffect(() => {
    const onAvailable = () => setCanPrompt(true);
    const onDone = () => {
      setInstalled(true);
      setCanPrompt(false);
      setMessage("Aplicativo instalado. Procure o ícone da bússola dourada na tela inicial do seu celular.");
    };
    window.addEventListener("axis-install-available", onAvailable);
    window.addEventListener("axis-install-done", onDone);
    return () => {
      window.removeEventListener("axis-install-available", onAvailable);
      window.removeEventListener("axis-install-done", onDone);
    };
  }, []);

  const install = async () => {
    if (deferredPrompt) {
      const promptEvent = deferredPrompt;
      deferredPrompt = null;
      setCanPrompt(false);
      await promptEvent.prompt();
      const choice = await promptEvent.userChoice;
      if (choice.outcome === "accepted") {
        setInstalled(true);
        setMessage("Aplicativo instalado. Procure o ícone da bússola dourada na tela inicial do seu celular.");
      } else {
        setMessage("Instalação adiada. Quando quiser, toque no botão de novo ou siga os passos abaixo.");
        setShowSteps(true);
      }
      return;
    }
    setShowSteps((open) => !open);
  };

  return (
    <section className="mb-10 rounded-[var(--radius)] border border-[var(--accent)] bg-[var(--surface)] p-5">
      <div className="flex items-start gap-4">
        <img
          src={LOGO_SYMBOL}
          alt=""
          className="h-14 w-14 shrink-0 rounded-xl"
          style={{ border: "1px solid rgba(201,162,39,0.45)" }}
        />
        <div className="min-w-0">
          <h2 className="font-display text-2xl font-semibold">Axis Viaje no seu celular</h2>
          <p className="mt-1 text-sm text-[var(--dim)]">
            Instale o aplicativo na tela inicial: ícone da bússola dourada, abertura em tela cheia e acesso com um
            toque — sem loja de aplicativos e sem ocupar espaço como um app comum. É o mesmo cadastro, as mesmas
            pesquisas e reservas.
          </p>
        </div>
      </div>

      {installed ? (
        <p role="status" className="mt-4 rounded-[10px] border border-[var(--ok)] px-3 py-2 text-sm text-[var(--ok)]">
          Você já está usando o aplicativo instalado. Bom descanso!
        </p>
      ) : (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <GoldButton onClick={install}>Instalar o aplicativo</GoldButton>
          {!canPrompt && (
            <GhostButton onClick={() => setShowSteps((open) => !open)}>
              {showSteps ? "Esconder os passos" : "Ver como instalar"}
            </GhostButton>
          )}
        </div>
      )}
      {message && (
        <p role="status" className="mt-3 text-sm text-[var(--dim)]">
          {message}
        </p>
      )}

      {showSteps && !installed && (
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div
            className={`rounded-[10px] border p-4 ${device === "android" ? "border-[var(--accent)]" : "border-[var(--border)]"}`}
          >
            <h3 className="font-semibold">No Android (Chrome)</h3>
            <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-sm text-[var(--dim)]">
              <li>Abra <strong className="text-[var(--text)]">axis-viaje.com.br</strong> no Chrome do celular.</li>
              <li>Toque nos <strong className="text-[var(--text)]">três pontinhos (⋮)</strong> no canto superior direito.</li>
              <li>Toque em <strong className="text-[var(--text)]">“Instalar aplicativo”</strong> (ou “Adicionar à tela inicial”).</li>
              <li>Confirme em <strong className="text-[var(--text)]">“Instalar”</strong>. O ícone da bússola aparece na tela inicial.</li>
            </ol>
          </div>
          <div
            className={`rounded-[10px] border p-4 ${device === "iphone" ? "border-[var(--accent)]" : "border-[var(--border)]"}`}
          >
            <h3 className="font-semibold">No iPhone (Safari)</h3>
            <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-sm text-[var(--dim)]">
              <li>Abra <strong className="text-[var(--text)]">axis-viaje.com.br</strong> no Safari.</li>
              <li>Toque no botão <strong className="text-[var(--text)]">Compartilhar</strong> (o quadrado com a seta para cima).</li>
              <li>Deslize e toque em <strong className="text-[var(--text)]">“Adicionar à Tela de Início”</strong>.</li>
              <li>Toque em <strong className="text-[var(--text)]">“Adicionar”</strong>. O ícone da bússola aparece na tela inicial.</li>
            </ol>
          </div>
          <p className="text-xs text-[var(--dim)] sm:col-span-2">
            Depois de instalar, abra sempre pelo ícone: o aplicativo abre em tela cheia, já com o seu cadastro. Se o
            botão “Instalar o aplicativo” abrir a janela de instalação direto, é só confirmar — os passos acima são o
            caminho manual.
          </p>
        </div>
      )}
    </section>
  );
}
