// ── CAICÓ (RN) — DESTINO NOVO (19/12/2026) ─────────────────────────────────
// Base: ~/workspace/axis-travel/dados_rn/base_caico.md (consulta
// 18/12/2026), coletada e conferida na tabela
// conferencia-caico-cearamirim-2026-12-18.md. Carga aprovada por
// Adelci em 19/12/2026 COM OS VALORES PROPOSTOS na tabela. Destino
// novo `cai`, micro `rn-caico` — nasce dos pedidos de visitantes
// (PED-AXIS-0016): é o hub do Seridó potiguar e não tinha nenhuma
// cobertura no catálogo. Quem insere no banco vivo é a passagem
// guardada loadCaicoV1 em actions.ts (marcador "caico_v1"),
// INSERT-only com dedupe por (destino, nome normalizado), reusando o
// inserter genérico das cargas Argentina/Uruguai/Mossoró/Conde; este
// módulo também entra no merge do SEED (banco fresco).
// ID `cai` conferido LIVRE por grep em todos os seed-*.ts (o vizinho
// perigoso `cco` é que está ocupado, por destino de Rondônia).
// Regras da coleta (as mesmas das cargas recentes):
// - preço SÓ onde publicado, com fonte e data; NENHUMA casa desta
//   coleta publica diária ou cardápio em canal oficial — todas as
//   hospedagens e restaurantes entram "sob consulta" (campo numérico
//   ausente); referências de agregador ficam registradas como
//   referência datada no texto da ficha, NUNCA como diária/preço;
// - nota externa primária = a de MAIOR VOLUME de avaliações, com as
//   demais registradas na ficha (fonteNota/pq), lado a lado, sem
//   média e sem escolha silenciosa; hotéis em escala 0–10 (fontes
//   0–5 convertidas ×2 com a conversão DECLARADA no fonteNota);
//   restaurantes em rExt na escala original 0–5, só com nº de
//   avaliações; amostras insignificantes (≤ 2 avaliações, e a de 8 da
//   Pousada Dona Inês para fins de média do destino) são registradas
//   e NÃO usadas como nota — a ficha entra "em coleta";
// - WhatsApp SÓ quando a fonte oficial rotula o número como
//   WhatsApp: nesta coleta, só o Hotel Porto Bello 2 (peças oficiais
//   da casa). Telefones móveis sem rótulo NÃO viraram WhatsApp;
// - telefones com DDD de outro estado nos registros do Places foram
//   DESCARTADOS como erro de base (precedente Mossoró): Saint Palace
//   (DDD 93), Casa da Picanha (DDD 24) e Casa Seridó (DDD 81) entram
//   SEM telefone, com a divergência registrada na ficha;
// - Guanabara × M J Viana Vale Hotel (mesmo endereço, Av. Seridó,
//   613): UMA ficha só (Guanabara), divergência registrada;
// - NENHUMA casa desta carga tem fator de parceiro (nem campo, nem
//   menção): o fator é exclusivo da Bugaendrus;
// - cardápios: a base NÃO coletou nenhum cardápio com preços —
//   CAI_MENUS fica vazio de propósito;
// - restaurantes sem horário coletado: os campos de horário ficam
//   ausentes e vale o aviso "confirmar o horário de funcionamento"
//   (regra aprovada em 14/12/2026);
// - fotos: NENHUMA nesta carga (mediaJson vazio) — as fontes reais
//   indicadas por ficha (galerias Places, redes oficiais) entram em
//   onda de fotos própria. CAI_DEST_MEDIA fica vazio.
// Parâmetros do destino (declarados, NÃO são preços ao cliente):
// - hotelDia R$ 290 = PARÂMETRO DECLARADO: mediana das referências
//   de agregador localizadas (Expedia: Hotel Plaza R$ 288 e Porto
//   Bello R$ 288 para 8–9/09/2026; Porto Bello R$ 383 para
//   3–4/12/2026 → mediana R$ 288, arredondada), no precedente de
//   Tibau (R$ 260 declarado sobre referências de agregador). Nenhuma
//   diária oficial publicada foi localizada — revisar quando houver
//   tarifa nos canais oficiais das casas (CAI_PENDENCIAS).
// - alimDia R$ 120 = PARÂMETRO no precedente das cargas sem
//   cardápio publicado (Mossoró, AM/AP, RN Sul).
// - nota do destino (campo `nota`, Nota do Mercado) 8,6 = MÉDIA das
//   2 hospedagens com nota externa E volume ≥ 15 (convenção
//   Mossoró/Tibau): Porto Bello 2 → 8,5 (Places 4,2/5 · 26) e Terra
//   do Sol → 8,7 (Places 4,4/5 · 19) → (8,5 + 8,7) ÷ 2 = 8,6.
//   ALTERNATIVA registrada e NÃO adotada: incluindo a Pousada Dona
//   Inês (Places 5,0/5 · 8 avaliações → 10,0), a média seria 9,1 —
//   amostra pequena demais para sustentar a nota de um destino.
//   A Nota do Destino pela equação vigente (IAM sobre V3/V4/V7),
//   simulada na coleta com estes insumos: Cultura (vocação) = 7,1 ·
//   Gastronomia = 6,7 · Trabalho = 5,0.
// - transferH 2,25 = âncora Mossoró/MVF (aeroporto com voos
//   regulares mais próximo, ~190 km), como aprovado; a alternativa
//   Natal/NAT (284 km, 3,75 h) fica registrada na base.
// - desloc 2 = precedente de Mossoró (hub urbano compacto do
//   interior do RN); NÃO constava da tabela de conferência.
// - taxas zeradas: NENHUMA taxa municipal de turismo foi localizada
//   nesta coleta (sem busca dedicada em Diário Oficial/legislação)
//   — registrado como "não localizada", não como inexistência
//   confirmada (precedentes Mossoró/Tibau).
// - `snap` AUSENTE de propósito: nenhuma tarifa de voo da origem
//   Fortaleza (FOR) foi lida nesta coleta e Caicó não tem aeroporto
//   comercial (precedente Mossoró); os fatos de acesso aéreo ficam
//   no snapNote. vooBase/vooKm nulos, como em Mossoró.

import type { SeedDest, SeedEstab, SeedHotel, SeedMedia, SeedMenuItem, SeedTour } from "./seed";

