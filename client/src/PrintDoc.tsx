// ---------------------------------------------------------------------------
// PDF do roteiro/curadoria (decisão do proprietário, 16/12/2026): o botão
// "Imprimir / baixar PDF" — no cartão de resultado da pesquisa (logo
// abaixo do total discriminado), na tela do roteiro e na página da
// cidade (Visão geral) — monta um DOCUMENTO LIMPO de impressão com a curadoria
// (destino, as três notas com os motivos, o selo e o total discriminado)
// e, vindo do roteiro, o dia a dia completo com a hospedagem indicada.
// Vindo do roteiro, o documento também imprime a descrição curta de
// cada ficha (hospedagem, passeios e restaurantes — textos reais do
// catálogo, cortados por frases na régua de 2–4 linhas; decisão de
// Adelci, 16/12/2026). O documento da pesquisa NÃO ganha descrições:
// segue enxuto, como referência de custo.
//
// Implementação contida para o PWA: quem quer imprimir despacha um evento
// com um retrato (snapshot) dos dados já exibidos na tela; o
// PrintDocumentHost guarda o retrato, marca o <body> com .axis-printing
// e chama window.print(). O CSS de impressão (theme.css) esconde o app
// inteiro e mostra só o documento — a pessoa salva em PDF ou imprime
// pelo próprio aparelho, sem servidor e sem cadastro (a pesquisa é
// totalmente aberta). Depois do diálogo de impressão, o retrato é
// descartado e a marca sai do <body>.
//
// O documento carimba a data de geração e só traz informação pública:
// nada de score 0–1, modelo ou Área do Proprietário — as notas são as
// três de 0 a 10 que a tela já mostra.

import { useEffect, useState } from "react";
import { AXIS_CONTACT_EMAIL, AXIS_WHATSAPP_DISPLAY, AXIS_WHATSAPP_RECEIVING, fmtBRL, type TripResult } from "./ui";

export const AXIS_PRINT_EVENT = "axis:print-document";

export type AxisPrintItineraryItem = {
  slot: string;
  kind: string;
  title: string;
  subtitle: string;
  // Descrição curta da ficha do item (passeio/restaurante), vinda da
  // resposta do buildItinerary via tela do roteiro. Opcional: roteiros
  // montados por clientes antigos não a trazem — sem texto, sem
  // parágrafo (nada é inventado para preencher).
  desc?: string | null;
  costTxt: string;
  horarioTxt: string | null;
  // Mensagem de registro do item (contato/reserva já feitos na tela) —
  // é onde mora o código do voucher, quando houver.
  record: string | null;
};

export type AxisPrintItinerary = {
  hotel: {
    name: string;
    notaAxis: number | null;
    diariaTxt: string;
    whats: string | null;
    tel: string | null;
    site: string | null;
    reserva: string | null;
    // Descrição curta da ficha da casa (`pq` público do cartão).
    // Opcional pelo mesmo motivo do desc do item.
    desc?: string | null;
  } | null;
  // Registro da hospedagem (com o código do voucher, quando a pessoa já
  // registrou o contato na tela).
  hotelRecord: string | null;
  nights: number;
  people: number;
  startDate: string;
  days: {
    day: number;
    dateLabel: string | null;
    costTxt: string;
    items: AxisPrintItineraryItem[];
  }[];
  total: number;
  totalLabel: string;
  hasAnyPrice: boolean;
  hasUnknownCost: boolean;
  notes: string[];
  fechamento: {
    lines: { label: string; value: string }[];
    totalViagem: number;
    pesquisaTotal: number;
    diferencaTxt: string;
    causas: string[];
  } | null;
};

export type AxisPrintDestino = {
  // Destaques públicos do destino (nome + Nota AXIS), montados com os
  // dados que a página da cidade já carregou quando o botão é tocado —
  // hoje, as hospedagens mais bem avaliadas (a lista da aba Hospedagem
  // já vem ranqueada pela Nota AXIS). Passeios e restaurantes NÃO entram:
  // as listas deles são buscadas dentro dos componentes das próprias
  // abas e não estão em mãos na Visão geral sem nova chamada ao servidor.
  hospedagem: { name: string; notaAxis: number | null }[];
};

