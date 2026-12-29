import { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "./api";
import {
  Field,
  GhostButton,
  GoldButton,
  SectionTitle,
  fmtCents,
  fmtDateTime,
  inputCls,
  parseMoneyInput,
} from "./ui";

// Área do Parceiro, fase 1 (decisão de Adelci, 29/12/2026 18:08): rota
// discreta #/parceiro, sem entrada pública — o link vai direto para a
// casa parceira, com o login (e-mail + senha) criado pelo proprietário
// na Área do Proprietário. A casa vê SOMENTE a própria ficha: demanda
// agregada, sem dado pessoal (primeiro nome + código só nos registros
// que ela lançou), registra a apresentação do voucher (código + valor)
// e acompanha comissão, crédito do cliente e fechamento semanal.

const PARTNER_TOKEN_KEY = "axis_partner_token";

function getPartnerToken(): string | null {
  try {
    return localStorage.getItem(PARTNER_TOKEN_KEY);
  } catch {
    return null;
  }
}

function setPartnerToken(token: string | null) {
  try {
    if (token) localStorage.setItem(PARTNER_TOKEN_KEY, token);
    else localStorage.removeItem(PARTNER_TOKEN_KEY);
  } catch {
    /* armazenamento indisponível */
  }
}

const STATUS_LABEL: Record<string, string> = {
  registrado: "Registrado",
  contestado: "Contestado pelo cliente",
  confirmado: "Confirmado",
};

export function PartnerSection({ onClose }: { onClose?: () => void }) {
  const queryClient = useQueryClient();
  const [token, setToken] = useState<string | null>(() => getPartnerToken());
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);
  const [code, setCode] = useState("");
  const [value, setValue] = useState("");
  const [houseDiscount, setHouseDiscount] = useState(false);
  const [registerMsg, setRegisterMsg] = useState<string | null>(null);

  const panel = useQuery({
    queryKey: ["partnerPanel", token],
    queryFn: () => api.partnerPanel({ token: token ?? "" }),
    enabled: token !== null,
  });
  const data = panel.data?.ok ? panel.data : null;

  // Sessão vencida/revogada: volta para o login sem prender a casa num
  // painel vazio.
  useEffect(() => {
    if (token && panel.data && !panel.data.ok) {
      setPartnerToken(null);
      setToken(null);
      setLoginError(panel.data.error ?? "Sessão expirada. Entre de novo.");
    }
  }, [token, panel.data]);

  const login = useMutation({
    mutationFn: () => api.partnerLogin({ email: email.trim(), password }),
    onSuccess: (res) => {
      if (!res.ok || !res.token) {
        setLoginError(res.error ?? "E-mail ou senha não conferem.");
        return;
      }
      setLoginError(null);
      setPassword("");
      setPartnerToken(res.token);
      setToken(res.token);
    },
    onError: () => setLoginError("Não foi possível entrar agora. Confira a conexão e tente de novo."),
  });

  const register = useMutation({
    mutationFn: () =>
      api.partnerRegisterVoucher({
        token: token ?? "",
        code: code.trim().toUpperCase(),
        value: parseMoneyInput(value),
        houseDiscountApplied: houseDiscount,
      }),
    onSuccess: (res) => {
      if (!res.ok || !res.record) {
        setRegisterMsg(res.error ?? "Não foi possível registrar este voucher.");
        return;
      }
      const creditTxt =
        res.creditCents > 0
          ? ` Crédito Axis de ${fmtCents(res.creditCents)} emitido para o cliente.`
          : " Sem crédito Axis neste registro.";
      setRegisterMsg(
        `Voucher ${res.record.code} registrado: ${fmtCents(res.record.valueCents)} · comissão Axis de ${fmtCents(res.commissionCents)}.${creditTxt}${res.warning ? ` ${res.warning}` : ""} O cliente tem 48h para contestar o valor; sem contestação, o registro fica confirmado.`,
      );
      setCode("");
      setValue("");
      setHouseDiscount(false);
      void queryClient.invalidateQueries({ queryKey: ["partnerPanel", token] });
    },
    onError: () => setRegisterMsg("Não foi possível registrar agora. Confira a conexão e tente de novo."),
  });

  const logout = () => {
    if (token) void api.partnerLogout({ token }).catch(() => undefined);
    setPartnerToken(null);
    setToken(null);
    queryClient.removeQueries({ queryKey: ["partnerPanel"] });
  };

  if (!token || !data) {
    return (
      <section className="rounded-[var(--radius)] border border-[var(--accent)] bg-[var(--surface)] p-5">
        <SectionTitle sub="Acesso da casa parceira, com o login que a Axis Viaje criou para a sua ficha. Aqui você vê só a demanda da sua casa e registra os vouchers apresentados pelos clientes.">
          Área do Parceiro
        </SectionTitle>
        {token && panel.isLoading ? (
          <p className="text-sm text-[var(--dim)]">Carregando o painel da sua casa…</p>
        ) : (
          <form
            className="max-w-sm"
            onSubmit={(e) => {
              e.preventDefault();
              login.mutate();
            }}
          >
            <div className="grid gap-3">
              <Field label="E-mail da casa">
                <input
                  className={inputCls}
                  type="email"
                  autoComplete="username"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="voce@sua-casa.com.br"
                />
              </Field>
              <Field label="Senha">
                <input
                  className={inputCls}
                  type="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </Field>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <GoldButton type="submit" disabled={login.isPending || !email.trim() || !password}>
                Entrar
              </GoldButton>
              {onClose && <GhostButton onClick={onClose}>Fechar</GhostButton>}
            </div>
            {loginError && (
              <p role="alert" className="mt-3 text-sm text-[var(--bad)]">
                {loginError}
              </p>
            )}
            <p className="mt-3 text-xs leading-relaxed text-[var(--dim)]">
              Ainda não tem login? A Área do Parceiro é aberta pela Axis Viaje para cada casa parceira — fale com a
              equipe pelo canal institucional para ativar a sua.
            </p>
          </form>
        )}
      </section>
    );
  }

  const partner = data.partner!;
  const demand = data.demand;
  const ratioPct =
    demand.ratio === null ? null : Math.round(demand.ratio * 1000) / 10;
  const demandCards: Array<[string, string, string]> = [
    ["Vouchers da sua casa", String(demand.vouchers), "códigos gerados para a sua ficha"],
    ["Contatos", String(demand.contatos), "vouchers que viraram contato direto"],
    ["Com cadastro", String(demand.cadastrados), "vouchers de cliente cadastrado"],
    [
      "Pesquisas do destino",
      String(demand.pesquisasDestino),
      partner.destName
        ? `pesquisas em que ${partner.destName} foi o melhor resultado`
        : "pesquisas em que o destino foi o melhor resultado",
    ],
    ["Registros lançados", String(demand.registros), "apresentações que você registrou aqui"],
    [
      "Registros sobre a demanda",
      ratioPct === null ? "—" : `${ratioPct.toLocaleString("pt-BR")}%`,
      demand.ratio === null
        ? "ainda sem demanda para comparar"
        : "registros divididos pelos contatos (ou vouchers, sem contato)",
    ],
  ];

  return (
    <section className="rounded-[var(--radius)] border border-[var(--accent)] bg-[var(--surface)] p-5">
      <SectionTitle
        sub={`${partner.itemName}${partner.destName ? ` · ${partner.destName}` : ""} — demanda agregada só da sua casa, sem dados pessoais dos clientes. Comissão Axis de ${partner.commissionPct.toLocaleString("pt-BR")}% sobre o valor registrado.`}
      >
        Área do Parceiro
      </SectionTitle>

      <div className="mb-6 flex flex-wrap gap-2">
        <GhostButton onClick={logout}>Sair</GhostButton>
        {onClose && <GhostButton onClick={onClose}>Fechar</GhostButton>}
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {demandCards.map(([label, valueText, hint]) => (
          <div key={label} className="rounded-[10px] border border-[var(--border)] bg-[var(--surface-2)] p-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-[var(--dim)]">{label}</p>
            <p className="font-display mt-1 text-2xl font-semibold text-[var(--text)]">{valueText}</p>
            <p className="mt-1 text-xs leading-relaxed text-[var(--dim)]">{hint}</p>
          </div>
        ))}
      </div>
      <p className="mt-3 text-xs leading-relaxed text-[var(--dim)]">
        A demanda é agregada: nenhum nome, telefone ou foto de cliente aparece aqui. Nos registros que você lança,
        aparece só o primeiro nome e o código do voucher.
      </p>

      <div className="mt-8 rounded-[10px] border border-[var(--border)] p-4">
        <h3 className="font-display text-xl font-semibold">Registrar apresentação de voucher</h3>
        <p className="mt-1 text-sm text-[var(--dim)]">
          Quando o cliente apresentar o voucher Axis Viaje, digite o código e o valor pago. O registro confirma a
          reserva, lança a comissão de {partner.commissionPct.toLocaleString("pt-BR")}% e emite o crédito Axis de
          4% para o cliente cadastrado — salvo se a sua casa já deu desconto nesta reserva: aí vale a maior
          vantagem e o crédito não acumula.
        </p>
        <form
          className="mt-4 grid gap-3 sm:grid-cols-2"
          onSubmit={(e) => {
            e.preventDefault();
            register.mutate();
          }}
        >
          <Field label="Código do voucher">
            <input
              className={inputCls}
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              placeholder="AXIS-2027-XXXXXX"
              autoComplete="off"
            />
          </Field>
          <Field label="Valor pago pelo cliente (R$)">
            <input
              className={inputCls}
              type="text"
              inputMode="decimal"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="Ex.: 350,00"
            />
          </Field>
          <label className="flex items-start gap-2 text-sm text-[var(--dim)] sm:col-span-2">
            <input
              type="checkbox"
              className="mt-1"
              checked={houseDiscount}
              onChange={(e) => setHouseDiscount(e.target.checked)}
            />
            <span>
              A minha casa já deu desconto nesta reserva. Entendo que vale a maior vantagem: o crédito Axis do
              cliente não acumula com desconto da casa (demanda e comissão contam normalmente).
            </span>
          </label>
          <div className="sm:col-span-2">
            <GoldButton
              type="submit"
              disabled={register.isPending || code.trim().length < 6 || parseMoneyInput(value) <= 0}
            >
              Registrar voucher
            </GoldButton>
            {registerMsg && <p className="mt-3 text-sm text-[var(--dim)]">{registerMsg}</p>}
          </div>
        </form>
      </div>

      <div className="mt-8">
        <h3 className="font-display mb-2 text-xl font-semibold">Fechamento da semana</h3>
        <p className="text-sm text-[var(--dim)]">
          Semana atual ({data.currentWeek.weekKey}):{" "}
          <strong className="text-[var(--text)]">{data.currentWeek.registros} registro(s)</strong> ·{" "}
          {fmtCents(data.currentWeek.valueCents)} em reservas · comissão de{" "}
          {fmtCents(data.currentWeek.commissionCents)} · crédito emitido de {fmtCents(data.currentWeek.creditCents)}
          {data.currentWeek.contestados > 0 ? ` · ${data.currentWeek.contestados} contestado(s)` : ""}.
        </p>
        {data.weekly.length > 1 && (
          <div className="mt-3 overflow-x-auto rounded-[10px] border border-[var(--border)]">
            <table className="w-full min-w-[520px] text-left text-sm">
              <thead>
                <tr className="bg-[var(--surface-2)] text-[var(--dim)]">
                  <th className="px-3 py-2 font-medium">Semana</th>
                  <th className="px-3 py-2 font-medium">Registros</th>
                  <th className="px-3 py-2 font-medium">Valor</th>
                  <th className="px-3 py-2 font-medium">Comissão</th>
                  <th className="px-3 py-2 font-medium">Crédito emitido</th>
                </tr>
              </thead>
              <tbody>
                {data.weekly.map((w) => (
                  <tr key={w.weekKey} className="border-t border-[var(--border)]">
                    <td className="px-3 py-2 font-medium">{w.weekKey}</td>
                    <td className="px-3 py-2">{w.registros}</td>
                    <td className="px-3 py-2">{fmtCents(w.valueCents)}</td>
                    <td className="px-3 py-2">{fmtCents(w.commissionCents)}</td>
                    <td className="px-3 py-2">{fmtCents(w.creditCents)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="mt-8">
        <h3 className="font-display mb-2 text-xl font-semibold">Meus registros</h3>
        {data.records.length === 0 ? (
          <p className="text-sm text-[var(--dim)]">
            Nenhum registro ainda. Quando um cliente apresentar o voucher, registre aqui com código e valor — é esse
            registro que confirma a reserva e gera o crédito dele.
          </p>
        ) : (
          <ul className="space-y-2">
            {data.records.map((r) => (
              <li key={r.id} className="rounded-[10px] border border-[var(--border)] p-3 text-sm">
                <p>
                  <strong>{r.code}</strong>
                  {r.clientFirstName ? <> · {r.clientFirstName}</> : null} · {fmtDateTime(r.createdAt)} ·{" "}
                  <strong>{STATUS_LABEL[r.status] ?? r.status}</strong>
                </p>
                <p className="mt-1 text-[var(--dim)]">
                  Valor {fmtCents(r.valueCents)} · comissão {fmtCents(r.commissionCents)} · crédito do cliente{" "}
                  {fmtCents(r.creditCents)}
                  {r.houseDiscountApplied ? " · desconto da casa aplicado (crédito não acumula)" : ""}
                </p>
                {r.status === "registrado" && (
                  <p className="mt-1 text-xs text-[var(--dim)]">
                    O cliente pode contestar o valor até {fmtDateTime(r.contestDeadlineAt)}; sem contestação, o
                    registro fica confirmado.
                  </p>
                )}
                {r.status === "contestado" && (
                  <p className="mt-1 text-xs text-[var(--dim)]">
                    Cliente contestou
                    {r.clientClaimedValueCents !== null
                      ? `: diz que pagou ${fmtCents(r.clientClaimedValueCents)}`
                      : ""}
                    {r.clientContestNote ? ` — “${r.clientContestNote}”` : ""}. A Axis Viaje resolve com você; o
                    registro não muda sozinho.
                  </p>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
