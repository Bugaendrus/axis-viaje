// Alagoas base (Maceió, Maragogi, Japaratinga, São Miguel dos Milagres /
// Rota Ecológica, Barra de São Miguel + Praia do Francês and Piranhas),
// collected 12/12/2026 in three sweeps:
//   ~/workspace/axis-travel/dados_reais_2027-02-12/base_alagoas_maceio.md
//   ~/workspace/axis-travel/dados_reais_2027-02-12/base_alagoas_maragogi_japaratinga.md
//   ~/workspace/axis-travel/dados_reais_2027-02-12/base_alagoas_milagres_barra_piranhas.md
// Same rules as the Pernambuco base: nothing invented; a daily rate / tour
// price only when published, with source and date in the text; without a
// published price the house shows "a confirmar com a casa" / "sob consulta".
// WhatsApp only when the source itself calls the number WhatsApp. Ratings
// are never mixed across sources: hotels.nota is the 0-10 scale (a 0-5
// rating is stored ×2 with fonteNota naming the original scale, e.g.
// "Accor 4,5/5"); restaurant and tour rExt stay on the 0-5 scale.
// Excluded on purpose (owner pendencies, never listed as open):
// Pousada Xuê (Praia do Patacho — "temporariamente fechado" on Google
// Hotels), the OLD Anamá unit in Ponta Verde (closed; only the new Pajuçara
// unit enters), "Atlantic Plaza" (no such hotel in Maceió — it is the
// Maceió Atlantic Suites), Hotel Tartaruga and Pousada Trópico in Praia do
// Francês (not found), and the Milagres tours Bike aquática / Trilha das
// Camboas (single old source, no current operator or price confirmed).
// The Hotel Ponta Verde Praia do Francês is in Marechal Deodoro (NOT
// Maceió, NOT Barra de São Miguel) and is registered under the Barra de
// São Miguel destination with the municipality spelled out in its texts.
// Agency portals (Resorts Online) are NOT the houses' official sites —
// their phones/WhatsApp were never registered as house contacts.

import type { SeedDest, SeedEstab, SeedHotel, SeedMedia, SeedMenuItem, SeedTour } from "./seed";

// Destination parameters (hotelDia/alimDia/fit/pop/desloc/nota and the road
// table) are the owner's model estimates for the score, set from the
// collected ranges and meant to be calibrated in the Owner Area — they are
// not published prices. No Fortaleza flight snapshot was collected for
// Alagoas, so the flight leg uses the generic vooBase/vooKm model.
export const AL_DESTINATIONS: SeedDest[] = [
  {
    id: "mco",
    nome: "Maceió (AL)",
    micro: "al-maceio",
    lat: -9.6675,
    lon: -35.7125,
    busca: "Maceió",
    hotelDia: 340,
    alimDia: 200,
    taxaFixa: 0,
    taxaDia: 0,
    taxaUnica: 0,
    vooBase: 380,
    vooKm: 0.55,
    road: { for: { km: 1070, h: 15 }, nat: { km: 550, h: 8 }, jpa: { km: 380, h: 5.5 }, rec: { km: 260, h: 4 } },
    pop: 1.3,
    desloc: 3,
    nota: 8.6,
    fit: { descanso: 0.7, praia: 0.9, gastronomia: 0.9, cultura: 0.7, aventura: 0.5, hotel: 0.8, regiao: 0.8 },
    snap: null,
    snapFr: null,
    snapHrec: null,
    snapNote: null,
    transferH: 0.7,
    img: "al-mco-corais.jpg",
    alt: "Marco dos Corais, na orla da Ponta Verde, em Maceió",
  },
  {
    id: "mrg",
    nome: "Maragogi (AL)",
    micro: "al-maragogi",
    lat: -9.0122,
    lon: -35.2225,
    busca: "Maragogi",
    hotelDia: 620,
    alimDia: 200,
    taxaFixa: 0,
    taxaDia: 0,
    taxaUnica: 0,
    vooBase: 380,
    vooKm: 0.55,
    road: { for: { km: 935, h: 13.5 }, nat: { km: 415, h: 6.3 }, jpa: { km: 245, h: 3.8 }, rec: { km: 125, h: 2.2 } },
    pop: 0.033,
    desloc: 2,
    nota: 9.2,
    fit: { descanso: 0.95, praia: 1, gastronomia: 0.6, cultura: 0.3, aventura: 0.7, hotel: 0.9, regiao: 0.8 },
    snap: null,
    snapFr: null,
    snapHrec: null,
    snapNote: null,
    transferH: 2,
    img: "al-mrg-antunes.jpg",
    alt: "Praia de Antunes, em Maragogi, com guarda-sóis na areia",
  },
  {
    id: "jap",
    nome: "Japaratinga (AL)",
    micro: "al-japaratinga",
    lat: -9.0917,
    lon: -35.2583,
    busca: "Japaratinga",
    hotelDia: 430,
    alimDia: 190,
    taxaFixa: 0,
    taxaDia: 0,
    taxaUnica: 0,
    vooBase: 380,
    vooKm: 0.55,
    road: { for: { km: 950, h: 14 }, nat: { km: 430, h: 6.7 }, jpa: { km: 260, h: 4.2 }, rec: { km: 140, h: 2.5 } },
    pop: 0.009,
    desloc: 2,
    nota: 9.0,
    fit: { descanso: 1, praia: 0.95, gastronomia: 0.6, cultura: 0.3, aventura: 0.5, hotel: 0.8, regiao: 0.7 },
    snap: null,
    snapFr: null,
    snapHrec: null,
    snapNote: null,
    transferH: 2.2,
    img: "al-jap-boqueirao.jpg",
    alt: "Praia de Barreiras do Boqueirão, em Japaratinga, com falésias e mar calmo",
  },
  {
    id: "mil",
    nome: "São Miguel dos Milagres (AL)",
    micro: "al-milagres",
    lat: -9.25,
    lon: -35.355,
    busca: "São Miguel dos Milagres",
    hotelDia: 1500,
    alimDia: 280,
    taxaFixa: 0,
    taxaDia: 0,
    taxaUnica: 0,
    vooBase: 380,
    vooKm: 0.55,
    road: { for: { km: 1010, h: 14.5 }, nat: { km: 490, h: 7.5 }, jpa: { km: 320, h: 5.2 }, rec: { km: 200, h: 3.5 } },
    pop: 0.009,
    desloc: 2,
    nota: 9.3,
    fit: { descanso: 1, praia: 1, gastronomia: 0.7, cultura: 0.3, aventura: 0.6, hotel: 1, regiao: 0.8 },
    snap: null,
    snapFr: null,
    snapHrec: null,
    snapNote: null,
    transferH: 1.8,
    img: "al-mil-porto-da-rua.jpg",
    alt: "Praia de Porto da Rua, em São Miguel dos Milagres, vista aérea com jangadas no mar verde",
  },
  {
    id: "bsm",
    nome: "Barra de São Miguel (AL)",
    micro: "al-barra",
    lat: -9.8369,
    lon: -35.8878,
    busca: "Barra de São Miguel",
    hotelDia: 460,
    alimDia: 200,
    taxaFixa: 0,
    taxaDia: 0,
    taxaUnica: 0,
    vooBase: 380,
    vooKm: 0.55,
    road: { for: { km: 1095, h: 15.5 }, nat: { km: 575, h: 8.5 }, jpa: { km: 405, h: 6 }, rec: { km: 285, h: 4.3 } },
    pop: 0.008,
    desloc: 2,
    nota: 8.9,
    fit: { descanso: 0.9, praia: 0.95, gastronomia: 0.6, cultura: 0.3, aventura: 0.6, hotel: 0.9, regiao: 0.7 },
    snap: null,
    snapFr: null,
    snapHrec: null,
    snapNote: null,
    transferH: 0.9,
    img: "al-bsm-orla.jpg",
    alt: "Orla da Barra de São Miguel, com faixa de areia e mar protegido por recifes",
  },
  {
    id: "pir",
    nome: "Piranhas (AL)",
    micro: "al-piranhas",
    lat: -9.6238,
    lon: -37.7569,
    busca: "Piranhas",
    hotelDia: 330,
    alimDia: 150,
    taxaFixa: 0,
    taxaDia: 0,
    taxaUnica: 0,
    vooBase: 450,
    vooKm: 0.6,
    road: { for: { km: 880, h: 12.5 }, nat: { km: 730, h: 10.5 }, jpa: { km: 560, h: 8 }, rec: { km: 480, h: 7 } },
    pop: 0.023,
    desloc: 2,
    nota: 8.8,
    fit: { descanso: 0.7, praia: 0.3, gastronomia: 0.8, cultura: 0.95, aventura: 0.8, hotel: 0.6, regiao: 0.9 },
    snap: null,
    snapFr: null,
    snapHrec: null,
    snapNote: null,
    transferH: 1.8,
    img: "al-pir-xingo.jpg",
    alt: "Cânion do Xingó, no Rio São Francisco, com paredões avermelhados",
  },
];

// Verified real photos of each destination (Wikimedia Commons, free
// license, author/license confirmed on the file page or via the Commons
// API on 12/12/2026; bytes owned under client/src/assets/).
export const AL_DEST_MEDIA: Record<string, SeedMedia[]> = {
  mco: [
    { kind: "foto", asset: "al-mco-corais.jpg", credito: "Daniel Alves — Domínio público", fonte: "Wikimedia Commons", fonteUrl: "https://commons.wikimedia.org/wiki/File:Marco_dos_Corais,_Macei%C3%B3_(52143550962).jpg", alt: "Marco dos Corais, na orla da Ponta Verde, em Maceió" },
    { kind: "foto", asset: "al-mco-jangadas.jpg", credito: "Claudiorpmsousa — CC BY-SA 4.0", fonte: "Wikimedia Commons", fonteUrl: "https://commons.wikimedia.org/wiki/File:Jangadas_na_Praia_de_Paju%C3%A7ara.jpg", alt: "Jangadas na Praia de Pajuçara, em Maceió" },
    { kind: "foto", asset: "al-mco-jatiuca.jpg", credito: "Karine Accyoli — CC BY-SA 3.0", fonte: "Wikimedia Commons", fonteUrl: "https://commons.wikimedia.org/wiki/File:Praia_de_Jati%C3%BAca,_Macei%C3%B3.JPG", alt: "Praia de Jatiúca, em Maceió" },
    { kind: "foto", asset: "al-mco-catedral.jpg", credito: "WiredAlexandria — CC BY-SA 4.0", fonte: "Wikimedia Commons", fonteUrl: "https://commons.wikimedia.org/wiki/File:Catedral_Metropolitana_de_Macei%C3%B3_(Fachada).jpg", alt: "Fachada da Catedral Metropolitana de Maceió" },
    { kind: "foto", asset: "al-mco-mirante.jpg", credito: "Grupo de Pesquisa Representações do Lugar (RELU) — CC BY-SA 4.0", fonte: "Wikimedia Commons", fonteUrl: "https://commons.wikimedia.org/wiki/File:Vista_do_Mirante_S%C3%A3o_Gon%C3%A7alo_na_Pra%C3%A7a_Rosalvo_Ribeiro,_RELU.jpg", alt: "Vista de Maceió a partir do Mirante São Gonçalo" },
    { kind: "foto", asset: "al-mco-pontal.jpg", credito: "Cicero Baptista — CC BY-SA 3.0", fonte: "Wikimedia Commons", fonteUrl: "https://commons.wikimedia.org/wiki/File:Lagoa_do_Pontal.jpg", alt: "Pôr do sol na Lagoa do Pontal da Barra, em Maceió" },
  ],
  mrg: [
    { kind: "foto", asset: "al-mrg-antunes.jpg", credito: "Otávio Nogueira — CC BY 2.0", fonte: "Wikimedia Commons", fonteUrl: "https://commons.wikimedia.org/wiki/File:Praia_de_Antunes_(51724006234).jpg", alt: "Praia de Antunes, em Maragogi, com guarda-sóis na areia" },
    { kind: "foto", asset: "al-mrg-antunes-2.jpg", credito: "MTur Destinos (Marco Ankosqui) — Domínio público", fonte: "Wikimedia Commons", fonteUrl: "https://commons.wikimedia.org/wiki/File:Marco_Ankosqui_Praia_de_Antunes_Maragogi_AL_(39713518230).jpg", alt: "Praia de Antunes, em Maragogi, vista ampla do mar turquesa" },
    { kind: "foto", asset: "al-mrg-burgalhau.jpg", credito: "Otávio Nogueira — CC BY 2.0", fonte: "Wikimedia Commons", fonteUrl: "https://commons.wikimedia.org/wiki/File:Praia_de_Burgalhau_(51724224420).jpg", alt: "Praia do Burgalhau ao entardecer, em Maragogi" },
    { kind: "foto", asset: "al-mrg-mar.jpg", credito: "Alessandra Chanquet — CC BY-SA 4.0", fonte: "Wikimedia Commons", fonteUrl: "https://commons.wikimedia.org/wiki/File:Mar_de_Maragogi.jpg", alt: "Orla de Maragogi vista de um passeio de lancha" },
  ],
  jap: [
    { kind: "foto", asset: "al-jap-boqueirao.jpg", credito: "Otávio Nogueira — CC BY 2.0", fonte: "Wikimedia Commons", fonteUrl: "https://commons.wikimedia.org/wiki/File:Praia_Barreiras_do_Boqueir%C3%A3o_(51724968887).jpg", alt: "Praia de Barreiras do Boqueirão, em Japaratinga, com falésias e mar calmo" },
    { kind: "foto", asset: "al-jap-tabor.jpg", credito: "Otávio Nogueira — CC BY 2.0", fonte: "Wikimedia Commons", fonteUrl: "https://commons.wikimedia.org/wiki/File:Mirante_do_Monte_Tabor-7_(51708815379).jpg", alt: "Vista da costa de Japaratinga a partir do Mirante do Monte Tabor" },
    { kind: "foto", asset: "al-jap-pontal.jpg", credito: "Otávio Nogueira — CC BY 2.0", fonte: "Wikimedia Commons", fonteUrl: "https://commons.wikimedia.org/wiki/File:Pontal_-_Foz_do_Rio_Manguaba,_divisa_natural_entre_Japaratinga_e_Porto_de_Pedras_(51726026128).jpg", alt: "Pontal, na foz do Rio Manguaba, divisa de Japaratinga com Porto de Pedras" },
  ],
  mil: [
    { kind: "foto", asset: "al-mil-porto-da-rua.jpg", credito: "Sitenl — CC BY-SA 4.0", fonte: "Wikimedia Commons", fonteUrl: "https://commons.wikimedia.org/wiki/File:Praia_de_Porto_da_Rua,_S%C3%A3o_Miguel_dos_Milagres,_Alagoas.jpg", alt: "Praia de Porto da Rua, em São Miguel dos Milagres, vista aérea com jangadas no mar verde" },
    { kind: "foto", asset: "al-mil-marceneiro.jpg", credito: "Otávio Nogueira — CC BY 2.0", fonte: "Wikimedia Commons", fonteUrl: "https://commons.wikimedia.org/wiki/File:Praia_do_Marceneiro_-_S%C3%A3o_Miguel_dos_Milagres_(51729288329).jpg", alt: "Praia do Marceneiro, em Passo de Camaragibe, na Rota Ecológica dos Milagres" },
    { kind: "foto", asset: "al-mil-toque.jpg", credito: "Marco Ankosqui (MTur Destinos) — Domínio público", fonte: "Wikimedia Commons", fonteUrl: "https://commons.wikimedia.org/wiki/File:Marco_Ankosqui_Praia_do_Toque_Sao_Miguel_Milagres-AL_(39956457515).jpg", alt: "Praia do Toque, em São Miguel dos Milagres" },
    { kind: "foto", asset: "al-mil-peixe-boi.jpg", credito: "Thomas Lehmann (Horizonterix) — CC BY-SA 4.0", fonte: "Wikimedia Commons", fonteUrl: "https://commons.wikimedia.org/wiki/File:Peixe_Boi_no_rio_Tatuamunha.jpg", alt: "Peixe-boi no Rio Tatuamunha, em Porto de Pedras, na área de observação do santuário" },
  ],
  bsm: [
    { kind: "foto", asset: "al-bsm-orla.jpg", credito: "Sheila Tostes — CC BY 2.0", fonte: "Wikimedia Commons", fonteUrl: "https://commons.wikimedia.org/wiki/File:Barra_de_S%C3%A3o_Miguel_(3293812699).jpg", alt: "Orla da Barra de São Miguel, com faixa de areia e mar protegido por recifes" },
    { kind: "foto", asset: "al-bsm-frances.jpg", credito: "Fernanddo Brand — CC BY 2.0", fonte: "Wikimedia Commons", fonteUrl: "https://commons.wikimedia.org/wiki/File:Praia_do_Franc%C3%AAs,_Marechal_Deodoro_01.jpg", alt: "Praia do Francês, em Marechal Deodoro" },
    { kind: "foto", asset: "al-bsm-frances-2.jpg", credito: "Cleferson Comarela — CC BY-SA 3.0", fonte: "Wikimedia Commons", fonteUrl: "https://commons.wikimedia.org/wiki/File:Praia_do_Franc%C3%AAs.jpg", alt: "Praia do Francês, em Marechal Deodoro, com coqueiros e mar calmo" },
  ],
  pir: [
    { kind: "foto", asset: "al-pir-xingo.jpg", credito: "Bianca Manuela Lúcio Arcanjo — CC BY-SA 4.0", fonte: "Wikimedia Commons", fonteUrl: "https://commons.wikimedia.org/wiki/File:C%C3%A2nion_do_Xing%C3%B3.jpg", alt: "Cânion do Xingó, no Rio São Francisco, com paredões avermelhados" },
    { kind: "foto", asset: "al-pir-rio.jpg", credito: "Fabio Gomes — CC BY-SA 4.0", fonte: "Wikimedia Commons", fonteUrl: "https://commons.wikimedia.org/wiki/File:Piranhas_-_AL_com_o_Rio_S%C3%A3o_Francisco.jpg", alt: "Piranhas e o Rio São Francisco, sítio histórico e paisagístico" },
  ],
};

