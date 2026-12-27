import { useEffect, useState } from "react";
import { probRestanteHoje, sinalDoDia } from "./tempo-sinal";

// ---------------------------------------------------------------------------
// Área do tempo enxuta (decisão de Adelci, 26/12/2026): Hoje com cor e
// palavra, Amanhã, observação do mês (no Radar), kite só onde faz sentido
// e maré só de praia. Fora da tela: grandezas, scores internos, tendências,
// hora a hora e tábua de 7 dias — nada disso aparece para o viajante.
//
// Hoje/Amanhã vêm da previsão física pública do Open-Meteo (sem chave),
// buscada no aparelho na hora da leitura. A probabilidade própria AXIS de
// chuva de amanhã só existe onde o motor foi validado (Touros, Gramado,
// Manaus e São Paulo) e exige o motor rodando com o cenário do dia — sem
// esse serviço no ar, nenhum número AXIS é exibido: mostra-se a previsão
// física, nomeada como previsão física, sem inventar percentual próprio.
// ---------------------------------------------------------------------------

type LocalTempo = { nome: string; lat: number; lon: number; tz: string };

// As quatro localidades onde o motor de chuva foi validado fora da amostra
// (walk-forward 2021–2025, ~/workspace/axis-tempo/localidades-resultados.md).
const LOCAIS: LocalTempo[] = [
  { nome: "Touros/RN", lat: -5.2, lon: -35.46, tz: "America/Fortaleza" },
  { nome: "Gramado/RS", lat: -29.38, lon: -50.87, tz: "America/Sao_Paulo" },
  { nome: "Manaus/AM", lat: -3.12, lon: -60.02, tz: "America/Manaus" },
  { nome: "São Paulo/SP", lat: -23.55, lon: -46.63, tz: "America/Sao_Paulo" },
];

type DiaPrevisao = { probChuva: number | null; chuvaMm: number | null; tMax: number | null; tMin: number | null; restante?: boolean };

// Cor + palavra do dia: critério único em tempo-sinal.ts (verde até
// 40%, amarelo 40–65%, vermelho acima de 65%), igual ao painel.

function usePrevisao(local: LocalTempo) {
  const [dias, setDias] = useState<DiaPrevisao[] | null>(null);
  const [falhou, setFalhou] = useState(false);
  useEffect(() => {
    let vivo = true;
    setDias(null);
    setFalhou(false);
    const url =
      `https://api.open-meteo.com/v1/forecast?latitude=${local.lat}&longitude=${local.lon}` +
      `&daily=precipitation_probability_max,precipitation_sum,temperature_2m_max,temperature_2m_min` +
      `&hourly=precipitation_probability` +
      `&timezone=${encodeURIComponent(local.tz)}&forecast_days=2`;
    fetch(url)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((j) => {
        if (!vivo) return;
        const d = j?.daily ?? {};
        const linha = (i: number): DiaPrevisao => ({
          probChuva: typeof d.precipitation_probability_max?.[i] === "number" ? d.precipitation_probability_max[i] : null,
          chuvaMm: typeof d.precipitation_sum?.[i] === "number" ? d.precipitation_sum[i] : null,
          tMax: typeof d.temperature_2m_max?.[i] === "number" ? Math.round(d.temperature_2m_max[i]) : null,
          tMin: typeof d.temperature_2m_min?.[i] === "number" ? Math.round(d.temperature_2m_min[i]) : null,
        });
        const hoje = linha(0);
        // Hoje = restante do dia (hora atual do destino para frente);
        // sem hourly, cai para o máximo do dia.
        const restante = probRestanteHoje(j?.hourly?.time, j?.hourly?.precipitation_probability, j?.utc_offset_seconds);
        if (restante !== null) { hoje.probChuva = restante; hoje.restante = true; }
        setDias([hoje, linha(1)]);
      })
      .catch(() => vivo && setFalhou(true));
    return () => {
      vivo = false;
    };
  }, [local]);
  return { dias, falhou };
}