export const CAI_DESTINATIONS: SeedDest[] = [
  {
    id: "cai",
    nome: "Caicó (RN)",
    micro: "rn-caico",
    lat: -6.4578,
    lon: -37.0978,
    busca: "Caicó",
    hotelDia: 290,
    alimDia: 120,
    taxaFixa: 0,
    taxaDia: 0,
    taxaUnica: 0,
    vooBase: null,
    vooKm: null,
    road: {
      for: { km: 431, h: 5.25 },
      nat: { km: 284, h: 3.75 },
      mos: { km: 190, h: 2.25 },
      tou: { km: 342, h: 4.25 },
    },
    pop: 0.061146,
    desloc: 2,
    nota: 8.6,
    fit: { descanso: 0.5, praia: 0.05, gastronomia: 0.75, cultura: 0.9, aventura: 0.55, hotel: 0.55, regiao: 0.8, trabalho: 0.8 },
    transferH: 2.25,
    snapNote: "Base real coletada em 18/12/2026 (IBGE, Places, Prefeitura de Caicó, Wikipedia, imprensa regional, Expedia/Hotéis.com, redes oficiais das casas e roteirização HERE) — Caicó (RN), capital do Seridó potiguar: 61.146 hab. (Censo 2022, IBGE; a estimativa 2026 de 63.338 NÃO é usada como população censitária), 8º município mais populoso do RN, construída em torno da fé em Sant'Ana — a Festa da padroeira (julho) é Patrimônio Cultural Imaterial do Brasil (IPHAN) e o maior encontro sociorreligioso do estado. Fora da festa, vale pelo conjunto: centro histórico (Catedral de 1785 no Largo de Sant'Ana, Arco do Triunfo, casarões), Museu do Seridó (UFRN), o queijo de manteiga e a carne de sol da mesa seridoense, os balneários do Açude Itans e as ruínas do Castelo de Engady na caatinga. É também a base prática do Seridó e do Geoparque Seridó (que Caicó NÃO integra — Acari/Gargalheiras a ~55 km e Currais Novos a ~85 km são bate-voltas) e o hub de comércio e serviços de ~30 municípios (UFRN/CERES, IFRN, hospital regional). 18 hospedagens (NENHUMA com diária em motor/site oficial — todas 'sob consulta'; só 2 com nota externa e volume ≥ 15), 12 restaurantes (nenhum cardápio publicado lido — todos 'sob consulta'; só 1 com nota e volume) e 8 passeios/atrações (festas e pontos de acesso livre; guiamento sob consulta). PARÂMETROS DO MODELO (não são preços publicados): hotelDia R$ 290 = parâmetro DECLARADO, mediana das referências de agregador localizadas (Expedia R$ 288/R$ 288/R$ 383 → R$ 288, arredondada), no precedente de Tibau — re-coletar nos canais oficiais das casas; alimDia R$ 120 = parâmetro das cargas sem cardápio publicado (Mossoró, AM/AP, RN Sul). NOTA DO MERCADO 8,6 = média das 2 hospedagens avaliadas com volume (Porto Bello 2 → 8,5 · Terra do Sol → 8,7); a alternativa com a Pousada Dona Inês (5,0/5 em só 8 avaliações → 10,0) daria 9,1 e foi registrada e NÃO adotada. FATOS TRAVADOS: NENHUMA taxa municipal de turismo localizada nesta coleta (sem busca dedicada em Diário Oficial) — taxas zeradas como 'não localizada', não como inexistência. Distâncias rodoviárias (HERE, 18/12/2026): Natal 284 km/~3h45 (guias citam ~267 km e a Wikipedia EN 222 km — divergência registrada), Mossoró 190 km/~2h15, Touros 342 km/~4h10, Fortaleza 431 km/~5h05. Sem aeroporto comercial: os portões são Mossoró (MVF, ~190 km — Azul Recife–Mossoró 2×/semana desde 03/09/2026; confirmar a malha vigente) e Natal (NAT, 284 km); transferH 2,25 ancora no MVF, como aprovado. Como chegar: BR-226 + BR-427 de Natal (via Currais Novos), BR-304 + eixo Mossoró de Fortaleza, BR-427 do sertão da Paraíba; terminal rodoviário na cidade. Melhor época: julho (Festa de Sant'Ana — em 2026, 22/07 a 02/08; reservar com meses de antecedência, a cidade lota) e o Carnaval de rua; fora das festas, calor forte o ano todo (máximas médias de 33–36 °C) e quadra chuvosa de janeiro a abril/maio, quando os açudes enchem; para cultura sem multidão, agosto a novembro.",
  },
];