// ---------------------------------------------------------------------------
// Hotels. "pq" carries the published daily rate with source and date, plus
// every divergence the base recorded — divergences are never averaged away.
export const AL_HOTELS: Record<string, SeedHotel[]> = {
  mco: [
    { nome: "Hotel Ponta Verde Maceió", tipo: "Hotel 4★ · Ponta Verde, Maceió", diaria: 382, nota: 8.8, aval: 2763, fonteNota: "KAYAK", tel: "(82) 2121-0040", endereco: "Av. Álvaro Otacílio, 2933, Ponta Verde, Maceió/AL", pq: "De frente para a orla da Ponta Verde. Diária a partir de R$ 382 (KAYAK, janela 17–18/12/2026, consulta em 12/12/2026)." },
    { nome: "Palms Ponta Verde by Tropicalis", tipo: "Hotel 3★ · Ponta Verde, Maceió", diaria: 313, nota: 8.7, aval: 1064, fonteNota: "KAYAK", tel: "(82) 3214-9900", endereco: "R. Eng. Mário de Gusmão, 1259, Ponta Verde, Maceió/AL", lat: -9.663052, lon: -35.697399, pq: "A menos de 5 minutos a pé da praia. Diária a partir de R$ 313 (KAYAK, janela 17–18/12/2026); a Agoda mostrou R$ 473,13 para fev./2027 — divergência por janela de datas, consulta em 12/12/2026." },
    { nome: "Intercity Maceió", tipo: "Hotel 3★ · Ponta Verde, Maceió", diaria: 347, nota: 8.1, aval: 2373, fonteNota: "KAYAK", site: "https://intercityhoteis.com.br/hotel-maceio/hotel-intercity-maceio", tel: "(82) 3312-0040", endereco: "R. Prefeito Abdon Arroxelas, 147, Ponta Verde, Maceió/AL", lat: -9.652742, lon: -35.702096, pq: "Diária a partir de R$ 347 (KAYAK, janela 17–18/12/2026, consulta em 12/12/2026)." },
    { nome: "San Marino Suite Hotel", tipo: "Hotel 3★ · Ponta Verde, Maceió", diaria: 315, nota: 8.7, aval: 1359, fonteNota: "KAYAK", site: "https://sanmarinosuite.com.br", tel: "(82) 2121-9000", endereco: "R. Noel Nutels, 437, Ponta Verde, Maceió/AL", pq: "Diária a partir de R$ 315 (KAYAK, janela 17–18/12/2026, consulta em 12/12/2026)." },
    { nome: "Ritz Plazamar Hotel", tipo: "Hotel 3★ · Ponta Verde, Maceió", diaria: 279, nota: null, aval: null, site: "https://ritzplazamar.com.br", tel: "(82) 2121-4700", endereco: "R. Carlos Tenório, 105, Ponta Verde, Maceió/AL", lat: -9.659873, lon: -35.699699, pq: "Diária a partir de R$ 279 (KAYAK, janela 17–18/12/2026). Nota externa não encontrada nas fontes consultadas em 12/12/2026." },
    { nome: "Hotel Pousada Gogó da Ema", tipo: "Hotel · Ponta Verde, Maceió", diaria: 288, nota: 7.9, aval: 2030, fonteNota: "KAYAK", site: "https://hotelgogodaema.com.br", tel: "(82) 3327-0329", pq: "Diária de R$ 288 na Expedia (janela 24–25/11/2026, consulta em 12/12/2026). Um telefone alternativo diverge nas fontes: (82) 3231-2117." },
    { nome: "Coqueiros Express Hotel", tipo: "Hotel 3★ · Ponta Verde, Maceió", diaria: 367, nota: 8.3, aval: 399, fonteNota: "KAYAK", site: "https://coqueirosexpress.com.br", tel: "(82) 3028-6868", endereco: "R. Desportista Humberto Guimarães, 830, Ponta Verde, Maceió/AL", pq: "Fica na Ponta Verde (listagens de busca sugerem Centro, o que não procede). Diária a partir de R$ 367 (KAYAK, janela 17–18/12/2026, consulta em 12/12/2026); um guia diverge no telefone ((82) 3026-4300)." },
    { nome: "Meridiano Hotel", tipo: "Hotel 4★ · Pajuçara, Maceió", diaria: 706, nota: 9.2, aval: 705, fonteNota: "Hoteis.com ‖ Nota integrada (régua de 15/12/2026): Expedia/Hotels.com 9,2·705 = 9,2 · 705 avaliações. A fonte anterior, sem volume, ficou fora da conta.", site: "https://meridianohotel.com.br", tel: "(82) 3202-5000", endereco: "Av. Dr. Antônio Gouveia, 677, Pajuçara, Maceió/AL", lat: -9.664939, lon: -35.710969, pq: "Premium, de frente para a Pajuçara. Diária de R$ 706 na Trip.com (consulta em 12/12/2026); a Hoteis.com mostra 9,2 (705 avaliações) em outro trecho da coleta — notas divergem entre plataformas." },
    { nome: "Acqua Suítes Maceió", tipo: "Hotel 4★ · Pajuçara, Maceió", diaria: 300, nota: 8.7, aval: 307, fonteNota: "KAYAK", tel: "(82) 3142-9779", endereco: "Av. Dr. Antônio Gouveia, 845, Pajuçara, Maceió/AL", pq: "Diária a partir de R$ 300 (KAYAK, janela 17–18/12/2026, consulta em 12/12/2026)." },
    { nome: "Hotel Brisa Suítes Pajuçara", tipo: "Hotel 4★ · Pajuçara, Maceió", diaria: 321, nota: 9.2, aval: 3314, fonteNota: "KAYAK", site: "https://brisasuites.com.br", tel: "(82) 2123-4820", endereco: "Av. Dr. Antônio Gouveia, 953, Pajuçara, Maceió/AL", lat: -9.665966, lon: -35.713188, pq: "Diária a partir de R$ 321 (KAYAK, janela 17–18/12/2026, consulta em 12/12/2026)." },
    { nome: "Hotel Brisa Praia", tipo: "Hotel 4★ · Pajuçara, Maceió", diaria: 277, nota: 9.3, aval: 3935, fonteNota: "KAYAK", site: "https://brisapraia.com.br", tel: "(82) 2123-4820", endereco: "Av. Dr. Antônio Gouveia, 133, Pajuçara, Maceió/AL", lat: -9.674699, lon: -35.715698, pq: "Diária a partir de R$ 277 (KAYAK, janela 17–18/12/2026); um guia local registra 9,2 com 7.418 avaliações — fontes divergem, consulta em 12/12/2026." },
    { nome: "Praia Hotel Enseada", tipo: "Hotel 3★ · Pajuçara, Maceió", diaria: 336, nota: 7.2, aval: 643, fonteNota: "KAYAK", site: "https://hotelenseada.com.br", tel: "(82) 3214-3700", endereco: "Av. Dr. Antônio Gouveia, 171, Pajuçara, Maceió/AL", pq: "Diária a partir de R$ 336 (KAYAK, janela 17–18/12/2026); o motor oficial do site mostrou R$ 452,30 — divergência registrada, consulta em 12/12/2026." },
    { nome: "ibis budget Maceió Pajuçara", tipo: "Hotel econômico · Pajuçara, Maceió", diaria: 205, nota: 8.1, aval: 1576, fonteNota: "KAYAK", site: "https://all.accor.com", tel: "(82) 3024-2128", endereco: "R. Epaminondas Gracindo, 210, Pajuçara, Maceió/AL", lat: -9.668939, lon: -35.718697, pq: "Econômica. Diária a partir de R$ 205 (KAYAK, janela 17–18/12/2026, consulta em 12/12/2026)." },
    { nome: "ibis Maceió Pajuçara", tipo: "Hotel econômico · Pajuçara, Maceió", diaria: null, nota: null, aval: null, site: "https://all.accor.com", tel: "(82) 2121-0000", endereco: "Av. Dr. Antônio Gouveia, 459, Pajuçara, Maceió/AL", lat: -9.665938, lon: -35.711, pq: "Diária a confirmar com a casa: nenhuma tarifa atual em R$ foi publicada nas fontes consultadas em 12/12/2026 (a Agoda exibia preço só em dólar)." },
    { nome: "Mercure Maceió Pajuçara", tipo: "Hotel 4★ · Pajuçara, Maceió", diaria: 381, nota: 9.0, aval: 1639, fonteNota: "Accor 4,5/5", site: "https://all.accor.com", tel: "(82) 2122-9500", endereco: "Av. Dr. Antônio Gouveia, 627, Pajuçara, Maceió/AL", lat: -9.664939, lon: -35.710969, pq: "Diária de R$ 381 citada em guia de hotéis (sem data de tarifa indicada; consulta em 12/12/2026). Nota 4,5/5 na Accor (1.639 avaliações), convertida para a escala 0–10." },
    { nome: "Hotel Sete Coqueiros", tipo: "Hotel 3★ · Pajuçara, Maceió", diaria: 327, nota: 8.3, aval: 484, fonteNota: "KAYAK", site: "https://hotelsetecoqueiros.com.br", tel: "(82) 2126-7777", endereco: "Av. Dr. Antônio Gouveia, 1335, Pajuçara, Maceió/AL", lat: -9.670968, lon: -35.716699, pq: "Diária a partir de R$ 327 (KAYAK, janela 17–18/12/2026, consulta em 12/12/2026)." },
    { nome: "Pajuçara Praia Hotel", tipo: "Hotel 3★ · Pajuçara, Maceió", diaria: 304, nota: 8.4, aval: 1457, fonteNota: "KAYAK", site: "https://pajucarahotel.com.br", tel: "(82) 4009-1000", endereco: "Av. Dr. Antônio Gouveia, 197, Pajuçara, Maceió/AL", pq: "Diária a partir de R$ 304 (KAYAK, janela 17–18/12/2026); a Hoteis.com mostrou R$ 452 — divergência por janela, consulta em 12/12/2026." },
    { nome: "Pousada Aquarela do Brasil", tipo: "Pousada · Pajuçara, Maceió", diaria: 212, nota: 8.0, aval: 1613, fonteNota: "KAYAK", site: "https://pousadaaquareladobrasil.com", tel: "(82) 3231-0113", endereco: "R. Des. Almeida Guimarães, 367, Pajuçara, Maceió/AL", lat: -9.669938, lon: -35.719697, pq: "Econômica. Diária a partir de R$ 212 (KAYAK, janela 17–18/12/2026, consulta em 12/12/2026)." },
    { nome: "Maceió Atlantic Suites", tipo: "Hotel 4★ · Jatiúca, Maceió", diaria: 498.23, nota: 9.0, aval: 2536, fonteNota: "KAYAK", site: "https://maceioatlantic.com", tel: "(82) 2121-5656", whats: "558221215700", endereco: "Av. Álvaro Otacílio, 4065, Jatiúca, Maceió/AL", lat: -9.654945, lon: -35.702092, pq: "Diária de R$ 498,23/noite na Agoda (janela 12–16/02/2027, com taxas); o KAYAK diverge forte (título de R$ 302 × ofertas de dez. a partir de R$ 638) — confirmar na data desejada. WhatsApp chamado assim no Instagram oficial da casa (consulta em 12/12/2026)." },
    { nome: "Hotel Brisa Tower Jatiúca", tipo: "Hotel 4★ · Jatiúca, Maceió", diaria: 290, nota: 9.1, aval: 3621, fonteNota: "KAYAK", tel: "(82) 2123-4820", endereco: "Av. Álvaro Otacílio, 4201, Jatiúca, Maceió/AL", lat: -9.653945, lon: -35.701092, pq: "Diária a partir de R$ 290 (KAYAK, janela 17–18/12/2026); a Agoda mostrou R$ 806,61 para fev./2027 — divergência forte por janela, consulta em 12/12/2026." },
    { nome: "Flix Hotel", tipo: "Hotel 4★ · Jatiúca, Maceió", diaria: 357, nota: 9.6, aval: 3306, fonteNota: "Expedia/Hoteis.com", tel: "(82) 3023-8990", endereco: "R. Vereador Pedro Moura, 211, Jatiúca, Maceió/AL", pq: "Diária a partir de R$ 357; a Expedia mostrou R$ 456 — divergência registrada, consulta em 12/12/2026." },
    { nome: "Jatiúca Hotel & Resort", tipo: "Resort · Jatiúca, Maceió", diaria: 573, nota: 9.2, aval: 9650, fonteNota: "trivago", site: "https://hoteljatiuca.com.br", tel: "(82) 2122-2000", endereco: "Av. Álvaro Otacílio, 5500, Jatiúca, Maceió/AL", lat: -9.646946, lon: -35.697399, pq: "Diária a partir de R$ 573; o trivago mostrava tendência de R$ 1.024 para 13/12 — divergência por data, consulta em 12/12/2026. Notícia de dez./2026 sobre venda da área do resort, com operação ativa — a equipe monitora." },
    { nome: "Ritz Lagoa da Anta Hotel & Spa", tipo: "Hotel 5★ · Lagoa da Anta, Maceió", diaria: 613, nota: 9.3, aval: 4258, fonteNota: "KAYAK", tel: "(82) 2121-4000", endereco: "Av. Brigadeiro Eduardo Gomes, 546, Lagoa da Anta, Maceió/AL", pq: "Premium. Diária a partir de R$ 613 (KAYAK, janela 17–18/12/2026); a Expedia mostrou R$ 848 — divergência registrada, consulta em 12/12/2026." },
    { nome: "Reymar Express", tipo: "Hotel 3★ · Cruz das Almas, Maceió", diaria: 268, nota: 8.6, aval: 2806, fonteNota: "KAYAK", site: "https://reymar.com.br", tel: "(82) 3217-1000", endereco: "R. Marechal Mascarenhas de Moraes, 20, Cruz das Almas, Maceió/AL", lat: -9.642948, lon: -35.6984, pq: "Diária a partir de R$ 268 (KAYAK, janela 17–18/12/2026); uma lista telefônica diverge no contato ((82) 3214-3000), consulta em 12/12/2026." },
    { nome: "Matsubara Acqua Park Hotel", tipo: "Hotel · Cruz das Almas, Maceió", diaria: 154, nota: 7.5, aval: 7644, fonteNota: "trivago", site: "https://matsubarahotel.com.br", tel: "(82) 3214-3000", endereco: "Av. Brigadeiro Eduardo Gomes de Brito, 1551, Cruz das Almas, Maceió/AL", lat: -9.640949, lon: -35.699699, pq: "Econômica. Diária de R$ 154 no trivago (menor preço, sem data de tarifa indicada); a Trip.com mostrou R$ 344 — divergência forte, confirmar na data desejada (consulta em 12/12/2026)." },
    { nome: "Hotel Praia Bonita Jatiúca", tipo: "Hotel · Jatiúca, Maceió", diaria: 237, nota: null, aval: null, tel: "(82) 3021-6897", endereco: "Av. João Davino, 66, Jatiúca, Maceió/AL", pq: "Diária a partir de R$ 237 (KAYAK, janela 17–18/12/2026). Nota externa não capturada com segurança na coleta de 12/12/2026." },
    { nome: "Hotel Praia Bonita Jangadeiros", tipo: "Hotel · Pajuçara, Maceió", diaria: 338, nota: null, aval: null, tel: "(82) 2123-4823", endereco: "Av. Dr. Antônio Gouveia, 345, Pajuçara, Maceió/AL", lat: -9.665938, lon: -35.711, pq: "Diária a partir de R$ 338 (KAYAK, janela 17–18/12/2026). Nota externa não capturada com segurança na coleta de 12/12/2026." },
    { nome: "Porto Kaete Hotel", tipo: "Hotel · Ponta Verde, Maceió", diaria: 420.57, nota: 9.3, aval: 51, fonteNota: "Agoda", endereco: "Av. Júlio Marques Luz, 221, Ponta Verde, Maceió/AL", lat: -9.661938, lon: -35.700698, pq: "Diária da Agoda (consulta em 12/12/2026, janela da coleta). Contato direto ainda não coletado — a casa opera por plataformas; pendência da equipe." },
    { nome: "Hilton Garden Inn Maceió", tipo: "Hotel · Ponta Verde, Maceió", diaria: 469.87, nota: 8.2, aval: 463, fonteNota: "Agoda", endereco: "R. Gaspar Ferrari, 175, Ponta Verde, Maceió/AL", lat: -9.662938, lon: -35.702096, pq: "Diária da Agoda (consulta em 12/12/2026, janela da coleta). Contato direto ainda não coletado — a casa opera por plataformas; pendência da equipe." },
    { nome: "Saint Patrick Grand Hotel", tipo: "Hotel · Ponta Verde, Maceió", diaria: 344.59, nota: null, aval: null, fonteNota: "Agoda", endereco: "R. Dep. José Lages, 307, Ponta Verde, Maceió/AL", lat: -9.660939, lon: -35.701092, pq: "Diária da Agoda (consulta em 12/12/2026, janela da coleta); sem avaliações exibidas na Agoda. Contato direto ainda não coletado — pendência da equipe." },
    { nome: "Verano Pajuçara by Tropicalis", tipo: "Hotel · Pajuçara, Maceió", diaria: 431.87, nota: 7.4, aval: 989, fonteNota: "Agoda", endereco: "R. Jangadeiros Alagoanos, Pajuçara, Maceió/AL", lat: -9.671938, lon: -35.717697, pq: "Diária da Agoda (consulta em 12/12/2026, janela da coleta). Contato direto ainda não coletado — a casa opera por plataformas; pendência da equipe." },
    { nome: "Cais da Praia Hotel", tipo: "Hotel · Jatiúca, Maceió", diaria: 503.77, nota: 8.9, aval: 9, fonteNota: "Agoda", endereco: "Av. Álvaro Otacílio, 4353, Jatiúca, Maceió/AL", lat: -9.652945, lon: -35.701092, pq: "Diária da Agoda (consulta em 12/12/2026, janela da coleta). Nota com amostra pequena (9 avaliações) — cautela. Contato direto ainda não coletado — pendência da equipe." },
    { nome: "Pousada Boa Vida", tipo: "Pousada · Cruz das Almas, Maceió", diaria: 128.49, nota: 8.0, aval: 27, fonteNota: "Agoda", endereco: "R. Camaragibe, 105, Cruz das Almas, Maceió/AL", lat: -9.638948, lon: -35.699699, pq: "Diária da Agoda (consulta em 12/12/2026, janela da coleta). Contato direto ainda não coletado — a casa opera por plataformas; pendência da equipe." },
    { nome: "Pousada Praia Bela Maceió", tipo: "Pousada · Maceió", diaria: 198.49, nota: 7.3, aval: 2123, fonteNota: "Agoda", endereco: "R. Vereador Mironildes Vieira Peixoto, 345, Maceió/AL", lat: -9.656946, lon: -35.717697, pq: "Diária da Agoda (consulta em 12/12/2026, janela da coleta). Contato direto ainda não coletado — a casa opera por plataformas; pendência da equipe." },
  ],
  mrg: [
    { nome: "Pousada Olho D'Água", tipo: "Pousada · Centro/Praia de Maragogi", diaria: 286, nota: 9.0, aval: 1149, fonteNota: "Booking (guia Dicas de Viagem, dez./2026)", endereco: "Centro, Praia de Maragogi, Maragogi/AL", pq: "Diária de R$ 286 no guia Dicas de Viagem (dez./2026, a partir de dados Booking); outras fontes citam R$ 420 e R$ 570 — divergência registrada, confirmar na data desejada. Endereço completo e contato direto ainda não coletados." },
    { nome: "Pousada Maragolfinho", tipo: "Pousada · Maragogi", diaria: 220, nota: 8.1, aval: null, fonteNota: "Booking (guia Dicas de Viagem, dez./2026)", pq: "Econômica. Diária de R$ 220 no guia Dicas de Viagem (dez./2026); outra fonte cita R$ 150 — divergência registrada. Endereço e contato direto ainda não coletados." },
    { nome: "Pousada Taieiras", tipo: "Pousada · Maragogi", diaria: 436, nota: null, aval: null, pq: "Diária de R$ 436 no guia Dicas de Viagem (dez./2026). Nota externa não capturada com segurança; endereço e contato direto ainda não coletados." },
    { nome: "Hotel Areias Belas", tipo: "Hotel · Maragogi", diaria: 859, nota: 8.6, aval: null, fonteNota: "Booking (guia Dicas de Viagem, dez./2026)", pq: "Diária de R$ 859 no guia Dicas de Viagem (dez./2026). Endereço e contato direto ainda não coletados." },
    { nome: "Odoiá Maragogi Restaurante e Estalagem", tipo: "Estalagem · Orla de Maragogi", diaria: 415, nota: 9.5, aval: 317, fonteNota: "Booking (guia Dicas de Viagem, dez./2026)", tel: "(82) 3296-2214", endereco: "Av. Sen. Rui Palmeira, 956, Praia de Maragogi, Maragogi/AL", pq: "Diária de R$ 415 no guia Dicas de Viagem (dez./2026). A casa tem restaurante próprio, na orla." },
    { nome: "Ecohar Yoga", tipo: "Pousada · Maragogi", diaria: 680, nota: 9.4, aval: 176, fonteNota: "Booking (guia Dicas de Viagem, dez./2026)", pq: "Diária de R$ 680 no guia Dicas de Viagem (dez./2026). Endereço e contato direto ainda não coletados." },
    { nome: "Pousada Portal do Maragogi", tipo: "Pousada · Maragogi", diaria: 422, nota: 9.0, aval: 613, fonteNota: "Booking (guia Dicas de Viagem, dez./2026)", pq: "Diária de R$ 422 no guia Dicas de Viagem (dez./2026). Endereço e contato direto ainda não coletados." },
    { nome: "Pousada Água de Fuego", tipo: "Pousada · Maragogi", diaria: 190, nota: 8.5, aval: null, fonteNota: "Booking (guia Dicas de Viagem, dez./2026)", pq: "Econômica. Diária de R$ 190 no guia Dicas de Viagem (dez./2026). Endereço e contato direto ainda não coletados." },
    { nome: "Maragogi Brisa Exclusive Hotel", tipo: "Hotel · Praia de Antunes, Maragogi", diaria: 900, nota: 9.3, aval: 1085, fonteNota: "Booking (guia Dicas de Viagem, dez./2026)", endereco: "Praia de Antunes, Maragogi/AL", pq: "Premium. Diária de R$ 900 no guia Dicas de Viagem (dez./2026). Contato direto ainda não coletado." },
    { nome: "Anttunina Pousada e SPA", tipo: "Pousada boutique · Praia de Antunes, Maragogi", diaria: 3250, nota: 9.9, aval: 76, fonteNota: "Booking (guia Dicas de Viagem, dez./2026)", endereco: "Praia de Antunes, Maragogi/AL", pq: "Premium. Diária de R$ 3.250 no guia Dicas de Viagem (dez./2026). Nota altíssima com amostra pequena (76 avaliações) — cautela. Contato direto ainda não coletado." },
    { nome: "Pousada Rangai", tipo: "Pousada boutique · Maragogi", diaria: 1352, nota: 9.4, aval: 270, fonteNota: "Booking (guia Dicas de Viagem, dez./2026)", pq: "Premium. Diária de R$ 1.352 no guia Dicas de Viagem (dez./2026); outra fonte cita R$ 1.600. Os guias divergem sobre a praia da casa (Antunes × São Bento) — o Dicas de Viagem a situa em Antunes. Contato direto ainda não coletado." },
    { nome: "Pousada Polymar", tipo: "Pousada · Praia de Peroba, Maragogi", diaria: 345, nota: 9.3, aval: 1283, fonteNota: "Booking (guia Dicas de Viagem, dez./2026)", endereco: "Praia de Peroba, Maragogi/AL", pq: "Diária de R$ 345 no guia Dicas de Viagem (dez./2026). Contato direto ainda não coletado." },
    { nome: "Pousada Barra Velha", tipo: "Pousada · Maragogi", diaria: 469, nota: 9.2, aval: 623, fonteNota: "Booking (guia Dicas de Viagem, dez./2026)", pq: "Diária de R$ 469 no guia Dicas de Viagem (dez./2026); outra fonte cita R$ 615 — divergência registrada. Endereço e contato direto ainda não coletados." },
    { nome: "Pousada Ponta de Mangue", tipo: "Pousada · Ponta de Mangue, Maragogi", diaria: 179, nota: 8.9, aval: null, fonteNota: "Booking (guia Dicas de Viagem, dez./2026)", endereco: "Ponta de Mangue, Maragogi/AL", pq: "Diária divergente entre guias: R$ 179 (Dicas de Viagem) × R$ 308 (Viagem e Turismo) — a faixa muda conforme a fonte; adotado o menor valor citado, confirmar na data desejada. Contato direto ainda não coletado." },
    { nome: "Grand Oca Maragogi", tipo: "Resort all inclusive · Ponta de Mangue, Maragogi", diaria: 2860, nota: 7.7, aval: null, fonteNota: "Booking (guia Dicas de Viagem, dez./2026)", site: "https://ocahotels.com", tel: "(82) 2126-8224", endereco: "Rod. AL-101 Norte, s/n, Ponta de Mangue (km 136), Maragogi/AL", pq: "Premium. Diária de R$ 2.860 no guia Dicas de Viagem (dez./2026). A nota 7,7 está abaixo da dos demais resorts da região — registrada como veio. Atenção: portais de agência (Resorts Online) NÃO são o site oficial da casa; o contato da agência não foi cadastrado." },
    { nome: "Pousada Meraki Beach", tipo: "Pousada · Praia de Barra Grande, Maragogi", diaria: 315, nota: 9.1, aval: 555, fonteNota: "Booking (guia Dicas de Viagem, dez./2026)", endereco: "Praia de Barra Grande, Maragogi/AL", pq: "Diária de R$ 315 no guia Dicas de Viagem (dez./2026). Contato direto ainda não coletado." },
    { nome: "Salinas Maragogi", tipo: "Resort all inclusive · Maragogi", diaria: 2345, nota: 9.2, aval: 20470, fonteNota: "Booking (guia Dicas de Viagem, dez./2026) ‖ Nota integrada (régua de 15/12/2026): Booking 9,2·649 + Google 9,2·19.821 = 9,2 · 20.470 avaliações.", site: "https://salinas.com.br", tel: "(82) 3296-3000", endereco: "Rod. AL-101 Norte, Km 124, Maragogi/AL", lat: -9.027931, lon: -35.228971, pq: "Premium. Diária de R$ 2.345 no guia Dicas de Viagem (dez./2026); outra fonte cita R$ 3.898 — divergência por janela/categoria. No Google a casa tem 4,6/5 (19.821 avaliações), base distinta da nota exibida. Portais de agência (Resorts Online) NÃO são o site oficial." },
    { nome: "Pousada Camurim Grande", tipo: "Pousada · Praia do Camacho, Maragogi", diaria: 2319, nota: 9.6, aval: 180, fonteNota: "Booking (guia Dicas de Viagem, dez./2026)", endereco: "Rod. AL-101 Norte, km 124, Sítio Camurim Grande, Praia do Camacho, Maragogi/AL", pq: "Premium, com meia pensão. Diária de R$ 2.319 no guia Dicas de Viagem (dez./2026); outra fonte cita R$ 2.750 — divergência registrada. Contato direto ainda não coletado." },
    { nome: "Praiagogi Boutique Pousada", tipo: "Pousada boutique · Praia do Camacho, Maragogi", diaria: 1154, nota: 9.4, aval: 309, fonteNota: "Booking (guia Dicas de Viagem, dez./2026)", endereco: "Praia do Camacho, Maragogi/AL", pq: "Premium. Diária de R$ 1.154 no guia Dicas de Viagem (dez./2026). Contato direto ainda não coletado." },
    { nome: "Pousada Vila Sagui", tipo: "Pousada · Praia do Camacho, Maragogi", diaria: 930, nota: 9.5, aval: 175, fonteNota: "Booking (guia Dicas de Viagem, dez./2026)", endereco: "Praia do Camacho, Maragogi/AL", pq: "Premium. Diária de R$ 930 no guia Dicas de Viagem (dez./2026). Contato direto ainda não coletado." },
  ],
  jap: [
    { nome: "Japaratinga Lounge Resort", tipo: "Resort all inclusive · Japaratinga", diaria: 1500, nota: 9.6, aval: 228, fonteNota: "Booking (guia Dica de Hotel, out./2026)", site: "https://japaratingaresort.com.br", tel: "(82) 3142-0702", endereco: "Rod. AL-101 Norte, km 120,300, Praia de Japaratinga, Japaratinga/AL", lat: -9.069369, lon: -35.241996, pq: "Premium. Diária de R$ 1.500 no guia Dica de Hotel (out./2026). O endereço diverge entre fontes (km 120,300 × km 128, nº 33C) — confirmar. O telefone é a central de reservas da rede Amarante; portais de agência (Resorts Online) NÃO são o site oficial." },
    { nome: "Bitingui Praia Hotel", tipo: "Hotel · Japaratinga", diaria: 268, nota: 9.4, aval: 1015, fonteNota: "Booking (guia Dica de Hotel, out./2026)", pq: "Diária de R$ 268 no guia Dica de Hotel (out./2026). Endereço e contato direto ainda não coletados." },
    { nome: "Pousada Badejo", tipo: "Pousada · Japaratinga", diaria: 320, nota: 8.7, aval: 1346, fonteNota: "Booking (guia Dica de Hotel, out./2026)", pq: "Diária de R$ 320 no guia Dica de Hotel (out./2026); outra fonte cita R$ 200 — divergência registrada. Endereço e contato direto ainda não coletados." },
    { nome: "Albacora Praia Hotel", tipo: "Hotel · Japaratinga", diaria: 310, nota: 8.8, aval: null, fonteNota: "Booking (guia Dica de Hotel, out./2026)", pq: "Diária de R$ 310 no guia Dica de Hotel (out./2026). Endereço e contato direto ainda não coletados." },
    { nome: "Vila de Taipa Exclusive Hotel", tipo: "Hotel boutique · Japaratinga", diaria: 594, nota: 9.1, aval: 728, fonteNota: "Booking (guia Dica de Hotel, out./2026)", pq: "Diária de R$ 594 no guia Dica de Hotel (out./2026); os guias divergem na nota (9,1 × 8,8). Endereço e contato direto ainda não coletados." },
    { nome: "Pousada Porto Manguaba", tipo: "Pousada · Japaratinga", diaria: 420, nota: 9.8, aval: 390, fonteNota: "Booking (guia Dica de Hotel, out./2026)", pq: "Diária de R$ 420 no guia Dica de Hotel (out./2026); outra fonte cita R$ 650 — a divergência muda a faixa da casa. Endereço e contato direto ainda não coletados." },
    { nome: "Pousada San Giovanni", tipo: "Pousada · Japaratinga", diaria: 420, nota: 9.3, aval: 310, fonteNota: "Booking (guia Dica de Hotel, out./2026)", pq: "Diária de R$ 420 no guia Dica de Hotel (out./2026); outra fonte cita R$ 720 — a divergência muda a faixa da casa. Endereço e contato direto ainda não coletados." },
    { nome: "Pousada Vila Cobé", tipo: "Pousada boutique · Japaratinga", diaria: 810, nota: 9.5, aval: 130, fonteNota: "Booking (guia Dica de Hotel, out./2026)", pq: "Premium. Diária de R$ 810 no guia Dica de Hotel (out./2026); outra fonte cita R$ 1.200 — divergência registrada. Endereço e contato direto ainda não coletados." },
    { nome: "Igarakuê Hotel Pousada", tipo: "Hotel pousada · Japaratinga", diaria: 460, nota: 8.9, aval: 360, fonteNota: "Booking (guia Dica de Hotel, out./2026)", pq: "Diária de R$ 460 no guia Dica de Hotel (out./2026). Um guia situa a casa a 9 km do centro — localização a confirmar. Contato direto ainda não coletado." },
    { nome: "Pousada Mama Pereira", tipo: "Pousada · Japaratinga", diaria: 180, nota: 9.2, aval: 250, fonteNota: "Booking (guia Dica de Hotel, out./2026)", pq: "Econômica. Diária de R$ 180 no guia Dica de Hotel (out./2026). Endereço e contato direto ainda não coletados." },
    { nome: "Pousada Humaitá", tipo: "Pousada · Japaratinga", diaria: 395, nota: 9.0, aval: 830, fonteNota: "Booking (guia Dica de Hotel, out./2026)", pq: "Diária de R$ 395 no guia Dica de Hotel (out./2026). Endereço e contato direto ainda não coletados." },
    { nome: "Pousada Venezia Tropicale", tipo: "Pousada · Japaratinga", diaria: 248, nota: 8.5, aval: 240, fonteNota: "Booking (guia Dica de Hotel, out./2026)", pq: "Econômica. Diária de R$ 248 no guia Dica de Hotel (out./2026). Endereço e contato direto ainda não coletados." },
  ],
};
export const AL_HOTELS_2: Record<string, SeedHotel[]> = {
  mil: [
    { nome: "Pousada do Toque", tipo: "Pousada boutique · Praia do Toque, São Miguel dos Milagres", diaria: 1587, nota: 9.3, aval: null, fonteNota: "Booking (guia Viaje na Viagem, ago./2026)", site: "https://pousadadotoque.com.br", tel: "(82) 99928-2058", endereco: "Povoado do Toque – R. Felisberto de Ataíde, s/n, São Miguel dos Milagres/AL", lat: -9.251941, lon: -35.36139, pq: "Premium. Diária de R$ 1.587 no guia Viaje na Viagem (ago./2026, a partir de dados Booking). A ficha do Google registra nota 4,8 (base distinta)." },
    { nome: "Casa Acayu", tipo: "Pousada boutique · Praia do Toque, São Miguel dos Milagres", diaria: 1248, nota: 9.5, aval: null, fonteNota: "Booking (guia Viaje na Viagem, ago./2026)", site: "https://casaacayu.com.br", tel: "(82) 3295-1103", endereco: "Sítio Praia, 245, Povoado do Toque, São Miguel dos Milagres/AL", lat: -9.245831, lon: -35.356945, pq: "Premium. Diária de R$ 1.248 no guia Viaje na Viagem (ago./2026). O número do endereço diverge entre fontes (245 × 254)." },
    { nome: "Pousada da Amendoeira", tipo: "Pousada boutique · Praia do Toque, São Miguel dos Milagres", diaria: null, nota: 9.8, aval: null, fonteNota: "Booking (guia Viaje na Viagem, ago./2026)", site: "https://amendoeira.com.br", tel: "(82) 99902-8803", endereco: "Praia do Toque, 7, São Miguel dos Milagres/AL", lat: -9.250941, lon: -35.359741, pq: "Premium. Diária em R$ não publicada nas fontes consultadas em 12/12/2026 (o Google Hotels exibia preço só em dólar) — a confirmar com a casa, que vende pelo motor HBook no site oficial." },
    { nome: "Pousada Marceneiro", tipo: "Pousada boutique · Praia do Marceneiro, Passo de Camaragibe", diaria: 1286, nota: 8.9, aval: null, fonteNota: "Booking (guia Viaje na Viagem, ago./2026)", tel: "(82) 99621-6161", endereco: "Praia do Marceneiro, Passo de Camaragibe/AL", pq: "Premium. Diária de R$ 1.286 no guia Viaje na Viagem (ago./2026); a Hoteis.com mostrou R$ 1.905 — divergência registrada, consulta em 12/12/2026." },
    { nome: "Villas Taturé", tipo: "Villas · São Miguel dos Milagres", diaria: 12381, nota: 9.4, aval: null, fonteNota: "Hoteis.com", tel: "(82) 98751-9849", endereco: "Sítio Taturé, s/n, São Miguel dos Milagres/AL", pq: "Premium. O valor de R$ 12.381 é total de data específica de alta temporada na Expedia (com impostos, consulta em 12/12/2026) — reconfirmar antes de qualquer comparação. A casa fica junto à Praia do Toque, não em Tatuamunha." },
    { nome: "Pousada Samba Pa Ti", tipo: "Pousada boutique · Praia do Patacho, Porto de Pedras", diaria: 1066, nota: 9.6, aval: 149, fonteNota: "Hoteis.com/Expedia", tel: "(82) 2126-7490", endereco: "Praia do Patacho, s/n, Porto de Pedras/AL", pq: "Premium. Diária de R$ 1.066 no guia Viaje na Viagem (ago./2026); a Hoteis.com mostrou R$ 2.006 — divergência registrada, consulta em 12/12/2026." },
    { nome: "Aldeia Beijupirá Pousada", tipo: "Pousada boutique · Lages, Porto de Pedras", diaria: 2030, nota: 9.5, aval: null, fonteNota: "Booking (guia Viaje na Viagem, ago./2026)", site: "https://aldeiabeijupira.com.br", tel: "(82) 98235-4147", endereco: "Rua Nove de Junho, s/n, Povoado de Lages, Porto de Pedras/AL", lat: -9.183059, lon: -35.329166, pq: "Premium. Diária de R$ 2.030 no guia Viaje na Viagem (ago./2026). Os telefones divergem entre fontes (o motor Omnibees indica (82) 99901-7363)." },
    { nome: "Côté Sud Pousada de Charme", tipo: "Pousada de charme · São Miguel dos Milagres", diaria: 1238, nota: 9.6, aval: null, fonteNota: "Booking (guia Viaje na Viagem, ago./2026)", site: "https://pousadacotesud.com.br", endereco: "R. Pedro Calu, s/n, São Miguel dos Milagres/AL", pq: "Premium. Diária de R$ 1.238 no guia Viaje na Viagem (ago./2026). Telefone atual não coletado com segurança (número antigo não foi reutilizado) — pendência da equipe." },
    { nome: "Pousada Patacho", tipo: "Pousada boutique · Praia do Patacho, Porto de Pedras", diaria: 2663, nota: 9.5, aval: null, fonteNota: "Booking (guia Viaje na Viagem, ago./2026)", site: "https://pousadapatacho.com.br", tel: "(82) 99991-2626", endereco: "Rota Ecológica, s/n, Praia do Patacho, Porto de Pedras/AL", lat: -9.230277, lon: -35.296112, pq: "Premium. Diária de R$ 2.663 no guia Viaje na Viagem (ago./2026)." },
    { nome: "Pousada Tatuá", tipo: "Pousada · Tatuamunha, Porto de Pedras", diaria: 1047, nota: 9.1, aval: null, fonteNota: "Booking (guia Viaje na Viagem, ago./2026)", endereco: "Loteamento Praia dos Coqueiros, Tatuamunha, Porto de Pedras/AL", pq: "Premium. Diária de R$ 1.047 no guia Viaje na Viagem (ago./2026). Contato direto ainda não coletado." },
    { nome: "Sítio Peixe do Mato", tipo: "Sítio/pousada · Praia do Toque, São Miguel dos Milagres", diaria: null, nota: 10, aval: 3, fonteNota: "Places 5,0/5", site: "https://peixedomato.com.br", tel: "(82) 99603-3330", endereco: "Sítio Peixe do Mato, s/n, Praia do Toque, São Miguel dos Milagres/AL", lat: -9.254169, lon: -35.356945, pq: "Premium. Nota máxima (5,0/5 no Places) com apenas 3 avaliações — cautela. Diária atual não publicada: o preço antigo de blog não foi usado; a confirmar com a casa (consulta em 12/12/2026)." },
    { nome: "Pousada Origami", tipo: "Pousada · Praia do Toque, São Miguel dos Milagres", diaria: 900, nota: 9.8, aval: 175, fonteNota: "SETUR-AL 4,9/5", site: "https://pousadaorigami.com.br", tel: "(82) 99963-2223", endereco: "Praia do Toque, São Miguel dos Milagres/AL", lat: -9.252778, lon: -35.362221, pq: "Premium. Diária de R$ 900 citada em guia secundário (Quero Viajar Mais, 2026) — confirmar com a casa. Nota 4,9/5 (175 avaliações) na ficha da SETUR-AL, convertida para a escala 0–10." },
    { nome: "Pousada Haya", tipo: "Pousada · Riacho de Antônio Dias, São Miguel dos Milagres", diaria: 2078, nota: 8.8, aval: null, fonteNota: "Booking (guia Viaje na Viagem, ago./2026)", tel: "(82) 99679-3636", endereco: "Sítio Povoado de Riacho de Antônio Dias, s/n, São Miguel dos Milagres/AL", pq: "Premium. Diária de R$ 2.078 no guia Viaje na Viagem (ago./2026); a Decolar mostrou R$ 2.512 — divergência registrada, consulta em 12/12/2026." },
    { nome: "Pousada Estalagem Caiuia", tipo: "Pousada · Rota Ecológica (Porto de Pedras)", diaria: null, nota: 9.8, aval: 21, fonteNota: "Places 4,9/5", site: "https://estalagemcaiuia.com.br", tel: "(82) 99659-1313", endereco: "Estrada de Japaratinga, Km 2, Porto de Pedras/AL", lat: -9.106419, lon: -35.263131, pq: "Premium. Diária atual não publicada nas fontes consultadas — a confirmar com a casa. O município diverge entre fontes (Porto de Pedras × Japaratinga/Bitingui) — a equipe valida; a casa entra na Rota Ecológica. Nota 4,9/5 no Places, convertida para a escala 0–10 (consulta em 12/12/2026)." },
  ],
  bsm: [
    { nome: "Kenoa Exclusive Beach Spa & Resort", tipo: "Resort de luxo · Barra Mar, Barra de São Miguel", diaria: 3270, nota: 9.8, aval: 150, fonteNota: "Expedia/Hoteis.com", site: "https://kenoaresort.com", tel: "(82) 3272-1285", whats: "558232721285", endereco: "Rua Escritor Jorge de Lima, 58, Barra Mar, Barra de São Miguel/AL", lat: -9.819722, lon: -35.902779, pq: "Premium. Diária a partir de R$ 3.270 no tarifário oficial 2026 da casa; o KAYAK mostrou R$ 2.995 — divergência registrada. O tarifário oficial chama este número de WhatsApp; uma revista indica outro ((82) 98812-1000) — divergência registrada (consulta em 12/12/2026)." },
    { nome: "Iloa Resort", tipo: "Resort · Barra de São Miguel", diaria: 526, nota: 8.2, aval: null, fonteNota: "Hoteis.com", tel: "(82) 3272-1115", endereco: "Rodovia AL-101 Sul, s/n, Km 25, Barra de São Miguel/AL", pq: "DIVERGÊNCIA DE OPERAÇÃO: um portal local afirma que as atividades hoteleiras estão suspensas (restando flats de temporada), enquanto KAYAK e Hoteis.com mantêm preço e avaliações ativos (dez./2026). Diária de R$ 526 (KAYAK) — confirmar direto com a casa antes de reservar." },
    { nome: "Village Barra Hotel", tipo: "Hotel · Praia do Niquim, Barra de São Miguel", diaria: 457, nota: 8.7, aval: 1031, fonteNota: "Booking", site: "https://villagebarrahotel.com.br", tel: "(82) 3272-1000", whats: "5582988028741", endereco: "Rua Senador Arnon de Mello, 65, Praia do Niquim, Barra de São Miguel/AL", lat: -9.837778, lon: -35.889168, pq: "Diária de R$ 457 (Booking, consulta em 12/12/2026). Número chamado de WhatsApp no material da casa." },
    { nome: "Pousada Barra Bonita", tipo: "Pousada · Barra Mar, Barra de São Miguel", diaria: 275, nota: 8.2, aval: 977, fonteNota: "KAYAK", site: "https://pousadabarrabonita.com.br", tel: "(82) 3272-1385", endereco: "Rua Monsenhor Hidelbrando Guimarães, 39, Barra Mar, Barra de São Miguel/AL", lat: -9.833889, lon: -35.897499, pq: "Diária de R$ 275 (KAYAK, consulta em 12/12/2026). Os telefones divergem entre fontes (o Places indica (82) 99905-8604)." },
    { nome: "Vivá Barra Hotel Pousada", tipo: "Hotel pousada · Barra Mar, Barra de São Miguel", diaria: 373, nota: 9.1, aval: 866, fonteNota: "KAYAK", site: "https://vivabarrahotelpousada.com.br", tel: "(82) 3272-2047", endereco: "Rua Francisco Damaso Sampaio, 71, Barra Mar, Barra de São Miguel/AL", lat: -9.838056, lon: -35.894722, pq: "Diária de R$ 373 (KAYAK, consulta em 12/12/2026)." },
    { nome: "Hotel Ponta Verde Praia do Francês", tipo: "Hotel 4★ · Praia do Francês, Marechal Deodoro", diaria: 688.26, nota: 9.4, aval: 717, fonteNota: "Hoteis.com", site: "https://hotelpontaverde.com.br", tel: "(82) 3263-6100", endereco: "Rua das Algas, 300, Praia do Francês, Marechal Deodoro/AL", lat: -9.768333, lon: -35.840553, pq: "Premium. Fica na Praia do Francês, em Marechal Deodoro (não há unidade Ponta Verde na Barra de São Miguel) — entra neste destino porque a Praia do Francês faz parte do roteiro da Barra. Diária de R$ 688,26 no motor oficial de reservas (Omnibees), consulta em 12/12/2026." },
    { nome: "Pousada Capitães de Areia", tipo: "Pousada · Praia do Francês, Marechal Deodoro", diaria: 423, nota: 9.0, aval: 205, fonteNota: "Decolar", site: "https://capitaesdeareia.com.br", tel: "(82) 3260-1477", endereco: "Rua Vermelha, 13, Praia do Francês, Marechal Deodoro/AL", lat: -9.766111, lon: -35.837502, pq: "Diária de R$ 423 (Decolar, consulta em 12/12/2026). Fica na Praia do Francês, em Marechal Deodoro." },
    { nome: "La Dolce Vita Flat & Pousada", tipo: "Flat/pousada · Praia do Francês, Marechal Deodoro", diaria: 478, nota: 9.4, aval: 1128, fonteNota: "KAYAK", tel: "(82) 3260-1547", endereco: "Rua Mexilhão, 33, Praia do Francês, Marechal Deodoro/AL", lat: -9.768889, lon: -35.84111, pq: "Diária de R$ 478 (KAYAK, consulta em 12/12/2026). O telefone diverge em uma ficha do Google ((82) 99969-3729). Fica na Praia do Francês, em Marechal Deodoro." },
    { nome: "Pousada Praia do Francês", tipo: "Pousada · Praia do Francês, Marechal Deodoro", diaria: 151, nota: 8.6, aval: 471, fonteNota: "KAYAK", tel: "(82) 99381-9942", endereco: "Rua São Pedro, 13, Praia do Francês, Marechal Deodoro/AL", lat: -9.767778, lon: -35.839447, pq: "Econômica. Diária de R$ 151 (KAYAK, consulta em 12/12/2026). O endereço diverge em outra ficha (Av. dos Arrecifes, 13). Fica na Praia do Francês, em Marechal Deodoro." },
    { nome: "Pousada Paradiso Tropical", tipo: "Pousada · Bica da Pedra, Marechal Deodoro", diaria: 318, nota: 8.2, aval: 182, fonteNota: "TripAdvisor 4,1/5", tel: "(82) 98888-0640", whats: "5582988880640", endereco: "Bica da Pedra, Marechal Deodoro/AL", pq: "À beira da Lagoa Manguaba, a ~7 km da Praia do Francês — não é pé na areia. Diária de R$ 318 (consulta em 12/12/2026); nota 4,1/5 no TripAdvisor (182 avaliações), convertida para a escala 0–10. O WhatsApp vem de material da pousada de 2020 — confirmar o número." },
  ],
  pir: [
    { nome: "Pedra do Sino Hotel", tipo: "Hotel · Centro Histórico, Piranhas", diaria: 535, nota: 9.5, aval: 1457, fonteNota: "Booking (guia Dicas de Viagem, 12/12/2026)", site: "https://pedradosinohotel.com.br", tel: "(82) 98807-3918", whats: "5582988073918", endereco: "Rua Alto do Mirante, 1600, Centro Histórico, Piranhas/AL", lat: -9.625299, lon: -37.758301, pq: "A referência de qualidade da cidade. Diária de R$ 535 no guia Dicas de Viagem (12/12/2026, a partir de dados Booking). Número chamado de WhatsApp no material da casa." },
    { nome: "Pousada Porto de Piranhas", tipo: "Pousada · Centro, Piranhas", diaria: 455, nota: 9.1, aval: 979, fonteNota: "Booking (guia Dicas de Viagem, 12/12/2026)", site: "https://pousadaportodepiranhas.com.br", tel: "(82) 98884-1600", endereco: "Rua José Martiniano Vasco, 70, Centro, Piranhas/AL", lat: -9.625, lon: -37.757221, pq: "Diária de R$ 455 no guia Dicas de Viagem (12/12/2026); o KAYAK mostra a partir de R$ 370 — divergência registrada. O número de avaliações diverge entre fontes." },
    { nome: "Dunen Hotel", tipo: "Hotel · Xingó (parte nova), Piranhas", diaria: 260, nota: 9.0, aval: 756, fonteNota: "Booking (guia Dicas de Viagem, 12/12/2026)", tel: "(82) 98808-2356", endereco: "Centro Comercial Grinauria Miranda, 23, Xingó, Piranhas/AL", pq: "Diária de R$ 260 no guia Dicas de Viagem (12/12/2026). Fica na parte nova da cidade (bairro Xingó), não no Centro Histórico. Segundo telefone nas fontes: (82) 3686-1308." },
    { nome: "Pousada Trilha do Velho Chico", tipo: "Pousada · Centro Histórico, Piranhas", diaria: 220, nota: 8.9, aval: 385, fonteNota: "Booking (guia Dicas de Viagem, 12/12/2026)", tel: "(82) 98892-5892", endereco: "Rua do Recinto, 16, Centro Histórico, Piranhas/AL", lat: -9.62472, lon: -37.756111, pq: "Econômica. Diária de R$ 220 no guia Dicas de Viagem (12/12/2026); o KAYAK mostra a partir de R$ 255. Três telefones divergem entre as fontes — confirmar ao reservar." },
    { nome: "Pousada Lampião Rio", tipo: "Pousada · Beira-rio, Piranhas", diaria: 250, nota: 9.4, aval: 909, fonteNota: "Google 4,7/5", site: "https://pousadalampiaorio.com.br", tel: "(82) 99611-7728", endereco: "Av. Beira-rio, s/n, Piranhas/AL", pq: "Diária do site oficial da casa (página antiga — confirmar): R$ 250 na baixa e R$ 300 na alta temporada. Nota 4,7/5 no Google (909 avaliações), convertida para a escala 0–10 (consulta em 12/12/2026)." },
    { nome: "Hotel Aconchego do Velho Chico", tipo: "Hotel · Piranhas", diaria: 686, nota: 9.4, aval: 567, fonteNota: "Google 4,7/5 (SETUR-AL)", site: "https://hotelaconchegodovelhochico.com.br", tel: "(82) 98862-3435", endereco: "Rodovia Altemar Dutra, s/n, Piranhas/AL", lat: -9.618611, lon: -37.763611, pq: "A diária de R$ 686 é preço de agregador (KAYAK) — a confirmar com a casa. Nota 4,7/5 (567 avaliações) na ficha da SETUR-AL, convertida para a escala 0–10 (consulta em 12/12/2026)." },
    { nome: "O Canto Pousada", tipo: "Pousada · Centro Histórico, Piranhas", diaria: 285, nota: 8.4, aval: 268, fonteNota: "Booking (guia Dicas de Viagem, 12/12/2026)", site: "https://pousada-canto.nhotel.online", tel: "(82) 3686-3459", endereco: "Rua do Canto, 15, Centro Histórico, Piranhas/AL", lat: -9.623611, lon: -37.757779, pq: "Diária de R$ 285 no guia Dicas de Viagem (12/12/2026); o KAYAK mostrou R$ 418 — divergência registrada." },
    { nome: "Pousada Cangaço – Piranhas", tipo: "Pousada · Rod. Altemar Dutra, Piranhas", diaria: 211, nota: 8.4, aval: 474, fonteNota: "Google 4,2/5 (SETUR-AL)", tel: "(82) 99973-2270", endereco: "Rod. Altemar Dutra, Piranhas/AL", lat: -9.656343, lon: -37.665995, pq: "Econômica. Diária de R$ 211 no guia Dicas de Viagem (12/12/2026). Nota 4,2/5 (474 avaliações) na ficha da SETUR-AL, convertida para a escala 0–10. Atenção: a coordenada da ficha fica distante do Centro Histórico e o endereço está incompleto nas fontes — tratar a localização com cautela." },
  ],
};

