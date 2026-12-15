// Sergipe base (Aracaju, Barra dos Coqueiros, Praia do Saco/Estância,
// São Cristóvão/Laranjeiras and Canindé de São Francisco/Xingó), collected
// 12/12/2026 in two sweeps:
//   ~/workspace/axis-travel/dados_reais_2027-02-12/base_sergipe_aracaju.md
//   ~/workspace/axis-travel/dados_reais_2027-02-12/base_sergipe_xingo.md
// Same rules as the Pernambuco/Alagoas/Bahia/Ceará bases: nothing invented;
// a daily rate / tour price only when published, with source and date in
// the text; without a published price the house shows "a confirmar com a
// casa" / "sob consulta". WhatsApp only when the source itself calls the
// number WhatsApp — in the Aracaju sweep NO WhatsApp was confirmed with an
// explicit label (every mobile stays "não confirmado"); the only labelled
// WhatsApps of this base are the Xingó tour operators MF Tur and Xingotur.
// Ratings are never mixed across sources: hotels.nota is the 0-10 scale (a
// 0-5 rating is stored ×2 with fonteNota naming the original scale);
// restaurant and tour rExt stay on the 0-5 scale. The Agoda snapshot
// window is 12–16/02/2027 (Carnival) — rates from it are flagged in each
// text and diverge from low-season guides on several houses; divergences
// are written out, never averaged. Where a house's published address had
// no coordinate in the base, the coordinate was geocoded from that address
// via Nominatim/OpenStreetMap on 12/12/2026 and is approximate (said so in
// the house's text); houses whose geocoding returned no reliable result
// stay without coordinates (see SE_PENDENCIAS).
// Excluded on purpose: Radisson Hotel Aracaju — the property today is the
// Vidam Hotel Aracaju – Transamerica Collection (the Radisson listing is
// "Permanently Closed"); only the Vidam entry exists, so the same hotel is
// never duplicated. Porto Praia Hotel appears in Barra dos Coqueiros
// listings but is in Aracaju — not duplicated. Pousada e Restaurante
// Paraíso das Águas (Canindé) stays out of lodging: its listing classifies
// it as a restaurant and lodging is unconfirmed (see SE_PENDENCIAS).
// Oceanário/Projeto Tamar: the current ticket is R$ 44 / R$ 22 (2026
// sources); guides showing R$ 32 / R$ 16 are outdated. Crôa do Goré: the
// price runs R$ 80–180 depending on operator and inclusions (+ R$ 10
// couvert) — the range and sources are registered, never a single number.
// There is NO verified free photo of Crôa do Goré on Wikimedia Commons —
// none was invented; the gap is in SE_PENDENCIAS. Barra dos Coqueiros has
// no destination media on purpose (no verified photo in the bases), and
// Barra/São Cristóvão lodging is thin because the market itself is thin
// (Agoda returned 0 hotels for São Cristóvão; the pattern there is the
// day trip from Aracaju) — the gaps are registered, never filled.

import type { SeedDest, SeedEstab, SeedHotel, SeedMedia, SeedMenuItem, SeedTour } from "./seed";

// Destination parameters (hotelDia/alimDia/fit/pop/desloc/nota and the road
// table) are the owner's model estimates for the score, set from the
// collected ranges and meant to be calibrated in the Owner Area — they are
// not published prices.
export const SE_DESTINATIONS: SeedDest[] = [
  {
    id: "aju",
    nome: "Aracaju (SE)",
    micro: "se-aracaju",
    lat: -10.9472,
    lon: -37.0731,
    busca: "Aracaju",
    hotelDia: 300,
    alimDia: 180,
    taxaFixa: 0,
    taxaDia: 0,
    taxaUnica: 0,
    vooBase: 380,
    vooKm: 0.5,
    road: { nat: { km: 540, h: 8 }, rec: { km: 500, h: 7.5 }, mco: { km: 280, h: 4.5 }, ssa: { km: 330, h: 5 }, for: { km: 1010, h: 15 } },
    pop: 1.0,
    desloc: 4,
    nota: 8.5,
    fit: { descanso: 0.7, praia: 0.9, gastronomia: 0.8, cultura: 0.7, aventura: 0.5, hotel: 0.8, regiao: 0.8 },
    snap: null,
    snapFr: null,
    snapHrec: null,
    snapNote: null,
    transferH: 0.5,
    img: "se-aju-orla.jpg",
    alt: "Orla de Atalaia, em Aracaju",
  },
  {
    id: "bar",
    nome: "Barra dos Coqueiros (SE)",
    micro: "se-barra-coqueiros",
    lat: -10.91,
    lon: -37.03,
    busca: "Barra dos Coqueiros",
    hotelDia: 630,
    alimDia: 200,
    taxaFixa: 0,
    taxaDia: 0,
    taxaUnica: 0,
    vooBase: 380,
    vooKm: 0.5,
    road: { nat: { km: 550, h: 8.2 }, rec: { km: 510, h: 7.7 }, mco: { km: 290, h: 4.7 }, ssa: { km: 340, h: 5.2 } },
    pop: 0.03,
    desloc: 2,
    nota: 8.2,
    fit: { descanso: 0.9, praia: 0.9, gastronomia: 0.4, cultura: 0.2, aventura: 0.4, hotel: 0.7, regiao: 0.6 },
    snap: null,
    snapFr: null,
    snapHrec: null,
    snapNote: null,
    transferH: 0.4,
  },
  {
    id: "sac",
    nome: "Praia do Saco e Estância (SE)",
    micro: "se-praia-saco",
    lat: -11.4041,
    lon: -37.3162,
    busca: "Praia do Saco, Estância",
    hotelDia: 370,
    alimDia: 150,
    taxaFixa: 0,
    taxaDia: 0,
    taxaUnica: 0,
    vooBase: 380,
    vooKm: 0.5,
    road: { ssa: { km: 230, h: 3.8 }, nat: { km: 610, h: 9.5 }, rec: { km: 570, h: 9 }, mco: { km: 350, h: 6 } },
    pop: 0.07,
    desloc: 2,
    nota: 8.6,
    fit: { descanso: 0.95, praia: 1, gastronomia: 0.5, cultura: 0.3, aventura: 0.6, hotel: 0.6, regiao: 0.7 },
    snap: null,
    snapFr: null,
    snapHrec: null,
    snapNote: null,
    transferH: 1.3,
    img: "se-sac-praia.jpg",
    alt: "Praia do Saco, em Estância",
  },
  {
    id: "scr",
    nome: "São Cristóvão e Laranjeiras (SE)",
    micro: "se-sao-cristovao",
    lat: -11.0147,
    lon: -37.2044,
    busca: "São Cristóvão",
    hotelDia: 180,
    alimDia: 120,
    taxaFixa: 0,
    taxaDia: 0,
    taxaUnica: 0,
    vooBase: 380,
    vooKm: 0.5,
    road: { nat: { km: 565, h: 8.5 }, rec: { km: 525, h: 8 }, mco: { km: 305, h: 5 }, ssa: { km: 355, h: 5.5 } },
    pop: 0.09,
    desloc: 2,
    nota: 8.3,
    fit: { descanso: 0.7, praia: 0.3, gastronomia: 0.6, cultura: 1, aventura: 0.3, hotel: 0.4, regiao: 0.7 },
    snap: null,
    snapFr: null,
    snapHrec: null,
    snapNote: null,
    transferH: 0.6,
    img: "se-scr-praca.jpg",
    alt: "Praça São Francisco, em São Cristóvão",
  },
  {
    id: "can",
    nome: "Canindé de São Francisco e Xingó (SE)",
    micro: "se-caninde-xingo",
    lat: -9.65,
    lon: -37.789,
    busca: "Canindé de São Francisco",
    hotelDia: 280,
    alimDia: 140,
    taxaFixa: 0,
    taxaDia: 0,
    taxaUnica: 0,
    vooBase: 380,
    vooKm: 0.5,
    road: { mco: { km: 290, h: 5 }, rec: { km: 640, h: 9.5 }, nat: { km: 730, h: 11 }, ssa: { km: 470, h: 7.5 } },
    pop: 0.03,
    desloc: 2,
    nota: 9.0,
    fit: { descanso: 0.8, praia: 0.4, gastronomia: 0.5, cultura: 0.8, aventura: 0.9, hotel: 0.5, regiao: 0.9 },
    snap: null,
    snapFr: null,
    snapHrec: null,
    snapNote: null,
    transferH: 3.2,
    img: "se-can-canions.jpg",
    alt: "Cânions do Xingó, em Canindé de São Francisco",
  },
];