function CartaoLocal({ local }: { local: LocalTempo }) {
  const { dias, falhou } = usePrevisao(local);
  const hoje = dias?.[0];
  const amanha = dias?.[1];
  const sinal = sinalDoDia(hoje?.probChuva ?? null);
  return (
    <div className="rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-4">
      <p className="font-semibold text-[var(--text)]">{local.nome}</p>
      {falhou ? (
        <p className="mt-2 text-sm text-[var(--dim)]">Previsão indisponível agora — tente de novo em instantes.</p>
      ) : !dias ? (
        <p className="mt-2 text-sm text-[var(--dim)]">Lendo a previsão…</p>
      ) : (
        <>
          <p className="mt-2 flex items-center gap-2 text-sm text-[var(--text)]">
            <span
              aria-hidden
              className="inline-block h-3 w-3 shrink-0 rounded-full"
              style={{ backgroundColor: sinal?.cor ?? "var(--dim)" }}
            />
            <span>
              <strong>Hoje:</strong> {sinal ? `${sinal.palavra}${hoje?.probChuva != null ? ` · ${hoje.probChuva}% de chance de chuva${hoje?.restante ? " no restante do dia" : " (máximo do dia)"}` : ""}` : "sem leitura"}
              {hoje?.tMin !== null && hoje?.tMax !== null && hoje ? ` · ${hoje.tMin}–${hoje.tMax} °C` : ""}
            </span>
          </p>
          <p className="mt-1 flex items-center gap-2 text-sm text-[var(--text)]">
            <span
              aria-hidden
              className="inline-block h-3 w-3 shrink-0 rounded-full"
              style={{ backgroundColor: sinalDoDia(amanha?.probChuva ?? null)?.cor ?? "var(--dim)" }}
            />
            <span>
            <strong>Amanhã:</strong>{" "}
            {amanha?.probChuva !== null && amanha
              ? `${sinalDoDia(amanha.probChuva)?.palavra ?? ""} · ${amanha.probChuva}% de chance de chuva (previsão física)`
              : "sem leitura"}
            {amanha?.tMin !== null && amanha?.tMax !== null && amanha ? ` · ${amanha.tMin}–${amanha.tMax} °C` : ""}
            </span>
          </p>
        </>
      )}
    </div>
  );
}

// Kite só onde faz sentido: praias do teste do motor (26/12/2026), com a
// fração histórica de dias bons do mês (vento 22–42 km/h na janela do dia,
// ERA5 2016–2025). Probabilidade própria de amanhã só nas praias onde o
// modelo venceu a climatologia — e ela também espera o motor no ar; aqui
// entra só o histórico do mês, nomeado como histórico. Fernando de Noronha
// lidera o vento na triagem, mas a praticabilidade não foi verificada
// (área protegida) e ela fica fora.
type PraiaKite = { nome: string; diasBonsMes: number[] }; // jan..dez, %

const KITE: PraiaKite[] = [
  { nome: "Galinhos/RN", diasBonsMes: [20.5, 10.0, 3.8, 5.0, 9.7, 22.8, 41.1, 50.5, 57.2, 54.3, 53.1, 35.3] },
  { nome: "Canoa Quebrada/CE", diasBonsMes: [21.3, 14.5, 1.6, 1.1, 1.6, 5.8, 23.4, 47.6, 45.8, 57.8, 46.4, 38.9] },
  { nome: "Arraial do Cabo/RJ", diasBonsMes: [43.1, 40.4, 32.0, 33.1, 33.1, 33.6, 41.1, 46.8, 38.3, 39.5, 33.6, 35.9] },
  { nome: "São Miguel do Gostoso/RN", diasBonsMes: [18.3, 16.5, 7.5, 6.4, 17.2, 17.2, 22.0, 17.7, 10.3, 11.0, 21.1, 27.1] },
  { nome: "Carnaubinha e Perobas (Touros/RN)", diasBonsMes: [12.4, 13.6, 9.1, 9.7, 17.2, 18.9, 15.6, 16.4, 12.5, 13.2, 20.3, 24.4] },
  { nome: "Maracajaú/RN", diasBonsMes: [9.2, 6.5, 3.8, 5.0, 10.2, 13.3, 15.9, 15.3, 14.2, 16.7, 16.4, 20.0] },
  { nome: "José Ignacio (UY)", diasBonsMes: [18.1, 13.6, 10.2, 13.6, 12.9, 13.9, 15.3, 15.3, 18.3, 20.4, 19.7, 17.0] },
  { nome: "Cumbuco/CE", diasBonsMes: [12.9, 7.4, 1.1, 1.9, 4.0, 12.5, 24.7, 32.5, 22.2, 18.8, 23.6, 20.5] },
  { nome: "Jericoacoara/CE", diasBonsMes: [12.4, 3.5, 0.3, 0.6, 0.3, 2.8, 15.9, 33.6, 27.8, 21.0, 24.4, 21.4] },
  { nome: "Laguna/SC", diasBonsMes: [11.9, 13.9, 16.9, 16.7, 18.3, 14.4, 19.9, 19.6, 13.3, 13.7, 12.5, 14.8] },
];

const MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];

function KiteMes() {
  const mes = new Date().getMonth();
  const linhas = KITE.map((p) => ({ nome: p.nome, pct: p.diasBonsMes[mes] ?? 0 })).sort((a, b) => b.pct - a.pct);
  return (
    <div className="mt-6 rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-5">
      <h3 className="font-display text-lg font-semibold text-[var(--text)]">Kite em {MESES[mes]}: onde o vento costuma ajudar</h3>
      <p className="mt-2 text-sm leading-relaxed text-[var(--text)]">
        Dias bons de kite no histórico de {MESES[mes]} (vento de 22 a 42 km/h na janela do dia, 2016–2025). É o
        costume do mês, não a previsão de amanhã — perto do dia, confira o vento da praia.
      </p>
      <ul className="mt-3 grid grid-cols-1 gap-x-6 sm:grid-cols-2">
        {linhas.map((l) => (
          <li key={l.nome} className="flex items-baseline justify-between gap-3 border-b border-[var(--border)] py-1.5 text-sm">
            <span className="font-medium text-[var(--text)]">{l.nome}</span>
            <span className="shrink-0 text-[var(--dim)]">
              {l.pct.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}% dos dias
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Maré só de praia: a próxima baixa seca dos parrachos pela tábua da DHN
// (Porto de Natal), das melhores semanas já levantadas. Sem tábua de
// 7 dias e sem inventar horário fora do levantamento: passou a última
// data levantada, a linha some até o próximo levantamento.
const BAIXAS_PARRAXOS: { data: string; detalhe: string }[] = [
  { data: "2027-01-23", detalhe: "23 de janeiro, maré baixa de 0,13 m às 10h51" },
  { data: "2027-02-22", detalhe: "22 de fevereiro, maré baixa de 0,07 m às 11h12 — a mais seca deste verão" },
  { data: "2027-03-22", detalhe: "22 de março, maré baixa de 0,10 m às 10h08" },
  { data: "2027-03-23", detalhe: "23 de março, maré baixa de 0,10 m às 10h47" },
];

function MareParrachos() {
  const hoje = new Date();
  const hojeStr = `${hoje.getFullYear()}-${String(hoje.getMonth() + 1).padStart(2, "0")}-${String(hoje.getDate()).padStart(2, "0")}`;
  const proxima = BAIXAS_PARRAXOS.find((b) => b.data >= hojeStr);
  if (!proxima) return null;
  return (
    <div className="mt-6 rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-5">
      <h3 className="font-display text-lg font-semibold text-[var(--text)]">Maré dos parrachos</h3>
      <p className="mt-2 text-sm leading-relaxed text-[var(--text)]">
        Piscina natural em alto-mar só existe na <strong>maré baixa</strong> — faça o passeio com baixa de até{" "}
        <strong>0,5 m</strong>. Próxima baixa seca: <strong>{proxima.detalhe}</strong> (tábua da DHN/Marinha, Porto
        de Natal, referência dos parrachos do litoral norte potiguar). Confirme a saída com a operadora na véspera.
      </p>
    </div>
  );
}

export function TempoArea() {
  return (
    <div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {LOCAIS.map((l) => (
          <CartaoLocal key={l.nome} local={l} />
        ))}
      </div>
      <p className="mt-3 text-xs text-[var(--dim)]">
        Hoje e amanhã pela previsão física pública do Open-Meteo, lida na hora. A leitura própria da Axis Viaje entra
        nestes lugares quando o motor estiver no ar — até lá, nenhum percentual nosso é mostrado.
      </p>
      <KiteMes />
      <MareParrachos />
    </div>
  );
}
