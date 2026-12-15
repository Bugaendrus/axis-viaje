// ── MOSSORÓ (RN) — DESTINO NOVO (15/12/2026) ────────────────────────────────
// Base: ~/workspace/axis-travel/dados_rn/base_mossoro.md (consulta
// 15/12/2026), coletada e conferida; carga aprovada por Adelci em
// 15/12/2026 ("pode subir todos eles"). Destino novo `mos`, micro
// `rn-mossoro`. Quem insere no banco vivo é a passagem guardada
// loadMossoroIcapuiV1 em actions.ts (marcador "mossoro_icapui_v1"),
// INSERT-only com dedupe por (destino, nome normalizado), reusando o
// inserter genérico das cargas Argentina/Uruguai; este módulo também
// entra no merge do SEED (banco fresco).
// Regras da coleta (as mesmas das cargas recentes):
// - preço SÓ onde publicado, com fonte e data; sem preço publicado →
//   campo numérico null e "sob consulta" no texto da ficha;
// - nota externa primária = a de MAIOR VOLUME de avaliações, com as
//   demais registradas na ficha (fonteNota/pq), lado a lado, sem média
//   e sem escolha silenciosa; hotéis em escala 0–10 (fontes 0–5
//   convertidas ×2 com a conversão DECLARADA no fonteNota);
//   restaurantes em rExt na escala original 0–5, só com nº de
//   avaliações; passeios em rExt 0–5 idem;
// - WhatsApp SÓ quando a fonte oficial rotula o número como WhatsApp:
//   nesta coleta, só o Lajedo de Soledade (site oficial da FALS) e o
//   WhatsApp do PASSAPORTE Thermas (site oficial do hotel — canal do
//   Passaporte, NÃO da hospedagem: fica na ficha do Planeta Água, com
//   o rótulo declarado). Telefones móveis sem rótulo NÃO viraram
//   WhatsApp em nenhuma ficha;
// - canal de reserva direta SÓ com a URL exata publicada no site
//   oficial (Thermas/HBook, lida no rodapé da home oficial);
// - NENHUMA casa desta carga tem fator de parceiro (nem campo, nem
//   menção): o fator é exclusivo da Bugaendrus (decisão de Adelci,
//   15/12/2026 — as casas do grupo do Siri Paraíso/Thermas/Casa do Mar
//   entram como qualquer outra casa);
// - cardápios: a base NÃO coletou nenhum cardápio com preços —
//   MOS_MENUS fica vazio de propósito.
// Parâmetros do destino (declarados, NÃO são preços ao cliente):
// - hotelDia R$ 358 = MEDIANA das 2 únicas diárias publicadas da base
//   (VillaOeste R$ 319 no motor oficial, 15/12/2026; Thermas R$ 396 em
//   SNAPSHOT do motor HBook — cópia de 31/07/2026; a tentativa de
//   releitura ao vivo em 15/12/2026 retornou a mesma cópia), no
//   precedente de Baía Formosa (mediana declarada das diárias
//   publicadas). A base pedia re-coleta das diárias nos motores das 9
//   casas antes de fixar o parâmetro — segue como pendência
//   (MOS_PENDENCIAS) e o parâmetro deve ser revisto nessa rodada.
// - alimDia R$ 120 = PARÂMETRO no precedente das cargas sem cardápio
//   publicado (AM/AP e RN Litoral Sul) — nenhum cardápio com preços
//   foi lido nesta coleta.
// - nota do destino 8,3 = MÉDIA das notas (0–10) das 7 hospedagens
//   avaliadas da ficha (convenção Argentina/RN Sul): Thermas 9,0 ·
//   VillaOeste 8,6 · ibis 8,4 · Garbos 8,2 · Sabino Palace 7,8 ·
//   Vitória Palace 8,8 · Terra do Sal 7,4 → soma 58,2 ÷ 7 = 8,31.
// - taxas zeradas: NENHUMA taxa municipal de turismo foi localizada
//   em fonte oficial (busca no Diário Oficial e na legislação
//   municipal, 15/12/2026) — registrado como "não localizada", não
//   como inexistência confirmada (precedente Baía Formosa).
// - `snap` AUSENTE de propósito: nenhuma tarifa de voo da origem
//   Fortaleza (FOR) foi lida nesta coleta (não há voo direto FOR/NAT–
//   Mossoró); os fatos de acesso aéreo ficam no snapNote.

import type { SeedDest, SeedEstab, SeedHotel, SeedMedia, SeedMenuItem, SeedTour } from "./seed";

export const MOS_DESTINATIONS: SeedDest[] = [
  {
    id: "mos",
    nome: "Mossoró (RN)",
    micro: "rn-mossoro",
    lat: -5.187778,
    lon: -37.343889,
    busca: "Mossoró",
    hotelDia: 358,
    alimDia: 120,
    taxaFixa: 0,
    taxaDia: 0,
    taxaUnica: 0,
    vooBase: null,
    vooKm: null,
    road: {
      for: { km: 248, h: 3.5 },
      nat: { km: 280, h: 3.75 },
    },
    pop: 0.264577,
    desloc: 2,
    nota: 8.3,
    fit: { descanso: 0.55, praia: 0.35, gastronomia: 0.6, cultura: 0.85, aventura: 0.4, hotel: 0.7, regiao: 0.75 },
    transferH: 0.25,
    snapNote: "Base real coletada em 15/12/2026 (site oficial e motor HBook do Hotel Thermas, Secretaria Municipal de Cultura, FALS/Lajedo de Soledade, Places, TripAdvisor, IBGE) — Mossoró, 2º município do RN (264.577 hab., Censo 2022 IBGE), capital cultural do oeste potiguar: resistência a Lampião (1927), abolição da escravatura em 1883, primeiro voto feminino do Brasil, Mossoró Cidade Junina (junho) e Festa de Santa Luzia (1º a 13 de dezembro). 9 hospedagens (só 2 com diária publicada: VillaOeste R$ 319 no motor oficial e Thermas R$ 396 em snapshot do HBook de 31/07/2026), 10 restaurantes (só 1 com preço publicado) e 9 passeios/atrações (só 1 com preço publicado). PARÂMETROS DO MODELO (não são preços publicados): hotelDia R$ 358 = mediana das 2 diárias publicadas da base, declarada no precedente de Baía Formosa — a base pede re-coleta das diárias nos motores oficiais antes de tratar o parâmetro como firme; alimDia R$ 120 = parâmetro das cargas sem cardápio publicado (AM/AP, RN Sul). FATOS TRAVADOS: NENHUMA taxa municipal de turismo localizada em fonte oficial (Diário Oficial/legislação, 15/12/2026) — taxas zeradas como 'não localizada', não como inexistência. Mossoró NÃO tem orla: a praia é bate-volta (Tibau ~42 km; Areia Branca ~45 km). Distâncias rodoviárias divergem entre fontes (Natal 275–285 km; Fortaleza 237–260 km) — o parâmetro road usa o guia Mil Voos (248 km/3h15–3h40 de Fortaleza; 280 km/3h30–4h de Natal, via BR-304). Aeroporto de Mossoró (MVF) a ~4 km do centro: a Azul RETOMOU a rota Recife–Mossoró em 03/09/2026, 2×/semana (qui e dom, ATR) — a cidade ficou sem voos regulares de mar/2025 a set/2026 e NÃO há voo direto de Fortaleza ou Natal; confirmar a malha vigente antes de prometer voo. Melhor época: junho (Cidade Junina, fim da quadra chuvosa de fev–abr/mai) e dezembro (Santa Luzia); semiárido quente o ano todo (31–35 °C).",
  },
];