// Verified real photos of each destination (Wikimedia Commons, free
// license, author/license confirmed via the Commons API on 12/12/2026;
// bytes owned under client/src/assets/).
// Barra dos Coqueiros has NO destination media on purpose: no verified
// photo of it was collected in the bases — see SE_PENDENCIAS. No
// substitute image was used. There is also no verified free photo of
// Crôa do Goré on Commons, so Aracaju's gallery uses the Orla de Atalaia
// and the Museu da Gente Sergipana instead.
export const SE_DEST_MEDIA: Record<string, SeedMedia[]> = {
  aju: [
    { kind: "foto", asset: "se-aju-orla.jpg", credito: "Cleverton Ribeiro / MTur Destinos — domínio público", fonte: "Wikimedia Commons", fonteUrl: "https://commons.wikimedia.org/wiki/File:ClevertonRibeiro_OrlaDeAtalaia_Aracaju_SE_(40298722924).jpg", alt: "Orla de Atalaia e os Arcos da Orla, em Aracaju" },
    { kind: "foto", asset: "se-aju-caranguejo.jpg", credito: "Paulo JC Nogueira — CC BY-SA 3.0", fonte: "Wikimedia Commons", fonteUrl: "https://commons.wikimedia.org/wiki/File:Caranguejo_da_Orla_Atalaia_-_Aracaju,_Sergipe_-_panoramio_(1).jpg", alt: "Escultura do Caranguejo, na Passarela do Caranguejo, Orla de Atalaia" },
    { kind: "foto", asset: "se-aju-museu.jpg", credito: "Túllio F — CC BY-SA 4.0", fonte: "Wikimedia Commons", fonteUrl: "https://commons.wikimedia.org/wiki/File:Museu_da_Gente_Sergipana_-_Aracaju_-_20220920141218.JPG", alt: "Fachada do Museu da Gente Sergipana, em Aracaju" },
    { kind: "foto", asset: "se-aju-museu-2024.jpg", credito: "Ridiculopathy — CC0 (domínio público)", fonte: "Wikimedia Commons", fonteUrl: "https://commons.wikimedia.org/wiki/File:Apr2024._Museu_da_Gente_Sergipana,_Aracaju,_state_of_Sergipe,_Brazil_10.jpg", alt: "Museu da Gente Sergipana em 2024" },
  ],
  sac: [
    { kind: "foto", asset: "se-sac-praia.jpg", credito: "Jailson Rodrigo Pacheco — CC BY-SA 4.0", fonte: "Wikimedia Commons", fonteUrl: "https://commons.wikimedia.org/wiki/File:SE-Praia_do_Saco_SE.jpg", alt: "Praia do Saco, em Estância, na divisa com a Bahia" },
    { kind: "foto", asset: "se-sac-dunas.jpg", credito: "Jailson Rodrigo Pacheco — CC BY-SA 4.0", fonte: "Wikimedia Commons", fonteUrl: "https://commons.wikimedia.org/wiki/File:SE-Praia_do_Saco-Dunas.jpg", alt: "Dunas da Praia do Saco, em Estância" },
  ],
  scr: [
    { kind: "foto", asset: "se-scr-praca.jpg", credito: "Paul R. Burley — CC BY-SA 4.0", fonte: "Wikimedia Commons", fonteUrl: "https://commons.wikimedia.org/wiki/File:Pra%C3%A7a_S%C3%A3o_Francisco_S%C3%A3o_Crist%C3%B3v%C3%A3o_Sergipe_2017-7981.jpg", alt: "Praça São Francisco, Patrimônio Mundial UNESCO, em São Cristóvão" },
    { kind: "foto", asset: "se-scr-laranjeiras.jpg", credito: "Paul R. Burley — CC BY-SA 4.0", fonte: "Wikimedia Commons", fonteUrl: "https://commons.wikimedia.org/wiki/File:Centro_Hist%C3%B3rico_Laranjeiras_Sergipe_Edif%C3%ADcio_Municipal_2022-pano.jpg", alt: "Centro Histórico de Laranjeiras, panorama do Edifício Municipal" },
    { kind: "foto", asset: "se-scr-laranjeiras-2.jpg", credito: "Berenice Kauffmann Abud — CC BY-SA 4.0", fonte: "Wikimedia Commons", fonteUrl: "https://commons.wikimedia.org/wiki/File:Cidade_Hist%C3%B3rica_de_Laranjeiras.jpg", alt: "Cidade histórica de Laranjeiras" },
  ],
  can: [
    { kind: "foto", asset: "se-can-canions.jpg", credito: "Cleverton Ribeiro / MTur Destinos — domínio público", fonte: "Wikimedia Commons", fonteUrl: "https://commons.wikimedia.org/wiki/File:Cleverton_Ribeiro_Canions_do_Xingo_Canide_de_S%C3%A3o_Francisco_SE_(26254374747).jpg", alt: "Navegação pelos Cânions do Xingó, em Canindé de São Francisco" },
    { kind: "foto", asset: "se-can-paredoes.jpg", credito: "Cleverton Ribeiro / MTur Destinos — domínio público", fonte: "Wikimedia Commons", fonteUrl: "https://commons.wikimedia.org/wiki/File:Cleverton_Ribeiro_C%C3%A2nions_do_Xing%C3%B3_Canid%C3%A9_de_S%C3%A3o_Francisco_SE_(40824524954).jpg", alt: "Paredões dos Cânions do Xingó" },
    { kind: "foto", asset: "se-can-rio.jpg", credito: "High source — CC BY-SA 4.0", fonte: "Wikimedia Commons", fonteUrl: "https://commons.wikimedia.org/wiki/File:C%C3%A2nion_do_Xing%C3%B3_no_Rio_S%C3%A3o_Francisco,_entre_Piranhas-AL_e_Canind%C3%A9_de_S%C3%A3o_Francisco-SE.jpg", alt: "Cânion do Xingó no Rio São Francisco, entre Piranhas (AL) e Canindé (SE)" },
    { kind: "foto", asset: "se-can-navegacao.jpg", credito: "Daniel Wander — CC BY-SA 4.0", fonte: "Wikimedia Commons", fonteUrl: "https://commons.wikimedia.org/wiki/File:Navegando_pelos_C%C3%A2nios_de_Xing%C3%B3.jpg", alt: "Embarcação navegando pelos Cânions do Xingó" },
    { kind: "foto", asset: "se-can-max.jpg", credito: "Cleverton Ribeiro / MTur Destinos — domínio público", fonte: "Wikimedia Commons", fonteUrl: "https://commons.wikimedia.org/wiki/File:Cleverton_Ribeiro_Museu_de_Arqueologia_do_Xingo_Canide_de_Sao_Francisco_SE_(26254204947).jpg", alt: "Museu de Arqueologia de Xingó (MAX/UFS), em Canindé de São Francisco" },
    { kind: "foto", asset: "se-can-usina.jpg", credito: "Cleverton Ribeiro / MTur Destinos — domínio público", fonte: "Wikimedia Commons", fonteUrl: "https://commons.wikimedia.org/wiki/File:Cleverton_Ribeiro_Usina_Hidreletrica_de_Xingo_Canide_de_Sao_Francisco_SE_(27252626258).jpg", alt: "Usina Hidrelétrica de Xingó, entre Canindé (SE) e Piranhas (AL)" },
  ],
};

