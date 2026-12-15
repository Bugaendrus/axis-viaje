// ── BUENOS AIRES — BACKFILL (14/12/2026) ────────────────────────────────────
// O destino `bue` já estava no ar desde a carga original, mas só com as 3
// hospedagens iniciais (HOTEL REGIS, Up Barrio Norte e Grand King Hotel) e
// ZERO passeios/restaurantes — a coleta da Argentina de 13/12/2026 cobriu os
// 10 destinos novos e pulou Buenos Aires por "já estar no ar". Esta é a
// coleta que fecha o buraco: base em
// ~/workspace/axis-travel/dados_internacional/argentina/base_buenos_aires.md
// (consulta 14/12/2026). NÃO é uma carga de destino novo: é um BACKFILL —
// os dados daqui NÃO entram no merge do SEED (Object.assign substituiria o
// array de hotéis de `bue` e apagaria as 3 casas atuais do seed fresco);
// quem insere é a passagem guardada backfillBuenosAiresV1 em actions.ts
// (marcador "bue_backfill_v1"), INSERT-only com dedupe por (destino, nome
// normalizado): as 3 casas atuais NÃO estão nestas listas e nada do que já
// está no ar é tocado ou sobrescrito.
// Regras da coleta (as mesmas das cargas internacionais):
// - preço SÓ onde publicado, na moeda publicada (ARS/US$/€), NUNCA
//   convertido: o valor estrangeiro vai no campo texto
//   (diariaExt/ticketExt/precoExt) e o campo numérico em R$ fica null;
// - nota externa sempre com fonte e nº de avaliações no fonteNota; hotéis
//   em escala 0–10 (fontes 0–5 convertidas ×2 com a conversão DECLARADA),
//   restaurantes na escala original 0–5 (rExt/nAval);
// - divergência entre fontes: a ficha usa a fonte primária indicada na
//   base e a divergência fica registrada no texto da ficha (pq), sem
//   média e sem escolha silenciosa;
// - WhatsApp SÓ quando a fonte rotula o número como WhatsApp — nesta
//   coleta NENHUMA casa/operadora teve número rotulado, então nenhum
//   campo whats foi preenchido;
// - brasileiro paga tarifa de ESTRANGEIRO/não residente no Teatro Colón,
//   no Cementerio de la Recoleta, no Museo Boquense, no ônibus turístico
//   e no catamarã do Tigre — o alerta está no pq de cada passeio afetado;
// - cardápios só onde a base coletou pratos com preço: Don Julio (Menú
//   largo no sistema oficial de reservas da casa + à la carte via
//   imprensa especializada — o site oficial não publica a carta), La
//   Cabrera ×2 (cardápio digital da casa) e Pizzería Güerrín (carta
//   verificada por guia especializado em 09/11/2026 — a casa não publica
//   preços no site). A fonte de cada cardápio está no cardapioFonte.

import type { SeedEstab, SeedHotel, SeedMenuItem, SeedTour } from "./seed";