// ── HOSPEDAGENS (9) ─────────────────────────────────────────────────────────
export const MOS_HOTELS: Record<string, SeedHotel[]> = {
  mos: [
    {
      nome: "Hotel Thermas",
      tipo: "hotel resort 4★ · águas termais e parque aquático (Planeta Água)",
      diaria: 396,
      nota: 8.88,
      aval: 5950,
      fonteNota: "Places/Google 4,5/5 · 4.131 avaliações → conversão ×2 = 9,0/10 declarada (coleta 15/12/2026). Divergência registrada: TripAdvisor 4,3/5 · 1.819 avaliações (→ 8,6/10; outra página do mesmo site exibe 1.814 — variação de crawl) — lado a lado, sem média; a ficha usa o Places pelo maior volume. ‖ Nota integrada (régua de 15/12/2026): Google 9·4.131 + TripAdvisor 8,6·1.819 = 8,88 · 5.950 avaliações.",
      reserva: "https://hbook.hsystem.com.br/Booking?companyId=6011ab14ab41d41308cb72ab",
      tel: "+55 84 3422-1200",
      email: "contato@hotelthermas.com.br",
      site: "https://www.hotelthermas.com.br/",
      endereco: "Av. Lauro Monte, 2001, Santo Antônio, Mossoró/RN, 59614-000",
      lat: -5.167935,
      lon: -37.352,
      pq: "O resort de águas termais que é, sozinho, um motivo de viagem — a âncora de hospedagem e de passeio do destino: 200 mil m², águas termais naturalmente quentes, Planeta Água incluído na diária, café da manhã incluso, lago com caiaques, 2 restaurantes (incl. o Onsen, japonês), mini-fazenda e quadras; tradição desde 1979, a ~10 min do centro. CANAL DIRETO: o link 'Reservas no HBook' do rodapé do site oficial aponta para o motor HBook/HSystem da casa (href exato como publicado, conferido em 15/12/2026). DIÁRIA: o site oficial NÃO publica tarifa fixa ('valores a consultar', remetendo ao HBook); os R$ 396 são SNAPSHOT do motor oficial — cópia do HBook de 31/07/2026 exibindo 1 diária com café a partir de R$ 396,00 (de R$ 450,00, −12%; demais categorias R$ 435,60, R$ 495,00 e R$ 1.386,00); a tentativa de releitura ao vivo em 15/12/2026 retornou a mesma cópia — reconfirmar no motor antes de tratar como tarifa vigente. Divergências registradas: nº de piscinas 10 (texto do HBook) × 12 — 10 termominerais + 2 de água mineral natural (políticas do HBook); check-in 14h (políticas do HBook) × 15h (listagem do Google); CEP 59614-000 (site oficial/Places) × 59619-705 (HBook). WhatsApp da hospedagem NÃO localizado com rótulo no site oficial — o único número rotulado como WhatsApp no site é o do Passaporte Thermas, (84) 99971-0054, canal do Passaporte (não da reserva de hospedagem), registrado na ficha do Planeta Água."
    },
    {
      nome: "Hotel VillaOeste",
      tipo: "hotel 4★ · urbano, às margens do Rio Mossoró",
      diaria: 319,
      nota: 8.56,
      aval: 1574,
      fonteNota: "Places/Google 4,3/5 · 941 avaliações → conversão ×2 = 8,6/10 declarada (coleta 15/12/2026). Divergências registradas: TripAdvisor 4,0/5 · 322 avaliações (→ 8,0/10) e Hotéis.com/Expedia 9,0/10 · 311 avaliações — lado a lado, sem média; a ficha usa o Places pelo maior volume. ‖ Nota integrada (régua de 15/12/2026): Google 8,6·941 + TripAdvisor 8·322 + Expedia/Hotels.com 9·311 = 8,56 · 1.574 avaliações.",
      tel: "+55 84 3323-0300",
      site: "http://www.villaoeste.com.br/",
      endereco: "Av. Pres. Dutra, 870, Mossoró/RN, 59625-000",
      lat: -5.200734,
      lon: -37.339411,
      pq: "A alternativa urbana ao Thermas: bem avaliada em todas as plataformas, às margens do Rio Mossoró. Diária publicada a partir de R$ 319,00/noite (Premium com Varanda, 2 hóspedes, 10/12/2026, impostos não inclusos) no motor oficial de reservas da casa (Omnibees), consultado em 15/12/2026 — é a única diária firme em motor oficial desta coleta, além do snapshot do Thermas. Divergência de endereço: Places grava Av. Pres. Dutra, 870, CEP 59625-000; KAYAK/Decolar gravam '870 A', CEP 59633-000. WhatsApp não localizado com rótulo em fonte oficial nesta coleta."
    },
    {
      nome: "ibis Mossoró",
      tipo: "hotel econômico de rede (Accor) 3★ · centro",
      nota: 8.47,
      aval: 998,
      fonteNota: "TripAdvisor 4,2/5 · 623 avaliações → conversão ×2 = 8,4/10 declarada (coleta 15/12/2026). Divergência registrada: Places/Google 4,3/5 · 375 avaliações (→ 8,6/10) — lado a lado, sem média; a ficha usa o TripAdvisor pelo maior volume. ‖ Nota integrada (régua de 15/12/2026): TripAdvisor 8,4·623 + Google 8,6·375 = 8,47 · 998 avaliações.",
      tel: "+55 84 3422-6422",
      endereco: "R. Manoel Hemetério, 10, Mossoró/RN, 59631-020",
      lat: -5.196379,
      lon: -37.341945,
      pq: "sob consulta (nenhuma diária lida em motor oficial nesta coleta, 15/12/2026). O padrão ibis conhecido, no centro — a opção previsível para trabalho e passagem. Site: página oficial da unidade na Accor (link via Places). WhatsApp não localizado com rótulo em fonte oficial nesta coleta."
    },
    {
      nome: "Garbos Trade Hotel",
      tipo: "hotel 4★ · executivo/eventos, eixo Av. Lauro Monte",
      nota: 8.5,
      aval: 619,
      fonteNota: "TripAdvisor 4,1/5 · 390 avaliações → conversão ×2 = 8,2/10 declarada (coleta 15/12/2026; outra página do mesmo site exibe 389 — variação de crawl). Divergência registrada: Places/Google 4,5/5 · 229 avaliações (→ 9,0/10) — lado a lado, sem média; a ficha usa o TripAdvisor pelo maior volume. ‖ Nota integrada (régua de 15/12/2026): TripAdvisor 8,2·390 + Google 9·229 = 8,5 · 619 avaliações.",
      tel: "+55 84 3064-1000",
      site: "http://www.hotelgarbos.com.br/",
      endereco: "Av. Lauro Monte, 1301, Mossoró/RN, 59619-000",
      lat: -5.167625,
      lon: -37.349206,
      pq: "sob consulta (nenhuma diária lida em motor oficial nesta coleta, 15/12/2026). Executivo bem avaliado no Places, no mesmo eixo do Thermas (Av. Lauro Monte). WhatsApp não localizado com rótulo em fonte oficial nesta coleta."
    },
    {
      nome: "Hotel Sabino Palace",
      tipo: "hotel 3★ · tradicional da Av. Pres. Dutra",
      nota: 8.2,
      aval: 161,
      fonteNota: "TripAdvisor 3,9/5 · 108 avaliações → conversão ×2 = 7,8/10 declarada (coleta 15/12/2026). Divergência RELEVANTE registrada: Places/Google 4,5/5 · 53 avaliações (→ 9,0/10) — a maior divergência de reputação das hospedagens do destino, lado a lado, sem média; a ficha usa o TripAdvisor pelo maior volume. ‖ Nota integrada (régua de 15/12/2026): TripAdvisor 7,8·108 + Google 9·53 = 8,2 · 161 avaliações.",
      tel: "+55 84 3323-0800",
      site: "http://www.hoteisredesabino.com.br/",
      endereco: "Av. Pres. Dutra, 1744, Mossoró/RN, 59628-000",
      lat: -5.209586,
      lon: -37.333744,
      pq: "sob consulta (nenhuma diária lida em motor oficial nesta coleta, 15/12/2026). Tradicional da Av. Pres. Dutra, com nota alta no Places e nota bem menor no TripAdvisor — conferir a divergência antes de ranquear. WhatsApp não localizado com rótulo em fonte oficial nesta coleta."
    },
    {
      nome: "Vitória Palace Hotel",
      tipo: "hotel · zona oeste (eixo João da Escóssia/Partage)",
      nota: 8.8,
      aval: 231,
      fonteNota: "Places/Google 4,4/5 · 231 avaliações → conversão ×2 = 8,8/10 declarada (coleta 15/12/2026). TripAdvisor sem nota com volume localizada nesta coleta para esta casa.",
      tel: "+55 84 3318-1491",
      site: "https://www.vitoriapalacehotel.com.br/",
      endereco: "Rua Lucas Evangelista de Morais, 1100, Mossoró/RN, 59612-085",
      lat: -5.172797,
      lon: -37.362749,
      pq: "sob consulta (nenhuma diária lida em motor oficial nesta coleta, 15/12/2026). Boa reputação no Places na zona oeste, perto do eixo João da Escóssia/Partage. WhatsApp não localizado com rótulo em fonte oficial nesta coleta."
    },
    {
      nome: "Hotel Terra do Sal",
      tipo: "hotel · zona oeste",
      nota: 7.4,
      aval: 68,
      fonteNota: "Places/Google 3,7/5 · 68 avaliações → conversão ×2 = 7,4/10 declarada (coleta 15/12/2026) — a menor nota do conjunto, registrada sem suavizar.",
      tel: "+55 84 98824-0518",
      site: "https://hotelterradosal.com.br/",
      endereco: "R. Dona Isaura Rosado, 9001, Mossoró/RN, 59612-612",
      lat: -5.172252,
      lon: -37.360433,
      pq: "sob consulta (nenhuma diária lida em motor oficial nesta coleta, 15/12/2026). Entra pelo volume mínimo e pela localização; a nota 3,7/5 pede conferência antes de qualquer destaque. O telefone é número móvel registrado como TELEFONE — não foi rotulado como WhatsApp em fonte oficial nesta coleta."
    },
    {
      nome: "Ruta del Sol",
      tipo: "hotel / bed and breakfast · eixo Pres. Dutra",
      fonteNota: "nenhuma nota com contagem de avaliações capturada nesta coleta (15/12/2026) — Places sem nota para este registro e TripAdvisor sem nota/volume lidos; a ficha entra 'em coleta' de reputação, sem nota.",
      tel: "+55 84 2142-2064",
      endereco: "R. Hermes de Castro Santos, 80, Mossoró/RN, 59625-515",
      lat: -5.1999,
      lon: -37.322331,
      pq: "sob consulta (nenhuma diária lida em motor oficial nesta coleta, 15/12/2026). Opção menor no eixo da Pres. Dutra. Site oficial não encontrado nesta coleta (Places sem link de site); WhatsApp não localizado."
    },
    {
      nome: "Chalés Executivos — Mossoró",
      tipo: "apart-hotel / chalés executivos",
      fonteNota: "nenhuma nota com contagem de avaliações capturada nesta coleta (15/12/2026) — Places sem nota para este registro; a ficha entra 'em coleta' de reputação, sem nota.",
      tel: "+55 84 98846-4869",
      endereco: "R. Bernardino Veras, 28, Mossoró/RN, 59625-614",
      lat: -5.19973,
      lon: -37.322916,
      pq: "sob consulta (nenhuma diária lida em motor oficial nesta coleta, 15/12/2026). Formato chalé/apart para estadas executivas mais longas. Site oficial não encontrado nesta coleta; o telefone é número móvel registrado como TELEFONE — não foi rotulado como WhatsApp em fonte oficial."
    },
  ],
};