// ---------------------------------------------------------------------------
// Lodging. Daily rate only where published, with source/window/date in
// "pq"; divergences are written out, never averaged. Aracaju's Agoda
// snapshot is the Carnival window 12–16/02/2027 (1 adult, 1 room, taxes
// included; daily = total ÷ 4).
export const SE_HOTELS: Record<string, SeedHotel[]> = {
  aju: [
    { nome: "Vidam Hotel Aracaju – Transamerica Collection", tipo: "Hotel 5★ · Atalaia, Aracaju", diaria: 722.2, nota: 9.2, aval: 1217, fonteNota: "Agoda", tel: "+55 79 3304-0700", endereco: "Rua Dr. Bezerra de Menezes, 40, Atalaia, Aracaju/SE", lat: -10.976599, lon: -37.04052, pq: "Premium. É o ANTIGO RADISSON: a marca saiu do imóvel (a ficha do Radisson consta \"Permanently Closed\") e guias que ainda vendem \"Radisson Aracaju\" a R$ 378 estão desatualizados — não cadastrar Radisson. Diária com divergência dentro da mesma janela (Agoda, 12–16/02/2027): R$ 722,20/noite (busca Aracaju) × R$ 659,14/noite (busca Barra dos Coqueiros); o opentravelguide cita faixa típica de R$ 800–1.500 (out/2026). HotelsCombined registra 9,4/10 em 1.143 avaliações — contagens divergem entre agregadores. O telefone histórico da era Radisson (+55 79 3711-3300) NÃO deve ser usado sem confirmar. Site oficial não capturado nesta coleta. Coordenada da ficha Agoda." },
    { nome: "Celi Hotel Aracaju", tipo: "Hotel 4★ · Atalaia, Aracaju", diaria: 433.48, nota: 8.44, aval: 1457, fonteNota: "Agoda ‖ Nota integrada (régua de 15/12/2026): Agoda 8,4·1.350 + Trip.com 8,9·107 = 8,44 · 1.457 avaliações.", site: "https://celihotel.com.br", tel: "+55 79 2107-8000", endereco: "Av. Oceânica, 500, Atalaia, Aracaju/SE", lat: -10.983697, lon: -37.045748, pq: "Diária de R$ 433,48/noite (Agoda, 12–16/02/2027); o guia viajareumprazer cita R$ 250 (dez/2026) e o opentravelguide, faixa típica de R$ 480–610 (out/2026) — divergência por janela/fonte registrada. Outras notas, sem misturar: ficha de local 4,4/5 (775); Trip.com 8,9/10 (107); Booking 8,9 via blog. O endereço também consta como Av. Conselheiro João Moreira Filho, 500. Coordenada da ficha de local." },
    { nome: "Aquários Praia Hotel", tipo: "Hotel · Atalaia, Aracaju", diaria: 412.8, nota: 8.7, aval: 2506, fonteNota: "Agoda", site: "https://aquarioshotel.com.br", tel: "+55 79 2107-5200", endereco: "Av. Santos Dumont, 1378, Atalaia, Aracaju/SE", lat: -10.977174, lon: -37.040939, pq: "Diária de R$ 412,80/noite (Agoda, busca Aracaju, 12–16/02/2027; R$ 412,06 na busca Barra dos Coqueiros — divergência mínima registrada); guia viajareumprazer cita R$ 270–370. HotelsCombined registra 8,8/10 em 3.227 avaliações — contagem diverge da Agoda. Coordenada da ficha de local." },
    { nome: "Hotel da Costa by Nobile", tipo: "Hotel 4★ · Atalaia, Aracaju", diaria: null, nota: 8.8, aval: null, fonteNota: "Booking (guias viajareumprazer e blogdeviagemeturismo)", endereco: "Av. Santos Dumont, 1807, Atalaia, Aracaju/SE", pq: "Sem diária publicada nas fontes consultadas em 12/12/2026 — a confirmar com a casa. Telefone e site oficial não encontrados; nº de avaliações não exibido nos guias. Sem coordenada: a geocodificação do endereço publicado não retornou resultado confiável em 12/12/2026." },
    { nome: "Aruanã Eco Praia Hotel", tipo: "Hotel · Robalo (zona sul), Aracaju", diaria: 557.11, nota: 8.6, aval: 102, fonteNota: "Agoda", endereco: "Rod. Inácio Barbosa, 1000, Robalo, Aracaju/SE", lat: -11.027456, lon: -37.076855, pq: "Diária de R$ 557,11/noite (Agoda, 12–16/02/2027); o guia viajareumprazer cita R$ 272–315 — divergência forte por janela, registrada. Telefone e site oficial não encontrados nesta coleta. Coordenada da ficha Agoda." },
    { nome: "Jatobá Praia Hotel", tipo: "Hotel 3★ · Atalaia (Passarela do Caranguejo), Aracaju", diaria: null, nota: 9.1, aval: null, fonteNota: "Booking (blogdeviagemeturismo, ago/2025)", endereco: "Av. Santos Dumont, 478, Atalaia, Aracaju/SE", lat: -10.9920207, lon: -37.0517303, pq: "Sem diária publicada nas fontes consultadas em 12/12/2026 — a confirmar com a casa. Telefone e site oficial não encontrados. Coordenada aproximada, geocodificada do endereço publicado em 12/12/2026 (POI do hotel no OpenStreetMap)." },
    { nome: "Via Mar Praia Hotel", tipo: "Hotel · Atalaia, Aracaju", diaria: 255.74, nota: 8.8, aval: 2286, fonteNota: "Agoda", site: "https://viamarpraiahotel.com.br", tel: "+55 79 3216-3650", endereco: "Av. Santos Dumont, 273, Atalaia, Aracaju/SE", lat: -10.986463, lon: -37.047281, pq: "Diária de R$ 255,74/noite (Agoda, 12–16/02/2027) — Intermediária, logo acima do teto da Econômica. O site oficial cita também 3216-3680 e o celular 98101-6690, SEM rótulo de WhatsApp na fonte — por isso nenhum WhatsApp foi cadastrado. Ficha de local: 4,5/5 (134), escala distinta. Coordenada da ficha de local." },
    { nome: "Sandrin Praia Hotel", tipo: "Hotel · Atalaia, Aracaju", diaria: 299.22, nota: 9.4, aval: 13, fonteNota: "Agoda", endereco: "Rua Jornalista Paulo Costa, 15, Atalaia, Aracaju/SE", pq: "Diária de R$ 299,22/noite (Agoda, 12–16/02/2027). Nota alta com amostra pequena (13 avaliações na Agoda; o blog registra Booking 8,5) — tratar com cautela. Telefone e site oficial não encontrados; sem coordenada confiável nesta coleta." },
    { nome: "Marezzi Hotel Aracaju", tipo: "Hotel · Atalaia, Aracaju", diaria: 256.14, nota: 9.1, aval: 11, fonteNota: "Agoda", endereco: "Av. Waldemar Silva Carvalho, 181, Atalaia, Aracaju/SE", pq: "Diária de R$ 256,14/noite (Agoda, 12–16/02/2027) — Intermediária de fronteira. Nota com amostra pequena (11 avaliações). Telefone e site oficial não encontrados; sem coordenada confiável nesta coleta." },
    { nome: "Simas Praia Hotel", tipo: "Hotel · Atalaia, Aracaju", diaria: 238.08, nota: 8.3, aval: 2302, fonteNota: "Agoda", endereco: "Av. Santos Dumont, 285, Atalaia, Aracaju/SE", lat: -10.985865, lon: -37.046883, pq: "Econômica. Diária de R$ 238,08/noite (Agoda, 12–16/02/2027); o guia viajareumprazer cita R$ 160–210 (duplo) e ~R$ 480 (triplo). Telefone e site oficial não encontrados nesta coleta. Coordenada da ficha Agoda." },
    { nome: "Celi Connect Hotel Orla Aracaju", tipo: "Hotel 3★ · Atalaia, Aracaju", diaria: 182.41, nota: 7.7, aval: 4760, fonteNota: "Agoda", endereco: "Av. Oceânica, 635, Atalaia, Aracaju/SE", lat: -10.983796, lon: -37.04623, pq: "Econômica. Diária de R$ 182,41/noite (Agoda, 12–16/02/2027). É a nota mais baixa da lista principal de Aracaju, com o maior volume de avaliações (4.760). Telefone não encontrado nesta coleta. Coordenada da ficha Agoda." },
    { nome: "Rede Andrade Araras", tipo: "Hotel · Atalaia, Aracaju", diaria: 157.7, nota: 9.0, aval: 6, fonteNota: "Agoda", endereco: "Av. Rotary, 125, Atalaia, Aracaju/SE", lat: -10.98868, lon: -37.049877, pq: "Econômica. Diária de R$ 157,70/noite (Agoda, 12–16/02/2027). Nota 9,0 com amostra mínima (6 avaliações) — tratar com cautela. Telefone e site oficial não encontrados. Coordenada da ficha Agoda." },
    { nome: "Pousada Valmar", tipo: "Pousada · Atalaia, Aracaju", diaria: 227.5, nota: 8.2, aval: 253, fonteNota: "Agoda", endereco: "Rua Francisco Rabelo Leite Neto, 876, Atalaia, Aracaju/SE", pq: "Econômica. Diária de R$ 227,50/noite (Agoda, 12–16/02/2027); o guia viajareumprazer registra Booking 8,3. Telefone, site e coordenada não encontrados nesta coleta." },
    { nome: "Hotel Pousada do Sol", tipo: "Hotel/pousada 3★ · Atalaia, Aracaju", diaria: null, nota: 9.0, aval: 352, fonteNota: "Google/Places (ficha do local, escala 0–5 convertida)", site: "https://hotelpousadadosol.com.br", tel: "+55 79 2104-7338", endereco: "Rua Eng. Francisco Manoel da Costa, 43, Atalaia, Aracaju/SE", lat: -10.979292, lon: -37.043133, pq: "Sem diária publicada nas fontes consultadas em 12/12/2026 — a confirmar com a casa. A nota é a da ficha do local (4,5/5 em 352 avaliações, convertida); o blog registra Booking 8,6. Coordenada da ficha de local." },
    { nome: "San Manuel Praia Hotel", tipo: "Hotel 3★ · Atalaia, Aracaju", diaria: null, nota: 8.4, aval: null, fonteNota: "Booking (blogdeviagemeturismo, ago/2025)", endereco: "Rua Niceu Dantas, 75, Atalaia, Aracaju/SE", lat: -10.989186, lon: -37.04977, pq: "Sem diária publicada nas fontes consultadas em 12/12/2026 — a confirmar com a casa. Telefone e site oficial não encontrados. Coordenada aproximada, geocodificada do endereço publicado em 12/12/2026 (POI do hotel no OpenStreetMap)." },
    { nome: "Atalaia Apart Hotel", tipo: "Apart-hotel 3★ · Farolândia, Aracaju", diaria: 187.26, nota: 9.2, aval: 23, fonteNota: "Agoda", endereco: "Av. Beira Mar, 1140, Farolândia, Aracaju/SE", pq: "Econômica. Diária de R$ 187,26/noite (Agoda, 12–16/02/2027); o blog registra Booking 8,7. Telefone, site e coordenada não encontrados nesta coleta." },
    { nome: "Del Mar Hotel", tipo: "Hotel 4★ · Coroa do Meio, Aracaju", diaria: null, nota: 9.0, aval: null, fonteNota: "Booking (blogdeviagemeturismo, ago/2025)", endereco: "Av. Santos Dumont, 1500, Coroa do Meio, Aracaju/SE", lat: -10.9747483, lon: -37.0396627, pq: "Sem diária publicada nas fontes consultadas em 12/12/2026 — a confirmar com a casa (o viajareumprazer registra Booking 8,7, divergente do blog). Telefone e site oficial não encontrados. Coordenada aproximada, geocodificada do endereço publicado em 12/12/2026 (POI do hotel no OpenStreetMap)." },
    { nome: "Quality Hotel Aracaju", tipo: "Hotel (rede Atlântica) · Coroa do Meio, Aracaju", diaria: 270, nota: 8.8, aval: null, fonteNota: "Booking (blogdeviagemeturismo, ago/2025)", site: "https://letsatlantica.com.br/hotel/quality-hotel-aracaju", tel: "+55 79 3026-8320", endereco: "Av. Delmiro Gouveia, 100, Coroa do Meio, Aracaju/SE", lat: -10.943686, lon: -37.047727, pq: "Diária = piso da faixa de guia R$ 270–435 (viajareumprazer, atualizado em 08/12/2026) — não é snapshot de OTA; confirmar no canal oficial. Nº de avaliações não exibido nas fontes. Coordenada da ficha de local." },
    { nome: "Arcus Hotel by Atlântica", tipo: "Hotel 4★ · Coroa do Meio, Aracaju", diaria: null, nota: 8.5, aval: null, fonteNota: "Booking (blogdeviagemeturismo, ago/2025)", endereco: "Av. Mário Jorge Menezes Vieira, 498, Coroa do Meio, Aracaju/SE", pq: "Sem diária publicada nas fontes consultadas em 12/12/2026 — a confirmar com a casa. Telefone não encontrado; página individual na Atlântica não capturada. NÃO confundir com o Hotel Aracaju Suítes, no nº 2592 da mesma avenida (Jardins). Sem coordenada confiável nesta coleta." },
    { nome: "NB Hotéis", tipo: "Hotel 3★ · Jardins, Aracaju", diaria: null, nota: 8.3, aval: 32, fonteNota: "Booking (blogdeviagemeturismo, ago/2025) ‖ Nota integrada (régua de 15/12/2026): Trip.com 8,3·32 = 8,3 · 32 avaliações. A fonte anterior, sem volume, ficou fora da conta.", endereco: "Av. Dr. José Machado de Souza, 120, Jardins, Aracaju/SE", lat: -10.945321, lon: -37.0613729, pq: "Sem diária publicada em R$ nas fontes consultadas em 12/12/2026 — a confirmar com a casa (o Trip.com registra 8,3/10 em 32 avaliações, fonte separada). Telefone e site oficial não encontrados. Coordenada aproximada, geocodificada do endereço publicado em 12/12/2026." },
    { nome: "ibis Aracaju", tipo: "Hotel 3★ (Accor) · Grageru, Aracaju", diaria: null, nota: 9.38, aval: 1546, fonteNota: "Accor ALL (escala 0–5 convertida) ‖ Nota integrada (régua de 15/12/2026): Accor 9,4·1.443 + Trip.com 9,1·103 = 9,38 · 1.546 avaliações.", site: "https://all.accor.com", tel: "+55 79 2106-2000", endereco: "Av. Adélia Franco, 2719, Grageru, Aracaju/SE", lat: -10.941943, lon: -37.066278, pq: "Sem diária publicada em R$ nas fontes consultadas — a confirmar com a casa (o Google Hotels indica faixa típica de US$ 53–64/noite, indicativo em dólar, NÃO convertido). A nota é a oficial da Accor (4,7/5 em 1.443 avaliações ALL, convertida); HotelsCombined registra 8,9/10 (1.757) e Trip.com 9,1/10 (103), sem misturar. Coordenada da ficha Accor." },
    { nome: "Hotel Pousada do Farol", tipo: "Hotel 3★ · Coroa do Meio, Aracaju", diaria: null, nota: 8.3, aval: null, fonteNota: "Booking (blogdeviagemeturismo, ago/2025)", endereco: "Rua Delmiro Gouveia, 663, Coroa do Meio, Aracaju/SE", lat: -10.9685056, lon: -37.0373039, pq: "Sem diária publicada nas fontes consultadas em 12/12/2026 — a confirmar com a casa. O blog o situa a 50 m da Orla de Atalaia. Telefone e site oficial não encontrados. Coordenada aproximada: o POI do OpenStreetMap situa o nº 663 na Rua Urbano Neto (esquina com a Delmiro Gouveia) — confirmar com a casa." },
    { nome: "Rede Andrade Aracaju", tipo: "Hotel · Aracaju", diaria: 174.63, nota: 8.5, aval: 40, fonteNota: "Agoda", endereco: "Av. Tancredo Neves, 8000, Aracaju/SE", pq: "Econômica. Ficha parcial (menção complementar da coleta): diária de R$ 174,63/noite (Agoda, 12–16/02/2027; a Agoda rotula o bairro como \"City Center\"). Telefone, site e coordenada não encontrados nesta coleta." },
    { nome: "Algas Marinhas Hotel", tipo: "Hotel · Atalaia, Aracaju", diaria: null, nota: null, aval: null, fonteNota: "não encontrado", site: "https://algasmarinhas.com.br", tel: "+55 79 3218-1983", endereco: "Av. Santos Dumont, 690, Atalaia, Aracaju/SE", lat: -10.993448, lon: -37.052379, pq: "Ficha parcial (menção complementar da coleta): sem nota externa com volume e sem diária publicada nas fontes consultadas em 12/12/2026 — a confirmar com a casa. Coordenada da ficha de local." },
    { nome: "Hotel Aracaju Suítes", tipo: "Hotel · Jardins, Aracaju", diaria: null, nota: 9.34, aval: 3682, fonteNota: "Google (via PriceTravel, escala 0–5 convertida) ‖ Nota integrada (régua de 15/12/2026): Google 9,4·3.574 + Trip.com 7,2·108 = 9,34 · 3.682 avaliações.", endereco: "Av. Mario Jorge Menezes Vieira, 2592, Jardins, Aracaju/SE", pq: "Ficha parcial (menção complementar). Divergência forte de nota, registradas as duas sem misturar: Google 4,7/5 (3.574 avaliações, via PriceTravel) × Trip.com 3,6/5 (108). Sem diária em R$ publicada (o PriceTravel cita café da manhã buffet ~R$ 39,90/pessoa, que NÃO é diária). Telefone não encontrado. NÃO confundir com o Arcus Hotel, no nº 498 da mesma avenida." },
    { nome: "Pousada Aracaju", tipo: "Pousada · Atalaia, Aracaju", diaria: null, nota: 9.8, aval: 19, fonteNota: "Google/Places (ficha do local, escala 0–5 convertida)", tel: "+55 79 3021-6844", endereco: "Rua Juíz Moacir Sobral, 139, Atalaia, Aracaju/SE", pq: "Ficha parcial (menção complementar): nota 4,9/5 em apenas 19 avaliações (convertida) — amostra pequena. Sem diária publicada nas fontes consultadas em 12/12/2026." },
    { nome: "Hotel Praia e Mar", tipo: "Hotel · Atalaia, Aracaju", diaria: null, nota: 10.0, aval: 3, fonteNota: "Google/Places (ficha do local, escala 0–5 convertida)", tel: "+55 79 3243-4520", endereco: "Av. Santos Dumont, 433, Atalaia, Aracaju/SE", pq: "Ficha parcial (menção complementar): nota 5,0/5 em apenas 3 avaliações (convertida) — amostra mínima, tratar com cautela. Sem diária publicada nas fontes consultadas em 12/12/2026." },
    { nome: "Pousada 2 Corações", tipo: "Pousada · Atalaia, Aracaju", diaria: null, nota: null, aval: null, fonteNota: "não encontrado", tel: "+55 79 3243-2995", endereco: "Rua Vicente Mesquita, 114, Atalaia, Aracaju/SE", pq: "Ficha parcial (menção complementar): nota e diária não encontradas nas fontes consultadas em 12/12/2026 — a confirmar com a casa." },
    { nome: "Sanvel Hotéis e Pousadas", tipo: "Hotel/pousada · Aracaju", diaria: null, nota: null, aval: null, fonteNota: "não encontrado", tel: "+55 79 3241-3628", endereco: "Av. Luiz Lua Gonzaga, S/N, Aracaju/SE (como consta na ficha)", lat: -10.985085, lon: -37.055186, pq: "Ficha parcial (menção complementar): endereço incompleto na própria fonte; nota e diária não encontradas em 12/12/2026. Coordenada da ficha de local." },
    { nome: "Vila Aju Pousada Temática", tipo: "Pousada temática · Atalaia, Aracaju", diaria: 80, nota: null, aval: null, fonteNota: "não encontrado", pq: "Ficha parcial (menção complementar): quartos privativos de R$ 80 a R$ 180 e dormitórios de R$ 37–47/pessoa (guia viajareumprazer, dez/2026) — a diária cadastrada é o piso do quarto privativo. Fica a ~200 m da praia de Atalaia. Endereço, telefone e nota com volume não encontrados nesta coleta." },
    { nome: "Pousada Acalanto", tipo: "Pousada · Aracaju", diaria: null, nota: 8.4, aval: null, fonteNota: "Booking (guia viajareumprazer)", pq: "Ficha parcial (menção complementar): só nome e nota foram localizados nas fontes consultadas em 12/12/2026 — endereço, telefone e diária a confirmar com a casa." },
    { nome: "Pousada Aruana Praia", tipo: "Pousada · Aruana, Aracaju", diaria: null, nota: 8.1, aval: null, fonteNota: "Booking (guia viajareumprazer)", pq: "Ficha parcial (menção complementar): só nome e nota foram localizados nas fontes consultadas em 12/12/2026 — endereço, telefone e diária a confirmar com a casa." },
    { nome: "Pousada Raio de Sol", tipo: "Pousada · Aracaju", diaria: null, nota: 8.0, aval: null, fonteNota: "Booking (guia viajareumprazer)", pq: "Ficha parcial (menção complementar): só nome e nota foram localizados nas fontes consultadas em 12/12/2026 — endereço, telefone e diária a confirmar com a casa." },
    { nome: "Pousada Santa Fé", tipo: "Pousada · Aracaju", diaria: null, nota: 8.1, aval: null, fonteNota: "Booking (guia viajareumprazer)", pq: "Ficha parcial (menção complementar): só nome e nota foram localizados nas fontes consultadas em 12/12/2026 — endereço, telefone e diária a confirmar com a casa." },
    { nome: "Hotel Amado", tipo: "Hotel · Centro, Aracaju", diaria: null, nota: 7.0, aval: 2, fonteNota: "Google/Places (ficha do local, escala 0–5 convertida)", tel: "+55 79 3211-9937", endereco: "Rua Laranjeiras, 532, Centro, Aracaju/SE", pq: "Ficha parcial (menção complementar): nota 3,5/5 em apenas 2 avaliações (convertida) — o Centro de Aracaju não teve nenhuma hospedagem bem avaliada com diária publicada nesta coleta; registrado para transparência do recorte. Diária a confirmar com a casa." },
    { nome: "Hotel Brasília", tipo: "Hotel · Centro, Aracaju", diaria: null, nota: null, aval: null, fonteNota: "não encontrado", tel: "+55 79 99950-0442", endereco: "Rua Laranjeiras, 580, Centro, Aracaju/SE", lat: -10.91141, lon: -37.053422, pq: "Ficha parcial (menção complementar): o telefone é celular SEM rótulo de WhatsApp na fonte — não cadastrado como WhatsApp. Nota e diária não encontradas em 12/12/2026. Coordenada da ficha de local." },
    { nome: "Rede Andrade Jangadeiro", tipo: "Hotel · Centro, Aracaju", diaria: null, nota: 7.9, aval: 82, fonteNota: "Trip.com", pq: "Ficha parcial (menção complementar): fica a 0,6 km do Museu da Gente Sergipana (Trip.com). Endereço, telefone e diária não encontrados nas fontes consultadas em 12/12/2026." },
  ],
};