// ---------------------------------------------------------------------------
// Restaurants and houses. rExt stays on the 0-5 scale of its own source
// (fonteNota names it). ticket stays null: the Alagoas bases bring no
// house-published priced menu — guide estimates are never shown as prices.
const CARDAPIO_AL = "Cardápio com preços a confirmar com a casa (a coleta de 12/12/2026 não encontrou cardápio publicado pela casa).";
export const AL_ESTABLISHMENTS: Record<string, SeedEstab[]> = {
  mco: [
    { nome: "Imperador dos Camarões", tipo: "Restaurante · frutos do mar (Pajuçara)", rExt: 4.8, nAval: 3509, fonteNota: "TripAdvisor, 12/12/2026", tel: "(82) 99142-5916", endereco: "Av. Dr. Antônio Gouveia, 21, Pajuçara, Maceió/AL", fluxo: 9, cardapioFonte: CARDAPIO_AL, pq: "Casa de frutos do mar mais bem avaliada da orla na coleta; o chiclete de camarão é o prato-assinatura. O número é o contato publicado da casa (a fonte não o chama de WhatsApp)." },
    { nome: "Bodega do Sertão", tipo: "Restaurante · regional/self-service (Pajuçara)", rExt: 4.7, nAval: 14612, fonteNota: "TripAdvisor, 12/12/2026", tel: "(82) 3327-4446", endereco: "Rua Jangadeiros Alagoanos, 1185, Pajuçara, Maceió/AL", fluxo: 9.5, cardapioFonte: CARDAPIO_AL, pq: "A casa MUDOU de endereço em dez./2025 (era na Jatiúca) — o endereço acima é o novo, na Pajuçara. A SETUR-AL ainda lista o telefone antigo ((82) 99831-0088) — divergência registrada." },
    { nome: "Wanchako", tipo: "Restaurante · peruano (Ponta Verde)", rExt: 4.3, nAval: 2331, fonteNota: "TripAdvisor, 12/12/2026", tel: "(82) 98889-9634", whats: "5582988899634", endereco: "R. Prefeito Abdon Arroxelas, 147, Ponta Verde, Maceió/AL", fluxo: 8.5, cardapioFonte: CARDAPIO_AL, pq: "Peruano pioneiro da cidade, de ceviche. A casa MUDOU para a Ponta Verde (o endereço antigo, na Jatiúca, ainda aparece em listagens). Número chamado de WhatsApp pela casa." },
    { nome: "Restaurante Janga Praia", tipo: "Restaurante · frutos do mar (Ponta Verde)", rExt: 4.9, nAval: 10524, fonteNota: "TripAdvisor, 12/12/2026", tel: "(82) 98233-1030", endereco: "Av. Silvio Carlos Viana, 1731, Ponta Verde, Maceió/AL", fluxo: 9, cardapioFonte: CARDAPIO_AL, pq: "A maior nota da orla na coleta, com volume alto de avaliações. O número é o contato publicado da casa (a fonte não o chama de WhatsApp)." },
    { nome: "Divina Gula", tipo: "Restaurante · contemporâneo (Jatiúca)", rExt: 4.6, nAval: 3256, fonteNota: "TripAdvisor, 12/12/2026", site: "https://divinagula.com.br", tel: "(82) 3235-1016", endereco: "Av. Eng. Paulo Brandão Nogueira, 85, Jatiúca, Maceió/AL", lat: -9.646337, lon: -35.704884, fluxo: 8.5, cardapioFonte: CARDAPIO_AL, pq: "Casa tradicional da Jatiúca, de cozinha contemporânea e regional." },
    { nome: "Maria Antonieta", tipo: "Restaurante · italiano (Jatiúca)", rExt: 4.6, nAval: 2524, fonteNota: "TripAdvisor, 12/12/2026", site: "https://mariaantonieta-al.com.br", tel: "(82) 3202-8828", endereco: "Av. Dr. Antônio Gomes de Barros, 150, Jatiúca, Maceió/AL", lat: -9.651027, lon: -35.700999, fluxo: 8, cardapioFonte: CARDAPIO_AL, pq: "Italiano clássico da Jatiúca, de massas artesanais." },
    { nome: "Lopana", tipo: "Barraca de praia/restaurante (Ponta Verde)", rExt: 4.4, nAval: 5855, fonteNota: "TripAdvisor, 12/12/2026", tel: "(82) 3231-7484", endereco: "Av. Silvio Carlos Viana, 27, Ponta Verde, Maceió/AL", fluxo: 9, cardapioFonte: CARDAPIO_AL, pq: "Barraca de praia estruturada na Ponta Verde; há relatos de cobrança de couvert — confirmar na casa." },
    { nome: "Akuaba", tipo: "Restaurante · baiano (Jatiúca)", rExt: 4.4, nAval: 1201, fonteNota: "TripAdvisor, 12/12/2026", tel: "(82) 3325-6199", endereco: "Rua Ferroviário Manoel Gonçalves Filho, 06, Jatiúca, Maceió/AL", fluxo: 7.5, cardapioFonte: CARDAPIO_AL, pq: "Cozinha baiana (acarajé, moquecas) na Jatiúca." },
    { nome: "Armazém Guimarães", tipo: "Restaurante · italiano (Jatiúca)", rExt: 4.3, nAval: 1619, fonteNota: "TripAdvisor, 12/12/2026", site: "https://armazemguimaraes.com.br", tel: "(82) 3325-4545", endereco: "Av. Dr. Antônio Gomes de Barros, 188, Jatiúca, Maceió/AL", lat: -9.65105, lon: -35.70125, fluxo: 7.5, cardapioFonte: CARDAPIO_AL, pq: "Italiano tradicional da Jatiúca." },
    { nome: "759 Parrilla", tipo: "Restaurante · parrilla/carnes (Pajuçara)", rExt: 4.8, nAval: 2743, fonteNota: "TripAdvisor, 12/12/2026", tel: "(82) 98189-4194", endereco: "Av. Dr. Antônio Gouveia, 759, Pajuçara, Maceió/AL", fluxo: 8, cardapioFonte: CARDAPIO_AL, pq: "Parrilla de carnes nobres na orla da Pajuçara." },
    { nome: "Picuí", tipo: "Restaurante · regional (Jaraguá)", rExt: 4.3, nAval: 1146, fonteNota: "TripAdvisor, 12/12/2026", tel: "(82) 3223-8080", endereco: "Av. da Paz, 1140, Jaraguá, Maceió/AL", lat: -9.669837, lon: -35.729381, fluxo: 7, cardapioFonte: CARDAPIO_AL, pq: "Regional clássico do Jaraguá, famoso pela carne de sol." },
    { nome: "Anamá", tipo: "Restaurante · regional contemporâneo (Pajuçara)", rExt: 4.2, nAval: 886, fonteNota: "TripAdvisor, 12/12/2026", site: "https://anamarestaurante.com.br", tel: "(82) 99926-9776", endereco: "Ed. New Time, Av. Dr. Antônio Gouveia, 23, Loja 01, Pajuçara, Maceió/AL", lat: -9.673394, lon: -35.717358, fluxo: 7, cardapioFonte: CARDAPIO_AL, pq: "Unidade NOVA (2026), na Pajuçara — a unidade antiga, na Ponta Verde, FECHOU e não entra no app. As avaliações exibidas são majoritariamente da unidade antiga; a nota da unidade nova ainda não está separada nas fontes." },
    { nome: "Casa de Mainha", tipo: "Restaurante · regional/self-service (Pajuçara)", rExt: 4.4, nAval: 1985, fonteNota: "TripAdvisor, 12/12/2026", tel: "(82) 3317-2897", endereco: "R. Eng. Demócrito Sarmento Barroca, 80, Pajuçara, Maceió/AL", fluxo: 8, cardapioFonte: CARDAPIO_AL, pq: "Regional em buffet, queridinha de locais e turistas. Há uma segunda unidade no Jaraguá (4,8/5, 947 avaliações no TripAdvisor) — aqui entra a unidade da Pajuçara." },
    { nome: "Cheiro da Terra", tipo: "Restaurante · regional (Pajuçara)", rExt: 4.6, nAval: 5508, fonteNota: "SETUR-AL (Google), 12/12/2026", site: "https://cheirodaterramaceio.com.br", tel: "(82) 3313-4011", endereco: "Av. Dr. Antônio Gouveia, 33, Pajuçara, Maceió/AL", fluxo: 8.5, cardapioFonte: CARDAPIO_AL, pq: "Regional na orla da Pajuçara. O número do endereço diverge numa listagem antiga (nº 487) — prevalece o do site oficial." },
  ],
  mrg: [
    { nome: "Restaurante Tuyn", tipo: "Restaurante · autoral (Praia do Camacho)", rExt: null, nAval: null, fonteNota: null, endereco: "Rod. AL-101 Norte, km 124, Praia do Camacho, Maragogi/AL", cardapioFonte: CARDAPIO_AL, pq: "Restaurante autoral dentro da Praiagogi Boutique Pousada; reserva recomendada. Nota própria não capturada com segurança na coleta (os guias citam a casa sem nota separada) e o valor de prato (~R$ 70) é estimativa de guia, não cardápio da casa." },
    { nome: "Russo Gastrobar", tipo: "Gastrobar · orla de Maragogi", rExt: null, nAval: null, fonteNota: null, endereco: "Av. Sen. Rui Palmeira, 467, Orla, Maragogi/AL", cardapioFonte: CARDAPIO_AL, pq: "Gastrobar de frutos do mar na orla. Nota própria e contato não capturados com segurança na coleta de 12/12/2026." },
    { nome: "Odoiá Maragogi (restaurante)", tipo: "Restaurante · orla de Maragogi", rExt: null, nAval: null, fonteNota: null, tel: "(82) 3296-2214", endereco: "Av. Sen. Rui Palmeira, 956, Praia de Maragogi, Maragogi/AL", cardapioFonte: CARDAPIO_AL, pq: "Restaurante da estalagem Odoiá, aberto ao público na orla. A nota 9,5 exibida nos guias é da hospedagem, não do restaurante — por isso o restaurante entra sem nota própria." },
    { nome: "Restaurante Camurim Grande", tipo: "Restaurante · Praia do Camacho", rExt: null, nAval: null, fonteNota: null, endereco: "Rod. AL-101 Norte, km 124, Sítio Camurim Grande, Praia do Camacho, Maragogi/AL", cardapioFonte: CARDAPIO_AL, pq: "Restaurante da pousada de mesmo nome. A nota 9,6 dos guias é da hospedagem — o restaurante entra sem nota própria até a coleta separar as fichas." },
    { nome: "Restaurante Sabor de Maragogi", tipo: "Restaurante · Praia de Peroba", rExt: null, nAval: null, fonteNota: null, endereco: "Rod. AL-101 Norte, Praia de Peroba, Maragogi/AL", cardapioFonte: CARDAPIO_AL, pq: "Casa de praia em Peroba; a peixada (~R$ 147) é referência de guia, não cardápio publicado. Nota e contato não capturados com segurança na coleta." },
    { nome: "Dona Maragô Bistrô", tipo: "Bistrô/pizzaria · Maragogi", rExt: null, nAval: null, fonteNota: null, cardapioFonte: CARDAPIO_AL, pq: "Bistrô e pizzaria citado nos guias (pizzas a partir de R$ 39, referência de guia). Endereço, nota e contato não confirmados na coleta de 12/12/2026." },
  ],
  jap: [
    { nome: "Companhia da Lagosta", tipo: "Restaurante · Barreiras do Boqueirão", rExt: null, nAval: null, fonteNota: null, endereco: "Praia de Barreiras do Boqueirão, Japaratinga/AL", cardapioFonte: CARDAPIO_AL, pq: "Especializada em lagosta, à beira-mar no Boqueirão; um guia menciona cardápio online, mas os preços não foram capturados. Nota e contato não capturados com segurança na coleta de 12/12/2026." },
    { nome: "Restaurante Caiuia", tipo: "Restaurante · Japaratinga", rExt: null, nAval: null, fonteNota: null, cardapioFonte: CARDAPIO_AL, pq: "Restaurante da pousada de mesmo nome. A nota 9,4 dos guias é da hospedagem — o restaurante entra sem nota própria. Endereço e contato não capturados com segurança." },
    { nome: "Restaurante Mamma Pereira", tipo: "Restaurante · Japaratinga", rExt: null, nAval: null, fonteNota: null, cardapioFonte: CARDAPIO_AL, pq: "Restaurante da Pousada Mama Pereira. A grafia do nome (Mamma × Mama) está a confirmar; nota, endereço e contato não capturados com segurança na coleta." },
    { nome: "O Lagostão", tipo: "Restaurante · centro de Japaratinga", rExt: null, nAval: null, fonteNota: null, endereco: "Centro, Japaratinga/AL", cardapioFonte: CARDAPIO_AL, pq: "Casa de lagosta no centro. Nota, endereço completo e contato não capturados com segurança na coleta de 12/12/2026." },
  ],
  mil: [
    { nome: "No Quintal", tipo: "Restaurante · Praia do Toque", rExt: 4.7, nAval: 1494, fonteNota: "SETUR-AL/Destino Alagoas, 12/12/2026", tel: "(82) 99910-7078", endereco: "R. do Campo, s/n, Praia do Toque, São Miguel dos Milagres/AL", lat: -9.250238, lon: -35.35974, fluxo: 8, cardapioFonte: CARDAPIO_AL, pq: "A casa mais conhecida da Rota Ecológica, de cozinha regional autoral em quintal arborizado. O número é o telefone publicado (a fonte não o chama de WhatsApp)." },
    { nome: "Receptivo Milagres do Porto", tipo: "Beach club/receptivo · Porto da Rua", rExt: 3.2, nAval: 169, fonteNota: "TripAdvisor, 12/12/2026", tel: "(82) 99192-4846", whats: "5582991924846", endereco: "R. Ana Marinho Braga, s/n, Porto da Rua, São Miguel dos Milagres/AL", lat: -9.241945, lon: -35.346953, fluxo: 7.5, cardapioFonte: CARDAPIO_AL, pq: "Estrutura de praia e ponto de apoio dos passeios em Porto da Rua. As fontes divergem na nota: TripAdvisor 3,2/5 (169) × SETUR-AL 4,3 (5.491) — exibida a do TripAdvisor, sem misturar. O day-use de R$ 30 é de guia antigo — a confirmar. Número chamado de WhatsApp pela casa." },
    { nome: "Restaurante da Pousada da Amendoeira", tipo: "Restaurante de pousada · Praia do Toque", rExt: null, nAval: 265, fonteNota: "TripAdvisor (nº de avaliações; nota média não exibida na consulta), 12/12/2026", tel: "(82) 99902-8803", endereco: "Praia do Toque, 7, São Miguel dos Milagres/AL", lat: -9.250841, lon: -35.353386, fluxo: 6, cardapioFonte: CARDAPIO_AL, pq: "Restaurante da Pousada da Amendoeira; a abertura a não-hóspedes não foi confirmada nas fontes — confirmar com a casa. O TripAdvisor reúne 265 avaliações sem exibir a média na consulta; o telefone do restaurante diverge numa ficha ((82) 99986-0135)." },
  ],
  bsm: [
    { nome: "Praêro Beach Club", tipo: "Beach club · Barra de São Miguel", rExt: 4.1, nAval: 1447, fonteNota: "TripAdvisor, 12/12/2026", site: "https://praero.com.br", tel: "(82) 99802-1572", endereco: "Av. Leonita Cavalcante, s/n, Barra de São Miguel/AL", fluxo: 9, cardapioFonte: "Day-use não publicado no site oficial (12/12/2026): sob consulta — relatos de terceiros divergem (R$ 35 a R$ 100). Cardápio a confirmar com a casa.", pq: "O beach club mais conhecido da Barra, com piscina e saída do catamarã para os arrecifes." },
    { nome: "Restaurante Fateixa", tipo: "Restaurante · Praia do Francês (Hotel Ponta Verde)", rExt: 4.9, nAval: 94, fonteNota: "TripAdvisor, 12/12/2026", tel: "(82) 3263-6100", endereco: "Rua das Algas, 300, Praia do Francês, Marechal Deodoro/AL", fluxo: 7, cardapioFonte: CARDAPIO_AL, pq: "Restaurante do Hotel Ponta Verde Praia do Francês, aberto ao público. Fica em Marechal Deodoro." },
    { nome: "Restaurante Moai", tipo: "Restaurante · Praia do Francês", rExt: 4.8, nAval: 884, fonteNota: "TripAdvisor, 12/12/2026", endereco: "Rua Carapeba, s/n, Praia do Francês, Marechal Deodoro/AL", fluxo: 8, cardapioFonte: CARDAPIO_AL, pq: "Casa bem avaliada na Praia do Francês (Marechal Deodoro). Telefone não encontrado nas fontes consultadas." },
    { nome: "Kanoa Beach Club", tipo: "Beach club · Praia do Francês", rExt: null, nAval: 132, fonteNota: "TripAdvisor (nº de avaliações; nota não exibida na consulta), 12/12/2026", endereco: "Av. Caravelas, s/n, Lote 10, Praia do Francês, Marechal Deodoro/AL", fluxo: 7, cardapioFonte: CARDAPIO_AL, pq: "Beach club na Praia do Francês (Marechal Deodoro). A entrada revertida em consumação aparece em relatos de 2024 — valor antigo, a confirmar com a casa." },
  ],
  pir: [
    { nome: "Nalva Cozinha Autoral", tipo: "Restaurante · Centro Histórico, Piranhas", rExt: 4.9, nAval: 264, fonteNota: "TripAdvisor, 12/12/2026", tel: "(82) 98153-3801", endereco: "Rua José Martiniano Vasco, Centro Histórico, Piranhas/AL", fluxo: 9, cardapioFonte: CARDAPIO_AL, pq: "Cozinha autoral sertaneja no Centro Histórico; a casa celebra ter entrado na lista EXAME Casual 2026 dos 100 melhores restaurantes do Brasil. Reserva recomendada. O número é o telefone publicado (a fonte não o chama de WhatsApp)." },
    { nome: "Restaurante Flor de Cactus", tipo: "Restaurante · Mirante Secular, Piranhas", rExt: 4.4, nAval: 846, fonteNota: "Google (SETUR-AL), 12/12/2026", tel: "(82) 98898-5528", endereco: "Rua Alto do Mirante, 1600, Centro Histórico (Mirante Secular), Piranhas/AL", fluxo: 8, cardapioFonte: CARDAPIO_AL, pq: "No Mirante Secular, com vista para o rio e o Centro Histórico. O telefone diverge num agregador ((82) 98213-7822) — confirmar." },
    { nome: "Cachaçaria Altemar Dutra", tipo: "Cachaçaria/bar · Piranhas", rExt: 4.4, nAval: 3198, fonteNota: "Google (SETUR-AL), 12/12/2026", tel: "(79) 99869-6428", endereco: "R. Antônio Rodrigues, Piranhas/AL", fluxo: 8.5, cardapioFonte: CARDAPIO_AL, pq: "Ponto tradicional de cachaças e petiscos, muito avaliado. Atenção: o telefone de uma das fontes coincide com o atribuído ao Restaurante Karrancas (Canindé/SE) — verificar antes de usar; pode haver dois pontos da marca (cachaçaria e pizzaria)." },
  ],
};