// ── RESTAURANTES (10) ───────────────────────────────────────────────────────
export const MOS_ESTABLISHMENTS: Record<string, SeedEstab[]> = {
  mos: [
    {
      nome: "Tábua de Carne — Mossoró",
      tipo: "steakhouse / brasileira · carne de sol e pirão de queijo (assinatura da casa) · Partage Shopping",
      rExt: 4.53,
      nAval: 1142,
      fonteNota: "TripAdvisor 4,6/5 · 724 avaliações (lista de restaurantes do TripAdvisor, 15/12/2026). Divergência registrada: Places/Google 4,4/5 · 418 avaliações — lado a lado, sem média; a ficha usa o TripAdvisor pelo maior volume. Restaurante mantém a escala original 0–5. ‖ Nota integrada (régua de 15/12/2026): TripAdvisor 9,2·724 + Google 8,8·418 = 9,05 · 1.142 avaliações.",
      ticket: 49.9,
      tel: "+55 84 3061-5669",
      site: "https://tabuadecarne.com.br/",
      endereco: "Av. João da Escóssia, 1515, Partage Mossoró, Nova Betânia, Mossoró/RN, 59607-330",
      lat: -5.172276,
      lon: -37.376496,
      horarioTxt: "Seg a Sáb · 11h–22h; Dom · 11h–21h (Places)",
      abreAlmoco: true,
      abreJantar: true,
      pq: "A mesa regional mais famosa da cidade — carne de sol com pirão de queijo dentro do shopping. Preço publicado: rodízio de petiscos a partir de R$ 49,90 por pessoa (página oficial do rodízio, atualizada em 29/05/2025; em Mossoró, às sextas, 18h–22h). Divergência temporal registrada: campanha oficial no Instagram da rede (03/12/2026) exibiu R$ 59,90 por pessoa para a semana de 01–06/12/2026, já encerrada na data da coleta — não tratar nenhum dos dois como 'preço atual' sem confirmar com a casa. À la carte sob consulta. Horário: Places seg–sáb 11h–22h e dom 11h–21h × TripAdvisor todos os dias 11h–22h (divergência de domingo registrada). WhatsApp não localizado com rótulo no site oficial (posts da rede exibem números por unidade em campanhas — não usados para rotular o telefone da ficha)."
    },
    {
      nome: "Restaurante Onsen",
      tipo: "japonesa / contemporânea (sushi, sashimi e pratos quentes) · dentro do Hotel Thermas",
      rExt: 4.9,
      nAval: 871,
      fonteNota: "TripAdvisor 4,9/5 · 871 avaliações (lista de restaurantes do TripAdvisor, 15/12/2026); Places sem nota para este registro nesta coleta. Restaurante mantém a escala original 0–5.",
      tel: "+55 84 99139-0066",
      site: "https://instagram.com/onsenthermas",
      endereco: "Av. Lauro Monte, 2001, Mossoró/RN, 59614-000 (dentro do Hotel Thermas)",
      lat: -5.167124,
      lon: -37.351858,
      horarioTxt: "Todos os dias · 12h–23h (Places)",
      abreAlmoco: true,
      abreJantar: true,
      pq: "sob consulta (sem preço publicado localizado, 15/12/2026). A nota mais alta da cidade no TripAdvisor — o jantar japonês dentro do resort termal. O telefone é número móvel registrado como TELEFONE — não foi rotulado como WhatsApp em fonte oficial nesta coleta."
    },
    {
      nome: "Hachi RoofTop",
      tipo: "contemporânea / rooftop · Av. João da Escóssia",
      fonteNota: "nenhuma nota com contagem de avaliações capturada nesta coleta (15/12/2026) — Places sem nota para este registro; a casa figura entre os melhores de Mossoró nas listas do TripAdvisor consultadas, sem nota/volume lidos ficha a ficha; a ficha entra 'em coleta' de reputação, sem nota.",
      tel: "+55 84 99999-6688",
      site: "https://instagram.com/hachirooftop",
      endereco: "Av. João da Escóssia, 1102, Mossoró/RN, 59607-330",
      lat: -5.182994,
      lon: -37.357786,
      horarioTxt: "Ter a Dom · 11h–15h e 18h–23h (Sex e Sáb até 0h); Seg sem horário no Places",
      abreAlmoco: true,
      abreJantar: true,
      pq: "sob consulta (sem preço publicado localizado, 15/12/2026). O rooftop da cidade: almoço executivo e jantar com vista na João da Escóssia. O telefone é número móvel registrado como TELEFONE — não foi rotulado como WhatsApp em fonte oficial nesta coleta."
    },
    {
      nome: "ZUM Restaurante e Gastrobar",
      tipo: "italiana / contemporânea · gastrobar",
      rExt: 4.9,
      nAval: 230,
      fonteNota: "TripAdvisor 4,9/5 · 230 avaliações (lista de restaurantes do TripAdvisor, 15/12/2026); Places sem nota para este registro nesta coleta. Restaurante mantém a escala original 0–5.",
      tel: "+55 84 99900-0074",
      site: "http://instagram.com/zumrestaurante",
      endereco: "R. Jorn. Jorge Freire, 47, Mossoró/RN, 59607-410",
      lat: -5.183658,
      lon: -37.359535,
      horarioTxt: "11h–15h e 18h–23h (Dom, Seg, Qua a Sáb no Places; Ter sem registro)",
      abreAlmoco: true,
      abreJantar: true,
      pq: "sob consulta (sem preço publicado localizado, 15/12/2026). Gastrobar de nota altíssima no TripAdvisor — o jantar 'de ocasião' de Mossoró. O telefone é número móvel registrado como TELEFONE — não foi rotulado como WhatsApp em fonte oficial nesta coleta."
    },
    {
      nome: "Germano's Restaurante",
      tipo: "brasileira / italiana · famoso pela carne de sol com queijo coalho",
      rExt: 4.8,
      nAval: 186,
      fonteNota: "Places/Google 4,8/5 · 186 avaliações (coleta 15/12/2026). Restaurante mantém a escala original 0–5.",
      tel: "+55 84 3321-7704",
      site: "https://www.instagram.com/germanosrestaurante/",
      endereco: "R. Rodrigues Alves, 1479, Mossoró/RN, 59619-216",
      lat: -5.17691,
      lon: -37.351515,
      horarioTxt: "Ter a Sáb · 11h–22h; Dom · 11h–18h; Seg sem horário (Places)",
      abreAlmoco: true,
      abreJantar: true,
      pq: "sob consulta (sem preço publicado localizado, 15/12/2026). Nota 4,8 no Places com a carne de sol de queijo coalho que os guias locais repetem. Jantar de terça a sábado; domingo só até 18h."
    },
    {
      nome: "Candidu's Restaurante",
      tipo: "brasileira / nordestina (carne de sol, paçoca, feijão verde) · só almoço",
      rExt: 4.38,
      nAval: 505,
      fonteNota: "TripAdvisor 4,3/5 · 290 avaliações (coleta 15/12/2026). Divergência registrada: Places/Google 4,5/5 · 215 avaliações — lado a lado, sem média; a ficha usa o TripAdvisor pelo maior volume. Restaurante mantém a escala original 0–5. ‖ Nota integrada (régua de 15/12/2026): TripAdvisor 8,6·290 + Google 9·215 = 8,77 · 505 avaliações.",
      tel: "+55 84 3314-2580",
      site: "https://xmenu.com.br/pedidos/?loja=19248",
      endereco: "R. Delfim Moreira, s/n, Mossoró/RN, 59615-040",
      lat: -5.175459,
      lon: -37.347502,
      horarioTxt: "Ter a Sex · 11h–15h30; Sáb e Dom · 11h–17h; Seg sem horário (Places)",
      abreAlmoco: true,
      abreJantar: false,
      pq: "sob consulta (a página de pedidos via Places não teve preços lidos nesta coleta, 15/12/2026). O almoço nordestino clássico da cidade — e SÓ almoço, o que muda o roteiro do dia: não entra em slot de jantar."
    },
    {
      nome: "La Goccia Blu",
      tipo: "italiana (massas frescas, risotos, pizzas artesanais) · só jantar · centro",
      rExt: 4.4,
      nAval: 391,
      fonteNota: "Places/Google 4,4/5 · 391 avaliações (coleta 15/12/2026). Restaurante mantém a escala original 0–5.",
      tel: "+55 84 3317-0775",
      endereco: "Av. Rio Branco, 281, Mossoró/RN, 59600-000",
      lat: -5.190875,
      lon: -37.345421,
      horarioTxt: "Ter a Sáb · 18h–0h; Dom · 18h–0h15; Seg sem horário (Places)",
      abreAlmoco: false,
      abreJantar: true,
      pq: "sob consulta (sem preço publicado localizado, 15/12/2026). A italiana do centro, só no jantar — a noite italiana a poucos metros do Corredor Cultural: não entra em slot de almoço. Site oficial não encontrado nesta coleta (Places sem link de site)."
    },
    {
      nome: "Restaurante Trattoria",
      tipo: "italiana clássica / buffet e pizza",
      rExt: 4.2,
      nAval: 1632,
      fonteNota: "Places/Google 4,2/5 · 1.632 avaliações (coleta 15/12/2026) — o maior volume entre os restaurantes desta coleta. Restaurante mantém a escala original 0–5.",
      tel: "+55 84 3312-6591",
      endereco: "R. Francisco Eudes, 87, Mossoró/RN, 59612-030",
      lat: -5.183255,
      lon: -37.356211,
      horarioTxt: "11h–14h e 18h–23h/23h30 nos dias listados (Places)",
      abreAlmoco: true,
      abreJantar: true,
      pq: "sob consulta (sem preço publicado localizado, 15/12/2026). Volume de avaliações que não se ignora: a italiana popular e testada da cidade. Site: página no Facebook indicada pelo Places."
    },
    {
      nome: "Tchê Gourmet",
      tipo: "brasileira / gaúcha — churrasco, cortes nobres, buffet e rodízio",
      rExt: 4.3,
      nAval: 281,
      fonteNota: "Places/Google 4,3/5 · 281 avaliações (coleta 15/12/2026). Restaurante mantém a escala original 0–5.",
      tel: "+55 84 3316-8833",
      site: "https://tcherestaurante.com.br/",
      endereco: "R. Rita Silvana de Moura, 89, Mossoró/RN, 59612-065",
      lat: -5.179702,
      lon: -37.364115,
      horarioTxt: "Seg e Dom · 11h–15h; Ter a Sáb · 11h–15h e 18h–22h (Places)",
      abreAlmoco: true,
      abreJantar: true,
      pq: "sob consulta (site oficial sem preços lidos nesta coleta, 15/12/2026). O churrasco gaúcho de Mossoró, com almoço todos os dias e jantar de terça a sábado. WhatsApp não localizado com rótulo no site oficial consultado."
    },
    {
      nome: "Dona Têca Rooftop",
      tipo: "brasileira / regional (carne de sol, galinha caipira, baião de dois) · rooftop no Partage Shopping",
      fonteNota: "nenhuma nota com contagem de avaliações capturada nesta coleta (15/12/2026) — Places sem nota para este registro; a casa aparece nas listas locais de melhores restaurantes consultadas; a ficha entra 'em coleta' de reputação, sem nota.",
      tel: "+55 84 98119-2552",
      endereco: "Av. João da Escóssia, 1515, Mossoró/RN, 59607-330 (Partage Shopping)",
      lat: -5.183441,
      lon: -37.357866,
      horarioTxt: "11h–22h na maioria dos dias listados (Qua só até 15h no recorte do Places) — confirmar dia a dia",
      abreAlmoco: true,
      abreJantar: true,
      pq: "sob consulta (sem preço publicado localizado, 15/12/2026). O regional em formato rooftop no Partage — ficha mantida com a ressalva de nota pendente. Site oficial não encontrado nesta coleta; o telefone é número móvel registrado como TELEFONE — não foi rotulado como WhatsApp em fonte oficial."
    },
  ],
};