export const SE_HOTELS_2: Record<string, SeedHotel[]> = {
  bar: [
    { nome: "Makai Resort All Inclusive Convention", tipo: "Resort all inclusive 4★ · Ilha de Santa Luzia, Barra dos Coqueiros", diaria: 560, nota: 8.4, aval: 1623, fonteNota: "Google/Places (ficha do local, escala 0–5 convertida)", site: "https://makairesort.com.br", tel: "+55 79 3262-9100", endereco: "Sítio Tingui, Ilha de Santa Luzia, Av. Mangabeira, s/n, Barra dos Coqueiros/SE", lat: -10.91563, lon: -37.005509, pq: "Premium. Resort de 208 apartamentos — a ÚNICA ficha completa de hospedagem da Barra dos Coqueiros nesta coleta (as demais pousadas locais só aparecem nomeadas nas listagens; ver SE_PENDENCIAS). Diária com divergência forte, registradas todas: guia viajareumprazer R$ 560–700 (dez/2026) × opentravelguide faixa típica R$ 1.200–2.000 (out/2026) × Google Hotels média ~US$ 118/noite (indicativo, não convertido); o snapshot Agoda específico do Makai retornou 0 hotéis para 12–16/02/2027. A diária cadastrada é o piso do guia. ATENÇÃO: a taxa obrigatória de all inclusive de R$ 300/adulto/dia (R$ 150/criança) publicada pela AFVC é do formato timeshare — NÃO confundir com a diária de hotelaria; confirmar o que cada canal inclui. A nota é a da ficha do local (4,2/5 em 1.623 avaliações, convertida). Coordenada da ficha." },
  ],
  sac: [
    { nome: "Pousada Rota 101", tipo: "Pousada · Estância", diaria: 140, nota: null, aval: null, fonteNota: "Agoda (sem avaliações)", endereco: "Povoado Dizilena, 29, Estância/SE", lat: -11.222043, lon: -37.431953, pq: "Econômica. Diária de R$ 140,00/noite (Agoda, 12–16/02/2027). Sem nota no snapshot (0 avaliações). Telefone e site não encontrados nesta coleta. Coordenada da ficha Agoda." },
    { nome: "Pousada Mares em Sergipe", tipo: "Pousada · Praia do Saco, Estância", diaria: 397.41, nota: null, aval: 590, fonteNota: "Agoda (nota não exibida no snapshot)", endereco: "Av. Conselheiro Carlos Pina, Loteamento Zeca de Lóia, Praia do Saco, Estância/SE", lat: -11.40969, lon: -37.31707, pq: "Diária de R$ 397,41/noite (Agoda, 12–16/02/2027). O snapshot registra 590 avaliações, mas a nota não foi exibida no extrato — não estimar. Telefone e site não encontrados nesta coleta. Coordenada da ficha Agoda." },
    { nome: "Vila dos Ventos – EcoPousada", tipo: "Ecopousada · Praia do Saco, Estância", diaria: 370.5, nota: 9.4, aval: 33, fonteNota: "Agoda", endereco: "Rua Conselheiro Carlos Pinna de Assis, 85, Praia do Saco, Estância/SE", lat: -11.404089, lon: -37.316189, pq: "Diária de R$ 370,50/noite (Agoda, 12–16/02/2027). Telefone e site não encontrados nesta coleta. Coordenada da ficha Agoda." },
  ],
  scr: [
    { nome: "Pousada Momentos", tipo: "Pousada · Centro Histórico, São Cristóvão", diaria: null, nota: 10.0, aval: 3, fonteNota: "Google/Places (ficha do local, escala 0–5 convertida)", tel: "+55 79 99850-3714", endereco: "Centro Histórico, São Cristóvão/SE (rua não exibida na ficha)", lat: -10.940758, lon: -37.123093, pq: "Sem diária publicada nas fontes consultadas em 12/12/2026 — a confirmar com a casa. Nota 5,0/5 em apenas 3 avaliações (convertida) — amostra mínima, tratar com cautela; a ficha indica nível de preço \"caro\". O telefone é celular SEM rótulo de WhatsApp — não cadastrado como WhatsApp. São Cristóvão e Laranjeiras têm hospedagem escassa (o Agoda retornou 0 hotéis nos dois municípios): o padrão do destino é o bate-volta a partir de Aracaju. Coordenada da ficha de local." },
    { nome: "Reserva Boa Luz", tipo: "Hotel-fazenda/reserva · Laranjeiras", diaria: null, nota: null, aval: null, fonteNota: "não encontrado", site: "https://reservaboaluz.com.br", endereco: "Rodovia BR-235, km 16, Laranjeiras/SE", pq: "Ex-Hotel Fazenda Boa Luz, com 42 quartos. Diária de hospedagem NÃO publicada nas fontes consultadas em 12/12/2026 — a confirmar com a casa; o que há publicado é o day use a partir de R$ 60 pelo site oficial (ver passeios do destino). Telefone não encontrado nesta coleta. Fica a ~20,5 km do aeroporto de Aracaju e ~5,1 km do centro de Laranjeiras." },
  ],
};