// ── HOSPEDAGENS NOVAS (8) — as 3 atuais NÃO se repetem ─────────────────────
export const BUE_HOTELS: SeedHotel[] = [
  {
    nome: "Alvear Palace Hotel",
    tipo: "hotel palácio 5★ de luxo · Recoleta",
    diariaExt: "US$ 505",
    nota: 9.4,
    aval: 2769,
    fonteNota: "TripAdvisor 4,7/5 · 2.769 avaliações → conversão ×2 = 9,4/10 declarada (coleta 14/12/2026).",
    tel: "+54 11 4808-2100",
    endereco: "Av. Alvear 1891, Recoleta",
    pq: "O palácio da Recoleta (1932), referência máxima de luxo clássico da cidade; distinção Two Michelin Keys 2026 (página do TripAdvisor). Diária publicada a partir de US$ 505/noite (Despegar, ref. 20/12/2026); a Expedia exibia US$ 510 (12–13/12/2026) — valores como publicados, sem conversão. Os programas do site oficial são vendidos em US$ e pagos em ARS pelo dólar MEP. URL exata do site oficial a confirmar (não registrada nesta coleta)."
  },
  {
    nome: "Four Seasons Hotel Buenos Aires",
    tipo: "hotel 5★ de luxo · Recoleta",
    diariaExt: "US$ 865",
    nota: 9.6,
    aval: 736,
    fonteNota: "Despegar 9,6/10 · 374 comentários (coleta 14/12/2026). ‖ Nota integrada (régua de 15/12/2026): Despegar 9,6·374 + Expedia/Hotels.com 9,6·362 = 9,6 · 736 avaliações.",
    endereco: "Posadas 1086/88, Recoleta",
    pq: "Luxo contemporâneo com jardins e a mansão de 1920 (La Mansión), no eixo Alvear/Posadas. Diárias publicadas a partir de US$ 865 (Expedia, 8–9/12/2026) a US$ 1.190 (Despegar, ref. 14/12/2026); a mesma casa aparece a ARS 1.144.063/noite no Despegar (ref. 07/12/2026) — faixa ampla por data, registrada como publicada. Divergência de nota: a Expedia também exibe 9,6/10, mas com 362 avaliações — mesma nota, contagem distinta, registrada sem média. Divergência de endereço: a Expedia lista Posadas 1086/88; o endereço amplamente conhecido da casa inclui a esquina Cerrito 1455 (La Mansión). Telefone e site da rede não recapturados nesta coleta."
  },
  {
    nome: "Faena Hotel Buenos Aires",
    tipo: "hotel design 5★ · Puerto Madero",
    diariaExt: "US$ 441",
    fonteNota: "nenhuma nota com contagem de avaliações capturada nesta coleta (14/12/2026) — a ficha entra sem nota até a próxima passada.",
    tel: "+54 11 4010-9070",
    email: "reservations@faenahotels.com",
    site: "https://faena.com/buenos-aires",
    endereco: "Martha Salotti 445, Puerto Madero",
    pq: "O hotel-espetáculo de Philippe Starck num silo histórico de Puerto Madero: cabaré, piscina com coroa e design teatral. Diária publicada a partir de US$ 441/noite (Expedia, 23–24/12/2026, exibido em 07/12/2026). Registro: revendedor cita City Tax de US$ 12 por hóspede (cobrança municipal) — confirmar na reserva."
  },
  {
    nome: "Hotel Madero",
    tipo: "hotel 5★ contemporâneo · Puerto Madero",
    diariaExt: "US$ 249",
    nota: 9.2,
    aval: 1000,
    fonteNota: "Expedia 9,2/10 · 1.000 opiniões (coleta 14/12/2026).",
    tel: "+54 11 5776-7777",
    endereco: "Rosario Vera Peñaloza 360, Puerto Madero",
    pq: "Contemporâneo bem avaliado nos diques de Puerto Madero, perto da noite gastronômica do bairro (rede WorldHotels Elite). Diária publicada a partir de US$ 249/noite (Expedia, 3–4/01/2027) e desde ARS 268.548 (KAYAK.com.ar, 9–10/12/2026) — como publicadas. Divergência de nota: o agregado KAYAK exibe 8,8/10 com 2.751 opiniões verificadas — registrado lado a lado, sem média; a ficha usa a Expedia como fonte primária. Site oficial não registrado nesta coleta."
  },
  {
    nome: "NH Collection Buenos Aires Centro Histórico",
    tipo: "hotel 5★ urbano de rede · Monserrat",
    diariaExt: "US$ 107",
    nota: 8.52,
    aval: 1136,
    fonteNota: "Booking 8,3/10 · 645 opiniões (via agregador de fichas Booking, coleta 14/12/2026). ‖ Nota integrada (régua de 15/12/2026): Booking 8,3·645 + Expedia 8,8·472 + Google 9,2·19 = 8,52 · 1.136 avaliações.",
    tel: "+54 11 4121-6446",
    site: "https://www.nh-hotels.com",
    endereco: "Bolívar 120, Monserrat",
    lat: -34.60951,
    lon: -58.373399,
    pq: "Rede previsível no casco histórico, a quadras da Plaza de Mayo e de San Telmo. Diária: faixa US$ 99–159/noite no Google Hotels (padrão US$ 107 exibido); agregador exibe 'desde ARS 184.433' — valores como publicados. Divergências de nota: a Expedia exibe 8,8/10 · 472 opiniões; o Places exibe 4,6/5 com apenas 19 avaliações (amostra pequena — NÃO usada como nota da ficha). Registradas sem média; a ficha usa o Booking como fonte primária."
  },
  {
    nome: "Mine Hotel Boutique",
    tipo: "hotel boutique · Palermo Soho",
    nota: 9.4,
    aval: 172,
    fonteNota: "Places/Google 4,7 de 5 com 172 avaliações → conversão ×2 = 9,4/10 declarada (coleta 14/12/2026).",
    tel: "+54 11 4832-1100",
    endereco: "Gorriti 4770, Palermo Soho",
    lat: -34.591007,
    lon: -58.42883,
    pq: "sob consulta (nenhuma diária publicada localizada nesta coleta, 14/12/2026). Boutique de rua de design em Palermo Soho, base a pé para bares e parrillas do bairro. Site oficial não registrado nesta coleta."
  },
  {
    nome: "Milhouse Hostel Avenue",
    tipo: "hostel · Centro (Av. de Mayo)",
    nota: 9.4,
    aval: 564,
    fonteNota: "Places/Google 4,7 de 5 com 564 avaliações → conversão ×2 = 9,4/10 declarada (coleta 14/12/2026).",
    tel: "+54 11 4383-9383",
    endereco: "Av. de Mayo 1245, Centro",
    lat: -34.609095,
    lon: -58.384105,
    pq: "sob consulta (nenhuma diária publicada localizada nesta coleta, 14/12/2026). O hostel clássico de festa da Av. de Mayo, a quadras do Obelisco — econômico e social, para viajante jovem. A marca tem uma segunda unidade (Milhouse Hipo, Hipólito Yrigoyen 959, tel +54 11 4345-9604) — sem nota capturada, não entra como ficha."
  },
  {
    nome: "America del Sur Hostel",
    tipo: "hostel boutique · San Telmo",
    nota: 9,
    aval: 172,
    fonteNota: "Places/Google 4,5 de 5 com 172 avaliações → conversão ×2 = 9,0/10 declarada (coleta 14/12/2026).",
    tel: "+54 11 4300-5525",
    endereco: "Chacabuco 718, San Telmo",
    lat: -34.616497,
    lon: -58.375887,
    pq: "sob consulta (nenhuma diária publicada localizada nesta coleta, 14/12/2026). Hostel elogiado de San Telmo, base econômica a pé do centro histórico e da feira de domingo. Atenção: a casa homônima de El Calafate é OUTRO estabelecimento — não confundir as fichas."
  },
];