// ── PASSEIOS / ATRAÇÕES (9) ──────────────────────────────────────────────────
export const MOS_TOURS: Record<string, SeedTour[]> = {
  mos: [
    {
      nome: "Planeta Água — Parque Aquático do Hotel Thermas",
      tipo: "parque aquático de águas termais · day use e passaporte (acesso incluído na diária do hóspede)",
      descricao: "Água quente natural o ano todo no sertão: piscinas termais e toboáguas no parque do Hotel Thermas. Três modalidades no site oficial (hospedagem, Day Use e Passaporte); o Day Use remete a 'consultar preços, regras, horário e disponibilidade' — nenhum valor de ingresso avulso é publicado. O WhatsApp desta ficha é o do PASSAPORTE Thermas (assinatura anual de moradores), rotulado como WhatsApp no site oficial do hotel — não é o canal do Day Use avulso.",
      operadora: "Hotel Thermas",
      site: "https://www.hotelthermas.com.br/planeta-agua",
      tel: "+55 84 3422-1200",
      whats: "+55 84 99971-0054",
      rExt: 4.5,
      nAval: 4131,
      fonteNota: "Places/Google 4,5/5 · 4.131 avaliações (coleta 15/12/2026) — é a nota do Hotel Thermas (mesmo registro Places): o parque não tem nota separada com volume nesta coleta. Escala original 0–5.",
      fonte: "Site oficial do Hotel Thermas (página Planeta Água), 15/12/2026",
      pq: "sob consulta: o site oficial NÃO publica o preço do Day Use (valores de terceiros — vídeo de out/2026 citando R$ 90 adulto/R$ 50 criança e guia antigo citando R$ 90/R$ 45 — foram descartados como preço, por não serem fonte oficial). O passeio-destaque óbvio do destino, pendente só do preço oficial do day use. Horário do Day Use não encontrado no site oficial nesta coleta (vídeo de terceiros cita parque 10h–23h — não confirmado). Passaporte Thermas 2027 divulgado pelo atendimento do Passaporte com valores anuais (Individual R$ 1.339,20 promocional até 31/12/2026) — produto de assinatura local, não ingresso de visitante; registrado só como referência."
    },
    {
      nome: "Memorial da Resistência",
      tipo: "memorial/museu a céu aberto · Corredor Cultural",
      descricao: "A resistência de Mossoró ao bando de Lampião em 13/06/1927, contada no lugar onde ela aconteceu, com mirante para o Corredor Cultural. Horário oficial (Secretaria Municipal de Cultura): seg–sex 7h–11h e 13h–17h, com agendamento para visitação. Sem preço de entrada publicado na fonte oficial consultada — confirmar gratuidade/valor com a Secretaria antes de tratar como gratuito.",
      operadora: "Secretaria Municipal de Cultura de Mossoró",
      site: "https://cultura.mossoro.rn.gov.br/equipamentos-culturais",
      tel: "+55 84 3315-2097",
      rExt: 4.4,
      nAval: 9,
      fonteNota: "Places/Google 4,4/5 · apenas 9 avaliações (coleta 15/12/2026) — amostra muito pequena, registrada com o sinal. Escala original 0–5.",
      fonte: "Secretaria Municipal de Cultura de Mossoró, 15/12/2026",
      pq: "sob consulta (sem preço de entrada publicado, 15/12/2026). A história que o Brasil inteiro conhece no lugar onde ela aconteceu. Divergência registrada: o Places tem dois registros do equipamento (Av. Rio Branco, tel +55 84 3315-2097; e R. Rui Barbosa, 633, com um telefone de código estrangeiro +966… — erro evidente da base, DESCARTADO); o endereço da ficha é o da Cultura oficial (R. Rui Barbosa, 633, Centro)."
    },
    {
      nome: "Museu Histórico Lauro da Escóssia (Museu Municipal)",
      tipo: "museu histórico · prédio de 1880 (antiga cadeia e Câmara)",
      descricao: "Abolição da escravatura em 1883 (5 anos antes da Lei Áurea), Motim das Mulheres (1875), resistência de 1927, primeiro voto feminino do Brasil (Celina Guimarães Viana), paleontologia e pré-história — quatro 'primeiros' do Brasil num prédio só. Sem preço de entrada publicado na fonte oficial consultada.",
      operadora: "Secretaria Municipal de Cultura de Mossoró",
      site: "https://cultura.mossoro.rn.gov.br/equipamentos-culturais",
      tel: "+55 84 3315-4776",
      rExt: 4.3,
      nAval: 4,
      fonteNota: "Places/Google 4,3/5 · apenas 4 avaliações (coleta 15/12/2026) — amostra muito pequena, registrada com o sinal. Escala original 0–5.",
      fonte: "Secretaria Municipal de Cultura de Mossoró, 15/12/2026",
      pq: "sob consulta (sem preço de entrada publicado, 15/12/2026). Horário com divergência NA PRÓPRIA fonte oficial: a página da Cultura registra 'terça a sábado, 8h–17h' no campo e 'segunda a sábado, das 8h às 17h' no texto; o Places grava ter–sex 8h–17h e sáb 8h–12h — lado a lado, sem escolha; confirmar o dia de abertura antes de montar o roteiro."
    },
    {
      nome: "Estação das Artes Elizeu Ventania + Museu do Petróleo",
      tipo: "centro cultural em antiga estação ferroviária (1915) · palco do Mossoró Cidade Junina; abriga o Museu do Petróleo",
      descricao: "A antiga estação ferroviária convertida em centro cultural — onde o São João de Mossoró acontece — e o Museu do Petróleo (único do gênero no país, reaberto em 2025), que conta por que a cidade é capital do petróleo em terra. Horários oficiais (Cultura): Estação seg–sex 7h–11h e 13h–17h; Museu do Petróleo seg–sex 8h–11h30 e 13h30–17h, sáb–dom por agendamento. Sem preço de entrada publicado; a Estação é espaço de eventos abertos na programação junina.",
      operadora: "Secretaria Municipal de Cultura de Mossoró (Museu em parceria Prefeitura × Redepetro)",
      site: "https://cultura.mossoro.rn.gov.br/equipamentos-culturais",
      tel: "+55 84 3315-5174",
      rExt: 4.8,
      nAval: 4,
      fonteNota: "Places/Google 4,8/5 · apenas 4 avaliações (coleta 15/12/2026) — é a nota do Museu do Petróleo (amostra muito pequena, registrada com o sinal); a Estação não tem nota no Places nesta coleta. Escala original 0–5.",
      fonte: "Secretaria Municipal de Cultura de Mossoró, 15/12/2026",
      pq: "sob consulta (sem preço de entrada publicado, 15/12/2026). Divergências de horário registradas: Estação — Cultura 7h–11h/13h–17h × Places 8h–11h30/13h–17h; Museu — Cultura 8h–11h30/13h30–17h (sáb–dom por agendamento) × Places 8h–12h/14h–17h. Telefone do Museu do Petróleo: +55 84 3317-5183 (Places); o da ficha é o da Estação."
    },
    {
      nome: "Teatro Municipal Dix-Huit Rosado",
      tipo: "teatro municipal (~740 lugares, o maior do RN segundo a Cultura municipal) · espetáculos conforme programação",
      descricao: "A noite cultural do Corredor Cultural — conferir a agenda da semana antes de montar o roteiro. Setor administrativo seg–sex 8h–12h e 14h–18h (Cultura oficial); ingressos por espetáculo, sem tabela publicada nesta coleta.",
      operadora: "Secretaria Municipal de Cultura de Mossoró",
      tel: "+55 84 2140-1085",
      email: "teatrodixhuit@prefeiturademossoro.com.br",
      rExt: 4.3,
      nAval: 1325,
      fonteNota: "Places/Google 4,3/5 · 1.325 avaliações (coleta 15/12/2026). Escala original 0–5.",
      fonte: "Secretaria Municipal de Cultura de Mossoró, 15/12/2026",
      pq: "sob consulta (ingressos por espetáculo, sem tabela publicada, 15/12/2026). Divergência de telefone registrada: (84) 2140-1085 na página oficial da Cultura (usado na ficha, por ser a fonte oficial) × +55 84 3315-5046 no Places."
    },
    {
      nome: "Catedral de Santa Luzia e Capela de São Vicente",
      tipo: "igreja da padroeira (sede da Festa de Santa Luzia) + capela histórica da resistência de 1927 · centro histórico",
      descricao: "Em dezembro, a Catedral é o centro da maior festa religiosa da cidade (Festa de Santa Luzia, com procissão no dia 13); no resto do ano, fecha o circuito histórico a pé com Memorial e museu. Horário da Catedral (Places): dom 6h–20h; seg–sex 6h30–18h; sáb 6h30–12h. Missas sem ingresso; visitação turística sem preço publicado.",
      operadora: "Paróquia Santa Luzia",
      tel: "+55 84 3321-3157",
      rExt: 4.7,
      nAval: 314,
      fonteNota: "Places/Google 4,7/5 · 314 avaliações (coleta 15/12/2026) — nota da Catedral. Escala original 0–5.",
      fonte: "Places (registro da Catedral de Santa Luzia), 15/12/2026",
      pq: "sob consulta quanto a visitação turística (sem preço de entrada publicado, 15/12/2026). Site oficial não encontrado nesta coleta (o Places indica a página da paróquia no Facebook)."
    },
    {
      nome: "Lajedo de Soledade (Apodi) — bate-volta",
      tipo: "sítio arqueológico em lajedo de calcário · pinturas e gravuras rupestres, fósseis marinhos e museu, com guia obrigatório",
      descricao: "O passeio de aventura/cultura mais forte da região — arte rupestre e fósseis de um mar antigo no meio do sertão, a ~80 km de Mossoró (guias) a ~100 km de estrada via BR-405. Preço oficial (site da FALS, 15/12/2026): museu a partir de R$ 15,00 por pessoa (grupos de escolas públicas R$ 12,00) + guia do sítio R$ 90,00 por grupo de até 15 pessoas (escolas públicas R$ 80,00) — o campo de preço da ficha é o do museu, por pessoa; o guia é por grupo. Horário oficial: ter–sex 7h30–11h30 e 14h–17h; sáb–dom 7h30–13h; FECHADO às segundas; agendamento prévio obrigatório pelo WhatsApp da ficha (rotulado como WhatsApp no site oficial da FALS).",
      preco: 15,
      precoTipo: "pessoa",
      operadora: "Fundação Amigos do Lajedo de Soledade (FALS)",
      site: "http://www.lajedodesoledade.org.br/",
      tel: "+55 84 99911-9070",
      whats: "+55 84 99647-8495",
      fonte: "Site oficial da FALS, 15/12/2026",
      pq: "Preço publicado OFICIAL (FALS): museu R$ 15/pessoa + guia R$ 90/grupo de até 15 — relatos antigos (museu R$ 5–7; guia R$ 30–50) estão superados pela tabela vigente. Reputação 'em coleta': o Places exibe 5,0/5 com apenas 1 avaliação — amostra insignificante, NÃO usada como nota; a reputação é sustentada pelos guias e pela gestão FALS. O telefone alternativo é o do Places; o contato de agendamento é o WhatsApp oficial."
    },
    {
      nome: "Praia de Tibau — bate-volta (42 km)",
      tipo: "praia · falésias e morro de areias coloridas, Pedra do Chapéu, praias das Emanoelas e do Gado Bravo",
      descricao: "A 'praia de Mossoró': mar morno e areia colorida a menos de uma hora do calor do sertão — falésias, morro de areias coloridas, Pedra do Chapéu e o artesanato de garrafas de areia colorida. Praia pública; nenhum preço de serviço/operadora publicado nesta coleta (bate-volta por conta própria).",
      fonte: "Guias de viagem e Wikipédia (coleta 15/12/2026)",
      pq: "sob consulta (praia pública, sem serviço tabelado, 15/12/2026). Distância de Mossoró: ~42 km (guias/Wikipédia) × 45 km (BrasilTurHub) — divergência registrada; ~35–45 min via RN-013/BR-110. Sem nota com volume e sem coordenadas inequívocas nesta coleta: os registros Places de 'Praia de Tibau' que apontam para Tibau do Sul/Pipa e para Icapuí/CE são HOMÔNIMOS e foram descartados."
    },
    {
      nome: "Salinas da Costa Branca (Areia Branca / Grossos) — bate-volta",
      tipo: "paisagem salineira · tanques de evaporação e montanhas brancas de sal ao longo da BR-110",
      descricao: "A paisagem branca que explica a economia do sal, com Areia Branca a ~45 km e Grossos a ~46 km de Mossoró. As salinas são áreas industriais/artesanais de produção: NÃO há visitação turística regular com preço publicado localizada nesta coleta — a paisagem é visível da estrada e visitas acontecem em roteiros pontuais com autorização/organização local (confirmar com prefeitura, empresa responsável ou condutor local).",
      fonte: "Guias da Costa Branca (coleta 15/12/2026)",
      pq: "sob consulta — atrativo de PASSAGEM/roteiro guiado, não passeio vendável estruturado: nenhum operador regular foi identificado nesta coleta (roteiros pontuais citados: 'Encantos de Grossos', Prefeitura de Grossos × Zoom Expedition; Rota ELI Agro do Sebrae, dez/2026, R$ 220/pessoa como EVENTO fechado para empreendedores — não é produto turístico regular e não entra como preço). O Porto-Ilha (Terminal Salineiro de Areia Branca) é estrutura portuária operacional em alto-mar, sem acesso livre — fora das fichas de passeio."
    },
  ],
};