export const SE_HOTELS_3: Record<string, SeedHotel[]> = {
  can: [
    { nome: "Xingó Parque Hotel & Resort", tipo: "Hotel/resort · Serra do Chapéu de Couro, Canindé de São Francisco", diaria: 609, nota: 8.5, aval: 770, fonteNota: "KAYAK", site: "https://xingoparquehotel.com.br", tel: "(79) 3346-1245", endereco: "Serra do Chapéu de Couro, S/N, Canindé de São Francisco/SE", lat: -9.645045, lon: -37.785711, pq: "Premium — o maior hotel da cidade (60 acomodações), em frente a Piranhas (AL). Diária pela fonte primária: R$ 1.218 por 2 diárias (≈ R$ 609/noite, mínimo de 2 diárias; Procon Aracaju, pesquisa de 13–14/01/2026, por telefone). O KAYAK exibe \"a partir de US$ 76/noite\" — valor em dólar, NÃO convertido; blog antigo citando R$ 297 está desatualizado. Telefones divergem entre fontes: (79) 3346-1245 (KAYAK) × 079 3346-1254 (hotel-ami) × +55 79 99979-2233 (ficha Places) — nenhum rotulado como WhatsApp. Expedia registra 8,6/10, sem nº exibido. Coordenada da ficha Places." },
    { nome: "Village Comfort Hotel", tipo: "Hotel 3★ · Centro, Canindé de São Francisco", diaria: 240, nota: 9.4, aval: 20, fonteNota: "Trip.com", tel: "+55 79 99932-6070", endereco: "Rua Manoel Alves Feitosa, 100, Centro, Canindé de São Francisco/SE", pq: "Econômica. Diária de R$ 240,00 (Procon Aracaju, pesquisa de 13–14/01/2026, por telefone). Hotel novo/moderno, 20 quartos. O telefone (Google Hotels) é celular SEM rótulo de WhatsApp — não cadastrado como WhatsApp. Uma FAQ agregada da Expedia cita 9,8/10 — fonte fraca, registrada com ressalva e não usada. Sem coordenada: a geocodificação do endereço publicado não retornou resultado confiável em 12/12/2026." },
    { nome: "Hotel Águas do Velho Chico", tipo: "Hotel/pousada · Av. Ananias Fernandes dos Santos, Canindé de São Francisco", diaria: null, nota: null, aval: null, fonteNota: "não encontrado", site: "https://aguasdovelhochico.com.br", tel: "(79) 3346-2425", endereco: "Avenida Ananias Fernandes dos Santos, Canindé de São Francisco/SE (número não exibido nas fontes)", pq: "Sem diária atual publicada — a confirmar com a casa. As tarifas da lista antiga de hospedagem (SGL R$ 125 / DBL R$ 165 / TPL R$ 205 / QDPL R$ 245, ~2016, de evento) são HISTÓRICAS e NÃO vigentes — não usar para classificar. ATENÇÃO: possível troca de nome/marca com o \"Hotel Águas de Xingó\" (Rodovia SE-206, tel. 3346-1200) — endereços e telefones diferentes; NÃO fundir sem confirmação direta (ficha separada nesta base). Site citado na lista antiga, não reconfirmado nesta coleta." },
    { nome: "Hotel Águas de Xingó", tipo: "Hotel · Rodovia SE-206, Canindé de São Francisco", diaria: null, nota: null, aval: null, fonteNota: "não encontrado", tel: "(79) 3346-1200", endereco: "Rodovia SE-206, Canindé de São Francisco/SE, 49820-000", pq: "Registro separado do Hotel Águas do Velho Chico (Av. Ananias Fernandes, tel. 3346-2425): nomes parecidos, endereços e telefones diferentes — possível troca de nome/marca, a confirmar diretamente antes de qualquer fusão. Sem nota nem diária publicadas nas fontes consultadas em 12/12/2026 (fonte: hotel-ami)." },
    { nome: "Pousada e Restaurante Caçuá", tipo: "Pousada com restaurante, beira-rio · Prainha, Canindé de São Francisco", diaria: null, nota: 9.0, aval: 109, fonteNota: "Google/Places (ficha do local, escala 0–5 convertida)", tel: "+55 79 99876-4723", endereco: "Av. Beira Rio (Prainha), Canindé de São Francisco/SE", lat: -9.641924, lon: -37.784671, pq: "Sem diária publicada nas fontes consultadas em 12/12/2026 — a confirmar com a casa. A nota é a da ficha compartilhada com o restaurante (4,5/5 em 109 avaliações, convertida). Telefones antigos da lista de hospedagem divergem (79 99815-1077 / 79 98824-6216, \"Dona Lalá\") — vale o da ficha atual. A ficha aponta o Instagram @pousadacacua.xingo como site. Coordenada da ficha Places." },
    { nome: "Pousada Vitória", tipo: "Pousada · Av. Ananias Fernandes dos Santos, Canindé de São Francisco", diaria: null, nota: null, aval: null, fonteNota: "não encontrado", tel: "+55 79 98876-7070", endereco: "Av. Ananias Fernandes dos Santos, 1243, Canindé de São Francisco/SE", lat: -9.65562, lon: -37.789257, pq: "Sem diária nem nota publicadas nas fontes consultadas em 12/12/2026 — a confirmar com a casa. A página localizada é de agregador (hotelnf), não site próprio confirmado. Coordenada da ficha Places." },
    { nome: "Pousada Cecília", tipo: "Pousada · Av. Ananias Fernandes dos Santos, Canindé de São Francisco", diaria: null, nota: null, aval: null, fonteNota: "não encontrado", tel: "+55 79 99941-3898", endereco: "Av. Ananias Fernandes dos Santos, Canindé de São Francisco/SE (número não exibido)", lat: -9.655691, lon: -37.789191, pq: "Sem diária nem nota publicadas nas fontes consultadas em 12/12/2026 — a confirmar com a casa. Coordenada da ficha Places." },
    { nome: "Pousada & Flat Brandão", tipo: "Pousada/flat · Av. Otávio Fernandes de Souza, Canindé de São Francisco", diaria: null, nota: null, aval: null, fonteNota: "não encontrado", tel: "+55 79 99899-7161", endereco: "Av. Otávio Fernandes de Souza, 142, Canindé de São Francisco/SE", lat: -9.665962, lon: -37.791128, pq: "Sem diária nem nota publicadas nas fontes consultadas em 12/12/2026 — a confirmar com a casa. Coordenada da ficha Places." },
    { nome: "Pousada Caminho das Águas", tipo: "Pousada · Av. Ananias Fernandes dos Santos, Canindé de São Francisco", diaria: null, nota: null, aval: null, fonteNota: "não encontrado", tel: "+55 79 99822-6035", endereco: "Av. Ananias Fernandes dos Santos, 665, Canindé de São Francisco/SE", lat: -9.661331, lon: -37.791184, pq: "Sem diária nem nota publicadas nas fontes consultadas em 12/12/2026 — a confirmar com a casa. Coordenada da ficha Places." },
    { nome: "Pousada Paraíso da Serra", tipo: "Pousada, beira-rio · Av. Beira Rio, Canindé de São Francisco", diaria: null, nota: null, aval: null, fonteNota: "não encontrado", tel: "+55 79 99999-10056", endereco: "Avenida Beira Rio, Canindé de São Francisco/SE", lat: -9.642063, lon: -37.790072, pq: "Sem diária nem nota publicadas nas fontes consultadas em 12/12/2026 — a confirmar com a casa. ATENÇÃO: o telefone da ficha tem repetição incomum de dígitos — reconfirmar antes de usar. Coordenada da ficha Places." },
    { nome: "Pousada Pôr do Sol", tipo: "Pousada com restaurante/churrascaria · Av. Ananias Fernandes dos Santos, Canindé de São Francisco", diaria: null, nota: null, aval: null, fonteNota: "não encontrado", tel: "+55 79 99960-4820", endereco: "Av. Ananias Fernandes dos Santos, 1031, Canindé de São Francisco/SE", lat: -9.658222, lon: -37.790156, pq: "Sem diária nem nota publicadas nas fontes consultadas em 12/12/2026 — a confirmar com a casa. Coordenada da ficha Places." },
  ],
};

