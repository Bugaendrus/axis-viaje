import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { RefreshStatusLine } from "./compat";
import { FIELDS } from "./fields";
import { api } from "./api";
import {
Field,
GhostButton,
GoldButton,
PROFILES,
SectionTitle,
fmtBRL,
fmtDate,
fmtCents,
fmtDateTime,
clearOwnerDevice,
getOwnerToken,
inputCls,
isOwnerDevice,
setOwnerToken,
type OwnerData,
} from "./ui";
import { OwnerCatalog } from "./OwnerCatalog";
import { AssistantSection } from "./Assistant";


const REFRESH_TEXT = {
  refreshing: "Atualizando os preços…",
  updated: "Preços atualizados em {time}",
  lastUpdated: "Última atualização em {time}",
  failed: "A atualização de preços falhou — os valores guardados continuam valendo.",
  slow: "A atualização está demorando mais que o normal.",
};

// Rendered ONLY through the discreet route (#/interno-axis) — there is no
// public button, link or mention of this area anywhere in the app (owner
// decision, 12/12/2026). The section mounts already open on the password
// screen; the password and every server-side protection are unchanged.
export function OwnerSection({
  ownerConfigured,
  ownerStatusError = false,
  onRetryOwnerStatus,
  onClose,
}: {
  // null = o servidor ainda não respondeu se a senha existe. Nunca tratar
  // "não sei ainda" como "não existe": isso mostrava a tela de criar senha
  // (primeiro acesso) enquanto o catálogo carregava ou se ele falhasse,
  // mesmo com a senha já criada (defeito visto em 29/12/2026).
  ownerConfigured: boolean | null;
  ownerStatusError?: boolean;
  onRetryOwnerStatus?: () => void;
  onClose?: () => void;
}) {
  const [open, setOpen] = useState(true);
  const [token, setToken] = useState<string | null>(() => getOwnerToken());
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [ownerDevice, setOwnerDevice] = useState<boolean>(() => isOwnerDevice());
  const queryClient = useQueryClient();

  const data = useQuery({
    queryKey: ["ownerData", token],
    queryFn: () => api.ownerData({ token: token ?? "" }),
    enabled: open && token !== null,
  });
  const loggedIn = token !== null && data.data?.ok === true;

  const setup = useMutation({
    mutationFn: () => api.ownerSetup({ password }),
    onSuccess: (res) => finishAuth(res),
    onError: () => setError("Não foi possível criar a senha agora. Tente de novo."),
  });
  const login = useMutation({
    mutationFn: () => api.ownerLogin({ password }),
    onSuccess: (res) => finishAuth(res),
    onError: () => setError("Não foi possível entrar agora. Tente de novo."),
  });

  function finishAuth(res: { ok: boolean; error: string | null; token: string | null }) {
    if (!res.ok || !res.token) {
      setError(res.error ?? "Senha não confere.");
      return;
    }
    setError(null);
    setPassword("");
    setOwnerToken(res.token);
    setOwnerDevice(true);
    setToken(res.token);
  }

  if (!open) return null;

  return (
    <section className="rounded-[var(--radius)] border border-[var(--accent)] bg-[var(--surface)] p-5">
      <SectionTitle sub="Acesso restrito ao proprietário, com senha verificada no servidor. Nada desta área é exibido para clientes.">
        Área do Proprietário
      </SectionTitle>

      {!loggedIn && ownerConfigured === null ? (
        <div className="max-w-sm">
          <p className="text-sm text-[var(--dim)]">
            {ownerStatusError
              ? "Não foi possível confirmar o acesso do proprietário agora. A senha existente não foi alterada — tente de novo."
              : "Confirmando o acesso do proprietário…"}
          </p>
          <div className="mt-4 flex gap-2">
            {ownerStatusError && onRetryOwnerStatus && (
              <GoldButton onClick={onRetryOwnerStatus}>Tentar de novo</GoldButton>
            )}
            <GhostButton
              onClick={() => {
                setOpen(false);
                onClose?.();
              }}
            >
              Fechar
            </GhostButton>
          </div>
        </div>
      ) : !loggedIn ? (
        <form
          className="max-w-sm"
          onSubmit={(e) => {
            e.preventDefault();
            if (ownerConfigured) login.mutate();
            else setup.mutate();
          }}
        >
          <Field
            label={ownerConfigured ? "Senha do proprietário" : "Crie a senha do proprietário"}
            hint={ownerConfigured ? undefined : "Primeiro acesso: defina a senha que protege cadastros, registros, o cálculo das notas e a avaliação do negócio. Mínimo de 8 caracteres."}
          >
            {ownerConfigured ? (
              <input
                {...FIELDS.ownerLogin.password}
                className={inputCls}
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            ) : (
              <input
                {...FIELDS.ownerSetup.password}
                className={inputCls}
                type="password"
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            )}
          </Field>
          <div className="mt-4 flex gap-2">
            <GoldButton type="submit" disabled={setup.isPending || login.isPending || password.length < (ownerConfigured ? 1 : 8)}>
              {ownerConfigured ? "Entrar" : "Criar senha e entrar"}
            </GoldButton>
            <GhostButton
              onClick={() => {
                setOpen(false);
                onClose?.();
              }}
            >
              Fechar
            </GhostButton>
          </div>
          {token !== null && data.data && !data.data.ok && (
            <p role="alert" className="mt-3 text-sm text-[var(--bad)]">A sessão do proprietário expirou. Entre de novo.</p>
          )}
          {token !== null && data.isError && (
            <p role="alert" className="mt-3 text-sm text-[var(--bad)]">
              Entramos, mas o painel não carregou — não é a sua senha: foi um problema ao montar os dados do painel.
              Avise o Bugo para ele corrigir e tente entrar de novo mais tarde.
            </p>
          )}
          {token !== null && !data.isError && data.isLoading && (
            <p className="mt-3 text-sm text-[var(--dim)]">Carregando o painel…</p>
          )}
          {error && <p role="alert" className="mt-3 text-sm text-[var(--bad)]">{error}</p>}
          {ownerConfigured && (
            <p className="mt-3 text-xs leading-relaxed text-[var(--dim)]">
              Proteção ativa: esta área só abre com a senha do proprietário, verificada no servidor. A configuração
              inicial está bloqueada desde que a senha foi criada — ninguém redefine o proprietário por fora. Depois
              de 5 senhas erradas seguidas, novas tentativas ficam bloqueadas por 15 minutos.
            </p>
          )}
        </form>
      ) : (
        <div>
          <div className="mb-6 flex flex-wrap gap-2">
            <GhostButton
              onClick={() => {
                setOwnerToken(null);
                setToken(null);
                queryClient.removeQueries({ queryKey: ["ownerData"] });
              }}
            >
              Sair da área do proprietário
            </GhostButton>
            {ownerDevice && (
              <GhostButton
                onClick={() => {
                  clearOwnerDevice();
                  setOwnerDevice(false);
                }}
              >
                Não abrir direto neste aparelho
              </GhostButton>
            )}
          </div>
          {ownerDevice && (
            <p className="mb-6 text-xs leading-relaxed text-[var(--dim)]">
              Neste aparelho, o aplicativo abre direto nesta área. Para voltar a abrir na tela inicial, toque em
              “Não abrir direto neste aparelho”.
            </p>
          )}
          {data.data && <OwnerDashboard token={token} data={data.data} />}
        </div>
      )}
    </section>
  );
}