// ── CARDÁPIOS ────────────────────────────────────────────────────────────────
// A base NÃO coletou nenhum cardápio com preços (restaurantes todos "sob
// consulta") — fica vazio de propósito, como nas fichas sem menu das
// demais cargas.
export const MOS_MENUS: Record<string, { estabNome: string; items: SeedMenuItem[] }[]> = {
  mos: [],
};

// ── MÍDIA DO DESTINO ─────────────────────────────────────────────────────────
// Nenhuma foto foi baixada/verificada nesta coleta (a base só indica as
// fontes reais: site oficial do Thermas e das casas, galerias Places,
// Wikimedia nas atrações públicas) — sem mídia, como na carga Argentina.
export const MOS_DEST_MEDIA: Record<string, SeedMedia[]> = {};

export const MOS_PENDENCIAS: string[] = [
  "MOSSORÓ — Diárias das hospedagens: reler o HBook do Thermas AO VIVO (a cópia lida na coleta é crawl de 31/07/2026 e a releitura de 15/12/2026 retornou a mesma cópia) e ler tarifas nos motores oficiais de Garbos, ibis/Accor, Sabino Palace, Vitória Palace, Terra do Sal, Ruta del Sol e Chalés Executivos; só então revisar o hotelDia (hoje R$ 358, mediana declarada das 2 únicas publicadas) e o alimDia (hoje parâmetro R$ 120).",
  "MOSSORÓ — Day use do Planeta Água: preço oficial, horário e regras direto com o Hotel Thermas (o site remete a consultar) — sem isso, o passeio-destaque fica 'sob consulta'.",
  "MOSSORÓ — Voos MVF: confirmar a permanência da rota Azul Recife–Mossoró (2×/semana desde 03/09/2026) na malha vigente e o transfer aeroporto–Thermas com fonte.",
  "MOSSORÓ — Taxa de turismo: busca oficial negativa registrada (15/12/2026); reconfirmar no Código Tributário municipal vigente antes de gravar zero definitivo.",
  "MOSSORÓ — Horários a confirmar com as casas/equipamentos: Museu Lauro da Escóssia (dia de abertura e sábado), Estação das Artes, Museu do Petróleo, Teatro (telefone correto), Tábua de Carne (domingo e rodízio vigente), Hachi (segunda), ZUM (terça) e Dona Têca (quarta).",
  "MOSSORÓ — Notas a validar na fonte primária: Sabino Palace (4,5 Places × 3,9 TripAdvisor); Hachi, ZUM e Onsen (nota TripAdvisor sem contrapartida Places); Dona Têca, Ruta del Sol e Chalés Executivos (sem nota localizada).",
  "MOSSORÓ — Hotel Valley (listado no TripAdvisor, sem registro Places localizado) e demais casas do TripAdvisor (41 propriedades): varredura complementar se o proprietário quiser ampliar a lista além das 9 fichas.",
  "MOSSORÓ — Salinas: identificar se existe, na data da publicação, roteiro turístico regular e vendável (operadora, embarque, preço) — na coleta, só eventos pontuais e paisagem de estrada.",
  "MOSSORÓ — Coordenadas da Praia de Tibau/RN: obter registro Places inequívoco (sem cair nos homônimos de Tibau do Sul e Icapuí) em rodada futura.",
];