// ---------------------------------------------------------------------------
// Restaurants. rExt stays on the 0-5 scale of its source. In Aracaju the
// ratings come from Google local listings mirrored by aggregators (portal
// Setur/top-rated) — the TripAdvisor ratings of these houses were NOT
// captured in this sweep (see SE_PENDENCIAS). No official menu with prices
// was captured for ANY house of this base: every menu stays empty and each
// text says "cardápio a confirmar com a casa".
export const SE_ESTABLISHMENTS: Record<string, SeedEstab[]> = {
  aju: [
    { nome: "República dos Camarões", tipo: "Frutos do mar (especialidade: camarão) · Coroa do Meio, Aracaju", rExt: 4.6, nAval: 4000, fonteNota: "Google (ficha via portal Setur, nov/2026)", ticket: null, site: "https://republicadoscamaroes.com.br", tel: "+55 79 3255-3361", endereco: "Av. Santos Dumont, 1750, Coroa do Meio, Aracaju/SE", lat: -10.973532, lon: -37.037851, pq: "Casa de ~30 pratos de camarão (moqueca, risoto, estrogonofe, à parmegiana) em frente à Feira do Turista. Divergência de agregação registrada: outra ficha de local exibe 4,4/5 em 1.051 avaliações; a nota do TripAdvisor não foi capturada nesta coleta. Horários da ficha: dom 11h30–21h; seg–sex 11h30–16h e 18h–23h; sáb 11h30–23h30. Cardápio a confirmar com a casa: nenhum preço publicado foi capturado. Coordenada da ficha." },
    { nome: "Casa de Forró Cariri", tipo: "Sergipana + forró ao vivo · Atalaia (Passarela do Caranguejo), Aracaju", rExt: null, nAval: null, fonteNota: null, ticket: null, tel: "+55 79 3243-1379", endereco: "Av. Santos Dumont, 1870, Atalaia, Aracaju/SE", pq: "Forró pé-de-serra ao vivo todas as noites a partir das 19h (guia grupodicas registra seg–dom 10h–3h). A nota de ficha NÃO foi capturada nesta coleta — não estimar; completar antes de uso comercial. A faixa de R$ 70–120/pessoa é de guia (grupodicas, 12/12/2026), NÃO é cardápio — cardápio a confirmar com a casa. Sem coordenada confiável nesta coleta." },
    { nome: "Pitú com Pirão da Eliane", tipo: "Frutos do mar regional · Aracaju (endereço a confirmar)", rExt: 4.5, nAval: 3388, fonteNota: "Google (ficha via portal Setur, nov/2026)", ticket: null, endereco: "Passarela do Caranguejo, Atalaia, Aracaju/SE (endereço atual a confirmar — ver texto)", pq: "ATENÇÃO: o endereço DIVERGE entre as fontes — guias recentes (dez/2026) situam a casa na Passarela do Caranguejo/Atalaia, mas ela é historicamente conhecida na Barra dos Coqueiros. Confirmar o endereço atual antes de qualquer uso; por isso a casa está SEM coordenada e fora da busca por raio. Contato não encontrado nesta coleta. A faixa de R$ 80–120/pessoa é de guia (grupodicas) — cardápio a confirmar com a casa." },
    { nome: "Carne de Sol do Ramiro", tipo: "Regional (carne de sol) · 13 de Julho, Aracaju", rExt: 4.6, nAval: 2819, fonteNota: "Google (ficha via portal Setur, nov/2026)", ticket: null, tel: "+55 79 3246-1007", endereco: "Av. Gov. Paulo Barreto de Menezes, 1250, 13 de Julho, Aracaju/SE", lat: -10.9370164, lon: -37.0523666, pq: "Cardápio a confirmar com a casa: nenhum preço publicado foi capturado. Coordenada aproximada, geocodificada em 12/12/2026: o POI da casa no OpenStreetMap fica na Rua José Faro de Menezes (bairro Garcia/Jardins) — confirmar o endereço exato com a casa." },
    { nome: "Camarada Camarão", tipo: "Frutos do mar (rede) · Coroa do Meio, Aracaju", rExt: 4.7, nAval: 5640, fonteNota: "Google (ficha via portal Setur, nov/2026)", ticket: null, endereco: "Rua Delmiro Gouveia, 400, Coroa do Meio, Aracaju/SE", pq: "A maior nota entre as casas de grande volume desta leva. Telefone não encontrado nesta coleta. A faixa de R$ 70–120/pessoa é de guia (grupodicas) — cardápio a confirmar com a casa. Sem coordenada confiável nesta coleta." },
    { nome: "Sal e Brasa Aracaju", tipo: "Churrascaria (rodízio) · Coroa do Meio, Aracaju", rExt: 4.6, nAval: 12892, fonteNota: "Google (ficha via portal Setur, nov/2026)", ticket: null, endereco: "Av. Santos Dumont, 75, Coroa do Meio, Aracaju/SE", lat: -10.974144, lon: -37.037577, pq: "O maior volume de avaliações da leva (12.892). Telefone não encontrado nesta coleta. Cardápio a confirmar com a casa. Coordenada do Wikivoyage (atualizado em ago/2022) — verificar antes de uso fino na busca por raio." },
    { nome: "Restaurante Caçarola", tipo: "Regional (dentro do Mercado Municipal) · Centro, Aracaju", rExt: 4.5, nAval: 2452, fonteNota: "Google (ficha via portal Setur, nov/2026)", ticket: null, tel: "+55 79 99831-9656", endereco: "Av. Ivo do Prado, 532, Centro, Aracaju/SE (interior do Mercado Municipal Antônio Franco)", pq: "Prato-assinatura citado pelos guias: \"Camarão de Cueca\". O telefone é celular SEM rótulo de WhatsApp na fonte — não cadastrado como WhatsApp. Cardápio a confirmar com a casa. Sem coordenada confiável nesta coleta." },
    { nome: "Duna Beach Club", tipo: "Beach club · Mosqueiro (Orla Pôr do Sol), Aracaju", rExt: 4.5, nAval: 6113, fonteNota: "Google (ficha via portal Setur, nov/2026)", ticket: null, endereco: "Mosqueiro, zona sul, Aracaju/SE (endereço exato não encontrado)", pq: "Endereço exato e contato NÃO encontrados nesta coleta — completar antes de uso comercial; sem coordenada. Cardápio e day use a confirmar com a casa." },
    { nome: "Bar e Restaurante Paraíso do Baixinho", tipo: "Bar de praia · Atalaia, Aracaju", rExt: 4.3, nAval: 8290, fonteNota: "Google (ficha via portal Setur, nov/2026)", ticket: null, endereco: "Orla de Atalaia, Aracaju/SE (endereço exato não encontrado)", pq: "Endereço exato e contato NÃO encontrados nesta coleta — completar antes de uso comercial; sem coordenada. Cardápio a confirmar com a casa." },
    { nome: "Laguna Bar e Restaurante", tipo: "Frutos do mar · Atalaia, Aracaju", rExt: null, nAval: null, fonteNota: null, ticket: null, tel: "+55 79 3303-5456", endereco: "Av. Santos Dumont, 751, Atalaia, Aracaju/SE", pq: "Citado pelo guia pedepix por caranguejo, isca de peixe e pastel de salmão. A nota de ficha NÃO foi capturada nesta coleta — não estimar. Cardápio a confirmar com a casa. Sem coordenada confiável nesta coleta." },
    { nome: "Carro de Bois", tipo: "Regional · Atalaia, Aracaju", rExt: null, nAval: null, fonteNota: null, ticket: null, endereco: "Rua Niceu Dantas, 1040, Atalaia, Aracaju/SE", lat: -10.996219, lon: -37.055034, pq: "A nota de ficha NÃO foi capturada nesta coleta — não estimar. O Wikivoyage (2022) o lista na faixa mais cara do guia — referência antiga, tratar com cautela. Telefone não encontrado. Cardápio a confirmar com a casa. Coordenada do Wikivoyage (ago/2022) — verificar." },
    { nome: "Rei da Sopa", tipo: "Bar e restaurante · Atalaia (Passarela do Caranguejo), Aracaju", rExt: null, nAval: null, fonteNota: null, ticket: null, tel: "+55 79 3021-2223", endereco: "Passarela do Caranguejo, Av. Santos Dumont, Atalaia, Aracaju/SE (quiosque, sem número)", pq: "Pedido citado pelo guia pedepix: creme de charque com macaxeira, casquinha de caranguejo e caldinhos. A nota de ficha NÃO foi capturada nesta coleta — não estimar. Cardápio a confirmar com a casa. Sem coordenada (quiosque sem número)." },
  ],
  can: [
    { nome: "Restaurante Karrancas", tipo: "Brasileira/regional (buffet) — cais do catamarã · Zona Rural, Canindé de São Francisco", rExt: 4.7, nAval: 53, fonteNota: "Google/Places, 12/12/2026", ticket: null, tel: "+55 79 99869-6428", endereco: "Praia Beira Rio 01, Zona Rural, Canindé de São Francisco/SE", lat: -9.617339, lon: -37.812828, pq: "É a base do passeio aos cânions (embarque/desembarque do catamarã da MF Tur), a ~12 km do centro. Buffet de almoço com divergência forte, registrada sem escolher: R$ 45 (Melhores Destinos) × R$ 80/pessoa, buffet livre ou à la carte (Xingotur, página de 2026) — confirmar com a casa antes de publicar valor; o almoço NÃO está incluído no ingresso do catamarã. Funcionamento da ficha: todos os dias, 8h30–17h. O telefone não é rotulado como WhatsApp. Coordenada da ficha Places." },
    { nome: "Restaurante Caçuá", tipo: "Regional/beira-rio (da Pousada Caçuá) · Prainha, Canindé de São Francisco", rExt: 4.5, nAval: 109, fonteNota: "Google/Places, 12/12/2026", ticket: null, tel: "+55 79 99876-4723", endereco: "Av. Beira Rio (Prainha), Canindé de São Francisco/SE", lat: -9.641924, lon: -37.784671, pq: "A nota é da ficha COMPARTILHADA com a pousada (4,5/5 em 109) — não separar restaurante de hospedagem nessa nota. Cardápio sob consulta: nenhum preço de prato publicado nas fontes consultadas em 12/12/2026. Coordenada da ficha Places." },
    { nome: "Restaurante Da Maria", tipo: "Brasileira caseira · Centro, Canindé de São Francisco", rExt: 4.4, nAval: 111, fonteNota: "Google (via Google Hotels), 12/12/2026", ticket: null, endereco: "Centro, Canindé de São Francisco/SE (endereço de rua não exibido; a ~3 min do Village Comfort Hotel)", pq: "Contato não encontrado nesta coleta. Cardápio a confirmar com a casa. Sem coordenada (sem endereço de rua publicado)." },
    { nome: "La Brasa Pizzaria", tipo: "Pizzaria · Centro, Canindé de São Francisco", rExt: 4.7, nAval: 67, fonteNota: "Google (via Google Hotels), 12/12/2026", ticket: null, endereco: "Centro, Canindé de São Francisco/SE (endereço de rua não exibido; a ~1 min do Village Comfort Hotel)", pq: "Contato não encontrado nesta coleta. Cardápio a confirmar com a casa. Sem coordenada (sem endereço de rua publicado)." },
    { nome: "Camarote da Cleidinha", tipo: "Restaurante · Centro, Canindé de São Francisco", rExt: 4.7, nAval: 58, fonteNota: "Google (via Google Hotels), 12/12/2026", ticket: null, endereco: "Centro, Canindé de São Francisco/SE (endereço de rua não exibido; a ~6 min do Village Comfort Hotel)", pq: "Contato não encontrado nesta coleta. Cardápio a confirmar com a casa. Sem coordenada (sem endereço de rua publicado)." },
    { nome: "Aconchego do Matuto", tipo: "Familiar/regional · Zona rural, Canindé de São Francisco", rExt: null, nAval: null, fonteNota: null, ticket: null, tel: "+55 79 99644-7530", endereco: "Zona rural, Canindé de São Francisco/SE (endereço de rua não exibido)", lat: -9.609261, lon: -37.881504, pq: "Fica a ~10 km a oeste do centro, no sentido do rio/Vale dos Mestres — confirmar o acesso antes de indicar. A nota não foi exibida no trecho consultado — não inventar. Cardápio sob consulta. Coordenada da ficha Places." },
    { nome: "Bar e Restaurante do Arnaldo", tipo: "Bar/restaurante · Prainha Beira Rio, Canindé de São Francisco", rExt: null, nAval: null, fonteNota: null, ticket: null, tel: "+55 79 99949-2027", endereco: "Prainha Beira Rio, Canindé de São Francisco/SE", pq: "Ficha parcial (registro complementar da coleta): horário da ficha 8h30–17h30, todos os dias. ATENÇÃO: as coordenadas da ficha Places parecem deslocadas da sede — NÃO foram cadastradas; confirmar antes de uso na busca por raio. Nota não exibida. Cardápio a confirmar com a casa." },
    { nome: "Quiosque Zé Pereira", tipo: "Quiosque · Prainha, Canindé de São Francisco", rExt: null, nAval: null, fonteNota: null, ticket: null, tel: "+55 79 99945-8734", endereco: "Quiosque 04, Prainha, Canindé de São Francisco/SE", pq: "Ficha parcial (registro complementar da coleta): horário da ficha 8h–18h. Nota não exibida. Cardápio a confirmar com a casa. Sem coordenada confirmada." },
    { nome: "Restaurante Curituba", tipo: "Lanchonete/sucos · Centro, Canindé de São Francisco", rExt: null, nAval: null, fonteNota: null, ticket: null, tel: "+55 79 99968-5627", endereco: "Centro, Canindé de São Francisco/SE", pq: "Ficha parcial (registro complementar da coleta). ATENÇÃO: as coordenadas da ficha divergem do centro urbano — NÃO foram cadastradas. Nota não exibida. Cardápio a confirmar com a casa." },
  ],
};

// No Sergipe house has a published official menu with prices in this
// sweep — the record stays empty on purpose, exactly like the bases say.
export const SE_MENUS: Record<string, { estabNome: string; items: SeedMenuItem[] }[]> = {};