function OwnerDashboard({ token, data }: { token: string; data: OwnerData }) {
  const queryClient = useQueryClient();
  const invalidate = () => queryClient.invalidateQueries({ queryKey: ["ownerData"] });
  const [keys, setKeys] = useState({ mapbox: "", googlePlaces: "", duffel: "" });
  // Status shown beside each key field: starts from the server data and is
  // replaced by the save response the moment the owner saves, so the new
  // status is visible on the spot, without leaving the page.
  const [keysStatus, setKeysStatus] = useState<{ mapbox: boolean; googlePlaces: boolean; duffel: boolean } | null>(null);
  const [keysSaved, setKeysSaved] = useState(false);
  const [keysError, setKeysError] = useState<string | null>(null);
  const apiKeyStatus = keysStatus ?? data.apiKeys;

  const refresh = useMutation({
    mutationFn: () => api.refreshPrices({}),
    onError: () => {},
    onSettled: invalidate,
  });
  const [placesMsg, setPlacesMsg] = useState<string | null>(null);
  const recollectPlaces = useMutation({
    mutationFn: () => api.ownerRefreshPlacesRatings({ token, limit: 25, force: false, target: "estabelecimentos" }),
    onSuccess: (res) => {
      setPlacesMsg(
        res.ok
          ? res.cycleComplete
            ? `Recoleta: ciclo completo — todas as casas já foram tentadas neste ciclo (${res.updated} atualizada(s) neste lote; ${res.notFound} não encontrada(s), ${res.ambiguous} ambígua(s) e ${res.noRating} sem nota publicada viraram pendência). Toque de novo para começar um ciclo novo e tentar as pendências outra vez.`
            : `Recoleta: ${res.updated} casa(s) atualizada(s) com nota e avaliações do Google Places (${res.processed} processada(s) neste lote; ${res.notFound} não encontrada(s), ${res.ambiguous} ambígua(s) e ${res.noRating} sem nota publicada viraram pendência). Restam ${res.remaining} casa(s) ainda não tentadas neste ciclo — toque de novo para o próximo lote.`
          : (res.error ?? "A recoleta não rodou. Confira a chave do Google Places salva abaixo."),
      );
    },
    onError: () => setPlacesMsg("A recoleta não rodou agora. Confira a conexão e tente de novo."),
    onSettled: invalidate,
  });
  const [placesHotelsMsg, setPlacesHotelsMsg] = useState<string | null>(null);
  const recollectHotels = useMutation({
    mutationFn: () => api.ownerRefreshPlacesRatings({ token, limit: 25, force: false, target: "hospedagens" }),
    onSuccess: (res) => {
      setPlacesHotelsMsg(
        res.ok
          ? res.cycleComplete
            ? `Recoleta de hospedagens: ciclo completo — todas as hospedagens já foram tentadas neste ciclo (${res.updated} atualizada(s) neste lote; ${res.notFound} não encontrada(s), ${res.ambiguous} ambígua(s) e ${res.noRating} sem nota publicada viraram pendência). Toque de novo para começar um ciclo novo e tentar as pendências outra vez.`
            : `Recoleta de hospedagens: ${res.updated} casa(s) atualizada(s) com nota e avaliações do Google Places (${res.processed} processada(s) neste lote; ${res.notFound} não encontrada(s), ${res.ambiguous} ambígua(s) e ${res.noRating} sem nota publicada viraram pendência). Restam ${res.remaining} hospedagem(ns) ainda não tentadas neste ciclo — toque de novo para o próximo lote.`
          : (res.error ?? "A recoleta não rodou. Confira a chave do Google Places salva abaixo."),
      );
    },
    onError: () => setPlacesHotelsMsg("A recoleta não rodou agora. Confira a conexão e tente de novo."),
    onSettled: invalidate,
  });
  const setStatus = useMutation({
    mutationFn: (vars: { recordId: number; status: "indicado" | "confirmado" | "cancelado" }) =>
      api.ownerSetRecordStatus({ token, recordId: vars.recordId, status: vars.status }),
    onError: () => {},
    onSettled: invalidate,
  });
  const [revokeConfirmId, setRevokeConfirmId] = useState<number | null>(null);
  const [revokeMsg, setRevokeMsg] = useState<string | null>(null);
  const revokeSessions = useMutation({
    mutationFn: (clientId: number) => api.ownerRevokeClientSessions({ token, clientId }),
    onSuccess: (res) => {
      setRevokeMsg(res.ok ? `Sessões revogadas: ${res.revoked}. O cliente precisará entrar de novo com e-mail e senha em todos os aparelhos.` : res.error);
      setRevokeConfirmId(null);
    },
    onError: () => setRevokeMsg("Não foi possível revogar as sessões agora."),
    onSettled: invalidate,
  });
  const saveKeys = useMutation({
    mutationFn: async () => await api.ownerSaveApiKeys({ token, ...keys }),
    onSuccess: (res) => {
      if (!res.ok) {
        setKeysSaved(false);
        setKeysError(res.error ?? "Não foi possível salvar as chaves agora. Tente de novo.");
        return;
      }
      setKeysStatus(res.apiKeys);
      setKeysSaved(true);
      setKeysError(null);
      setKeys({ mapbox: "", googlePlaces: "", duffel: "" });
    },
    onError: () => {
      setKeysSaved(false);
      setKeysError("Não foi possível salvar as chaves agora. Confira a conexão e tente de novo.");
    },
    onSettled: invalidate,
  });

  const channelLabel: Record<string, string> = {
    whatsapp: "WhatsApp",
    reserva: "Reservar direto",
    site: "Site oficial",
    telefone: "Telefone",
    email: "E-mail",
  };

  return (
    <div className="space-y-10">
      {/* Security of the owner access — what protects this area */}
      <div className="rounded-[10px] border border-[var(--border)] bg-[var(--surface-2)] p-4 text-sm leading-relaxed text-[var(--dim)]">
        <strong className="text-[var(--text)]">Segurança do acesso do proprietário:</strong> esta área só abre com a
        sua senha, verificada no servidor a cada entrada. A configuração inicial está{" "}
        <strong className="text-[var(--text)]">bloqueada</strong> desde que a senha foi criada — ninguém redefine o
        proprietário por fora. Depois de <strong className="text-[var(--text)]">5 senhas erradas seguidas</strong>,
        novas tentativas de entrar ficam <strong className="text-[var(--text)]">bloqueadas por 15 minutos</strong>.
      </div>

      <WhatsappInboxSection token={token} />

      <VoucherCreditSection token={token} />

      <PartnersSection token={token} />

      {/* Acessos e conversão */}
      <div>
        <h3 className="font-display mb-3 text-xl font-semibold">Acessos e conversão</h3>
        <p className="mb-3 text-sm text-[var(--dim)]">
          Cada abertura do aplicativo/site conta um acesso (contador agregado, sem identificar visitante). A conversão mostra quantos acessos viraram cadastro — e o funil completo, de acessos a contatos registrados.
        </p>
        <div className="overflow-x-auto rounded-[10px] border border-[var(--border)]">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead>
              <tr className="bg-[var(--surface-2)] text-[var(--dim)]">
                <th className="px-3 py-2 font-medium">Período</th>
                <th className="px-3 py-2 font-medium">Acessos</th>
                <th className="px-3 py-2 font-medium">Cadastros novos</th>
                <th className="px-3 py-2 font-medium">Conversão acessos → cadastrados</th>
                <th className="px-3 py-2 font-medium">Pesquisas</th>
                <th className="px-3 py-2 font-medium">Contatos/reservas</th>
              </tr>
            </thead>
            <tbody>
              {data.funnel.periods.map((p) => (
                <tr key={p.label} className="border-t border-[var(--border)]">
                  <td className="px-3 py-2 font-medium">{p.label}</td>
                  <td className="px-3 py-2">{p.acessos}</td>
                  <td className="px-3 py-2">{p.cadastros}</td>
                  <td className="px-3 py-2 font-semibold text-[var(--accent-2)]">
                    {p.conversaoCadastro === null ? "—" : `${p.conversaoCadastro.toLocaleString("pt-BR")}%`}
                  </td>
                  <td className="px-3 py-2">{p.pesquisas}</td>
                  <td className="px-3 py-2">{p.contatos}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-[var(--dim)]">
          Funil desde o início: <strong className="text-[var(--text)]">{data.funnel.total.acessos} acessos</strong> →{" "}
          <strong className="text-[var(--text)]">{data.funnel.total.cadastrados} cadastrados</strong>
          {data.funnel.total.conversaoCadastro !== null && <> ({data.funnel.total.conversaoCadastro.toLocaleString("pt-BR")}%)</>} →{" "}
          <strong className="text-[var(--text)]">{data.funnel.total.pesquisas} pesquisas</strong>
          {data.funnel.total.conversaoPesquisa !== null && <> ({data.funnel.total.conversaoPesquisa.toLocaleString("pt-BR")}% dos cadastrados)</>} →{" "}
          <strong className="text-[var(--text)]">{data.funnel.total.contatos} contatos/reservas registradas</strong>
          {data.funnel.total.conversaoContato !== null && <> ({data.funnel.total.conversaoContato.toLocaleString("pt-BR")}% das pesquisas)</>}.
        </p>
      </div>

      {/* Totals */}
      <div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {[
            ["Clientes cadastrados", String(data.stats.clientCount)],
            ["Indicações registradas", String(data.stats.recordCount)],
            ["Pesquisas registradas", String(data.stats.searchCount)],
            ["Pedidos de mais opções", String(data.stats.optionRequestCount)],
            ["Passeios no catálogo", String(data.stats.tourCount)],
            ["Roteiros salvos", String(data.stats.itineraryCount)],
            ["Comissão indicada", fmtBRL(data.stats.commissionIndicated)],
            ["Comissão confirmada", fmtBRL(data.stats.commissionConfirmed)],
          ].map(([label, value]) => (
            <div key={label} className="rounded-[10px] bg-[var(--surface-2)] p-3">
              <p className="font-display text-2xl font-bold text-[var(--accent-2)]">{value}</p>
              <p className="text-xs text-[var(--dim)]">{label}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <GoldButton onClick={() => refresh.mutate()} disabled={refresh.isPending}>
            Atualizar preços agora
          </GoldButton>
          <RefreshStatusLine
            status={data.priceStatus}
            mutation={refresh}
            className="text-sm text-[var(--dim)]"
            text={REFRESH_TEXT}
            locale="pt-BR"
          />
        </div>
        <p className="mt-2 text-xs text-[var(--dim)]">
          A atualização semanal roda sozinha às segundas-feiras; este botão dispara a mesma pesquisa de preços de voos e diárias. Se uma fonte falhar, o valor guardado é mantido.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <GoldButton onClick={() => recollectPlaces.mutate()} disabled={recollectPlaces.isPending}>
            Recoletar notas de estabelecimentos (Google Places)
          </GoldButton>
          {placesMsg ? <p className="text-sm text-[var(--dim)]">{placesMsg}</p> : null}
        </div>
        <p className="mt-2 text-xs text-[var(--dim)]">
          A Nota AXIS dos estabelecimentos usa só o Google Places como fonte de reputação (nota, nº de avaliações e faixa de preço). Este botão recolhe 25 casas por vez, na ordem do cadastro; casas não encontradas ou ambíguas entram nas pendências, sem chute. Casas sem a fonte do Places ficam "em coleta" para o cliente até serem recolhidas.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <GoldButton onClick={() => recollectHotels.mutate()} disabled={recollectHotels.isPending}>
            Recoletar notas de hospedagens (Google Places)
          </GoldButton>
          {placesHotelsMsg ? <p className="text-sm text-[var(--dim)]">{placesHotelsMsg}</p> : null}
        </div>
        <p className="mt-2 text-xs text-[var(--dim)]">
          A Nota AXIS das hospedagens usa a mesma fonte única: este botão recolhe 25 hotéis/pousadas por vez e grava a nota do Google Places convertida para a escala 0–10 da ficha, junto do nº de avaliações — é o volume que faltava nas fichas antigas (nota sem nº de avaliações deixava a casa "em coleta"). Não encontradas ou ambíguas entram nas pendências, sem chute.
        </p>
      </div>

      {/* Reservation records */}
      <div>
        <h3 className="font-display mb-3 text-xl font-semibold">Relatório de indicações (registros de reserva)</h3>
        {data.records.length === 0 ? (
          <p className="text-sm text-[var(--dim)]">Nenhuma indicação registrada ainda. Cada contato direto de um cliente com uma casa gera um registro aqui, com o voucher da casa e a comissão estimada de 9%.</p>
        ) : (
          <ul className="space-y-3">
            {data.records.map((r) => (
              <li key={r.id} className="rounded-[10px] border border-[var(--border)] bg-[var(--surface-2)] p-3 text-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <strong>{r.code} · {r.hotelName}</strong>
                  <span className="text-[var(--dim)]">{fmtDateTime(r.createdAt)}</span>
                </div>
                <p className="mt-1 text-[var(--dim)]">
                  {r.kind === "passeio" ? "Passeio" : r.kind === "restaurante" ? "Reserva de mesa" : "Hospedagem"} · Cliente: {r.clientName ?? "visitante (sem identificação)"}{r.clientWhats ? ` · WhatsApp: ${r.clientWhats}` : ""} · Canal: {channelLabel[r.channel] ?? r.channel} · Voucher: {r.voucherCode ?? "—"}
                </p>
                <p className="text-[var(--dim)]">
                  {r.eventDate
                    ? `${fmtDate(r.eventDate)}${r.eventTime ? ` às ${r.eventTime}` : ""}${r.people ? ` · ${r.people} ${r.people === 1 ? "pessoa" : "pessoas"}` : ""}`
                    : r.checkin
                      ? `${fmtDate(r.checkin)} → ${fmtDate(r.checkout)}`
                      : "sem datas informadas"}
                  {r.nights ? ` · ${r.nights} diárias` : ""}
                  {r.total !== null ? ` · total estimado ${fmtBRL(r.total)}` : ""}
                  {r.commissionValue !== null ? ` · comissão estimada ${fmtBRL(r.commissionValue)}` : " · comissão a calcular com a diária confirmada"}
                </p>
                <label className="mt-2 flex items-center gap-2">
                  <span className="text-[var(--dim)]">Situação:</span>
                  <select
                    className="rounded-[8px] border border-[var(--border)] bg-[var(--surface)] px-2 py-1.5"
                    value={r.status}
                    aria-label={`Situação do registro ${r.code}`}
                    onChange={(e) => setStatus.mutate({ recordId: r.id, status: e.target.value as "indicado" | "confirmado" | "cancelado" })}
                  >
                    <option value="indicado">Indicado</option>
                    <option value="confirmado">Confirmado</option>
                    <option value="cancelado">Cancelado</option>
                  </select>
                </label>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* More-options requests */}
      <div>
        <h3 className="font-display mb-3 text-xl font-semibold">Pedidos de mais opções de hospedagem</h3>
        <p className="mb-3 text-sm text-[var(--dim)]">
          Cada pedido é um cliente dizendo que o leque daquele destino está curto. É a fila que manda a ordem de ampliação da base — e, com as APIs de hospedagem contratadas, é onde a alimentação automática rende primeiro.
        </p>
        {data.optionRequests.length === 0 ? (
          <p className="text-sm text-[var(--dim)]">Nenhum pedido registrado ainda. O botão “Pedir mais opções” fica no fim do leque de hospedagens de cada destino.</p>
        ) : (
          <ul className="space-y-2">
            {data.optionRequests.map((r) => (
              <li key={r.id} className="rounded-[10px] border border-[var(--border)] bg-[var(--surface-2)] p-3 text-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <strong>{r.code} · {r.destName}</strong>
                  <span className="text-[var(--dim)]">{fmtDateTime(r.createdAt)}</span>
                </div>
                <p className="mt-1 text-[var(--dim)]">
                  Cliente: {r.clientName ?? "visitante sem cadastro"} · Perfil da pesquisa: {PROFILES.find((p) => p.id === r.profile)?.label ?? r.profile}
                </p>
                {r.note && <p className="text-[var(--dim)]">O que procura: “{r.note}”</p>}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Catalog: tours, restaurants and menus (team-registered) */}
      <OwnerCatalog token={token} data={data} />

      {/* Saved itineraries */}
      <div>
        <h3 className="font-display mb-3 text-xl font-semibold">Roteiros salvos pelos clientes</h3>
        {data.itineraries.length === 0 ? (
          <p className="text-sm text-[var(--dim)]">Nenhum roteiro salvo ainda. O gerador de roteiro fica depois do leque de hospedagens, passeios e restaurantes de cada destino.</p>
        ) : (
          <ul className="space-y-2">
            {data.itineraries.map((i) => (
              <li key={i.id} className="rounded-[10px] border border-[var(--border)] bg-[var(--surface-2)] p-3 text-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <strong>{i.code} · {i.destName}</strong>
                  <span className="text-[var(--dim)]">{fmtDateTime(i.createdAt)}</span>
                </div>
                <p className="mt-1 text-[var(--dim)]">
                  Cliente: {i.clientName ?? "visitante sem cadastro"} · {i.nights} diárias · teto {fmtBRL(i.teto)}/pessoa
                  {i.totalEstimado !== null ? ` · total estimado ${fmtBRL(i.totalEstimado)}` : ""}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Clients */}
      <div>
        <h3 className="font-display mb-3 text-xl font-semibold">Cadastros de clientes</h3>
        <p className="mb-3 text-sm text-[var(--dim)]">
          Login persistente ativo: depois de entrar, o cliente continua conectado no aparelho por 30 dias, com renovação automática a cada uso — sem digitar e-mail e senha a cada visita.
          O aparelho guarda só o código da sessão (nunca a senha), e a sessão pode ser encerrada pelo cliente no botão “Sair” ou revogada aqui, no servidor, para todos os aparelhos.
          Abaixo, só o fato técnico de cada cliente (sessões ativas, último uso e validade) — os códigos de sessão nunca são exibidos.
        </p>
        {revokeMsg && <p role="status" className="mb-3 text-sm text-[var(--accent-2)]">{revokeMsg}</p>}
        {data.clients.length === 0 ? (
          <p className="text-sm text-[var(--dim)]">Nenhum cliente cadastrado ainda.</p>
        ) : (
          <ul className="space-y-2">
            {data.clients.map((c) => {
              const sess = data.clientSessions.find((s) => s.clientId === c.id);
              return (
                <li key={c.id} className="rounded-[10px] border border-[var(--border)] bg-[var(--surface-2)] p-3 text-sm">
                  <strong>{c.code} · {c.name}</strong>
                  <p className="text-[var(--dim)]">
                    {c.email} · WhatsApp {c.whatsapp} · Origem padrão: {c.homeCity} · desde {fmtDateTime(c.createdAt)}
                  </p>
                  <p className="text-[var(--dim)]">
                    {sess && sess.activeSessions > 0
                      ? `Login persistente: ${sess.activeSessions} ${sess.activeSessions === 1 ? "sessão ativa" : "sessões ativas"}${sess.lastSeenAt ? ` · último uso ${fmtDateTime(sess.lastSeenAt)}` : ""}${sess.expiresAt ? ` · validade até ${fmtDateTime(sess.expiresAt)}` : ""}`
                      : "Login persistente: nenhuma sessão ativa (o cliente precisará entrar com e-mail e senha na próxima visita)."}
                  </p>
                  {sess && sess.activeSessions > 0 && (
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      {revokeConfirmId === c.id ? (
                        <>
                          <span>Revogar todas as sessões de {c.name.split(" ")[0]}? Ele sai de todos os aparelhos.</span>
                          <GoldButton onClick={() => revokeSessions.mutate(c.id)} disabled={revokeSessions.isPending}>Confirmar revogação</GoldButton>
                          <GhostButton onClick={() => setRevokeConfirmId(null)}>Cancelar</GhostButton>
                        </>
                      ) : (
                        <GhostButton onClick={() => setRevokeConfirmId(c.id)}>Revogar sessões</GhostButton>
                      )}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* Searches */}
      <div>
        <h3 className="font-display mb-3 text-xl font-semibold">Pesquisas recentes</h3>
        {data.searches.length === 0 ? (
          <p className="text-sm text-[var(--dim)]">Nenhuma pesquisa registrada ainda.</p>
        ) : (
          <ul className="space-y-2">
            {data.searches.map((s) => (
              <li key={s.id} className="rounded-[10px] border border-[var(--border)] bg-[var(--surface-2)] p-3 text-sm">
                <strong>{s.clientName ?? "Visitante sem cadastro"}</strong>
                <span className="text-[var(--dim)]"> · {fmtDateTime(s.createdAt)}</span>
                <p className="text-[var(--dim)]">
                  Origem: {s.originLabel} · Região: {s.microText ?? "—"} · Teto {fmtBRL(s.teto)} · {s.diarias} diárias
                  {s.bestVerdict ? ` · Veredito: ${s.bestDestId ?? ""} ${s.bestScore?.toFixed(2) ?? ""} (${s.bestVerdict})` : ""}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Verification pendencies — owner only */}
      {data.pendencias.length > 0 && (
        <div>
          <h3 className="font-display mb-3 text-xl font-semibold">Pendências de verificação</h3>
          <p className="mb-3 text-sm text-[var(--dim)]">
            O que a equipe precisa confirmar/coletar: casas fechadas fora do catálogo, status divergentes, taxas a
            confirmar, localidades pesquisadas fora da base e casas sem localização/contato. Nada disto aparece para
            o cliente.
          </p>
          <ul className="space-y-2">
            {data.pendencias.map((pendencia) => (
              <li key={pendencia} className="rounded-[10px] border border-[var(--warn)] px-3 py-2 text-sm">
                {pendencia}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Score formulas — owner only */}
      <div>
        <h3 className="font-display mb-3 text-xl font-semibold">Como as notas são calculadas (restrito)</h3>
        <div className="space-y-4 text-sm leading-relaxed">
          <div className="rounded-[10px] bg-[var(--surface-2)] p-4">
            <p className="font-semibold text-[var(--accent-2)]">Score AXIS da viagem (IAM-X), com k = 6 — orçamento fora da nota desde 13/12/2026</p>
            <p className="mt-1">
              V1 deslocamento porta a porta · V3 densidade urbana · V4 nota da hospedagem ÷ 10 · V5 retorno (FR 1–5) · V6 recuperação em 12h · V7 motivação (média dos encaixes do destino).
              FN = média dos 6 fatores · PD = 1 − Dreal/√6 · CR = √(V1·V5) · <strong>IAM-X = 0,40·FN + 0,30·PD + 0,30·CR</strong>.
              Faixas: ≥ 0,72 APROVADO · 0,50–0,72 ALERTA · &lt; 0,50 REJEITADO. O V2 (orçamento, IP = custo/teto) continua calculado e visível aqui, mas <strong>não entra mais na nota</strong>: ele virou o sinal ao lado do selo no modo orçamento (“cabe com folga / no limite / acima do teto em R$ X”); no modo destino não há teto e a resposta é o total discriminado. O “monte sua viagem” (passeios sim/não; alimentação em restaurantes ou lanches a 40% do ticket) muda só o custo, nunca a nota. O deslocamento considera avião e terra e usa a melhor opção; com snapshot (origem Fortaleza), tempo, fricção de retorno (FR) e recuperação vêm do voo real consultado.
            </p>
          </div>
          <div className="rounded-[10px] bg-[var(--surface-2)] p-4">
            <p className="font-semibold text-[var(--accent-2)]">Nota AXIS de hospedagem (0–10) — equação de 14/12/2026</p>
            <p className="mt-1">
              A mesma equação dos restaurantes e passeios (abaixo), com R = nota da ficha ÷ 2 (a ficha de hospedagem guarda a nota já em 0–10):
              <strong> C = N/(N+50)</strong> (confiança suave, constante única 50); <strong>N_ajustada = 3,5·(1−C) + R·C</strong>; <strong>S = N_ajustada × 2</strong>; <strong>Nota = mín(10, S × F)</strong>, com <strong>F = 1,05</strong> para a casa marcada parceira e <strong>1,00</strong> para as demais.
              Sem nota ou sem volume de avaliações: sem Nota AXIS — a casa fica “em coleta”. A faixa da diária NÃO entra no número: vira ressalva no card. Parceira marcada hoje: só a <strong>Pousada Bugaendrus</strong>. Voucher NÃO é parceria: toda casa tem voucher, para a estatística de reservas.
            </p>
          </div>
          <div className="rounded-[10px] bg-[var(--surface-2)] p-4">
            <p className="font-semibold text-[var(--accent-2)]">Nota AXIS de passeios e restaurantes (0–10) — equação de 14/12/2026 (modelo B50 + fator de parceria)</p>
            <p className="mt-1">
              Para passeio e restaurante <strong>não conta distância, faixa de gasto nem cansaço</strong>: conta a <strong>reputação de quem já foi</strong>, ponderada pelo volume — e, para a casa marcada parceira, o fator de parceria.
              <strong> Nota = mín(10, S × F)</strong>.
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li><strong>Confiança suave:</strong> C = N/(N+50), constante única 50 para hospedagem, restaurante e passeio — substitui o corte seco min(1, N/150) e min(1, N/200), acima do qual a nota virava cópia exata da nota externa. A confiança se aproxima de 1 sem nunca chegar: a nota tende à reputação real sem copiá-la.</li>
              <li><strong>Reputação ajustada:</strong> N_ajustada = 3,5·(1−C) + R·C, com R = nota externa (0–5); S = N_ajustada × 2 (escala 0–10). A base 3,5 segura a casa com poucas avaliações nos dois sentidos.</li>
              <li><strong>Fator de parceria:</strong> F = 1,05 para a casa marcada <strong>parceira</strong> (flag da ficha) e 1,00 para as demais — bônus puro, ninguém perde. Parceiros marcados hoje: só a <strong>Pousada Bugaendrus</strong> e o <strong>Restaurante da Pousada Bugaendrus</strong> (“não existe mais parceiro” — Joais do Nordeste e Ilha do Vento foram desmarcados). Nenhum passeio é parceiro.</li>
              <li><strong>Voucher não é parceria:</strong> TODAS as casas (hospedagem, passeio e restaurante) emitem voucher AXIS no contato/reserva — o da ficha ou o derivado AXIS-&lt;NOME&gt; — e o contato é registrado com ele, para a estatística de quando as reservas começarem. Receber voucher não marca parceria nem muda a nota.</li>
              <li><strong>Sem nota ou sem volume:</strong> sem Nota AXIS — a casa/passeio fica “em coleta”, sem neutro silencioso. Comissão estimada de 9% continua só nos registros internos.</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Business evaluation — owner only */}
      <div>
        <h3 className="font-display mb-3 text-xl font-semibold">Avaliação do negócio (restrito)</h3>
        <div className="space-y-3 text-sm leading-relaxed">
          <p>
            <strong>Tese:</strong> começar pelo Nordeste — a região nº 1 em vendas de lazer no Brasil (39% do faturamento das operadoras; R$ 7,6 bilhões de gasto de destino em 2025) — mas não ficar só em Touros: em 12 meses, estender aos hubs de volume (Salvador/Porto Seguro, Recife/Porto de Galinhas, Maceió/Maragogi, Fortaleza/Jericoacoara, Natal/Pipa). Expansão na ordem: Sudeste, Sul, Centro-Oeste, Norte e, por último, captação internacional próxima (argentinos, chilenos e uruguaios para o Brasil).
          </p>
          <p>
            <strong>Receita do cenário base — só comissão de 8–10% (9% na conta):</strong> ano 1 ≈ R$ 104 mil (720 reservas, 30 parceiros, ~4.800 cadastros) · ano 3 ≈ R$ 518 mil (3.600 reservas, 150 parceiros, ~41 mil cadastros acumulados) · ano 5 ≈ R$ 1,17 milhão (8.100 reservas, 350 parceiros, ~133 mil cadastros). A comissão sozinha só sustenta a operação a partir do ano 3–5: nos anos 1–2 o negócio precisa de capital ou de receita complementar.
          </p>
          <p>
            <strong>Assinatura: só como opção, nunca somada à comissão cheia do mesmo hóspede.</strong> O parceiro escolhe: plano gratuito com 9% por reserva, ou R$ 150/mês com a comissão reduzida para 5%. Líquido estimado da opção: +R$ 1.584 no ano 1, +R$ 11.880 no ano 3 e +R$ 44.640 no ano 5 — a assinatura quase não muda o resultado; o negócio se sustenta de comissão e volume.
          </p>
          <p>
            <strong>Cadastro gratuito nesta fase</strong> — para clientes e para estabelecimentos — para formar volume antes de negociar a comissão de 8–10% (abaixo dos 15–25% das OTAs). Intermediar reservas exige Cadastur; LGPD e CDC se aplicam ao cadastro e às indicações.
          </p>
        </div>
      </div>

      {/* API keys — server-side only */}
      <div>
        <h3 className="font-display mb-3 text-xl font-semibold">Chaves de API (guardadas no servidor)</h3>
        <p className="mb-4 text-sm leading-relaxed text-[var(--dim)]">
          Cole a chave no campo dela e toque no botão dourado <strong className="text-[var(--text)]">“Salvar chaves”</strong>,
          logo abaixo dos campos — sem esse toque, nada é gravado. O selo ao lado de cada campo mostra se a chave já está
          configurada. As chaves ficam só no servidor e nunca aparecem na página do cliente; campo em branco não apaga a
          chave já guardada. Enquanto não há chaves, rotas e geocodificação usam OpenStreetMap/OSRM (gratuitos) e os
          preços usam os snapshots coletados.
        </p>
        <form
          noValidate
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            setKeysSaved(false);
            if (!keys.mapbox.trim() && !keys.googlePlaces.trim() && !keys.duffel.trim()) {
              setKeysError("Nenhuma chave nova foi colada. Cole a chave no campo dela e toque em Salvar chaves.");
              return;
            }
            setKeysError(null);
            saveKeys.mutate();
          }}
        >
          {(
            [
              { id: "mapbox", label: "Mapbox (mapas e rotas)", configured: apiKeyStatus.mapbox, fieldProps: FIELDS.ownerSaveApiKeys.mapbox },
              { id: "googlePlaces", label: "Google Places (avaliações e dados de lugares)", configured: apiKeyStatus.googlePlaces, fieldProps: FIELDS.ownerSaveApiKeys.googlePlaces },
              { id: "duffel", label: "Duffel (voos)", configured: apiKeyStatus.duffel, fieldProps: FIELDS.ownerSaveApiKeys.duffel },
            ] as const
          ).map((row) => (
            <div key={row.id} className="rounded-[10px] border border-[var(--border)] bg-[var(--surface-2)] p-4">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <label htmlFor={`apikey-${row.id}`} className="text-sm font-semibold text-[var(--text)]">
                  {row.label}
                </label>
                <span
                  className="inline-block rounded-full px-3 py-1 text-xs font-bold tracking-wide"
                  style={
                    row.configured
                      ? { color: "var(--ok)", border: "1.5px solid var(--ok)" }
                      : { color: "var(--dim)", border: "1.5px solid var(--border)" }
                  }
                >
                  {row.configured ? "✓ Configurada" : "Não configurada"}
                </span>
              </div>
              <input
                {...row.fieldProps}
                id={`apikey-${row.id}`}
                className={inputCls}
                type="password"
                autoComplete="off"
                placeholder={row.configured ? "Já configurada — cole uma nova só se quiser trocar" : "Cole a chave aqui"}
                value={keys[row.id]}
                onChange={(e) => {
                  setKeys({ ...keys, [row.id]: e.target.value });
                  setKeysSaved(false);
                }}
                aria-label={`Chave ${row.label}`}
              />
            </div>
          ))}

          <button
            type="submit"
            disabled={saveKeys.isPending}
            className="btn-like flex w-full items-center justify-center rounded-[10px] bg-[var(--accent)] px-6 py-4 text-lg font-bold text-[var(--on-accent)] shadow-[0_10px_30px_rgba(201,162,39,0.35)] transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
          >
            {saveKeys.isPending ? "Salvando…" : "Salvar chaves"}
          </button>

          {keysError && (
            <p role="alert" className="rounded-[10px] border border-[var(--bad)] p-3 text-sm font-medium text-[var(--bad)]">
              {keysError}
            </p>
          )}
          {keysSaved && (
            <div role="status" className="rounded-[10px] border-2 border-[var(--ok)] bg-[var(--surface-2)] p-4">
              <p className="text-lg font-bold text-[var(--ok)]">Chaves salvas ✓</p>
              <ul className="mt-2 space-y-1 text-sm">
                <li>Mapbox: <strong>{apiKeyStatus.mapbox ? "configurada" : "não configurada"}</strong></li>
                <li>Google Places: <strong>{apiKeyStatus.googlePlaces ? "configurada" : "não configurada"}</strong></li>
                <li>Duffel: <strong>{apiKeyStatus.duffel ? "configurada" : "não configurada"}</strong></li>
              </ul>
              <p className="mt-2 text-xs text-[var(--dim)]">
                As chaves ficam guardadas no servidor e nunca aparecem na página do cliente.
              </p>
            </div>
          )}
        </form>
      </div>

      <AssistantSection token={token} />

      <RailwayDeploySection token={token} />
    </div>
  );
}

// ---------------------------------------------------------------------------
// WhatsApp inbox (owner only, read-only): messages and delivery statuses
// recorded by the official API webhook for the Axis Viaje number. No reply
// is sent from here — answering stays a human decision.

function fmtFortaleza(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString("pt-BR", {
    timeZone: "America/Fortaleza",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function WhatsappInboxSection({ token }: { token: string }) {
  const inbox = useQuery({
    queryKey: ["ownerWhatsappInbox", token],
    queryFn: () => api.ownerWhatsappInbox({ token, limit: 50 }),
  });
  const items = inbox.data?.ok ? inbox.data.items : [];
  const [openReplyId, setOpenReplyId] = useState<number | null>(null);
  const [drafts, setDrafts] = useState<Record<number, string>>({});
  const [feedback, setFeedback] = useState<Record<number, { ok: boolean; text: string }>>({});
  const reply = useMutation({
    mutationFn: (args: { itemId: number; to: string; body: string }) =>
      api.ownerWhatsappReply({ token, to: args.to, body: args.body }),
    onSuccess: (data, args) => {
      if (data.ok) {
        setFeedback((f) => ({ ...f, [args.itemId]: { ok: true, text: "Resposta enviada." } }));
        setDrafts((d) => ({ ...d, [args.itemId]: "" }));
        setOpenReplyId(null);
        void inbox.refetch();
      } else {
        setFeedback((f) => ({
          ...f,
          [args.itemId]: { ok: false, text: data.error ?? "Não foi possível enviar a resposta." },
        }));
      }
    },
    onError: (_err, args) =>
      setFeedback((f) => ({
        ...f,
        [args.itemId]: { ok: false, text: "Não foi possível enviar agora. Confira a conexão e tente de novo." },
      })),
  });

  const kindLabel: Record<string, string> = {
    message: "Mensagem recebida",
    outbound: "Resposta enviada",
    status: "Status de entrega",
  };
  const statusLabel: Record<string, string> = {
    sent: "enviada",
    delivered: "entregue",
    read: "lida",
    failed: "falhou",
  };

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-display text-xl font-semibold">Caixa de entrada do WhatsApp</h3>
        <GhostButton onClick={() => inbox.refetch()} disabled={inbox.isFetching}>
          {inbox.isFetching ? "Atualizando…" : "Atualizar"}
        </GhostButton>
      </div>
      <p className="mb-3 text-sm text-[var(--dim)]">
        Conversas do número institucional da Axis Viaje, (84) 99483-3737, pela API oficial — da mais recente
        para a mais antiga, no horário de Fortaleza. Toque em Responder para responder direto pelo celular
        (texto livre dentro da janela de 24 horas da última mensagem do cliente).
      </p>
      {inbox.isLoading && <p className="text-sm text-[var(--dim)]">Carregando as mensagens…</p>}
      {inbox.isError && (
        <p role="alert" className="text-sm text-[var(--bad)]">
          Não foi possível carregar a caixa de entrada agora. Toque em Atualizar para tentar de novo.
        </p>
      )}
      {inbox.data && !inbox.data.ok && (
        <p role="alert" className="text-sm text-[var(--bad)]">
          {inbox.data.error ?? "Não foi possível carregar a caixa de entrada."}
        </p>
      )}
      {inbox.data?.ok && !inbox.data.configured && (
        <p role="alert" className="mb-3 rounded-[10px] border border-[var(--warn)] px-3 py-2 text-sm">
          O recebimento ainda não está configurado no servidor — as chaves do webhook não foram encontradas.
          Mensagens novas não serão registradas até a configuração ser concluída.
        </p>
      )}
      {inbox.data?.ok && items.length === 0 && (
        <p className="text-sm text-[var(--dim)]">Nenhuma mensagem recebida ainda.</p>
      )}
      {items.length > 0 && (
        <ul className="space-y-2">
          {items.map((item) => (
            <li key={item.id} className="rounded-[10px] border border-[var(--border)] bg-[var(--surface-2)] p-3 text-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <strong>
                  {kindLabel[item.kind] ?? item.kind}
                  {item.contactName ? ` · ${item.contactName}` : ""}
                  {item.fromNumber ? ` · ${item.fromNumber}` : ""}
                </strong>
                <span className="text-[var(--dim)]">{fmtFortaleza(item.createdAt)}</span>
              </div>
              {item.body && <p className="mt-1 whitespace-pre-wrap">{item.body}</p>}
              <p className="mt-1 text-[var(--dim)]">
                {item.messageType ? `Tipo: ${item.messageType}` : ""}
                {item.messageType && item.status ? " · " : ""}
                {item.status ? `Status: ${statusLabel[item.status] ?? item.status}` : ""}
              </p>
              {(item.kind === "message" || item.kind === "outbound") && item.fromNumber && (
                <div className="mt-3">
                  {openReplyId === item.id ? (
                    <div className="space-y-2">
                      <textarea
                        aria-label={`Responder para ${item.contactName ?? item.fromNumber}`}
                        className={`${inputCls} min-h-24 w-full text-base`}
                        placeholder="Escreva sua resposta…"
                        value={drafts[item.id] ?? ""}
                        onChange={(e) => setDrafts((d) => ({ ...d, [item.id]: e.target.value }))}
                        autoFocus
                      />
                      <div className="flex flex-col gap-2 sm:flex-row">
                        <GoldButton
                          disabled={reply.isPending || !(drafts[item.id] ?? "").trim()}
                          onClick={() =>
                            reply.mutate({ itemId: item.id, to: item.fromNumber!, body: (drafts[item.id] ?? "").trim() })
                          }
                        >
                          {reply.isPending ? "Enviando…" : "Enviar resposta"}
                        </GoldButton>
                        <GhostButton onClick={() => setOpenReplyId(null)} disabled={reply.isPending}>
                          Cancelar
                        </GhostButton>
                      </div>
                    </div>
                  ) : (
                    <GhostButton onClick={() => setOpenReplyId(item.id)}>Responder</GhostButton>
                  )}
                  {feedback[item.id] ? (
                    <p role="alert" className={`mt-2 text-sm ${feedback[item.id]!.ok ? "text-[var(--accent-2)]" : "text-[var(--bad)]"}`}>
                      {feedback[item.id]!.text}
                    </p>
                  ) : null}
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Railway publication package (owner only): live-generated PostgreSQL import
// of every current record + the deploy guide for axis-viaje.com.br.

const DOCKERFILE_TEXT = `# Axis Viaje — imagem de produção para o Railway (pacote standalone)
FROM oven/bun:1 AS build
WORKDIR /app
COPY package.json bun.lock* ./
RUN bun install --frozen-lockfile || bun install
COPY . .
RUN bun run build

FROM oven/bun:1-slim
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /app/client/dist ./client/dist
COPY --from=build /app/server/dist ./server/dist
COPY --from=build /app/package.json ./package.json
EXPOSE 8080
CMD ["bun", "run", "server/dist/server.js"]`;

const RAILWAY_JSON_TEXT = `{
  "$schema": "https://railway.com/railway.schema.json",
  "build": { "builder": "DOCKERFILE", "dockerfilePath": "Dockerfile" },
  "deploy": {
    "numReplicas": 1,
    "restartPolicyType": "ON_FAILURE",
    "restartPolicyMaxRetries": 10,
    "healthcheckPath": "/",
    "healthcheckTimeout": 30
  }
}`;

const ENV_EXAMPLE_TEXT = `# Railway → serviço do app → Variables
DATABASE_URL=\${{Postgres.DATABASE_URL}}
NODE_ENV=production
PUBLIC_URL=https://axis-viaje.com.br
# PORT: não defina — o Railway injeta automaticamente.`;

function downloadTextFile(name: string, content: string, type: string) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}

function RailwayDeploySection({ token }: { token: string }) {
  const [exported, setExported] = useState<{ exportedAt: string; counts: { destinations: number; hotels: number; establishments: number; clients: number; searches: number; optionRequests: number; reservationRecords: number; tours: number; menuItems: number; itineraries: number }; postgresSql: string; dataJson: string } | null>(null);
  const [exportError, setExportError] = useState<string | null>(null);

  const generate = useMutation({
    mutationFn: () => api.ownerExportRailway({ token }),
    onSuccess: (res) => {
      if (!res.ok || !res.exportedAt) {
        setExportError(res.error ?? "Não consegui gerar o pacote agora.");
        return;
      }
      setExportError(null);
      setExported({ exportedAt: res.exportedAt, counts: res.counts, postgresSql: res.postgresSql, dataJson: res.dataJson });
    },
    onError: () => setExportError("Não consegui gerar o pacote agora. Tente de novo."),
  });

  const envRows: [string, string][] = [
    ["DATABASE_URL", "${{Postgres.DATABASE_URL}} — referência ao serviço Postgres do mesmo projeto; o Railway preenche o valor"],
    ["NODE_ENV", "production"],
    ["PUBLIC_URL", "https://axis-viaje.com.br"],
    ["PORT", "não defina — o Railway injeta a porta sozinho"],
  ];

  const steps: { title: string; body: string }[] = [
    {
      title: "1. Criar o projeto no Railway",
      body: "Em railway.com (a conta que você já acessou): New Project → Deploy from GitHub repo — suba a pasta completa do app (client/, server/, package.json e os arquivos deste pacote) para um repositório GitHub e conecte. Alternativa sem GitHub: instale a CLI (@railway/cli), rode railway login, railway init e railway up dentro da pasta do app. Confirme o plano Hobby no projeto.",
    },
    {
      title: "2. Ligar o banco PostgreSQL",
      body: "No projeto: New → Database → Add PostgreSQL. O Railway cria o serviço Postgres com volume e backup. Não crie tabelas à mão — o script de importação do passo 4 cria o schema inteiro (as mesmas 9 tabelas de hoje, convertidas para PostgreSQL); se o banco estiver vazio, o próprio servidor cria as tabelas na primeira subida e semeia o catálogo. O pacote é 100% standalone: o servidor é um HTTP Bun puro que lê a DATABASE_URL com o driver PostgreSQL do Drizzle (mesmo schema, mesmas regras) e a página fala com ele por fetch direto — nenhuma dependência interna de plataforma, só pacotes públicos do npm. Telas, scores e fluxos são exatamente os mesmos.",
    },
    {
      title: "3. Configurar as variáveis de ambiente",
      body: "No serviço do app, aba Variables, crie as variáveis da tabela abaixo. A DATABASE_URL usa a referência ${{Postgres.DATABASE_URL}} — assim o app e o banco ficam ligados e a senha do banco nunca é digitada à mão.",
    },
    {
      title: "4. Importar os dados já cadastrados",
      body: "Toque em “Gerar pacote com os dados atuais” aqui embaixo e baixe o axis-railway-import.sql. No Railway, abra o serviço Postgres → Data/Query (ou conecte com psql usando a DATABASE_PUBLIC_URL) e execute o arquivo inteiro, uma única vez, antes do primeiro deploy. Ele leva destinos, hospedagens, estabelecimentos, cadastros de clientes (com as senhas em hash — o login continua o mesmo), pesquisas, pedidos de mais opções, registros de indicação e o hash da sua senha de proprietário. Sessões abertas não migram: cada cliente entra de novo com e-mail e senha. As chaves de API não são exportadas — cole-as de novo aqui na Área do Proprietário depois do deploy.",
    },
    {
      title: "5. Primeiro deploy",
      body: "Com o Dockerfile e o railway.json na raiz do repositório, o Railway compila e sobe sozinho. Acompanhe em Deployments até ficar verde e teste na URL *.up.railway.app: cadastro, login, pesquisa com Score AXIS, reserva direta e esta Área do Proprietário — nenhuma funcionalidade muda, só o endereço e o banco.",
    },
    {
      title: "6. Apontar o domínio axis-viaje.com.br",
      body: "No Railway: serviço do app → Settings → Networking → Custom Domain — adicione axis-viaje.com.br e www.axis-viaje.com.br. O Railway mostra um registro CNAME para cada um; copie o alvo exatamente como ele mostrar. No Registro.br: seu domínio → DNS → Editar zona → crie o CNAME de www apontando para esse alvo. A raiz (@) não aceita CNAME no Registro.br: deixe o www como endereço principal e crie o redirecionamento da raiz para https://www.axis-viaje.com.br. Aguarde a propagação (de minutos a algumas horas); o Railway emite o certificado HTTPS sozinho quando o DNS confere.",
    },
    {
      title: "7. Depois de publicar",
      body: "Melhorias continuam normalmente: cada nova versão é um novo deploy do mesmo serviço (push no GitHub ou railway up) — endereço, cadastros e registros não se perdem. Antes de cobrar comissão de parceiros, providencie o Cadastur.",
    },
  ];

  return (
    <div>
      <h3 className="font-display mb-3 text-xl font-semibold">Publicação no Railway — axis-viaje.com.br (restrito)</h3>
      <p className="mb-4 text-sm leading-relaxed">
        Pacote de deploy pronto: o mesmo app (cliente React + servidor TypeScript, sem perder nenhuma funcionalidade) para rodar no{" "}
        <strong>Railway, plano Hobby</strong>, com os dados migrados para o <strong>PostgreSQL</strong> do próprio Railway — schema completo e todos os registros gerados aqui, com um toque —, as variáveis que ligam o app a esse banco, e o domínio{" "}
        <strong>axis-viaje.com.br</strong> (pago e seu, no Registro.br) apontado para o serviço. Custo estimado do conjunto: ~US$ 8–9/mês. Os arquivos{" "}
        <code>Dockerfile</code>, <code>railway.json</code> e <code>.env.example</code> acompanham o código-fonte do app na pasta{" "}
        <code>deploy/railway/</code> e também na raiz do projeto — e você baixa cada um aqui também.
      </p>

      <div className="mb-5 rounded-[10px] border border-[var(--accent)] p-4 text-sm leading-relaxed">
        <p className="font-semibold text-[var(--accent-2)]">Pacote físico gerado no computador — pronto para o GitHub (versão standalone)</p>
        <p className="mt-1">
          O primeiro deploy falhou porque o pacote antigo dependia de um pacote interno da plataforma onde este app roda — ele não existe
          fora daqui e o <code>bun install</code> quebrava no Railway. O pacote foi refeito <strong>100% standalone</strong> e gravado como arquivos reais em{" "}
          <code>~/workspace/axis-travel/deploy-railway/</code>: código-fonte completo (<code>client/</code> + <code>server/</code> +{" "}
          <code>package.json</code>, <code>bun.lock</code> regenerado só com pacotes públicos do npm, <code>drizzle/</code> com o schema PostgreSQL e as 14 fotos),{" "}
          <code>Dockerfile</code>, <code>railway.json</code>, <code>.env.example</code>, <code>.gitignore</code>, <code>README.md</code> com o passo a passo
          GitHub → Railway → domínio, e o SQL de importação <code>axis-railway-import.sql</code> gerado do banco ao vivo (14 destinos · 188 hospedagens ·
          18 estabelecimentos · 4 pesquisas · cadastros, pedidos e registros nas tabelas, vazios até aqui) mais o backup <code>axis-dados-backup.json</code>.
          No pacote novo, a página usa fetch direto + React Query (mapa em Leaflet/OpenStreetMap) e o servidor é um HTTP Bun puro com Drizzle +
          PostgreSQL pela variável <code>DATABASE_URL</code> — as mesmas funcionalidades e os mesmos dados. É essa pasta que sobe para o repositório
          GitHub e liga ao Postgres do seu projeto no Railway (o Postgres já está Online).
        </p>
      </div>

      <ol className="space-y-3">
        {steps.map((st) => (
          <li key={st.title} className="rounded-[10px] bg-[var(--surface-2)] p-4 text-sm leading-relaxed">
            <p className="font-semibold text-[var(--accent-2)]">{st.title}</p>
            <p className="mt-1">{st.body}</p>
          </li>
        ))}
      </ol>

      <div className="mt-5 overflow-hidden rounded-[10px] border border-[var(--border)]">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="bg-[var(--surface-2)]">
              <th className="px-3 py-2 font-semibold">Variável</th>
              <th className="px-3 py-2 font-semibold">Valor</th>
            </tr>
          </thead>
          <tbody>
            {envRows.map(([k, v]) => (
              <tr key={k} className="border-t border-[var(--border)]">
                <td className="px-3 py-2 font-mono text-xs">{k}</td>
                <td className="px-3 py-2 text-[var(--dim)]">{v}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        <GoldButton onClick={() => generate.mutate()} disabled={generate.isPending}>
          {generate.isPending ? "Gerando o pacote…" : "Gerar pacote com os dados atuais"}
        </GoldButton>
        <GhostButton onClick={() => downloadTextFile("Dockerfile", DOCKERFILE_TEXT, "text/plain")}>Baixar Dockerfile</GhostButton>
        <GhostButton onClick={() => downloadTextFile("railway.json", RAILWAY_JSON_TEXT, "application/json")}>Baixar railway.json</GhostButton>
        <GhostButton onClick={() => downloadTextFile(".env.example", ENV_EXAMPLE_TEXT, "text/plain")}>Baixar .env.example</GhostButton>
      </div>
      {exportError && <p role="alert" className="mt-3 text-sm text-[var(--bad)]">{exportError}</p>}
      {exported && (
        <div className="mt-4 rounded-[10px] border border-[var(--ok)] p-4 text-sm">
          <p role="status" className="text-[var(--ok)]">
            Pacote gerado em {fmtDateTime(exported.exportedAt)} com os dados de agora: {exported.counts.destinations} destinos · {exported.counts.hotels}{" "}
            hospedagens · {exported.counts.establishments} estabelecimentos · {exported.counts.clients} cadastros de clientes · {exported.counts.searches}{" "}
            pesquisas · {exported.counts.optionRequests} pedidos de mais opções · {exported.counts.reservationRecords} registros de indicação · {exported.counts.tours} passeios · {exported.counts.menuItems} pratos de cardápio · {exported.counts.itineraries} roteiros salvos.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <GoldButton onClick={() => downloadTextFile("axis-railway-import.sql", exported.postgresSql, "application/sql")}>
              Baixar axis-railway-import.sql (PostgreSQL)
            </GoldButton>
            <GhostButton onClick={() => downloadTextFile("axis-dados-backup.json", exported.dataJson, "application/json")}>
              Baixar backup dos dados (JSON)
            </GhostButton>
          </div>
          <p className="mt-2 text-xs text-[var(--dim)]">
            Gere o pacote de novo na véspera da migração para levar os cadastros e registros mais recentes. O .sql é idempotente para destinos e clientes
            (ON CONFLICT DO NOTHING) e deve ser executado uma única vez, num banco PostgreSQL ainda vazio.
          </p>
        </div>
      )}
    </div>
  );
}

// Voucher na pesquisa + crédito Axis (29/12/2026): teto mensal, números
// por casa para a abordagem comercial e fila manual de confirmação.
function VoucherCreditSection({ token }: { token: string }) {
  const queryClient = useQueryClient();
  const panel = useQuery({
    queryKey: ["ownerVoucherPanel", token],
    queryFn: () => api.ownerVoucherPanel({ token }),
  });
  const [msg, setMsg] = useState<string | null>(null);
  const [proofCheckedById, setProofCheckedById] = useState<Record<number, boolean>>({});
  const [houseDiscountById, setHouseDiscountById] = useState<Record<number, boolean>>({});
  const [presencePhotoById, setPresencePhotoById] = useState<Record<number, boolean>>({});
  const decide = useMutation({
    mutationFn: (vars: { voucherId: number; approve: boolean; proofChecked?: boolean; presencePhotoChecked?: boolean; houseDiscountApplied?: boolean }) =>
      api.ownerDecideCredit({ token, voucherId: vars.voucherId, approve: vars.approve, proofChecked: vars.proofChecked ?? false, presencePhotoChecked: vars.presencePhotoChecked ?? false, houseDiscountApplied: vars.houseDiscountApplied }),
    onSuccess: (res) => {
      setMsg(res.ok
        ? res.creditCents !== null
          ? res.creditCents === 0
            ? "Reserva confirmada sem crédito: desconto da casa aplicado, maior vantagem vale. Voucher conta como demanda."
            : `Reserva confirmada. Crédito emitido: ${fmtCents(res.creditCents)}${res.capped ? " (limitado ao teto restante do mês)" : ""}.`
          : "Pedido recusado. Nenhum crédito emitido."
        : (res.error ?? "Não foi possível decidir."));
      void queryClient.invalidateQueries({ queryKey: ["ownerVoucherPanel", token] });
    },
    onError: () => setMsg("Não foi possível decidir agora. Tente de novo."),
  });
  const [useClientId, setUseClientId] = useState("");
  const [useAmount, setUseAmount] = useState("");
  const useCredit = useMutation({
    mutationFn: () => api.ownerUseCredit({ token, clientId: Number(useClientId) || 0, amount: Number(useAmount.replace(",", ".")) || 0, note: null }),
    onSuccess: (res) => {
      setMsg(res.ok ? `Uso registrado. Saldo restante do cliente: ${fmtCents(res.balanceCents ?? 0)}.` : (res.error ?? "Não foi possível registrar o uso."));
      void queryClient.invalidateQueries({ queryKey: ["ownerVoucherPanel", token] });
    },
    onError: () => setMsg("Não foi possível registrar o uso agora."),
  });
  const d = panel.data;
  return (
    <div>
      <h3 className="font-display mb-3 text-xl font-semibold">Voucher e crédito Axis</h3>
      <p className="mb-3 text-sm text-[var(--dim)]">
        Voucher nasce na pesquisa (destino ou casa), validade de 12 meses. Cashback de 4% em crédito Axis só para
        cliente cadastrado no contato, teto de R$ 900/mês de crédito emitido. Para cada casa, leve só o número dela.
      </p>
      {!d?.ok ? (
        <p className="text-sm text-[var(--dim)]">{panel.isLoading ? "Carregando…" : (d?.error ?? "Sem leitura agora.")}</p>
      ) : (
        <>
          <p className="mb-3 text-sm">
            Teto do mês: <strong>{fmtCents(d.issuedCents)}</strong> emitidos de {fmtCents(d.capCents)} · restam{" "}
            <strong>{fmtCents(d.remainingCents)}</strong>
            {d.capReached ? " — teto fechado: voucher novo nasce sem garantia de cashback." : ""}
          </p>
          <p className="mb-3 text-sm text-[var(--dim)]">
            {d.totals.vouchers} vouchers ({d.totals.casa} de casa, {d.totals.destino} de destino) · {d.totals.contatos}{" "}
            contatos · {d.totals.cadastrados} com cadastro vinculado · {d.totals.confirmados} reservas confirmadas.
          </p>
          {msg && <p className="mb-3 text-sm">{msg}</p>}
          {d.queue.length > 0 && (
            <div className="mb-4 space-y-2">
              <h4 className="font-semibold">Fila de confirmação de reserva/crédito</h4>
              {d.queue.map((q) => (
                <div key={q.voucherId} className="rounded-[10px] border border-[var(--border)] p-3 text-sm">
                  <p>
                    <strong>{q.code}</strong> — {q.clientName ?? "cliente"} · {q.itemName ?? "casa"}
                    {q.destName ? ` (${q.destName})` : ""} · reserva de{" "}
                    {q.claimValueCents !== null ? fmtCents(q.claimValueCents) : "—"} · check-out {q.claimCheckout ?? "—"} ·
                    crédito esperado {q.expectedCreditCents !== null ? fmtCents(q.expectedCreditCents) : "—"}
                  </p>
                  {q.claimNote && <p className="text-[var(--dim)]">{q.claimNote}</p>}
                  <p className="mt-1 text-[var(--dim)]">
                    Comprovação de presença: <strong className="text-[var(--text)]">{q.proofLabel ?? "não registrada"}</strong>
                    {q.proofRef ? <> · {q.proofRef}</> : null}
                    {q.proofChecked ? " · já conferida" : " · aguardando conferência (foto no WhatsApp da Axis, pelo código)"}
                  </p>
                  {q.houseDiscountApplied && (
                    <p className="mt-1 text-[var(--dim)]">
                      Cliente declarou desconto da casa{q.houseDiscountNote ? `: ${q.houseDiscountNote}` : ""}. Maior vantagem vale: confirmar não emite crédito.
                    </p>
                  )}
                  <label className="mt-2 flex items-start gap-2 text-[var(--dim)]">
                    <input
                      type="checkbox"
                      className="mt-1"
                      checked={proofCheckedById[q.voucherId] ?? q.proofChecked}
                      onChange={(e) => setProofCheckedById((s) => ({ ...s, [q.voucherId]: e.target.checked }))}
                    />
                    <span>Conferi a comprovação de presença (documento prova que esteve no estabelecimento; Pix/cartão sozinho não basta).</span>
                  </label>
                  {q.requiresPresencePhoto && (
                    <label className="mt-1 flex items-start gap-2 text-[var(--dim)]">
                      <input
                        type="checkbox"
                        className="mt-1"
                        checked={presencePhotoById[q.voucherId] ?? false}
                        onChange={(e) => setPresencePhotoById((s) => ({ ...s, [q.voucherId]: e.target.checked }))}
                      />
                      <span>Conferi a foto de presença do cliente no local (obrigatória em restaurante e passeio; recibo de papel sozinho não basta).</span>
                    </label>
                  )}
                  <label className="mt-1 flex items-start gap-2 text-[var(--dim)]">
                    <input
                      type="checkbox"
                      className="mt-1"
                      checked={houseDiscountById[q.voucherId] ?? q.houseDiscountApplied}
                      onChange={(e) => setHouseDiscountById((s) => ({ ...s, [q.voucherId]: e.target.checked }))}
                    />
                    <span>Desconto da casa aplicado nesta reserva (ex.: desconto de cadastro da Bugaendrus) — confirmar sem emitir crédito.</span>
                  </label>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <GoldButton
                      onClick={() => decide.mutate({ voucherId: q.voucherId, approve: true, proofChecked: proofCheckedById[q.voucherId] ?? q.proofChecked, presencePhotoChecked: presencePhotoById[q.voucherId] ?? false, houseDiscountApplied: houseDiscountById[q.voucherId] ?? q.houseDiscountApplied })}
                      disabled={decide.isPending || !q.proofType || !(proofCheckedById[q.voucherId] ?? q.proofChecked) || (q.requiresPresencePhoto && !(presencePhotoById[q.voucherId] ?? false))}
                    >
                      {(houseDiscountById[q.voucherId] ?? q.houseDiscountApplied) ? "Confirmar reserva sem crédito (desconto da casa)" : "Confirmar reserva e emitir crédito"}
                    </GoldButton>
                    <GhostButton onClick={() => decide.mutate({ voucherId: q.voucherId, approve: false })} disabled={decide.isPending}>
                      Recusar
                    </GhostButton>
                  </div>
                </div>
              ))}
            </div>
          )}
          <div className="mb-4 rounded-[10px] border border-[var(--border)] p-3">
            <h4 className="mb-2 font-semibold">Registrar uso de crédito (abatimento ou devolução por Pix)</h4>
            <div className="flex flex-wrap items-end gap-2">
              <Field label="ID do cliente">
                <input className={inputCls} type="number" value={useClientId} onChange={(e) => setUseClientId(e.target.value)} />
              </Field>
              <Field label="Valor usado (R$)">
                <input className={inputCls} type="number" inputMode="decimal" value={useAmount} onChange={(e) => setUseAmount(e.target.value)} />
              </Field>
              <GoldButton onClick={() => useCredit.mutate()} disabled={useCredit.isPending || !useClientId || !useAmount}>
                Registrar uso
              </GoldButton>
            </div>
          </div>
          {d.byHouse.length > 0 && (
            <div className="overflow-x-auto rounded-[10px] border border-[var(--border)]">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead>
                  <tr className="bg-[var(--surface-2)] text-[var(--dim)]">
                    <th className="px-3 py-2 font-medium">Casa</th>
                    <th className="px-3 py-2 font-medium">Vouchers</th>
                    <th className="px-3 py-2 font-medium">Contatos</th>
                    <th className="px-3 py-2 font-medium">Cadastros</th>
                    <th className="px-3 py-2 font-medium">Reservas confirmadas</th>
                  </tr>
                </thead>
                <tbody>
                  {d.byHouse.map((h) => (
                    <tr key={`${h.itemKind}:${h.itemId}`} className="border-t border-[var(--border)]">
                      <td className="px-3 py-2">{h.itemName}{h.destName ? ` · ${h.destName}` : ""} <span className="text-xs text-[var(--dim)]">({h.itemKind} #{h.itemId})</span></td>
                      <td className="px-3 py-2">{h.vouchers}</td>
                      <td className="px-3 py-2">{h.contatos}</td>
                      <td className="px-3 py-2">{h.cadastrados}</td>
                      <td className="px-3 py-2">{h.confirmados}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </div>
  );
}


// Área do Parceiro, fase 1 (29/12/2026 18:08): o proprietário cria o
// login de cada casa (tipo + ID da ficha no catálogo — o ID aparece na
// tabela por casa do painel de voucher acima), ajusta a comissão
// (padrão 8%) e acompanha demanda, ratio anti-subregistro
// registros/(contatos||vouchers) e o fechamento semanal agregado por
// parceiro/semana, que é a base da notificação de demanda em lote
// semanal (fase 1 só a visão; o envio vem depois). A casa entra por
// #/parceiro e vê só a própria ficha, demanda agregada, sem dado
// pessoal além de primeiro nome + código nos registros dela.
function PartnersSection({ token }: { token: string }) {
  const queryClient = useQueryClient();
  const panel = useQuery({
    queryKey: ["ownerListPartners", token],
    queryFn: () => api.ownerListPartners({ token }),
  });
  const [msg, setMsg] = useState<string | null>(null);
  const [form, setForm] = useState({
    itemKind: "hospedagem" as "hospedagem" | "restaurante" | "passeio",
    itemId: "",
    itemName: "",
    destId: "",
    destName: "",
    email: "",
    password: "",
    commissionPct: "8",
  });
  const [commissionById, setCommissionById] = useState<Record<number, string>>({});
  const invalidate = () => void queryClient.invalidateQueries({ queryKey: ["ownerListPartners", token] });

  const create = useMutation({
    mutationFn: () =>
      api.ownerCreatePartner({
        token,
        itemKind: form.itemKind,
        itemId: Number(form.itemId) || 0,
        itemName: form.itemName.trim() || null,
        destId: form.destId.trim() || null,
        destName: form.destName.trim() || null,
        email: form.email.trim(),
        password: form.password,
        commissionPct: form.commissionPct.trim() ? Number(form.commissionPct.replace(",", ".")) : null,
      }),
    onSuccess: (res) => {
      if (!res.ok || !res.partner) {
        setMsg(res.error ?? "Não foi possível criar o login do parceiro.");
        return;
      }
      setMsg(
        `Login criado para ${res.partner.itemName}${res.partner.destName ? ` (${res.partner.destName})` : ""}: ${res.partner.email}, comissão de ${res.partner.commissionPct.toLocaleString("pt-BR")}%. Passe para a casa o endereço com #/parceiro, o e-mail e a senha.`,
      );
      setForm({ ...form, itemId: "", itemName: "", destId: "", destName: "", email: "", password: "" });
      invalidate();
    },
    onError: () => setMsg("Não foi possível criar o login agora. Tente de novo."),
  });

  const setPartner = useMutation({
    mutationFn: (vars: { partnerId: number; active?: boolean; commissionPct?: number }) =>
      api.ownerSetPartner({ token, partnerId: vars.partnerId, active: vars.active, commissionPct: vars.commissionPct }),
    onSuccess: (res) => {
      setMsg(
        res.ok && res.partner
          ? `${res.partner.itemName}: ${res.partner.active ? "ativo" : "desativado (sessões encerradas)"}, comissão de ${res.partner.commissionPct.toLocaleString("pt-BR")}%.`
          : (res.error ?? "Não foi possível alterar o parceiro."),
      );
      invalidate();
    },
    onError: () => setMsg("Não foi possível alterar o parceiro agora."),
  });

  const d = panel.data;
  const kindLabel: Record<string, string> = {
    hospedagem: "Hospedagem",
    restaurante: "Restaurante",
    passeio: "Passeio",
  };
  return (
    <div>
      <h3 className="font-display mb-3 text-xl font-semibold">Parceiros — Área do Parceiro</h3>
      <p className="mb-3 text-sm text-[var(--dim)]">
        Cada casa parceira ganha um login próprio e entra por <strong className="text-[var(--text)]">#/parceiro</strong>.
        Ela vê só a própria ficha: demanda agregada (vouchers, contatos, cadastros, pesquisas do destino), sem dado
        pessoal — primeiro nome e código só nos registros que ela lançar. O registro nasce na apresentação do
        voucher (código + valor), com comissão padrão de 8% e crédito Axis de 4% ao cliente elegível, sem acumular
        com desconto da casa. O cliente contesta o valor em até 48h; silêncio confirma. O ratio
        registros/(contatos||vouchers) mostra subregistro: demanda entregue sem registro lançado.
      </p>
      {msg && <p className="mb-3 text-sm">{msg}</p>}

      <div className="mb-4 rounded-[10px] border border-[var(--border)] p-3">
        <h4 className="mb-2 font-semibold">Criar login de parceiro</h4>
        <p className="mb-3 text-xs text-[var(--dim)]">
          O ID da ficha aparece na tabela por casa do painel de voucher acima (ex.: hospedagem #123). Nome e destino
          gravados são os do catálogo para esse tipo+ID — os campos abaixo são só conferência.
        </p>
        <div className="grid gap-3 sm:grid-cols-3">
          <Field label="Tipo de casa">
            <select
              className={inputCls}
              value={form.itemKind}
              onChange={(e) => setForm({ ...form, itemKind: e.target.value as typeof form.itemKind })}
            >
              <option value="hospedagem">Hospedagem</option>
              <option value="restaurante">Restaurante</option>
              <option value="passeio">Passeio</option>
            </select>
          </Field>
          <Field label="ID da ficha no catálogo">
            <input
              className={inputCls}
              type="number"
              inputMode="numeric"
              value={form.itemId}
              onChange={(e) => setForm({ ...form, itemId: e.target.value })}
              placeholder="Ex.: 123"
            />
          </Field>
          <Field label="Comissão (%)">
            <input
              className={inputCls}
              type="text"
              inputMode="decimal"
              value={form.commissionPct}
              onChange={(e) => setForm({ ...form, commissionPct: e.target.value })}
            />
          </Field>
          <Field label="Nome da casa (conferência)">
            <input
              className={inputCls}
              value={form.itemName}
              onChange={(e) => setForm({ ...form, itemName: e.target.value })}
            />
          </Field>
          <Field label="ID do destino (conferência)">
            <input
              className={inputCls}
              value={form.destId}
              onChange={(e) => setForm({ ...form, destId: e.target.value })}
            />
          </Field>
          <Field label="Destino (conferência)">
            <input
              className={inputCls}
              value={form.destName}
              onChange={(e) => setForm({ ...form, destName: e.target.value })}
            />
          </Field>
          <Field label="E-mail de login da casa">
            <input
              className={inputCls}
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="voce@sua-casa.com.br"
            />
          </Field>
          <Field label="Senha inicial (mínimo 8)">
            <input
              className={inputCls}
              type="text"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="Senha que você vai passar à casa"
            />
          </Field>
          <div className="flex items-end">
            <GoldButton
              onClick={() => create.mutate()}
              disabled={
                create.isPending ||
                !form.itemId ||
                !form.email.trim() ||
                form.password.length < 8
              }
            >
              Criar login do parceiro
            </GoldButton>
          </div>
        </div>
      </div>

      {!d?.ok ? (
        <p className="text-sm text-[var(--dim)]">
          {panel.isLoading ? "Carregando parceiros…" : (d?.error ?? "Sem leitura agora.")}
        </p>
      ) : d.partners.length === 0 ? (
        <p className="text-sm text-[var(--dim)]">Nenhum parceiro criado ainda.</p>
      ) : (
        <>
          <div className="space-y-3">
            {d.partners.map((view) => {
              const p = view.partner;
              const ratioPct =
                view.demand.ratio === null ? null : Math.round(view.demand.ratio * 1000) / 10;
              return (
                <div key={p.id} className="rounded-[10px] border border-[var(--border)] p-3 text-sm">
                  <p>
                    <strong>{p.itemName}</strong>
                    {p.destName ? ` · ${p.destName}` : ""} · {kindLabel[p.itemKind] ?? p.itemKind} #{p.itemId} ·{" "}
                    {p.email} · {p.active ? "ativo" : "desativado"} · comissão{" "}
                    {p.commissionPct.toLocaleString("pt-BR")}%
                  </p>
                  <p className="mt-1 text-[var(--dim)]">
                    Demanda: {view.demand.vouchers} vouchers · {view.demand.contatos} contatos ·{" "}
                    {view.demand.cadastrados} com cadastro · {view.demand.pesquisasDestino} pesquisas do destino ·
                    ratio registros/demanda{" "}
                    <strong className="text-[var(--text)]">
                      {ratioPct === null ? "— (sem demanda ainda)" : `${ratioPct.toLocaleString("pt-BR")}%`}
                    </strong>
                  </p>
                  <p className="mt-1 text-[var(--dim)]">
                    Registros: {view.totals.registros} · valor {fmtCents(view.totals.valueCents)} · comissão{" "}
                    {fmtCents(view.totals.commissionCents)} · crédito emitido {fmtCents(view.totals.creditCents)}
                    {view.totals.contestados > 0 ? ` · ${view.totals.contestados} contestado(s)` : ""}
                  </p>
                  {view.weekly.length > 0 && (
                    <p className="mt-1 text-xs text-[var(--dim)]">
                      Fechamento semanal:{" "}
                      {view.weekly
                        .slice(0, 4)
                        .map(
                          (w) =>
                            `${w.weekKey}: ${w.registros} registro(s), ${fmtCents(w.valueCents)}, comissão ${fmtCents(w.commissionCents)}, crédito ${fmtCents(w.creditCents)}`,
                        )
                        .join(" · ")}
                    </p>
                  )}
                  <div className="mt-2 flex flex-wrap items-end gap-2">
                    <Field label="Comissão (%)">
                      <input
                        className={inputCls}
                        type="text"
                        inputMode="decimal"
                        value={commissionById[p.id] ?? String(p.commissionPct).replace(".", ",")}
                        onChange={(e) => setCommissionById((prev) => ({ ...prev, [p.id]: e.target.value }))}
                      />
                    </Field>
                    <GhostButton
                      onClick={() =>
                        setPartner.mutate({
                          partnerId: p.id,
                          commissionPct: Number((commissionById[p.id] ?? "").replace(",", ".")),
                        })
                      }
                      disabled={setPartner.isPending || !(commissionById[p.id] ?? "").trim()}
                    >
                      Salvar comissão
                    </GhostButton>
                    <GhostButton
                      onClick={() => setPartner.mutate({ partnerId: p.id, active: !p.active })}
                      disabled={setPartner.isPending}
                    >
                      {p.active ? "Desativar" : "Ativar"}
                    </GhostButton>
                  </div>
                </div>
              );
            })}
          </div>

          {d.weeklyClosings.length > 0 && (
            <div className="mt-4">
              <h4 className="mb-2 font-semibold">Fechamento semanal por parceiro (lote semanal)</h4>
              <div className="overflow-x-auto rounded-[10px] border border-[var(--border)]">
                <table className="w-full min-w-[640px] text-left text-sm">
                  <thead>
                    <tr className="bg-[var(--surface-2)] text-[var(--dim)]">
                      <th className="px-3 py-2 font-medium">Semana</th>
                      <th className="px-3 py-2 font-medium">Casa</th>
                      <th className="px-3 py-2 font-medium">Registros</th>
                      <th className="px-3 py-2 font-medium">Valor</th>
                      <th className="px-3 py-2 font-medium">Comissão</th>
                      <th className="px-3 py-2 font-medium">Crédito</th>
                      <th className="px-3 py-2 font-medium">Contestados</th>
                    </tr>
                  </thead>
                  <tbody>
                    {d.weeklyClosings.map((w) => (
                      <tr key={`${w.partnerId}:${w.weekKey}`} className="border-t border-[var(--border)]">
                        <td className="px-3 py-2 font-medium">{w.weekKey}</td>
                        <td className="px-3 py-2">
                          {w.itemName}
                          {w.destName ? ` · ${w.destName}` : ""}
                        </td>
                        <td className="px-3 py-2">{w.registros}</td>
                        <td className="px-3 py-2">{fmtCents(w.valueCents)}</td>
                        <td className="px-3 py-2">{fmtCents(w.commissionCents)}</td>
                        <td className="px-3 py-2">{fmtCents(w.creditCents)}</td>
                        <td className="px-3 py-2">{w.contestados}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-2 text-xs text-[var(--dim)]">
                Esta é a visão do fechamento para a notificação de demanda em lote semanal. O envio automático entra
                numa fase seguinte — por enquanto, nada sai daqui sozinho.
              </p>
            </div>
          )}

          {d.contested.length > 0 && (
            <div className="mt-4">
              <h4 className="mb-2 font-semibold">Registros contestados pelo cliente</h4>
              <ul className="space-y-2">
                {d.contested.map((c) => (
                  <li key={c.recordId} className="rounded-[10px] border border-[var(--border)] p-3 text-sm">
                    <p>
                      <strong>{c.code}</strong> · {c.itemName}
                      {c.clientFirstName ? ` · ${c.clientFirstName}` : ""} · registrado{" "}
                      {fmtCents(c.valueCents)}
                      {c.clientClaimedValueCents !== null
                        ? ` · cliente diz que pagou ${fmtCents(c.clientClaimedValueCents)}`
                        : ""}
                    </p>
                    {c.clientContestNote && <p className="mt-1 text-[var(--dim)]">“{c.clientContestNote}”</p>}
                    <p className="mt-1 text-xs text-[var(--dim)]">
                      Resolução manual com a casa: contestação não muda valor, comissão nem crédito sozinha.
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </>
      )}
    </div>
  );
}