// ── RESTAURANTES (11) ───────────────────────────────────────────────────────
export const BUE_ESTABLISHMENTS: SeedEstab[] = [
  {
    nome: "Don Julio",
    horarioTxt: "Seg a Dom · 11h30–16h e 19h–1h",
    abreAlmoco: true,
    abreJantar: true,
    tipo: "parrilla de autor · Palermo Soho",
    rExt: 4.6,
    nAval: 864,
    fonteNota: "Places/Google 4,6 de 5 com 864 avaliações (coleta 14/12/2026) — restaurante mantém escala original 0–5.",
    ticketExt: "ARS 271.000",
    tel: "+54 11 5311-5668",
    endereco: "Guatemala 4699, Palermo Soho",
    lat: -34.586348,
    lon: -58.424322,
    cardapioFonte: "Menú largo no sistema oficial de reservas da casa (carta de 21/10/2026); itens à la carte via imprensa especializada (Canal26/Infobae, out–nov/2026) — o site oficial não publica a carta com preços.",
    pq: "A parrilla de reserva obrigatória de Palermo (Angus/Hereford a pasto, entre as mais premiadas do mundo) — reservar com semanas de antecedência em alta temporada. Ticket: Menú largo (degustação por pessoa, prepago) ARS 271.000 no sistema oficial de reservas da casa; harmonização +ARS 229.000 (com vinho) ou +ARS 44.000 (sem álcool). À la carte, o site oficial não publica preços; a imprensa (Canal26/Infobae, out–nov/2026) registra cortes inteiros de ARS 89.000 (bife de chorizo angosto) a ARS 113.000 (bife de lomo; ojo de bife ARS 101.000) e cubierto de ARS 7.000 — valores de imprensa, não oficiais. Horário (imprensa): todos os dias, 11:30–16:00 e 19:00–01:00."
  },
  {
    nome: "La Cabrera",
    horarioTxt: "Seg a Dom · 12h–16h e 18h30–1h",
    abreAlmoco: true,
    abreJantar: true,
    tipo: "parrilla / casa de carnes · Palermo",
    rExt: 4.6,
    nAval: 5267,
    fonteNota: "Places/Google 4,6 de 5 com 5.267 avaliações (coleta 14/12/2026) — restaurante mantém escala original 0–5.",
    tel: "+54 11 4831-0325",
    endereco: "José A. Cabrera 5127, Palermo",
    lat: -34.589163,
    lon: -58.433191,
    cardapioFonte: "cardápio digital da casa (dez/2026).",
    pq: "Parrilla festiva famosa pelas cazuelitas de acompanhamento e pela happy hour com desconto (ticket de 06/11/2026 mostra 40% off em horário promocional) — jantar longo e farto. Cardápio digital da casa (dez/2026): bifes de ARS 75.900 (bife de chorizo ou meio ojo de bife, 400 g) a ARS 316.300 (ojo de bife Wagyu); ojo de bife 600 g ARS 103.500; provoleta ARS 24.500; cubierto ~ARS 5.600. Reservas online (Woki, via site da casa)."
  },
  {
    nome: "La Cabrera Casa de Carnes",
    horarioTxt: "Seg a Dom · 12h–16h e 18h30–1h",
    abreAlmoco: true,
    abreJantar: true,
    tipo: "parrilla / casa de carnes · Palermo",
    rExt: 4.4,
    nAval: 104,
    fonteNota: "Places/Google 4,4 de 5 com 104 avaliações (coleta 14/12/2026) — restaurante mantém escala original 0–5.",
    tel: "+54 11 6875-4000",
    endereco: "José A. Cabrera 5099, Palermo",
    cardapioFonte: "cardápio digital da casa (dez/2026) — o mesmo da casa-mãe.",
    pq: "A segunda casa da marca, na mesma quadra da original — válvula de escape quando a primeira lota. Mesmo cardápio digital da casa-mãe (dez/2026): bifes de ARS 75.900 a ARS 316.300 (ojo de bife Wagyu); ojo de bife 600 g ARS 103.500; provoleta ARS 24.500; cubierto ~ARS 5.600."
  },
  {
    nome: "El Preferido de Palermo",
    horarioTxt: "Seg a Dom · 11h30–16h e 19h–1h",
    abreAlmoco: true,
    abreJantar: true,
    tipo: "bodegón histórico / parrilla de bairro · Palermo Soho",
    rExt: 4.4,
    nAval: 132,
    fonteNota: "Places/Google 4,4 de 5 com 132 avaliações (coleta 14/12/2026) — restaurante mantém escala original 0–5.",
    tel: "+54 11 4774-6585",
    endereco: "Jorge Luis Borges 2108, Palermo Soho",
    lat: -34.585449,
    lon: -58.425311,
    pq: "sob consulta (sem preço publicado localizado, 14/12/2026). O bodegón rosa da esquina de Borges (desde 1952, revitalizado): milanesa, tortilla e parrilla sem cerimônia, queridinho do bairro."
  },
  {
    nome: "Pizzería Güerrín",
    horarioTxt: "Dom a Qui · 11h–1h · Sex e Sáb · 11h–2h (corrido, sem pausa)",
    abreAlmoco: true,
    abreJantar: true,
    tipo: "pizzaria histórica (pizza al molde) · Centro / Av. Corrientes",
    rExt: 4.7,
    nAval: 77,
    fonteNota: "Places/Google 4,7 de 5 — amostra capturada de 77 avaliações (coleta 14/12/2026) — restaurante mantém escala original 0–5.",
    endereco: "Av. Corrientes 1368, Centro",
    lat: -34.604109,
    lon: -58.38599,
    cardapioFonte: "carta verificada por guia especializado em 09/11/2026 — a casa não publica preços no site oficial.",
    pq: "A pizza de balcão (de parado, no mármore) antes do teatro na Corrientes — instituição portenha desde 1932. A casa não publica preços no site; carta verificada por guia especializado em 09/11/2026: muzzarella grande ARS 41.500; grandes clássicas ARS 41.500–63.300 (fugazza ARS 36.600; napolitana ARS 46.500; especial Güerrín ARS 54.100). Divergência de volume: a imprensa local cita 'mais de 200 mil reseñas' no Google (ago/2026) — a nota 4,7/5 coincide, o volume diverge por recorte da fonte. Os preços sobem com a inflação (a muzzarella grande era ARS 29.900 em jan/2026). Telefone oficial NÃO confirmado nesta coleta (o número da ficha de dados era de outra província e foi descartado)."
  },
  {
    nome: "Café Tortoni",
    horarioTxt: "Seg a Dom · 8h–21h (horário de café; fecha cedo para os padrões portenhos)",
    abreAlmoco: true,
    abreJantar: true,
    tipo: "café histórico · Monserrat / Av. de Mayo",
    rExt: 4.6,
    nAval: 112592,
    fonteNota: "Places/Google 4,6 de 5 com 112.592 avaliações (coleta 14/12/2026) — restaurante mantém escala original 0–5.",
    tel: "+54 11 4342-4328",
    endereco: "Av. de Mayo 825, Monserrat",
    lat: -34.608726,
    lon: -58.378207,
    pq: "sob consulta (sem preço publicado localizado, 14/12/2026). Chocolate con churros no salão de 1858 — o café mais antigo da cidade, com fila na porta; patrimônio vivo da Av. de Mayo."
  },
  {
    nome: "El Sanjuanino",
    horarioTxt: "Ter a Dom · 12h–16h e 19h–0h · Segunda fechado",
    abreAlmoco: true,
    abreJantar: true,
    tipo: "cozinha regional (empanadas, locro, tamales) · Recoleta",
    rExt: 4.6,
    nAval: 814,
    fonteNota: "Places/Google 4,6 de 5 com 814 avaliações (coleta 14/12/2026) — restaurante mantém escala original 0–5.",
    tel: "+54 11 4804-2909",
    endereco: "Posadas 1515, Recoleta",
    lat: -34.587343,
    lon: -58.387304,
    pq: "sob consulta (sem preço publicado localizado, 14/12/2026). A empanada de referência da Recoleta, em porão rústico de tijolos — regional honesto em bairro caro. (A segunda unidade, em Sánchez de Bustamante 1788, exibe 4,6/5 com só 9 avaliações — amostra insuficiente, não entra como ficha.)"
  },
  {
    nome: "Confitería Las Violetas",
    horarioTxt: "Seg a Dom · 6h–1h (horário de confitería: café da manhã, chá da tarde e jantar leve)",
    abreAlmoco: true,
    abreJantar: true,
    tipo: "confitería histórica · Almagro",
    rExt: 4.4,
    nAval: 793,
    fonteNota: "Places/Google 4,4 de 5 com 793 avaliações (coleta 14/12/2026) — restaurante mantém escala original 0–5.",
    tel: "+54 11 4958-7387",
    endereco: "Av. Rivadavia 3899, Almagro",
    lat: -34.61125,
    lon: -58.420923,
    pq: "sob consulta (sem preço publicado localizado, 14/12/2026). O merendero mais bonito da cidade fora do circuito turístico central — chá da tarde em salão de vitrais de 1884."
  },
  {
    nome: "El Cuartito",
    horarioTxt: "Ter a Dom · 12h30–0h · Segunda fechado (corrido, sem pausa)",
    abreAlmoco: true,
    abreJantar: true,
    tipo: "pizzaria histórica · Centro / Tribunales",
    rExt: 4.5,
    nAval: 266,
    fonteNota: "Places/Google 4,5 de 5 com 266 avaliações (coleta 14/12/2026) — restaurante mantém escala original 0–5.",
    tel: "+54 11 4816-4331",
    endereco: "Talcahuano 937, Centro",
    lat: -34.597815,
    lon: -58.385539,
    pq: "sob consulta (sem preço publicado localizado, 14/12/2026). A outra pizza clássica do centro (desde 1934), parede de fotos de futebol e fugazzeta de respeito."
  },
  {
    nome: "El Desnivel",
    horarioTxt: "Ter a Dom · 12h–0h · Segunda fechado (corrido, sem pausa)",
    abreAlmoco: true,
    abreJantar: true,
    tipo: "parrilla / bodegón econômico · San Telmo",
    rExt: 4.5,
    nAval: 188,
    fonteNota: "Places/Google 4,5 de 5 com 188 avaliações (coleta 14/12/2026) — restaurante mantém escala original 0–5.",
    tel: "+54 11 4300-9081",
    endereco: "Defensa 855, San Telmo",
    lat: -34.617889,
    lon: -58.371747,
    pq: "sob consulta (sem preço publicado localizado, 14/12/2026). Parrilla sem frescura de San Telmo, famosa pelo custo-benefício — bife generoso sem preço de Palermo."
  },
  {
    nome: "Siga la Vaca",
    horarioTxt: "Seg a Dom · 12h–1h (corrido, sem pausa entre almoço e jantar)",
    abreAlmoco: true,
    abreJantar: true,
    tipo: "parrilla livre / rodízio de carnes com buffet · Puerto Madero",
    rExt: 4.3,
    nAval: 126405,
    fonteNota: "Places/Google 4,3 de 5 com 126.405 avaliações (coleta 14/12/2026) — restaurante mantém escala original 0–5.",
    tel: "+54 11 4315-6801",
    endereco: "Av. Alicia Moreau de Justo 1714, Puerto Madero",
    lat: -34.618621,
    lon: -58.365252,
    pq: "sob consulta (o preço do rodízio não estava publicado nas fontes lidas nesta coleta, 14/12/2026). Carne à vontade nos diques de Puerto Madero — formato que o brasileiro reconhece, com vista do rio."
  },
];

