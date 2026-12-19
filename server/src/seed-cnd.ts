// ── CONDE (BA) — DESTINO NOVO (18/12/2026) ─────────────────────────────────
// Base: coleta conferida em
// ~/workspace/goals/axis-travel-travel-curation-tool/files/coleta_conde_ba_2026-12-18.md
// (fontes públicas consultadas em 18/12/2026: Places, Booking via
// LetsBookHotel, Expedia/Hotéis.com, KAYAK, Klook, sites oficiais,
// Prefeitura de Conde/BA, IBGE, guias especializados e roteirização).
// Carga aprovada por Adelci em 18/12/2026 ("pode subir o Conde da
// Bahia"). Destino novo `cnd`, micro `ba-conde`. Quem insere no banco
// vivo é a passagem guardada loadCondeBaV1 em actions.ts (marcador
// "conde_ba_v1"), INSERT-only com dedupe por (destino, nome
// normalizado), reusando o inserter genérico das cargas
// Argentina/Uruguai/Mossoró; este módulo também entra no merge do
// SEED (banco fresco).
// ⚠️ HOMÔNIMO: este é o Conde da BAHIA (Linha Verde, Costa dos
// Coqueiros) — NÃO o Conde da Paraíba (Tambaba/Carapibus). O destino
// nasce do PED-AXIS-0020: um visitante de Fortaleza pesquisou "Cobó,
// Conde" e não achou na base; Cobó é povoado do Conde/BA (seção 5 da
// coleta), não restaurante nem localidade paraibana.
// Regras da coleta (as mesmas das cargas recentes):
// - preço SÓ onde publicado em canal oficial, com fonte e data; nesta
//   coleta NENHUMA casa publica diária oficial — as 4 referências
//   localizadas são de agregador/guia e ficam registradas como
//   referência datada no texto da ficha (pq), NUNCA como diária;
//   restaurantes e passeios idem: todos "sob consulta", salvo as
//   praias/atrações de entrada livre (preco 0, tipo "entrada");
// - nota externa primária = Booking (fonte uniforme desta coleta),
//   com as demais registradas na ficha (fonteNota/pq), lado a lado,
//   sem média e sem escolha silenciosa; hotéis em escala 0–10;
//   restaurantes em rExt na escala original 0–5, só com nº de
//   avaliações; a nota da ficha (nota/aval) segue a régua integrada
//   de 15/12/2026 quando há 2ª fonte COM volume (só Coco Beach e
//   Villages); fonte sem volume (guia do Oásis) NÃO entra; índice
//   composto de agregador (KAYAK) NÃO conta como fonte;
// - WhatsApp SÓ quando a fonte oficial rotula o número como WhatsApp:
//   nesta coleta, NENHUM número veio rotulado — todos os telefones
//   entram como `tel`, nenhum como `whats`;
// - NENHUMA casa desta carga tem fator de parceiro (nem campo, nem
//   menção): o fator é exclusivo da Bugaendrus;
// - as casas da SEDE (H19, R9–R11) entram no destino: a sede histórica
//   (Vila do Conde) é parte do produto turístico (passeio P10) e a
//   coleta as contou nas 31 hospedagens/13 restaurantes aprovados;
// - a ficha R13 da coleta (Barracas da Barra de Siribinha) NÃO vira
//   restaurante único, por instrução expressa da própria coleta: é um
//   conjunto de barracas e entra como experiência gastronômica dentro
//   do passeio P4. Restaurantes sobem, portanto, como 12 fichas;
// - as casas de TEMPORADA localizadas na coleta (Casa Sítio do Conde,
//   CASA ATRAENTE, Casa beiramar, Fazenda Góes — Cobó, Casa da Paz e
//   En(cantos) do Mar) ficam FORA desta carga, registradas em
//   CND_PENDENCIAS para decisão própria;
// - cardápios: a base NÃO coletou nenhum cardápio com preços —
//   CND_MENUS fica vazio de propósito.
// Parâmetros do destino (declarados, NÃO são preços ao cliente):
// - hotelDia R$ 285 = MEDIANA das referências de diária localizadas
//   (Ondas do Mar "a partir de R$ 120" em guia 2026; Oásis R$ 286/dia
//   em guia 2026; Villages ~R$ 500/diária em relato de hóspede) →
//   mediana R$ 286, parâmetro declarado em R$ 285, no precedente de
//   Tibau (mediana declarada de referências). NENHUMA das referências
//   é tarifa oficial de motor da casa — revisar quando houver diária
//   oficial (CND_PENDENCIAS).
// - alimDia R$ 130 = PARÂMETRO para vila de praia sem cardápio
//   publicado (precedente Mossoró R$ 120; Salvador, capital, R$ 220).
// - nota do destino 8,6 = MÉDIA das notas Booking (0–10) das 10
//   hospedagens avaliadas da coleta (convenção Argentina/RN Sul/
//   Mossoró): Coco Beach 8,6 · Don'Ana 9,6 · Bolandeira 9,1 ·
//   Villages 8,9 · Recanto do Mar 8,9 · Oásis 8,5 · Bela Bahia 8,3 ·
//   Bem Viver 8,3 · Costa do Sol 8,2 · Praia do Conde 7,9 → soma
//   86,3 ÷ 10 = 8,63. Alternativa registrada na coleta: trocando o
//   Coco Beach pela nota Expedia (9,2), a média seria 8,7 — a carga
//   usa 8,6 (fonte primária uniforme Booking), como aprovado.
// - taxas zeradas: NENHUMA taxa municipal de turismo foi localizada
//   nesta coleta — registrado como "não localizada", não como
//   inexistência confirmada (precedente Mossoró/Baía Formosa).
// - `snap` AUSENTE de propósito: nenhum snapshot de voo foi lido
//   nesta coleta (vooBase/vooKm usam o genérico 400/0,5 das demais
//   fichas baianas); os fatos de acesso aéreo ficam no snapNote.

import type { SeedDest, SeedEstab, SeedHotel, SeedMedia, SeedMenuItem, SeedTour } from "./seed";