// ── HOSPEDAGENS (18) ────────────────────────────────────────────────────────
export const CAI_HOTELS: Record<string, SeedHotel[]> = {
  cai: [
    {
      nome: "Hotel Porto Bello 2 (Penedo)",
      tipo: "hotel · a unidade mais completa da rede local (Penedo)",
      nota: 8.5,
      aval: 26,
      fonteNota: "Places/Google 4,2/5 · 26 avaliações → conversão ×2 = 8,5/10 declarada (coleta 18/12/2026). Divergência registrada: Expedia/Hotéis.com 8,4/10 · 6 avaliações (amostra pequena) — lado a lado, sem média; a ficha usa o Places pelo maior volume. É uma das 2 notas da média do destino (Nota do Mercado 8,6).",
      tel: "+55 84 99916-1234",
      whats: "+55 84 99916-1234",
      endereco: "Rua Manoel Elpídio, 230, Penedo, Caicó/RN, 59300-000",
      lat: -6.466877,
      lon: -37.086705,
      pq: "sob consulta (a casa não publica tarifa; nas redes, responde 'qual o valor da diária?' remetendo ao WhatsApp — as referências de agregador da coleta, Expedia R$ 383/noite para 3–4/12/2026 e faixas de R$ 286–667 em outras datas, são preço dinâmico de OTA e NÃO viram diária da ficha). O hotel completo do Seridó: piscina com cascata, academia, restaurante, café da manhã em buffet incluso (6h30–9h30), Wi-Fi e estacionamento gratuitos, a ~2 km da Catedral — a base de quem vem para a Festa de Sant'Ana, o Carnaval ou a trabalho. O número é exibido como WhatsApp nas peças oficiais da casa (Festa de Sant'Ana 2026) e como telefone de reservas nas demais peças. Check-in a partir das 14h, check-out até 12h (Expedia). Site oficial não encontrado nesta coleta — a casa opera por Instagram (@hotelportobello_2) e WhatsApp."
    },
    {
      nome: "Hotel Porto Bello (Av. Cel. Martiniano)",
      tipo: "hotel · unidade original da rede, na avenida principal",
      fonteNota: "nenhuma nota com contagem de avaliações capturada nesta coleta (18/12/2026) — a nota da Expedia é da unidade Penedo e NÃO se transfere entre unidades; a ficha entra 'em coleta' de reputação, sem nota.",
      tel: "+55 84 99648-4161",
      endereco: "Av. Cel. Martiniano, 1116, Caicó/RN, 59300-000",
      lat: -6.463302,
      lon: -37.093165,
      pq: "sob consulta (nenhuma diária lida em motor oficial nesta coleta, 18/12/2026). A unidade da avenida principal, da mesma rede do Porto Bello do Penedo — padrão conhecido para quem chega pela Cel. Martiniano. O telefone é número móvel registrado como TELEFONE — não foi rotulado como WhatsApp em fonte oficial nesta coleta. Divergência registrada: um terceiro número, (84) 98827-1414, aparece em agregador (IMPT) sem confirmação — não usado."
    },
    {
      nome: "Pousada Terra do Sol",
      tipo: "pousada · centro, a poucos metros da Ilha de Sant'Ana",
      nota: 8.7,
      aval: 19,
      fonteNota: "Places/Google 4,4/5 · 19 avaliações → conversão ×2 = 8,7/10 declarada (coleta 18/12/2026). Referência registrada: a casa divulga 9,3/10 no Booking (peça própria, jan/2026) SEM nº de avaliações lido — não entra como nota, fica só como referência. É uma das 2 notas da média do destino (Nota do Mercado 8,6).",
      tel: "+55 84 99663-8700",
      site: "https://instagram.com/pousadaterradosolcaico",
      endereco: "R. Otávio Lamartine, 650, Centro, Caicó/RN, 59300-000",
      lat: -6.46027,
      lon: -37.094954,
      pq: "sob consulta (nenhuma diária lida em motor oficial nesta coleta, 18/12/2026). A pousada querida do centro: reputação alta nas plataformas e a Ilha de Sant'Ana — 'o ponto turístico mais visitado da cidade', na descrição da própria casa — a poucos metros. O telefone é número móvel registrado como TELEFONE — não foi rotulado como WhatsApp em fonte oficial nesta coleta."
    },
    {
      nome: "Saint Palace Hotel",
      tipo: "hotel · 10 suítes, centro",
      fonteNota: "nenhuma nota com contagem de avaliações capturada nesta coleta (18/12/2026); a ficha entra 'em coleta' de reputação, sem nota.",
      endereco: "Rua Otávio Lamartine, 643, Centro, Caicó/RN, 59300-000",
      lat: -6.45964,
      lon: -37.095956,
      pq: "sob consulta (nenhuma diária lida em motor oficial nesta coleta, 18/12/2026). O hotel de suítes do centro, em frente à CAERN e perto do Mercado Público: 10 suítes com smart TV 32\", frigobar, ar-condicionado split e cama box (peça oficial da casa para o Carnaval) — endereço certo de quem vem para o Carnaval e para a Festa de Sant'Ana. TELEFONE NÃO CONFIRMADO: o registro do Places traz número com DDD 93 (Pará), evidente erro de base, DESCARTADO na coleta — confirmar o contato em rodada futura. Site oficial não encontrado nesta coleta (presença por redes sociais)."
    },
    {
      nome: "Hotel Picanço",
      tipo: "hotel com perfil de pousada · bairro tranquilo no lado oeste",
      fonteNota: "Places/Google 5,0/5 · apenas 2 avaliações (coleta 18/12/2026) — amostra insignificante, registrada mas NÃO usada como nota; a ficha entra 'em coleta' de reputação, sem nota.",
      tel: "+55 84 3417-2752",
      site: "https://instagram.com/hotelpicanco",
      endereco: "Rua Padre Eterno, 475, Caicó/RN, 59300-000",
      lat: -6.462905,
      lon: -37.106948,
      pq: "sob consulta (nenhuma diária lida em motor oficial nesta coleta, 18/12/2026). 'Hotel com aconchego de pousada, ambientes amplos e tratamento diferenciado' (descrição da casa) — para quem foge do eixo das festas."
    },
    {
      nome: "Pousada Acantoar",
      tipo: "pousada · centro (unidade original)",
      fonteNota: "nenhuma nota com contagem de avaliações capturada nesta coleta (18/12/2026); a ficha entra 'em coleta' de reputação, sem nota.",
      tel: "+55 84 99640-1999",
      site: "https://instagram.com/pousadaacantoar",
      endereco: "R. Felipe Guerra, 457, Caicó/RN, 59300-000",
      lat: -6.459338,
      lon: -37.094293,
      pq: "sob consulta (nenhuma diária lida em motor oficial nesta coleta, 18/12/2026). A pousada da Felipe Guerra, no centro — nome conhecido da hospedagem caicoense, com segunda unidade na Major Lula (ficha própria). O telefone é número móvel registrado como TELEFONE — não foi rotulado como WhatsApp em fonte oficial nesta coleta."
    },
    {
      nome: "Pousada Acantoar II",
      tipo: "pousada · segunda unidade da Acantoar",
      fonteNota: "nenhuma nota com contagem de avaliações capturada nesta coleta (18/12/2026); a ficha entra 'em coleta' de reputação, sem nota.",
      tel: "+55 84 99921-3489",
      endereco: "Rua Major Lula, 380, Caicó/RN, 59300-000",
      lat: -6.465187,
      lon: -37.092179,
      pq: "sob consulta (nenhuma diária lida em motor oficial nesta coleta, 18/12/2026). A Acantoar do outro lado do centro: mesma família, segundo endereço — opção quando a primeira lota na festa. O telefone é número móvel registrado como TELEFONE — não foi rotulado como WhatsApp em fonte oficial nesta coleta."
    },
    {
      nome: "Pousada Guanabara",
      tipo: "pousada/hotel · Av. Seridó, a avenida da Ilha de Sant'Ana",
      fonteNota: "nenhuma nota com contagem de avaliações capturada nesta coleta (18/12/2026); a ficha entra 'em coleta' de reputação, sem nota.",
      tel: "+55 84 99681-0448",
      endereco: "Av. Seridó, 613, Caicó/RN, 59300-000",
      lat: -6.461108,
      lon: -37.096831,
      pq: "sob consulta (nenhuma diária lida em motor oficial nesta coleta, 18/12/2026). Endereço tradicional da Av. Seridó, a avenida da Ilha de Sant'Ana. DIVERGÊNCIA registrada: no mesmo endereço há o registro 'M J Viana Vale Hotel Empreendimentos Turísticos' (tel +55 84 99679-2025) — provável razão social ou nova marca da mesma casa; UMA ficha só (esta) até confirmar em campo/canal oficial. O telefone é número móvel registrado como TELEFONE — não foi rotulado como WhatsApp em fonte oficial nesta coleta."
    },
    {
      nome: "Pousada Central Caicó",
      tipo: "pousada · centro histórico",
      fonteNota: "Places/Google 5,0/5 · apenas 1 avaliação (coleta 18/12/2026) — amostra insignificante, registrada mas NÃO usada como nota; a ficha entra 'em coleta' de reputação, sem nota.",
      tel: "+55 84 99987-2865",
      site: "https://instagram.com/pousada_central_rn",
      endereco: "R. Gen. Dantas, 229, Centro, Caicó/RN, 59300-000",
      lat: -6.458006,
      lon: -37.097916,
      pq: "sob consulta (nenhuma diária lida em motor oficial nesta coleta, 18/12/2026). A pousada do centro histórico, elogiada pelo custo-benefício nos guias locais — para trabalho, turismo ou visita à família. Ressalva do telefone: número lido no letreiro da fachada via guia local (Caicó Indica, abr/2025), não em fonte oficial da casa; móvel registrado como TELEFONE, não rotulado como WhatsApp."
    },
    {
      nome: "Pousada Juliana",
      tipo: "pousada · bairro no oeste da cidade",
      fonteNota: "nenhuma nota com contagem de avaliações capturada nesta coleta (18/12/2026); a ficha entra 'em coleta' de reputação, sem nota.",
      tel: "+55 84 93300-3112",
      endereco: "R. Silvino Pereira, 210, Caicó/RN, 59300-000",
      lat: -6.460948,
      lon: -37.103905,
      pq: "sob consulta (nenhuma diária lida em motor oficial nesta coleta, 18/12/2026). Pousada de bairro no oeste da cidade — a opção simples de quem está de passagem pelo Seridó. O telefone é número móvel registrado como TELEFONE — não foi rotulado como WhatsApp em fonte oficial nesta coleta."
    },
    {
      nome: "Pousada Paraíso do Seridó",
      tipo: "pousada · eixo leste da cidade",
      fonteNota: "Places/Google 5,0/5 · apenas 2 avaliações (coleta 18/12/2026) — amostra insignificante, registrada mas NÃO usada como nota; a ficha entra 'em coleta' de reputação, sem nota.",
      tel: "+55 84 98173-0362",
      endereco: "R. José Evaristo, 2581, Caicó/RN, 59300-000",
      lat: -6.46384,
      lon: -37.090734,
      pq: "sob consulta (nenhuma diária lida em motor oficial nesta coleta, 18/12/2026). O nome entrega a proposta: pousada com nome de destino, no eixo leste da cidade. O telefone é número móvel registrado como TELEFONE — não foi rotulado como WhatsApp em fonte oficial nesta coleta."
    },
    {
      nome: "Pousada Bom Gosto",
      tipo: "pousada · Major Lula",
      fonteNota: "nenhuma nota com contagem de avaliações capturada nesta coleta (18/12/2026); a ficha entra 'em coleta' de reputação, sem nota.",
      tel: "+55 84 3417-1320",
      endereco: "R. Maj. Lula, 1151, Caicó/RN, 59300-000",
      lat: -6.470659,
      lon: -37.096185,
      pq: "sob consulta (nenhuma diária lida em motor oficial nesta coleta, 18/12/2026). Pousada da Major Lula, no mesmo eixo da Acantoar II — hospedagem simples de bairro."
    },
    {
      nome: "Pousada Cristo Rei",
      tipo: "pousada · bairro no oeste da cidade",
      fonteNota: "nenhuma nota com contagem de avaliações capturada nesta coleta (18/12/2026); a ficha entra 'em coleta' de reputação, sem nota.",
      tel: "+55 84 99889-7272",
      endereco: "R. Júlia Carneiro, 20, Caicó/RN, 59300-000",
      lat: -6.461671,
      lon: -37.103653,
      pq: "sob consulta (nenhuma diária lida em motor oficial nesta coleta, 18/12/2026). Pousada de bairro no oeste — entra pela base verificável de hospedagem da cidade. Ressalva: o registro do Places traz o endereço truncado (sem bairro) — conferir o bairro em rodada futura. O telefone é número móvel registrado como TELEFONE — não foi rotulado como WhatsApp em fonte oficial nesta coleta."
    },
    {
      nome: "Pousada Santa Clara",
      tipo: "pousada · norte da cidade (natureza a confirmar — ver pq)",
      fonteNota: "nenhuma nota com contagem de avaliações capturada nesta coleta (18/12/2026); a ficha entra 'em coleta' de reputação, sem nota.",
      tel: "+55 84 99615-4346",
      endereco: "Av. Rui Mariz, 277, Caicó/RN, 59300-000",
      lat: -6.451836,
      lon: -37.093832,
      pq: "sob consulta (nenhuma diária lida em motor oficial nesta coleta, 18/12/2026). Hospedagem no norte da cidade, na Rui Mariz. RESSALVA registrada: uma base a registra como 'vacation home rental' (casa de temporada) — confirmar se é pousada ou casa de temporada antes de vender como pousada. O telefone é número móvel registrado como TELEFONE — não foi rotulado como WhatsApp em fonte oficial nesta coleta."
    },
    {
      nome: "Pousada e Restaurante O Paladar",
      tipo: "pousada com restaurante · Av. Seridó",
      fonteNota: "nenhuma nota com contagem de avaliações capturada nesta coleta (18/12/2026); a ficha entra 'em coleta' de reputação, sem nota.",
      tel: "+55 84 3417-2848",
      endereco: "Av. Seridó, s/n, Caicó/RN, 59300-000",
      lat: -6.461097,
      lon: -37.096858,
      pq: "sob consulta (nenhuma diária lida em motor oficial nesta coleta, 18/12/2026). Dormir e comer no mesmo endereço da Av. Seridó, a avenida que leva à Ilha de Sant'Ana. Ressalva: o registro do Places não traz número do logradouro ('s/n')."
    },
    {
      nome: "Pousada Xique-Xique",
      tipo: "pousada · bairro Maynard",
      fonteNota: "nenhuma nota com contagem de avaliações capturada nesta coleta (18/12/2026); a ficha entra 'em coleta' de reputação, sem nota.",
      tel: "+55 84 92000-7799",
      site: "https://instagram.com/pousadaxiquexique",
      endereco: "Av. Dom Adelino Dantas, 195, Maynard, Caicó/RN, 59300-000",
      lat: -6.479704,
      lon: -37.073494,
      pq: "sob consulta (nenhuma diária lida em motor oficial nesta coleta, 18/12/2026). A pousada do Maynard, elogiada nos guias locais pelo aconchego — endereço de quem vem para as festas e quer fugir do centro. O telefone é número móvel registrado como TELEFONE — não foi rotulado como WhatsApp em fonte oficial nesta coleta. Não confundir com o Hotel de Trânsito Xique-Xique do 1º BEC (hospedagem militar, fora do catálogo)."
    },
    {
      nome: "Pousada Dona Inês",
      tipo: "pousada · bairro oeste",
      fonteNota: "Places/Google 5,0/5 · 8 avaliações (→ 10,0/10 na conversão ×2) — amostra PEQUENA: registrada, mas NÃO usada como nota desta ficha nem na Nota do Mercado aprovada (8,6); entraria apenas na alternativa de 9,1 registrada na coleta e NÃO adotada na conferência. A ficha entra 'em coleta' de reputação.",
      tel: "+55 84 99657-2608",
      endereco: "R. Chilon Heráclio de Araújo, 205, Caicó/RN, 59300-000",
      lat: -6.462289,
      lon: -37.105169,
      pq: "sob consulta (nenhuma diária lida em motor oficial nesta coleta, 18/12/2026). Pousada pequena de nota máxima na amostra curta do Places — conferir a reputação em volume antes de ranquear. O telefone é número móvel registrado como TELEFONE — não foi rotulado como WhatsApp em fonte oficial nesta coleta. Divergência registrada: o registro 'Pousada Ines de Borges' (R. Pedro Velho) é provavelmente a mesma casa sob outro nome — fora da carga para não duplicar."
    },
    {
      nome: "Casa Seridó Hospedagem",
      tipo: "hospedagem (casa/pousada) · norte da cidade",
      fonteNota: "nenhuma nota com contagem de avaliações capturada nesta coleta (18/12/2026); a ficha entra 'em coleta' de reputação, sem nota.",
      endereco: "R. Aderbal Costa, 269, Caicó/RN, 59300-000",
      lat: -6.450622,
      lon: -37.096645,
      pq: "sob consulta (nenhuma diária lida em motor oficial nesta coleta, 18/12/2026). Hospedagem com nome da região, no norte da cidade. TELEFONE A CONFIRMAR: o registro do Places traz número com DDD 81 (Recife/PE) para uma casa de Caicó (DDD 84) — divergência registrada e número NÃO gravado como telefone da ficha; confirmar em rodada futura."
    },
  ],
};