// ── CARDÁPIOS (só casas com pratos e preços coletados na base) ─────────────
export const BUE_MENUS: { estabNome: string; items: SeedMenuItem[] }[] = [
  {
    estabNome: "Don Julio",
    items: [
      { nome: "Menú largo (degustação por pessoa, prepago)", precoExt: "ARS 271.000" },
      { nome: "Bife de chorizo angosto", precoExt: "ARS 89.000" },
      { nome: "Ojo de bife", precoExt: "ARS 101.000" },
      { nome: "Bife de lomo", precoExt: "ARS 113.000" },
      { nome: "Cubierto", precoExt: "ARS 7.000" },
    ],
  },
  {
    estabNome: "La Cabrera",
    items: [
      { nome: "Bife de chorizo (400 g)", precoExt: "ARS 75.900" },
      { nome: "Meio ojo de bife (400 g)", precoExt: "ARS 75.900" },
      { nome: "Ojo de bife (600 g)", precoExt: "ARS 103.500" },
      { nome: "Ojo de bife Wagyu", precoExt: "ARS 316.300" },
      { nome: "Provoleta", precoExt: "ARS 24.500" },
      { nome: "Cubierto", precoExt: "ARS 5.600" },
    ],
  },
  {
    estabNome: "La Cabrera Casa de Carnes",
    items: [
      { nome: "Bife de chorizo (400 g)", precoExt: "ARS 75.900" },
      { nome: "Meio ojo de bife (400 g)", precoExt: "ARS 75.900" },
      { nome: "Ojo de bife (600 g)", precoExt: "ARS 103.500" },
      { nome: "Ojo de bife Wagyu", precoExt: "ARS 316.300" },
      { nome: "Provoleta", precoExt: "ARS 24.500" },
      { nome: "Cubierto", precoExt: "ARS 5.600" },
    ],
  },
  {
    estabNome: "Pizzería Güerrín",
    items: [
      { nome: "Pizza muzzarella grande", precoExt: "ARS 41.500" },
      { nome: "Pizza fugazza grande", precoExt: "ARS 36.600" },
      { nome: "Pizza napolitana grande", precoExt: "ARS 46.500" },
      { nome: "Pizza especial Güerrín grande", precoExt: "ARS 54.100" },
    ],
  },
];