export const CND_DESTINATIONS: SeedDest[] = [
  {
    id: "cnd",
    nome: "Conde (BA)",
    micro: "ba-conde",
    lat: -11.8553,
    lon: -37.5665,
    busca: "Conde",
    hotelDia: 285,
    alimDia: 130,
    taxaFixa: 0,
    taxaDia: 0,
    taxaUnica: 0,
    vooBase: 400,
    vooKm: 0.5,
    road: {
      for: { km: 1165, h: 12.9 },
      nat: { km: 924, h: 10.45 },
      jpa: { km: 758, h: 8.47 },
      rec: { km: 643, h: 7.05 },
    },
    pop: 0.05,
    desloc: 3,
    nota: 8.6,
    fit: { descanso: 0.95, praia: 0.95, gastronomia: 0.6, cultura: 0.55, aventura: 0.65, hotel: 0.6, regiao: 0.75, trabalho: 0.3 },
    transferH: 2.2,
    snapNote: "Base real coletada em 18/12/2026 (Places, Booking, Expedia/Hotéis.com, KAYAK, Klook, sites oficiais, Prefeitura de Conde/BA, IBGE, guias especializados e roteirização) — Conde (BA), município da APA do Litoral Norte (Costa dos Coqueiros/Linha Verde), 23.654 hab. (Censo 2022, IBGE), ~40 km de praias: NÃO confundir com o Conde da Paraíba (Tambaba) — foi essa confusão que gerou o PED-AXIS-0020, de um visitante que pesquisou 'Cobó, Conde'; o Cobó é povoado pesqueiro DESTE Conde baiano (festa de Santa Luzia em 12–13/12, Decreto municipal nº 050/2009). O destino na prática: sede histórica (Vila do Conde, origem colonial/jesuítica) a 6 km do mar + os povoados praianos de Sítio do Conde (centro turístico, coordenadas desta ficha: Av. Beira Mar), Barra do Itariri ao sul (foz do rio Itariri, ~13 km do Sítio), Siribinha ao norte (vila de pescadores na foz do rio Itapicuru, ~16 km por estrada de terra) e Poças (porto natural de onde saem os barcos). 31 hospedagens (10 com nota externa e volume, todas Booking), 12 restaurantes (nenhum com preço publicado — todos sob consulta) e 11 passeios/atrações (nenhum operador com preço oficial — todos sob consulta, salvo praias e patrimônio de entrada livre). PARÂMETROS DO MODELO (não são preços publicados): hotelDia R$ 285 = mediana declarada das referências de diária localizadas (todas de agregador/guia, nenhuma oficial: R$ 120/R$ 286/~R$ 500); alimDia R$ 130 = parâmetro de vila de praia sem cardápio publicado. NOTA DO DESTINO 8,6 = média das notas Booking das 10 hospedagens avaliadas (alternativa com a nota Expedia do Coco Beach: 8,7 — registrada, não usada). FATOS TRAVADOS: NENHUMA taxa municipal de turismo localizada nesta coleta — taxas zeradas como 'não localizada', não como inexistência. Distâncias com divergência registrada: Salvador→sede 178 km (Prefeitura/Wikipédia-texto) × 187 km (infobox da Wikipédia); a roteirização até o Sítio do Conde dá 187 km/~2h16 ao centro de Salvador e 166 km/~2h01 ao aeroporto SSA (guias: 160 km/2h15) — transferH 2,2 cobre a faixa; aeroporto de Aracaju (AJU) é alternativa real: 155 km/~2h10. Como chegar: BA-099 (Estrada do Coco + Linha Verde) até o trevo do Conde e BA-233 asfaltada por 6 km até o Sítio; ônibus direto da rodoviária de Salvador para a praia de Sítio do Conde, ~2h30 (empresa não confirmada nesta coleta). Melhor época: setembro a março (período mais seco); inverno (jun–ago) é o mais chuvoso do litoral norte baiano; a Festa de Santa Luzia do Cobó (12–13/12) abre a alta estação. vooBase/vooKm (400/0,5) são o genérico das fichas baianas, SEM snapshot de voo lido — nenhum voo é prometido por esta ficha.",
  },
];

