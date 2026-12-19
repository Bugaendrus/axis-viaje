import { useEffect, useRef, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "./api";
import { GhostButton, GoldButton, SectionTitle, fmtDateTime, inputCls } from "./ui";

// Assistente Axis — chat sobre o catálogo real (decisão do proprietário,
// 15/12/2026). Nasceu como protótipo dentro da Área do Proprietário e, na
// mesma data, o proprietário aprovou a entrada pública: um botão fixo
// dourado no canto inferior do app abre o MESMO chat (AssistantFab, abaixo).
//
// Os dois usos compartilham o componente AssistantChat e a mesma ação do
// servidor (assistantChat): respostas só com dados reais do catálogo — os
// mesmos números da pesquisa — e nunca o modelo (nada de equações, pesos,
// limiares ou score 0–1). O limite de mensagens por conversa é contado no
// servidor, e TODA conversa (pública ou do painel) cai no mesmo registro
// (assistant_messages), que a auditoria da Área do Proprietário lê de volta
// por ownerAssistantLog.

const EXAMPLES = [
  "Quanto custa São Paulo → Noronha?",
  "Por que a nota da viagem é menor que a do destino?",
  "Destino de praia bom para descansar?",
];

const MESSAGE_LIMIT = 20;

interface ChatMsg {
  role: "user" | "assistant";
  text: string;
}

function newSessionId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

// The chat itself, shared by the Owner Area prototype section and the
// public floating panel. `variant` only changes labels: the owner one says
// "protótipo" (it is the test bench next to the audit log); the public one
// is the traveler's. When `onClose` is given (public panel), the header
// gains the "Fechar ✕" button; closing only hides the panel — this
// component stays mounted, so the conversation of the session is kept.
export function AssistantChat({
  variant,
  onClose,
}: {
  variant: "owner" | "public";
  onClose?: () => void;
}) {
  const isOwner = variant === "owner";
  const [sessionId, setSessionId] = useState(() => newSessionId(isOwner ? "proto" : "pub"));
  const [messages, setMessages] = useState<ChatMsg[]>([]);
  const [draft, setDraft] = useState("");
  const [remaining, setRemaining] = useState<number | null>(null);
  const [limitReached, setLimitReached] = useState(false);
  const queryClient = useQueryClient();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages]);

  const send = useMutation({
    mutationFn: (text: string) => api.assistantChat({ sessionId, message: text }),
    onSuccess: (res) => {
      setMessages((m) => [...m, { role: "assistant", text: res.reply }]);
      setRemaining(res.remaining);
      if (res.limitReached) setLimitReached(true);
      queryClient.invalidateQueries({ queryKey: ["ownerAssistantLog"] });
    },
    onError: () => {
      setMessages((m) => [
        ...m,
        {
          role: "assistant",
          text: "Não consegui responder agora — foi um problema de conexão com o servidor. Tente de novo.",
        },
      ]);
    },
  });

  function submit(text: string) {
    const clean = text.trim();
    if (!clean || send.isPending || limitReached) return;
    setMessages((m) => [...m, { role: "user", text: clean }]);
    setDraft("");
    send.mutate(clean);
  }

  function restart() {
    setSessionId(newSessionId(isOwner ? "proto" : "pub"));
    setMessages([]);
    setDraft("");
    setRemaining(null);
    setLimitReached(false);
  }

  return (
    <div className="overflow-hidden rounded-[10px] border border-[var(--accent)]">
      <div className="bg-[var(--surface-2)] px-4 py-3">
        <div className="flex items-start justify-between gap-2">
          <p className="font-display font-semibold text-[var(--text)]">
            {isOwner
              ? "Assistente Axis (protótipo) — respostas só com dados reais do catálogo"
              : "Assistente Axis — respostas só com dados reais do catálogo"}
          </p>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="shrink-0 rounded-full border border-[var(--border)] px-3 py-1 text-xs font-medium text-[var(--text)]"
            >
              Fechar ✕
            </button>
          )}
        </div>
        <p className="mt-0.5 text-xs text-[var(--dim)]">
          {remaining === null
            ? isOwner
              ? `Limite do protótipo: ${MESSAGE_LIMIT} mensagens por conversa.`
              : `Limite: ${MESSAGE_LIMIT} mensagens por conversa.`
            : limitReached
              ? "Limite de mensagens desta conversa atingido."
              : `Restam ${remaining} ${remaining === 1 ? "mensagem" : "mensagens"} nesta conversa (limite de ${MESSAGE_LIMIT}).`}
        </p>
      </div>

      <div
        ref={scrollRef}
        className={`${
          isOwner ? "max-h-[420px]" : "max-h-[44vh]"
        } space-y-3 overflow-y-auto bg-[var(--surface)] px-4 py-4`}
      >
        {messages.length === 0 && (
          <p className="text-sm leading-relaxed text-[var(--dim)]">
            Nenhuma mensagem ainda. Toque num exemplo ou escreva a sua pergunta — por exemplo, um custo de
            viagem, o motivo de uma nota ou uma sugestão de destino.
          </p>
        )}
        {messages.map((m, i) => (
          <div key={i} className={m.role === "user" ? "flex justify-end" : "flex justify-start"}>
            <div
              className={
                m.role === "user"
                  ? "max-w-[85%] rounded-[10px] bg-[var(--accent)] px-3 py-2 text-sm leading-relaxed whitespace-pre-line text-[var(--on-accent)]"
                  : "max-w-[85%] rounded-[10px] border border-[var(--border)] bg-[var(--surface-2)] px-3 py-2 text-sm leading-relaxed whitespace-pre-line text-[var(--text)]"
              }
            >
              {m.text}
            </div>
          </div>
        ))}
        {send.isPending && <p className="text-sm text-[var(--dim)]">Consultando o catálogo…</p>}
      </div>

      <div className="border-t border-[var(--border)] bg-[var(--surface)] px-4 py-3">
        <div className="mb-3 flex flex-wrap gap-2">
          {EXAMPLES.map((ex) => (
            <button
              key={ex}
              type="button"
              disabled={send.isPending || limitReached}
              onClick={() => submit(ex)}
              className="rounded-full border border-[var(--border)] px-3 py-1.5 text-xs font-medium text-[var(--text)] transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
            >
              {ex}
            </button>
          ))}
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            submit(draft);
          }}
          className="flex gap-2"
        >
          <input
            className={inputCls}
            type="text"
            maxLength={600}
            placeholder={limitReached ? "Limite atingido nesta conversa" : "Pergunte sobre um destino, uma nota, um custo…"}
            value={draft}
            disabled={limitReached}
            onChange={(e) => setDraft(e.target.value)}
            aria-label="Mensagem para a assistente"
          />
          <GoldButton type="submit" disabled={send.isPending || limitReached || draft.trim().length === 0}>
            Enviar
          </GoldButton>
        </form>
        {limitReached &&
          (isOwner ? (
            <p role="alert" className="mt-2 text-sm text-[var(--warn)]">
              Você atingiu o limite de {MESSAGE_LIMIT} mensagens desta conversa (proteção contra abuso do
              protótipo). Recarregue a página para começar uma conversa nova.
            </p>
          ) : (
            <div className="mt-2">
              <p role="alert" className="text-sm text-[var(--warn)]">
                Você atingiu o limite de {MESSAGE_LIMIT} mensagens desta conversa (proteção contra abuso).
              </p>
              <div className="mt-2">
                <GhostButton onClick={restart}>Começar uma conversa nova</GhostButton>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}

// Public entry point (owner decision, 15/12/2026): a fixed gold button in
// the bottom corner of the whole public app. It is BORN CLOSED; tapping
// opens the chat panel above it (bounded area, its own scroll, "Fechar ✕"
// in the header). The panel is only hidden on close — never unmounted — so
// closing and reopening keeps the session's conversation.
// Comportamento ao rolar (auditoria de UX, 18/12/2026 — rodada 2): a
// rodada 1 só encolheu o pill e deu respiro inferior às telas, mas a
// verificação ao vivo reprovou: NO MEIO da rolagem o pill ainda cobria o
// fim de títulos (na home, sobre "Crie o seu cadastro" aparecia "Crie o
// seu cadast…"). Padding só protege o fim da página, não o meio da
// rolagem. Agora o botão muda de forma com o scroll: no topo da página é
// o pill completo com rótulo; rolou (~80px), ele se compacta num círculo
// de 48px só com o ícone, no mesmo canto — pequeno demais para cobrir o
// fim dos títulos das seções — e volta a expandir ao retornar ao topo.
// Transição suave nos dois sentidos.
export function AssistantFab() {
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <>
      <div
        className={`fixed inset-x-4 bottom-20 z-40 shadow-lg sm:left-auto sm:w-[400px] ${
          open ? "" : "hidden"
        }`}
      >
        <AssistantChat variant="public" onClose={() => setOpen(false)} />
      </div>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={open ? "Fechar a Assistente Axis" : "Abrir a Assistente Axis"}
        className={`fixed right-4 bottom-4 z-40 flex items-center justify-center rounded-full bg-[var(--accent)] font-semibold text-[var(--on-accent)] shadow-lg transition-all duration-300 ${
          compact ? "h-12 w-12" : "gap-1.5 px-3 py-2.5 text-sm"
        }`}
      >
        <svg
          width={compact ? 20 : 18}
          height={compact ? 20 : 18}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="shrink-0"
        >
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
        <span
          className={`overflow-hidden whitespace-nowrap transition-all duration-300 ${
            compact ? "max-w-0 opacity-0" : "max-w-[140px] opacity-100"
          }`}
        >
          Assistente Axis
        </span>
      </button>
    </>
  );
}

export function AssistantSection({ token }: { token: string }) {
  const log = useQuery({
    queryKey: ["ownerAssistantLog", token],
    queryFn: () => api.ownerAssistantLog({ token }),
  });

  const sessions = log.data?.ok ? log.data.sessions : [];

  return (
    <div>
      <SectionTitle sub="Bancada de teste do proprietário — a mesma assistente do botão público no app. Ela responde só com dados reais do catálogo (os mesmos números da pesquisa) e nunca revela o modelo: nada de equações, pesos, limiares ou score 0–1. Toda conversa — deste painel e do botão público — fica registrada abaixo, para auditoria.">
        Assistente Axis (protótipo)
      </SectionTitle>

      <AssistantChat variant="owner" />

      <div className="mt-8">
        <div className="mb-3 flex items-center justify-between gap-2">
          <h4 className="font-display text-lg font-semibold">Conversas registradas (auditoria)</h4>
          <GhostButton onClick={() => log.refetch()} disabled={log.isFetching}>
            {log.isFetching ? "Atualizando…" : "Atualizar"}
          </GhostButton>
        </div>
        <p className="mb-3 text-sm text-[var(--dim)]">
          Perguntas e respostas da assistente, da conversa mais recente para a mais antiga — para conferir se
          ela respondeu só com dados reais e sem revelar o modelo.
        </p>
        {log.isLoading && <p className="text-sm text-[var(--dim)]">Carregando as conversas…</p>}
        {log.data && !log.data.ok && (
          <p role="alert" className="text-sm text-[var(--bad)]">
            {log.data.error ?? "Não foi possível carregar as conversas."}
          </p>
        )}
        {log.data?.ok && sessions.length === 0 && (
          <p className="text-sm text-[var(--dim)]">Nenhuma conversa registrada ainda.</p>
        )}
        <div className="space-y-4">
          {sessions.map((s) => (
            <div key={s.sessionId} className="rounded-[10px] border border-[var(--border)] bg-[var(--surface-2)] p-4">
              <p className="mb-2 text-xs text-[var(--dim)]">
                Conversa de {fmtDateTime(s.startedAt)} · sessão {s.sessionId.slice(0, 18)}…
              </p>
              <div className="space-y-2">
                {s.messages.map((m, i) => (
                  <p key={i} className="text-sm leading-relaxed whitespace-pre-line">
                    <strong className={m.role === "user" ? "text-[var(--accent-2)]" : "text-[var(--text)]"}>
                      {m.role === "user" ? "Visitante" : "Assistente"}
                      {m.role === "user" && m.kind ? ` (${m.kind})` : ""}:
                    </strong>{" "}
                    <span className="text-[var(--text)]">{m.text}</span>
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