// ── PASSEIOS (14) — todos com preço publicado, na moeda publicada ──────────
export const BUE_TOURS: SeedTour[] = [
  {
    nome: "City Tour Clássico por Buenos Aires",
    tipo: "city tour em grupo",
    precoExt: "ARS 39.100",
    precoTipo: "pessoa",
    duracao: "3h",
    horarioSaida: "08:45 (todos os dias) e 13:45 (seg, qua, sex, sáb)",
    inclui: "transporte, guia (ES/EN/PT) e 2 paradas fotográficas (Plaza de Mayo e Caminito). Preço publicado: desde ARS 39.100 por pessoa (tarifa promocional; lista ARS 46.000) — Tangol, 14/12/2026.",
    operadora: "Tangol Tours",
    site: "https://tangol.com",
    tel: "+54 11 3221-8400",
    fonte: "Tangol, 14/12/2026",
    pq: "O panorama essencial — Recoleta, Palermo, La Boca/Caminito, San Telmo e Puerto Madero numa manhã. Variante da mesma operadora: City Tour Premium, 5h com pick-up em hotéis, desde os mesmos ARS 39.100 (saídas 08:30 diárias e 13:45 qui/sex/sáb)."
  },
  {
    nome: "Ônibus Turístico Hop On Hop Off (Buenos Aires Bus)",
    tipo: "ônibus panorâmico hop-on/hop-off",
    precoExt: "ARS 72.250",
    precoTipo: "pessoa",
    duracao: "passe de 24h ou 48h",
    inclui: "áudio-guia a bordo. Preços publicados (Tangol, 14/12/2026): 24h estrangeiros desde ARS 72.250 (lista ARS 85.000); 48h estrangeiros desde ARS 81.887; 24h nacionais ARS 40.934.",
    operadora: "Buenos Aires Bus (venda Tangol)",
    site: "https://tangol.com",
    tel: "+54 11 3221-8400",
    fonte: "Tangol, 14/12/2026",
    pq: "⚠️ Brasileiro paga a tarifa de ESTRANGEIRO (não residente) neste passeio — nunca prometer a tarifa nacional argentina ao viajante brasileiro. Para montar o próprio ritmo entre os bairros com áudio-guia — bom no primeiro dia inteiro."
  },
  {
    nome: "City Tour + Navegação pelo Río de la Plata",
    tipo: "city tour + passeio de barco",
    precoExt: "ARS 73.912",
    precoTipo: "pessoa",
    duracao: "5h",
    horarioSaida: "09:00, seg–sex",
    inclui: "city tour e 40 min de navegação pelo Río de la Plata. Preço publicado: desde ARS 73.912 (lista ARS 86.955) — Tangol, 14/12/2026.",
    operadora: "Tangol Tours",
    site: "https://tangol.com",
    tel: "+54 11 3221-8400",
    fonte: "Tangol, 14/12/2026",
    pq: "Junta o terrestre clássico com a cidade vista do rio — o skyline de Puerto Madero do convés."
  },
  {
    nome: "Teatro Colón — Visita Guiada",
    tipo: "visita guiada a teatro de ópera histórico",
    precoExt: "ARS 37.000",
    precoTipo: "entrada",
    duracao: "~50 min",
    horarioSaida: "saídas a cada 15 min, 10:00–16:45 (espanhol); inglês às 11:00, 12:00, 13:00 e 15:00",
    inclui: "visita guiada oficial. Tarifário oficial vigente desde 01/11/2026: geral ARS 37.000; residentes argentinos ARS 18.000; jubilados/estudantes residentes ARS 8.000; menores de 7 anos grátis. Bilheteria: Tucumán 1171.",
    operadora: "Teatro Colón (oficial)",
    fonte: "tarifário oficial do Teatro Colón, 14/12/2026",
    pq: "⚠️ Brasileiro paga a tarifa GERAL (de estrangeiro/não residente) — nunca a tarifa de residente argentino. Um dos teatros de ópera de melhor acústica do mundo — a visita guiada é o jeito de entrar sem noite de gala. Fechado em 1º/mai, 24, 25 e 31/dez e 1º/jan. Divergência registrada: guias com o tarifário de out/2026 exibem ARS 34.000/17.000/7.000 — desatualizado; vale o tarifário de novembro/2026."
  },
  {
    nome: "MALBA — Museo de Arte Latinoamericano de Buenos Aires",
    tipo: "museu (visita autoguiada)",
    precoExt: "ARS 14.000",
    precoTipo: "entrada",
    horarioSaida: "seg e qui–dom 12:00–20:00; qua 11:00–20:00; terça FECHADO",
    inclui: "entrada geral ARS 14.000; estudantes/docentes/jubilados ARS 7.000; quarta-feira: geral ARS 7.000 e reduzida grátis; menores de 5 anos e pessoas com deficiência grátis (malba.org.ar).",
    operadora: "Fundación MALBA (oficial)",
    site: "https://malba.org.ar",
    fonte: "malba.org.ar, 14/12/2026",
    pq: "Frida Kahlo, Tarsila e o melhor do modernismo latino — e quarta-feira é o dia barato. Av. Figueroa Alcorta 3415, Palermo. Fechado às terças (e 25/dez e 1º/jan; em 24 e 31/dez fecha às 18:00)."
  },
  {
    nome: "Cementerio de la Recoleta — Entrada Turística",
    tipo: "cemitério histórico / visita autoguiada ou guiada",
    precoExt: "ARS 27.573,56",
    precoTipo: "entrada",
    horarioSaida: "entrada turística 9:00–17:00, todos os dias",
    inclui: "entrada turística de estrangeiro: ARS 27.573,56 (28 UT — tarifa de referência vigente out–dez/2026, cotada em Unidades Tarifarias e revista por trimestre); residentes argentinos entram grátis com DNI (com guia, ARS 6.890). Visitas guiadas gratuitas em espanhol a cada hora, da entrada principal. Pagamento só com cartão/QR — sem efetivo.",
    operadora: "Cementerio de la Recoleta / GCBA (oficial)",
    fonte: "cementeriorecoleta.ar e guias de visitação, 14/12/2026",
    pq: "⚠️ Brasileiro paga como ESTRANGEIRO — a Recoleta NÃO é grátis para estrangeiro (guias antigos dizem que é); residente argentino entra grátis com DNI. A cidade dos mortos ilustres — Evita, prêmios Nobel e mausoléus de mármore; ir de manhã cedo, com o mapa da entrada. Junín 1760, Recoleta. Divergência registrada: boleteria citada por guias em nov/2026 a ARS 27.570 e guias de trimestres anteriores a ARS 24.000–25.371 — vale a referência vigente de 28 UT."
  },
  {
    nome: "El Querandí — Cena-Show de Tango",
    tipo: "jantar-show de tango em casarão de 1920",
    precoExt: "ARS 172.984",
    precoTipo: "pessoa",
    horarioSaida: "cena 19:30; show 21:30 (90 min)",
    inclui: "cena + show sem traslado desde ARS 172.984 (lista ARS 203.511); só show desde ARS 106.460; cena+show com traslado ARS 199.603 — Tangol, 14/12/2026.",
    operadora: "El Querandí (venda Tangol)",
    site: "https://tangol.com",
    tel: "+54 11 3221-8400",
    rExt: 4.6,
    nAval: 21,
    fonteNota: "Tangol 4,6/5 · 21 opiniões (14/12/2026) — nota da página da operadora.",
    fonte: "Tangol, 14/12/2026",
    pq: "O formato íntimo e histórico: jantar de 3 passos e show de época em salão pequeno de San Telmo (Perú 302)."
  },
  {
    nome: "La Ventana — Cena-Show de Tango",
    tipo: "jantar-show de tango e folclore",
    precoExt: "ARS 223.555",
    precoTipo: "pessoa",
    horarioSaida: "show 22:00",
    inclui: "cena + show desde ARS 223.555; só show desde ARS 130.940 — Tangol, 14/12/2026 (a mesma página em US$ exibe US$ 119/US$ 70 promocionais).",
    operadora: "La Ventana (venda Tangol)",
    site: "https://tangol.com",
    tel: "+54 11 3221-8400",
    rExt: 4.8,
    nAval: 29,
    fonteNota: "Tangol 4,8/5 · 29 opiniões (14/12/2026) — nota da página da operadora.",
    fonte: "Tangol, 14/12/2026",
    pq: "Conventilho restaurado em San Telmo com show de tango + folclore andino — dos mais bem avaliados da cidade."
  },
  {
    nome: "Piazzolla Tango — Cena-Show",
    tipo: "jantar-show de tango em teatro histórico (Galería Güemes)",
    precoExt: "ARS 116.167",
    precoTipo: "pessoa",
    horarioSaida: "21:30",
    inclui: "cena + show desde ARS 116.167; só show desde ARS 58.083 — Tangol, 14/12/2026.",
    operadora: "Piazzolla Tango (venda Tangol)",
    site: "https://tangol.com",
    tel: "+54 11 3221-8400",
    rExt: 4.5,
    nAval: 21,
    fonteNota: "Tangol 4,5/5 · 21 opiniões (14/12/2026) — nota da página da operadora.",
    fonte: "Tangol, 14/12/2026",
    pq: "Tango de Astor Piazzolla em teatro estilo ópera restaurado no Microcentro — a opção cena-show mais em conta das três casas desta base."
  },
  {
    nome: "Tigre com Passeio de Barco pelo Delta",
    tipo: "excursão de meio dia (terra + navegação)",
    precoExt: "ARS 62.277",
    precoTipo: "pessoa",
    duracao: "4–5h",
    horarioSaida: "08:45, todos os dias",
    inclui: "pick-up em hotéis centrais, transporte, guia (ES/EN/PT) e 1h de navegação pelos rios do Delta do Paraná (áudio-guia na navegação). Preço publicado: desde ARS 62.277 (lista ARS 73.267) — Tangol, 14/12/2026.",
    operadora: "Tangol Tours",
    site: "https://tangol.com",
    tel: "+54 11 3221-8400",
    fonte: "Tangol, 14/12/2026",
    pq: "A vida dos isleños entre canais e casas de palafita, sem sair da região metropolitana — o bate-volta verde clássico."
  },
  {
    nome: "Passeio de Catamarã no Delta do Tigre",
    tipo: "navegação avulsa (faça você mesmo até Tigre)",
    precoExt: "ARS 36.000",
    precoTipo: "pessoa",
    duracao: "1h",
    horarioSaida: "10:30, 12:00, 13:30 e 16:00",
    inclui: "passeio de barco, refrigerio a bordo e áudio-guia (ES/EN/PT). Tarifas publicadas (Tangol, 14/12/2026): internacional ARS 36.000; residente argentino ARS 30.500. Embarque: Estación Fluvial Tigre, local 10.",
    operadora: "Catamarã do Delta (venda Tangol)",
    site: "https://tangol.com",
    tel: "+54 11 3221-8400",
    fonte: "Tangol, 14/12/2026",
    pq: "⚠️ Brasileiro paga a tarifa INTERNACIONAL — nunca a de residente argentino. Versão econômica do Delta para quem vai a Tigre por conta (trem Mitre) e só compra a navegação."
  },
  {
    nome: "Museo de la Pasión Boquense + Estadio Tour (La Bombonera)",
    tipo: "museu + tour de estádio",
    precoExt: "ARS 48.000",
    precoTipo: "entrada",
    horarioSaida: "seg–dom 10:00–18:00 (bilheteria até 17:30)",
    inclui: "Museo + Estadio Tour: entrada geral (não residente) ARS 48.000; menores geral ARS 42.000; residentes ARS 39.000 (menores e jubilados residentes ARS 32.000). Museo + Visita Express (vista panorâmica da tribuna): geral ARS 42.000; residentes ARS 34.000; sócios ARS 16.000. Menores de 4 anos grátis. Tarifário oficial de museoboquense.com, 14/12/2026.",
    operadora: "Museo de la Pasión Boquense / CA Boca Juniors (oficial)",
    site: "https://museoboquense.com",
    tel: "+54 11 4362-1100",
    email: "info@museoboquense.com",
    fonte: "museoboquense.com, 14/12/2026",
    pq: "⚠️ Brasileiro paga a entrada GERAL (não residente) — nunca a tarifa de residente ou de sócio. A única forma oficial de pisar na Bombonera sem ser sócio — o museu NÃO vende ingresso de jogo (desconfiar de oferta paralela). Brandsen 805, La Boca; os horários podem mudar em dia de jogo ou treino do Boca."
  },
  {
    nome: "Fiesta Gaucha — Estancia Santa Susana",
    tipo: "dia de campo em estância da pampa (Los Cardales)",
    precoExt: "ARS 399.749",
    precoTipo: "pessoa",
    duracao: "8h",
    horarioSaida: "08:45, terças, sextas e domingos",
    inclui: "pick-up/drop-off em hotéis, almoço (asado) e bebidas, merienda, passeio a cavalo, show de tango e folclore e show de destrezas gaúchas. Preço publicado: desde ARS 399.749 (lista ARS 470.293) — Tangol, 14/12/2026.",
    operadora: "Tangol Tours / Estancia Santa Susana",
    site: "https://tangol.com",
    tel: "+54 11 3221-8400",
    rExt: 4.2,
    nAval: 21,
    fonteNota: "Tangol 4,2/5 · 21 opiniões (14/12/2026) — nota da página da operadora.",
    fonte: "Tangol, 14/12/2026",
    pq: "O dia fora da cidade: empanadas de recepção, cavalos crioulos e asado de campo — o contraponto rural de Buenos Aires."
  },
  {
    nome: "Milonga Tour — Aula de Tango + Milonga Tradicional",
    tipo: "experiência de tango (aula + milonga)",
    precoExt: "ARS 124.220",
    precoTipo: "pessoa",
    duracao: "4h",
    horarioSaida: "16:30, qua–sáb",
    inclui: "guia (ES/EN/PT), merienda, entradas, visita ao Museo Casa Carlos Gardel e aula de tango de 1h com bailarinos profissionais na La Catedral Club (milonga tradicional). Ponto de encontro: Museo Casa Carlos Gardel, Jean Jaurès 735. Preço publicado: desde ARS 124.220 (lista ARS 155.275) — Tangol, 14/12/2026.",
    operadora: "Tangol Tours",
    site: "https://tangol.com",
    tel: "+54 11 3221-8400",
    fonte: "Tangol, 14/12/2026",
    pq: "Para dançar em vez de só assistir: a milonga de verdade, com aula antes. Alternativa da mesma operadora: aula privada de tango de 60 min desde ARS 92.485 (horário e estúdio a escolher)."
  },
];