// ── HOSPEDAGENS (31) ────────────────────────────────────────────────────────
export const CND_HOTELS: Record<string, SeedHotel[]> = {
  cnd: [
    {
      nome: "Hotel Coco Beach",
      tipo: "hotel · 22 UHs, piscina e restaurante — a casa estruturada do destino, na estrada Sítio–Barra do Itariri",
      nota: 8.9,
      aval: 315,
      fonteNota: "Booking 8,6/10 · 156 avaliações (via LetsBookHotel, coleta 18/12/2026) — fonte primária da ficha. Divergências registradas: Expedia/Hotéis.com 9,2/10 · ~159 avaliações; KAYAK 9,1/10 · 769 (índice composto de agregador — só referência, NÃO conta como fonte). ‖ Nota integrada (régua de 15/12/2026): Booking 8,6·156 + Expedia 9,2·159 = 8,90 · 315 avaliações.",
      tel: "+55 75 3449-1171",
      site: "https://hotelcocobeach.com.br",
      endereco: "Estrada da Barra do Itariri, km 2, Conde/BA (entre o Sítio do Conde e a Barra do Itariri)",
      pq: "sob consulta no site oficial (nenhuma diária oficial publicada localizada nesta coleta, 18/12/2026). Referências de agregador, datadas e rotuladas — NÃO são a diária da casa: Expedia exibia 'a partir de US$ 71' para 20/12/2026 (leitura de 18/12/2026) e a Klook, € 55,23 como menor preço em 30 dias (24/11/2026). O hotel entre o Sítio e a Barra do Itariri: 22 UHs, piscina, restaurante próprio à la carte até 21h e café buffet (ficha de restaurante própria). Transfer do aeroporto publicado na Klook (ficha da propriedade): R$ 350/veículo por trecho — referência datada, não tarifa oficial. DIVERGÊNCIA DE TELEFONE registrada: (75) 3449-1171 (Places/site) × (75) 3449-1300 (KAYAK) — a ficha usa o do Places/site; reconfirmar no site oficial antes de uso comercial. WhatsApp não localizado com rótulo em fonte oficial nesta coleta."
    },
    {
      nome: "Pousada Don'Ana",
      tipo: "pousada · Sítio do Conde, a 70 m da praia",
      nota: 9.6,
      aval: 61,
      fonteNota: "Booking 9,6/10 · 61 avaliações (coleta 18/12/2026) — a maior nota entre as hospedagens avaliadas do destino.",
      endereco: "Rua do Açúcar, Sítio do Conde, Conde/BA (a 70 m da praia)",
      pq: "sob consulta (nenhuma diária publicada em canal oficial localizada nesta coleta, 18/12/2026). A nota mais alta do destino no Booking (9,6 · 61). Contato oficial não localizado nesta coleta; WhatsApp não localizado com rótulo em fonte oficial."
    },
    {
      nome: "Hotel Fazenda Bolandeira",
      tipo: "hotel fazenda · zona rural, na BA-099",
      nota: 9.1,
      aval: 37,
      fonteNota: "Booking 9,1/10 · 37 avaliações (coleta 18/12/2026).",
      endereco: "Fazenda Bolandeira, BA-099, Conde/BA (zona rural)",
      pq: "sob consulta (nenhuma diária publicada em canal oficial localizada nesta coleta, 18/12/2026). O hotel fazenda da BA-099 — a opção de campo do destino, fora do eixo de praia. Contato oficial não localizado nesta coleta."
    },
    {
      nome: "Pousada Villages do Sítio",
      tipo: "pousada · 5 apartamentos mobiliados com cozinha e café da manhã, na Av. Beira Mar",
      nota: 9.4,
      aval: 52,
      fonteNota: "Booking 8,9/10 · 15 avaliações (coleta 18/12/2026) — fonte primária da ficha. Divergência registrada: Places/Google 4,8/5 · 37 avaliações (→ 9,6/10, conversão ×2 declarada) — lado a lado, sem média. ‖ Nota integrada (régua de 15/12/2026): Booking 8,9·15 + Google 9,6·37 = 9,40 · 52 avaliações.",
      tel: "+55 75 99941-8484",
      site: "https://instagram.com/pousadavillagesdositio",
      endereco: "Av. Beira Mar, 35, Sítio do Conde, Conde/BA",
      pq: "sob consulta (nenhuma diária publicada em canal oficial localizada nesta coleta, 18/12/2026). Referência FRACA, rotulada: relato de hóspede no Google cita R$ 1.500 por 3 diárias (~R$ 500/diária, sem data) — não é tarifa publicada. Apartamentos mobiliados com cozinha: formato bom para estada longa em família. O telefone é número móvel registrado como TELEFONE — não foi rotulado como WhatsApp em fonte oficial nesta coleta."
    },
    {
      nome: "Recanto do Mar",
      tipo: "pousada com restaurante e bar · Poças",
      nota: 8.9,
      aval: 18,
      fonteNota: "Booking 8,9/10 · 18 avaliações (coleta 18/12/2026).",
      endereco: "Rua Principal de Poças, Poças, Conde/BA",
      pq: "sob consulta (nenhuma diária publicada em canal oficial localizada nesta coleta, 18/12/2026). A pousada de Poças, o povoado de pescadores de onde saem os barcos pelos rios — tem restaurante e bar próprios (ficha de restaurante própria). Contato oficial não localizado nesta coleta."
    },
    {
      nome: "Hotel Pousada Oásis",
      tipo: "hotel pousada · Av. Beira Mar do Sítio do Conde",
      nota: 8.5,
      aval: 8,
      fonteNota: "Booking 8,5/10 · 8 avaliações (coleta 18/12/2026) — amostra pequena, registrada com o sinal. Divergência registrada: guia Dicas de Viagem (2026) cita 9,3 SEM volume — fonte sem volume não entra na nota nem na integração; fica registrada aqui.",
      tel: "+55 75 3449-1105",
      site: "https://hotelpousadaoasis.com.br",
      endereco: "Av. Beira Mar, 30, Sítio do Conde, Conde/BA",
      pq: "sob consulta no site oficial (nenhuma diária oficial publicada localizada nesta coleta, 18/12/2026). Referência de guia, secundária e rotulada: Dicas de Viagem (2026) cita R$ 286/dia — não é tarifa oficial da casa. Na Av. Beira Mar do Sítio, com site oficial próprio."
    },
    {
      nome: "B&B Bela Bahia",
      tipo: "bed & breakfast · Poças, a 20 m do mar, com piscina e refeições",
      nota: 8.3,
      aval: 34,
      fonteNota: "Booking 8,3/10 · 34 avaliações (coleta 18/12/2026).",
      endereco: "Rua Principal, Poças, Conde/BA (Caixa Postal 003)",
      pq: "sob consulta (nenhuma diária publicada em canal oficial localizada nesta coleta, 18/12/2026). B&B a 20 m do mar em Poças, com piscina, café e refeições — hospedagem de povoado, no ritmo da vila de pescadores. Contato oficial não localizado nesta coleta."
    },
    {
      nome: "Bem Viver Pousada",
      tipo: "pousada · Av. Beira Mar, a 50 m da praia, recepção 24h",
      nota: 8.3,
      aval: 41,
      fonteNota: "Booking 8,3/10 · 41 avaliações (coleta 18/12/2026).",
      endereco: "Av. Beira Mar, 25, Sítio do Conde, Conde/BA",
      pq: "sob consulta (nenhuma diária publicada em canal oficial localizada nesta coleta, 18/12/2026). Na Av. Beira Mar do Sítio, a 50 m da praia, com recepção 24h. Contato oficial não localizado nesta coleta."
    },
    {
      nome: "Hotel Costa do Sol",
      tipo: "hotel 3 estrelas · piscina, no Sítio do Conde",
      nota: 8.2,
      aval: 40,
      fonteNota: "Booking 8,2/10 · 40 avaliações (coleta 18/12/2026).",
      endereco: "Tv. Hermógenes Gomes, Sítio do Conde, Conde/BA",
      pq: "sob consulta (nenhuma diária publicada em canal oficial localizada nesta coleta, 18/12/2026). Hotel 3 estrelas com piscina no miolo do Sítio. Contato oficial não localizado nesta coleta."
    },
    {
      nome: "Hotel Praia do Conde",
      tipo: "hotel · piscina, jardim e restaurante, no Sítio do Conde",
      nota: 7.9,
      aval: 49,
      fonteNota: "Booking 7,9/10 · 49 avaliações (coleta 18/12/2026) — a menor nota do conjunto avaliado, registrada sem suavizar.",
      endereco: "Tv. Arsenio Mendes, s/n, Sítio do Conde, Conde/BA",
      pq: "sob consulta (nenhuma diária publicada em canal oficial localizada nesta coleta, 18/12/2026). Hotel com piscina, jardim e restaurante no Sítio; a nota 7,9 é a menor das avaliadas do destino — registrada como coletada. Contato oficial não localizado nesta coleta."
    },
    {
      nome: "Pousada Ondas do Mar",
      tipo: "pousada · Siribinha",
      fonteNota: "nenhuma nota primária com contagem de avaliações localizada nesta coleta (18/12/2026) — o guia Quero Viajar Mais (2026) cita '★ 9,0' e diária 'a partir de R$ 120' SEM volume declarado: referência secundária de guia, registrada na ficha, que NÃO entra como nota. A ficha entra 'em coleta' de reputação, sem nota.",
      tel: "+55 61 98126-2526",
      endereco: "R. Principal, 8, Siribinha, Conde/BA",
      pq: "sob consulta (nenhuma diária publicada em canal oficial localizada nesta coleta, 18/12/2026). Referência de guia, secundária e rotulada: Quero Viajar Mais (2026) cita diária 'a partir de R$ 120' — não é tarifa oficial. Pousada da vila de pescadores de Siribinha, na foz do Itapicuru. O telefone tem DDD 61 (número do proprietário, como publicado no Places) — registrado como TELEFONE, sem rótulo de WhatsApp. ATENÇÃO: o mesmo número aparece na Pousada Sonho do Mar (Sítio) — possível mesmo proprietário; registrado, NÃO fundido."
    },
    {
      nome: "Pousada Dos Orixás",
      tipo: "pousada · Praia de Siribinha",
      fonteNota: "nenhuma nota com contagem de avaliações capturada nesta coleta (18/12/2026) — Places sem nota lida para este registro; a ficha entra 'em coleta' de reputação, sem nota.",
      tel: "+55 75 3449-9060",
      endereco: "Praia de Siribinha, 306, Siribinha, Conde/BA",
      pq: "sob consulta (nenhuma diária publicada em canal oficial localizada nesta coleta, 18/12/2026). Existe e ativa em Siribinha (Places). O telefone é registrado como TELEFONE — não foi rotulado como WhatsApp em fonte oficial nesta coleta."
    },
    {
      nome: "Pousada Yemanjá",
      tipo: "pousada · Siribinha, em frente à praia, com piscina e café completo",
      fonteNota: "nenhuma nota com contagem de avaliações capturada nesta coleta (18/12/2026) — a ficha entra 'em coleta' de reputação, sem nota.",
      tel: "+55 75 99716-9643",
      endereco: "Rua Barra Grande, km 23, Siribinha, Conde/BA",
      pq: "sob consulta (nenhuma diária publicada em canal oficial localizada nesta coleta, 18/12/2026). Em frente à praia de Siribinha, com quartos, piscina e café completo (Bahia Terra). O telefone é número móvel registrado como TELEFONE — não foi rotulado como WhatsApp em fonte oficial nesta coleta."
    },
    {
      nome: "Pousada Beira Mar",
      tipo: "pousada · Siribinha",
      fonteNota: "nenhuma nota com contagem de avaliações capturada nesta coleta (18/12/2026) — a ficha entra 'em coleta' de reputação, sem nota.",
      tel: "+55 75 99989-3378",
      endereco: "Siribinha, Conde/BA",
      pq: "sob consulta (nenhuma diária publicada em canal oficial localizada nesta coleta, 18/12/2026). Existe e ativa em Siribinha (Places). O telefone é número móvel registrado como TELEFONE — não foi rotulado como WhatsApp em fonte oficial nesta coleta."
    },
    {
      nome: "Pousada Sol de Verão",
      tipo: "pousada · centro do povoado de Siribinha",
      fonteNota: "nenhuma nota com contagem de avaliações capturada nesta coleta (18/12/2026) — a ficha entra 'em coleta' de reputação, sem nota.",
      tel: "+55 75 99967-6591",
      endereco: "Centro do povoado de Siribinha, Conde/BA",
      pq: "sob consulta (nenhuma diária publicada em canal oficial localizada nesta coleta, 18/12/2026). 'Organizada, confortável, ótimo custo-benefício' (Bahia Terra) — descrição de guia, não nota. O telefone é número móvel registrado como TELEFONE — não foi rotulado como WhatsApp em fonte oficial nesta coleta."
    },
    {
      nome: "Eco Tur Siribinha — Casa 2",
      tipo: "hospedagem comunitária · casa de morador (turismo comunitário de Siribinha)",
      fonteNota: "nenhuma nota com contagem de avaliações capturada nesta coleta (18/12/2026) — a ficha entra 'em coleta' de reputação, sem nota.",
      endereco: "Distrito de Siribinha, Conde/BA (Eco Tur Siribinha — Casa 2)",
      pq: "sob consulta (nenhuma diária publicada em canal oficial localizada nesta coleta, 18/12/2026). Turismo comunitário: casa de morador de Siribinha aberta à hospedagem — o modelo de base comunitária do destino. Contato oficial não localizado nesta coleta."
    },
    {
      nome: "Pousada Ielanja",
      tipo: "pousada · eixo Siribinha–Poças (localização a confirmar)",
      fonteNota: "nenhuma nota com contagem de avaliações capturada nesta coleta (18/12/2026) — a ficha entra 'em coleta' de reputação, sem nota.",
      tel: "+55 75 99957-1847",
      endereco: "Siribinha, Conde/BA (endereço de registro do Places)",
      pq: "sob consulta (nenhuma diária publicada em canal oficial localizada nesta coleta, 18/12/2026). Existe (Places), mas as coordenadas do registro caem ao norte (-11,714), possivelmente já na zona de Poças/Cobó — localização exata A CONFIRMAR antes de qualquer uso geográfico (pendência registrada na coleta). O telefone é número móvel registrado como TELEFONE — não foi rotulado como WhatsApp em fonte oficial nesta coleta."
    },
    {
      nome: "Pousada Barra do Itariri",
      tipo: "pousada · povoado da Barra do Itariri",
      fonteNota: "nenhuma nota com contagem de avaliações capturada nesta coleta (18/12/2026) — a ficha entra 'em coleta' de reputação, sem nota.",
      endereco: "Travessa Lino Gomes, Barra do Itariri, Conde/BA",
      pq: "sob consulta (nenhuma diária publicada em canal oficial localizada nesta coleta, 18/12/2026). A pousada do povoado da Barra — base para a foz do rio Itariri e suas piscinas naturais (passeio próprio). Contato oficial não localizado nesta coleta."
    },
    {
      nome: "Pousada Paraíso do Conde",
      tipo: "pousada · sede municipal",
      fonteNota: "nenhuma nota com contagem de avaliações capturada nesta coleta (18/12/2026) — a ficha entra 'em coleta' de reputação, sem nota.",
      endereco: "Rua Brasilina Aguiar, Conde/BA (sede)",
      pq: "sob consulta (nenhuma diária publicada em canal oficial localizada nesta coleta, 18/12/2026). A pousada da sede municipal, a 6 km do mar — serve a quem vem pela Vila histórica e pelo eixo da BA-099. Contato oficial não localizado nesta coleta."
    },
    {
      nome: "Pousada Marinheiro",
      tipo: "pousada · Cond. Praia Mares, Sítio do Conde",
      fonteNota: "nenhuma nota com contagem de avaliações capturada nesta coleta (18/12/2026) — a ficha entra 'em coleta' de reputação, sem nota.",
      endereco: "Rua F, 1, Cond. Praia Mares, Sítio do Conde, Conde/BA",
      pq: "sob consulta (nenhuma diária publicada em canal oficial localizada nesta coleta, 18/12/2026). Existe e ativa no condomínio Praia Mares (Places). Contato oficial não localizado nesta coleta."
    },
    {
      nome: "Pousada CABEN",
      tipo: "pousada · Cond. Praia Mares, Sítio do Conde — tem site próprio",
      fonteNota: "nenhuma nota com contagem de avaliações capturada nesta coleta (18/12/2026) — a ficha entra 'em coleta' de reputação, sem nota.",
      tel: "+55 61 3966-4545",
      site: "https://caben.com.br",
      endereco: "Cond. Praia Mares, Rua F, Casa 264, Sítio do Conde, Conde/BA",
      pq: "sob consulta (nenhuma diária lida no site próprio nesta coleta, 18/12/2026). Uma das poucas pousadas do Sítio com site próprio (caben.com.br). O telefone tem DDD 61, como publicado — registrado como TELEFONE, sem rótulo de WhatsApp."
    },
    {
      nome: "Pousada Lírio dos Vales",
      tipo: "pousada · Av. Beira Mar do Sítio do Conde",
      fonteNota: "nenhuma nota com contagem de avaliações capturada nesta coleta (18/12/2026) — a ficha entra 'em coleta' de reputação, sem nota.",
      tel: "+55 75 99979-5351",
      endereco: "Av. Beira Mar, 21, Sítio do Conde, Conde/BA",
      pq: "sob consulta (nenhuma diária publicada em canal oficial localizada nesta coleta, 18/12/2026). Existe e ativa na Av. Beira Mar (Places). O telefone é número móvel registrado como TELEFONE — não foi rotulado como WhatsApp em fonte oficial nesta coleta."
    },
    {
      nome: "Pousada Portal do Conde",
      tipo: "pousada · Sítio do Conde",
      fonteNota: "nenhuma nota com contagem de avaliações capturada nesta coleta (18/12/2026) — a ficha entra 'em coleta' de reputação, sem nota.",
      tel: "+55 75 99921-6499",
      endereco: "Tv. Hermógenes Gomes, 110, Sítio do Conde, Conde/BA",
      pq: "sob consulta (nenhuma diária publicada em canal oficial localizada nesta coleta, 18/12/2026). Existe e ativa no Sítio (Places). O telefone é número móvel registrado como TELEFONE — não foi rotulado como WhatsApp em fonte oficial nesta coleta."
    },
    {
      nome: "Pousada Talismã",
      tipo: "pousada · Sítio do Conde",
      fonteNota: "nenhuma nota com contagem de avaliações capturada nesta coleta (18/12/2026) — a ficha entra 'em coleta' de reputação, sem nota.",
      tel: "+55 71 98607-0726",
      endereco: "Rua F, Quadra L, Sítio do Conde, Conde/BA",
      pq: "sob consulta (nenhuma diária publicada em canal oficial localizada nesta coleta, 18/12/2026). Existe e ativa no Sítio (Places). O telefone tem DDD 71, como publicado — registrado como TELEFONE, sem rótulo de WhatsApp."
    },
    {
      nome: "Pousada Maresia",
      tipo: "pousada · Sítio do Conde, na rua da igreja",
      fonteNota: "nenhuma nota com contagem de avaliações capturada nesta coleta (18/12/2026) — a ficha entra 'em coleta' de reputação, sem nota.",
      tel: "+55 75 99995-4086",
      endereco: "R. da Igreja, 71, Sítio do Conde, Conde/BA",
      pq: "sob consulta (nenhuma diária publicada em canal oficial localizada nesta coleta, 18/12/2026). Existe e ativa no Sítio (Places). O telefone é número móvel registrado como TELEFONE, como publicado no Places — não foi rotulado como WhatsApp em fonte oficial nesta coleta."
    },
    {
      nome: "Pousada Laia",
      tipo: "pousada · BA-233, entrada do Sítio do Conde",
      fonteNota: "nenhuma nota com contagem de avaliações capturada nesta coleta (18/12/2026) — a ficha entra 'em coleta' de reputação, sem nota.",
      tel: "+55 71 4042-0336",
      endereco: "BA-233, 39, Sítio do Conde, Conde/BA",
      pq: "sob consulta (nenhuma diária publicada em canal oficial localizada nesta coleta, 18/12/2026). Existe e ativa na BA-233 (Places). O telefone tem DDD 71, como publicado — registrado como TELEFONE, sem rótulo de WhatsApp."
    },
    {
      nome: "Pousada Casa de Tania",
      tipo: "pousada · Av. Beira Mar do Sítio do Conde",
      fonteNota: "nenhuma nota com contagem de avaliações capturada nesta coleta (18/12/2026) — a ficha entra 'em coleta' de reputação, sem nota.",
      tel: "+55 75 99904-4945",
      endereco: "Av. Beira Mar, s/n, Sítio do Conde, Conde/BA",
      pq: "sob consulta (nenhuma diária publicada em canal oficial localizada nesta coleta, 18/12/2026). Existe e ativa na Av. Beira Mar (Places). O telefone é número móvel registrado como TELEFONE — não foi rotulado como WhatsApp em fonte oficial nesta coleta."
    },
    {
      nome: "Pousada Sonho do Mar",
      tipo: "pousada · BA-233, entrada do Sítio do Conde",
      fonteNota: "nenhuma nota com contagem de avaliações capturada nesta coleta (18/12/2026) — a ficha entra 'em coleta' de reputação, sem nota.",
      tel: "+55 61 98126-2526",
      endereco: "BA-233, 39, Sítio do Conde, Conde/BA",
      pq: "sob consulta (nenhuma diária publicada em canal oficial localizada nesta coleta, 18/12/2026). Existe e ativa na BA-233 (Places). ATENÇÃO: o telefone é o MESMO da Pousada Ondas do Mar (Siribinha), com DDD 61 — possível mesmo proprietário; registrado como publicado, NÃO fundido, e sem rótulo de WhatsApp."
    },
    {
      nome: "Pousada Hawai",
      tipo: "pousada · Cond. Praia Mares, Sítio do Conde",
      fonteNota: "nenhuma nota com contagem de avaliações capturada nesta coleta (18/12/2026) — a ficha entra 'em coleta' de reputação, sem nota.",
      tel: "+55 75 3449-1194",
      site: "https://instagram.com/pousadahawai",
      endereco: "Cond. Praia Mares, Sítio do Conde, Conde/BA",
      pq: "sob consulta (nenhuma diária publicada em canal oficial localizada nesta coleta, 18/12/2026). Existe e ativa no condomínio Praia Mares (Places), com Instagram próprio (@pousadahawai)."
    },
    {
      nome: "Pousada De Edna",
      tipo: "pousada · Cond. Praia Mares, Sítio do Conde",
      fonteNota: "nenhuma nota com contagem de avaliações capturada nesta coleta (18/12/2026) — a ficha entra 'em coleta' de reputação, sem nota.",
      tel: "+55 71 99720-5491",
      endereco: "Cond. Praia Mares, Sítio do Conde, Conde/BA",
      pq: "sob consulta (nenhuma diária publicada em canal oficial localizada nesta coleta, 18/12/2026). Existe e ativa no condomínio Praia Mares (Places). O telefone tem DDD 71, como publicado — registrado como TELEFONE, sem rótulo de WhatsApp."
    },
    {
      nome: "Pousada e Restaurante da Chumbrica",
      tipo: "pousada com restaurante próprio · Sítio do Conde",
      fonteNota: "nenhuma nota com contagem de avaliações capturada nesta coleta (18/12/2026) — a ficha entra 'em coleta' de reputação, sem nota.",
      tel: "+55 75 99848-9276",
      endereco: "R. do Açúcar, Sítio do Conde, Conde/BA",
      pq: "sob consulta (nenhuma diária publicada em canal oficial localizada nesta coleta, 18/12/2026). Pousada com restaurante próprio na Rua do Açúcar (ficha de restaurante própria). O telefone é número móvel registrado como TELEFONE — não foi rotulado como WhatsApp em fonte oficial nesta coleta."
    },
  ],
};