// ── RESTAURANTES (12) ───────────────────────────────────────────────────────
export const CAI_ESTABLISHMENTS: Record<string, SeedEstab[]> = {
  cai: [
    {
      nome: "Churrascaria Nova Descoberta",
      tipo: "churrascaria · carne de sol e regional",
      fonteNota: "nenhuma nota com contagem de avaliações capturada nesta coleta (18/12/2026); a ficha entra 'em coleta' de reputação, sem nota.",
      tel: "+55 84 99800-2552",
      endereco: "Av. Cel. Martiniano, 400, Caicó/RN, 59300-000",
      lat: -6.470756,
      lon: -37.084002,
      pq: "sob consulta (nenhum cardápio publicado lido nesta coleta, 18/12/2026). A churrascaria da Cel. Martiniano, citada nas listas locais há anos — a carne de sol do Seridó na avenida de entrada da cidade. Horário não coletado — confirmar o horário de funcionamento. O telefone é número móvel registrado como TELEFONE — não foi rotulado como WhatsApp em fonte oficial nesta coleta."
    },
    {
      nome: "Churrascaria Duleninho",
      tipo: "churrascaria / espetinhos",
      fonteNota: "Places/Google 5,0/5 · apenas 3 avaliações (coleta 18/12/2026) — amostra insignificante, registrada mas NÃO usada como nota; a ficha entra 'em coleta' de reputação, sem nota.",
      tel: "+55 84 99911-9644",
      endereco: "Av. Célso Dantas, 613, Caicó/RN, 59300-000",
      lat: -6.463436,
      lon: -37.096009,
      pq: "sob consulta (nenhum cardápio publicado lido nesta coleta, 18/12/2026). Churrasco e espetinho na Célso Dantas — casa de bairro com nome próprio na cena local. Horário não coletado — confirmar o horário de funcionamento. O telefone é número móvel registrado como TELEFONE — não foi rotulado como WhatsApp em fonte oficial nesta coleta."
    },
    {
      nome: "Casa da Picanha",
      tipo: "carnes / picanha",
      fonteNota: "nenhuma nota com contagem de avaliações capturada nesta coleta (18/12/2026); a ficha entra 'em coleta' de reputação, sem nota.",
      endereco: "Av. Seridó, 394, Caicó/RN, 59300-000",
      lat: -6.459681,
      lon: -37.095208,
      pq: "sob consulta (nenhum cardápio publicado lido nesta coleta, 18/12/2026). A casa da picanha da Av. Seridó, no caminho da Ilha de Sant'Ana. Horário não coletado — confirmar o horário de funcionamento. TELEFONE NÃO CONFIRMADO: o registro do Places traz número com DDD 24 (RJ), evidente erro de base, DESCARTADO na coleta — confirmar o contato em rodada futura."
    },
    {
      nome: "Carvoeiro Fogo & Chão (Carvoeiro Caicó)",
      tipo: "carnes na brasa / regional · Largo da Catedral",
      fonteNota: "nenhuma nota com contagem de avaliações capturada nesta coleta (18/12/2026); a ficha entra 'em coleta' de reputação, sem nota.",
      tel: "+55 84 99706-2957",
      endereco: "Praça Mons. Walfredo Gurgel (Largo da Catedral), Caicó/RN, 59300-000",
      lat: -6.458011,
      lon: -37.093518,
      pq: "sob consulta (nenhum cardápio publicado lido nesta coleta, 18/12/2026). Brasa no Largo da Catedral: comer olhando o coração da Festa de Sant'Ana. Horário não coletado — confirmar o horário de funcionamento. O telefone é número móvel registrado como TELEFONE — não foi rotulado como WhatsApp em fonte oficial nesta coleta."
    },
    {
      nome: "Espetinho do Rodrigo",
      tipo: "espetinhos / bar",
      fonteNota: "nenhuma nota com contagem de avaliações capturada nesta coleta (18/12/2026); a ficha entra 'em coleta' de reputação, sem nota.",
      tel: "+55 84 99995-5195",
      endereco: "Av. Célso Dantas, 557, Caicó/RN, 59300-000",
      lat: -6.463057,
      lon: -37.095631,
      pq: "sob consulta (nenhum cardápio publicado lido nesta coleta, 18/12/2026). O espetinho da Célso Dantas — o formato mais seridoense de jantar: espeto, cerveja e calçada. DIVERGÊNCIA de endereço registrada: Av. Célso Dantas, 557 (registro principal, telefone confirmado também no Telepesquisa) × R. Venceslau Braz, 1-209 ('Espetinho e Bingo do Rodrigo', outro telefone) — mudança de endereço ou segunda unidade; conferir em rodada futura. Horário não coletado — confirmar o horário de funcionamento."
    },
    {
      nome: "Pimenta do Reino",
      tipo: "brasileira / regional",
      rExt: 4.9,
      nAval: 53,
      fonteNota: "Places/Google 4,9/5 · 53 avaliações (coleta 18/12/2026) — a única nota de restaurante com volume desta coleta. Restaurante mantém a escala original 0–5.",
      tel: "+55 84 99635-7539",
      endereco: "R. Olegário Vale, 561, Caicó/RN, 59300-000",
      lat: -6.460974,
      lon: -37.09807,
      pq: "sob consulta (nenhum cardápio publicado lido nesta coleta, 18/12/2026). A melhor reputação medida da mesa caicoense: cozinha brasileira de bairro com nota 4,9 em 53 avaliações. Horário não coletado — confirmar o horário de funcionamento. O telefone é número móvel registrado como TELEFONE — não foi rotulado como WhatsApp em fonte oficial nesta coleta."
    },
    {
      nome: "Restaurante Sertanejo",
      tipo: "brasileira / sertaneja",
      fonteNota: "nenhuma nota com contagem de avaliações capturada nesta coleta (18/12/2026); a ficha entra 'em coleta' de reputação, sem nota.",
      tel: "+55 84 99908-3112",
      endereco: "Av. Seridó, 666, Caicó/RN, 59300-000",
      lat: -6.461827,
      lon: -37.096817,
      pq: "sob consulta (nenhum cardápio publicado lido nesta coleta, 18/12/2026). O restaurante de nome-programa da Av. Seridó: comida sertaneja no eixo da Ilha. Horário não coletado — confirmar o horário de funcionamento. O telefone é número móvel registrado como TELEFONE — não foi rotulado como WhatsApp em fonte oficial nesta coleta."
    },
    {
      nome: "Recanto do Sabor",
      tipo: "restaurante brasileiro",
      fonteNota: "nenhuma nota com contagem de avaliações capturada nesta coleta (18/12/2026); a ficha entra 'em coleta' de reputação, sem nota.",
      tel: "+55 84 99810-7812",
      endereco: "Av. Dr. Carlindo de S. Dantas, 617, Caicó/RN, 59300-000",
      lat: -6.460336,
      lon: -37.098289,
      pq: "sob consulta (nenhum cardápio publicado lido nesta coleta, 18/12/2026). Restaurante de bairro no oeste da cidade, na avenida do Carlindo Dantas. Horário não coletado — confirmar o horário de funcionamento. O telefone é número móvel registrado como TELEFONE — não foi rotulado como WhatsApp em fonte oficial nesta coleta."
    },
    {
      nome: "Restaurante e Pousada Queiroz",
      tipo: "restaurante brasileiro · com pousada no mesmo endereço",
      fonteNota: "Places/Google 5,0/5 · apenas 1 avaliação (coleta 18/12/2026) — amostra insignificante, registrada mas NÃO usada como nota; a ficha entra 'em coleta' de reputação, sem nota.",
      tel: "+55 84 3417-1100",
      endereco: "R. Olegário Vale, 901, Caicó/RN, 59300-000",
      lat: -6.463113,
      lon: -37.095865,
      pq: "sob consulta (nenhum cardápio publicado lido nesta coleta, 18/12/2026). Comer e dormir na Olegário Vale — o formato pousada-restaurante clássico das cidades do Seridó. Horário não coletado — confirmar o horário de funcionamento."
    },
    {
      nome: "Armazém 400",
      tipo: "pizzaria",
      fonteNota: "Places/Google 5,0/5 · apenas 1 avaliação (coleta 18/12/2026) — amostra insignificante, registrada mas NÃO usada como nota; a ficha entra 'em coleta' de reputação, sem nota.",
      tel: "+55 84 99670-2525",
      endereco: "R. Felipe Guerra, s/n, Caicó/RN, 59300-000",
      lat: -6.459053,
      lon: -37.094374,
      pq: "sob consulta (nenhum cardápio publicado lido nesta coleta, 18/12/2026). A pizza da Felipe Guerra, no centro — o jantar coringa de quem está hospedado no miolão. Horário não coletado — confirmar o horário de funcionamento. O telefone é número móvel registrado como TELEFONE — não foi rotulado como WhatsApp em fonte oficial nesta coleta."
    },
    {
      nome: "Ponto dos Amigos",
      tipo: "restaurante brasileiro",
      fonteNota: "nenhuma nota com contagem de avaliações capturada nesta coleta (18/12/2026); a ficha entra 'em coleta' de reputação, sem nota.",
      endereco: "R. Generina Vale, 587, Caicó/RN, 59300-000",
      pq: "sob consulta (nenhum cardápio publicado lido nesta coleta, 18/12/2026). Restaurante de bairro da Generina Vale — entra pela base verificável de endereços da cidade. Telefone e coordenadas não localizados nesta coleta. Horário não coletado — confirmar o horário de funcionamento."
    },
    {
      nome: "Churrascaria Santa Cruz",
      tipo: "churrascaria",
      fonteNota: "nenhuma nota com contagem de avaliações capturada nesta coleta (18/12/2026); a ficha entra 'em coleta' de reputação, sem nota.",
      endereco: "R. Manoel Gonçalves de Melo, 465, Caicó/RN, 59300-000",
      pq: "sob consulta (nenhum cardápio publicado lido nesta coleta, 18/12/2026). A churrascaria da Manoel Gonçalves de Melo, no corredor de churrascarias da saída sul. Telefone e coordenadas não localizados nesta coleta. Horário não coletado — confirmar o horário de funcionamento."
    },
  ],
};