// ---------------------------------------------------------------------------
// Tours and attractions. Price only where published, with the source in
// "fonte"; preco null = sob consulta. Barra dos Coqueiros has no separate
// tour list in the bases (its product is the Makai resort itself and the
// day trips sold from Aracaju).
export const SE_TOURS: Record<string, SeedTour[]> = {
  aju: [
    { nome: "Crôa do Goré + Ilha dos Namorados (catamarã)", tipo: "Passeio de catamarã", preco: 110, precoTipo: "pessoa", duracao: "~5h (saídas ter–dom, ~9h–14h)", operadora: "Solares Catamarã", fonte: "O preço VARIA de R$ 80 a R$ 180 conforme a fonte, a operadora e o que inclui — nunca citar um número único sem dizer o que inclui: R$ 110/adulto + R$ 10 de couvert artístico, só o catamarã direto no local (Melhores Destinos, guia atualizado em 10/12/2026 — é o valor cadastrado); R$ 130 + R$ 10 de couvert (guiadearacaju.com e passeioemaracaju.com, 12/12/2026); R$ 80 só o barco (Luck Receptivo, levantamento dez/2026); R$ 159 com transfer (Azul do Mar); R$ 180 pacote completo com transfer e guia (Guia de Aracaju). Crianças: grátis até 4/5 anos e meia entre 5/6 e 9 anos — as fontes divergem no corte. Lancha avulsa diverge forte (~R$ 70 × ~R$ 25 em fonte antiga) — não usar sem revalidar.", pq: "O passeio-assinatura de Aracaju: banco de areia no Rio Vaza-Barris que some e aparece com a maré, com parada na Ilha dos Namorados. Saída da Orla Pôr do Sol, no Mosqueiro. A operadora atual no local é a Solares Catamarã; os contatos antigos da marca \"Catamarã Croa do Goré\" ((79) 9955-3620, contato@croadogore.com.br) aparecem em guias velhos — confirmar o canal oficial antes de divulgar. NÃO há foto verificada da Crôa do Goré no Wikimedia Commons (pendência de coleta)." },
    { nome: "Praia do Saco + Lagoa dos Tambaquis (combo de receptivo)", tipo: "Day tour de praia e lagoa", preco: 100, precoTipo: "pessoa", duracao: "Dia inteiro (saída ~7h15, retorno ~17h)", operadora: "Ian Turismo / Alisson Turismo / TopTur", fonte: "R$ 100/pessoa com transporte ida e volta (Ian Turismo e Alisson Turismo, sites das operadoras, consulta em 12/12/2026); TopTur citado a R$ 100–110 em guias mais antigos. Crianças 0–4 grátis; 5–9 pagam 50%. NÃO incluídos: entrada da Lagoa dos Tambaquis (R$ 20, no local) e o buggy na Praia do Saco (~R$ 250/veículo até 4 pessoas).", pq: "O combo clássico do litoral sul: a Praia do Saco (Estância, na divisa com a Bahia) e o banho com os tambaquis mansos da lagoa, com saída dos hotéis da Atalaia." },
    { nome: "Oceanário de Aracaju — Projeto Tamar", tipo: "Oceanário/centro de visitantes", preco: 44, precoTipo: "entrada", operadora: "Fundação Projeto Tamar", tel: "(79) 3243-3214", fonte: "Preço VIGENTE (fontes de 2026, incl. Fundação Projeto Tamar via guias): R$ 44 inteira · R$ 22 meia · Combo Família R$ 110; grátis para menores de 5 anos e pessoas com deficiência. Guias antigos com R$ 32/R$ 16 (e família R$ 80) estão SUPERADOS — não usar.", pq: "Tartarugas marinhas e a vida do São Francisco e do litoral sergipano, na Av. Santos Dumont, 1010, Atalaia. Ter–dom, 10h–17h (algumas fontes dizem até 18h)." },
    { nome: "Museu da Gente Sergipana Gov. Marcelo Déda", tipo: "Museu interativo", preco: null, precoTipo: "entrada", operadora: "Museu da Gente Sergipana (Instituto Banese)", tel: "(79) 3218-1551", fonte: "PREÇO NÃO CONFIRMADO — não afirmar nenhum valor: guias antigos registram gratuidade; o guia Viaje na Viagem (consultado em 12/12/2026) cita \"R$ 30, meia R$ 15\" em trecho cuja atribuição a esta atração é ambígua. Confirmar no canal oficial antes de divulgar. Horários também divergem (ficha: ter–dom 10h–15h; guia: 10h–16h, última entrada às 15h).", pq: "O museu interativo da cultura sergipana, na Av. Ivo do Prado, 398, Centro — um dos melhores museus do Nordeste, à beira do Rio Sergipe." },
    { nome: "São Cristóvão histórico (bate-volta)", tipo: "Day tour histórico", preco: 100, precoTipo: "pessoa", duracao: "4–5h porta a porta (há formato de ~7h)", fonte: "Passeio compartilhado a partir de Aracaju: R$ 100–170/pessoa (lorenzigo.com, 2026) — o valor cadastrado é o piso da faixa. A Civitatis cota a partir de US$ 32,73/pessoa (em dólar, não convertido). Tarifas antigas da TopTur (documento de 2017) são referência histórica, não preço atual.", pq: "A quarta cidade mais antiga do Brasil, a ~25 km de Aracaju: a Praça São Francisco é Patrimônio Mundial UNESCO. Museus e igrejas do centro histórico fecham às segundas." },
    { nome: "Orla de Atalaia e Passarela do Caranguejo (passeio livre)", tipo: "Orla/passeio livre", preco: 0, precoTipo: "entrada", fonte: "Espaço público, gratuito (consulta em 12/12/2026). Referência de consumo: porções de caranguejo e frutos do mar na Passarela ~R$ 70–140 (Grupo Dicas via guias) — referência de guia, não tabela.", pq: "Os Arcos da Orla, a escultura do Caranguejo e o calçadão de 6 km da praia urbana de Aracaju — o retrato da cidade, de dia e à noite." },
    { nome: "Mangue Seco (bate-volta via Praia do Saco)", tipo: "Day tour de praia com travessia de barco", preco: 150, precoTipo: "pessoa", operadora: "Operadoras do combo Praia do Saco / Farol Tur", fonte: "Pacote com travessia de barco ~R$ 150/pessoa (operadoras do combo Praia do Saco, 2026); a Farol Tur vende \"Mangue Seco\" a R$ 180 (site da operadora, consulta em 12/12/2026) — produtos diferentes, registrados os dois.", pq: "A vila de Jorge Amado/Tieta fica em Jandaíra (BA), na divisa — mas o acesso turístico é pela Praia do Saco (SE), cruzando o Rio Real de barco." },
    { nome: "Mercados Municipais Antônio Franco e Thales Ferraz", tipo: "Mercado de artesanato e comidas típicas", preco: 0, precoTipo: "entrada", fonte: "Entrada gratuita (espaço público, consulta em 12/12/2026); consumo conforme cada banca — sem tabela publicada capturada.", pq: "Artesanato, rendas, castanha, queijos e comidas típicas no Centro de Aracaju. O Restaurante Caçarola fica dentro do Antônio Franco — emende os dois." },
    { nome: "Cânion de Xingó saindo de Aracaju (Farol Tur)", tipo: "Day tour de receptivo", preco: 165, precoTipo: "pessoa", duracao: "Dia inteiro", operadora: "Farol Tur", site: "https://faroltur.com.br", tel: "+55 79 99840-0620", fonte: "R$ 165 no site da Farol Tur (consulta em 12/12/2026). Outras agências vendem o pacote Aracaju→Xingó (transporte + catamarã + guia) entre R$ 245 e R$ 376 (Luck R$ 245; Aracaju Viagens R$ 265; Real Turismo R$ 280; BravoTur/Valtur R$ 300; Azul do Mar R$ 350; Civitatis R$ 376 — levantamento de dez/2026) — produtos e inclusões diferentes; confirmar o que cada um inclui. O celular da operadora não é rotulado como WhatsApp na fonte. A Farol Tur fica na Av. Santos Dumont, 273, Atalaia (mesmo endereço do Via Mar Praia Hotel) e tem ficha 4,9/5 (38 avaliações).", pq: "Para quem está em Aracaju e quer o Xingó sem dormir em Canindé: o catamarã em si está na ficha do destino Canindé/Xingó." },
    { nome: "Parque dos Falcões (Itabaiana)", tipo: "Centro de falcoaria/visita guiada", preco: 160, precoTipo: "pessoa", operadora: "Farol Tur", site: "https://faroltur.com.br", tel: "+55 79 99840-0620", fonte: "R$ 160 no site da Farol Tur (consulta em 12/12/2026). O celular da operadora não é rotulado como WhatsApp na fonte.", pq: "Centro de preservação e voo de aves de rapina em Itabaiana, a ~55 km de Aracaju — programa diferente de tudo no litoral." },
    { nome: "Rota do Cangaço saindo de Aracaju (Farol Tur)", tipo: "Day tour histórico", preco: 320, precoTipo: "pessoa", operadora: "Farol Tur", site: "https://faroltur.com.br", tel: "+55 79 99840-0620", fonte: "R$ 320 no site da Farol Tur (consulta em 12/12/2026). O celular da operadora não é rotulado como WhatsApp na fonte.", pq: "O produto com saída de Aracaju para a Grota do Angico — o atrativo tem ficha própria no destino Canindé/Xingó, com o acesso pelo lado sergipano." },
  ],
  sac: [
    { nome: "Lagoa dos Tambaquis", tipo: "Lagoa/banho com peixes", preco: 20, precoTipo: "entrada", tel: "(79) 99963-4354", fonte: "Entrada básica R$ 20 (operadoras, 2026), paga no local. Pacotes de day use divergem: R$ 75–95 (passeioemaracaju, 2026, faixas Bronze/Prata) × R$ 50/70 (360meridianos, fonte mais antiga) — divergência registrada. O telefone é celular SEM rótulo de WhatsApp na fonte.", pq: "Banho numa lagoa de água escura cercada de coqueiros, alimentando os tambaquis mansos que vêm à mão. Rodovia Airton Sena, 1185, Estância; 9h–17h (algumas fontes dizem 8h–17h). Entra também no combo de receptivo a partir de Aracaju." },
    { nome: "Buggy nas dunas da Praia do Saco", tipo: "Passeio de buggy", preco: 250, precoTipo: "veiculo", fonte: "Buggy na Praia do Saco ~R$ 250/veículo (até 4 pessoas) pela Alisson Turismo; faixa de R$ 250–300 em outra fonte (FindTourGuide) — consulta em 12/12/2026. Confirmar o que está incluído (o combo de receptivo cobra o buggy à parte).", pq: "As dunas e lagoas do litoral sul de Estância, entre a Praia do Saco e a divisa com a Bahia." },
  ],
  scr: [
    { nome: "Praça São Francisco e Centro Histórico de São Cristóvão", tipo: "Centro histórico (Patrimônio UNESCO)", preco: 0, precoTipo: "entrada", fonte: "Espaço público, gratuito (consulta em 12/12/2026); os museus do centro têm ingressos próprios, não capturados nesta coleta. O bate-volta guiado a partir de Aracaju está na ficha de passeios de Aracaju.", pq: "A quarta cidade mais antiga do Brasil: a Praça São Francisco, com o conjunto franciscano, é Patrimônio Mundial UNESCO. Museus fecham às segundas. A ~25 km de Aracaju." },
    { nome: "Centro Histórico de Laranjeiras", tipo: "Centro histórico", preco: 0, precoTipo: "entrada", fonte: "Espaço público, gratuito (consulta em 12/12/2026).", pq: "Casarões e igrejas do ciclo da cana-de-açúcar no Vale do Cotinguiba. Em Laranjeiras praticamente não há onde dormir para turistas — o padrão consolidado é o bate-volta a partir de Aracaju." },
    { nome: "Reserva Boa Luz — day use", tipo: "Day use em hotel-fazenda", preco: 60, precoTipo: "entrada", operadora: "Reserva Boa Luz", site: "https://reservaboaluz.com.br", fonte: "Day use a partir de R$ 60, com compra antecipada pelo site oficial (via guia tripetravel, 2026). A diária de hospedagem não foi publicada nas fontes consultadas — ver a ficha de hospedagem do destino.", pq: "Natureza e lazer na BR-235, km 16, em Laranjeiras, a ~20,5 km do aeroporto de Aracaju — o antigo Hotel Fazenda Boa Luz." },
  ],
  can: [
    { nome: "Catamarã pelos Cânions do Xingó — MF Tur", tipo: "Passeio de catamarã", preco: 150, precoTipo: "pessoa", duracao: "~3h de navegação (saída principal 11h30; extras em alta temporada)", operadora: "MF Tur", site: "https://passeiosmftur.com.br", whats: "5579999721320", tel: "(79) 3346-1184", email: "reservas@mturxingo.com.br", fonte: "Preço com divergência registrada, sem escolher lado: R$ 150/adulto (10+ anos; 5–9 meia; 0–4 grátis no colo) — BigViagem (verificado em 30/11/2026), Xingotur e demais operadoras locais × R$ 135/pessoa — Melhores Destinos (guia, sem data fechada no trecho). O valor cadastrado é o da maioria das operadoras. Pacote saindo de Aracaju (transporte + catamarã + guia): R$ 245–376 conforme a agência; a Xingotur vende o pacote próprio a R$ 300/pessoa (saída 6h30, retorno ~20h) e só o ingresso a R$ 150 — WhatsApp da Xingotur (79) 99650-0731, com rótulo explícito na fonte. O WhatsApp cadastrado é o da MF Tur, (79) 99972-1320, com rótulo explícito \"WhatsApp\" na fonte. O e-mail é de fonte antiga — reconfirmar. A Xingotur afirma porto e catamarãs acessíveis a cadeirantes (Porto de Brogodó) — declaração da operadora.", pq: "O embarque principal é em CANINDÉ (SE), no Restaurante Karrancas — não em Piranhas. Navegação pelo lago da UHE Xingó entre paredões de até ~50 m (o cânion é citado como o 5º maior cânion navegável do mundo): 1h de ida, 1h de banho no Paraíso do Talhado e 1h de volta, passando por Morro dos Macacos, Pedra do Gavião e Pedra do Japonês. Almoço no Karrancas e a canoa da Gruta do Talhado NÃO estão incluídos." },
    { nome: "Canoa à Gruta do Talhado", tipo: "Passeio de canoa (extra do catamarã)", preco: 30, precoTipo: "pessoa", duracao: "15–25 min", fonte: "R$ 30/pessoa, em dinheiro, pago direto ao canoeiro (BigViagem/Xingotur, 2026) × R$ 20/pessoa (Melhores Destinos) — divergência registrada. Não incluído no ingresso do catamarã.", pq: "Durante a parada de banho do catamarã, os canoeiros locais levam pequenos grupos pelo corredor estreito de paredões avermelhados onde o catamarã não entra — o cartão-postal do Xingó." },
    { nome: "Lancha privativa pelos cânions", tipo: "Passeio de lancha privativa", preco: 400, precoTipo: "veiculo", fonte: "Faixa de R$ 400–800 por embarcação, conforme grupo e duração (operadoras locais, via guias recentes, consulta em 12/12/2026) — o valor cadastrado é o piso da faixa; confirmar composição, duração e ponto de embarque com cada operador antes de vender.", pq: "A versão privativa do passeio aos cânions: embarcação menor, roteiro mais flexível e menos gente que o catamarã, partindo de pontos de Canindé." },
    { nome: "Museu de Arqueologia de Xingó (MAX/UFS)", tipo: "Museu arqueológico", preco: 5, precoTipo: "entrada", operadora: "Universidade Federal de Sergipe (UFS)", fonte: "Ingresso com divergência registrada: R$ 5,00 inteira no cadastro oficial MuseusBr/gov.br (estudantes de escola pública R$ 2,00; de escola particular R$ 2,50; professores e guias acompanhando grupos isentos) × R$ 15 em blog de viagem. Horários também divergem: MuseusBr ter–sáb 8h30–17h e dom 8h30–16h × guias recentes qua–dom 8h30–16h30 — confirmar no dia. Telefone/site atuais não encontrados nas fontes consultadas.", pq: "O acervo do salvamento arqueológico da UHE Xingó (1988–1997): ~50 mil peças e ~9.000 anos de ocupação humana no Baixo São Francisco, do Sítio Justino. Fica no trevo da usina, a ~7 km do centro de Canindé — visita de ~1h, no caminho do embarque." },
    { nome: "Visita à Usina Hidrelétrica de Xingó (Chesf)", tipo: "Visita guiada industrial", preco: 0, precoTipo: "entrada", operadora: "Eletrobras Chesf", site: "https://chesf.gov.br", fonte: "Versões registradas, sem escolher: fontes recentes (guia atualizado em 19/11/2026 e operadoras) dizem visita guiada GRATUITA com agendamento prévio; um guia de Canindé atribui o tour de ~4h ao Xingó Parque Hotel, com agendamento e grupo mínimo de 15 pessoas (preço não publicado); um relato de 2014 citava R$ 40/carro — HISTÓRICO, não usar como preço atual; fonte secundária recente cita ~R$ 100/carro para tour privativo, sem confirmação oficial. O canal de agendamento específico não foi exibido nas fontes — confirmar antes.", pq: "A UHE Xingó (3.162 MW, em operação desde 1994) entre Canindé (SE) e Piranhas (AL): centro de recepção, mirantes da barragem (~140 m) e do vertedouro. Exige documento oficial com foto e calçado fechado (norma de segurança industrial)." },
    { nome: "Grota do Angico — pelo lado sergipano", tipo: "Trilha histórica (cangaço)", preco: null, precoTipo: "pessoa", duracao: "~4h", tel: "+55 79 98843-0590", fonte: "Preço NÃO encontrado nas fontes atuais consultadas em 12/12/2026 — sob consulta com a operadora. Formato das fontes: agendamento prévio e grupo mínimo de 15 pessoas, via operadoras locais como o Xingó Parque Hotel (guia de Canindé, bahia.ws); trilha sinalizada \"via Cangaço Eco Parque\".", pq: "A grota onde Lampião, Maria Bonita e parte do bando foram mortos em 28/07/1938 fica em Poço Redondo (SE), em frente à região de Canindé — a ficha do atrativo a atribui a Canindé (divergência de atribuição municipal registrada). A Rota do Cangaço que sai de Piranhas (AL) já está na base de Alagoas; aqui entra só o acesso pelo lado sergipano, sem duplicar. Calçado fechado e guia local recomendados." },
    { nome: "Vale dos Mestres", tipo: "Sítio arqueológico e plataforma no rio", preco: null, precoTipo: "pessoa", tel: "+55 79 99832-7913", operadora: "LM TUR", fonte: "Preço NÃO encontrado nas fontes consultadas em 12/12/2026 — sob consulta. A operadora LM TUR consta na Av. Prefeito Elio Marques de Alencar, 240, Canindé, com telefone de DDD 82 na ficha (+55 82 98701-5295) — divergência a confirmar; funcionamento exibido 8h–16h.", pq: "⚠️ NÃO VENDER SEM RECONFIRMAR: a ficha Places do atrativo indica \"possivelmente temporariamente fechado\". Área de pinturas e gravuras rupestres com plataforma de banho no São Francisco, a oeste de Canindé. Sem foto com licença livre localizada no Commons." },
  ],
};