// ── RESTAURANTES (12) ───────────────────────────────────────────────────────
// A coleta lista 13 linhas (R1–R13); a R13 (Barracas da Barra de
// Siribinha) é um CONJUNTO de barracas e, por instrução expressa da
// coleta, entra como experiência gastronômica do passeio P4 — não
// como restaurante único. Daí 12 fichas nesta seção.
export const CND_ESTABLISHMENTS: Record<string, SeedEstab[]> = {
  cnd: [
    {
      nome: "Restaurante Coco Beach",
      tipo: "restaurante do Hotel Coco Beach · à la carte e café buffet",
      fonteNota: "sem nota própria localizada nesta coleta (18/12/2026) — as notas 8,6/9,2 são do HOTEL, não do restaurante; a ficha entra sem nota.",
      endereco: "Estrada da Barra do Itariri, km 2, Conde/BA (dentro do Hotel Coco Beach)",
      pq: "sob consulta (sem preço publicado localizado, 18/12/2026). Restaurante do Hotel Coco Beach: à la carte até 21h e café buffet (site oficial do hotel). Aberto a não-hóspedes: a confirmar com a casa."
    },
    {
      nome: "Restaurante Recanto do Sítio",
      tipo: "brasileira · moqueca e virado, no Sítio do Conde",
      fonteNota: "nenhuma nota com contagem de avaliações capturada nesta coleta (18/12/2026) — a ficha entra 'em coleta' de reputação, sem nota.",
      tel: "+55 75 99920-1011",
      endereco: "R. Socorro, 62 / Pr. Arsênio Mendes, Sítio do Conde, Conde/BA",
      horarioTxt: "7h–21h (Places)",
      abreAlmoco: true,
      abreJantar: true,
      pq: "sob consulta (sem preço publicado localizado, 18/12/2026). Moqueca e virado no cardápio (Places) — a mesa regional do Sítio, das 7h às 21h. O telefone é número móvel registrado como TELEFONE — não foi rotulado como WhatsApp em fonte oficial nesta coleta."
    },
    {
      nome: "Kiosk do Beto",
      tipo: "quiosque beira-mar · frutos do mar",
      fonteNota: "nenhuma nota com contagem de avaliações capturada nesta coleta (18/12/2026) — a ficha entra 'em coleta' de reputação, sem nota.",
      endereco: "Av. Beira Mar, 25, Sítio do Conde, Conde/BA",
      pq: "sob consulta (sem preço publicado localizado, 18/12/2026). Quiosque de frutos do mar na beira-mar do Sítio (Places). Contato oficial não localizado nesta coleta."
    },
    {
      nome: "Restaurante Top Beach",
      tipo: "restaurante · Av. Beira Mar do Sítio do Conde",
      fonteNota: "nenhuma nota com contagem de avaliações capturada nesta coleta (18/12/2026) — a ficha entra 'em coleta' de reputação, sem nota.",
      tel: "+55 83 98822-1320",
      site: "https://instagram.com/topbeachreal",
      endereco: "Av. Beira Mar, s/n, Sítio do Conde, Conde/BA",
      horarioTxt: "11h–23h (Places)",
      abreAlmoco: true,
      abreJantar: true,
      pq: "sob consulta (sem preço publicado localizado, 18/12/2026). Na Av. Beira Mar, com Instagram próprio (@topbeachreal) e horário longo (11h–23h). DIVERGÊNCIA REGISTRADA (D10 da coleta): o telefone publicado no Places tem DDD 83 (Paraíba), quando o esperado na Bahia é 75 — registrado COMO PUBLICADO, sem correção silenciosa; reconfirmar antes de uso comercial."
    },
    {
      nome: "Restaurante Bom de Garfo",
      tipo: "brasileira · faixa econômica (Places), na Av. Beira Mar",
      fonteNota: "nenhuma nota com contagem de avaliações capturada nesta coleta (18/12/2026) — a ficha entra 'em coleta' de reputação, sem nota.",
      tel: "+55 75 99952-5424",
      endereco: "Av. Beira Mar, Sítio do Conde, Conde/BA",
      horarioTxt: "9h–22h (Places)",
      abreAlmoco: true,
      abreJantar: true,
      pq: "sob consulta (sem preço publicado localizado, 18/12/2026). A opção econômica da Av. Beira Mar (faixa de preço do Places), das 9h às 22h. O telefone é número móvel registrado como TELEFONE — não foi rotulado como WhatsApp em fonte oficial nesta coleta."
    },
    {
      nome: "Barraca e Restaurante Lopanna",
      tipo: "barraca de praia com restaurante · beira-mar do Sítio do Conde",
      rExt: 5.0,
      nAval: 5,
      fonteNota: "Places/Google 5,0/5 · apenas 5 avaliações (coleta 18/12/2026) — AMOSTRA MÍNIMA: registrada com a ressalva expressa da coleta de não usar esta nota como destaque sem a ressalva. Restaurante mantém a escala original 0–5.",
      endereco: "Beira-mar do Sítio do Conde, Conde/BA",
      horarioTxt: "9h–17h (Places)",
      abreAlmoco: true,
      abreJantar: false,
      pq: "sob consulta (sem preço publicado localizado, 18/12/2026). Barraca de praia com restaurante no Sítio, em horário de praia (9h–17h) — não entra em slot de jantar. A nota 5,0 tem amostra mínima (5 avaliações): ver a ressalva na fonteNota."
    },
    {
      nome: "Pousada e Restaurante da Chumbrica",
      tipo: "restaurante da pousada homônima · Sítio do Conde",
      fonteNota: "nenhuma nota com contagem de avaliações capturada nesta coleta (18/12/2026) — a ficha entra 'em coleta' de reputação, sem nota.",
      tel: "+55 75 99848-9276",
      endereco: "R. do Açúcar, Sítio do Conde, Conde/BA",
      pq: "sob consulta (sem preço publicado localizado, 18/12/2026). O restaurante da Pousada da Chumbrica, na Rua do Açúcar (a hospedagem tem ficha própria). O telefone é número móvel registrado como TELEFONE — não foi rotulado como WhatsApp em fonte oficial nesta coleta."
    },
    {
      nome: "Restaurante Mar do Sertão",
      tipo: "parada de estrada tradicional · BA-099, km 158",
      fonteNota: "nenhuma nota com contagem de avaliações capturada nesta coleta (18/12/2026) — a ficha entra 'em coleta' de reputação, sem nota.",
      tel: "+55 75 99908-3971",
      endereco: "BA-099, km 158, Conde/BA (zona da sede)",
      horarioTxt: "7h–15h (Places)",
      abreAlmoco: true,
      abreJantar: false,
      pq: "sob consulta (sem preço publicado localizado, 18/12/2026). A parada de estrada tradicional de quem cruza a Linha Verde pela BA-099 — horário de estrada (7h–15h), só almoço: não entra em slot de jantar. O telefone é número móvel registrado como TELEFONE — não foi rotulado como WhatsApp em fonte oficial nesta coleta."
    },
    {
      nome: "Restaurante da July",
      tipo: "restaurante · sede municipal",
      fonteNota: "nenhuma nota com contagem de avaliações capturada nesta coleta (18/12/2026) — a ficha entra 'em coleta' de reputação, sem nota.",
      endereco: "Conde/BA (sede)",
      pq: "sob consulta (sem preço publicado localizado, 18/12/2026). Restaurante da sede municipal (Places) — atende a Vila histórica e quem está de passagem pela BA-099. Contato oficial não localizado nesta coleta."
    },
    {
      nome: "Restaurante e Pizzaria Coquinhos",
      tipo: "pizzaria e restaurante · sede municipal",
      fonteNota: "nenhuma nota com contagem de avaliações capturada nesta coleta (18/12/2026) — a ficha entra 'em coleta' de reputação, sem nota.",
      endereco: "Conde/BA (sede)",
      pq: "sob consulta (sem preço publicado localizado, 18/12/2026). Pizzaria/restaurante da sede (Places). Contato oficial não localizado nesta coleta."
    },
    {
      nome: "Pizzaria e Restaurante Margarita",
      tipo: "pizzaria e restaurante · sede municipal",
      fonteNota: "nenhuma nota com contagem de avaliações capturada nesta coleta (18/12/2026) — a ficha entra 'em coleta' de reputação, sem nota.",
      endereco: "Conde/BA (sede)",
      pq: "sob consulta (sem preço publicado localizado, 18/12/2026). Pizzaria/restaurante da sede (Places). Contato oficial não localizado nesta coleta."
    },
    {
      nome: "Recanto do Mar (restaurante)",
      tipo: "restaurante e bar da Pousada Recanto do Mar · Poças",
      fonteNota: "sem nota própria localizada nesta coleta (18/12/2026) — a nota 8,9 · 18 é da HOSPEDAGEM; a ficha entra sem nota.",
      endereco: "Rua Principal de Poças, Poças, Conde/BA (na Pousada Recanto do Mar)",
      pq: "sob consulta (sem preço publicado localizado, 18/12/2026). Restaurante e bar da pousada de Poças — a mesa do povoado de onde saem os barcos. Aberto a não-hóspedes: a confirmar com a casa."
    },
  ],
};