// ── PENDÊNCIAS DESTA CARGA ──────────────────────────────────────────────────
export const BUE_PENDENCIAS: string[] = [
  "BUENOS AIRES — Faena Hotel: nota externa COM nº de avaliações não capturada na coleta de 14/12/2026 — a ficha entrou sem nota até a próxima passada.",
  "BUENOS AIRES — Sem diária publicada nesta coleta: Mine Hotel, Milhouse Hostel Avenue e America del Sur Hostel (fichas 'sob consulta'). O Hotel Regis (casa atual) segue com o R$ 178 do seed — o motor oficial não exibiu tarifa pública legível; reconfirmar.",
  "BUENOS AIRES — Divergências de nota das 3 casas ATUAIS registradas na base, SEM troca neste backfill (a carga não toca nas fichas atuais): Up Barrio Norte seed 8,9·169 × Expedia 8,6·504 × agregado KAYAK 8,4·2.290; Grand King seed 8,4·7.260 × trivago 7,8·11.443 × amimir 7,9·7.923; Hotel Regis seed 8,7·4.619 × agregador 3,7/5·81 (plataforma não identificada). Decisão de troca é rodada separada, com tabela.",
  "BUENOS AIRES — La Carnicería (Palermo) e Anchoíta (Villa Crespo) NÃO entraram: a busca Places da coleta não retornou ficha verificável das duas (resultados de homônimos) — sem afirmar fechamento; reabrir na rodada complementar. Telefone do Anchoíta localizado em guia: +54 11 4854-9334 (sem nota — só registro).",
  "BUENOS AIRES — Pizzería Güerrín: telefone oficial não confirmado (o número da ficha de dados era de outra província e foi descartado) — a ficha entrou sem telefone.",
  "BUENOS AIRES — WhatsApp: nenhuma hospedagem, restaurante ou operadora desta base teve número ROTULADO como WhatsApp nas fontes oficiais lidas — nenhum campo whats foi registrado (incl. o celular promocional do Hotel Regis, +54 9 11 2629-4406, exibido sem o rótulo na peça).",
  "BUENOS AIRES — URLs oficiais exatas de Alvear Palace, Four Seasons, Hotel Madero, Mine Hotel, Milhouse Hostel Avenue e America del Sur Hostel não confirmadas na coleta — as fichas entraram sem site onde a base não registrou a URL (NH Collection entrou com o domínio da rede, como registrado na base).",
  "BUENOS AIRES — Palacio Duhau – Park Hyatt (Recoleta, premium): 12ª hospedagem natural da lista, NÃO coletado nesta rodada.",
  "BUENOS AIRES — Tarifas em ARS mudam rápido (inflação): todos os valores deste backfill são 'a partir de', com a data da fonte (14/12/2026) — reconferir nas atualizações mensais. Dezembro é verão e alta temporada.",
  "BUENOS AIRES — hotelDia/alimDia do destino (231/260) NÃO foram revistos nesta carga: os preços coletados estão em ARS/US$/€ e nenhuma conversão foi feita; revisão só com tabela de conferência. O snap/snapNote do destino também NÃO foram tocados (a proposta de snap GRU–EZE da base fica para decisão separada — o snap atual do destino é o retrato FOR da carga original).",
];