// ── PASSEIOS / ATRAÇÕES (8) ─────────────────────────────────────────────────
export const CAI_TOURS: Record<string, SeedTour[]> = {
  cai: [
    {
      nome: "Festa de Sant'Ana de Caicó",
      tipo: "festa religiosa e cultural · o maior evento sociorreligioso do RN",
      descricao: "A festa da padroeira na última semana de julho (dia de Sant'Ana: 26/07): novenário na Catedral, shows no Complexo Ilha de Sant'Ana, Pavilhão Cultural no Largo da Catedral, Feirinha de Sant'Ana e a FAMUSE (artesanato do Seridó). Edição 2026 (realizada): 22/07 a 02/08. É Patrimônio Cultural Imaterial do Brasil (IPHAN) — a primeira manifestação do RN com o título — e tem mais de 250 anos de tradição; a edição 2025 reuniu 345 mil pessoas e R$ 145,6 milhões de impacto econômico (Fecomércio RN).",
      preco: 0,
      precoTipo: "entrada",
      operadora: "Prefeitura de Caicó e Paróquia de Sant'Ana",
      fonte: "Prefeitura de Caicó, Paróquia de Sant'Ana e imprensa regional (coleta 18/12/2026)",
      pq: "grátis (acesso livre: programação religiosa, Pavilhão Cultural e shows da Ilha são gratuitos; itens beneficentes/pagos à parte, como o Jantar de Sant'Ana, ficam sob consulta — nenhum preço publicado localizado). A festa que é a razão de Caicó existir no mapa do Brasil: fé, forró, reencontro dos filhos da terra e a cidade inteira em função de Sant'Ana. Reservar hospedagem com meses de antecedência — a cidade lota."
    },
    {
      nome: "Carnaval de Caicó",
      tipo: "carnaval de rua · blocos tradicionais e frevo",
      descricao: "Um dos maiores carnavais de rua do RN, no período oficial do Carnaval (fev/mar): blocos tradicionais e frevo — o mais conhecido é a Ala Ursa do Poço de Sant'Ana. É o segundo grande pico de visitantes do ano na cidade.",
      preco: 0,
      precoTipo: "entrada",
      operadora: "Prefeitura de Caicó e blocos locais",
      fonte: "Secretaria Estadual de Turismo/RN e Prefeitura de Caicó (coleta 18/12/2026)",
      pq: "grátis (blocos de rua, acesso livre; camarotes/abadás de blocos específicos, quando houver, sob consulta — nenhum preço publicado localizado). O outro rosto de Caicó: se julho é de Sant'Ana, o Carnaval é da rua — bloco, frevo e a cidade cheia de novo, no calor do verão seridoense."
    },
    {
      nome: "Complexo Turístico Ilha de Sant'Ana",
      tipo: "complexo de eventos e lazer · ilha fluvial do Rio Seridó (anfiteatro e palco de shows)",
      descricao: "A ilha no meio do Rio Seridó que vira o palco do Seridó: anfiteatro, palco de shows e área de eventos na Av. Seridó, 309. É aqui que acontecem os grandes shows da Festa de Sant'Ana — e, no resto do ano, é o passeio de fim de tarde da cidade.",
      preco: 0,
      precoTipo: "entrada",
      fonte: "Places e Prefeitura de Caicó (coleta 18/12/2026)",
      pq: "grátis no dia a dia (acesso livre; eventos específicos podem ter ingresso — sob consulta). O palco do Seridó em ilha fluvial, a poucos metros do centro."
    },
    {
      nome: "Catedral de Sant'Ana",
      tipo: "igreja matriz / patrimônio religioso · Largo de Sant'Ana",
      descricao: "A catedral de duas torres de 1785 onde o novenário de Sant'Ana acontece há gerações — o marco zero afetivo e geográfico de Caicó, na Praça Mons. Walfredo Gurgel (Largo de Sant'Ana), R. Padre João Maria, 207, Centro.",
      preco: 0,
      precoTipo: "entrada",
      tel: "+55 84 3421-1610",
      fonte: "Places (registro da paróquia) e coleta 18/12/2026",
      pq: "grátis (acesso livre). O centro da Festa de Sant'Ana e do centro histórico — Catedral, Arco do Triunfo e casarões no mesmo largo. Telefone da paróquia pelo registro do Places."
    },
    {
      nome: "Museu do Seridó (UFRN)",
      tipo: "museu universitário · história e memória seridoense (R. Amaro Cavalcante, 123, Centro)",
      descricao: "A história do povo seridoense contada por quem a estuda: ciclos econômicos, vida no sertão e arte local, no museu da Universidade Federal do Rio Grande do Norte em Caicó — a parada que dá contexto a tudo o que se vê na cidade.",
      operadora: "Universidade Federal do Rio Grande do Norte (UFRN)",
      tel: "+55 84 99229-6575",
      fonte: "Places e UFRN (coleta 18/12/2026)",
      pq: "sob consulta: NENHUM preço de ingresso publicado foi lido nesta coleta (18/12/2026) — não se afirma gratuidade sem fonte; confirmar o regime de visitação com o museu. Telefone móvel do registro do Places (confirmar; não rotulado como WhatsApp)."
    },
    {
      nome: "Castelo de Engady",
      tipo: "ponto fotográfico EXTERNO · castelo em ruínas na caatinga (NÃO é visitação interna)",
      descricao: "Um castelo de tijolos em estilo medieval, com torres de ameia, construído no século XX por um antigo pároco da Catedral em plena caatinga, a ~5 km do centro por estrada de terra. ⚠️ ALERTA: o castelo foi comprado pelo Governo do Estado e encontra-se FECHADO E EM RUÍNAS/abandonado (fontes de 2026): sem estrutura nenhuma e com recomendação expressa de NÃO entrar nas partes que podem cair. A ficha é de contemplação e fotografia EXTERNA — nunca passeio vendável com visitação interna.",
      fonte: "Guias BrasilTurHub e ferias.tur.br e Places (coleta 18/12/2026)",
      pq: "acesso externo livre (sem bilheteria nem visitação estruturada). A foto mais improvável do Seridó — um castelo no meio da caatinga — hoje um ponto de contemplação externa, com o respeito que uma ruína pede. Ver o ALERTA na descrição antes de ir."
    },
    {
      nome: "Açude Itans",
      tipo: "açude e área de lazer · balneários e clubes nas margens, a ~6 km do centro",
      descricao: "Um dos maiores reservatórios do RN (capacidade de ~81 milhões de m³), com balneários, clubes (Iate Clube) e a Estação de Piscicultura nas margens: pôr do sol sobre a represa, banho de água doce e o peixe do próprio açude — o domingo clássico do caicoense, que muda com o nível da água (cheio depois das chuvas, é outro lugar).",
      preco: 0,
      precoTipo: "entrada",
      fonte: "Guia BrasilTurHub e Places (coleta 18/12/2026)",
      pq: "grátis nas margens (acesso livre; os serviços dos clubes/balneários são sob consulta — nenhum preço publicado localizado). O mar do sertão de Caicó."
    },
    {
      nome: "Gruta da Caridade",
      tipo: "gruta com pinturas rupestres · ecoturismo em área de serra (trilhas, rapel e escalada no entorno)",
      descricao: "A Caicó antes de Caicó: pinturas rupestres em gruta de serra, no mesmo passeio em que o Seridó mostra sua face de aventura. A visitação pede condutor local.",
      fonte: "Places e guias regionais (coleta 18/12/2026)",
      pq: "sob consulta: nenhuma operadora/condutor com preço publicado foi localizada nesta coleta (18/12/2026) — contratar condutor local antes de ir."
    },
  ],
};