// ── PASSEIOS / ATRAÇÕES (11) ────────────────────────────────────────────────
export const CND_TOURS: Record<string, SeedTour[]> = {
  cnd: [
    {
      nome: "Praia de Sítio do Conde",
      tipo: "praia principal do destino · mar calmo e morno, barracas e calçadão da Av. Beira Mar",
      descricao: "A praia-base do destino: mar calmo e morno, areia clara, barracas e quiosques e o calçadão da Av. Beira Mar, onde fica a maioria das pousadas. É daqui que o roteiro do Conde se organiza.",
      preco: 0,
      precoTipo: "entrada",
      fonte: "Prefeitura de Conde/BA e guias especializados (coleta 18/12/2026)",
      pq: "grátis (praia pública, entrada livre). A base de pernoite do destino — Sítio do Conde concentra pousadas, restaurantes e serviços."
    },
    {
      nome: "Praia dos Artistas (Corre Nu)",
      tipo: "praia rústica · dunas suaves e coqueiros, a 3 km do Sítio",
      descricao: "A 3 km do Sítio do Conde: praia rústica de mar calmo, dunas suaves e coqueiros — a preferida dos moradores (Prefeitura). Acesso livre, a pé pela praia ou de carro.",
      preco: 0,
      precoTipo: "entrada",
      fonte: "Prefeitura de Conde/BA (coleta 18/12/2026)",
      pq: "grátis (praia pública, entrada livre). O nome popular é Corre Nu; o nome de guia é Praia dos Artistas — os dois registrados para a busca reconhecer."
    },
    {
      nome: "Praia das Poças + porto natural",
      tipo: "povoado de pescadores · único porto natural da região para barcos pequenos",
      descricao: "Poças é o povoado de pescadores com o único porto natural da região para barcos pequenos; de lá saem as canoas motorizadas pelos rios e manguezais do município (Bahia.ws). A praia e o porto são livres; os passeios de barco se contratam com os barqueiros no próprio porto.",
      operadora: "Barqueiros locais no porto de Poças",
      fonte: "Bahia.ws e guias especializados (coleta 18/12/2026)",
      pq: "sob consulta: nenhum barqueiro ou operador publica preço em canal oficial (coleta 18/12/2026) — o barco se negocia no porto de Poças. A praia e o porto em si são de acesso livre."
    },
    {
      nome: "Barra de Siribinha — foz do Rio Itapicuru",
      tipo: "foz de rio · dunas, coqueirais e barracas com redes dentro d'água — o cartão-postal do norte do destino",
      descricao: "O encontro do rio Itapicuru com o mar, entre dunas e coqueirais, com o pôr do sol celebrado pelos guias — e locação do filme Tieta do Agreste (1990). Na margem do rio ficam as barracas de madeira e palha com REDES DENTRO D'ÁGUA e frutos do mar (linha R13 da coleta: conjunto de barracas, experiência gastronômica deste passeio — não é um restaurante único). Chega-se a pé pela praia (~2 km da vila de Siribinha) ou de barco pelo rio (<10 min do cais).",
      operadora: "Barqueiros locais de Siribinha (barco); acesso a pé livre",
      fonte: "Bahia Terra e guias especializados; referência secundária de preço: blog Estevam Pelo Mundo (coleta 18/12/2026)",
      pq: "sob consulta: nenhum operador publica preço em canal oficial (coleta 18/12/2026). Referência SECUNDÁRIA, rotulada: o blog Estevam Pelo Mundo (sem data) cita barco ida e volta a R$ 25 para 2 pessoas, negociável — não é preço oficial nem vigente confirmado. NÃO confundir a Barra de Siribinha (foz do Itapicuru, ao norte) com a Barra do Itariri (foz do Itariri, ao sul): são fozes distintas, como a coleta registrou."
    },
    {
      nome: "Cavalo Russo",
      tipo: "duna de 20+ m que despenca no Rio Piranji · descer de prancha/esquibunda direto para o rio — a atração-assinatura do destino",
      descricao: "Uma duna de mais de 20 m que despenca nas águas avermelhadas do Rio Piranji: desce-se de prancha ou esquibunda direto para o rio, com barracas no local. Chega-se de barco de Siribinha (~10 min) ou de Poças (~40–45 min), com barqueiros e pescadores locais — um guia local conhecido é o 'Nego', citado pelo Bahia Terra.",
      operadora: "Barqueiros/pescadores locais de Siribinha e Poças",
      fonte: "Bahia Terra e guias especializados; referência secundária de preço: blog Aviva/Costa do Sauípe, ~2023 (coleta 18/12/2026)",
      pq: "sob consulta: nenhum operador publica preço em canal oficial (coleta 18/12/2026). Referência SECUNDÁRIA, rotulada: blog Aviva/Costa do Sauípe (~2023) cita o trajeto de barco 'entre R$ 30 e R$ 50 por pessoa', sem detalhar o contexto do trajeto — não é preço oficial."
    },
    {
      nome: "Cajueirinho",
      tipo: "segunda duna sobre o Rio Piranji · cenário irmão do Cavalo Russo",
      descricao: "A segunda duna sobre o mesmo Rio Piranji, no mesmo passeio de barco que leva ao Cavalo Russo — o roteiro fluvial completo combina as duas descidas.",
      operadora: "Barqueiros locais de Siribinha",
      fonte: "Guias especializados (coleta 18/12/2026)",
      pq: "sob consulta: entra no mesmo passeio de barco do Cavalo Russo, contratado com barqueiros de Siribinha; nenhum preço oficial publicado (coleta 18/12/2026)."
    },
    {
      nome: "Passeio de barco pelo Rio Itapicuru e manguezais",
      tipo: "navegação fluvial · rio e manguezal entre Siribinha, a Barra e as dunas",
      descricao: "Navegação pelo rio Itapicuru e seus manguezais, entre a vila de Siribinha, a foz e as dunas — a leitura do destino por dentro, pelo rio que estrutura a vida pesqueira local.",
      operadora: "Barqueiros locais de Siribinha e Poças",
      fonte: "Guias especializados (coleta 18/12/2026)",
      pq: "sob consulta: nenhum operador publica preço em canal oficial (coleta 18/12/2026) — contrata-se com os barqueiros no cais de Siribinha ou no porto de Poças."
    },
    {
      nome: "Buggy nas dunas de Siribinha",
      tipo: "buggy · dunas e foz do Itapicuru, com guias locais",
      descricao: "Buggy pelas dunas de Siribinha e pela foz do Itapicuru com guias locais — que também cuidam dos ninhos de tartaruga da região (Destino do Sonho).",
      operadora: "Bugueiros locais em Siribinha",
      fonte: "Destino do Sonho e guias especializados (coleta 18/12/2026)",
      pq: "sob consulta: nenhum operador publica preço em canal oficial (coleta 18/12/2026). Os preços de buggy de Mangue Seco (R$ 250–300) que circulam em guias NÃO foram usados: Mangue Seco é outro município (Jandaíra/BA)."
    },
    {
      nome: "Barra do Itariri — foz do Rio Itariri",
      tipo: "foz de rio · piscinas naturais, dunas suaves e bancos de areia na maré baixa, ao sul do Sítio",
      descricao: "A ~13 km ao sul do Sítio do Conde, o rio Itariri encontra o mar formando piscinas naturais, dunas suaves e bancos de areia atravessáveis a pé na maré baixa; banho de rio morno no povoado da Barra. Acesso livre; a base local é a Pousada Barra do Itariri e o Hotel Coco Beach fica no caminho. Coordenada da barra real: -11.9667, -37.6167 (o Places geocodifica 'Barra do Itariri' na sede — erro da fonte, corrigido na coleta).",
      preco: 0,
      precoTipo: "entrada",
      fonte: "Bahia.ws e guias especializados (coleta 18/12/2026)",
      pq: "grátis (acesso livre). Distância do Sítio com divergência registrada na coleta: ~13 km (Bahia.ws) × ~15 km a partir do Coco Beach (Expedia) — compatíveis pelo ponto de partida diferente. NÃO confundir com a Barra de Siribinha (Itapicuru, ao norte)."
    },
    {
      nome: "Vila do Conde — patrimônio",
      tipo: "sede histórica · Vila Velha, Igreja de Nossa Senhora do Monte e Alto do Cruzeiro, a 6 km do mar",
      descricao: "A sede histórica no alto do monte: a Vila Velha do Conde, a Igreja de Nossa Senhora do Monte (capela de origem jesuítica) e o Alto do Cruzeiro, com vista da costa — a camada de cultura e história do destino, a 6 km das praias.",
      preco: 0,
      precoTipo: "entrada",
      fonte: "Prefeitura de Conde/BA e guias especializados (coleta 18/12/2026)",
      pq: "grátis (visitação livre, por conta própria). Sem horário de visitação estruturado localizado nesta coleta — confirmar missas e abertura da igreja no local."
    },
    {
      nome: "Festa de Santa Luzia do Cobó",
      tipo: "festa popular/religiosa anual · padroeira do Povoado do Cobó, 12–13 de dezembro",
      descricao: "A festa da padroeira do Povoado do Cobó — comunidade tradicional de pesca artesanal da APA do Litoral Norte — que 'tradicionalmente recebe grande número de pessoas' (Decreto nº 050/2009 da Prefeitura de Conde, que regulamentou o circuito da festa de 05 a 13 de dezembro). O dia da santa é 13/12; a festa cai em 12–13/12 no calendário popular e abre a alta estação do município. Foi a pesquisa por este povoado ('Cobó, Conde', PED-AXIS-0020) que originou a criação deste destino.",
      preco: 0,
      precoTipo: "entrada",
      fonte: "Decreto nº 050, de 20/11/2009, da Prefeitura de Conde/BA (Portal da Transparência) e lista oficial de localidades do Governo da Bahia (coleta 18/12/2026)",
      pq: "grátis (evento popular/religioso, entrada livre). Evento ANUAL de dezembro — fora do período, o Cobó é visita de comunidade, sem estrutura turística localizada nesta coleta: nenhuma hospedagem comercial no povoado foi localizada (só uma casa de temporada em plataforma). Coordenadas e acesso exatos do povoado: pendência registrada na coleta (CND_PENDENCIAS)."
    },
  ],
};