// Owner-area pendencies for Sergipe (collection gaps to close before
// commercial outreach — nothing here is shown to clients).
export const SE_PENDENCIAS: string[] = [
  "Sergipe — EXCLUÍDO por troca de marca (NÃO cadastrar): Radisson Hotel Aracaju — a ficha consta \"Permanently Closed\"; o imóvel opera como Vidam Hotel Aracaju – Transamerica Collection (ficha cadastrada). Guias ainda vendem \"Radisson\" com preço antigo (R$ 378) — desatualizado. Telefone histórico da era Radisson (+55 79 3711-3300) só como histórico. Porto Praia Hotel aparece em listagens da Barra dos Coqueiros, mas fica em Aracaju — não duplicar.",
  "Sergipe — Barra dos Coqueiros (meta de 6–8 fichas NÃO atingida — fato de mercado, não preenchido com estimativa): só o Makai Resort tem ficha completa. Completar as 5 pousadas nomeadas nas listagens (Restaurante & Pousada Irineus, Pousada Vila Sergipana, Pousada Chalés Encantos da Ilha, Hotel Residencial Cristina, Pousada Villa Grécia) com endereço, telefone, nota com volume e diária publicada. O destino entrou SEM foto de capa verificada nas bases coletadas — coletar foto real creditada da Ilha de Santa Luzia/Barra antes de promover o destino.",
  "Sergipe — São Cristóvão/Laranjeiras (meta de 4–6 fichas NÃO atingida — o Agoda retornou 0 hotéis nos dois municípios e o padrão é bate-volta de Aracaju): confirmar se há qualquer outra hospedagem cadastrável além de Pousada Momentos e Reserva Boa Luz; endereço de rua da Pousada Momentos; telefone e diária de hospedagem da Reserva Boa Luz. Conferir o aspecto da foto da Praça São Francisco (o arquivo 2017-7981 consta em categoria de fotos em preto e branco no Commons) antes de usá-la como capa colorida; a variante 2017-5160 não teve metadados abertos na coleta.",
  "Sergipe — diárias NÃO publicadas (entraram sem preço, \"a confirmar com a casa\"): 9 hotéis da lista principal de Aracaju (Del Mar, Hotel da Costa, Jatobá, NB Hotéis, Hotel Pousada do Sol, San Manuel, Arcus, ibis em R$ e Hotel Pousada do Farol) e 8 das 10 hospedagens de Canindé (só Village Comfort, Procon jan/2026, e Xingó Parque, Procon/KAYAK, têm preço atual). Buscar no canal oficial de cada casa ou registrar definitivamente \"a confirmar\". Em Canindé, a lista antiga de pousadas do documento ABAR (~2016) — Hotel Canindé, China Hotel, Solares, Rekinty, Da Serra, Vivenda, Nova Vida, Princesinha, Bom Sossego, São Francisco, Mandacaru — NÃO foi verificada quanto à existência/operação atual: não cadastrar sem reconfirmar uma a uma. Pousada e Restaurante Paraíso das Águas (estrada rural de Canindé, ficha de restaurante) ficou FORA da hospedagem: confirmar se hospeda antes de cadastrar.",
  "Sergipe — telefones NÃO encontrados: Del Mar, Hotel da Costa, Jatobá, Arcus, NB Hotéis, San Manuel, Hotel Pousada do Farol, Camarada Camarão, Sal e Brasa, Duna Beach Club, Paraíso do Baixinho, Carro de Bois, Pitú com Pirão da Eliane, Reserva Boa Luz, as 3 pousadas de Estância e o Real Classic Hotel (citado em guia com Booking 8,1, sem endereço capturado — nem entrou nas menções). WhatsApp: NENHUM número da leva de Aracaju foi confirmado com rótulo explícito — todos os celulares estão \"não confirmado\" e só viram botão de WhatsApp após confirmação na fonte oficial de cada casa. Exceções com rótulo, já cadastradas: MF Tur (79) 99972-1320 e Xingotur (79) 99650-0731 (operadoras de passeio do Xingó).",
  "Sergipe — restaurantes: as notas do TripAdvisor NÃO foram capturadas nesta coleta (as registradas são de ficha Google via agregadores) — coletar antes de calcular a Nota AXIS definitiva. Cardápios oficiais com preços: NENHUM capturado (todos \"a confirmar com a casa\"). Endereço atual do Pitú com Pirão da Eliane (divergência Passarela do Caranguejo/Atalaia × Barra dos Coqueiros) — a casa está sem coordenada e fora da busca por raio até confirmar. Endereços exatos de Duna Beach Club e Paraíso do Baixinho; notas de ficha de Cariri, Laguna, Carro de Bois e Rei da Sopa. Menções sem ficha (Matuto Comidas Nordestinas — Google 4,5/5 em 620 —, Seu Sergipe Bistrô, Terra Tupi, Mangará, Muratto, La Vecchia, Staleiro 79, Parati Beach Club, Tototó) aguardam coleta completa.",
  "Sergipe — Museu da Gente Sergipana: confirmar no canal oficial se há cobrança de ingresso (gratuidade × R$ 30/meia R$ 15 em trecho ambíguo de guia) e o horário vigente (ficha 10h–15h × guia 10h–16h). Crôa do Goré: confirmar operadora/canal oficial vigente (Solares Catamarã × marca antiga \"Catamarã Croa do Goré\", com contatos antigos em guias) e a tabela atual com o que cada preço inclui (faixa coletada: R$ 80–180 + R$ 10 de couvert). FOTO verificada da Crôa do Goré NÃO existe no Wikimedia Commons (buscas em 12/12/2026 sem resultado aproveitável) — pendência de coleta fotográfica licenciada; não substituir por foto de outro lugar.",
  "Sergipe — coordenadas faltantes (geocodificação de 12/12/2026 via Nominatim a partir dos endereços publicados; as obtidas estão marcadas como aproximadas nas fichas): seguem SEM coordenada Hotel da Costa, Marezzi, Sandrin, Arcus e Village Comfort Hotel (Canindé), Hotel Águas do Velho Chico e os restaurantes Cariri, Camarada Camarão, Caçarola, Laguna, Rei da Sopa, Pitú, Duna Beach Club e Paraíso do Baixinho. As coordenadas de Sal e Brasa e Carro de Bois vêm do Wikivoyage (ago/2022) — verificar. As coordenadas das fichas do Bar do Arnaldo e do Restaurante Curituba (Canindé) parecem deslocadas e NÃO foram cadastradas. Obter via ficha Places/site oficial — nunca estimar.",
  "Sergipe — preços a revalidar em data fechada de baixa temporada (o snapshot Agoda é da janela de Carnaval, 12–16/02/2027): divergências Vidam (R$ 722,20 × R$ 659,14 na mesma janela; guias até R$ 1.500), Celi (R$ 433 × R$ 250 de guia), Aruanã (R$ 557 × R$ 272–315), Makai (R$ 560–700 × R$ 1.200–2.000), Xingó Parque (Procon ≈R$ 609/noite × KAYAK em US$), catamarã do Xingó (R$ 135 × R$ 150), buffet do Karrancas (R$ 45 × R$ 80), MAX (R$ 5 oficial × R$ 15 blog) e day use da Lagoa dos Tambaquis (R$ 20 entrada; pacotes R$ 50–95 divergentes). Quality Hotel Aracaju entrou com piso de faixa de guia (R$ 270–435), não snapshot — confirmar no canal oficial.",
  "Sergipe — Canindé/Xingó: confirmar se Hotel Águas do Velho Chico e Hotel Águas de Xingó são a mesma casa (troca de nome) ou duas — telefones e endereços divergem, fichas mantidas separadas. Vale dos Mestres: confirmar se está operando (ficha diz \"possivelmente temporariamente fechado\"), operadora vigente, preço e telefone correto (DDD 79 × 82). Grota do Angico (lado SE): preço atual, operadora ativa a partir de Canindé e ponto de saída vigente. Usina de Xingó: canal oficial de agendamento da visita e se há cobrança vigente. Telefone da Pousada Paraíso da Serra (+55 79 99999-10056) tem repetição incomum de dígitos — reconfirmar. Fotos da Grota do Angico e do Vale dos Mestres com licença livre: não encontradas no Commons.",
  "Sergipe — contexto de temporada (imprensa, nov/2026): racionamento de água anunciado na Grande Aracaju a partir de 16/11/2026 e cancelamento do Réveillon dos Sergipanos e do Verão Caju 2027 pela Prefeitura de Aracaju — verificar a situação na data de cada viagem antes de vender o destino para dez/2026–jan/2027.",
];