export type AxisPrintPayload = {
  // Resultado da pesquisa que originou o documento; null só no caso
  // (defensivo) de um roteiro reaberto sem o contexto da pesquisa.
  result: TripResult | null;
  destName: string;
  foodMode: "restaurantes" | "lanches";
  avaliadoLabel: string | null;
  itinerary: AxisPrintItinerary | null;
  // Folha de curadoria do destino (botão da página da cidade): quando
  // presente, o documento ganha a seção de destaques do destino.
  destino?: AxisPrintDestino | null;
};

/** Pede a impressão do documento com este retrato dos dados da tela. */
export function requestAxisPrint(payload: AxisPrintPayload): void {
  window.dispatchEvent(new CustomEvent<AxisPrintPayload>(AXIS_PRINT_EVENT, { detail: payload }));
}

/** Retrato para o botão do cartão de resultado: a curadoria, sem roteiro. */
export function curadoriaPrintPayload(
  result: TripResult,
  foodMode: "restaurantes" | "lanches",
  avaliadoLabel: string | null,
  destino?: AxisPrintDestino | null,
): AxisPrintPayload {
  return { result, destName: result.name, foodMode, avaliadoLabel, itinerary: null, destino: destino ?? null };
}

function fmtNota(v: number): string {
  return v.toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
}

// Régua do papel para a descrição da ficha (decisão de Adelci,
// 16/12/2026): o texto entra CURTO — de 2 a 4 linhas do documento.
// Quem cabe vai inteiro; quem passa é cortado por FRASES COMPLETAS,
// sem reescrever nada; só quando nem a primeira frase cabe é que ela
// é cortada na última palavra inteira, com reticências.
function textoCurto(texto: string, max = 340): string {
  const limpo = texto.replace(/\s+/g, " ").trim();
  if (limpo.length <= max) return limpo;
  const frases = limpo.split(/(?<=[.!?])\s+/);
  let out = "";
  for (const f of frases) {
    const cand = out ? `${out} ${f}` : f;
    if (cand.length > max) break;
    out = cand;
  }
  if (out) return `${out} …`;
  const corte = limpo.slice(0, max - 1);
  const ultimoEspaco = corte.lastIndexOf(" ");
  return `${(ultimoEspaco > 0 ? corte.slice(0, ultimoEspaco) : corte).trimEnd()}…`;
}

function sealLabel(result: TripResult): string | null {
  if (result.redirect) return "FORA DA VOCAÇÃO — SEM SELO";
  if (!result.status) return null;
  return result.status === "APROVADO"
    ? "APROVADO"
    : result.status === "ALERTA"
      ? "APROVADO COM RESERVA"
      : "REJEITADO";
}

function modeLabel(mode: string): string {
  return mode === "voo" ? "de avião" : mode === "carro" ? "de carro" : "de carro elétrico";
}

/** Hospeda o documento de impressão: escuta os pedidos, imprime e limpa. */
export function PrintDocumentHost() {
  const [payload, setPayload] = useState<AxisPrintPayload | null>(null);

  useEffect(() => {
    const onRequest = (e: Event) => {
      setPayload((e as CustomEvent<AxisPrintPayload>).detail);
    };
    window.addEventListener(AXIS_PRINT_EVENT, onRequest);
    return () => window.removeEventListener(AXIS_PRINT_EVENT, onRequest);
  }, []);

  useEffect(() => {
    if (!payload) return;
    document.body.classList.add("axis-printing");
    const timer = window.setTimeout(() => window.print(), 150);
    const clear = () => setPayload(null);
    window.addEventListener("afterprint", clear);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("afterprint", clear);
      document.body.classList.remove("axis-printing");
    };
  }, [payload]);

  if (!payload) return null;
  return <PrintDocument payload={payload} />;
}