// ── CARDÁPIOS ────────────────────────────────────────────────────────────────
// A base NÃO coletou nenhum cardápio com preços (restaurantes todos "sob
// consulta") — fica vazio de propósito, como nas fichas sem menu das
// demais cargas.
export const CND_MENUS: Record<string, { estabNome: string; items: SeedMenuItem[] }[]> = {
  cnd: [],
};

// ── MÍDIA DO DESTINO ─────────────────────────────────────────────────────────
// Nenhuma foto foi baixada/verificada nesta coleta (a coleta só propõe
// img/alt para a onda de fotos: ba-cnd-sitio.jpg, 'Praia de Sítio do
// Conde, no Conde (BA)') — sem mídia e sem campo img no destino, como
// na carga de Mossoró; a foto real com fonte/crédito vem na onda de
// fotos própria.
export const CND_DEST_MEDIA: Record<string, SeedMedia[]> = {};

export const CND_PENDENCIAS: string[] = [
  "CONDE (BA) — Coordenadas e acesso exatos do Povoado do Cobó (distância do Sítio e da sede): não localizados com fonte confiável na coleta de 18/12/2026 — registrar como pendência, não estimar.",
  "CONDE (BA) — Nota Google/Places com volume das pousadas de Siribinha, Poças e Barra do Itariri (o Places não retornou rating na coleta): sem elas, a Nota do Destino (8,6) fica só com o corredor do Sítio; coletar também a localização exata da Pousada Ielanja (coordenadas do Places caem ao norte, possivelmente zona de Poças/Cobó).",
  "CONDE (BA) — Diárias oficiais: nenhuma casa publica tarifa em canal próprio localizado — re-coletar nos sites/WhatsApp oficiais (Coco Beach, Oásis, CABEN primeiro) antes de qualquer preço sair do 'sob consulta' e de revisar o hotelDia (hoje R$ 285, mediana declarada de referências de agregador/guia).",
  "CONDE (BA) — Reconfirmar os telefones divergentes: Hotel Coco Beach (75) 3449-1171 (Places/site) × (75) 3449-1300 (KAYAK) e Restaurante Top Beach com DDD 83 publicado no Places (esperado 75); conferir também os DDDs 61/71 de pousadas (números de proprietários de fora, como publicados).",
  "CONDE (BA) — Taxa municipal de turismo: busca dedicada na legislação de Conde/BA (na coleta, não localizada — taxas zeradas como 'não localizada', não como inexistência).",
  "CONDE (BA) — Fotos reais com fonte/crédito (onda de fotos própria), incluindo a foto do destino (proposta da coleta: ba-cnd-sitio.jpg) e o campo img/alt do destino, hoje ausentes de propósito.",
  "CONDE (BA) — Empresa de ônibus Salvador → Sítio do Conde e horários (só a existência da linha, ~2h30, foi confirmada por guia); abertura do Restaurante Coco Beach e do Recanto do Mar a não-hóspedes; 'Cachoeirinha do Conde' (citada na ficha Expedia do Coco Beach) NÃO virou ficha — não localizada em nenhuma outra fonte; casas de temporada da coleta (Casa Sítio do Conde, CASA ATRAENTE, Casa beiramar Sítio do Conde, Fazenda Góes — Cobó, Casa da Paz e En(cantos) do Mar) aguardam decisão própria de inclusão.",
];