// ── CARDÁPIOS ────────────────────────────────────────────────────────────────
// A base NÃO coletou nenhum cardápio com preços (restaurantes todos "sob
// consulta") — fica vazio de propósito, como nas fichas sem menu das
// demais cargas.
export const CAI_MENUS: Record<string, { estabNome: string; items: SeedMenuItem[] }[]> = {
  cai: [],
};

// ── MÍDIA DO DESTINO ─────────────────────────────────────────────────────────
// Nenhuma foto nesta carga (decisão da conferência): as fontes reais
// indicadas por ficha na base (galerias Places das casas e atrações,
// redes oficiais) entram em onda de fotos própria — mediaJson vazio.
export const CAI_DEST_MEDIA: Record<string, SeedMedia[]> = {};

export const CAI_PENDENCIAS: string[] = [
  "CAICÓ — Diárias das hospedagens: NENHUMA casa publica diária em motor/site oficial nesta coleta — ler tarifas nos canais oficiais das 18 casas (WhatsApp/site de cada uma); só então tratar o hotelDia (hoje R$ 290, parâmetro DECLARADO sobre referências de agregador) como firme.",
  "CAICÓ — Nota do Mercado apoiada em 2 casas: recoletar a nota Google/Booking das 16 hospedagens hoje 'em coleta' para a média não ficar apoiada só em Porto Bello 2 e Terra do Sol; idem restaurantes (só o Pimenta do Reino tem nota com volume).",
  "CAICÓ — WhatsApp das casas: só o Porto Bello 2 tem número rotulado como WhatsApp em fonte oficial. Confirmar casa a casa (site/Instagram oficial) antes de gravar qualquer `whats` — telefones móveis do Places NÃO viram WhatsApp por presunção.",
  "CAICÓ — Telefones a confirmar: Saint Palace, Casa da Picanha e Casa Seridó (registros com DDD de outro estado descartados como erro de base); Pousada Central (número lido em letreiro via guia local, não em fonte oficial da casa).",
  "CAICÓ — Guanabara × M J Viana Vale Hotel: confirmar se é razão social, troca de marca ou duas operações no mesmo endereço (Av. Seridó, 613) — a carga subiu com UMA ficha (Guanabara).",
  "CAICÓ — Natureza da Pousada Santa Clara: pousada × casa de temporada (registro divergente entre bases) — define se fica na lista de hospedagens.",
  "CAICÓ — Hotel Plaza: consta só da Expedia (referência de R$ 288/noite para 8–9/09/2026), sem registro local localizado — confirmar existência, endereço e contato se o proprietário quiser ampliar a lista além das 18.",
  "CAICÓ — Horários dos restaurantes: coleta de horários (3 fontes) ainda não feita — até lá, todas as casas com o aviso 'confirmar o horário de funcionamento'.",
  "CAICÓ — Museu do Seridó: confirmar regime e preço de visitação (nenhum preço publicado lido — a ficha está 'sob consulta', sem afirmar gratuidade).",
  "CAICÓ — Gruta da Caridade e Açude Itans: confirmar condutores/operadores locais e condições de visitação (nível do açude varia com a quadra chuvosa).",
  "CAICÓ — Taxa de turismo: busca registrada como 'não localizada' (sem busca dedicada em Diário Oficial/legislação); reconfirmar no Código Tributário municipal vigente antes de gravar zero definitivo.",
  "CAICÓ — Fotos: onda própria com as reais indicadas por ficha na base (galerias Places das casas e atrações; Instagram oficial do Porto Bello 2, Terra do Sol, Acantoar e Xique-Xique; Prefeitura/imprensa nas festas, com licença).",
  "CAICÓ — Coordenadas coladas na Av. Seridó: os registros de Guanabara, M J Viana Vale e Pousada O Paladar caem num raio de ~15 m — precisão de geocodificação da base; conferir em rodada futura.",
];
