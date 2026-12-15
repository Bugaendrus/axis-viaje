import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "./api";
import { GhostButton, GoldButton, SectionTitle, fmtDateTime, inputCls } from "./ui";

// Assistente Axis — PROTÓTIPO (decisão do proprietário, 15/12/2026).
//
// Rendered ONLY inside the Owner Area (route #/interno-axis): there is no
// public button, link or mention of this chat anywhere in the app while
// the owner tests and approves it. The chat talks to the deterministic
// server engine (assistantChat), which answers only with real catalog
// data — the same numbers as the search — and never reveals the model.
// Every exchange is logged server-side; the audit list below reads it
// back through ownerAssistantLog so the owner can review the answers.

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

export function AssistantSection({ token }: { token: string }) {
  const [sessionId] = useState(
    () => `proto-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`,
  );
  const [messages, setMessages] = useState<ChatMsg[]>([]);
  const [draft, setDraft] = useState("");
  const [remaining, setRemaining] = useState<number | null>(null);
  const [limitReached, setLimitReached] = useState(false);
  const queryClient = useQueryClient();

  const log = useQuery({
    queryKey: ["ownerAssistantLog", token],
    queryFn: () => api.ownerAssistantLog({ token }),
  });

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

  const sessions = log.data?.ok ? log.data.sessions : [];

  return (
    <div>
      <SectionTitle sub="Protótipo em teste pelo proprietário — sem nenhum link público. A assistente responde só com dados reais do catálogo (os mesmos números da pesquisa) e nunca revela o modelo: nada de equações, pesos, limiares ou score 0–1. Toda conversa fica registrada abaixo, para auditoria.">
        Assistente Axis (protótipo)
      </SectionTitle>

      <div className="overflow-hidden rounded-[10px] border border-[var(--accent)]">
        <div className="bg-[var(--surface-2)] px-4 py-3">
          <p className="font-display font-semibold text-[var(--text)]">
            Assistente Axis (protótipo) — respostas só com dados reais do catálogo
          </p>
          <p className="mt-0.5 text-xs text-[var(--dim)]">
            {remaining === null
              ? `Limite do protótipo: ${MESSAGE_LIMIT} mensagens por conversa.`
              : limitReached
                ? "Limite de mensagens desta conversa atingido."
                : `Restam ${remaining} ${remaining === 1 ? "mensagem" : "mensagens"} nesta conversa (limite de ${MESSAGE_LIMIT}).`}
          </p>
        </div>

        <div className="max-h-[420px] space-y-3 overflow-y-auto bg-[var(--surface)] px-4 py-4">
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
          {limitReached && (
            <p role="alert" className="mt-2 text-sm text-[var(--warn)]">
              Você atingiu o limite de {MESSAGE_LIMIT} mensagens desta conversa (proteção contra abuso do
              protótipo). Recarregue a página para começar uma conversa nova.
            </p>
          )}
        </div>
      </div>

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