// No house-published priced menus were collected for Alagoas — menu items
// stay empty on purpose (prices are never invented from guide estimates).
export const AL_MENUS: Record<string, { estabNome: string; items: SeedMenuItem[] }[]> = {};

// ---------------------------------------------------------------------------
// Tours. Price only where the operator (or an official channel) publishes
// it, with the source in "fonte"; divergences are written out, never
// averaged. preco null = "sob consulta".
export const AL_TOURS: Record<string, SeedTour[]> = {
  mco: [
    { nome: "Jangada às piscinas naturais da Pajuçara", tipo: "Barco", preco: 80, precoTipo: "pessoa", duracao: "1h30 a 2h", operadora: "GS Passeios", site: "https://gspasseiosmaceio.com.br", fonte: "GS Passeios (site da operadora, 12/12/2026): jangada R$ 80/pessoa; catamarã R$ 100 e lancha R$ 150 na mesma página. Guias citam R$ 50–80 negociados na areia.", pq: "O passeio-assinatura de Maceió: jangada motorizada até as piscinas naturais da Pajuçara na maré baixa." },
    { nome: "Bate-volta a Maragogi (Galés)", tipo: "Tour guiado", preco: 160, precoTipo: "pessoa", operadora: "Vem com Vitor Turismo", site: "https://vemcomvitorturismo.com.br", fonte: "Vem com Vitor Turismo (12/12/2026): R$ 160/adulto com o catamarã das Galés incluso. A Civitatis vende o transporte a partir de R$ 120, com o catamarã (R$ 140) pago à parte.", pq: "Dia inteiro em Maragogi saindo de Maceió, com as piscinas naturais das Galés." },
    { nome: "Bate-volta à Praia do Gunga", tipo: "Tour guiado", preco: 70, precoTipo: "pessoa", operadora: "Civitatis", site: "https://www.civitatis.com", fonte: "Civitatis (12/12/2026): excursão de ônibus a partir de R$ 70/pessoa; a travessia de barco (~R$ 55) e o buggy (~R$ 75) são pagos à parte, no local.", pq: "Transporte de ida e volta ao Gunga, no litoral sul; os passeios internos são opcionais." },
    { nome: "Praia do Francês + tour panorâmico por Maceió", tipo: "Tour guiado", preco: 67, precoTipo: "pessoa", operadora: "Civitatis", site: "https://www.civitatis.com", fonte: "Civitatis (12/12/2026): a partir de R$ 67/pessoa.", pq: "Combina o tour panorâmico pela cidade com tempo de praia no Francês (Marechal Deodoro)." },
    { nome: "Foz do Rio São Francisco (Piaçabuçu)", tipo: "Barco", preco: 180, precoTipo: "pessoa", operadora: "Oscar Indica", site: "https://oscarindica.com.br", fonte: "Oscar Indica (12/12/2026): R$ 180/adulto com transporte, barco, dunas e almoço.", pq: "Encontro do Velho Chico com o mar, com banho nas dunas de Piaçabuçu." },
    { nome: "Dunas de Marapé (Jequiá da Praia)", tipo: "Tour guiado", preco: 180, precoTipo: "pessoa", operadora: "Oscar Indica", site: "https://oscarindica.com.br", fonte: "Oscar Indica (12/12/2026): R$ 180 com travessia e almoço. A Civitatis vende versão a partir de R$ 80, sem as inclusões.", pq: "Complexo de dunas, rio e mar no litoral sul, com travessia de barco." },
    { nome: "Hibiscus Beach Club — day use (Ipioca)", tipo: "Beach club", preco: 100, precoTipo: "entrada", operadora: "Hibiscus Beach Club", site: "https://loja.hibiscusbeachclub.com.br", fonte: "Loja oficial do Hibiscus (12/12/2026): day use de dez./2026 a R$ 100/adulto (01–19/12). Transporte vendido à parte.", pq: "Day use no beach club mais conhecido do litoral norte, na Praia de Ipioca." },
    { nome: "Capitão Nikolas Beach Club — Carro Quebrado", tipo: "Beach club", preco: 65, precoTipo: "pessoa", operadora: "GS Passeios", site: "https://gspasseiosmaceio.com.br", fonte: "GS Passeios (12/12/2026): transporte R$ 65/pessoa + day use de R$ 70 pago no local (uma terceira fonte cita R$ 60 de day use — divergência registrada).", pq: "Transporte ao beach club da Praia de Carro Quebrado, na Barra de Santo Antônio; o day use é pago à parte, no local." },
    { nome: "City Tour Maceió", tipo: "City tour", preco: 150, precoTipo: "pessoa", operadora: "Oscar Indica", site: "https://oscarindica.com.br", fonte: "Oscar Indica (12/12/2026): compartilhado R$ 150/pessoa; privativo para até 4 pessoas, R$ 400.", pq: "Panorâmico pela orla, centro histórico, Pontal da Barra e mirantes." },
    { nome: "Barco pelas Nove Ilhas (Lagoa Mundaú)", tipo: "Barco", preco: 114, precoTipo: "pessoa", operadora: "Civitatis", site: "https://www.civitatis.com", rExt: 5.0, nAval: 3, fonteNota: "GetYourGuide, 12/12/2026", fonte: "Civitatis (12/12/2026): a partir de R$ 114/pessoa.", pq: "Navegação pelo arquipélago da Lagoa Mundaú, com paradas nas ilhas. A nota exibida (5,0/5) tem só 3 avaliações — cautela." },
    { nome: "Museu Théo Brandão de Antropologia e Folclore", tipo: "Museu", preco: null, precoTipo: "entrada", operadora: "UFAL", tel: "(82) 3221-2651", fonte: "Ingresso diverge entre as fontes (gratuito × R$ 10 inteira/R$ 5 meia) — sob consulta. Em dez./2026 a casa funcionava parcialmente, com agendamento; confirmar antes de ir (12/12/2026).", pq: "Museu da UFAL no Jaraguá, de cultura popular alagoana, em casarão histórico." },
    { nome: "Feira e Pavilhão do Artesanato da Pajuçara", tipo: "Ponto turístico", preco: 0, precoTipo: "entrada", rExt: 4.1, nAval: 2910, fonteNota: "TripAdvisor, 12/12/2026", fonte: "Entrada livre (consulta em 12/12/2026).", pq: "Artesanato, rendas e lembranças na orla da Pajuçara — a feirinha clássica da cidade." },
    { nome: "Pontal da Barra — rendeiras do filé", tipo: "Ponto turístico", preco: 0, precoTipo: "entrada", fonte: "Passeio livre pelo bairro das rendeiras (consulta em 12/12/2026).", pq: "Bairro de pescadores à beira da Lagoa Mundaú, famoso pelas rendeiras do filé e pelo pôr do sol." },
  ],
  mrg: [
    { nome: "Galés de Maragogi de catamarã", tipo: "Barco", preco: 70, precoTipo: "pessoa", operadora: "Água Azul Turismo", site: "https://passeiosaguaazul.com.br", fonte: "Água Azul Turismo (site da operadora, 12/12/2026): R$ 70–80/pessoa. Guias citam R$ 100–150 no compartilhado de outras operadoras.", pq: "O passeio clássico às piscinas naturais das Galés, na maré baixa." },
    { nome: "Passeio náutico Karen Tour — piscinas e Caminho de Moisés", tipo: "Barco", preco: 99.99, precoTipo: "pessoa", operadora: "Karen Tour", fonte: "Karen Tour (12/12/2026): catamarã R$ 99,99/pessoa; lancha R$ 139,99/pessoa; day use de R$ 19,99 pago à parte.", pq: "Piscinas naturais + Caminho de Moisés, o banco de areia que surge na maré baixa em Barra Grande." },
    { nome: "Lancha às piscinas naturais", tipo: "Barco", preco: 130, precoTipo: "pessoa", operadora: "Água Azul Turismo", site: "https://passeiosaguaazul.com.br", fonte: "Água Azul Turismo (12/12/2026): compartilhada R$ 130/pessoa; privativa R$ 750 para até 6 pessoas.", pq: "Versão rápida e flexível do passeio às piscinas, com parada para banho." },
    { nome: "Crôas de São Bento de jangada", tipo: "Barco", preco: 110, precoTipo: "pessoa", operadora: "Água Azul Turismo", site: "https://passeiosaguaazul.com.br", fonte: "Água Azul Turismo (12/12/2026): R$ 110/pessoa; a Luck Receptivo cita R$ 140 para o mesmo passeio — divergência registrada.", pq: "Jangada motorizada ao banco de areia das Crôas de São Bento, no litoral norte." },
    { nome: "Buggy Litoral Norte", tipo: "Buggy", preco: 300, precoTipo: "veiculo", operadora: "Água Azul Turismo", site: "https://passeiosaguaazul.com.br", fonte: "Água Azul Turismo (12/12/2026): R$ 300/veículo (São Bento, Peroba e praias do norte).", pq: "Roteiro pelas praias do norte de Maragogi, com paradas para banho e fotos." },
    { nome: "Buggy Litoral Sul e Ponta a Ponta", tipo: "Buggy", preco: 400, precoTipo: "veiculo", operadora: "Água Azul Turismo", site: "https://passeiosaguaazul.com.br", fonte: "Água Azul Turismo (12/12/2026): Litoral Sul R$ 400/veículo (Antunes, Barra Grande, Ponta de Mangue e Xaréu); Ponta a Ponta R$ 500/veículo.", pq: "O roteiro mais completo de buggy, cruzando as praias do sul ao norte." },
    { nome: "Quadriciclo em Barra Grande", tipo: "Aventura", preco: 250, precoTipo: "veiculo", operadora: "Água Azul Turismo", site: "https://passeiosaguaazul.com.br", fonte: "Água Azul Turismo (12/12/2026): R$ 250/veículo para 2 pessoas.", pq: "Trilha de quadriciclo pela região de Barra Grande." },
  ],
  jap: [
    { nome: "Catamarã às piscinas naturais de Japaratinga", tipo: "Barco", preco: null, precoTipo: "pessoa", operadora: "Vepway Turismo e Receptivo", fonte: "Preço sob consulta: os guias divergem (R$ 60–90 × ~R$ 120 × R$ 160 com transfer) — confirmar com a operadora (12/12/2026).", pq: "As piscinas naturais de Japaratinga, menos movimentadas que as de Maragogi." },
    { nome: "Buggy pelas praias e mirantes de Japaratinga", tipo: "Buggy", preco: 330, precoTipo: "veiculo", operadora: "Vepway Turismo e Receptivo", fonte: "Guia de passeios (dez./2026): R$ 330/veículo para até 4 pessoas.", pq: "Praias de Japaratinga, Boqueirão e mirantes, com paradas para banho." },
    { nome: "Santuário do Peixe-Boi — Rio Tatuamunha (Porto de Pedras)", tipo: "Natureza", preco: null, precoTipo: "pessoa", operadora: "Associação Peixe-Boi", tel: "(82) 3298-6247", fonte: "Fica em Porto de Pedras, município vizinho (passeio regional). Os guias divergem no preço desta saída (R$ 35 × R$ 70–100) — confirmar com a associação; na ficha de Milagres o preço convergente é R$ 100/pessoa (12/12/2026).", pq: "Observação do peixe-boi-marinho no Rio Tatuamunha, com agendamento — o avistamento não é garantido." },
  ],
  mil: [
    { nome: "Jangada às piscinas naturais (Toque, Porto da Rua e Patacho)", tipo: "Barco", preco: 90, precoTipo: "pessoa", duracao: "≈3h", operadora: "Rota Ecológica Milagres", whats: "5582999638532", fonte: "Rota Ecológica Milagres (12/12/2026): R$ 90/pessoa, com guia e máscara de mergulho. Outras operadoras locais variam de R$ 80 a R$ 100.", pq: "O passeio central da Rota Ecológica: jangada às piscinas naturais na maré baixa. Número chamado de WhatsApp pela operadora." },
    { nome: "Observação do peixe-boi-marinho — Rio Tatuamunha", tipo: "Natureza", preco: 100, precoTipo: "pessoa", duracao: "≈1h30", operadora: "Associação Peixe-Boi", site: "https://peixeboi.org.br", tel: "(82) 3298-6247", whats: "5582998103021", fonte: "Associação Peixe-Boi (12/12/2026): R$ 100/pessoa — preço convergente em quatro fontes recentes. Agendamento obrigatório; o avistamento não é garantido.", pq: "Projeto de conservação em Porto de Pedras: observação do peixe-boi no rio, de jangada/plataforma, com condutores da associação." },
    { nome: "Buggy pela Rota Ecológica", tipo: "Buggy", preco: 300, precoTipo: "veiculo", operadora: "Rota Ecológica Milagres", whats: "5582999638532", fonte: "Rota Ecológica Milagres (12/12/2026): a partir de R$ 300/buggy; outra operadora local anuncia a partir de R$ 280.", pq: "Praias do Toque, Marceneiro, Porto da Rua e Patacho num roteiro só. Número chamado de WhatsApp pela operadora." },
  ],
  bsm: [
    { nome: "Travessia de barco Barra de São Miguel → Praia do Gunga", tipo: "Barco", preco: 55, precoTipo: "pessoa", operadora: "Luck Receptivo", fonte: "Luck Receptivo (12/12/2026): travessia de ida e volta a R$ 55/pessoa no Pix/dinheiro (R$ 60 no cartão), paga no local. O passeio com transfer a partir de Maceió é vendido à parte.", pq: "A travessia clássica da Barra ao Gunga, cruzando a Lagoa do Roteiro." },
    { nome: "Catamarã do Praêro — arrecifes e banco de areia", tipo: "Barco", preco: null, precoTipo: "pessoa", operadora: "Praêro Beach Club", site: "https://praero.com.br", tel: "(82) 99802-1572", fonte: "O site oficial do Praêro não publica o valor (12/12/2026) — sob consulta. Saídas às 9h, 10h30 e 12h.", pq: "Catamarã do beach club aos arrecifes e ao banco de areia da Barra." },
    { nome: "Stand-up paddle na Lagoa do Roteiro (pôr do sol)", tipo: "Aventura", preco: 60, precoTipo: "pessoa", duracao: "30 min", operadora: "Poseidon Sunset SUP", whats: "5582991958181", fonte: "Poseidon Sunset SUP (flyer da operadora, 02/12/2026): 30 min a R$ 60/pessoa; 1h a R$ 100 e 2h a R$ 180.", pq: "SUP na Lagoa do Roteiro, com a opção do passeio ao pôr do sol. Número chamado de WhatsApp pela operadora." },
    { nome: "Aula de surf na Praia do Francês", tipo: "Aventura", preco: null, precoTipo: "pessoa", operadora: "Escola de Surf Praia do Francês (ESPF)", tel: "(82) 98833-5002", fonte: "Preço sob consulta: o site da escola não publica a tarifa; outra escola da praia publicou R$ 120/60 min em flyer de 2025 — confirmar a tarifa atual (12/12/2026).", pq: "Aulas para iniciantes no pico clássico de surf do Francês, em Marechal Deodoro." },
  ],
  pir: [
    { nome: "Catamarã aos Cânions do Xingó — MF Tur", tipo: "Barco", preco: 150, precoTipo: "pessoa", duracao: "3h (1h de banho no Paraíso do Talhado)", operadora: "MF Tur", site: "https://passeiosmftur.com.br", whats: "5579999721320", fonte: "MF Tur (nov./2026): R$ 150/pessoa; o guia Melhores Destinos cita R$ 135 — divergência registrada. Número chamado de WhatsApp pela operadora.", pq: "ATENÇÃO: o embarque é no Restaurante Karrancas, em Canindé de São Francisco (SE), a 10–15 min de Piranhas — não sai de Piranhas. Navegação pelos cânions com parada de banho no Paraíso do Talhado." },
    { nome: "Lancha aos Cânions do Xingó — saída de Piranhas", tipo: "Barco", preco: 190, precoTipo: "pessoa", operadora: "Matheus Tur", tel: "(82) 98858-6675", fonte: "Matheus Tur (site oficial, 12/12/2026): R$ 190/pessoa, com saída ao lado da Churrascada Pôr do Sol, em Piranhas. A MF Tur cita lancha a R$ 270 saindo de Canindé — produtos e pontos de saída distintos.", pq: "A opção de lancha que sai da própria Piranhas, com paradas nos cânions e no Paraíso do Talhado." },
    { nome: "Rota do Cangaço — Grota do Angico", tipo: "Tour guiado", preco: 135, precoTipo: "pessoa", operadora: "MF Tur", site: "https://passeiosmftur.com.br", fonte: "MF Tur (12/12/2026): catamarã R$ 135/pessoa saindo do Centro Histórico de Piranhas, às 9h; a taxa da trilha (R$ 30/pessoa) é paga no local, à parte.", pq: "Catamarã pelo São Francisco até a Grota do Angico (SE) e trilha guiada ao local da morte de Lampião e Maria Bonita (1938), com museu e restaurante no Espaço Ecológico Angicos." },
    { nome: "Museu do Sertão e Centro Histórico tombado", tipo: "Museu", preco: null, precoTipo: "entrada", fonte: "Ingresso não publicado com segurança: as fontes divergem totalmente (grátis × ~R$ 2 × R$ 3 antigo) e há alertas de fechamento para obras — confirmar no local (12/12/2026). O passeio pelas ruas do centro histórico, tombado pelo IPHAN, é livre.", pq: "O museu do cangaço e do sertão, no centro histórico tombado de Piranhas — a cidade-cenário de Deus e o Diabo na Terra do Sol (1964)." },
    { nome: "Pôr do sol no Velho Chico — Cânions Dourados", tipo: "Barco", preco: 50, precoTipo: "pessoa", duracao: "60 min", operadora: "Lampião Tur", fonte: "Lampião Tur (12/12/2026): R$ 50/pessoa; outras operadoras anunciam passeios semelhantes de R$ 100 a R$ 120.", pq: "Navegação curta no fim da tarde para ver o pôr do sol dourando os cânions." },
  ],
};

