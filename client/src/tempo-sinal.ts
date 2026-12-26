// Sinal do dia — critério único da área do tempo (correção de 26/12/2026,
// incoerência relatada por Adelci: resumo dizia clima bom e o detalhe
// chuva provável). Mesmo critério do Painel AXIS Tempo:
// verde até 40% (janela boa), amarelo acima de 40 até 65% (atenção),
// vermelho acima de 65% (chuva provável).
//
// Hoje = probabilidade máxima do RESTANTE do dia, da hora atual do
// destino para frente (hourly do Open-Meteo) — hora já passada não
// entra, senão chuva da madrugada pinta o resto do dia. Amanhã =
// probabilidade máxima do dia de amanhã (daily), mesma fonte do detalhe.

export function sinalDoDia(prob: number | null | undefined): { cor: string; palavra: string } | null {
  if (prob == null || !Number.isFinite(prob)) return null;
  if (prob <= 40) return { cor: "#2e9e5b", palavra: "janela boa" };
  if (prob <= 65) return { cor: "#d9a400", palavra: "atenção" };
  return { cor: "#c0392b", palavra: "chuva provável" };
}

// Probabilidade máxima de chuva do restante de hoje no destino.
// hourlyTime/hourlyProb vêm do Open-Meteo com timezone do destino
// (tempos locais "AAAA-MM-DDTHH:MM"); utcOffsetSeconds é o deslocamento
// do destino devolvido na mesma resposta. Sem hourly, devolve null e
// quem chama cai para o máximo do dia.
export function probRestanteHoje(
  hourlyTime: string[] | undefined,
  hourlyProb: (number | null)[] | undefined,
  utcOffsetSeconds: number | undefined,
): number | null {
  if (!hourlyTime?.length || !hourlyProb?.length || utcOffsetSeconds == null) return null;
  const agoraLocal = new Date(Date.now() + utcOffsetSeconds * 1000);
  const hojeLocal = agoraLocal.toISOString().slice(0, 10);
  const horaLocal = agoraLocal.getUTCHours();
  let max: number | null = null;
  for (let i = 0; i < hourlyTime.length; i++) {
    const t = hourlyTime[i]!;
    if (!t.startsWith(hojeLocal)) continue;
    const hora = Number(t.slice(11, 13));
    if (!Number.isFinite(hora) || hora < horaLocal) continue;
    const p = hourlyProb[i];
    if (typeof p === "number" && (max === null || p > max)) max = p;
  }
  return max;
}