function PrintDocument({ payload }: { payload: AxisPrintPayload }) {
  const { result, itinerary } = payload;
  const hoje = new Date().toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" });
  const avaliado =
    payload.avaliadoLabel ??
    result?.avaliadoLabel ??
    (result?.vocacao && result.motivacaoAvaliada === result.vocacao.id ? result.vocacao.label : null);
  const seal = result ? sealLabel(result) : null;

  // Linhas do total discriminado — as mesmas parcelas e os mesmos textos
  // do CostBreakdown da tela (parcelas DO GRUPO; total do grupo e por
  // pessoa), remontadas no formato limpo do documento.
  const breakdown: { label: string; value: string; strong?: boolean }[] = [];
  if (result) {
    breakdown.push(
      result.mode === "voo"
        ? { label: "Voo", value: "preço oficial no bloco Voos — fora do total" }
        : { label: "Deslocamento", value: fmtBRL(result.transpGrupo) },
    );
    breakdown.push({
      label: "Hospedagem",
      value: result.hospInfo === "sob-consulta" ? "sob consulta — fora do total" : fmtBRL(result.hospGrupo),
    });
    breakdown.push({
      label: payload.foodMode === "lanches" ? "Alimentação: lanches e padaria (estimativa)" : "Alimentação (restaurantes)",
      value: fmtBRL(result.alimGrupo),
    });
    breakdown.push({
      label:
        result.passeiosInfo === "incluidos" && result.passeiosNome
          ? `Passeio incluído: ${result.passeiosNome}`
          : "Passeios",
      value:
        result.passeiosInfo === "incluidos"
          ? result.passeiosGrupo === 0
            ? "grátis"
            : fmtBRL(result.passeiosGrupo)
          : result.passeiosInfo === "nao-incluidos"
            ? "não incluídos"
            : "sob consulta — fora do total",
    });
    breakdown.push({ label: "Taxas do destino", value: fmtBRL(result.taxasGrupo) });
    breakdown.push({
      label: result.people > 1 ? `Total estimado para ${result.people} pessoas` : "Total estimado",
      value: fmtBRL(result.custoGrupo),
      strong: true,
    });
    if (result.people > 1) {
      breakdown.push({ label: "Total estimado por pessoa", value: fmtBRL(result.custo), strong: true });
    }
  }

  return (
    <div className="axis-print-doc" aria-hidden="true">
      <header className="ap-head">
        <p className="ap-brand">AXIS VIAJE</p>
        <p className="ap-brandsub">Curadoria de viagem — avaliação, custos e roteiro dia a dia</p>
        <h1 className="ap-title">{payload.destName}</h1>
        {result && <p className="ap-sub">{result.microLabel}</p>}
        {result && (
          <p className="ap-meta">
            {avaliado ? <>Avaliado para {avaliado} · </> : null}
            {result.people} {result.people === 1 ? "pessoa" : "pessoas"} · {modeLabel(result.mode)} · ~
            {result.tempo.toLocaleString("pt-BR")}h porta a porta
          </p>
        )}
        {!result && itinerary && (
          <p className="ap-meta">
            Roteiro de {itinerary.nights} {itinerary.nights === 1 ? "diária" : "diárias"} · {itinerary.people}{" "}
            {itinerary.people === 1 ? "pessoa" : "pessoas"}
            {itinerary.startDate
              ? ` · a partir de ${itinerary.startDate.split("-").reverse().join("/")}`
              : ""}
          </p>
        )}
        {seal && <p className="ap-seal">{seal}</p>}
        {result?.redirect && <p className="ap-note">{result.redirect.text}</p>}
      </header>

      {result && (
        <section className="ap-section">
          <h2 className="ap-h2">As notas</h2>
          <div className="ap-notes">
            <p>
              Nota do Mercado:{" "}
              <strong>{result.notaMercado !== null ? fmtNota(result.notaMercado) : "em coleta"}</strong>
            </p>
            <p>
              Nota do Destino:{" "}
              <strong>{result.notaDestino !== null ? fmtNota(result.notaDestino) : "em coleta"}</strong>
            </p>
            <p>
              Nota da sua viagem: <strong>{fmtNota(result.iamx * 10)}</strong>
            </p>
            {result.coVocacao && (
              <p>
                Nota do Destino na co-vocação ({result.coVocacao.label}):{" "}
                <strong>{result.coVocacao.nota !== null ? fmtNota(result.coVocacao.nota) : "em coleta"}</strong>
              </p>
            )}
          </div>
          <h3 className="ap-h3">Os motivos</h3>
          <ul className="ap-list">
            {result.reasons.map((r) => (
              <li key={r.text}>
                {r.kind === "negativo" ? "▼" : r.kind === "positivo" ? "▲" : "•"} {r.text}
              </li>
            ))}
          </ul>
        </section>
      )}

      {result && (
        <section className="ap-section">
          <h2 className="ap-h2">Total estimado da viagem</h2>
          <div className="ap-table">
            {breakdown.map((l) => (
              <div key={l.label} className={`ap-row${l.strong ? " ap-row-strong" : ""}`}>
                <span>{l.label}</span>
                <span>{l.value}</span>
              </div>
            ))}
          </div>
          {result.hospGrupoAviso && (
            <p className="ap-note">
              A hospedagem foi calculada para 2 pessoas (1 quarto). Viajando em {result.people} pessoas,
              confirme o valor da hospedagem de todo o grupo direto com o hotel: quartos triplos ou
              quádruplos podem sair mais baratos do que dois quartos duplos.
            </p>
          )}
        </section>
      )}

      {payload.destino && payload.destino.hospedagem.length > 0 && (
        <section className="ap-section">
          <h2 className="ap-h2">Destaques de hospedagem em {payload.destName}</h2>
          <div className="ap-table">
            {payload.destino.hospedagem.map((h) => (
              <div key={h.name} className="ap-row">
                <span>{h.name}</span>
                <span>{h.notaAxis !== null ? `Nota AXIS ${fmtNota(h.notaAxis)}` : "Nota AXIS em coleta"}</span>
              </div>
            ))}
          </div>
          <p className="ap-note">
            As hospedagens mais bem avaliadas de {payload.destName} na curadoria da Axis Viaje, pela Nota
            AXIS de cada casa. A lista completa, com fotos e reserva direta, está na página do destino em
            axis-viaje.com.br.
          </p>
        </section>
      )}

      {itinerary && (
        <section className="ap-section">
          <h2 className="ap-h2">
            Roteiro dia a dia — {itinerary.nights} {itinerary.nights === 1 ? "diária" : "diárias"},{" "}
            {itinerary.people} {itinerary.people === 1 ? "pessoa" : "pessoas"}
          </h2>

          {itinerary.hotel && (
            <div className="ap-hotel">
              <p className="ap-kicker">HOSPEDAGEM DO ROTEIRO</p>
              <p className="ap-hotelname">{itinerary.hotel.name}</p>
              <p className="ap-note">
                Nota AXIS {itinerary.hotel.notaAxis !== null ? itinerary.hotel.notaAxis.toFixed(1) : "em coleta"}{" "}
                · {itinerary.hotel.diariaTxt}
              </p>
              {itinerary.hotel.desc && <p className="ap-desc">{textoCurto(itinerary.hotel.desc)}</p>}
              {(itinerary.hotel.whats || itinerary.hotel.tel || itinerary.hotel.site || itinerary.hotel.reserva) && (
                <p className="ap-note">
                  Contato da casa:
                  {itinerary.hotel.whats ? <> WhatsApp {itinerary.hotel.whats}.</> : null}
                  {itinerary.hotel.tel ? <> Telefone {itinerary.hotel.tel}.</> : null}
                  {itinerary.hotel.site ? <> Site: {itinerary.hotel.site}.</> : null}
                  {itinerary.hotel.reserva ? <> Reserva direta: {itinerary.hotel.reserva}.</> : null}
                </p>
              )}
              {itinerary.hotelRecord && <p className="ap-note">{itinerary.hotelRecord}</p>}
            </div>
          )}

          {itinerary.days.map((d) => (
            <div key={d.day} className="ap-day">
              <div className="ap-dayhead">
                <h3 className="ap-h3">
                  Dia {d.day}
                  {d.dateLabel ? ` — ${d.dateLabel}` : ""}
                </h3>
                <span>{d.costTxt}</span>
              </div>
              {d.items.map((item, idx) => (
                <div key={`${d.day}-${idx}`} className="ap-item">
                  <p className="ap-itemhead">
                    {item.slot} · {item.kind}
                  </p>
                  <p className="ap-itemtitle">
                    {item.title} <span className="ap-itemcost">{item.costTxt}</span>
                  </p>
                  <p className="ap-note">{item.subtitle}</p>
                  {item.desc && <p className="ap-desc">{textoCurto(item.desc)}</p>}
                  {item.horarioTxt && <p className="ap-note">Horário de funcionamento: {item.horarioTxt}</p>}
                  {item.record && <p className="ap-note">{item.record}</p>}
                </div>
              ))}
              {d.items.length === 0 && <p className="ap-note">Dia livre, sem itens marcados.</p>}
            </div>
          ))}

          <div className="ap-table">
            <div className="ap-row ap-row-strong">
              <span>
                Total estimado do roteiro ({itinerary.people}{" "}
                {itinerary.people === 1 ? "pessoa" : "pessoas"}, {itinerary.nights}{" "}
                {itinerary.nights === 1 ? "diária" : "diárias"})
              </span>
              <span>{itinerary.totalLabel}</span>
            </div>
          </div>
          {itinerary.hasUnknownCost && itinerary.hasAnyPrice && (
            <p className="ap-note">
              Ressalva: algum item está sem preço publicado (ou a diária está a confirmar) — o total acima não
              inclui esse valor.
            </p>
          )}
          {itinerary.notes.map((n) => (
            <p key={n} className="ap-note">
              {n}
            </p>
          ))}

          {itinerary.fechamento && (
            <>
              <h3 className="ap-h3">Fechamento da viagem</h3>
              <div className="ap-table">
                {itinerary.fechamento.lines.map((l) => (
                  <div key={l.label} className="ap-row">
                    <span>{l.label}</span>
                    <span>{l.value}</span>
                  </div>
                ))}
                <div className="ap-row ap-row-strong">
                  <span>Total da viagem pelo roteiro</span>
                  <span>{fmtBRL(itinerary.fechamento.totalViagem)}</span>
                </div>
                <div className="ap-row">
                  <span>Total que a pesquisa mostrou</span>
                  <span>{fmtBRL(itinerary.fechamento.pesquisaTotal)}</span>
                </div>
              </div>
              <p className="ap-note">{itinerary.fechamento.diferencaTxt}</p>
              {itinerary.fechamento.causas.map((c) => (
                <p key={c} className="ap-note">
                  {c}
                </p>
              ))}
            </>
          )}
        </section>
      )}

      <footer className="ap-foot">
        <p>
          {AXIS_WHATSAPP_RECEIVING
            ? `Dúvidas sobre esta viagem? Fale com a equipe da Axis Viaje no WhatsApp ${AXIS_WHATSAPP_DISPLAY} — atendimento manual da nossa equipe.`
            : `Dúvidas sobre esta viagem? Fale com a equipe da Axis Viaje pelo e-mail ${AXIS_CONTACT_EMAIL} ou no Instagram @axisviaje — atendimento manual da nossa equipe.`}
        </p>
        <p className="ap-stamp">
          Gerado em {hoje} pela Axis Viaje — valores estimados nesta data; confira atualizações em
          axis-viaje.com.br
        </p>
      </footer>
    </div>
  );
}