// Owner pendencies from the Alagoas collection (12/12/2026): exclusions to
// keep, divergences to resolve and contacts still to collect — never shown
// to clients.
export const AL_PENDENCIAS: string[] = [
  "Alagoas — Pousada Xuê (Praia do Patacho) FORA do catálogo: o Google Hotels a marcava 'temporariamente fechado' na coleta de 12/12/2026, embora um guia a liste como aberta. Confirmar direto com a casa ((82) 3298-1197) antes de cadastrar.",
  "Alagoas — Anamá: só a unidade nova da Pajuçara entra; a antiga (Ponta Verde) está fechada. A nota da unidade nova ainda não está separada nas plataformas.",
  "Alagoas — 'Atlantic Plaza' NÃO existe em Maceió: não cadastrar (é o Maceió Atlantic Suites, já cadastrado).",
  "Alagoas — Hotel Ponta Verde Praia do Francês fica em Marechal Deodoro, cadastrado no destino Barra de São Miguel com o município no texto; não existe unidade Ponta Verde na Barra.",
  "Alagoas — Iloa Resort (Barra de São Miguel): divergência de operação (portal local fala em suspensão das atividades hoteleiras × KAYAK/Hoteis.com ativos) — reconfirmar antes de indicar como resort.",
  "Alagoas — Japaratinga Lounge Resort: endereço diverge entre fontes (km 120,300 × km 128, nº 33C) — validar o oficial.",
  "Alagoas — Portais da Resorts Online NÃO são sites oficiais (Salinas Maragogi, Grand Oca, Japaratinga Lounge): os contatos da agência (WhatsApp (11) 93920-1897 / 0800 737 6787) NÃO foram cadastrados como contato das casas.",
  "Alagoas — Bodega do Sertão e Wanchako mudaram de endereço (dez./2025): cadastrados nos endereços novos; confirmar a vigência na próxima revisão.",
  "Alagoas — Bike aquática e Trilha das Camboas (Milagres) ficaram FORA dos passeios: fonte única e antiga, sem operadora/preço atuais confirmados. Reconfirmar ou manter fora.",
  "Alagoas — Museu do Sertão (Piranhas): ingresso e horário divergem totalmente entre fontes, com alertas de fechamento para obras — confirmar no local antes de prometer no roteiro.",
  "Alagoas — Museu Théo Brandão (Maceió): funcionamento parcial com agendamento em dez./2026 e ingresso divergente entre fontes — confirmar.",
  "Alagoas — Jatiúca Hotel & Resort: venda da área noticiada em dez./2026, com operação ativa — monitorar.",
  "Alagoas — Catamarã dos Cânions do Xingó: preço diverge (R$ 135 × R$ 150) e o embarque é em Canindé de São Francisco (SE), não em Piranhas — confirmar com a MF Tur e manter o aviso visível.",
  "Alagoas — Telefones divergentes a verificar: Cachaçaria Altemar Dutra (número coincide com o do Restaurante Karrancas numa fonte), Pousada Trilha do Velho Chico (três números), Kenoa (WhatsApp do tarifário × revista).",
  "Alagoas — Complemento Agoda de Maceió (Porto Kaete, Hilton Garden Inn, Saint Patrick, Verano Pajuçara, Cais da Praia, Pousada Boa Vida, Pousada Praia Bela): coletar telefone, site e WhatsApp das casas.",
  "Alagoas — Pousadas de Maragogi e Japaratinga sem endereço/telefone nos guias: completar endereço completo e contato direto (Places/fichas oficiais) para entrarem na busca por raio.",
  "Alagoas — Pousada Estalagem Caiuia: município diverge entre fontes (Porto de Pedras × Japaratinga/Bitingui) — validar o correto.",
  "Alagoas — Pousada Cangaço (Piranhas): a coordenada da ficha fica distante do Centro Histórico e o endereço está incompleto — confirmar endereço e posição.",
  "Alagoas — Diárias divergentes a revalidar em data fechada na próxima revisão semanal: Maceió Atlantic Suites, Brisa Tower, Flix, Matsubara, Meridiano, Ponta de Mangue, Porto Manguaba, San Giovanni, Pousada Marceneiro, Samba Pa Ti, Villas Taturé (valor de data de altíssima temporada).",
  "Alagoas — Restaurantes de Maragogi e Japaratinga entraram sem nota própria (as notas dos guias são das hospedagens ou não foram capturadas com segurança): coletar as fichas próprias (Google/TripAdvisor) na próxima varredura.",
];
