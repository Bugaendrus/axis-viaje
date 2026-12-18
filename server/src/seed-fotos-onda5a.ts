// ── FOTOS — ONDA 5A (18/12/2026) ────────────────────────────────────────
// São Paulo (18 destinos): São Paulo capital, Santos, Guarujá, Ilhabela,
// Ubatuba, São Sebastião/Maresias, Praia Grande/Itanhaém, Campos do
// Jordão, Monte Verde, Santo Antônio do Pinhal/São Bento do Sapucaí,
// Holambra, Águas de Lindóia/Serra Negra, Brotas, Olímpia, Aparecida,
// São Roque, Ribeirão Preto e Campinas. 187 fichas (96 hospedagens, 38
// passeios, 53 estabelecimentos), 805 fotos.
// Fontes, na ordem da regra: (1) site oficial do estabelecimento/
// operador (679 fotos); (2) Wikimedia Commons com licença livre e
// crédito do autor (126 fotos). Instagram NÃO entrou nesta sub-onda
// (último recurso, reservado à continuação da onda 3); Google Places
// não é gravável. Nenhuma URL http:// e nenhuma de CDN de Instagram.
// ⚠️ Esta carga é SÓ MÍDIA: nenhuma ficha muda de nome, diária, nota
// ou qualquer outro campo. As divergências de fechamento/renomeação
// registradas na tabela de conferência (ex.: Villa Gourmet fechada;
// Hotel Portal das Videiras hoje Pousada das Videiras; Thermas Park
// Resort & Spa hoje Hot Beach Raízes; Black Stream/Stream Hotéis
// unificados) são decisão do proprietário e ficam FORA desta carga —
// as fotos entram sob os nomes atuais do catálogo.
// Quem aplica no banco vivo é a passagem guardada applyFotosOnda5aV1
// em actions.ts (marcador "fotos_onda5a_v1"), fill-only: só grava
// mediaJson onde a ficha está sem mídia. Este módulo também entra no
// merge do SEED (banco fresco).
// Conferência: tabela em ~/workspace/axis-travel/fotos-onda5a-work/
// (tabela_conferencia_onda5a.md; consolidado em results/consolidado.json).

import type { SeedMedia } from "./seed";

export const FOTOS_ONDA5A_HOTEL_MEDIA: Record<string, SeedMedia[]> = {
  "apa|Hotel Cathedral": [
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/986d48_383e1025432d402299c3b470ec9f27b3~mv2.jpg/v1/crop/x_1734,y_0,w_3523,h_3793/fill/w_301,h_325,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Hotel%20Cathedral%20%20(111).jpg",
      "credito": "Hotel Cathedral — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.hotelcatedral.com.br/",
      "alt": "Hotel Cathedral  () — Hotel Cathedral"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/986d48_d2a85006afd14bd6906ef8ac6196e00b~mv2.jpeg/v1/fill/w_765,h_355,q_90,enc_avif,quality_auto/986d48_d2a85006afd14bd6906ef8ac6196e00b~mv2.jpeg",
      "credito": "Hotel Cathedral — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.hotelcatedral.com.br/",
      "alt": "986d48 d2a85006afd14bd6906ef8ac6196e00b~mv2 — Hotel Cathedral"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/986d48_c4e2a42b97604c90abe3908e7afe8f7c~mv2.jpeg/v1/fill/w_765,h_355,q_90,enc_avif,quality_auto/986d48_c4e2a42b97604c90abe3908e7afe8f7c~mv2.jpeg",
      "credito": "Hotel Cathedral — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.hotelcatedral.com.br/",
      "alt": "986d48 c4e2a42b97604c90abe3908e7afe8f7c~mv2 — Hotel Cathedral"
    }
  ],
  "apa|Hotel Peregrinos": [
    {
      "kind": "foto",
      "url": "https://hotelperegrinos.com.br/wp-content/uploads/2022/03/hotel-peregrinos-excursao-romaria.jpg",
      "credito": "Hotel Peregrinos — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hotelperegrinos.com.br/",
      "alt": "Hotel peregrinos excursao romaria — Hotel Peregrinos"
    },
    {
      "kind": "foto",
      "url": "https://hotelperegrinos.com.br/wp-content/uploads/2022/03/hotel-peregrino-recordacao.jpg",
      "credito": "Hotel Peregrinos — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hotelperegrinos.com.br/",
      "alt": "Hotel peregrino recordacao — Hotel Peregrinos"
    },
    {
      "kind": "foto",
      "url": "https://hotelperegrinos.com.br/wp-content/uploads/2022/03/hotel-peregrinos-gastronomia-.jpg",
      "credito": "Hotel Peregrinos — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hotelperegrinos.com.br/",
      "alt": "Hotel peregrinos gastronomia — Hotel Peregrinos"
    },
    {
      "kind": "foto",
      "url": "https://hotelperegrinos.com.br/wp-content/uploads/2022/03/hotel-peregrinos-quarto-home-2-839x826-1.jpg",
      "credito": "Hotel Peregrinos — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hotelperegrinos.com.br/",
      "alt": "Hotel peregrinos quarto home 2 839x826 1 — Hotel Peregrinos"
    },
    {
      "kind": "foto",
      "url": "https://hotelperegrinos.com.br/wp-content/uploads/2022/03/hotel-peregrino-restaurante-2.jpg",
      "credito": "Hotel Peregrinos — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hotelperegrinos.com.br/",
      "alt": "Hotel peregrino restaurante 2 — Hotel Peregrinos"
    }
  ],
  "apa|Hotel Santo Graal": [
    {
      "kind": "foto",
      "url": "https://hotelsantograal.com.br/wp-content/uploads/2025/12/prmo.jpeg",
      "credito": "Hotel Santo Graal — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.hotelsantograal.com.br/",
      "alt": "Foto de Hotel Santo Graal (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://hotelsantograal.com.br/santo_graal_hotel_aparecida_natal.png",
      "credito": "Hotel Santo Graal — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.hotelsantograal.com.br/",
      "alt": "Santo graal hotel aparecida natal — Hotel Santo Graal"
    },
    {
      "kind": "foto",
      "url": "https://hotelsantograal.com.br/wp-content/uploads/2020/02/Luxo.jpg",
      "credito": "Hotel Santo Graal — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.hotelsantograal.com.br/",
      "alt": "Foto de Hotel Santo Graal (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://hotelsantograal.com.br/wp-content/uploads/2020/02/casal-exe-frente.jpg",
      "credito": "Hotel Santo Graal — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.hotelsantograal.com.br/",
      "alt": "Casal exe frente — Hotel Santo Graal"
    },
    {
      "kind": "foto",
      "url": "https://hotelsantograal.com.br/wp-content/uploads/2020/02/casal-standard-1.jpg",
      "credito": "Hotel Santo Graal — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.hotelsantograal.com.br/",
      "alt": "Casal standard 1 — Hotel Santo Graal"
    }
  ],
  "apa|Pousada do Bom Jesus": [
    {
      "kind": "foto",
      "url": "https://www.pousadadobomjesus.com/source/files/c/66/pousada-542757_600-315-0-0.jpg",
      "credito": "Pousada do Bom Jesus — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.pousadadobomjesus.com/",
      "alt": "Pousada    0 0 — Pousada do Bom Jesus"
    },
    {
      "kind": "foto",
      "url": "https://www.pousadadobomjesus.com/source/files/c/104/Area_Externa_-_vertical_-_POUSADA_1-718177_900-1600-0-0.jpg",
      "credito": "Pousada do Bom Jesus — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.pousadadobomjesus.com/",
      "alt": "Area Externa vertical POUSADA 1    0 0 — Pousada do Bom Jesus"
    },
    {
      "kind": "foto",
      "url": "https://www.pousadadobomjesus.com/source/files/c/115/IMG_3441-966865_3744-5616-0-0.jpg",
      "credito": "Pousada do Bom Jesus — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.pousadadobomjesus.com/",
      "alt": "IMG     0 0 — Pousada do Bom Jesus"
    },
    {
      "kind": "foto",
      "url": "https://www.pousadadobomjesus.com/source/files/c/103/Area_Externa_-_vertical_-_POUSADA_2-806436_900-1600-0-0.jpg",
      "credito": "Pousada do Bom Jesus — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.pousadadobomjesus.com/",
      "alt": "Area Externa vertical POUSADA 2    0 0 — Pousada do Bom Jesus"
    },
    {
      "kind": "foto",
      "url": "https://www.pousadadobomjesus.com/source/files/c/106/Area_Externa_-_vertical_-_POUSADA_3-111252_900-1600-0-0.jpg",
      "credito": "Pousada do Bom Jesus — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.pousadadobomjesus.com/",
      "alt": "Area Externa vertical POUSADA 3    0 0 — Pousada do Bom Jesus"
    }
  ],
  "apa|São Bento Palace Hotel": [
    {
      "kind": "foto",
      "url": "https://saobentopalacehotel.com.br/socialThumbnail.jpg",
      "credito": "São Bento Palace Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://saobentopalacehotel.com.br/",
      "alt": "SocialThumbnail — São Bento Palace Hotel"
    }
  ],
  "bro|Cassorova Resort / Cassorova Hotel Boutique": [
    {
      "kind": "foto",
      "url": "https://cassorova.com.br/og/cassorova-og-home.jpg",
      "credito": "Cassorova Resort / Cassorova Hotel Boutique — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.cassorova.com.br/",
      "alt": "Cassorova og home — Cassorova Resort / Cassorova Hotel Boutique"
    },
    {
      "kind": "foto",
      "url": "https://cassorova.com.br/images/2025/05/lazer-cassorova-resort-ecoturismo-brotas-12.jpg",
      "credito": "Cassorova Resort / Cassorova Hotel Boutique — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.cassorova.com.br/",
      "alt": "Lazer cassorova resort ecoturismo brotas — Cassorova Resort / Cassorova Hotel Boutique"
    },
    {
      "kind": "foto",
      "url": "https://cassorova.com.br/images/2026/03/bangalo-romance-cassorova-6.jpg",
      "credito": "Cassorova Resort / Cassorova Hotel Boutique — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.cassorova.com.br/",
      "alt": "Bangalo romance cassorova 6 — Cassorova Resort / Cassorova Hotel Boutique"
    },
    {
      "kind": "foto",
      "url": "https://cassorova.com.br/images/2026/03/bangalo-aconchego-cassorova-6.jpg",
      "credito": "Cassorova Resort / Cassorova Hotel Boutique — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.cassorova.com.br/",
      "alt": "Bangalo aconchego cassorova 6 — Cassorova Resort / Cassorova Hotel Boutique"
    },
    {
      "kind": "foto",
      "url": "https://cassorova.com.br/images/2026/10/cachoeira-cassorova-brotas.webp",
      "credito": "Cassorova Resort / Cassorova Hotel Boutique — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.cassorova.com.br/",
      "alt": "Cachoeira cassorova brotas — Cassorova Resort / Cassorova Hotel Boutique"
    }
  ],
  "bro|Hotel Fazenda Areia que Canta": [
    {
      "kind": "foto",
      "url": "https://areiaquecanta-storage.nyc3.cdn.digitaloceanspaces.com/media/slides/promocoes/geral.webp",
      "credito": "Hotel Fazenda Areia que Canta — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.areiaquecanta.com.br/",
      "alt": "Foto de Hotel Fazenda Areia que Canta (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://areiaquecanta-storage.nyc3.cdn.digitaloceanspaces.com/media/components/intro/intro-image-1.webp",
      "credito": "Hotel Fazenda Areia que Canta — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.areiaquecanta.com.br/",
      "alt": "Intro image 1 — Hotel Fazenda Areia que Canta"
    },
    {
      "kind": "foto",
      "url": "https://areiaquecanta-storage.nyc3.cdn.digitaloceanspaces.com/media/components/intro/intro-image-2.webp",
      "credito": "Hotel Fazenda Areia que Canta — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.areiaquecanta.com.br/",
      "alt": "Intro image 2 — Hotel Fazenda Areia que Canta"
    },
    {
      "kind": "foto",
      "url": "https://areiaquecanta-storage.nyc3.cdn.digitaloceanspaces.com/media/components/cards/card-image-1.webp",
      "credito": "Hotel Fazenda Areia que Canta — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.areiaquecanta.com.br/",
      "alt": "Card image 1 — Hotel Fazenda Areia que Canta"
    },
    {
      "kind": "foto",
      "url": "https://areiaquecanta-storage.nyc3.cdn.digitaloceanspaces.com/media/components/cards/card-image-2.webp",
      "credito": "Hotel Fazenda Areia que Canta — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.areiaquecanta.com.br/",
      "alt": "Card image 2 — Hotel Fazenda Areia que Canta"
    }
  ],
  "bro|Pousada Alvorada Brotas": [
    {
      "kind": "foto",
      "url": "https://www.pousadaalvorada.com.br/wp/wp-content/uploads/2017/08/pousada-alvorada-brotas-2-1920x746.jpg",
      "credito": "Pousada Alvorada Brotas — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.pousadaalvorada.com.br/",
      "alt": "Pousada alvorada brotas 2 1920x746 — Pousada Alvorada Brotas"
    },
    {
      "kind": "foto",
      "url": "https://www.pousadaalvorada.com.br/wp/wp-content/uploads/2017/08/acomodacoes-hotel-pousada-alvorada-brotas-48-1920x746.jpg",
      "credito": "Pousada Alvorada Brotas — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.pousadaalvorada.com.br/",
      "alt": "Acomodacoes hotel pousada alvorada brotas  1920x746 — Pousada Alvorada Brotas"
    },
    {
      "kind": "foto",
      "url": "https://www.pousadaalvorada.com.br/wp/wp-content/uploads/2017/08/acomodacoes-pousada-alvorada-brotas-7-576x376.jpg",
      "credito": "Pousada Alvorada Brotas — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.pousadaalvorada.com.br/",
      "alt": "Acomodacoes pousada alvorada brotas 7 576x376 — Pousada Alvorada Brotas"
    },
    {
      "kind": "foto",
      "url": "https://www.pousadaalvorada.com.br/wp/wp-content/uploads/2017/08/cafe-da-manha-pousada-alvorada-brotas-19-276x176.jpg",
      "credito": "Pousada Alvorada Brotas — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.pousadaalvorada.com.br/",
      "alt": "Cafe da manha pousada alvorada brotas  276x176 — Pousada Alvorada Brotas"
    },
    {
      "kind": "foto",
      "url": "https://www.pousadaalvorada.com.br/wp/wp-content/uploads/2017/08/estrutura-pousada-alvorada-brotas-15-276x176.jpg",
      "credito": "Pousada Alvorada Brotas — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.pousadaalvorada.com.br/",
      "alt": "Estrutura pousada alvorada brotas  276x176 — Pousada Alvorada Brotas"
    }
  ],
  "bro|Pousada das Nascentes": [
    {
      "kind": "foto",
      "url": "https://www.pousadadasnascentes.com.br/og/home.jpg",
      "credito": "Pousada das Nascentes — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.pousadadasnascentes.com.br/",
      "alt": "Foto de Pousada das Nascentes (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://www.pousadadasnascentes.com.br/fotos-hero/foto-05.webp",
      "credito": "Pousada das Nascentes — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.pousadadasnascentes.com.br/",
      "alt": "Foto de Pousada das Nascentes (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://www.pousadadasnascentes.com.br/fotos-suites/romantica/capa.webp",
      "credito": "Pousada das Nascentes — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.pousadadasnascentes.com.br/",
      "alt": "Foto de Pousada das Nascentes (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://www.pousadadasnascentes.com.br/fotos-suites/amarula/capa.webp",
      "credito": "Pousada das Nascentes — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.pousadadasnascentes.com.br/",
      "alt": "Foto de Pousada das Nascentes (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://www.pousadadasnascentes.com.br/fotos-suites/savana/capa.webp",
      "credito": "Pousada das Nascentes — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.pousadadasnascentes.com.br/",
      "alt": "Foto de Pousada das Nascentes (site oficial)"
    }
  ],
  "bro|Recanto Alvorada Eco Resort": [
    {
      "kind": "foto",
      "url": "https://recantoalvorada.com.br/wp-content/uploads/2022/08/15-de-novembro-no-recanto-alvorada.jpg",
      "credito": "Recanto Alvorada Eco Resort — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.recantoalvorada.com.br/",
      "alt": "De novembro no recanto alvorada — Recanto Alvorada Eco Resort"
    },
    {
      "kind": "foto",
      "url": "https://recantoalvorada.com.br/wp-content/uploads/2023/06/ra-1.png",
      "credito": "Recanto Alvorada Eco Resort — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.recantoalvorada.com.br/",
      "alt": "Foto de Recanto Alvorada Eco Resort (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://recantoalvorada.com.br/wp-content/uploads/2023/05/Travellers-Choice-2023-arte-chamada-2-300x300.png",
      "credito": "Recanto Alvorada Eco Resort — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.recantoalvorada.com.br/",
      "alt": "Travellers Choice  arte chamada 2 300x300 — Recanto Alvorada Eco Resort"
    },
    {
      "kind": "foto",
      "url": "https://recantoalvorada.com.br/wp-content/uploads/2025/07/Recanto-Alvorada-Eco-Resort-310-400x250.jpg",
      "credito": "Recanto Alvorada Eco Resort — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.recantoalvorada.com.br/",
      "alt": "Recanto Alvorada Eco Resort  400x250 — Recanto Alvorada Eco Resort"
    },
    {
      "kind": "foto",
      "url": "https://recantoalvorada.com.br/wp-content/uploads/2018/05/recanto-alvorada-eco-resort-brotas-20-400x250.jpg",
      "credito": "Recanto Alvorada Eco Resort — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.recantoalvorada.com.br/",
      "alt": "Recanto alvorada eco resort brotas  400x250 — Recanto Alvorada Eco Resort"
    }
  ],
  "bro|Vila Poção": [
    {
      "kind": "foto",
      "url": "https://pocaobrotas.com.br//wp-content/uploads/2020/08/Day-Use.jpg",
      "credito": "Vila Poção — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.pocaobrotas.com.br/",
      "alt": "Foto de Vila Poção (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://pocaobrotas.com.br/wp-content/uploads/2019/12/Pocao-Brotas-26-1024x683-449x300.jpg",
      "credito": "Vila Poção — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.pocaobrotas.com.br/",
      "alt": "Pocao Brotas  1024x683 449x300 — Vila Poção"
    },
    {
      "kind": "foto",
      "url": "https://pocaobrotas.com.br/wp-content/uploads/2019/12/Pocao-Brotas-26.jpg",
      "credito": "Vila Poção — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.pocaobrotas.com.br/",
      "alt": "Pocao Brotas — Vila Poção"
    },
    {
      "kind": "foto",
      "url": "https://pocaobrotas.com.br//wp-content/uploads/2020/07/Pocao-Brotas-116.jpg",
      "credito": "Vila Poção — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.pocaobrotas.com.br/",
      "alt": "Pocao Brotas — Vila Poção"
    },
    {
      "kind": "foto",
      "url": "https://pocaobrotas.com.br//wp-content/uploads/2020/07/Pocao-Brotas-253.jpg",
      "credito": "Vila Poção — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.pocaobrotas.com.br/",
      "alt": "Pocao Brotas — Vila Poção"
    }
  ],
  "cjo|Chalés Naturale": [
    {
      "kind": "foto",
      "url": "https://chalesnaturale.com.br/ws/media-library/ec48aadc8f834c63a11cd58d5d2a4392/chale1.png",
      "credito": "Chalés Naturale — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://chalesnaturale.com.br/",
      "alt": "Foto de Chalés Naturale (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://chalesnaturale.com.br/ws/resized-images/0bfc27ff170742ba9d71c4c2426c9d1f/cama1.png",
      "credito": "Chalés Naturale — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://chalesnaturale.com.br/",
      "alt": "Foto de Chalés Naturale (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://chalesnaturale.com.br/ws/media-library/413b3d5e2cbb44cc88d265e91d460322/oie.jpg",
      "credito": "Chalés Naturale — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://chalesnaturale.com.br/",
      "alt": "Foto de Chalés Naturale (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://chalesnaturale.com.br/ws/media-library/23d06456860e4f6791c5d06af83e7395/limpeza.png",
      "credito": "Chalés Naturale — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://chalesnaturale.com.br/",
      "alt": "Foto de Chalés Naturale (site oficial)"
    }
  ],
  "cjo|Hotel Solar d'Izabel": [
    {
      "kind": "foto",
      "url": "https://www.dizabel.com.br/dados/layout/popup-solar-izabel.jpg",
      "credito": "Hotel Solar d'Izabel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.dizabel.com.br/",
      "alt": "Popup solar izabel — Hotel Solar d'Izabel"
    },
    {
      "kind": "foto",
      "url": "https://www.dizabel.com.br/dados/layout/dizabel-campos-do-jordao.jpg",
      "credito": "Hotel Solar d'Izabel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.dizabel.com.br/",
      "alt": "Dizabel campos do jordao — Hotel Solar d'Izabel"
    },
    {
      "kind": "foto",
      "url": "https://www.dizabel.com.br/dados/acomodacoes/master/thumb.jpg",
      "credito": "Hotel Solar d'Izabel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.dizabel.com.br/",
      "alt": "Foto de Hotel Solar d'Izabel (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://www.dizabel.com.br/dados/acomodacoes/master-triplo/thumb.jpg",
      "credito": "Hotel Solar d'Izabel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.dizabel.com.br/",
      "alt": "Foto de Hotel Solar d'Izabel (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://www.dizabel.com.br/dados/acomodacoes/master-quadruplo/thumb.jpg",
      "credito": "Hotel Solar d'Izabel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.dizabel.com.br/",
      "alt": "Foto de Hotel Solar d'Izabel (site oficial)"
    }
  ],
  "cjo|Moinho Itália Hotel": [
    {
      "kind": "foto",
      "url": "https://www.hotelmoinhoitalia.com.br/assets/imgs/slider/slider1.webp",
      "credito": "Moinho Itália Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.hotelmoinhoitalia.com.br/",
      "alt": "Foto de Moinho Itália Hotel (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://www.hotelmoinhoitalia.com.br/assets/imgs/slider/moinho-hotel-desconto40.jpg",
      "credito": "Moinho Itália Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.hotelmoinhoitalia.com.br/",
      "alt": "Moinho hotel desconto40 — Moinho Itália Hotel"
    },
    {
      "kind": "foto",
      "url": "https://www.hotelmoinhoitalia.com.br/assets/imgs/slider/slider4.webp",
      "credito": "Moinho Itália Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.hotelmoinhoitalia.com.br/",
      "alt": "Foto de Moinho Itália Hotel (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://www.hotelmoinhoitalia.com.br/assets/imgs/slider/slider2.webp",
      "credito": "Moinho Itália Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.hotelmoinhoitalia.com.br/",
      "alt": "Foto de Moinho Itália Hotel (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://www.hotelmoinhoitalia.com.br/assets/imgs/slider/slider3.webp",
      "credito": "Moinho Itália Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.hotelmoinhoitalia.com.br/",
      "alt": "Foto de Moinho Itália Hotel (site oficial)"
    }
  ],
  "cjo|Pousada Campos dos Holandeses": [
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/0746e9ae/dms3rep/multi/opt/0daa86a2c8014d67a27008ac415bf48b-1920w.jpg",
      "credito": "Pousada Campos dos Holandeses — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.pousadacamposdosholandeses.com.br/",
      "alt": "0daa86a2c8014d67a27008ac415bf48b 1920w — Pousada Campos dos Holandeses"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/0746e9ae/dms3rep/multi/opt/b43f751fe29b4859856a786ea99bd40e-557w.jpg",
      "credito": "Pousada Campos dos Holandeses — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.pousadacamposdosholandeses.com.br/",
      "alt": "Foto de Pousada Campos dos Holandeses (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/0746e9ae/dms3rep/multi/opt/18fefc7d4be743a4bed352722e31d25d-558w.jpg",
      "credito": "Pousada Campos dos Holandeses — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.pousadacamposdosholandeses.com.br/",
      "alt": "18fefc7d4be743a4bed352722e31d25d 558w — Pousada Campos dos Holandeses"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/0746e9ae/dms3rep/multi/opt/740a331143df47a9b5205982731b3ef8-715w.jpg",
      "credito": "Pousada Campos dos Holandeses — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.pousadacamposdosholandeses.com.br/",
      "alt": "Foto de Pousada Campos dos Holandeses (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/a5466e00/dms3rep/multi/opt/restaurante-1920w.jpg",
      "credito": "Pousada Campos dos Holandeses — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.pousadacamposdosholandeses.com.br/",
      "alt": "Restaurante 1920w — Pousada Campos dos Holandeses"
    }
  ],
  "cjo|Pousada Dom Alfredo José": [
    {
      "kind": "foto",
      "url": "https://www.domalfredojose.com.br/wp-content/uploads/2025/06/Frente_da_Pousada_1920px.jpg",
      "credito": "Pousada Dom Alfredo José — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.domalfredojose.com.br/",
      "alt": "Frente da Pousada 1920px — Pousada Dom Alfredo José"
    },
    {
      "kind": "foto",
      "url": "https://www.domalfredojose.com.br/wp-content/uploads/2025/04/246138998.jpg",
      "credito": "Pousada Dom Alfredo José — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.domalfredojose.com.br/",
      "alt": "Foto de Pousada Dom Alfredo José (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://www.domalfredojose.com.br/wp-content/uploads/2025/04/foto1-2.jpg",
      "credito": "Pousada Dom Alfredo José — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.domalfredojose.com.br/",
      "alt": "Foto de Pousada Dom Alfredo José (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://www.domalfredojose.com.br/wp-content/uploads/2025/04/foto2.jpg",
      "credito": "Pousada Dom Alfredo José — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.domalfredojose.com.br/",
      "alt": "Foto de Pousada Dom Alfredo José (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://www.domalfredojose.com.br/wp-content/uploads/2025/04/246139007.jpg",
      "credito": "Pousada Dom Alfredo José — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.domalfredojose.com.br/",
      "alt": "Foto de Pousada Dom Alfredo José (site oficial)"
    }
  ],
  "cjo|Pousada Grandchamp": [
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/6e8bb6e8/dms3rep/multi/opt/0626e5380e7844f3a09383ffb595deee-1920w.jpg",
      "credito": "Pousada Grandchamp — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.pousadagrandchamp.com.br/",
      "alt": "0626e5380e7844f3a09383ffb595deee 1920w — Pousada Grandchamp"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/6e8bb6e8/dms3rep/multi/opt/e9c3e179623b458bad5bc4a111676428-8d1bcc3d-273w.png",
      "credito": "Pousada Grandchamp — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.pousadagrandchamp.com.br/",
      "alt": "E9c3e179623b458bad5bc4a111676428 8d1bcc3d 273w — Pousada Grandchamp"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/6e8bb6e8/dms3rep/multi/opt/e9c3e179623b458bad5bc4a111676428-8d1bcc3d-302w.png",
      "credito": "Pousada Grandchamp — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.pousadagrandchamp.com.br/",
      "alt": "E9c3e179623b458bad5bc4a111676428 8d1bcc3d 302w — Pousada Grandchamp"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/6e8bb6e8/dms3rep/multi/opt/MASTER+COM+HIDRO-557w.png",
      "credito": "Pousada Grandchamp — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.pousadagrandchamp.com.br/",
      "alt": "MASTER+COM+HIDRO 557w — Pousada Grandchamp"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/6e8bb6e8/dms3rep/multi/opt/EXCLUSIVE+COM+HIDRO-558w.png",
      "credito": "Pousada Grandchamp — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.pousadagrandchamp.com.br/",
      "alt": "EXCLUSIVE+COM+HIDRO 558w — Pousada Grandchamp"
    }
  ],
  "cjo|Pousada Kaliman Luxo": [
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/6aa1ce_66c80e3de6724c3ca735585e26141ceb~mv2.jpg/v1/fill/w_2165,h_1000,al_c/6aa1ce_66c80e3de6724c3ca735585e26141ceb~mv2.jpg",
      "credito": "Pousada Kaliman Luxo — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://kalimancampos.com.br/",
      "alt": "6aa1ce 66c80e3de6724c3ca735585e26141ceb~mv2 — Pousada Kaliman Luxo"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/0f2d1c_6c658567304846f8841c305b57a89bbc~mv2.png",
      "credito": "Pousada Kaliman Luxo — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://kalimancampos.com.br/",
      "alt": "0f2d1c 6c658567304846f8841c305b57a89bbc~mv2 — Pousada Kaliman Luxo"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/2d58e0_85a6a42869ce4377a06c7f4883b7afc8~mv2.png/v1/fit/w_579,h_769,q_90,enc_avif,quality_auto/2d58e0_85a6a42869ce4377a06c7f4883b7afc8~mv2.png",
      "credito": "Pousada Kaliman Luxo — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://kalimancampos.com.br/",
      "alt": "2d58e0 85a6a42869ce4377a06c7f4883b7afc8~mv2 — Pousada Kaliman Luxo"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/2d58e0_e126361b1378415ab30fbdbfd0edde54~mv2.png/v1/fit/w_579,h_769,q_90,enc_avif,quality_auto/2d58e0_e126361b1378415ab30fbdbfd0edde54~mv2.png",
      "credito": "Pousada Kaliman Luxo — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://kalimancampos.com.br/",
      "alt": "2d58e0 e126361b1378415ab30fbdbfd0edde54~mv2 — Pousada Kaliman Luxo"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/d36dac_efa14e24b1434791966a5d46f7303038~mv2.png/v1/fit/w_579,h_769,q_90,enc_avif,quality_auto/d36dac_efa14e24b1434791966a5d46f7303038~mv2.png",
      "credito": "Pousada Kaliman Luxo — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://kalimancampos.com.br/",
      "alt": "D36dac efa14e24b1434791966a5d46f7303038~mv2 — Pousada Kaliman Luxo"
    }
  ],
  "cjo|Recanto das Araucárias": [
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/3e8ecd_fcbc116b02c240ca87215c9235b08620%7Emv2.jpg/v1/fit/w_2500,h_1330,al_c/3e8ecd_fcbc116b02c240ca87215c9235b08620%7Emv2.jpg",
      "credito": "Recanto das Araucárias — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.recantodasaraucarias.com.br/",
      "alt": "3e8ecd fcbc116b02c240ca87215c9235b08620~mv2 — Recanto das Araucárias"
    }
  ],
  "gua|Cantinho do PE": [
    {
      "kind": "foto",
      "url": "https://pousadacantinhodope.com.br/images/slider/img-1.jpg",
      "credito": "Cantinho do PE — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadacantinhodope.com.br",
      "alt": "Foto de Cantinho do PE (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://pousadacantinhodope.com.br/images/slider/img-2.jpg",
      "credito": "Cantinho do PE — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadacantinhodope.com.br",
      "alt": "Foto de Cantinho do PE (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://pousadacantinhodope.com.br/images/slider/img-3.jpg",
      "credito": "Cantinho do PE — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadacantinhodope.com.br",
      "alt": "Foto de Cantinho do PE (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://pousadacantinhodope.com.br/images/slider/img-4.jpg",
      "credito": "Cantinho do PE — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadacantinhodope.com.br",
      "alt": "Foto de Cantinho do PE (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://pousadacantinhodope.com.br/images/slider/img-5.jpg",
      "credito": "Cantinho do PE — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadacantinhodope.com.br",
      "alt": "Foto de Cantinho do PE (site oficial)"
    }
  ],
  "gua|Casarão Pitangueiras": [
    {
      "kind": "foto",
      "url": "https://storage.googleapis.com/gpt-engineer-file-uploads/ulVCGimlzzWbQZURYN04uTuN4Q13/social-images/social-1782832760841-hotel_casarao.webp",
      "credito": "Casarão Pitangueiras — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hotelcasaraopitangueiras.com/",
      "alt": "Social  hotel casarao — Casarão Pitangueiras"
    },
    {
      "kind": "foto",
      "url": "https://hotelcasaraopitangueiras.com/__l5e/assets-v1/f763fbf0-5242-418d-9df0-c080024034fe/home-hero.webp",
      "credito": "Casarão Pitangueiras — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hotelcasaraopitangueiras.com/",
      "alt": "Home hero — Casarão Pitangueiras"
    },
    {
      "kind": "foto",
      "url": "https://hotelcasaraopitangueiras.com/__l5e/assets-v1/5da27b8c-3bb6-4b8e-9422-0b0577cbb9f1/home-neighborhood.webp",
      "credito": "Casarão Pitangueiras — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hotelcasaraopitangueiras.com/",
      "alt": "Home neighborhood — Casarão Pitangueiras"
    },
    {
      "kind": "foto",
      "url": "https://hotelcasaraopitangueiras.com/__l5e/assets-v1/886f0ff4-6934-4968-be9a-4e48a758ee75/home-breakfast.webp",
      "credito": "Casarão Pitangueiras — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hotelcasaraopitangueiras.com/",
      "alt": "Home breakfast — Casarão Pitangueiras"
    },
    {
      "kind": "foto",
      "url": "https://hotelcasaraopitangueiras.com/__l5e/assets-v1/5b91b09b-259c-465f-bdee-170094927c00/home-pool.webp",
      "credito": "Casarão Pitangueiras — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hotelcasaraopitangueiras.com/",
      "alt": "Home pool — Casarão Pitangueiras"
    }
  ],
  "gua|Ferraretto Guarujá Hotel & Spa": [
    {
      "kind": "foto",
      "url": "https://ferrarettohotel.com.br/wp-content/uploads/2024/02/criancas.png.webp",
      "credito": "Ferraretto Guarujá Hotel & Spa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://ferrarettohotel.com.br/",
      "alt": "Criancas.png — Ferraretto Guarujá Hotel & Spa"
    },
    {
      "kind": "foto",
      "url": "https://ferrarettohotel.com.br/wp-content/uploads/2026/01/VM_HF_MODELOS_-64-768x432.webp",
      "credito": "Ferraretto Guarujá Hotel & Spa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://ferrarettohotel.com.br/",
      "alt": "VM HF MODELOS  768x432 — Ferraretto Guarujá Hotel & Spa"
    },
    {
      "kind": "foto",
      "url": "https://ferrarettohotel.com.br/wp-content/uploads/2026/01/VM_HF_MODELOS_-63-768x432.webp",
      "credito": "Ferraretto Guarujá Hotel & Spa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://ferrarettohotel.com.br/",
      "alt": "VM HF MODELOS  768x432 — Ferraretto Guarujá Hotel & Spa"
    },
    {
      "kind": "foto",
      "url": "https://ferrarettohotel.com.br/wp-content/uploads/2026/01/VM_HF_MODELOS_-131-768x432.webp",
      "credito": "Ferraretto Guarujá Hotel & Spa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://ferrarettohotel.com.br/",
      "alt": "VM HF MODELOS  768x432 — Ferraretto Guarujá Hotel & Spa"
    },
    {
      "kind": "foto",
      "url": "https://ferrarettohotel.com.br/wp-content/uploads/2026/01/VM_HF_MODELOS_-128-768x432.webp",
      "credito": "Ferraretto Guarujá Hotel & Spa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://ferrarettohotel.com.br/",
      "alt": "VM HF MODELOS  768x432 — Ferraretto Guarujá Hotel & Spa"
    }
  ],
  "gua|Guarujá Praia Hotel Econômico": [
    {
      "kind": "foto",
      "url": "https://guarujapraiahotel.com.br/wp-content/uploads/2023/12/3-768x768.png",
      "credito": "Guarujá Praia Hotel Econômico — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://guarujapraiahotel.com.br/",
      "alt": "Foto de Guarujá Praia Hotel Econômico (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://guarujapraiahotel.com.br/wp-content/uploads/2023/12/3.png",
      "credito": "Guarujá Praia Hotel Econômico — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://guarujapraiahotel.com.br/",
      "alt": "Foto de Guarujá Praia Hotel Econômico (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://guarujapraiahotel.com.br/wp-content/uploads/2023/12/2-768x768.png",
      "credito": "Guarujá Praia Hotel Econômico — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://guarujapraiahotel.com.br/",
      "alt": "Foto de Guarujá Praia Hotel Econômico (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://guarujapraiahotel.com.br/wp-content/uploads/2023/12/2.png",
      "credito": "Guarujá Praia Hotel Econômico — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://guarujapraiahotel.com.br/",
      "alt": "Foto de Guarujá Praia Hotel Econômico (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://guarujapraiahotel.com.br/wp-content/uploads/2024/01/Banner-Outdoor-quadrado-Medium-Banner-US-Landscape-2048x1024.png",
      "credito": "Guarujá Praia Hotel Econômico — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://guarujapraiahotel.com.br/",
      "alt": "Banner Outdoor quadrado Medium Banner US Landscape 2048x1024 — Guarujá Praia Hotel Econômico"
    }
  ],
  "gua|Orange Beach Enseada Guarujá": [
    {
      "kind": "foto",
      "url": "https://www.orangebeachenseada.com.br/imagens/fotos_diversas/og_image.png",
      "credito": "Orange Beach Enseada Guarujá — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.orangebeachenseada.com.br/",
      "alt": "Og image — Orange Beach Enseada Guarujá"
    },
    {
      "kind": "foto",
      "url": "https://www.orangebeachenseada.com.br/imagens/galeria/cozinha/01.jpg",
      "credito": "Orange Beach Enseada Guarujá — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.orangebeachenseada.com.br/",
      "alt": "Foto de Orange Beach Enseada Guarujá (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://www.orangebeachenseada.com.br/imagens/galeria/suite/01.jpg",
      "credito": "Orange Beach Enseada Guarujá — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.orangebeachenseada.com.br/",
      "alt": "Foto de Orange Beach Enseada Guarujá (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://www.orangebeachenseada.com.br/imagens/galeria/quarto_2/01.jpg",
      "credito": "Orange Beach Enseada Guarujá — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.orangebeachenseada.com.br/",
      "alt": "Foto de Orange Beach Enseada Guarujá (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://www.orangebeachenseada.com.br/imagens/galeria/quarto_1/01.jpg",
      "credito": "Orange Beach Enseada Guarujá — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.orangebeachenseada.com.br/",
      "alt": "Foto de Orange Beach Enseada Guarujá (site oficial)"
    }
  ],
  "gua|Pousada Suítes Sete Mares": [
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/c0524277/dms3rep/multi/opt/psm_banner_ft-02-1920w.jpeg",
      "credito": "Pousada Suítes Sete Mares — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.pousadasetemares.com.br",
      "alt": "Psm banner ft  1920w — Pousada Suítes Sete Mares"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/c0524277/dms3rep/multi/opt/psm_banner_ft-05-2304w.jpg",
      "credito": "Pousada Suítes Sete Mares — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.pousadasetemares.com.br",
      "alt": "Psm banner ft  2304w — Pousada Suítes Sete Mares"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/c0524277/dms3rep/multi/opt/psm_acomodacoes_ft-13-1920w.JPG",
      "credito": "Pousada Suítes Sete Mares — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.pousadasetemares.com.br",
      "alt": "Psm acomodacoes ft  1920w — Pousada Suítes Sete Mares"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/c0524277/dms3rep/multi/opt/psm_acomodacoes_ft-15-1920w.JPG",
      "credito": "Pousada Suítes Sete Mares — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.pousadasetemares.com.br",
      "alt": "Psm acomodacoes ft  1920w — Pousada Suítes Sete Mares"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/c0524277/dms3rep/multi/opt/psm_acomodacoes_ft-18-1920w.JPG",
      "credito": "Pousada Suítes Sete Mares — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.pousadasetemares.com.br",
      "alt": "Psm acomodacoes ft  1920w — Pousada Suítes Sete Mares"
    }
  ],
  "gua|Pousada Village Cozumel": [
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/5c3bc830/dms3rep/multi/opt/79eb5a1147be4c89a3e150a682677f0d-1920w.jpg",
      "credito": "Pousada Village Cozumel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.villagecozumel.com.br/",
      "alt": "Foto de Pousada Village Cozumel (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/5c3bc830/dms3rep/multi/opt/8aed5f3373824f9a8cb831006ea8e453-240w.png",
      "credito": "Pousada Village Cozumel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.villagecozumel.com.br/",
      "alt": "8aed5f3373824f9a8cb831006ea8e453 240w — Pousada Village Cozumel"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/5c3bc830/dms3rep/multi/opt/ChatGPT+Image+3+de+set.+de+2026-+15_41_44-2304w.png",
      "credito": "Pousada Village Cozumel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.villagecozumel.com.br/",
      "alt": "ChatGPT+Image+3+de+set.+de+ +   2304w — Pousada Village Cozumel"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/5c3bc830/dms3rep/multi/opt/ef5cd7082cf6450ca354195716551a69-824w.webp",
      "credito": "Pousada Village Cozumel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.villagecozumel.com.br/",
      "alt": "Foto de Pousada Village Cozumel (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/5c3bc830/dms3rep/multi/opt/3ba82469c04744a7a82b731a0370f1e9-1920w.webp",
      "credito": "Pousada Village Cozumel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.villagecozumel.com.br/",
      "alt": "Foto de Pousada Village Cozumel (site oficial)"
    }
  ],
  "hol|Hotel Villa de Holanda": [
    {
      "kind": "foto",
      "url": "https://villadeholandahoteis.com.br/wp-content/uploads/2026/11/imagetwo.webp",
      "credito": "Hotel Villa de Holanda — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.villadeholanda.com.br/",
      "alt": "Imagetwo — Hotel Villa de Holanda"
    },
    {
      "kind": "foto",
      "url": "https://villadeholandahoteis.com.br/wp-content/uploads/2026/11/imagetwo-1024x683.webp",
      "credito": "Hotel Villa de Holanda — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.villadeholanda.com.br/",
      "alt": "Imagetwo 1024x683 — Hotel Villa de Holanda"
    },
    {
      "kind": "foto",
      "url": "https://villadeholandahoteis.com.br/wp-content/uploads/2026/11/HOTEL-CENTRO.jpeg",
      "credito": "Hotel Villa de Holanda — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.villadeholanda.com.br/",
      "alt": "HOTEL CENTRO — Hotel Villa de Holanda"
    },
    {
      "kind": "foto",
      "url": "https://villadeholandahoteis.com.br/wp-content/uploads/2026/11/HOTEL-CENTRO-1024x576.jpeg",
      "credito": "Hotel Villa de Holanda — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.villadeholanda.com.br/",
      "alt": "HOTEL CENTRO 1024x576 — Hotel Villa de Holanda"
    }
  ],
  "hol|Pousada Premiatto": [
    {
      "kind": "foto",
      "url": "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1920,fit=crop/YKbNRVq695fELwLk/tati_BCKG-mp80nwR8ZrTPGn6b.png",
      "credito": "Pousada Premiatto — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.pousadapremiatto.com.br/",
      "alt": "Tati BCKG mp80nwR8ZrTPGn6b — Pousada Premiatto"
    }
  ],
  "hol|Rancho da Cachaça Pousada": [
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/88714a_f547b9ac82eb4de98ea3dc7b4300eb99%7Emv2.jpg/v1/fit/w_2500,h_1330,al_c/88714a_f547b9ac82eb4de98ea3dc7b4300eb99%7Emv2.jpg",
      "credito": "Rancho da Cachaça Pousada — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://ranchodacachaca.com.br/",
      "alt": "Foto de Rancho da Cachaça Pousada (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/88714a_02833c6c6a3d4e999f3a87ef50f4dd30~mv2.png",
      "credito": "Rancho da Cachaça Pousada — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://ranchodacachaca.com.br/",
      "alt": "Foto de Rancho da Cachaça Pousada (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/88714a_c56d18c2f1a549dcab72df19575ec1ec~mv2.png/v1/fill/w_600,h_200,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/A-dose-certa-banner-principal.png",
      "credito": "Rancho da Cachaça Pousada — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://ranchodacachaca.com.br/",
      "alt": "A dose certa banner principal — Rancho da Cachaça Pousada"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/88714a_8dbaafcba14d4a5d8d1627edd7db22fe~mv2.jpg/v1/fill/w_286,h_335,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Pousada-4.jpg",
      "credito": "Rancho da Cachaça Pousada — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://ranchodacachaca.com.br/",
      "alt": "Pousada 4 — Rancho da Cachaça Pousada"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/11062b_9f99710b39ce4b3b8f4750aa6cb25c97~mv2.jpg/v1/crop/x_1293,y_0,w_3415,h_4000/fill/w_286,h_335,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Carne.jpg",
      "credito": "Rancho da Cachaça Pousada — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://ranchodacachaca.com.br/",
      "alt": "Foto de Rancho da Cachaça Pousada (site oficial)"
    }
  ],
  "ilh|Feiticeira Guesthouse": [
    {
      "kind": "foto",
      "url": "https://cdn.prod.website-files.com/6321d64946fcb89036cf563c/65528987b2028727c698fa73_IMG_9697.jpg",
      "credito": "Feiticeira Guesthouse — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.anamailhabela.com",
      "alt": "65528987b2028727c698fa73 IMG — Feiticeira Guesthouse"
    },
    {
      "kind": "foto",
      "url": "https://cdn.prod.website-files.com/6321d64946fcb89036cf563c/6334bfe3bed41812396c992a_5Y3A3546.jpg",
      "credito": "Feiticeira Guesthouse — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.anamailhabela.com",
      "alt": "6334bfe3bed41812396c992a 5Y3A3546 — Feiticeira Guesthouse"
    },
    {
      "kind": "foto",
      "url": "https://cdn.prod.website-files.com/6321d64946fcb89036cf563c/655289ded9dcdfe70be4b075_IMG_5825.jpg",
      "credito": "Feiticeira Guesthouse — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.anamailhabela.com",
      "alt": "655289ded9dcdfe70be4b075 IMG — Feiticeira Guesthouse"
    },
    {
      "kind": "foto",
      "url": "https://cdn.prod.website-files.com/6321d64846fcb87b93cf5637/6321d66c46fcb81ea0cf5810_ft.jpg",
      "credito": "Feiticeira Guesthouse — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.anamailhabela.com",
      "alt": "6321d66c46fcb81ea0cf5810 ft — Feiticeira Guesthouse"
    },
    {
      "kind": "foto",
      "url": "https://cdn.prod.website-files.com/6321d64846fcb87b93cf5637/6334f8b29e1588807b71dd25_woman-puts-corgi-dog-puppy-into-suitcase-prepar-2022-09-15-23-22-51-utc.jpg",
      "credito": "Feiticeira Guesthouse — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.anamailhabela.com",
      "alt": "6334f8b29e1588807b71dd25 woman puts corgi dog puppy into suitcase prepar       utc — Feiticeira Guesthouse"
    }
  ],
  "ilh|Ilha Deck Hotel": [
    {
      "kind": "foto",
      "url": "https://ilhadeck.com.br/images/phone-ic.png",
      "credito": "Ilha Deck Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://ilhadeck.com.br/",
      "alt": "Phone ic — Ilha Deck Hotel"
    },
    {
      "kind": "foto",
      "url": "https://ilhadeck.com.br/arquivos/sliderhome/08042026_174221_793008.jpg",
      "credito": "Ilha Deck Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://ilhadeck.com.br/",
      "alt": "Foto de Ilha Deck Hotel (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://ilhadeck.com.br/arquivos/sliderhome/13042026_163355_832795.jpg",
      "credito": "Ilha Deck Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://ilhadeck.com.br/",
      "alt": "Foto de Ilha Deck Hotel (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://ilhadeck.com.br/arquivos/sliderhome/13042026_163414_742412.jpg",
      "credito": "Ilha Deck Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://ilhadeck.com.br/",
      "alt": "Foto de Ilha Deck Hotel (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://ilhadeck.com.br/arquivos/sliderhome/13042026_163433_646799.jpg",
      "credito": "Ilha Deck Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://ilhadeck.com.br/",
      "alt": "Foto de Ilha Deck Hotel (site oficial)"
    }
  ],
  "ilh|Pousada Vila das Velas": [
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/ae3e48_cba4859886174793b0750fea189bece2~mv2.jpg/v1/fill/w_2500,h_1799,al_c/ae3e48_cba4859886174793b0750fea189bece2~mv2.jpg",
      "credito": "Pousada Vila das Velas — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.viladasvelas.com.br/",
      "alt": "Ae3e48 cba4859886174793b0750fea189bece2~mv2 — Pousada Vila das Velas"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/ae3e48_58c3b562407d4e42bce125e7801f0898~mv2.jpg",
      "credito": "Pousada Vila das Velas — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.viladasvelas.com.br/",
      "alt": "Ae3e48 58c3b562407d4e42bce125e7801f0898~mv2 — Pousada Vila das Velas"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/ae3e48_2499e4999c454d339da3c9e40f3bd87a~mv2.png/v1/fill/w_225,h_190,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/ae3e48_2499e4999c454d339da3c9e40f3bd87a~mv2.png",
      "credito": "Pousada Vila das Velas — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.viladasvelas.com.br/",
      "alt": "Foto de Pousada Vila das Velas (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/00bbf3_b199c0093c9a4c129fb66a24e693e36a~mv2.jpg/v1/fit/w_960,h_696,q_90,enc_avif,quality_auto/00bbf3_b199c0093c9a4c129fb66a24e693e36a~mv2.jpg",
      "credito": "Pousada Vila das Velas — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.viladasvelas.com.br/",
      "alt": "00bbf3 b199c0093c9a4c129fb66a24e693e36a~mv2 — Pousada Vila das Velas"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/00bbf3_f0a3de76178e495cb4cf6f8b52c64bd5~mv2.jpg/v1/fit/w_480,h_347,q_90,enc_avif,quality_auto/00bbf3_f0a3de76178e495cb4cf6f8b52c64bd5~mv2.jpg",
      "credito": "Pousada Vila das Velas — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.viladasvelas.com.br/",
      "alt": "00bbf3 f0a3de76178e495cb4cf6f8b52c64bd5~mv2 — Pousada Vila das Velas"
    }
  ],
  "ilh|Recanto das Tiribas": [
    {
      "kind": "foto",
      "url": "https://tiribas.com.br/photos/cel-vista-01.jpg",
      "credito": "Recanto das Tiribas — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://tiribas.com.br/",
      "alt": "Cel vista — Recanto das Tiribas"
    },
    {
      "kind": "foto",
      "url": "https://tiribas.com.br/photos/video-recanto-poster.jpg",
      "credito": "Recanto das Tiribas — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://tiribas.com.br/",
      "alt": "Video recanto poster — Recanto das Tiribas"
    }
  ],
  "lin|Hotel Mantovani": [
    {
      "kind": "foto",
      "url": "https://www.hotelmantovani.com.br/uploads/popup.png",
      "credito": "Hotel Mantovani — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.hotelmantovani.com.br/",
      "alt": "Foto de Hotel Mantovani (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://www.hotelmantovani.com.br/img/convenios-mantovani.png",
      "credito": "Hotel Mantovani — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.hotelmantovani.com.br/",
      "alt": "Convenios mantovani — Hotel Mantovani"
    },
    {
      "kind": "foto",
      "url": "https://www.hotelmantovani.com.br/img/home_2.jpg",
      "credito": "Hotel Mantovani — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.hotelmantovani.com.br/",
      "alt": "Foto de Hotel Mantovani (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://www.hotelmantovani.com.br/img/home_1.jpg",
      "credito": "Hotel Mantovani — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.hotelmantovani.com.br/",
      "alt": "Foto de Hotel Mantovani (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://www.hotelmantovani.com.br/img/parallax_bg.jpg",
      "credito": "Hotel Mantovani — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.hotelmantovani.com.br/",
      "alt": "Parallax bg — Hotel Mantovani"
    }
  ],
  "lin|Pousada Estância das Montanhas Boutique": [
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/fa33d8_e7eddee6b4c64ec5a3d58269d5edbd21~mv2.jpg/v1/fill/w_2048,h_1152,al_c/fa33d8_e7eddee6b4c64ec5a3d58269d5edbd21~mv2.jpg",
      "credito": "Pousada Estância das Montanhas Boutique — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.estanciadasmontanhas.com/",
      "alt": "Fa33d8 e7eddee6b4c64ec5a3d58269d5edbd21~mv2 — Pousada Estância das Montanhas Boutique"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/fa33d8_98ec0defef6448b1aeebc86fcce6cd6d~mv2.jpg/v1/crop/x_0,y_0,w_1841,h_1141/fill/w_621,h_390,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/IMG_4869_edited.jpg",
      "credito": "Pousada Estância das Montanhas Boutique — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.estanciadasmontanhas.com/",
      "alt": "IMG  edited — Pousada Estância das Montanhas Boutique"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/fa33d8_65a6e281862645febbc90a63a578d05b~mv2.jpg/v1/crop/x_0,y_0,w_1537,h_901/fill/w_632,h_370,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/20210504_084519_edited.jpg",
      "credito": "Pousada Estância das Montanhas Boutique — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.estanciadasmontanhas.com/",
      "alt": "Foto de Pousada Estância das Montanhas Boutique (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/fa33d8_ad0da80a10b6402da6b1eb74c9133360~mv2.jpg/v1/crop/x_0,y_7,w_775,h_450/fill/w_620,h_360,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/aguas-de-lindoia-3%2520(1)_edited.jpg",
      "credito": "Pousada Estância das Montanhas Boutique — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.estanciadasmontanhas.com/",
      "alt": "Aguas de lindoia 3%(1) edited — Pousada Estância das Montanhas Boutique"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/fa33d8_f42e6e2c7f6d4e3594bea8434c9117b2~mv2.png/v1/crop/x_130,y_0,w_1169,h_287/fill/w_269,h_69,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/sticker.png",
      "credito": "Pousada Estância das Montanhas Boutique — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.estanciadasmontanhas.com/",
      "alt": "Foto de Pousada Estância das Montanhas Boutique (site oficial)"
    }
  ],
  "lin|Pousada Flores do Campo": [
    {
      "kind": "foto",
      "url": "https://www.pousadafloresdocampo.com.br/assets/images/promocao.jpg",
      "credito": "Pousada Flores do Campo — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.pousadafloresdocampo.com.br/",
      "alt": "Promocao — Pousada Flores do Campo"
    },
    {
      "kind": "foto",
      "url": "https://www.pousadafloresdocampo.com.br/assets/images/spa-banner.jpg",
      "credito": "Pousada Flores do Campo — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.pousadafloresdocampo.com.br/",
      "alt": "Spa banner — Pousada Flores do Campo"
    },
    {
      "kind": "foto",
      "url": "https://www.pousadafloresdocampo.com.br/assets/images/gym-banner.jpg",
      "credito": "Pousada Flores do Campo — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.pousadafloresdocampo.com.br/",
      "alt": "Gym banner — Pousada Flores do Campo"
    },
    {
      "kind": "foto",
      "url": "https://www.pousadafloresdocampo.com.br/assets/images/restaurant-banner.jpg",
      "credito": "Pousada Flores do Campo — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.pousadafloresdocampo.com.br/",
      "alt": "Restaurant banner — Pousada Flores do Campo"
    }
  ],
  "lin|Pousada Morro Verde": [
    {
      "kind": "foto",
      "url": "https://www.pousadamorroverde.com.br/assets/og.png",
      "credito": "Pousada Morro Verde — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.pousadamorroverde.com.br/",
      "alt": "Foto de Pousada Morro Verde (site oficial)"
    }
  ],
  "lin|Pousada Thermas das Montanhas": [
    {
      "kind": "foto",
      "url": "https://pousadathermasdasmontanhas.com.br/wp-content/uploads/2023/08/spa_feature_img.jpg",
      "credito": "Pousada Thermas das Montanhas — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadathermasdasmontanhas.com.br/",
      "alt": "Spa feature img — Pousada Thermas das Montanhas"
    },
    {
      "kind": "foto",
      "url": "https://pousadathermasdasmontanhas.com.br/wp-content/uploads/2023/08/dining_feature_img.jpg",
      "credito": "Pousada Thermas das Montanhas — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadathermasdasmontanhas.com.br/",
      "alt": "Dining feature img — Pousada Thermas das Montanhas"
    },
    {
      "kind": "foto",
      "url": "https://pousadathermasdasmontanhas.com.br/wp-content/uploads/2023/08/PROMOCAO.jpg",
      "credito": "Pousada Thermas das Montanhas — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadathermasdasmontanhas.com.br/",
      "alt": "PROMOCAO — Pousada Thermas das Montanhas"
    }
  ],
  "lin|Vila Europeia Hotel": [
    {
      "kind": "foto",
      "url": "https://vilaeuropeia.com.br/wp-content/uploads/2026/10/Piscina-Externa.webp",
      "credito": "Vila Europeia Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.vilaeuropeiahotel.com.br/",
      "alt": "Piscina Externa — Vila Europeia Hotel"
    },
    {
      "kind": "foto",
      "url": "https://vilaeuropeia.com.br/wp-content/uploads/2026/10/Playground-Aquatico.webp",
      "credito": "Vila Europeia Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.vilaeuropeiahotel.com.br/",
      "alt": "Playground Aquatico — Vila Europeia Hotel"
    },
    {
      "kind": "foto",
      "url": "https://vilaeuropeia.com.br/wp-content/uploads/2026/10/Piscina-Aquecida.webp",
      "credito": "Vila Europeia Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.vilaeuropeiahotel.com.br/",
      "alt": "Piscina Aquecida — Vila Europeia Hotel"
    },
    {
      "kind": "foto",
      "url": "https://vilaeuropeia.com.br/wp-content/uploads/2026/10/Quadra-de-areia.webp",
      "credito": "Vila Europeia Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.vilaeuropeiahotel.com.br/",
      "alt": "Quadra de areia — Vila Europeia Hotel"
    },
    {
      "kind": "foto",
      "url": "https://vilaeuropeia.com.br/wp-content/uploads/2026/11/cabana-1.jpg",
      "credito": "Vila Europeia Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.vilaeuropeiahotel.com.br/",
      "alt": "Cabana 1 — Vila Europeia Hotel"
    }
  ],
  "mve|Estalagem Mandeville": [
    {
      "kind": "foto",
      "url": "https://estalagemmandeville.com.br/imagens/mandevillebanner01.jpg",
      "credito": "Estalagem Mandeville — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://estalagemmandeville.com.br/",
      "alt": "Mandevillebanner01 — Estalagem Mandeville"
    },
    {
      "kind": "foto",
      "url": "https://estalagemmandeville.com.br/imagens/mandevillebanner02.jpg",
      "credito": "Estalagem Mandeville — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://estalagemmandeville.com.br/",
      "alt": "Mandevillebanner02 — Estalagem Mandeville"
    },
    {
      "kind": "foto",
      "url": "https://estalagemmandeville.com.br/imagens/mandevillebanner03.jpg",
      "credito": "Estalagem Mandeville — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://estalagemmandeville.com.br/",
      "alt": "Mandevillebanner03 — Estalagem Mandeville"
    },
    {
      "kind": "foto",
      "url": "https://estalagemmandeville.com.br/wa_images/mandeville001.jpg?v=1kgm3g3",
      "credito": "Estalagem Mandeville — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://estalagemmandeville.com.br/",
      "alt": "Mandeville001 — Estalagem Mandeville"
    },
    {
      "kind": "foto",
      "url": "https://estalagemmandeville.com.br/imagens/mail.png",
      "credito": "Estalagem Mandeville — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://estalagemmandeville.com.br/",
      "alt": "Foto de Estalagem Mandeville (site oficial)"
    }
  ],
  "mve|Hotel Harmonia": [
    {
      "kind": "foto",
      "url": "https://hotelharmoniamonteverde.com.br/images/og-image.jpg",
      "credito": "Hotel Harmonia — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.hotelharmoniamonteverde.com.br/",
      "alt": "Og image — Hotel Harmonia"
    },
    {
      "kind": "foto",
      "url": "https://www.hotelharmoniamonteverde.com.br/images/hotel.jpg",
      "credito": "Hotel Harmonia — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.hotelharmoniamonteverde.com.br/",
      "alt": "Foto de Hotel Harmonia (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://www.hotelharmoniamonteverde.com.br/images/home-1.jpg",
      "credito": "Hotel Harmonia — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.hotelharmoniamonteverde.com.br/",
      "alt": "Foto de Hotel Harmonia (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://www.hotelharmoniamonteverde.com.br/images/home-2.jpg",
      "credito": "Hotel Harmonia — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.hotelharmoniamonteverde.com.br/",
      "alt": "Foto de Hotel Harmonia (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://www.hotelharmoniamonteverde.com.br/images/gallery-1.jpg",
      "credito": "Hotel Harmonia — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.hotelharmoniamonteverde.com.br/",
      "alt": "Gallery 1 — Hotel Harmonia"
    }
  ],
  "mve|Hotel Pião Mineiro": [
    {
      "kind": "foto",
      "url": "https://piaomineiro.com.br/wp-content/uploads/2025/06/sxsc-768x485.png",
      "credito": "Hotel Pião Mineiro — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.piaomineiro.com.br/",
      "alt": "Sxsc 768x485 — Hotel Pião Mineiro"
    },
    {
      "kind": "foto",
      "url": "https://piaomineiro.com.br/wp-content/uploads/2025/06/sxsc.png",
      "credito": "Hotel Pião Mineiro — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.piaomineiro.com.br/",
      "alt": "Foto de Hotel Pião Mineiro (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://piaomineiro.com.br/wp-content/uploads/elementor/thumbs/jadrim_externo_piao_mineiro5-rk46wbzox5iz234i9e51qsm2708vilurzpgiv2ju5s.jpg",
      "credito": "Hotel Pião Mineiro — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.piaomineiro.com.br/",
      "alt": "Jadrim externo piao mineiro5 rk46wbzox5iz234i9e51qsm2708vilurzpgiv2ju5s — Hotel Pião Mineiro"
    },
    {
      "kind": "foto",
      "url": "https://piaomineiro.com.br/wp-content/uploads/elementor/thumbs/chale02_piao_mineiro2-rk46rdecumpcuznck3l0iu0gk3sqcc7es6ilmkuoww.jpg",
      "credito": "Hotel Pião Mineiro — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.piaomineiro.com.br/",
      "alt": "Chale02 piao mineiro2 rk46rdecumpcuznck3l0iu0gk3sqcc7es6ilmkuoww — Hotel Pião Mineiro"
    },
    {
      "kind": "foto",
      "url": "https://piaomineiro.com.br/wp-content/uploads/2026/06/suite-prime-luxo-piao1.jpeg",
      "credito": "Hotel Pião Mineiro — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.piaomineiro.com.br/",
      "alt": "Suite prime luxo piao1 — Hotel Pião Mineiro"
    }
  ],
  "mve|Hotel Saint Michel": [
    {
      "kind": "foto",
      "url": "https://saintmichel.com.br/wp-content/uploads/2026/08/Pisicna-nova.webp",
      "credito": "Hotel Saint Michel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.saintmichel.com.br/",
      "alt": "Pisicna nova — Hotel Saint Michel"
    },
    {
      "kind": "foto",
      "url": "https://saintmichel.com.br/wp-content/uploads/2025/06/Suites-HSM.webp",
      "credito": "Hotel Saint Michel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.saintmichel.com.br/",
      "alt": "Suites HSM — Hotel Saint Michel"
    },
    {
      "kind": "foto",
      "url": "https://saintmichel.com.br/wp-content/uploads/2026/09/capela.webp",
      "credito": "Hotel Saint Michel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.saintmichel.com.br/",
      "alt": "Foto de Hotel Saint Michel (site oficial)"
    }
  ],
  "mve|Hotel Villa Greenberg": [
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/89ba9a_6c3631ac9f0d426abc344f4898c4e990.jpg/v1/fill/w_288,h_196,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/89ba9a_6c3631ac9f0d426abc344f4898c4e990.jpg",
      "credito": "Hotel Villa Greenberg — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.hotelvillagreenberg.com.br/",
      "alt": "89ba9a 6c3631ac9f0d426abc344f4898c4e990 — Hotel Villa Greenberg"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/89ba9a_de03521f5907442daef53afe6a7bbd75.jpg/v1/fill/w_466,h_257,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/89ba9a_de03521f5907442daef53afe6a7bbd75.jpg",
      "credito": "Hotel Villa Greenberg — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.hotelvillagreenberg.com.br/",
      "alt": "89ba9a de03521f5907442daef53afe6a7bbd75 — Hotel Villa Greenberg"
    }
  ],
  "mve|Pousada Cantos e Contos": [
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/0f2d1c_5eec50b83b6b439b837590f30de52308~mv2.jpg/v1/fill/w_900,h_600,al_c/0f2d1c_5eec50b83b6b439b837590f30de52308~mv2.jpg",
      "credito": "Pousada Cantos e Contos — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.pousadacantosecontos.com.br/",
      "alt": "0f2d1c 5eec50b83b6b439b837590f30de52308~mv2 — Pousada Cantos e Contos"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/0f2d1c_4aab3bf3dff34733b7499358c62b262d~mv2.png",
      "credito": "Pousada Cantos e Contos — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.pousadacantosecontos.com.br/",
      "alt": "0f2d1c 4aab3bf3dff34733b7499358c62b262d~mv2 — Pousada Cantos e Contos"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/0f2d1c_28931d2c59f6458aac5a95f7fd16524e~mv2.png/v1/crop/x_881,y_636,w_160,h_90,q_85,blur_3,enc_avif,quality_auto/0f2d1c_28931d2c59f6458aac5a95f7fd16524e~mv2.png",
      "credito": "Pousada Cantos e Contos — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.pousadacantosecontos.com.br/",
      "alt": "0f2d1c 28931d2c59f6458aac5a95f7fd16524e~mv2 — Pousada Cantos e Contos"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/0f2d1c_65feda6881dc4598b48dbc060761762e~mv2.jpg/v1/fit/w_480,h_600,q_90,enc_avif,quality_auto/0f2d1c_65feda6881dc4598b48dbc060761762e~mv2.jpg",
      "credito": "Pousada Cantos e Contos — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.pousadacantosecontos.com.br/",
      "alt": "0f2d1c 65feda6881dc4598b48dbc060761762e~mv2 — Pousada Cantos e Contos"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/0f2d1c_0136a3fd04f54cb38d50ce2361b11dec~mv2.jpg/v1/fit/w_900,h_600,q_90,enc_avif,quality_auto/0f2d1c_0136a3fd04f54cb38d50ce2361b11dec~mv2.jpg",
      "credito": "Pousada Cantos e Contos — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.pousadacantosecontos.com.br/",
      "alt": "0f2d1c 0136a3fd04f54cb38d50ce2361b11dec~mv2 — Pousada Cantos e Contos"
    }
  ],
  "mve|Roots Resort": [
    {
      "kind": "foto",
      "url": "https://rootsmonteverde.com.br/wp-content/uploads/2021/06/foto_chale_novo_07-410x410.jpg",
      "credito": "Roots Resort — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.rootsmonteverde.com.br/",
      "alt": "Foto chale novo  410x410 — Roots Resort"
    },
    {
      "kind": "foto",
      "url": "https://rootsmonteverde.com.br/wp-content/uploads/2025/07/244-383785-807935410-410x410.jpeg",
      "credito": "Roots Resort — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.rootsmonteverde.com.br/",
      "alt": "Foto de Roots Resort (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://rootsmonteverde.com.br/wp-content/uploads/2025/07/244-383785-807937980-410x410.jpeg",
      "credito": "Roots Resort — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.rootsmonteverde.com.br/",
      "alt": "Foto de Roots Resort (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://rootsmonteverde.com.br/wp-content/uploads/2019/11/about.jpg",
      "credito": "Roots Resort — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.rootsmonteverde.com.br/",
      "alt": "Foto de Roots Resort (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://rootsmonteverde.com.br/wp-content/uploads/2019/11/piscina.jpg",
      "credito": "Roots Resort — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.rootsmonteverde.com.br/",
      "alt": "Foto de Roots Resort (site oficial)"
    }
  ],
  "olp|Carpe Diem Eco Resort Olímpia": [
    {
      "kind": "foto",
      "url": "https://carpediemecoresortolimpia.com.br/carpediemparkhotel/img/carpe-diem-eco-resort-olimpia-rede-social-carpe-diem-eco-resort-olimpia-6a567c1c283e7_6a567c1c283dc_0.webp",
      "credito": "Carpe Diem Eco Resort — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://carpediemecoresortolimpia.com.br/",
      "alt": "Carpe diem eco resort olimpia rede social carpe diem eco resort olimpia 6a567c1c283e7 6a567c1c283dc 0 — Carpe Diem Eco Resort"
    },
    {
      "kind": "foto",
      "url": "https://carpediemecoresortolimpia.com.br/carpediemparkhotel/img/carpe-diem-eco-resort-olimpia-destaque-parques-aquaticos-e-tematicos-em-olimpia-sp-667db7f8b334f_0.webp",
      "credito": "Carpe Diem Eco Resort — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://carpediemecoresortolimpia.com.br/",
      "alt": "Carpe diem eco resort olimpia destaque parques aquaticos e tematicos em olimpia sp 667db7f8b334f 0 — Carpe Diem Eco Resort"
    },
    {
      "kind": "foto",
      "url": "https://carpediemecoresortolimpia.com.br/carpediemparkhotel/img/carpe-diem-eco-resort-olimpia-destaque-atracoes-carpe-diem-eco-resort-olimpia-667db87d55637_0.webp",
      "credito": "Carpe Diem Eco Resort — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://carpediemecoresortolimpia.com.br/",
      "alt": "Carpe diem eco resort olimpia destaque atracoes carpe diem eco resort olimpia 667db87d55637 0 — Carpe Diem Eco Resort"
    },
    {
      "kind": "foto",
      "url": "https://carpediemecoresortolimpia.com.br/carpediemparkhotel/img/carpe-diem-eco-resort-olimpia-destaque-dezembro-brilhante-carpe-diem-6a93242e898cc_6a93242e898c5_0.webp",
      "credito": "Carpe Diem Eco Resort — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://carpediemecoresortolimpia.com.br/",
      "alt": "Carpe diem eco resort olimpia destaque dezembro brilhante carpe diem 6a93242e898cc 6a93242e898c5 0 — Carpe Diem Eco Resort"
    },
    {
      "kind": "foto",
      "url": "https://carpediemecoresortolimpia.com.br/carpediemparkhotel/img/carpe-diem-eco-resort-olimpia-destaque-reveillon-tropicana-carpe-diem-2027-6a96d3d2e5a38_6a96d3d2e5a2d_0.webp",
      "credito": "Carpe Diem Eco Resort — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://carpediemecoresortolimpia.com.br/",
      "alt": "Carpe diem eco resort olimpia destaque reveillon tropicana carpe diem  6a96d3d2e5a38 6a96d3d2e5a2d 0 — Carpe Diem Eco Resort"
    }
  ],
  "olp|Celebration Resort Olimpia (Hot Beach Celebration)": [
    {
      "kind": "foto",
      "url": "https://hotbeach.com.br/wp-content/uploads/2026/08/opengraph-hbc.webp",
      "credito": "Celebration Resort Olimpia — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hotbeach.com.br/celebration",
      "alt": "Opengraph hbc — Celebration Resort Olimpia"
    },
    {
      "kind": "foto",
      "url": "https://hotbeach.com.br/wp-content/uploads/2024/10/Prancheta-1.png",
      "credito": "Celebration Resort Olimpia — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hotbeach.com.br/celebration",
      "alt": "Prancheta 1 — Celebration Resort Olimpia"
    },
    {
      "kind": "foto",
      "url": "https://hotbeach.com.br/wp-content/uploads/2026/09/Prancheta-1-copia-6-e1728934642709.png",
      "credito": "Celebration Resort Olimpia — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hotbeach.com.br/celebration",
      "alt": "Prancheta 1 copia 6 e1728934642709 — Celebration Resort Olimpia"
    },
    {
      "kind": "foto",
      "url": "https://hotbeach.com.br/wp-content/uploads/2026/08/promo-2.png",
      "credito": "Celebration Resort Olimpia — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hotbeach.com.br/celebration",
      "alt": "Foto de Celebration Resort Olimpia (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://hotbeach.com.br/wp-content/uploads/2026/05/banner-celebration.jpg",
      "credito": "Celebration Resort Olimpia — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hotbeach.com.br/celebration",
      "alt": "Banner celebration — Celebration Resort Olimpia"
    }
  ],
  "olp|Enjoy Olimpia Park Resort": [
    {
      "kind": "foto",
      "url": "https://enjoyhoteis.com.br/wp-content/uploads/2026/09/hoteis-e1789756630107.png",
      "credito": "Enjoy Olimpia Park Resort — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.enjoyhoteis.com.br/olimpia-park",
      "alt": "Hoteis e1789756630107 — Enjoy Olimpia Park Resort"
    },
    {
      "kind": "foto",
      "url": "https://enjoyhoteis.com.br/wp-content/uploads/2026/10/Banner-900x1200-1-768x1024.png",
      "credito": "Enjoy Olimpia Park Resort — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.enjoyhoteis.com.br/olimpia-park",
      "alt": "Banner 900x1200 1 768x1024 — Enjoy Olimpia Park Resort"
    },
    {
      "kind": "foto",
      "url": "https://enjoyhoteis.com.br/wp-content/uploads/2026/10/Banner-900x1200-1.png",
      "credito": "Enjoy Olimpia Park Resort — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.enjoyhoteis.com.br/olimpia-park",
      "alt": "Banner 900x1200 1 — Enjoy Olimpia Park Resort"
    },
    {
      "kind": "foto",
      "url": "https://enjoyhoteis.com.br/wp-content/uploads/2026/10/Olimpia-Paradise-Reveillon-2027-BANNER-HOME-1-768x1024.png",
      "credito": "Enjoy Olimpia Park Resort — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.enjoyhoteis.com.br/olimpia-park",
      "alt": "Olimpia Paradise Reveillon  BANNER HOME 1 768x1024 — Enjoy Olimpia Park Resort"
    },
    {
      "kind": "foto",
      "url": "https://enjoyhoteis.com.br/wp-content/uploads/2026/10/Olimpia-Paradise-Reveillon-2027-BANNER-HOME-1.png",
      "credito": "Enjoy Olimpia Park Resort — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.enjoyhoteis.com.br/olimpia-park",
      "alt": "Olimpia Paradise Reveillon  BANNER HOME 1 — Enjoy Olimpia Park Resort"
    }
  ],
  "olp|Enjoy Solar das Águas Park Resort": [
    {
      "kind": "foto",
      "url": "https://enjoyhoteis.com.br/wp-content/uploads/2026/09/hoteis-e1789756630107.png",
      "credito": "Enjoy Solar das Águas Park Resort — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.enjoyhoteis.com.br/solar-das-aguas",
      "alt": "Hoteis e1789756630107 — Enjoy Solar das Águas Park Resort"
    },
    {
      "kind": "foto",
      "url": "https://enjoyhoteis.com.br/wp-content/uploads/2026/10/Banner-900x1200-1-768x1024.png",
      "credito": "Enjoy Solar das Águas Park Resort — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.enjoyhoteis.com.br/solar-das-aguas",
      "alt": "Banner 900x1200 1 768x1024 — Enjoy Solar das Águas Park Resort"
    },
    {
      "kind": "foto",
      "url": "https://enjoyhoteis.com.br/wp-content/uploads/2026/10/Banner-900x1200-1.png",
      "credito": "Enjoy Solar das Águas Park Resort — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.enjoyhoteis.com.br/solar-das-aguas",
      "alt": "Banner 900x1200 1 — Enjoy Solar das Águas Park Resort"
    },
    {
      "kind": "foto",
      "url": "https://enjoyhoteis.com.br/wp-content/uploads/2026/10/Olimpia-Paradise-Reveillon-2027-BANNER-HOME-1-768x1024.png",
      "credito": "Enjoy Solar das Águas Park Resort — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.enjoyhoteis.com.br/solar-das-aguas",
      "alt": "Olimpia Paradise Reveillon  BANNER HOME 1 768x1024 — Enjoy Solar das Águas Park Resort"
    },
    {
      "kind": "foto",
      "url": "https://enjoyhoteis.com.br/wp-content/uploads/2026/10/Olimpia-Paradise-Reveillon-2027-BANNER-HOME-1.png",
      "credito": "Enjoy Solar das Águas Park Resort — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.enjoyhoteis.com.br/solar-das-aguas",
      "alt": "Olimpia Paradise Reveillon  BANNER HOME 1 — Enjoy Solar das Águas Park Resort"
    }
  ],
  "olp|Hot Beach Resort": [
    {
      "kind": "foto",
      "url": "https://hotbeach.com.br/wp-content/uploads/2026/08/opengraph-hbr.webp",
      "credito": "Hot Beach Resort — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hotbeach.com.br/hot-beach-resort",
      "alt": "Opengraph hbr — Hot Beach Resort"
    },
    {
      "kind": "foto",
      "url": "https://hotbeach.com.br/wp-content/uploads/2026/05/MGL7506-scaled.jpg",
      "credito": "Hot Beach Resort — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hotbeach.com.br/hot-beach-resort",
      "alt": "MGL7506 scaled — Hot Beach Resort"
    },
    {
      "kind": "foto",
      "url": "https://hotbeach.com.br/wp-content/uploads/2024/10/Prancheta-1.png",
      "credito": "Hot Beach Resort — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hotbeach.com.br/hot-beach-resort",
      "alt": "Prancheta 1 — Hot Beach Resort"
    },
    {
      "kind": "foto",
      "url": "https://hotbeach.com.br/wp-content/uploads/2026/09/Prancheta-1-copia-6-e1728934642709.png",
      "credito": "Hot Beach Resort — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hotbeach.com.br/hot-beach-resort",
      "alt": "Prancheta 1 copia 6 e1728934642709 — Hot Beach Resort"
    },
    {
      "kind": "foto",
      "url": "https://hotbeach.com.br/wp-content/uploads/2026/08/promo-2.png",
      "credito": "Hot Beach Resort — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hotbeach.com.br/hot-beach-resort",
      "alt": "Foto de Hot Beach Resort (site oficial)"
    }
  ],
  "olp|Thermas Park Resort & Spa": [
    {
      "kind": "foto",
      "url": "https://hotbeach.com.br/wp-content/uploads/2026/08/opengraph-hbz.webp",
      "credito": "Thermas Park Resort & Spa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hotbeach.com.br/raizes/",
      "alt": "Opengraph hbz — Thermas Park Resort & Spa"
    },
    {
      "kind": "foto",
      "url": "https://hotbeach.com.br/wp-content/uploads/2024/10/Prancheta-1.png",
      "credito": "Thermas Park Resort & Spa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hotbeach.com.br/raizes/",
      "alt": "Prancheta 1 — Thermas Park Resort & Spa"
    },
    {
      "kind": "foto",
      "url": "https://hotbeach.com.br/wp-content/uploads/2026/09/Prancheta-1-copia-6-e1728934642709.png",
      "credito": "Thermas Park Resort & Spa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hotbeach.com.br/raizes/",
      "alt": "Prancheta 1 copia 6 e1728934642709 — Thermas Park Resort & Spa"
    },
    {
      "kind": "foto",
      "url": "https://hotbeach.com.br/wp-content/uploads/2026/08/promo-2.png",
      "credito": "Thermas Park Resort & Spa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hotbeach.com.br/raizes/",
      "alt": "Foto de Thermas Park Resort & Spa (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://hotbeach.com.br/wp-content/uploads/2024/04/hero-tpr-of-e1785267384658.jpg",
      "credito": "Thermas Park Resort & Spa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hotbeach.com.br/raizes/",
      "alt": "Hero tpr of e1785267384658 — Thermas Park Resort & Spa"
    }
  ],
  "olp|Thermas de Olimpia Resorts by Mercure": [
    {
      "kind": "foto",
      "url": "https://termasdeolimpiaresort.com.br/storage/imagens/mask-group-2-v1.webp",
      "credito": "Thermas de Olimpia Resorts by Mercure — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://termasdeolimpiaresort.com.br/",
      "alt": "Mask group 2 v1 — Thermas de Olimpia Resorts by Mercure"
    },
    {
      "kind": "foto",
      "url": "https://termasdeolimpiaresort.com.br/storage/imagens/design-sem-nome-13-v1.webp",
      "credito": "Thermas de Olimpia Resorts by Mercure — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://termasdeolimpiaresort.com.br/",
      "alt": "Design sem nome  v1 — Thermas de Olimpia Resorts by Mercure"
    },
    {
      "kind": "foto",
      "url": "https://termasdeolimpiaresort.com.br/storage/imagens/mhp-36-v1-1.webp",
      "credito": "Thermas de Olimpia Resorts by Mercure — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://termasdeolimpiaresort.com.br/",
      "alt": "Mhp  v1 1 — Thermas de Olimpia Resorts by Mercure"
    },
    {
      "kind": "foto",
      "url": "https://termasdeolimpiaresort.com.br/storage/pacotes/site-campanhas-2-1.webp",
      "credito": "Thermas de Olimpia Resorts by Mercure — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://termasdeolimpiaresort.com.br/",
      "alt": "Site campanhas 2 1 — Thermas de Olimpia Resorts by Mercure"
    },
    {
      "kind": "foto",
      "url": "https://termasdeolimpiaresort.com.br/storage/pacotes/site-campanhas-3-2.webp",
      "credito": "Thermas de Olimpia Resorts by Mercure — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://termasdeolimpiaresort.com.br/",
      "alt": "Site campanhas 3 2 — Thermas de Olimpia Resorts by Mercure"
    }
  ],
  "pgr|Pousada Aconchego na Praia": [
    {
      "kind": "foto",
      "url": "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1920,fit=crop/YyvoV60wznUB5ekN/img-20240412-wa0001-mnl3VoRMp3iMb24Z.jpg",
      "credito": "Pousada Aconchego na Praia — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadaaconchegonapraia.com.br/",
      "alt": "Img  wa0001 mnl3VoRMp3iMb24Z — Pousada Aconchego na Praia"
    },
    {
      "kind": "foto",
      "url": "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=590,fit=crop/YyvoV60wznUB5ekN/img-20240411-wa0036-Awvro37vEESpg2XW.jpg",
      "credito": "Pousada Aconchego na Praia — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadaaconchegonapraia.com.br/",
      "alt": "Img  wa0036 Awvro37vEESpg2XW — Pousada Aconchego na Praia"
    },
    {
      "kind": "foto",
      "url": "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,h=292,fit=crop/YyvoV60wznUB5ekN/img-20240411-wa0036-Awvro37vEESpg2XW.jpg",
      "credito": "Pousada Aconchego na Praia — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadaaconchegonapraia.com.br/",
      "alt": "Img  wa0036 Awvro37vEESpg2XW — Pousada Aconchego na Praia"
    },
    {
      "kind": "foto",
      "url": "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=404,fit=crop/YyvoV60wznUB5ekN/img-20240411-wa0018---copia-YyvoV1r19DfoDelr.jpg",
      "credito": "Pousada Aconchego na Praia — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadaaconchegonapraia.com.br/",
      "alt": "Img  wa0018 copia YyvoV1r19DfoDelr — Pousada Aconchego na Praia"
    },
    {
      "kind": "foto",
      "url": "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,h=394,fit=crop/YyvoV60wznUB5ekN/img-20240411-wa0018---copia-YyvoV1r19DfoDelr.jpg",
      "credito": "Pousada Aconchego na Praia — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadaaconchegonapraia.com.br/",
      "alt": "Img  wa0018 copia YyvoV1r19DfoDelr — Pousada Aconchego na Praia"
    }
  ],
  "pgr|Pousada Sobre as Pedras": [
    {
      "kind": "foto",
      "url": "https://pousadasobreaspedras.com.br/wp-content/themes/g5_helium/custom/images/site2.png",
      "credito": "Pousada Sobre as Pedras — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadasobreaspedras.com.br/",
      "alt": "Foto de Pousada Sobre as Pedras (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://pousadasobreaspedras.com.br/wp-content/uploads/2022/12/pousada-home.jpg",
      "credito": "Pousada Sobre as Pedras — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadasobreaspedras.com.br/",
      "alt": "Pousada home — Pousada Sobre as Pedras"
    },
    {
      "kind": "foto",
      "url": "https://pousadasobreaspedras.com.br/wp-content/uploads/2022/12/praia-da-Saudade-2-2-1024x1024-1.jpeg",
      "credito": "Pousada Sobre as Pedras — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadasobreaspedras.com.br/",
      "alt": "Praia da Saudade 2 2 1024x1024 1 — Pousada Sobre as Pedras"
    }
  ],
  "pgr|Tri Hotel Praia Grande": [
    {
      "kind": "foto",
      "url": "https://trihoteis.com/wp-content/uploads/2025/10/Praia_Grande_Fachada_03-768x512.webp",
      "credito": "Tri Hotel Praia Grande — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.trihoteis.com/praiagrande",
      "alt": "Praia Grande Fachada  768x512 — Tri Hotel Praia Grande"
    },
    {
      "kind": "foto",
      "url": "https://trihoteis.com/wp-content/uploads/2025/10/Praia_Grande_Fachada_03.webp",
      "credito": "Tri Hotel Praia Grande — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.trihoteis.com/praiagrande",
      "alt": "Praia Grande Fachada — Tri Hotel Praia Grande"
    },
    {
      "kind": "foto",
      "url": "https://trihoteis.com/wp-content/uploads/2025/09/CARDS_PRAIA_GRANDE_CAFE-300x194.png",
      "credito": "Tri Hotel Praia Grande — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.trihoteis.com/praiagrande",
      "alt": "CARDS PRAIA GRANDE CAFE 300x194 — Tri Hotel Praia Grande"
    },
    {
      "kind": "foto",
      "url": "https://trihoteis.com/wp-content/uploads/2026/04/CARDS_PRAIA_GRANDE_GASTRONOMIA-1536x994.png",
      "credito": "Tri Hotel Praia Grande — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.trihoteis.com/praiagrande",
      "alt": "CARDS PRAIA GRANDE GASTRONOMIA 1536x994 — Tri Hotel Praia Grande"
    },
    {
      "kind": "foto",
      "url": "https://trihoteis.com/wp-content/uploads/2026/04/CARDS_PRAIA_GRANDE_GASTRONOMIA.png",
      "credito": "Tri Hotel Praia Grande — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.trihoteis.com/praiagrande",
      "alt": "CARDS PRAIA GRANDE GASTRONOMIA — Tri Hotel Praia Grande"
    }
  ],
  "rib|Black Stream Hotel": [
    {
      "kind": "foto",
      "url": "https://streamhoteis.com.br/wp-content/uploads/2025/03/SUITE-EXECUTIVA-COM-HIDRO-SUPERIOR-4.jpg",
      "credito": "Black Stream Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://streamhoteis.com.br/",
      "alt": "SUITE EXECUTIVA COM HIDRO SUPERIOR 4 — Black Stream Hotel"
    },
    {
      "kind": "foto",
      "url": "https://streamhoteis.com.br/wp-content/uploads/2025/12/Suite-Executiva-com-Hidro​-SUPERIOR-9.png",
      "credito": "Black Stream Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://streamhoteis.com.br/",
      "alt": "Suite Executiva com Hidro​ SUPERIOR 9 — Black Stream Hotel"
    },
    {
      "kind": "foto",
      "url": "https://streamhoteis.com.br/wp-content/uploads/2025/12/Suite-Executiva-​-SUPERIOR-8-ANDAR-1.png",
      "credito": "Black Stream Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://streamhoteis.com.br/",
      "alt": "Suite Executiva ​ SUPERIOR 8 ANDAR 1 — Black Stream Hotel"
    },
    {
      "kind": "foto",
      "url": "https://streamhoteis.com.br/wp-content/uploads/2025/12/suite-superior-stream-6.png",
      "credito": "Black Stream Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://streamhoteis.com.br/",
      "alt": "Suite superior stream 6 — Black Stream Hotel"
    },
    {
      "kind": "foto",
      "url": "https://streamhoteis.com.br/wp-content/uploads/2025/12/CASAL-SUPERIOR-10.png",
      "credito": "Black Stream Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://streamhoteis.com.br/",
      "alt": "CASAL SUPERIOR — Black Stream Hotel"
    }
  ],
  "rib|JR Hotel Ribeirão Preto": [
    {
      "kind": "foto",
      "url": "https://jrhoteis.com.br/wp-content/uploads/2023/09/JRHoteis-Hotelaria-PresidentePrudente-Marilia-RibeiraoPreto-Unidade-Presidente-Prudente-min.png",
      "credito": "JR Hotel Ribeirão Preto — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://jrhoteis.com.br/",
      "alt": "JRHoteis Hotelaria PresidentePrudente Marilia RibeiraoPreto Unidade Presidente Prudente min — JR Hotel Ribeirão Preto"
    },
    {
      "kind": "foto",
      "url": "https://jrhoteis.com.br/wp-content/uploads/2023/09/JRHoteis-Hotelaria-PresidentePrudente-Marilia-RibeiraoPreto-Unidade-Marilia-min.png",
      "credito": "JR Hotel Ribeirão Preto — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://jrhoteis.com.br/",
      "alt": "JRHoteis Hotelaria PresidentePrudente Marilia RibeiraoPreto Unidade Marilia min — JR Hotel Ribeirão Preto"
    },
    {
      "kind": "foto",
      "url": "https://jrhoteis.com.br/wp-content/uploads/2023/09/JRHoteis-Hotelaria-PresidentePrudente-Marilia-RibeiraoPreto-Unidade-Ribeirao-Preto-min.png",
      "credito": "JR Hotel Ribeirão Preto — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://jrhoteis.com.br/",
      "alt": "JRHoteis Hotelaria PresidentePrudente Marilia RibeiraoPreto Unidade Ribeirao Preto min — JR Hotel Ribeirão Preto"
    },
    {
      "kind": "foto",
      "url": "https://jrhoteis.com.br/wp-content/uploads/2023/09/JRHoteis-Hotelaria-PresidentePrudente-Marilia-RibeiraoPreto-Cafe-da-Manha.jpg",
      "credito": "JR Hotel Ribeirão Preto — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://jrhoteis.com.br/",
      "alt": "JRHoteis Hotelaria PresidentePrudente Marilia RibeiraoPreto Cafe da Manha — JR Hotel Ribeirão Preto"
    },
    {
      "kind": "foto",
      "url": "https://jrhoteis.com.br/wp-content/uploads/2024/03/JRHoteis-Hotelaria-PresidentePrudente-Marilia-RibeiraoPreto-Vallet.jpg",
      "credito": "JR Hotel Ribeirão Preto — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://jrhoteis.com.br/",
      "alt": "JRHoteis Hotelaria PresidentePrudente Marilia RibeiraoPreto Vallet — JR Hotel Ribeirão Preto"
    }
  ],
  "rib|Le Privilège Mont Blanc": [
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/b6eb2529/dms3rep/multi/opt/predio-10-1920w.jpg",
      "credito": "Le Privilège Mont Blanc — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.montblancpremium.com.br/",
      "alt": "Predio  1920w — Le Privilège Mont Blanc"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/b6eb2529/dms3rep/multi/opt/sobre-d8d0ab55-2304w.jpg",
      "credito": "Le Privilège Mont Blanc — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.montblancpremium.com.br/",
      "alt": "Sobre d8d0ab55 2304w — Le Privilège Mont Blanc"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/b6eb2529/dms3rep/multi/opt/SPF+%286%29-2304w.JPG",
      "credito": "Le Privilège Mont Blanc — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.montblancpremium.com.br/",
      "alt": "SPF+(6) 2304w — Le Privilège Mont Blanc"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/b6eb2529/dms3rep/multi/opt/restaurante-09-2304w.jpg",
      "credito": "Le Privilège Mont Blanc — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.montblancpremium.com.br/",
      "alt": "Restaurante  2304w — Le Privilège Mont Blanc"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/b6eb2529/dms3rep/multi/opt/SSLS+%281%29-2304w.JPG",
      "credito": "Le Privilège Mont Blanc — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.montblancpremium.com.br/",
      "alt": "SSLS+(1) 2304w — Le Privilège Mont Blanc"
    }
  ],
  "rib|Stream Hotéis": [
    {
      "kind": "foto",
      "url": "https://streamhoteis.com.br/wp-content/uploads/2025/03/SUITE-EXECUTIVA-COM-HIDRO-SUPERIOR-4.jpg",
      "credito": "Stream Hotéis — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://streamhoteis.com.br/",
      "alt": "SUITE EXECUTIVA COM HIDRO SUPERIOR 4 — Stream Hotéis"
    },
    {
      "kind": "foto",
      "url": "https://streamhoteis.com.br/wp-content/uploads/2025/12/Suite-Executiva-com-Hidro​-SUPERIOR-9.png",
      "credito": "Stream Hotéis — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://streamhoteis.com.br/",
      "alt": "Suite Executiva com Hidro​ SUPERIOR 9 — Stream Hotéis"
    },
    {
      "kind": "foto",
      "url": "https://streamhoteis.com.br/wp-content/uploads/2025/12/Suite-Executiva-​-SUPERIOR-8-ANDAR-1.png",
      "credito": "Stream Hotéis — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://streamhoteis.com.br/",
      "alt": "Suite Executiva ​ SUPERIOR 8 ANDAR 1 — Stream Hotéis"
    },
    {
      "kind": "foto",
      "url": "https://streamhoteis.com.br/wp-content/uploads/2025/12/suite-superior-stream-6.png",
      "credito": "Stream Hotéis — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://streamhoteis.com.br/",
      "alt": "Suite superior stream 6 — Stream Hotéis"
    },
    {
      "kind": "foto",
      "url": "https://streamhoteis.com.br/wp-content/uploads/2025/12/CASAL-SUPERIOR-10.png",
      "credito": "Stream Hotéis — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://streamhoteis.com.br/",
      "alt": "CASAL SUPERIOR — Stream Hotéis"
    }
  ],
  "sao|Capsula Hotel São Paulo – Paulista": [
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/7425f170/dms3rep/multi/opt/SUITE-JR-1-1920w.jpeg",
      "credito": "Capsula Hotel São Paulo – Paulista — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.capsulahotel.com.br/",
      "alt": "SUITE JR 1 1920w — Capsula Hotel São Paulo – Paulista"
    }
  ],
  "sao|Golden Tower Pinheiros by Fênix Hotéis": [
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/d1102a73/dms3rep/multi/opt/42085786-1920w.jpg",
      "credito": "Golden Tower Pinheiros by Fênix Hotéis — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.goldentowerhotel.com.br/",
      "alt": "Foto de Golden Tower Pinheiros by Fênix Hotéis (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com//d1102a73/dms3rep/multi/opt/2-2304w.jpg",
      "credito": "Golden Tower Pinheiros by Fênix Hotéis — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.goldentowerhotel.com.br/",
      "alt": "Foto de Golden Tower Pinheiros by Fênix Hotéis (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com//d1102a73/dms3rep/multi/opt/Piscina+4-2304w.jpg",
      "credito": "Golden Tower Pinheiros by Fênix Hotéis — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.goldentowerhotel.com.br/",
      "alt": "Piscina+4 2304w — Golden Tower Pinheiros by Fênix Hotéis"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com//d1102a73/dms3rep/multi/opt/215098112-2304w.jpg",
      "credito": "Golden Tower Pinheiros by Fênix Hotéis — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.goldentowerhotel.com.br/",
      "alt": "Foto de Golden Tower Pinheiros by Fênix Hotéis (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com//d1102a73/dms3rep/multi/opt/20171109-193136-largejpg-2304w.jpg",
      "credito": "Golden Tower Pinheiros by Fênix Hotéis — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.goldentowerhotel.com.br/",
      "alt": "Largejpg 2304w — Golden Tower Pinheiros by Fênix Hotéis"
    }
  ],
  "sao|Hotel Emiliano": [
    {
      "kind": "foto",
      "url": "https://i0.wp.com/emiliano.com.br/wp-content/uploads/2016/09/suite-cubo1.jpg?fit=720%2C570&#038;ssl=1",
      "credito": "Hotel Emiliano — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://emiliano.com.br/",
      "alt": "Suite cubo1 — Hotel Emiliano"
    },
    {
      "kind": "foto",
      "url": "https://i0.wp.com/emiliano.com.br/wp-content/uploads/2016/09/suite-executiva1.jpg?fit=720%2C570&#038;ssl=1",
      "credito": "Hotel Emiliano — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://emiliano.com.br/",
      "alt": "Suite executiva1 — Hotel Emiliano"
    },
    {
      "kind": "foto",
      "url": "https://i0.wp.com/emiliano.com.br/wp-content/uploads/2023/12/emiliano.com.br-pagina-inicial-emiliano-tbf7262b-2.jpg?fit=2052%2C1625&#038;ssl=1",
      "credito": "Hotel Emiliano — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://emiliano.com.br/",
      "alt": "Emiliano.com.br pagina inicial emiliano tbf7262b 2 — Hotel Emiliano"
    },
    {
      "kind": "foto",
      "url": "https://i0.wp.com/emiliano.com.br/wp-content/uploads/2023/12/emiliano.com.br-pagina-inicial-emiliano-tbf7093b-2.jpg?fit=2052%2C1625&#038;ssl=1",
      "credito": "Hotel Emiliano — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://emiliano.com.br/",
      "alt": "Emiliano.com.br pagina inicial emiliano tbf7093b 2 — Hotel Emiliano"
    },
    {
      "kind": "foto",
      "url": "https://i0.wp.com/emiliano.com.br/wp-content/uploads/2023/12/emiliano.com.br-pagina-inicial-emiliano-tbf7271b.jpg?fit=2048%2C1621&#038;ssl=1",
      "credito": "Hotel Emiliano — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://emiliano.com.br/",
      "alt": "Emiliano.com.br pagina inicial emiliano tbf7271b — Hotel Emiliano"
    }
  ],
  "sao|Hotel Fasano São Paulo": [
    {
      "kind": "foto",
      "url": "https://prod-site-fasano-cms-static.s3.us-east-1.amazonaws.com/cms/Google_Fasano_96e7981e57.jpg",
      "credito": "Hotel Fasano São Paulo — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.fasano.com.br/",
      "alt": "Google Fasano 96e7981e57 — Hotel Fasano São Paulo"
    }
  ],
  "sao|Hotel Heritage": [
    {
      "kind": "foto",
      "url": "https://hotelheritage.com.br/assets/img/og-heritage.jpg",
      "credito": "Hotel Heritage — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hotelheritage.com.br/",
      "alt": "Og heritage — Hotel Heritage"
    },
    {
      "kind": "foto",
      "url": "https://hotelheritage.com.br/assets/img/pool-1-1000.webp",
      "credito": "Hotel Heritage — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hotelheritage.com.br/",
      "alt": "Foto de Hotel Heritage (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://hotelheritage.com.br/assets/img/heritage-a-1000.webp",
      "credito": "Hotel Heritage — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hotelheritage.com.br/",
      "alt": "Heritage a — Hotel Heritage"
    },
    {
      "kind": "foto",
      "url": "https://hotelheritage.com.br/assets/img/hh-lobby-1200.webp?v=6cb9267e",
      "credito": "Hotel Heritage — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hotelheritage.com.br/",
      "alt": "Hh lobby — Hotel Heritage"
    },
    {
      "kind": "foto",
      "url": "https://hotelheritage.com.br/assets/img/hh-cafe-hero-1024.webp?v=b15bf702",
      "credito": "Hotel Heritage — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hotelheritage.com.br/",
      "alt": "Hh cafe hero — Hotel Heritage"
    }
  ],
  "sao|Hotel Trianon Paulista": [
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/9ea33019/dms3rep/multi/opt/trianon-banner-01-1920w.webp",
      "credito": "Hotel Trianon Paulista — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.hoteltrianon.com.br/",
      "alt": "Trianon banner  1920w — Hotel Trianon Paulista"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/9ea33019/dms3rep/multi/opt/1.2-4351d520-4067faf8-2304w.jpg",
      "credito": "Hotel Trianon Paulista — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.hoteltrianon.com.br/",
      "alt": "1.2 4351d520 4067faf8 2304w — Hotel Trianon Paulista"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/9ea33019/dms3rep/multi/opt/1.2-4351d520-1920w.jpg",
      "credito": "Hotel Trianon Paulista — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.hoteltrianon.com.br/",
      "alt": "Foto de Hotel Trianon Paulista (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/9ea33019/dms3rep/multi/opt/masp-1920w.webp",
      "credito": "Hotel Trianon Paulista — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.hoteltrianon.com.br/",
      "alt": "Masp 1920w — Hotel Trianon Paulista"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/9ea33019/dms3rep/multi/opt/pq-trianon-1920w.webp",
      "credito": "Hotel Trianon Paulista — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.hoteltrianon.com.br/",
      "alt": "Pq trianon 1920w — Hotel Trianon Paulista"
    }
  ],
  "sao|Hotel WZ Jardins": [
    {
      "kind": "foto",
      "url": "https://wzhoteljardins.com.br/wp-content/uploads/2024/10/executivo-casal-quarto-wz-reserve-pelo-site-480x363.jpg",
      "credito": "Hotel WZ Jardins — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.wzhoteljardins.com.br/",
      "alt": "Executivo casal quarto wz reserve pelo site 480x363 — Hotel WZ Jardins"
    },
    {
      "kind": "foto",
      "url": "https://wzhoteljardins.com.br/wp-content/uploads/2024/10/executivo-casal-quarto-wz-reserve-pelo-site.jpg",
      "credito": "Hotel WZ Jardins — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.wzhoteljardins.com.br/",
      "alt": "Executivo casal quarto wz reserve pelo site — Hotel WZ Jardins"
    },
    {
      "kind": "foto",
      "url": "https://wzhoteljardins.com.br/wp-content/uploads/2024/10/executivo-twin-quarto-wz-reserve-pelo-site.jpg-480x270.png",
      "credito": "Hotel WZ Jardins — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.wzhoteljardins.com.br/",
      "alt": "Executivo twin quarto wz reserve pelo site.jpg 480x270 — Hotel WZ Jardins"
    },
    {
      "kind": "foto",
      "url": "https://wzhoteljardins.com.br/wp-content/uploads/2024/10/executivo-twin-quarto-wz-reserve-pelo-site.jpg.png",
      "credito": "Hotel WZ Jardins — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.wzhoteljardins.com.br/",
      "alt": "Executivo twin quarto wz reserve pelo site.jpg — Hotel WZ Jardins"
    },
    {
      "kind": "foto",
      "url": "https://wzhoteljardins.com.br/wp-content/uploads/2024/10/standard-twin-quarto-wz-reserve-pelo-site-1-480x363.jpg",
      "credito": "Hotel WZ Jardins — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.wzhoteljardins.com.br/",
      "alt": "Standard twin quarto wz reserve pelo site 1 480x363 — Hotel WZ Jardins"
    }
  ],
  "sao|L'Hotel PortoBay São Paulo": [
    {
      "kind": "foto",
      "url": "https://cms.portobay.com/media/rm2dxpb2/lhpbsp_lobby_1_site.jpg",
      "credito": "L'Hotel PortoBay São Paulo — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.portobay.com/en/hotels/sao-paulo-hotels/l-hotel-portobay-sao-paulo/",
      "alt": "Lhpbsp lobby 1 site — L'Hotel PortoBay São Paulo"
    }
  ],
  "sao|Mercure São Paulo Paulista": [
    {
      "kind": "foto",
      "url": "https://m.ahstatic.com/is/image/accorhotels/aja_p_3623-36:4by3?$2048_1536$",
      "credito": "Site oficial da casa",
      "fonte": "Site oficial",
      "fonteUrl": "https://all.accor.com/hotel/5176/index.pt-br.shtml",
      "alt": "Mercure São Paulo Paulista — foto do site oficial"
    },
    {
      "kind": "foto",
      "url": "https://m.ahstatic.com/is/image/accorhotels/aja_p_5864-89:4by3?$2048_1536$",
      "credito": "Site oficial da casa",
      "fonte": "Site oficial",
      "fonteUrl": "https://all.accor.com/hotel/5176/index.pt-br.shtml",
      "alt": "Mercure São Paulo Paulista — foto do site oficial"
    },
    {
      "kind": "foto",
      "url": "https://m.ahstatic.com/is/image/accorhotels/HCM_P_6968415:4by3?$2048_1536$",
      "credito": "Site oficial da casa",
      "fonte": "Site oficial",
      "fonteUrl": "https://all.accor.com/hotel/5176/index.pt-br.shtml",
      "alt": "Mercure São Paulo Paulista — foto do site oficial"
    },
    {
      "kind": "foto",
      "url": "https://m.ahstatic.com/is/image/accorhotels/HCM_P_2119333:4by3?$2048_1536$",
      "credito": "Site oficial da casa",
      "fonte": "Site oficial",
      "fonteUrl": "https://all.accor.com/hotel/5176/index.pt-br.shtml",
      "alt": "Mercure São Paulo Paulista — foto do site oficial"
    },
    {
      "kind": "foto",
      "url": "https://m.ahstatic.com/is/image/accorhotels/WidgetSignature",
      "credito": "Site oficial da casa",
      "fonte": "Site oficial",
      "fonteUrl": "https://all.accor.com/hotel/5176/index.pt-br.shtml",
      "alt": "Mercure São Paulo Paulista — foto do site oficial"
    }
  ],
  "sao|Pullman São Paulo Vila Olímpia": [
    {
      "kind": "foto",
      "url": "https://all.accor.com/fact-sheet/assets/images/flight-and-hotel-offer.png",
      "credito": "Pullman São Paulo Vila Olímpia — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://all.accor.com/hotel/8938/index.pt-br.shtml",
      "alt": "Flight and hotel offer — Pullman São Paulo Vila Olímpia"
    }
  ],
  "sao|Rosewood São Paulo": [
    {
      "kind": "foto",
      "url": "https://images.rosewoodhotels.com/is/image/rwhg/rosewood-sao-paulo-exterior",
      "credito": "Site oficial da casa",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.rosewoodhotels.com/en/sao-paulo",
      "alt": "Rosewood São Paulo — foto do site oficial"
    }
  ],
  "sao|TRYP by Wyndham São Paulo Paulista Paraíso": [
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/4866bc53/dms3rep/multi/opt/opengraph-1920w.jpg",
      "credito": "TRYP by Wyndham São Paulo Paulista Paraíso — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.tryppaulistaparaiso.com.br/",
      "alt": "Opengraph 1920w — TRYP by Wyndham São Paulo Paulista Paraíso"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/4866bc53/dms3rep/multi/opt/54982_entrance_view-1920w.jpg",
      "credito": "TRYP by Wyndham São Paulo Paulista Paraíso — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.tryppaulistaparaiso.com.br/",
      "alt": "Entrance view 1920w — TRYP by Wyndham São Paulo Paulista Paraíso"
    },
    {
      "kind": "foto",
      "url": "https://media.omnibees.com/Images/10649/RoomTypes/640x426/5195675.jpg",
      "credito": "TRYP by Wyndham São Paulo Paulista Paraíso — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.tryppaulistaparaiso.com.br/",
      "alt": "Foto de TRYP by Wyndham São Paulo Paulista Paraíso (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://media.omnibees.com/Images/10649/RoomTypes/640x426/5195698.jpg",
      "credito": "TRYP by Wyndham São Paulo Paulista Paraíso — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.tryppaulistaparaiso.com.br/",
      "alt": "Foto de TRYP by Wyndham São Paulo Paulista Paraíso (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://media.omnibees.com/Images/10649/RoomTypes/640x426/5195715.jpg",
      "credito": "TRYP by Wyndham São Paulo Paulista Paraíso — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.tryppaulistaparaiso.com.br/",
      "alt": "Foto de TRYP by Wyndham São Paulo Paulista Paraíso (site oficial)"
    }
  ],
  "sao|Vila Galé Paulista": [
    {
      "kind": "foto",
      "url": "https://d2h50f2ee3zau3.cloudfront.net/app/uploads/2026/03/11161846/vg-paulista-piscina-6_baixa.jpg",
      "credito": "Vila Galé Paulista — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.vilagale.com/pt-br/hoteis-brasil/hoteis-sao-paulo/vila-gale-paulista/",
      "alt": "Vg paulista piscina 6 baixa — Vila Galé Paulista"
    },
    {
      "kind": "foto",
      "url": "https://d2h50f2ee3zau3.cloudfront.net/app/uploads/2026/03/11162310/vg-santa-cruz_exteriores_6_baixa_header-2.jpg",
      "credito": "Vila Galé Paulista — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.vilagale.com/pt-br/hoteis-brasil/hoteis-sao-paulo/vila-gale-paulista/",
      "alt": "Vg santa cruz exteriores 6 baixa header 2 — Vila Galé Paulista"
    },
    {
      "kind": "foto",
      "url": "https://d2h50f2ee3zau3.cloudfront.net/app/uploads/2026/07/20174431/vg-collection-s-miguel-piscina-13_baixa-1.webp",
      "credito": "Vila Galé Paulista — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.vilagale.com/pt-br/hoteis-brasil/hoteis-sao-paulo/vila-gale-paulista/",
      "alt": "Vg collection s miguel piscina  baixa 1 — Vila Galé Paulista"
    },
    {
      "kind": "foto",
      "url": "https://d2h50f2ee3zau3.cloudfront.net/app/uploads/2026/12/14120017/VG-Braga-Hero-960x960.webp",
      "credito": "Vila Galé Paulista — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.vilagale.com/pt-br/hoteis-brasil/hoteis-sao-paulo/vila-gale-paulista/",
      "alt": "VG Braga Hero 960x960 — Vila Galé Paulista"
    },
    {
      "kind": "foto",
      "url": "https://d2h50f2ee3zau3.cloudfront.net/app/uploads/2026/12/14120017/VG-Braga-Hero-400x400.webp",
      "credito": "Vila Galé Paulista — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.vilagale.com/pt-br/hoteis-brasil/hoteis-sao-paulo/vila-gale-paulista/",
      "alt": "VG Braga Hero 400x400 — Vila Galé Paulista"
    }
  ],
  "sao|ibis São Paulo Paulista": [
    {
      "kind": "foto",
      "url": "https://all.accor.com/fact-sheet/assets/images/mid/restaurant-1024x768.png",
      "credito": "ibis São Paulo Paulista — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://all.accor.com/hotel/3735/index.pt-br.shtml",
      "alt": "Restaurant 1024x768 — ibis São Paulo Paulista"
    }
  ],
  "sao|ibis budget São Paulo Paulista": [
    {
      "kind": "foto",
      "url": "https://m.ahstatic.com/is/image/accorhotels/aja_p_5258-77:4by3?$2048_1536$",
      "credito": "Site oficial da casa",
      "fonte": "Site oficial",
      "fonteUrl": "https://all.accor.com/hotel/5323/index.pt-br.shtml",
      "alt": "ibis budget São Paulo Paulista — foto do site oficial"
    },
    {
      "kind": "foto",
      "url": "https://m.ahstatic.com/is/image/accorhotels/HCM_P_6454769:4by3?$2048_1536$",
      "credito": "Site oficial da casa",
      "fonte": "Site oficial",
      "fonteUrl": "https://all.accor.com/hotel/5323/index.pt-br.shtml",
      "alt": "ibis budget São Paulo Paulista — foto do site oficial"
    },
    {
      "kind": "foto",
      "url": "https://m.ahstatic.com/is/image/accorhotels/HCM_P_4070495:4by3?$2048_1536$",
      "credito": "Site oficial da casa",
      "fonte": "Site oficial",
      "fonteUrl": "https://all.accor.com/hotel/5323/index.pt-br.shtml",
      "alt": "ibis budget São Paulo Paulista — foto do site oficial"
    },
    {
      "kind": "foto",
      "url": "https://m.ahstatic.com/is/image/accorhotels/HCM_P_9732179:4by3?$2048_1536$",
      "credito": "Site oficial da casa",
      "fonte": "Site oficial",
      "fonteUrl": "https://all.accor.com/hotel/5323/index.pt-br.shtml",
      "alt": "ibis budget São Paulo Paulista — foto do site oficial"
    },
    {
      "kind": "foto",
      "url": "https://m.ahstatic.com/is/image/accorhotels/WidgetSignature",
      "credito": "Site oficial da casa",
      "fonte": "Site oficial",
      "fonteUrl": "https://all.accor.com/hotel/5323/index.pt-br.shtml",
      "alt": "ibis budget São Paulo Paulista — foto do site oficial"
    }
  ],
  "sap|Chalé Luiz": [
    {
      "kind": "foto",
      "url": "https://chaleluiz.com.br/img/Grid-01.webp",
      "credito": "Chalé Luiz — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://chaleluiz.com.br/",
      "alt": "Foto de Chalé Luiz (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://chaleluiz.com.br/img/Grid-03.webp",
      "credito": "Chalé Luiz — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://chaleluiz.com.br/",
      "alt": "Foto de Chalé Luiz (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://chaleluiz.com.br/img/Grid-02.webp",
      "credito": "Chalé Luiz — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://chaleluiz.com.br/",
      "alt": "Foto de Chalé Luiz (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://chaleluiz.com.br/img/piscina/01.png",
      "credito": "Chalé Luiz — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://chaleluiz.com.br/",
      "alt": "Foto de Chalé Luiz (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://chaleluiz.com.br/img/piscina/02.png",
      "credito": "Chalé Luiz — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://chaleluiz.com.br/",
      "alt": "Foto de Chalé Luiz (site oficial)"
    }
  ],
  "sap|Chalés Pedra do Baú": [
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/28d299_5a1ddfb3e7cd4a9192019e016a754520~mv2.png",
      "credito": "Chalés Pedra do Baú — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.chalespedradobau.com.br/",
      "alt": "28d299 5a1ddfb3e7cd4a9192019e016a754520~mv2 — Chalés Pedra do Baú"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/28d299_26c992d5c44c409384644e2444e8623b~mv2_d_1980_1322_s_2.jpg/v1/fill/w_676,h_450,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/bau6.jpg",
      "credito": "Chalés Pedra do Baú — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.chalespedradobau.com.br/",
      "alt": "Foto de Chalés Pedra do Baú (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/9ad937_92b5c89809544e9d99991f646f6b265b~mv2.jpg/v1/fill/w_354,h_237,q_90,enc_avif,quality_auto/9ad937_92b5c89809544e9d99991f646f6b265b~mv2.jpg",
      "credito": "Chalés Pedra do Baú — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.chalespedradobau.com.br/",
      "alt": "Foto de Chalés Pedra do Baú (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/9ad937_336fe8832631437d8a3cb0b773b922c2~mv2.jpg/v1/fill/w_264,h_177,q_90,enc_avif,quality_auto/9ad937_336fe8832631437d8a3cb0b773b922c2~mv2.jpg",
      "credito": "Chalés Pedra do Baú — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.chalespedradobau.com.br/",
      "alt": "Foto de Chalés Pedra do Baú (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/9ad937_44b9102bde2340e69a016aa8d74cb510~mv2.jpg/v1/fill/w_264,h_176,q_90,enc_avif,quality_auto/9ad937_44b9102bde2340e69a016aa8d74cb510~mv2.jpg",
      "credito": "Chalés Pedra do Baú — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.chalespedradobau.com.br/",
      "alt": "9ad937 44b9102bde2340e69a016aa8d74cb510~mv2 — Chalés Pedra do Baú"
    }
  ],
  "seb|Amoreiras Hotel Pousada": [
    {
      "kind": "foto",
      "url": "https://amoreiras.maresias.com/identidade/share.png?v=2",
      "credito": "Amoreiras Hotel Pousada — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://amoreiras.maresias.com/",
      "alt": "Foto de Amoreiras Hotel Pousada (site oficial)"
    }
  ],
  "seb|Beach Hotel Maresias": [
    {
      "kind": "foto",
      "url": "https://d1yei2z3i6k35z.cloudfront.net/10605335/6ae8b8bf743ae2.95082295_02_maresias_fachada_pe_na_areia.webp",
      "credito": "Beach Hotel Maresias — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.maresiasbeachhotel.com.br/",
      "alt": "6ae8b8bf743ae2.  maresias fachada pe na areia — Beach Hotel Maresias"
    },
    {
      "kind": "foto",
      "url": "https://d1yei2z3i6k35z.cloudfront.net/10605335/6ae89fa8ba9a13.58119293_692c4379-a4f3-419f-8a63-5b4038bafded.png",
      "credito": "Beach Hotel Maresias — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.maresiasbeachhotel.com.br/",
      "alt": "6ae89fa8ba9a13. 692c4379 a4f3 419f 8a63 5b4038bafded — Beach Hotel Maresias"
    },
    {
      "kind": "foto",
      "url": "https://d1yei2z3i6k35z.cloudfront.net/10605335/6ae8b87c7f0b70.78040394_01_maresias_vista_aerea_piscina_praia.webp",
      "credito": "Beach Hotel Maresias — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.maresiasbeachhotel.com.br/",
      "alt": "6ae8b87c7f0b70.  maresias vista aerea piscina praia — Beach Hotel Maresias"
    },
    {
      "kind": "foto",
      "url": "https://d1yei2z3i6k35z.cloudfront.net/10605335/6ae8b886978635.05569317_02_maresias_fachada_pe_na_areia.webp",
      "credito": "Beach Hotel Maresias — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.maresiasbeachhotel.com.br/",
      "alt": "6ae8b886978635.  maresias fachada pe na areia — Beach Hotel Maresias"
    },
    {
      "kind": "foto",
      "url": "https://d1yei2z3i6k35z.cloudfront.net/10605335/6ae8b88fb48b41.83096248_03_maresias_parque_aquatico_vista_superior.webp",
      "credito": "Beach Hotel Maresias — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.maresiasbeachhotel.com.br/",
      "alt": "6ae8b88fb48b41.  maresias parque aquatico vista superior — Beach Hotel Maresias"
    }
  ],
  "seb|Hotel Maui Maresias": [
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com//92eb38c1/dms3rep/multi/opt/IMG_1835-1920w.JPG",
      "credito": "Hotel Maui Maresias — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.mauimaresias.com.br/",
      "alt": "IMG  1920w — Hotel Maui Maresias"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/92eb38c1/dms3rep/multi/opt/Maui+2-7-1920w.jpeg",
      "credito": "Hotel Maui Maresias — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.mauimaresias.com.br/",
      "alt": "Maui+2 7 1920w — Hotel Maui Maresias"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com//92eb38c1/dms3rep/multi/opt/08082F98-F1DB-4D04-8316-3B7DC5CA735F-1920w.png",
      "credito": "Hotel Maui Maresias — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.mauimaresias.com.br/",
      "alt": "Foto de Hotel Maui Maresias (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/92eb38c1/dms3rep/multi/opt/Maui+Drone+Shots-1920w.jpg",
      "credito": "Hotel Maui Maresias — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.mauimaresias.com.br/",
      "alt": "Maui+Drone+Shots 1920w — Hotel Maui Maresias"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com//92eb38c1/dms3rep/multi/opt/3CCF5F90-8DCC-4C70-B484-DF419C80ABCE-1920w.png",
      "credito": "Hotel Maui Maresias — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.mauimaresias.com.br/",
      "alt": "3CCF5F90 8DCC 4C70 B484 DF419C80ABCE 1920w — Hotel Maui Maresias"
    }
  ],
  "seb|Hotel Pousada Katmandu": [
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/25c1aa_fd5796a9eeed4cb9af6a019c8052e5eb.png/v1/fill/w_163,h_163,al_c,lg_1,q_85,enc_avif,quality_auto/25c1aa_fd5796a9eeed4cb9af6a019c8052e5eb.png",
      "credito": "Hotel Pousada Katmandu — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.pousadakatmandu.com.br/",
      "alt": "25c1aa fd5796a9eeed4cb9af6a019c8052e5eb — Hotel Pousada Katmandu"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/25c1aa_c7e89f9d607340bcbf69b83171211db7.png/v1/fill/w_395,h_173,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/25c1aa_c7e89f9d607340bcbf69b83171211db7.png",
      "credito": "Hotel Pousada Katmandu — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.pousadakatmandu.com.br/",
      "alt": "25c1aa c7e89f9d607340bcbf69b83171211db7 — Hotel Pousada Katmandu"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/1ccbb6_7c8dd931335c4657b2aa51a57bd6b914.png/v1/fill/w_82,h_108,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/1ccbb6_7c8dd931335c4657b2aa51a57bd6b914.png",
      "credito": "Hotel Pousada Katmandu — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.pousadakatmandu.com.br/",
      "alt": "1ccbb6 7c8dd931335c4657b2aa51a57bd6b914 — Hotel Pousada Katmandu"
    }
  ],
  "seb|Pousada Porto Mare": [
    {
      "kind": "foto",
      "url": "https://pousadaportomare.com.br/wp-content/uploads/2026/05/cropped-ORIGINAL-1-1.png",
      "credito": "Pousada Porto Mare — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadaportomare.com.br/",
      "alt": "Cropped ORIGINAL 1 1 — Pousada Porto Mare"
    },
    {
      "kind": "foto",
      "url": "https://pousadaportomare.com.br/wp-content/uploads/2023/07/xL0AVdrq.png",
      "credito": "Pousada Porto Mare — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadaportomare.com.br/",
      "alt": "XL0AVdrq — Pousada Porto Mare"
    },
    {
      "kind": "foto",
      "url": "https://pousadaportomare.com.br/wp-content/uploads/2026/12/pousada-sustentavel-maresias-piscina-porto-mare.jpg",
      "credito": "Pousada Porto Mare — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadaportomare.com.br/",
      "alt": "Pousada sustentavel maresias piscina porto mare — Pousada Porto Mare"
    },
    {
      "kind": "foto",
      "url": "https://pousadaportomare.com.br/wp-content/uploads/2026/12/pousada-sustentavel-maresias-piscina-porto-mare-225x300.jpg",
      "credito": "Pousada Porto Mare — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadaportomare.com.br/",
      "alt": "Pousada sustentavel maresias piscina porto mare 225x300 — Pousada Porto Mare"
    },
    {
      "kind": "foto",
      "url": "https://pousadaportomare.com.br/wp-content/uploads/2026/12/playground-jardim-pousada-porto-mare-maresias.jpg",
      "credito": "Pousada Porto Mare — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadaportomare.com.br/",
      "alt": "Playground jardim pousada porto mare maresias — Pousada Porto Mare"
    }
  ],
  "seb|Pousada Tambayba": [
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/816b53b2/dms3rep/multi/opt/C%C3%B3pia+de+Recep%C3%A7%C3%A3o-1920w.jpg",
      "credito": "Pousada Tambayba — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.tambayba.com.br/",
      "alt": "Cópia+de+Recepção 1920w — Pousada Tambayba"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/816b53b2/dms3rep/multi/opt/1-558w.jpeg",
      "credito": "Pousada Tambayba — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.tambayba.com.br/",
      "alt": "Foto de Pousada Tambayba (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/816b53b2/dms3rep/multi/opt/1-e1f25158-558w.jpeg",
      "credito": "Pousada Tambayba — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.tambayba.com.br/",
      "alt": "Foto de Pousada Tambayba (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/816b53b2/dms3rep/multi/opt/C%C3%B3pia+de+IMG_5445-506cffcc-1920w.jpg",
      "credito": "Pousada Tambayba — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.tambayba.com.br/",
      "alt": "Cópia+de+IMG  506cffcc 1920w — Pousada Tambayba"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/816b53b2/dms3rep/multi/opt/C%C3%B3pia+de+IMG_1316-1920w.jpg",
      "credito": "Pousada Tambayba — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.tambayba.com.br/",
      "alt": "Cópia+de+IMG  1920w — Pousada Tambayba"
    }
  ],
  "seb|Pousada Toca da Praia": [
    {
      "kind": "foto",
      "url": "https://tocadapraia.com.br/wp-content/uploads/2026/07/IMG_4902-768x1024.jpg",
      "credito": "Pousada Toca da Praia — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://tocadapraia.com.br",
      "alt": "IMG  768x1024 — Pousada Toca da Praia"
    },
    {
      "kind": "foto",
      "url": "https://tocadapraia.com.br/wp-content/uploads/2026/07/IMG_4926-768x1024.jpg",
      "credito": "Pousada Toca da Praia — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://tocadapraia.com.br",
      "alt": "IMG  768x1024 — Pousada Toca da Praia"
    },
    {
      "kind": "foto",
      "url": "https://tocadapraia.com.br/wp-content/uploads/2026/07/IMG_4927-1-768x1024.jpg",
      "credito": "Pousada Toca da Praia — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://tocadapraia.com.br",
      "alt": "IMG  1 768x1024 — Pousada Toca da Praia"
    },
    {
      "kind": "foto",
      "url": "https://tocadapraia.com.br/wp-content/uploads/2026/07/IMG_4930-768x1024.jpg",
      "credito": "Pousada Toca da Praia — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://tocadapraia.com.br",
      "alt": "IMG  768x1024 — Pousada Toca da Praia"
    },
    {
      "kind": "foto",
      "url": "https://tocadapraia.com.br/wp-content/uploads/2026/07/IMG_4936-768x1024.jpg",
      "credito": "Pousada Toca da Praia — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://tocadapraia.com.br",
      "alt": "IMG  768x1024 — Pousada Toca da Praia"
    }
  ],
  "seb|Pousada Villa Blu Maresias": [
    {
      "kind": "foto",
      "url": "https://www.villablumaresias.com.br/media/pousada-piscina-entardecer-20-1200.webp",
      "credito": "Pousada Villa Blu Maresias — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.villablumaresias.com.br/",
      "alt": "Pousada piscina entardecer — Pousada Villa Blu Maresias"
    },
    {
      "kind": "foto",
      "url": "https://www.villablumaresias.com.br/media/suite-economica-49-1200.webp",
      "credito": "Pousada Villa Blu Maresias — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.villablumaresias.com.br/",
      "alt": "Suite economica — Pousada Villa Blu Maresias"
    },
    {
      "kind": "foto",
      "url": "https://www.villablumaresias.com.br/media/suite-standard-28-1200.webp",
      "credito": "Pousada Villa Blu Maresias — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.villablumaresias.com.br/",
      "alt": "Suite standard — Pousada Villa Blu Maresias"
    },
    {
      "kind": "foto",
      "url": "https://www.villablumaresias.com.br/media/suite-deluxe-41-1200.webp",
      "credito": "Pousada Villa Blu Maresias — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.villablumaresias.com.br/",
      "alt": "Suite deluxe — Pousada Villa Blu Maresias"
    },
    {
      "kind": "foto",
      "url": "https://www.villablumaresias.com.br/media/apartamento-71-1200.webp",
      "credito": "Pousada Villa Blu Maresias — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.villablumaresias.com.br/",
      "alt": "Apartamento — Pousada Villa Blu Maresias"
    }
  ],
  "seb|Pousada da Lua Maresias (Lua Chalés)": [
    {
      "kind": "foto",
      "url": "https://www.luachalesmaresias.com.br/img/entrada-noturna-pousada.jpg",
      "credito": "Pousada da Lua Maresias (Lua Chalés) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.luachales.com.br/",
      "alt": "Entrada noturna pousada — Pousada da Lua Maresias (Lua Chalés)"
    },
    {
      "kind": "foto",
      "url": "https://www.luachalesmaresias.com.br/img/piscina-panoramica.png",
      "credito": "Pousada da Lua Maresias (Lua Chalés) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.luachales.com.br/",
      "alt": "Piscina panoramica — Pousada da Lua Maresias (Lua Chalés)"
    },
    {
      "kind": "foto",
      "url": "https://www.luachalesmaresias.com.br/img/chale-entrada-privativa.jpeg",
      "credito": "Pousada da Lua Maresias (Lua Chalés) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.luachales.com.br/",
      "alt": "Chale entrada privativa — Pousada da Lua Maresias (Lua Chalés)"
    },
    {
      "kind": "foto",
      "url": "https://www.luachales.com.br/img/quarto-duas-camas.jpeg",
      "credito": "Pousada da Lua Maresias (Lua Chalés) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.luachales.com.br/",
      "alt": "Quarto duas camas — Pousada da Lua Maresias (Lua Chalés)"
    },
    {
      "kind": "foto",
      "url": "https://www.luachales.com.br/img/cafe-da-manha.jpeg",
      "credito": "Pousada da Lua Maresias (Lua Chalés) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.luachales.com.br/",
      "alt": "Cafe da manha — Pousada da Lua Maresias (Lua Chalés)"
    }
  ],
  "srq|Hotel Cordialle": [
    {
      "kind": "foto",
      "url": "https://hotelcordialle.com.br/assets/uploads/090756b7426b983b52a3db7a89535a9e.jpg",
      "credito": "Hotel Cordialle — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hotelcordialle.com.br/",
      "alt": "Foto de Hotel Cordialle (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://hotelcordialle.com.br/assets/images/7121201cdf490039c747c11ab9ac690a.png",
      "credito": "Hotel Cordialle — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hotelcordialle.com.br/",
      "alt": "7121201cdf490039c747c11ab9ac690a — Hotel Cordialle"
    },
    {
      "kind": "foto",
      "url": "https://hotelcordialle.com.br/assets/images/87816f9688c99d2af819ca71118ef0a6.jpg",
      "credito": "Hotel Cordialle — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hotelcordialle.com.br/",
      "alt": "Foto de Hotel Cordialle (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://hotelcordialle.com.br/assets/images/cd7e23d0768b70c3feee82b278a3b6ff.png",
      "credito": "Hotel Cordialle — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hotelcordialle.com.br/",
      "alt": "Cd7e23d0768b70c3feee82b278a3b6ff — Hotel Cordialle"
    },
    {
      "kind": "foto",
      "url": "https://hotelcordialle.com.br/assets/images/bg4.jpg",
      "credito": "Hotel Cordialle — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hotelcordialle.com.br/",
      "alt": "Foto de Hotel Cordialle (site oficial)"
    }
  ],
  "srq|Hotel Villa Rossa": [
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/ec08b9c2/dms3rep/multi/opt/Villa+Rossa-106-2304w.jpg",
      "credito": "Hotel Villa Rossa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.villarossa.com.br/",
      "alt": "Villa+Rossa  2304w — Hotel Villa Rossa"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/ec08b9c2/dms3rep/multi/opt/banner-nova-home_02-1920w.jpg",
      "credito": "Hotel Villa Rossa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.villarossa.com.br/",
      "alt": "Banner nova home  1920w — Hotel Villa Rossa"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/ec08b9c2/dms3rep/multi/opt/capa+site+-+banner+%287%29-1920w.png",
      "credito": "Hotel Villa Rossa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.villarossa.com.br/",
      "alt": "Capa+site+ +banner+(7) 1920w — Hotel Villa Rossa"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/ec08b9c2/dms3rep/multi/opt/capa+site+-+banner+%286%29-10297689-1920w.png",
      "credito": "Hotel Villa Rossa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.villarossa.com.br/",
      "alt": "Capa+site+ +banner+(6)  1920w — Hotel Villa Rossa"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/ec08b9c2/dms3rep/multi/opt/capa+site+-+banner+%285%29-2aae38c1-1920w.png",
      "credito": "Hotel Villa Rossa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.villarossa.com.br/",
      "alt": "Capa+site+ +banner+(5) 2aae38c1 1920w — Hotel Villa Rossa"
    }
  ],
  "srq|Pousada Acalanto": [
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/bf75e4_2bd201f268ae49eeb3637691dbb0a648~mv2.png/v1/fill/w_80,h_142,al_c,q_85,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/bf75e4_2bd201f268ae49eeb3637691dbb0a648~mv2.png",
      "credito": "Pousada Acalanto — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.pousadaacalanto.com.br/",
      "alt": "Bf75e4 2bd201f268ae49eeb3637691dbb0a648~mv2 — Pousada Acalanto"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/bf75e4_10f7f98513ca4d4a95dcbbf701f68ce5~mv2.png/v1/fill/w_78,h_96,al_c,q_85,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/bf75e4_10f7f98513ca4d4a95dcbbf701f68ce5~mv2.png",
      "credito": "Pousada Acalanto — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.pousadaacalanto.com.br/",
      "alt": "Bf75e4 10f7f98513ca4d4a95dcbbf701f68ce5~mv2 — Pousada Acalanto"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/bf75e4_2fe68f208b4c40198abf72af68569c88~mv2.png/v1/fill/w_78,h_96,al_c,q_85,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/bf75e4_2fe68f208b4c40198abf72af68569c88~mv2.png",
      "credito": "Pousada Acalanto — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.pousadaacalanto.com.br/",
      "alt": "Bf75e4 2fe68f208b4c40198abf72af68569c88~mv2 — Pousada Acalanto"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/bf75e4_398ee47151684ee58e0699bc3fb9a426~mv2.jpg/v1/crop/x_0,y_714,w_4284,h_4284/fill/w_303,h_303,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/IMG_3393.jpg",
      "credito": "Pousada Acalanto — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.pousadaacalanto.com.br/",
      "alt": "Foto de Pousada Acalanto (site oficial)"
    }
  ],
  "srq|Rancho do Edy Pousada": [
    {
      "kind": "foto",
      "url": "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/lovp_3qsvg2kzmp8pz99rxpr4e9nf43/1f1ea0b7f31f4c61cee29cdce86499a3_1797272477707.png",
      "credito": "Rancho do Edy Pousada — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://ranchodoedy.com.br/",
      "alt": "1f1ea0b7f31f4c61cee29cdce86499a3 — Rancho do Edy Pousada"
    }
  ],
  "uba|Hotel São Charbel": [
    {
      "kind": "foto",
      "url": "https://hotelsaocharbel.com.br/media/cache/00/8b/008b71ddc753e36dec94ffc028ee16bd.jpg",
      "credito": "Hotel São Charbel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hotelsaocharbel.com.br/",
      "alt": "008b71ddc753e36dec94ffc028ee16bd — Hotel São Charbel"
    },
    {
      "kind": "foto",
      "url": "https://hotelsaocharbel.com.br/media/cache/a0/47/a047a427fe399f7d35adedb78662a8bf.jpg",
      "credito": "Hotel São Charbel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hotelsaocharbel.com.br/",
      "alt": "A047a427fe399f7d35adedb78662a8bf — Hotel São Charbel"
    },
    {
      "kind": "foto",
      "url": "https://hotelsaocharbel.com.br/media/cache/d0/ed/d0ed443faeb021fcd52ee8284234f223.jpg",
      "credito": "Hotel São Charbel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hotelsaocharbel.com.br/",
      "alt": "D0ed443faeb021fcd52ee8284234f223 — Hotel São Charbel"
    },
    {
      "kind": "foto",
      "url": "https://hotelsaocharbel.com.br/media/cache/08/9d/089d9efd966736b545385825dbbb46d3.jpg",
      "credito": "Hotel São Charbel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hotelsaocharbel.com.br/",
      "alt": "089d9efd966736b545385825dbbb46d3 — Hotel São Charbel"
    },
    {
      "kind": "foto",
      "url": "https://hotelsaocharbel.com.br/media/cache/16/10/16103d469a945a12433b50d030f11371.jpg",
      "credito": "Hotel São Charbel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hotelsaocharbel.com.br/",
      "alt": "Foto de Hotel São Charbel (site oficial)"
    }
  ],
  "uba|Itamambuca Eco Resort": [
    {
      "kind": "foto",
      "url": "https://itamambuca.com.br/templates/yootheme/cache/0e/Modulo-Reveillon-min-0ef44f58.jpeg",
      "credito": "Itamambuca Eco Resort — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://itamambuca.com.br/",
      "alt": "Modulo Reveillon min 0ef44f58 — Itamambuca Eco Resort"
    },
    {
      "kind": "foto",
      "url": "https://itamambuca.com.br/templates/yootheme/cache/7d/1-de-maio-7d950e49.jpeg",
      "credito": "Itamambuca Eco Resort — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://itamambuca.com.br/",
      "alt": "1 de maio 7d950e49 — Itamambuca Eco Resort"
    },
    {
      "kind": "foto",
      "url": "https://itamambuca.com.br/templates/yootheme/cache/69/corpus-69cff0f8.jpeg",
      "credito": "Itamambuca Eco Resort — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://itamambuca.com.br/",
      "alt": "Corpus 69cff0f8 — Itamambuca Eco Resort"
    },
    {
      "kind": "foto",
      "url": "https://itamambuca.com.br/templates/yootheme/cache/08/pacote_carnaval-min-08148a2b.jpeg",
      "credito": "Itamambuca Eco Resort — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://itamambuca.com.br/",
      "alt": "Pacote carnaval min 08148a2b — Itamambuca Eco Resort"
    },
    {
      "kind": "foto",
      "url": "https://itamambuca.com.br/templates/yootheme/cache/b8/viva-itamambuca-alta-b860d678.jpeg",
      "credito": "Itamambuca Eco Resort — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://itamambuca.com.br/",
      "alt": "Viva itamambuca alta b860d678 — Itamambuca Eco Resort"
    }
  ],
  "uba|Kaliman Pousada": [
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/0f2d1c_59da7b1e8aaf4be68417f04f75da0818~mv2.jpg/v1/fill/w_1000,h_667,al_c/0f2d1c_59da7b1e8aaf4be68417f04f75da0818~mv2.jpg",
      "credito": "Kaliman Pousada — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.kaliman.com.br/",
      "alt": "0f2d1c 59da7b1e8aaf4be68417f04f75da0818~mv2 — Kaliman Pousada"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/0f2d1c_6c658567304846f8841c305b57a89bbc~mv2.png",
      "credito": "Kaliman Pousada — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.kaliman.com.br/",
      "alt": "0f2d1c 6c658567304846f8841c305b57a89bbc~mv2 — Kaliman Pousada"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/2d58e0_65d1c450636745e9bd0cb6621e788859~mv2.png",
      "credito": "Kaliman Pousada — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.kaliman.com.br/",
      "alt": "Foto de Kaliman Pousada (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/2d58e0_cad0b69084fe4d0096d8c5e9e01c5b8d~mv2.png",
      "credito": "Kaliman Pousada — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.kaliman.com.br/",
      "alt": "2d58e0 cad0b69084fe4d0096d8c5e9e01c5b8d~mv2 — Kaliman Pousada"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/2d58e0_f8d63797ef4649d49040cfb204da10a4~mv2.png/v1/fit/w_579,h_769,q_90,enc_avif,quality_auto/2d58e0_f8d63797ef4649d49040cfb204da10a4~mv2.png",
      "credito": "Kaliman Pousada — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.kaliman.com.br/",
      "alt": "2d58e0 f8d63797ef4649d49040cfb204da10a4~mv2 — Kaliman Pousada"
    }
  ],
  "uba|Pousada Picinguaba": [
    {
      "kind": "foto",
      "url": "https://wearenature.com/wp-content/uploads/2026/12/pousada-picinguaba-pool-2048x1152.jpg",
      "credito": "Pousada Picinguaba — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://wearenature.com/picinguaba/",
      "alt": "Pousada picinguaba pool 2048x1152 — Pousada Picinguaba"
    },
    {
      "kind": "foto",
      "url": "https://wearenature.com/wp-content/uploads/2026/12/pousada-picinguaba-pool.jpg",
      "credito": "Pousada Picinguaba — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://wearenature.com/picinguaba/",
      "alt": "Pousada picinguaba pool — Pousada Picinguaba"
    },
    {
      "kind": "foto",
      "url": "https://wearenature.com/wp-content/uploads/2026/12/pousada-picinguaba-classic-sea-view.jpg",
      "credito": "Pousada Picinguaba — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://wearenature.com/picinguaba/",
      "alt": "Pousada picinguaba classic sea view — Pousada Picinguaba"
    },
    {
      "kind": "foto",
      "url": "https://wearenature.com/wp-content/uploads/2026/12/pousada-picinguaba-classic-sea-view-683x1024.jpg",
      "credito": "Pousada Picinguaba — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://wearenature.com/picinguaba/",
      "alt": "Pousada picinguaba classic sea view 683x1024 — Pousada Picinguaba"
    },
    {
      "kind": "foto",
      "url": "https://wearenature.com/wp-content/uploads/2026/12/p-cv-living-1.jpg",
      "credito": "Pousada Picinguaba — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://wearenature.com/picinguaba/",
      "alt": "P cv living 1 — Pousada Picinguaba"
    }
  ],
  "uba|Ubatuba Eco Hotel": [
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/a20c3a5a/dms3rep/multi/opt/11_03-1920w.jpg",
      "credito": "Ubatuba Eco Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.ubatubaecohotel.com.br/",
      "alt": "Foto de Ubatuba Eco Hotel (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/a20c3a5a/dms3rep/multi/opt/34_37-1920w.jpg",
      "credito": "Ubatuba Eco Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.ubatubaecohotel.com.br/",
      "alt": "Foto de Ubatuba Eco Hotel (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/a20c3a5a/dms3rep/multi/opt/07_10-1920w.jpg",
      "credito": "Ubatuba Eco Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.ubatubaecohotel.com.br/",
      "alt": "Foto de Ubatuba Eco Hotel (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/a20c3a5a/dms3rep/multi/opt/01+%281%29-1920w.jpeg",
      "credito": "Ubatuba Eco Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.ubatubaecohotel.com.br/",
      "alt": "Foto de Ubatuba Eco Hotel (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/a20c3a5a/dms3rep/multi/opt/01-1920w.jpeg",
      "credito": "Ubatuba Eco Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.ubatubaecohotel.com.br/",
      "alt": "Foto de Ubatuba Eco Hotel (site oficial)"
    }
  ],
  "uba|Ubatuba Praia Hotel": [
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/8be4a5d8/dms3rep/multi/opt/04_06-1920w.jpg",
      "credito": "Ubatuba Praia Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.ubatubapraiahotel.com.br/",
      "alt": "Foto de Ubatuba Praia Hotel (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/8be4a5d8/dms3rep/multi/opt/16_15-1920w.jpg",
      "credito": "Ubatuba Praia Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.ubatubapraiahotel.com.br/",
      "alt": "Foto de Ubatuba Praia Hotel (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/8be4a5d8/dms3rep/multi/opt/17_22-1920w.jpg",
      "credito": "Ubatuba Praia Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.ubatubapraiahotel.com.br/",
      "alt": "Foto de Ubatuba Praia Hotel (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/8be4a5d8/dms3rep/multi/opt/LUXO+FRENTE+MAR+%285%29-1920w.jpg",
      "credito": "Ubatuba Praia Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.ubatubapraiahotel.com.br/",
      "alt": "LUXO+FRENTE+MAR+(5) 1920w — Ubatuba Praia Hotel"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/8be4a5d8/dms3rep/multi/opt/CASAL+STANDARD+%284%29-1920w.jpg",
      "credito": "Ubatuba Praia Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.ubatubapraiahotel.com.br/",
      "alt": "CASAL+STANDARD+(4) 1920w — Ubatuba Praia Hotel"
    }
  ]
};

export const FOTOS_ONDA5A_TOUR_MEDIA: Record<string, SeedMedia[]> = {
  "apa|Bondinho Aéreo + Morro do Cruzeiro (Torre Mirante)": [
    {
      "kind": "foto",
      "url": "https://bondinhoaparecida.com.br/wp-content/uploads/2026/09/mkn.png",
      "credito": "Bondinho Aéreo + Morro do Cruzeiro (Torre Mirante) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://bondinhoaparecida.com.br/",
      "alt": "Foto de Bondinho Aéreo + Morro do Cruzeiro (Torre Mirante) (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://bondinhoaparecida.com.br/wp-content/uploads/elementor/thumbs/01-qo1ad8bq47ycjrtvnl2vbolgso5nw4h3oygyy7hts0.png",
      "credito": "Bondinho Aéreo + Morro do Cruzeiro (Torre Mirante) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://bondinhoaparecida.com.br/",
      "alt": "Qo1ad8bq47ycjrtvnl2vbolgso5nw4h3oygyy7hts0 — Bondinho Aéreo + Morro do Cruzeiro (Torre Mirante)"
    },
    {
      "kind": "foto",
      "url": "https://bondinhoaparecida.com.br/wp-content/uploads/elementor/thumbs/10-qo1ada7ehw0x6zr5clw4go4dzfwebiokd7rxwrf1fk.png",
      "credito": "Bondinho Aéreo + Morro do Cruzeiro (Torre Mirante) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://bondinhoaparecida.com.br/",
      "alt": "Qo1ada7ehw0x6zr5clw4go4dzfwebiokd7rxwrf1fk — Bondinho Aéreo + Morro do Cruzeiro (Torre Mirante)"
    },
    {
      "kind": "foto",
      "url": "https://bondinhoaparecida.com.br/wp-content/uploads/elementor/thumbs/02-qo1add0x2e4s5tn1w54065errlihylzrdlqeclauww.png",
      "credito": "Bondinho Aéreo + Morro do Cruzeiro (Torre Mirante) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://bondinhoaparecida.com.br/",
      "alt": "Qo1add0x2e4s5tn1w54065errlihylzrdlqeclauww — Bondinho Aéreo + Morro do Cruzeiro (Torre Mirante)"
    },
    {
      "kind": "foto",
      "url": "https://bondinhoaparecida.com.br/wp-content/uploads/elementor/thumbs/03-qo1adewlg27ct1kbl5x9b4xoyd98e0781v1db582kg.png",
      "credito": "Bondinho Aéreo + Morro do Cruzeiro (Torre Mirante) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://bondinhoaparecida.com.br/",
      "alt": "Qo1adewlg27ct1kbl5x9b4xoyd98e0781v1db582kg — Bondinho Aéreo + Morro do Cruzeiro (Torre Mirante)"
    }
  ],
  "apa|Circuitos pagos do Santuário — Torre Brasília (Museu + Mirante), Cúpula e Memorial da Devoção": [
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Bas%C3%ADlica_de_Nossa_Senhora_Aparecida_%283833040397%29.jpg/1920px-Bas%C3%ADlica_de_Nossa_Senhora_Aparecida_%283833040397%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Rodrigo Soldon from Rio de Janeiro, Brazil — Wikimedia Commons (CC BY 2.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Bas%C3%ADlica_de_Nossa_Senhora_Aparecida_(3833040397).jpg",
      "alt": "Basílica de Nossa Senhora Aparecida (3833040397)"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Bas%C3%ADlica_de_Nossa_Senhora_Aparecida_%283833040397%29_%28cropped%29.jpg/1920px-Bas%C3%ADlica_de_Nossa_Senhora_Aparecida_%283833040397%29_%28cropped%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Rodrigo Soldon from Rio de Janeiro, Brazil — Wikimedia Commons (CC BY 2.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Bas%C3%ADlica_de_Nossa_Senhora_Aparecida_(3833040397)_(cropped).jpg",
      "alt": "Basílica de Nossa Senhora Aparecida (3833040397) (cropped)"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Bas%C3%ADlica_de_Nossa_Senhora_Aparecida_%283833038041%29.jpg/1920px-Bas%C3%ADlica_de_Nossa_Senhora_Aparecida_%283833038041%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Rodrigo Soldon from Rio de Janeiro, Brazil — Wikimedia Commons (CC BY 2.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Bas%C3%ADlica_de_Nossa_Senhora_Aparecida_(3833038041).jpg",
      "alt": "Basílica de Nossa Senhora Aparecida (3833038041)"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Bas%C3%ADlica_de_Nossa_Senhora_Aparecida_%283832889577%29.jpg/1920px-Bas%C3%ADlica_de_Nossa_Senhora_Aparecida_%283832889577%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Rodrigo Soldon from Rio de Janeiro, Brazil — Wikimedia Commons (CC BY 2.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Bas%C3%ADlica_de_Nossa_Senhora_Aparecida_(3832889577).jpg",
      "alt": "Basílica de Nossa Senhora Aparecida (3832889577)"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Bas%C3%ADlica_de_Nossa_Senhora_Aparecida_%283832907513%29.jpg/1920px-Bas%C3%ADlica_de_Nossa_Senhora_Aparecida_%283832907513%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Rodrigo Soldon from Rio de Janeiro, Brazil — Wikimedia Commons (CC BY 2.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Bas%C3%ADlica_de_Nossa_Senhora_Aparecida_(3832907513).jpg",
      "alt": "Basílica de Nossa Senhora Aparecida (3832907513)"
    }
  ],
  "bro|Ecoparque Cassorova (day use)": [
    {
      "kind": "foto",
      "url": "https://cassorova.com.br/og/cassorova-og-home.jpg",
      "credito": "Ecoparque Cassorova (day use) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.cassorova.com.br/",
      "alt": "Cassorova og home — Ecoparque Cassorova (day use)"
    },
    {
      "kind": "foto",
      "url": "https://cassorova.com.br/images/2025/05/lazer-cassorova-resort-ecoturismo-brotas-12.jpg",
      "credito": "Ecoparque Cassorova (day use) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.cassorova.com.br/",
      "alt": "Lazer cassorova resort ecoturismo brotas — Ecoparque Cassorova (day use)"
    },
    {
      "kind": "foto",
      "url": "https://cassorova.com.br/images/2026/03/bangalo-romance-cassorova-6.jpg",
      "credito": "Ecoparque Cassorova (day use) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.cassorova.com.br/",
      "alt": "Bangalo romance cassorova 6 — Ecoparque Cassorova (day use)"
    },
    {
      "kind": "foto",
      "url": "https://cassorova.com.br/images/2026/03/bangalo-aconchego-cassorova-6.jpg",
      "credito": "Ecoparque Cassorova (day use) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.cassorova.com.br/",
      "alt": "Bangalo aconchego cassorova 6 — Ecoparque Cassorova (day use)"
    },
    {
      "kind": "foto",
      "url": "https://cassorova.com.br/images/2026/10/cachoeira-cassorova-brotas.webp",
      "credito": "Ecoparque Cassorova (day use) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.cassorova.com.br/",
      "alt": "Cachoeira cassorova brotas — Ecoparque Cassorova (day use)"
    }
  ],
  "bro|Recanto das Cachoeiras (day use)": [
    {
      "kind": "foto",
      "url": "https://www.recantodascachoeirasbrotas.com.br/wp-content/uploads/2025/10/recanto-das-cachoeiras-brotas-beach-pool-2.jpg",
      "credito": "Recanto das Cachoeiras (day use) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.recantodascachoeirasbrotas.com.br/",
      "alt": "Recanto das cachoeiras brotas beach pool 2 — Recanto das Cachoeiras (day use)"
    },
    {
      "kind": "foto",
      "url": "https://recantodascachoeirasbrotas.com.br/wp-content/uploads/2025/10/slogan-home.png",
      "credito": "Recanto das Cachoeiras (day use) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.recantodascachoeirasbrotas.com.br/",
      "alt": "Slogan home — Recanto das Cachoeiras (day use)"
    },
    {
      "kind": "foto",
      "url": "https://www.recantodascachoeirasbrotas.com.br/wp-content/uploads/2026/09/parque-recanto-das-cachoeiras-brotas-beach-pool-02-480x320.jpg",
      "credito": "Recanto das Cachoeiras (day use) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.recantodascachoeirasbrotas.com.br/",
      "alt": "Parque recanto das cachoeiras brotas beach pool  480x320 — Recanto das Cachoeiras (day use)"
    },
    {
      "kind": "foto",
      "url": "https://www.recantodascachoeirasbrotas.com.br/wp-content/uploads/2026/09/parque-recanto-das-cachoeiras-brotas-beach-pool-02.jpg",
      "credito": "Recanto das Cachoeiras (day use) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.recantodascachoeirasbrotas.com.br/",
      "alt": "Parque recanto das cachoeiras brotas beach pool — Recanto das Cachoeiras (day use)"
    },
    {
      "kind": "foto",
      "url": "https://www.recantodascachoeirasbrotas.com.br/wp-content/uploads/2026/09/parque-recanto-das-cachoeiras-brotas-beach-pool-03-480x320.jpg",
      "credito": "Recanto das Cachoeiras (day use) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.recantodascachoeirasbrotas.com.br/",
      "alt": "Parque recanto das cachoeiras brotas beach pool  480x320 — Recanto das Cachoeiras (day use)"
    }
  ],
  "cjo|Horto Florestal — Parque Estadual de Campos do Jordão": [
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Panorama_of_the_view_at_Trilha_do_Rio_Sapuca%C3%AD_at_Parque_Estadual_Campos_do_Jord%C3%A3o_%2848450287747%29.jpg/1920px-Panorama_of_the_view_at_Trilha_do_Rio_Sapuca%C3%AD_at_Parque_Estadual_Campos_do_Jord%C3%A3o_%2848450287747%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Ivan Dos Santos Muniz from Brazil — Wikimedia Commons (CC BY 2.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Panorama_of_the_view_at_Trilha_do_Rio_Sapuca%C3%AD_at_Parque_Estadual_Campos_do_Jord%C3%A3o_(48450287747).jpg",
      "alt": "Panorama of the view at Trilha do Rio Sapucaí at Parque Estadual Campos do Jordão (48450287747)"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Campos_do_Jord%C3%A3o_-_Reserva_Horto_Florestal_-_Bruno_Leandro_Wagner_-_3K6A2513-2.jpg/1920px-Campos_do_Jord%C3%A3o_-_Reserva_Horto_Florestal_-_Bruno_Leandro_Wagner_-_3K6A2513-2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Bruno L Wagner — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Campos_do_Jord%C3%A3o_-_Reserva_Horto_Florestal_-_Bruno_Leandro_Wagner_-_3K6A2513-2.jpg",
      "alt": "Campos do Jordão Reserva Horto Florestal Bruno Leandro Wagner 3K6A2513 2"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Campos_do_Jord%C3%A3o_-_Reserva_Horto_Florestal_-_Bruno_Leandro_Wagner_-_3K6A2535.jpg/1920px-Campos_do_Jord%C3%A3o_-_Reserva_Horto_Florestal_-_Bruno_Leandro_Wagner_-_3K6A2535.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Bruno L Wagner — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Campos_do_Jord%C3%A3o_-_Reserva_Horto_Florestal_-_Bruno_Leandro_Wagner_-_3K6A2535.jpg",
      "alt": "Campos do Jordão Reserva Horto Florestal Bruno Leandro Wagner 3K6A2535"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Arauc%C3%A1rias_do_Horto_Florestal_de_Campos_do_Jord%C3%A3o.JPG/1920px-Arauc%C3%A1rias_do_Horto_Florestal_de_Campos_do_Jord%C3%A3o.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Raphael Alves Leitão — Wikimedia Commons (CC BY-SA 3.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Arauc%C3%A1rias_do_Horto_Florestal_de_Campos_do_Jord%C3%A3o.JPG",
      "alt": "Araucárias do Horto Florestal de Campos do Jordão"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Jararaca_em_Horto_Florestal_de_Campos_do_Jord%C3%A3o.JPG/1920px-Jararaca_em_Horto_Florestal_de_Campos_do_Jord%C3%A3o.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Raphael Alves Leitão — Wikimedia Commons (CC BY-SA 3.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Jararaca_em_Horto_Florestal_de_Campos_do_Jord%C3%A3o.JPG",
      "alt": "Jararaca em Horto Florestal de Campos do Jordão"
    }
  ],
  "cjo|Museu Felícia Leirner + Auditório Claudio Santoro": [
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/MarcoAnkosqui_MuseuFeliciaLeirner_CamposDoJordao_SP_%2840148314155%29.jpg/1920px-MarcoAnkosqui_MuseuFeliciaLeirner_CamposDoJordao_SP_%2840148314155%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "MTur Destinos — Wikimedia Commons (Public domain)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:MarcoAnkosqui_MuseuFeliciaLeirner_CamposDoJordao_SP_(40148314155).jpg",
      "alt": "MarcoAnkosqui MuseuFeliciaLeirner CamposDoJordao SP (40148314155)"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Estr%C3%B3bilos_masculinos_de_Cupressaceae.jpg/1920px-Estr%C3%B3bilos_masculinos_de_Cupressaceae.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Daniel Gravina Gomes Santiago — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Estr%C3%B3bilos_masculinos_de_Cupressaceae.jpg",
      "alt": "Estróbilos masculinos de Cupressaceae"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Por_do_Sol_no_Museu_Felicia_Leirner.jpg/1920px-Por_do_Sol_no_Museu_Felicia_Leirner.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Daniel Gravina Gomes Santiago — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Por_do_Sol_no_Museu_Felicia_Leirner.jpg",
      "alt": "Por do Sol no Museu Felicia Leirner"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/7/70/Fel%C3%ADcia_Leirner_%28D%C3%A9cada_de_1970%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
      "credito": "Unknown authorUnknown author — Wikimedia Commons (Public domain)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Fel%C3%ADcia_Leirner_(D%C3%A9cada_de_1970).jpg",
      "alt": "Felícia Leirner (Década de 1970)"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/8/82/Vista_do_por_do_sol_do_Museu_Fel%C3%ADcia_Leirner_em_Campos_do_Jord%C3%A3o.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
      "credito": "Jade Cristina Bernardino — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Vista_do_por_do_sol_do_Museu_Fel%C3%ADcia_Leirner_em_Campos_do_Jord%C3%A3o.jpg",
      "alt": "Vista do por do sol do Museu Felícia Leirner em Campos do Jordão"
    }
  ],
  "cjo|Palácio Boa Vista": [
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Campan%C3%A1rio_Japon%C3%AAs_Pal%C3%A1cio_Boa_Vista_Placa.jpg/1920px-Campan%C3%A1rio_Japon%C3%AAs_Pal%C3%A1cio_Boa_Vista_Placa.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Hellidy Claro Lima Maliuk — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Campan%C3%A1rio_Japon%C3%AAs_Pal%C3%A1cio_Boa_Vista_Placa.jpg",
      "alt": "Campanário Japonês Palácio Boa Vista Placa"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/Mendes_da_rocha%3B_capela_de_s%C3%A3o_pedro_ap%C3%B3stolo_%283207675331%29.jpg/1920px-Mendes_da_rocha%3B_capela_de_s%C3%A3o_pedro_ap%C3%B3stolo_%283207675331%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Gabriel Fernandes from São Paulo, Brasil — Wikimedia Commons (CC BY-SA 2.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Mendes_da_rocha;_capela_de_s%C3%A3o_pedro_ap%C3%B3stolo_(3207675331).jpg",
      "alt": "Mendes da rocha; capela de são pedro apóstolo (3207675331)"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Paulo_mendes_da_rocha%2C_capela_de_s%C3%A3o_pedro_ap%C3%B3stolo%2C_campos_do_jord%C3%A3o_-_s%C3%A3o_paulo%2C_brasil.jpg/1920px-Paulo_mendes_da_rocha%2C_capela_de_s%C3%A3o_pedro_ap%C3%B3stolo%2C_campos_do_jord%C3%A3o_-_s%C3%A3o_paulo%2C_brasil.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Gabriel de Andrade Fernandes (User:Gaf.arq) — Wikimedia Commons (CC BY-SA 2.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Paulo_mendes_da_rocha,_capela_de_s%C3%A3o_pedro_ap%C3%B3stolo,_campos_do_jord%C3%A3o_-_s%C3%A3o_paulo,_brasil.jpg",
      "alt": "Paulo mendes da rocha, capela de são pedro apóstolo, campos do jordão são paulo, brasil"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Mendes_da_rocha%3B_capela_de_s%C3%A3o_pedro_ap%C3%B3stolo_%283208901258%29.jpg/1920px-Mendes_da_rocha%3B_capela_de_s%C3%A3o_pedro_ap%C3%B3stolo_%283208901258%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Gabriel Fernandes from São Paulo, Brasil — Wikimedia Commons (CC BY-SA 2.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Mendes_da_rocha;_capela_de_s%C3%A3o_pedro_ap%C3%B3stolo_(3208901258).jpg",
      "alt": "Mendes da rocha; capela de são pedro apóstolo (3208901258)"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Mendes_da_rocha%2C_capela_de_s%C3%A3o_pedro_ap%C3%B3stolo_%283223027262%29.jpg/1920px-Mendes_da_rocha%2C_capela_de_s%C3%A3o_pedro_ap%C3%B3stolo_%283223027262%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Gabriel Fernandes from São Paulo, Brasil — Wikimedia Commons (CC BY-SA 2.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Mendes_da_rocha,_capela_de_s%C3%A3o_pedro_ap%C3%B3stolo_(3223027262).jpg",
      "alt": "Mendes da rocha, capela de são pedro apóstolo (3223027262)"
    }
  ],
  "cjo|Parque Amantikir (jardins)": [
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/MarcoAnkosqui_Amantikir_CamposDoJordao_SP_%2827170373788%29.jpg/1920px-MarcoAnkosqui_Amantikir_CamposDoJordao_SP_%2827170373788%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "MTur Destinos — Wikimedia Commons (Public domain)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:MarcoAnkosqui_Amantikir_CamposDoJordao_SP_(27170373788).jpg",
      "alt": "MarcoAnkosqui Amantikir CamposDoJordao SP (27170373788)"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/MarcoAnkosqui_Amantikir_CamposDoJordao_SP_%2840148451365%29.jpg/1920px-MarcoAnkosqui_Amantikir_CamposDoJordao_SP_%2840148451365%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "MTur Destinos — Wikimedia Commons (Public domain)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:MarcoAnkosqui_Amantikir_CamposDoJordao_SP_(40148451365).jpg",
      "alt": "MarcoAnkosqui Amantikir CamposDoJordao SP (40148451365)"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/MarcoAnkosqui_Amantikir_CamposDoJordao_SP_%2840999670102%29.jpg/1920px-MarcoAnkosqui_Amantikir_CamposDoJordao_SP_%2840999670102%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "MTur Destinos — Wikimedia Commons (Public domain)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:MarcoAnkosqui_Amantikir_CamposDoJordao_SP_(40999670102).jpg",
      "alt": "MarcoAnkosqui Amantikir CamposDoJordao SP (40999670102)"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Entrada_do_Amantikir_-_jardins_que_falam.jpg/1920px-Entrada_do_Amantikir_-_jardins_que_falam.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "ALEXANDRE VALERIO MUSSIO — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Entrada_do_Amantikir_-_jardins_que_falam.jpg",
      "alt": "Entrada do Amantikir jardins que falam"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Flores_em_Amantikir.jpg/1920px-Flores_em_Amantikir.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "ALEXANDRE VALERIO MUSSIO — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Flores_em_Amantikir.jpg",
      "alt": "Flores em Amantikir"
    }
  ],
  "cjo|Parque Capivari + Teleférico do Morro do Elefante": [
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Entrega_do_novo_telef%C3%A9rico_do_Parque_Jo%C3%A3o_Doria_Capivari_em_Campos_do_Jord%C3%A3o_%2852481193612%29.jpg/1920px-Entrega_do_novo_telef%C3%A9rico_do_Parque_Jo%C3%A3o_Doria_Capivari_em_Campos_do_Jord%C3%A3o_%2852481193612%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Governo do Estado de São Paulo — Wikimedia Commons (CC BY 2.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Entrega_do_novo_telef%C3%A9rico_do_Parque_Jo%C3%A3o_Doria_Capivari_em_Campos_do_Jord%C3%A3o_(52481193612).jpg",
      "alt": "Entrega do novo teleférico do Parque João Doria Capivari em Campos do Jordão (52481193612)"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Entrega_do_novo_telef%C3%A9rico_do_Parque_Jo%C3%A3o_Doria_Capivari_em_Campos_do_Jord%C3%A3o_%2852481201877%29.jpg/1920px-Entrega_do_novo_telef%C3%A9rico_do_Parque_Jo%C3%A3o_Doria_Capivari_em_Campos_do_Jord%C3%A3o_%2852481201877%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Governo do Estado de São Paulo — Wikimedia Commons (CC BY 2.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Entrega_do_novo_telef%C3%A9rico_do_Parque_Jo%C3%A3o_Doria_Capivari_em_Campos_do_Jord%C3%A3o_(52481201877).jpg",
      "alt": "Entrega do novo teleférico do Parque João Doria Capivari em Campos do Jordão (52481201877)"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Entrega_do_novo_telef%C3%A9rico_do_Parque_Jo%C3%A3o_Doria_Capivari_em_Campos_do_Jord%C3%A3o_%2852481202022%29.jpg/1920px-Entrega_do_novo_telef%C3%A9rico_do_Parque_Jo%C3%A3o_Doria_Capivari_em_Campos_do_Jord%C3%A3o_%2852481202022%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Governo do Estado de São Paulo — Wikimedia Commons (CC BY 2.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Entrega_do_novo_telef%C3%A9rico_do_Parque_Jo%C3%A3o_Doria_Capivari_em_Campos_do_Jord%C3%A3o_(52481202022).jpg",
      "alt": "Entrega do novo teleférico do Parque João Doria Capivari em Campos do Jordão (52481202022)"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Entrega_do_novo_telef%C3%A9rico_do_Parque_Jo%C3%A3o_Doria_Capivari_em_Campos_do_Jord%C3%A3o_%2852481690276%29.jpg/1920px-Entrega_do_novo_telef%C3%A9rico_do_Parque_Jo%C3%A3o_Doria_Capivari_em_Campos_do_Jord%C3%A3o_%2852481690276%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Governo do Estado de São Paulo — Wikimedia Commons (CC BY 2.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Entrega_do_novo_telef%C3%A9rico_do_Parque_Jo%C3%A3o_Doria_Capivari_em_Campos_do_Jord%C3%A3o_(52481690276).jpg",
      "alt": "Entrega do novo teleférico do Parque João Doria Capivari em Campos do Jordão (52481690276)"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Entrega_do_novo_telef%C3%A9rico_do_Parque_Jo%C3%A3o_Doria_Capivari_em_Campos_do_Jord%C3%A3o_%2852481692361%29.jpg/1920px-Entrega_do_novo_telef%C3%A9rico_do_Parque_Jo%C3%A3o_Doria_Capivari_em_Campos_do_Jord%C3%A3o_%2852481692361%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Governo do Estado de São Paulo — Wikimedia Commons (CC BY 2.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Entrega_do_novo_telef%C3%A9rico_do_Parque_Jo%C3%A3o_Doria_Capivari_em_Campos_do_Jord%C3%A3o_(52481692361).jpg",
      "alt": "Entrega do novo teleférico do Parque João Doria Capivari em Campos do Jordão (52481692361)"
    }
  ],
  "cps|Bosque dos Jequitibás — zoológico, Aquário Municipal e Museu de História Natural": [
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Bosque_dos_Jequitib%C3%A1s_-_lagoa_dos_patos.jpg/1920px-Bosque_dos_Jequitib%C3%A1s_-_lagoa_dos_patos.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "lubasi — Wikimedia Commons (CC BY-SA 2.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Bosque_dos_Jequitib%C3%A1s_-_lagoa_dos_patos.jpg",
      "alt": "Bosque dos Jequitibás lagoa dos patos"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Bosque_dos_Jequitib%C3%A1s%2C_Campinas.jpg/1920px-Bosque_dos_Jequitib%C3%A1s%2C_Campinas.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Thaysnatani — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Bosque_dos_Jequitib%C3%A1s,_Campinas.jpg",
      "alt": "Bosque dos Jequitibás, Campinas"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Bosque_dos_Jequitib%C3%A1s_-_Campinas_SP_-_panoramio_%2810%29.jpg/1920px-Bosque_dos_Jequitib%C3%A1s_-_Campinas_SP_-_panoramio_%2810%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "enioprado — Wikimedia Commons (CC BY-SA 3.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Bosque_dos_Jequitib%C3%A1s_-_Campinas_SP_-_panoramio_(10).jpg",
      "alt": "Bosque dos Jequitibás Campinas SP panoramio (10)"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Bosque_dos_Jequitib%C3%A1s_-_Campinas_SP_-_panoramio_%281%29.jpg/1920px-Bosque_dos_Jequitib%C3%A1s_-_Campinas_SP_-_panoramio_%281%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "enioprado — Wikimedia Commons (CC BY-SA 3.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Bosque_dos_Jequitib%C3%A1s_-_Campinas_SP_-_panoramio_(1).jpg",
      "alt": "Bosque dos Jequitibás Campinas SP panoramio (1)"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Bosque_dos_Jequitib%C3%A1s_-_Campinas_SP_-_panoramio_%284%29.jpg/1920px-Bosque_dos_Jequitib%C3%A1s_-_Campinas_SP_-_panoramio_%284%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "enioprado — Wikimedia Commons (CC BY-SA 3.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Bosque_dos_Jequitib%C3%A1s_-_Campinas_SP_-_panoramio_(4).jpg",
      "alt": "Bosque dos Jequitibás Campinas SP panoramio (4)"
    }
  ],
  "cps|Catedral Metropolitana e centro histórico": [
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Catedral_Metropolitana_de_Campinas_-_Campinas_-_20250913101539.JPG/1920px-Catedral_Metropolitana_de_Campinas_-_Campinas_-_20250913101539.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "EdgardMC79 — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Catedral_Metropolitana_de_Campinas_-_Campinas_-_20250913101539.JPG",
      "alt": "Catedral Metropolitana de Campinas Campinas 20250913101539"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Catedral_Metropolitana_de_Campinas_-_Campinas_-_20250913101554.JPG/1920px-Catedral_Metropolitana_de_Campinas_-_Campinas_-_20250913101554.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "EdgardMC79 — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Catedral_Metropolitana_de_Campinas_-_Campinas_-_20250913101554.JPG",
      "alt": "Catedral Metropolitana de Campinas Campinas 20250913101554"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Interior_da_Catedral_Metropolitana_de_Campinas_-_28.10.2021_03.jpg/1920px-Interior_da_Catedral_Metropolitana_de_Campinas_-_28.10.2021_03.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Parzeus — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Interior_da_Catedral_Metropolitana_de_Campinas_-_28.10.2021_03.jpg",
      "alt": "Interior da Catedral Metropolitana de Campinas 28.10.2021 03"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Interior_da_Catedral_Metropolitana_de_Campinas_-_28.10.2021_04.jpg/1920px-Interior_da_Catedral_Metropolitana_de_Campinas_-_28.10.2021_04.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Parzeus — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Interior_da_Catedral_Metropolitana_de_Campinas_-_28.10.2021_04.jpg",
      "alt": "Interior da Catedral Metropolitana de Campinas 28.10.2021 04"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Catedral_Metropolitana_de_Campinas_-_Campinas_-_20250913101657.JPG/1920px-Catedral_Metropolitana_de_Campinas_-_Campinas_-_20250913101657.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Parzeus — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Catedral_Metropolitana_de_Campinas_-_Campinas_-_20250913101657.JPG",
      "alt": "Catedral Metropolitana de Campinas Campinas 20250913101657"
    }
  ],
  "cps|Maria Fumaça Campinas–Jaguariúna (ABPF)": [
    {
      "kind": "foto",
      "url": "https://mariafumacacampinas.com.br/home/imagem1.png",
      "credito": "Maria Fumaça Campinas–Jaguariúna (ABPF) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://mariafumacacampinas.com.br",
      "alt": "Foto de Maria Fumaça Campinas–Jaguariúna (ABPF) (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://mariafumacacampinas.com.br/home/imagem2.png",
      "credito": "Maria Fumaça Campinas–Jaguariúna (ABPF) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://mariafumacacampinas.com.br",
      "alt": "Foto de Maria Fumaça Campinas–Jaguariúna (ABPF) (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://mariafumacacampinas.com.br/home/imagem3.png",
      "credito": "Maria Fumaça Campinas–Jaguariúna (ABPF) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://mariafumacacampinas.com.br",
      "alt": "Foto de Maria Fumaça Campinas–Jaguariúna (ABPF) (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://mariafumacacampinas.com.br/home/nuvem.png",
      "credito": "Maria Fumaça Campinas–Jaguariúna (ABPF) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://mariafumacacampinas.com.br",
      "alt": "Foto de Maria Fumaça Campinas–Jaguariúna (ABPF) (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://mariafumacacampinas.com.br/home/funciona/funciona1.png",
      "credito": "Maria Fumaça Campinas–Jaguariúna (ABPF) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://mariafumacacampinas.com.br",
      "alt": "Funciona1 — Maria Fumaça Campinas–Jaguariúna (ABPF)"
    }
  ],
  "cps|Parque Portugal — Lagoa do Taquaral (caravela, bondinho, pedalinho, planetário)": [
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Lagoa_do_Taquaral_-_panoramio_%2827%29.jpg/1920px-Lagoa_do_Taquaral_-_panoramio_%2827%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "enioprado — Wikimedia Commons (CC BY-SA 3.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Lagoa_do_Taquaral_-_panoramio_(27).jpg",
      "alt": "Lagoa do Taquaral panoramio (27)"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/Lagoa_do_Taquaral_-_panoramio_%2825%29.jpg/1920px-Lagoa_do_Taquaral_-_panoramio_%2825%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "enioprado — Wikimedia Commons (CC BY-SA 3.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Lagoa_do_Taquaral_-_panoramio_(25).jpg",
      "alt": "Lagoa do Taquaral panoramio (25)"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Lagoa_do_Taquaral_-_panoramio_%2828%29.jpg/1920px-Lagoa_do_Taquaral_-_panoramio_%2828%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "enioprado — Wikimedia Commons (CC BY-SA 3.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Lagoa_do_Taquaral_-_panoramio_(28).jpg",
      "alt": "Lagoa do Taquaral panoramio (28)"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Lagoa_do_Taquaral_-_panoramio_%2826%29.jpg/1920px-Lagoa_do_Taquaral_-_panoramio_%2826%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "enioprado — Wikimedia Commons (CC BY-SA 3.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Lagoa_do_Taquaral_-_panoramio_(26).jpg",
      "alt": "Lagoa do Taquaral panoramio (26)"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Lagoa_do_Taquaral_-_panoramio_%2829%29.jpg/1920px-Lagoa_do_Taquaral_-_panoramio_%2829%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "enioprado — Wikimedia Commons (CC BY-SA 3.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Lagoa_do_Taquaral_-_panoramio_(29).jpg",
      "alt": "Lagoa do Taquaral panoramio (29)"
    }
  ],
  "cps|Tirolesa da Lagoa do Taquaral (+ pedalinho)": [
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Parque_Taquaral_-_panoramio_%2819%29.jpg/1920px-Parque_Taquaral_-_panoramio_%2819%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "jfvg71 — Wikimedia Commons (CC BY 3.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Parque_Taquaral_-_panoramio_(19).jpg",
      "alt": "Parque Taquaral panoramio (19)"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Parque_do_Taquaral._-_panoramio.jpg/1920px-Parque_do_Taquaral._-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "joao batista Shimoto — Wikimedia Commons (CC BY-SA 3.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Parque_do_Taquaral._-_panoramio.jpg",
      "alt": "Parque do Taquaral. panoramio"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Parque_do_Taquaral._-_panoramio_%281%29.jpg/1920px-Parque_do_Taquaral._-_panoramio_%281%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "joao batista Shimoto — Wikimedia Commons (CC BY-SA 3.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Parque_do_Taquaral._-_panoramio_(1).jpg",
      "alt": "Parque do Taquaral. panoramio (1)"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Parque_do_Taquaral._-_panoramio_%2810%29.jpg/1920px-Parque_do_Taquaral._-_panoramio_%2810%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "joao batista Shimoto — Wikimedia Commons (CC BY-SA 3.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Parque_do_Taquaral._-_panoramio_(10).jpg",
      "alt": "Parque do Taquaral. panoramio (10)"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Parque_do_Taquaral._-_panoramio_%283%29.jpg/1920px-Parque_do_Taquaral._-_panoramio_%283%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "joao batista Shimoto — Wikimedia Commons (CC BY-SA 3.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Parque_do_Taquaral._-_panoramio_(3).jpg",
      "alt": "Parque do Taquaral. panoramio (3)"
    }
  ],
  "gua|Acqua Mundo (aquário do Guarujá)": [
    {
      "kind": "foto",
      "url": "https://acquamundo.com.br/novo/wp-content/uploads/2023/01/Alimentacao-2-300x200.jpg",
      "credito": "Acqua Mundo (aquário do Guarujá) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.acquamundo.com.br/",
      "alt": "Alimentacao 2 300x200 — Acqua Mundo (aquário do Guarujá)"
    },
    {
      "kind": "foto",
      "url": "https://acquamundo.com.br/novo/wp-content/uploads/2023/01/mixed-media-683x1024-1-200x300.jpeg",
      "credito": "Acqua Mundo (aquário do Guarujá) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.acquamundo.com.br/",
      "alt": "Mixed media 683x1024 1 200x300 — Acqua Mundo (aquário do Guarujá)"
    },
    {
      "kind": "foto",
      "url": "https://acquamundo.com.br/novo/wp-content/uploads/2023/01/Polvo-300x200.jpg",
      "credito": "Acqua Mundo (aquário do Guarujá) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.acquamundo.com.br/",
      "alt": "Polvo 300x200 — Acqua Mundo (aquário do Guarujá)"
    },
    {
      "kind": "foto",
      "url": "https://acquamundo.com.br/novo/wp-content/uploads/2023/01/Acara-Disco-300x200.jpg",
      "credito": "Acqua Mundo (aquário do Guarujá) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.acquamundo.com.br/",
      "alt": "Acara Disco 300x200 — Acqua Mundo (aquário do Guarujá)"
    },
    {
      "kind": "foto",
      "url": "https://acquamundo.com.br/novo/wp-content/uploads/2023/01/Peixe-palhaco-300x200.jpg",
      "credito": "Acqua Mundo (aquário do Guarujá) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.acquamundo.com.br/",
      "alt": "Peixe palhaco 300x200 — Acqua Mundo (aquário do Guarujá)"
    }
  ],
  "gua|City Tour Guarujá — ônibus turístico oficial": [
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Praia_das_Pitangueiras.jpg/1920px-Praia_das_Pitangueiras.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Jorge Morales Piderit — Wikimedia Commons (CC0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Praia_das_Pitangueiras.jpg",
      "alt": "Praia das Pitangueiras"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Praia_das_Pitangueiras_1060.jpg/1920px-Praia_das_Pitangueiras_1060.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "JMGM — Wikimedia Commons (CC BY-SA 3.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Praia_das_Pitangueiras_1060.jpg",
      "alt": "Praia das Pitangueiras 1060"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Praia_Pitangueiras_Guaruja-SP.JPG/1920px-Praia_Pitangueiras_Guaruja-SP.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "2(L.L.K.)2 (talk) 00:33, 22 February 2009 (UTC) — Wikimedia Commons (Public domain)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Praia_Pitangueiras_Guaruja-SP.JPG",
      "alt": "Praia Pitangueiras Guaruja SP"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Werner_Haberkorn_-_Vista_da_Praia_das_Pitangueiras_-_Guaruj%C3%A1_-_Estado_de_S%C3%A3o_Paulo.jpg/1920px-Werner_Haberkorn_-_Vista_da_Praia_das_Pitangueiras_-_Guaruj%C3%A1_-_Estado_de_S%C3%A3o_Paulo.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Werner Haberkorn/Fotolabor/Museu Paulista da USP — Wikimedia Commons (Public domain)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Werner_Haberkorn_-_Vista_da_Praia_das_Pitangueiras_-_Guaruj%C3%A1_-_Estado_de_S%C3%A3o_Paulo.jpg",
      "alt": "Werner Haberkorn Vista da Praia das Pitangueiras Guarujá Estado de São Paulo"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Werner_Haberkorn_-_Vista_praia_das_pitangueiras_-_Guaruj%C3%A1_-_Estado_de_S%C3%A3o_Paulo.jpg/1920px-Werner_Haberkorn_-_Vista_praia_das_pitangueiras_-_Guaruj%C3%A1_-_Estado_de_S%C3%A3o_Paulo.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Werner Haberkorn/Fotolabor/Museu Paulista da USP — Wikimedia Commons (Public domain)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Werner_Haberkorn_-_Vista_praia_das_pitangueiras_-_Guaruj%C3%A1_-_Estado_de_S%C3%A3o_Paulo.jpg",
      "alt": "Werner Haberkorn Vista praia das pitangueiras Guarujá Estado de São Paulo"
    }
  ],
  "gua|Fortaleza de Santo Amaro da Barra Grande": [
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Fortaleza_de_Santo_Amaro_da_Barra_Grande_-_Guaruj%C3%A1_-_20221219183431.jpg/1920px-Fortaleza_de_Santo_Amaro_da_Barra_Grande_-_Guaruj%C3%A1_-_20221219183431.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Thiagoca — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Fortaleza_de_Santo_Amaro_da_Barra_Grande_-_Guaruj%C3%A1_-_20221219183431.jpg",
      "alt": "Fortaleza de Santo Amaro da Barra Grande Guarujá 20221219183431"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Fortaleza_de_Santo_Amaro_da_Barra_Grande_-_Guaruj%C3%A1_-_20221219183521.jpg/1920px-Fortaleza_de_Santo_Amaro_da_Barra_Grande_-_Guaruj%C3%A1_-_20221219183521.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Thiagoca — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Fortaleza_de_Santo_Amaro_da_Barra_Grande_-_Guaruj%C3%A1_-_20221219183521.jpg",
      "alt": "Fortaleza de Santo Amaro da Barra Grande Guarujá 20221219183521"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Barra_Grande%2C_Fort%2C_Santos_-_Brazil..JPG/1920px-Barra_Grande%2C_Fort%2C_Santos_-_Brazil..JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Silvio Bergamini — Wikimedia Commons (CC BY-SA 3.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Barra_Grande,_Fort,_Santos_-_Brazil..JPG",
      "alt": "Barra Grande, Fort, Santos Brazil."
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/ROGERIO_CASSIMIRO_fortaleza_de_santo_amaro_da_barra_grande_GUARUJA_SP_%2840179874234%29.jpg/1920px-ROGERIO_CASSIMIRO_fortaleza_de_santo_amaro_da_barra_grande_GUARUJA_SP_%2840179874234%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "MTur Destinos — Wikimedia Commons (Public domain)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:ROGERIO_CASSIMIRO_fortaleza_de_santo_amaro_da_barra_grande_GUARUJA_SP_(40179874234).jpg",
      "alt": "ROGERIO CASSIMIRO fortaleza de santo amaro da barra grande GUARUJA SP (40179874234)"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/ROGERIO_CASSIMIRO_fortaleza_de_santo_amaro_da_barra_grande_GUARUJA_SP_%2840887501491%29.jpg/1920px-ROGERIO_CASSIMIRO_fortaleza_de_santo_amaro_da_barra_grande_GUARUJA_SP_%2840887501491%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "MTur Destinos — Wikimedia Commons (Public domain)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:ROGERIO_CASSIMIRO_fortaleza_de_santo_amaro_da_barra_grande_GUARUJA_SP_(40887501491).jpg",
      "alt": "ROGERIO CASSIMIRO fortaleza de santo amaro da barra grande GUARUJA SP (40887501491)"
    }
  ],
  "gua|Trilha e praias do leste — São Pedro, Iporanga e Prainha Branca": [
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/%C3%8Dcaro_Rodrigues_%E2%80%93_Professional_Aerialist_Surfer_%E2%80%93_Eject.jpg/1920px-%C3%8Dcaro_Rodrigues_%E2%80%93_Professional_Aerialist_Surfer_%E2%80%93_Eject.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Vipsalty — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:%C3%8Dcaro_Rodrigues_%E2%80%93_Professional_Aerialist_Surfer_%E2%80%93_Eject.jpg",
      "alt": "Ícaro Rodrigues – Professional Aerialist Surfer – Eject"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Mar_aberto.jpg/1920px-Mar_aberto.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Mayre Bianca da Silva Oliveira — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Mar_aberto.jpg",
      "alt": "Mar aberto"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Mar_agitado.jpg/1920px-Mar_agitado.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Mayre Bianca da Silva Oliveira — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Mar_agitado.jpg",
      "alt": "Mar agitado"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Marujada.jpg/1920px-Marujada.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Mayre Bianca da Silva Oliveira — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Marujada.jpg",
      "alt": "Foto de Trilha e praias do leste — São Pedro, Iporanga e Prainha Branca (Wikimedia Commons)"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Prainha_Branca_-_1%C2%AA_ilha_perto_da_praia_-_panoramio.jpg/1920px-Prainha_Branca_-_1%C2%AA_ilha_perto_da_praia_-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "erick-ls — Wikimedia Commons (CC BY 3.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Prainha_Branca_-_1%C2%AA_ilha_perto_da_praia_-_panoramio.jpg",
      "alt": "Prainha Branca 1ª ilha perto da praia panoramio"
    }
  ],
  "hol|Bloemen Park": [
    {
      "kind": "foto",
      "url": "https://bloemenpark.com.br/wp-content/uploads/2022/09/comprar-ingresso-bleomen-park-768x768.jpg",
      "credito": "Bloemen Park — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.bloemenpark.com.br/",
      "alt": "Comprar ingresso bleomen park 768x768 — Bloemen Park"
    },
    {
      "kind": "foto",
      "url": "https://bloemenpark.com.br/wp-content/uploads/2022/09/comprar-ingresso-bleomen-park-1024x1024.jpg",
      "credito": "Bloemen Park — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.bloemenpark.com.br/",
      "alt": "Comprar ingresso bleomen park 1024x1024 — Bloemen Park"
    },
    {
      "kind": "foto",
      "url": "https://bloemenpark.com.br/wp-content/uploads/2022/12/Banner-site-2-1024x1024-1-768x768.jpg",
      "credito": "Bloemen Park — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.bloemenpark.com.br/",
      "alt": "Banner site 2 1024x1024 1 768x768 — Bloemen Park"
    },
    {
      "kind": "foto",
      "url": "https://bloemenpark.com.br/wp-content/uploads/2022/12/Banner-site-2-1024x1024-1-1024x1024.jpg",
      "credito": "Bloemen Park — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.bloemenpark.com.br/",
      "alt": "Banner site 2 1024x1024 1 1024x1024 — Bloemen Park"
    },
    {
      "kind": "foto",
      "url": "https://bloemenpark.com.br/wp-content/uploads/2021/10/Fotos-Bloemen16-768x512.png",
      "credito": "Bloemen Park — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.bloemenpark.com.br/",
      "alt": "Fotos Bloemen16 768x512 — Bloemen Park"
    }
  ],
  "hol|Parque Macena Flores": [
    {
      "kind": "foto",
      "url": "https://www.macenaflores.com.br/public/imgs/social.jpg",
      "credito": "Parque Macena Flores — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.macenaflores.com.br/",
      "alt": "Foto de Parque Macena Flores (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://www.macenaflores.com.br/public/produtos/semft.jpg",
      "credito": "Parque Macena Flores — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.macenaflores.com.br/",
      "alt": "Foto de Parque Macena Flores (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://www.macenaflores.com.br/public/imgs/passeio2.jpg?1620652741",
      "credito": "Parque Macena Flores — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.macenaflores.com.br/",
      "alt": "Passeio2 — Parque Macena Flores"
    },
    {
      "kind": "foto",
      "url": "https://www.macenaflores.com.br/public/imgs/passeio3.jpg?1620652741",
      "credito": "Parque Macena Flores — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.macenaflores.com.br/",
      "alt": "Passeio3 — Parque Macena Flores"
    },
    {
      "kind": "foto",
      "url": "https://www.macenaflores.com.br/public/imgs/passeio1.jpg?1620652741",
      "credito": "Parque Macena Flores — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.macenaflores.com.br/",
      "alt": "Passeio1 — Parque Macena Flores"
    }
  ],
  "ilh|Barco para Castelhanos / Mar-Terra Castelhanos": [
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Vis%C3%A3o_da_Praia_de_Castelhanos_a_partir_do_ponto_mais_alto.jpg/1920px-Vis%C3%A3o_da_Praia_de_Castelhanos_a_partir_do_ponto_mais_alto.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Luciano Kenzi Sakemi — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Vis%C3%A3o_da_Praia_de_Castelhanos_a_partir_do_ponto_mais_alto.jpg",
      "alt": "Visão da Praia de Castelhanos a partir do ponto mais alto"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Parque_Estadual_de_Ilhabela.jpg/1920px-Parque_Estadual_de_Ilhabela.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Grupo IMS Ilhabela — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Parque_Estadual_de_Ilhabela.jpg",
      "alt": "Parque Estadual de Ilhabela"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Castelhanos%2C_Ilhabela.jpg/1920px-Castelhanos%2C_Ilhabela.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Gabriel Castaldini — Wikimedia Commons (CC BY-SA 3.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Castelhanos,_Ilhabela.jpg",
      "alt": "Castelhanos, Ilhabela"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Caminho_para_Praia_dos_Castelhanos.JPG/1920px-Caminho_para_Praia_dos_Castelhanos.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "FabioIn22 — Wikimedia Commons (CC BY-SA 3.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Caminho_para_Praia_dos_Castelhanos.JPG",
      "alt": "Caminho para Praia dos Castelhanos"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Parque_Estadual_de_Ilhabela_Jo%C3%A3o_Paulo_Marques_DAndretta_%2816%29.jpg/1920px-Parque_Estadual_de_Ilhabela_Jo%C3%A3o_Paulo_Marques_DAndretta_%2816%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "João D'Andretta — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Parque_Estadual_de_Ilhabela_Jo%C3%A3o_Paulo_Marques_DAndretta_(16).jpg",
      "alt": "Parque Estadual de Ilhabela João Paulo Marques DAndretta (16)"
    }
  ],
  "ilh|Mergulho e snorkeling — Ilha das Cabras": [
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Ilha_das_cabras_Ilhabela.jpg/1920px-Ilha_das_cabras_Ilhabela.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Lucailhabela — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Ilha_das_cabras_Ilhabela.jpg",
      "alt": "Ilha das cabras Ilhabela"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Crep%C3%BAsculo_em_Ilha_das_Cabras.JPG/1920px-Crep%C3%BAsculo_em_Ilha_das_Cabras.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Mauro Cicarelli — Wikimedia Commons (CC BY-SA 3.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Crep%C3%BAsculo_em_Ilha_das_Cabras.JPG",
      "alt": "Crepúsculo em Ilha das Cabras"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Ilha_das_cabras_sp.jpg/1920px-Ilha_das_cabras_sp.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Lucailhabela — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Ilha_das_cabras_sp.jpg",
      "alt": "Ilha das cabras sp"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/MaristelaColucci_IlhaDasCabras_Ilhabela_SP_%2840344171464%29.jpg/1920px-MaristelaColucci_IlhaDasCabras_Ilhabela_SP_%2840344171464%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "MTur Destinos — Wikimedia Commons (Public domain)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:MaristelaColucci_IlhaDasCabras_Ilhabela_SP_(40344171464).jpg",
      "alt": "MaristelaColucci IlhaDasCabras Ilhabela SP (40344171464)"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Tartaruga_verde_%28Chelonia_mydas%29_-_Parque_Estadual_de_Ilhabela_por_Neto_Ilhabela.jpg/1920px-Tartaruga_verde_%28Chelonia_mydas%29_-_Parque_Estadual_de_Ilhabela_por_Neto_Ilhabela.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Neto ilhabela — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Tartaruga_verde_(Chelonia_mydas)_-_Parque_Estadual_de_Ilhabela_por_Neto_Ilhabela.jpg",
      "alt": "Tartaruga verde (Chelonia mydas) Parque Estadual de Ilhabela por Neto Ilhabela"
    }
  ],
  "ilh|Passeio de escuna — praias do sul/leste": [
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Ilhabela_-_Bonete.jpg/1920px-Ilhabela_-_Bonete.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Denis Zabin — Wikimedia Commons (CC BY-SA 2.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Ilhabela_-_Bonete.jpg",
      "alt": "Ilhabela Bonete"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/MaristelaColucci_PraiadoBonete_Ilhabela_SP_%2827181386618%29.jpg/1920px-MaristelaColucci_PraiadoBonete_Ilhabela_SP_%2827181386618%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "MTur Destinos — Wikimedia Commons (Public domain)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:MaristelaColucci_PraiadoBonete_Ilhabela_SP_(27181386618).jpg",
      "alt": "MaristelaColucci PraiadoBonete Ilhabela SP (27181386618)"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/MaristelaColucci_PraiadoBonete_Ilhabela_SP_%2827181406248%29.jpg/1920px-MaristelaColucci_PraiadoBonete_Ilhabela_SP_%2827181406248%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "MTur Destinos — Wikimedia Commons (Public domain)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:MaristelaColucci_PraiadoBonete_Ilhabela_SP_(27181406248).jpg",
      "alt": "MaristelaColucci PraiadoBonete Ilhabela SP (27181406248)"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/MaristelaColucci_PraiadoBonete_Ilhabela_SP_%2839243991440%29.jpg/1920px-MaristelaColucci_PraiadoBonete_Ilhabela_SP_%2839243991440%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "MTur Destinos — Wikimedia Commons (Public domain)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:MaristelaColucci_PraiadoBonete_Ilhabela_SP_(39243991440).jpg",
      "alt": "MaristelaColucci PraiadoBonete Ilhabela SP (39243991440)"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/MaristelaColucci_PraiadoBonete_Ilhabela_SP_%2840159757185%29.jpg/1920px-MaristelaColucci_PraiadoBonete_Ilhabela_SP_%2840159757185%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "MTur Destinos — Wikimedia Commons (Public domain)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:MaristelaColucci_PraiadoBonete_Ilhabela_SP_(40159757185).jpg",
      "alt": "MaristelaColucci PraiadoBonete Ilhabela SP (40159757185)"
    }
  ],
  "olp|Hot Beach Olímpia — parque aquático termal": [
    {
      "kind": "foto",
      "url": "https://hotbeach.com.br/wp-content/uploads/2023/07/PARQUES-copiar.jpg",
      "credito": "Hot Beach Olímpia — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hotbeach.com.br/parques/",
      "alt": "PARQUES copiar — Hot Beach Olímpia"
    },
    {
      "kind": "foto",
      "url": "https://hotbeach.com.br/wp-content/uploads/2024/10/G0245450-1-1.jpg",
      "credito": "Hot Beach Olímpia — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hotbeach.com.br/parques/",
      "alt": "Foto de Hot Beach Olímpia (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://hotbeach.com.br/wp-content/uploads/2024/10/Prancheta-1.png",
      "credito": "Hot Beach Olímpia — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hotbeach.com.br/parques/",
      "alt": "Prancheta 1 — Hot Beach Olímpia"
    },
    {
      "kind": "foto",
      "url": "https://hotbeach.com.br/wp-content/uploads/2026/09/Prancheta-1-copia-6-e1728934642709.png",
      "credito": "Hot Beach Olímpia — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hotbeach.com.br/parques/",
      "alt": "Prancheta 1 copia 6 e1728934642709 — Hot Beach Olímpia"
    },
    {
      "kind": "foto",
      "url": "https://hotbeach.com.br/wp-content/uploads/2026/08/promo-2.png",
      "credito": "Hot Beach Olímpia — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hotbeach.com.br/parques/",
      "alt": "Foto de Hot Beach Olímpia (site oficial)"
    }
  ],
  "olp|Vila Guarani (centro de gastronomia e lazer do Hot Beach)": [
    {
      "kind": "foto",
      "url": "https://hotbeach.com.br/wp-content/uploads/2023/07/HOME-copiar.jpg",
      "credito": "Vila Guarani — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hotbeach.com.br/",
      "alt": "HOME copiar — Vila Guarani"
    },
    {
      "kind": "foto",
      "url": "https://hotbeach.com.br/wp-content/uploads/2024/10/G0245450-1-1.jpg",
      "credito": "Vila Guarani — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hotbeach.com.br/",
      "alt": "Foto de Vila Guarani (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://hotbeach.com.br/wp-content/uploads/2026/05/MGL7506-scaled.jpg",
      "credito": "Vila Guarani — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hotbeach.com.br/",
      "alt": "MGL7506 scaled — Vila Guarani"
    },
    {
      "kind": "foto",
      "url": "https://hotbeach.com.br/wp-content/uploads/2024/10/Prancheta-1.png",
      "credito": "Vila Guarani — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hotbeach.com.br/",
      "alt": "Prancheta 1 — Vila Guarani"
    },
    {
      "kind": "foto",
      "url": "https://hotbeach.com.br/wp-content/uploads/2026/09/Prancheta-1-copia-6-e1728934642709.png",
      "credito": "Vila Guarani — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hotbeach.com.br/",
      "alt": "Prancheta 1 copia 6 e1728934642709 — Vila Guarani"
    }
  ],
  "rib|Theatro Pedro II — visita monitorada (Quarteirão Paulista)": [
    {
      "kind": "foto",
      "url": "https://theatropedro2.com.br/imagem_texto/20131211_104421_untitled-1.jpg",
      "credito": "Theatro Pedro II — visita monitorada (Quarteirão Paulista) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://theatropedro2.com.br",
      "alt": "Untitled 1 — Theatro Pedro II — visita monitorada (Quarteirão Paulista)"
    },
    {
      "kind": "foto",
      "url": "https://theatropedro2.com.br/images/img-tour.jpg",
      "credito": "Theatro Pedro II — visita monitorada (Quarteirão Paulista) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://theatropedro2.com.br",
      "alt": "Img tour — Theatro Pedro II — visita monitorada (Quarteirão Paulista)"
    },
    {
      "kind": "foto",
      "url": "https://theatropedro2.com.br/images/img-wallpaper.jpg",
      "credito": "Theatro Pedro II — visita monitorada (Quarteirão Paulista) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://theatropedro2.com.br",
      "alt": "Img wallpaper — Theatro Pedro II — visita monitorada (Quarteirão Paulista)"
    },
    {
      "kind": "foto",
      "url": "https://theatropedro2.com.br/imagem_texto/20140110_222339_img-projetos.jpg",
      "credito": "Theatro Pedro II — visita monitorada (Quarteirão Paulista) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://theatropedro2.com.br",
      "alt": "Img projetos — Theatro Pedro II — visita monitorada (Quarteirão Paulista)"
    }
  ],
  "sao|Avenida Paulista aberta aos domingos + Japan House + IMS + Casa das Rosas": [
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Casa_das_Rosas%2C_S%C3%A3o_Paulo_-_IMG20231030162403.jpg/1920px-Casa_das_Rosas%2C_S%C3%A3o_Paulo_-_IMG20231030162403.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Paulo SP/ Wikimedia — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Casa_das_Rosas,_S%C3%A3o_Paulo_-_IMG20231030162403.jpg",
      "alt": "Casa das Rosas, São Paulo IMG20231030162403"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/Casa_das_Rosas%2C_S%C3%A3o_Paulo_-_IMG20231030162406.jpg/1920px-Casa_das_Rosas%2C_S%C3%A3o_Paulo_-_IMG20231030162406.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Paulo SP/ Wikimedia — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Casa_das_Rosas,_S%C3%A3o_Paulo_-_IMG20231030162406.jpg",
      "alt": "Casa das Rosas, São Paulo IMG20231030162406"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Casa_das_Rosas_seen_from_Avenida_Paulista%2C_S%C3%A3o_Paulo.jpg/1920px-Casa_das_Rosas_seen_from_Avenida_Paulista%2C_S%C3%A3o_Paulo.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Wilfredo Rodríguez (Wilfredor) — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Casa_das_Rosas_seen_from_Avenida_Paulista,_S%C3%A3o_Paulo.jpg",
      "alt": "Casa das Rosas seen from Avenida Paulista, São Paulo"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Casa_das_Rosas_023.jpg/1920px-Casa_das_Rosas_023.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Wilfredo Rodríguez (Wilfredor) — Wikimedia Commons (CC0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Casa_das_Rosas_023.jpg",
      "alt": "Casa das Rosas 023"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Pergola_walk_in_the_garden_of_the_Casa_das_Rosas%2C_S%C3%A3o_Paulo.jpg/1920px-Pergola_walk_in_the_garden_of_the_Casa_das_Rosas%2C_S%C3%A3o_Paulo.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Wilfredo Rodríguez (Wilfredor) — Wikimedia Commons (CC0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Pergola_walk_in_the_garden_of_the_Casa_das_Rosas,_S%C3%A3o_Paulo.jpg",
      "alt": "Pergola walk in the garden of the Casa das Rosas, São Paulo"
    }
  ],
  "sao|Beco do Batman e Vila Madalena": [
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Beco_do_Batman_0.jpg/1920px-Beco_do_Batman_0.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Eugenio Hansen, OFS — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Beco_do_Batman_0.jpg",
      "alt": "Beco do Batman 0"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Beco_do_Batman_1.jpg/1920px-Beco_do_Batman_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Eugenio Hansen, OFS — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Beco_do_Batman_1.jpg",
      "alt": "Beco do Batman 1"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Beco_do_Batman_10.jpg/1920px-Beco_do_Batman_10.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Eugenio Hansen, OFS — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Beco_do_Batman_10.jpg",
      "alt": "Beco do Batman 10"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Beco_do_Batman_12.jpg/1920px-Beco_do_Batman_12.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Eugenio Hansen, OFS — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Beco_do_Batman_12.jpg",
      "alt": "Beco do Batman 12"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Beco_do_Batman_14.jpg/1920px-Beco_do_Batman_14.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Eugenio Hansen, OFS — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Beco_do_Batman_14.jpg",
      "alt": "Beco do Batman 14"
    }
  ],
  "sao|Farol Santander + centro histórico (Theatro Municipal, Mosteiro de São Bento, Sé)": [
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Constellation_-_We_Are_All_Made_of_Light_at_Farol_Santander%2C_S%C3%A3o_Paulo%2C_Brazil%2C_2020.jpg/1920px-Constellation_-_We_Are_All_Made_of_Light_at_Farol_Santander%2C_S%C3%A3o_Paulo%2C_Brazil%2C_2020.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "To6iottb — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Constellation_-_We_Are_All_Made_of_Light_at_Farol_Santander,_S%C3%A3o_Paulo,_Brazil,_2020.jpg",
      "alt": "Constellation We Are All Made of Light at Farol Santander, São Paulo, Brazil, 2020"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Vista_de_S%C3%A3o_Paulo_2023.jpg/1920px-Vista_de_S%C3%A3o_Paulo_2023.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Boaventuravinicius — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Vista_de_S%C3%A3o_Paulo_2023.jpg",
      "alt": "Vista de São Paulo 2023"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Foto_Farol_Santander_-_Edif%C3%ADcio_Altino_Arantes-01.jpg/1920px-Foto_Farol_Santander_-_Edif%C3%ADcio_Altino_Arantes-01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Cecioka — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Foto_Farol_Santander_-_Edif%C3%ADcio_Altino_Arantes-01.jpg",
      "alt": "Foto Farol Santander Edifício Altino Arantes 01"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Foto_Farol_Santander_-_Edif%C3%ADcio_Altino_Arantes-03.jpg/1920px-Foto_Farol_Santander_-_Edif%C3%ADcio_Altino_Arantes-03.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Cecioka — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Foto_Farol_Santander_-_Edif%C3%ADcio_Altino_Arantes-03.jpg",
      "alt": "Foto Farol Santander Edifício Altino Arantes 03"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Foto_Farol_Santander_-_Edif%C3%ADcio_Altino_Arantes-07.jpg/1920px-Foto_Farol_Santander_-_Edif%C3%ADcio_Altino_Arantes-07.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Cecioka — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Foto_Farol_Santander_-_Edif%C3%ADcio_Altino_Arantes-07.jpg",
      "alt": "Foto Farol Santander Edifício Altino Arantes 07"
    }
  ],
  "sao|MASP — Museu de Arte de São Paulo": [
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/Museu_de_Arte_de_S%C3%A3o_Paulo_%28MASP%29%2C_S%C3%A3o_Paulo_%28SP%29.jpg/1920px-Museu_de_Arte_de_S%C3%A3o_Paulo_%28MASP%29%2C_S%C3%A3o_Paulo_%28SP%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Marcos Elias de Oliveira Júnior — Wikimedia Commons (CC0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Museu_de_Arte_de_S%C3%A3o_Paulo_(MASP),_S%C3%A3o_Paulo_(SP).jpg",
      "alt": "Museu de Arte de São Paulo (MASP), São Paulo (SP)"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/MASP_-_Museu_de_Arte_de_S%C3%A3o_Paulo_%282022%29.jpg/1920px-MASP_-_Museu_de_Arte_de_S%C3%A3o_Paulo_%282022%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Pribruder — Wikimedia Commons (CC0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:MASP_-_Museu_de_Arte_de_S%C3%A3o_Paulo_(2022).jpg",
      "alt": "MASP Museu de Arte de São Paulo (2022)"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Vista_de_S%C3%A3o_Paulo_a_partir_do_MASP_em_31_de_Julho_de_2025.jpg/1920px-Vista_de_S%C3%A3o_Paulo_a_partir_do_MASP_em_31_de_Julho_de_2025.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Boaventuravinicius — Wikimedia Commons (CC BY 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Vista_de_S%C3%A3o_Paulo_a_partir_do_MASP_em_31_de_Julho_de_2025.jpg",
      "alt": "Vista de São Paulo a partir do MASP em 31 de Julho de 2025"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Profa._Dodi_Leal_dando_palestra_no_MASP_-_Museu_de_Arte_de_S%C3%A3o_Paulo%2C_em_2019.jpg/1920px-Profa._Dodi_Leal_dando_palestra_no_MASP_-_Museu_de_Arte_de_S%C3%A3o_Paulo%2C_em_2019.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Eric Xavier — Wikimedia Commons (CC BY 2.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Profa._Dodi_Leal_dando_palestra_no_MASP_-_Museu_de_Arte_de_S%C3%A3o_Paulo,_em_2019.jpg",
      "alt": "Profa. Dodi Leal dando palestra no MASP Museu de Arte de São Paulo, em 2019"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Mural_com_refer%C3%AAncias_a_Lisboa_e_S%C3%A3o_Paulo_no_emp%C3%B3rio_Arte_Nata_na_Rua_Frei_Caneca%2C_1380_-_bem_perto_da_Avenida_Paulista.jpg/1920px-Mural_com_refer%C3%AAncias_a_Lisboa_e_S%C3%A3o_Paulo_no_emp%C3%B3rio_Arte_Nata_na_Rua_Frei_Caneca%2C_1380_-_bem_perto_da_Avenida_Paulista.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Mural by João Eduardo, photo by Wilfredor — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Mural_com_refer%C3%AAncias_a_Lisboa_e_S%C3%A3o_Paulo_no_emp%C3%B3rio_Arte_Nata_na_Rua_Frei_Caneca,_1380_-_bem_perto_da_Avenida_Paulista.jpg",
      "alt": "Mural com referências a Lisboa e São Paulo no empório Arte Nata na Rua Frei Caneca, 1380 bem perto da Avenida "
    }
  ],
  "sao|Museu da Língua Portuguesa — Estação da Luz": [
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/Reabertura_do_Museu_da_L%C3%ADngua_Portuguesa_%2851347142817%29.jpg/1920px-Reabertura_do_Museu_da_L%C3%ADngua_Portuguesa_%2851347142817%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Governo do Estado de São Paulo — Wikimedia Commons (CC BY 2.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Reabertura_do_Museu_da_L%C3%ADngua_Portuguesa_(51347142817).jpg",
      "alt": "Reabertura do Museu da Língua Portuguesa (51347142817)"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Reabertura_do_Museu_da_L%C3%ADngua_Portuguesa_%2851347142762%29.jpg/1920px-Reabertura_do_Museu_da_L%C3%ADngua_Portuguesa_%2851347142762%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Governo do Estado de São Paulo — Wikimedia Commons (CC BY 2.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Reabertura_do_Museu_da_L%C3%ADngua_Portuguesa_(51347142762).jpg",
      "alt": "Reabertura do Museu da Língua Portuguesa (51347142762)"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Reabertura_do_Museu_da_L%C3%ADngua_Portuguesa_%2851348897580%29.jpg/1920px-Reabertura_do_Museu_da_L%C3%ADngua_Portuguesa_%2851348897580%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Governo do Estado de São Paulo — Wikimedia Commons (CC BY 2.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Reabertura_do_Museu_da_L%C3%ADngua_Portuguesa_(51348897580).jpg",
      "alt": "Reabertura do Museu da Língua Portuguesa (51348897580)"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Museu_da_L%C3%ADngua_Portuguesa_%2824010797497%29.jpg/1920px-Museu_da_L%C3%ADngua_Portuguesa_%2824010797497%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Governo do Estado de São Paulo — Wikimedia Commons (CC BY 2.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Museu_da_L%C3%ADngua_Portuguesa_(24010797497).jpg",
      "alt": "Museu da Língua Portuguesa (24010797497)"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Museu_da_L%C3%ADngua_Portuguesa_%2824010799937%29.jpg/1920px-Museu_da_L%C3%ADngua_Portuguesa_%2824010799937%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Governo do Estado de São Paulo — Wikimedia Commons (CC BY 2.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Museu_da_L%C3%ADngua_Portuguesa_(24010799937).jpg",
      "alt": "Museu da Língua Portuguesa (24010799937)"
    }
  ],
  "sao|Museu do Ipiranga (Museu Paulista) e Parque da Independência": [
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Museu_do_Ipiranga_2018_001.jpg/1920px-Museu_do_Ipiranga_2018_001.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Photograph by Mike Peel (www.mikepeel.net). — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Museu_do_Ipiranga_2018_001.jpg",
      "alt": "Museu do Ipiranga 2018 001"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Sala_Nobre_Museu_do_Ipiranga%2C20221021_162344.jpg/1920px-Sala_Nobre_Museu_do_Ipiranga%2C20221021_162344.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Tet — Wikimedia Commons (CC0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Sala_Nobre_Museu_do_Ipiranga,20221021_162344.jpg",
      "alt": "Sala Nobre Museu do Ipiranga,20221021 162344"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Sala_Nobre_Museu_do_Ipiranga%2C20221021_162352.jpg/1920px-Sala_Nobre_Museu_do_Ipiranga%2C20221021_162352.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Tet — Wikimedia Commons (CC0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Sala_Nobre_Museu_do_Ipiranga,20221021_162352.jpg",
      "alt": "Sala Nobre Museu do Ipiranga,20221021 162352"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/Museu_do_Ipiranga_em_outubro_de_2026.jpg/1920px-Museu_do_Ipiranga_em_outubro_de_2026.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Boaventuravinicius — Wikimedia Commons (CC BY-SA 3.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Museu_do_Ipiranga_em_outubro_de_2026.jpg",
      "alt": "Museu do Ipiranga em outubro de 2026"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Museu_Paulista_Backstage_Pass_2018_171.jpg/1920px-Museu_Paulista_Backstage_Pass_2018_171.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Photograph by Mike Peel (www.mikepeel.net). — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Museu_Paulista_Backstage_Pass_2018_171.jpg",
      "alt": "Museu Paulista Backstage Pass 2018 171"
    }
  ],
  "sao|Parque Ibirapuera + Pavilhão Japonês + MAM + Museu Afro Brasil": [
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Audit%C3%B3rio_Ibirapuera_Parque_do_Ibirapuera_S%C3%A3o_Paulo_2019-5701.jpg/1920px-Audit%C3%B3rio_Ibirapuera_Parque_do_Ibirapuera_S%C3%A3o_Paulo_2019-5701.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "James Conkis — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Audit%C3%B3rio_Ibirapuera_Parque_do_Ibirapuera_S%C3%A3o_Paulo_2019-5701.jpg",
      "alt": "Auditório Ibirapuera Parque do Ibirapuera São Paulo 2019 5701"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Audit%C3%B3rio_Ibirapuera_Parque_do_Ibirapuera_S%C3%A3o_Paulo_2019-5703.jpg/1920px-Audit%C3%B3rio_Ibirapuera_Parque_do_Ibirapuera_S%C3%A3o_Paulo_2019-5703.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "James Conkis — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Audit%C3%B3rio_Ibirapuera_Parque_do_Ibirapuera_S%C3%A3o_Paulo_2019-5703.jpg",
      "alt": "Auditório Ibirapuera Parque do Ibirapuera São Paulo 2019 5703"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Audit%C3%B3rio_Ibirapuera_Parque_do_Ibirapuera_S%C3%A3o_Paulo_2019-6102.jpg/1920px-Audit%C3%B3rio_Ibirapuera_Parque_do_Ibirapuera_S%C3%A3o_Paulo_2019-6102.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "James Conkis — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Audit%C3%B3rio_Ibirapuera_Parque_do_Ibirapuera_S%C3%A3o_Paulo_2019-6102.jpg",
      "alt": "Auditório Ibirapuera Parque do Ibirapuera São Paulo 2019 6102"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Audit%C3%B3rio_Ibirapuera_Parque_do_Ibirapuera_S%C3%A3o_Paulo_2019-6103.jpg/1920px-Audit%C3%B3rio_Ibirapuera_Parque_do_Ibirapuera_S%C3%A3o_Paulo_2019-6103.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "James Conkis — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Audit%C3%B3rio_Ibirapuera_Parque_do_Ibirapuera_S%C3%A3o_Paulo_2019-6103.jpg",
      "alt": "Auditório Ibirapuera Parque do Ibirapuera São Paulo 2019 6103"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Audit%C3%B3rio_Ibirapuera_Parque_do_Ibirapuera_S%C3%A3o_Paulo_2019-6106.jpg/1920px-Audit%C3%B3rio_Ibirapuera_Parque_do_Ibirapuera_S%C3%A3o_Paulo_2019-6106.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "James Conkis — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Audit%C3%B3rio_Ibirapuera_Parque_do_Ibirapuera_S%C3%A3o_Paulo_2019-6106.jpg",
      "alt": "Auditório Ibirapuera Parque do Ibirapuera São Paulo 2019 6106"
    }
  ],
  "sao|Pinacoteca de São Paulo (Pina Luz + Pina Estação + Pina Contemporânea)": [
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/2018-12-06_-_Pinacoteca_de_S%C3%A3o_Paulo_-_05.jpg/1920px-2018-12-06_-_Pinacoteca_de_S%C3%A3o_Paulo_-_05.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Oleg Yunakov — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:2018-12-06_-_Pinacoteca_de_S%C3%A3o_Paulo_-_05.jpg",
      "alt": "2018 12 06 Pinacoteca de São Paulo 05"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/2018-12-06_-_Pinacoteca_de_S%C3%A3o_Paulo_-_04.jpg/1920px-2018-12-06_-_Pinacoteca_de_S%C3%A3o_Paulo_-_04.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Oleg Yunakov — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:2018-12-06_-_Pinacoteca_de_S%C3%A3o_Paulo_-_04.jpg",
      "alt": "2018 12 06 Pinacoteca de São Paulo 04"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Pinacoteca_de_S%C3%A3o_Paulo%2C_Brazil.jpg/1920px-Pinacoteca_de_S%C3%A3o_Paulo%2C_Brazil.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Wilfredo Rodríguez (Wilfredor) — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Pinacoteca_de_S%C3%A3o_Paulo,_Brazil.jpg",
      "alt": "Pinacoteca de São Paulo, Brazil"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/Pinacoteca_de_S%C3%A3o_Paulo_6.jpg/1920px-Pinacoteca_de_S%C3%A3o_Paulo_6.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Wilfredo Rodríguez (Wilfredor) — Wikimedia Commons (CC0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Pinacoteca_de_S%C3%A3o_Paulo_6.jpg",
      "alt": "Pinacoteca de São Paulo 6"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Chandeliers_in_Pinacoteca_of_Sao_Paulo.jpg/1920px-Chandeliers_in_Pinacoteca_of_Sao_Paulo.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Wilfredo Rodríguez (Wilfredor) — Wikimedia Commons (CC0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Chandeliers_in_Pinacoteca_of_Sao_Paulo.jpg",
      "alt": "Chandeliers in Pinacoteca of Sao Paulo"
    }
  ],
  "srq|Quinta do Olivardo — adega, restaurante português e chalé-tonel": [
    {
      "kind": "foto",
      "url": "https://quintadoolivardo.com.br/wp-content/uploads/2023/01/avatar-sar-foto.jpg",
      "credito": "Quinta do Olivardo — adega, restaurante português e chalé-tonel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.quintadoolivardo.com.br/",
      "alt": "Avatar sar foto — Quinta do Olivardo — adega, restaurante português e chalé-tonel"
    },
    {
      "kind": "foto",
      "url": "https://quintadoolivardo.com.br/wp-content/uploads/2026/04/quinta-olivardo-pinheiros.jpg",
      "credito": "Quinta do Olivardo — adega, restaurante português e chalé-tonel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.quintadoolivardo.com.br/",
      "alt": "Quinta olivardo pinheiros — Quinta do Olivardo — adega, restaurante português e chalé-tonel"
    }
  ],
  "srq|Vila Don Patto — complexo da Estrada do Vinho km 2,5": [
    {
      "kind": "foto",
      "url": "https://infinitta.link/uploads/avatars/54a45378013b705ca1d18b39e494809a.jpg",
      "credito": "Vila Don Patto — complexo da Estrada do Vinho km 2,5 — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://infinitta.link/viladonpatto",
      "alt": "Foto de Vila Don Patto — complexo da Estrada do Vinho km 2,5 (site oficial)"
    }
  ],
  "uba|Escuna para praias do sul / Ilha do Mar Virado e Sete Fontes": [
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Praia_das_Sete_Fontes_-_Saco_da_Ribeira_em_Ubatuba.jpg/1920px-Praia_das_Sete_Fontes_-_Saco_da_Ribeira_em_Ubatuba.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Rodney Domingues — Wikimedia Commons (CC BY 2.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Praia_das_Sete_Fontes_-_Saco_da_Ribeira_em_Ubatuba.jpg",
      "alt": "Praia das Sete Fontes Saco da Ribeira em Ubatuba"
    }
  ],
  "uba|Praias do norte — Félix, Prumirim, Itamambuca, Almada (por conta própria)": [
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Rominapass01.JPG/1920px-Rominapass01.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Romina Ferrini — Wikimedia Commons (CC BY-SA 3.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Rominapass01.JPG",
      "alt": "Rominapass01"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Ubatuba_-_Praia_do_Felix-_a_amiga_Maria_Evelyna_-_panoramio.jpg/1920px-Ubatuba_-_Praia_do_Felix-_a_amiga_Maria_Evelyna_-_panoramio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Sofia Prado — Wikimedia Commons (CC BY-SA 3.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Ubatuba_-_Praia_do_Felix-_a_amiga_Maria_Evelyna_-_panoramio.jpg",
      "alt": "Ubatuba Praia do Felix a amiga Maria Evelyna panoramio"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/Maria-farinha.JPG/1920px-Maria-farinha.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Guilherme Bonelli — Wikimedia Commons (CC BY-SA 3.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Maria-farinha.JPG",
      "alt": "Maria farinha"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Rio_e_Mata_Atl%C3%A2ntica_no_Litoral_Norte_Paulista_-_Brasil.jpg/1920px-Rio_e_Mata_Atl%C3%A2ntica_no_Litoral_Norte_Paulista_-_Brasil.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
      "credito": "Christiane Evelyn Bieri — Wikimedia Commons (CC BY-SA 3.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Rio_e_Mata_Atl%C3%A2ntica_no_Litoral_Norte_Paulista_-_Brasil.jpg",
      "alt": "Rio e Mata Atlântica no Litoral Norte Paulista Brasil"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/5/54/Praia_de_Itamambuca.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
      "credito": "Ubatuba Guide — Wikimedia Commons (CC BY-SA 2.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Praia_de_Itamambuca.jpg",
      "alt": "Praia de Itamambuca"
    }
  ]
};

export const FOTOS_ONDA5A_ESTAB_MEDIA: Record<string, SeedMedia[]> = {
  "bro|Brotas Bar": [
    {
      "kind": "foto",
      "url": "https://www.brotasbar.com.br/wp/wp-content/uploads/2017/10/fachada-brotas-bar.jpg",
      "credito": "Brotas Bar — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.brotasbar.com.br/",
      "alt": "Fachada brotas bar — Brotas Bar"
    },
    {
      "kind": "foto",
      "url": "https://www.brotasbar.com.br/wp/wp-content/uploads/2017/10/brotas-bar-localizacao.jpg",
      "credito": "Brotas Bar — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.brotasbar.com.br/",
      "alt": "Brotas bar localizacao — Brotas Bar"
    },
    {
      "kind": "foto",
      "url": "https://www.brotasbar.com.br/wp/wp-content/uploads/2017/10/receitas-brotas-bar.jpg",
      "credito": "Brotas Bar — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.brotasbar.com.br/",
      "alt": "Receitas brotas bar — Brotas Bar"
    },
    {
      "kind": "foto",
      "url": "https://www.brotasbar.com.br/wp/wp-content/uploads/2017/10/capacetes-decoracao-brotasbar.jpg",
      "credito": "Brotas Bar — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.brotasbar.com.br/",
      "alt": "Capacetes decoracao brotasbar — Brotas Bar"
    },
    {
      "kind": "foto",
      "url": "https://www.brotasbar.com.br/wp/wp-content/uploads/2020/11/brotas-bar-300x241.png",
      "credito": "Brotas Bar — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.brotasbar.com.br/",
      "alt": "Brotas bar 300x241 — Brotas Bar"
    }
  ],
  "bro|Restaurante Camillo": [
    {
      "kind": "foto",
      "url": "https://www.restaurantecamillo.com.br/_wp/wp-content/uploads/2019/02/estrutura-restaurante-camillo-brotas.jpg",
      "credito": "Restaurante Camillo — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.restaurantecamillo.com.br/",
      "alt": "Estrutura restaurante camillo brotas — Restaurante Camillo"
    },
    {
      "kind": "foto",
      "url": "https://www.restaurantecamillo.com.br/_wp/wp-content/uploads/2022/03/Restaurante-Camillo-Cardapio.jpeg",
      "credito": "Restaurante Camillo — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.restaurantecamillo.com.br/",
      "alt": "Restaurante Camillo Cardapio — Restaurante Camillo"
    },
    {
      "kind": "foto",
      "url": "https://www.restaurantecamillo.com.br/_wp/wp-content/uploads/2022/03/Restaurante-Camillo-Cardapio.jpg",
      "credito": "Restaurante Camillo — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.restaurantecamillo.com.br/",
      "alt": "Restaurante Camillo Cardapio — Restaurante Camillo"
    }
  ],
  "bro|Restaurante do Ecoparque Cassorova": [
    {
      "kind": "foto",
      "url": "https://cassorova.com.br/og/cassorova-og-home.jpg",
      "credito": "Restaurante do Ecoparque Cassorova — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.cassorova.com.br/",
      "alt": "Cassorova og home — Restaurante do Ecoparque Cassorova"
    },
    {
      "kind": "foto",
      "url": "https://cassorova.com.br/images/2025/05/lazer-cassorova-resort-ecoturismo-brotas-12.jpg",
      "credito": "Restaurante do Ecoparque Cassorova — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.cassorova.com.br/",
      "alt": "Lazer cassorova resort ecoturismo brotas — Restaurante do Ecoparque Cassorova"
    },
    {
      "kind": "foto",
      "url": "https://cassorova.com.br/images/2026/03/bangalo-romance-cassorova-6.jpg",
      "credito": "Restaurante do Ecoparque Cassorova — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.cassorova.com.br/",
      "alt": "Bangalo romance cassorova 6 — Restaurante do Ecoparque Cassorova"
    },
    {
      "kind": "foto",
      "url": "https://cassorova.com.br/images/2026/03/bangalo-aconchego-cassorova-6.jpg",
      "credito": "Restaurante do Ecoparque Cassorova — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.cassorova.com.br/",
      "alt": "Bangalo aconchego cassorova 6 — Restaurante do Ecoparque Cassorova"
    },
    {
      "kind": "foto",
      "url": "https://cassorova.com.br/images/2026/10/cachoeira-cassorova-brotas.webp",
      "credito": "Restaurante do Ecoparque Cassorova — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.cassorova.com.br/",
      "alt": "Cachoeira cassorova brotas — Restaurante do Ecoparque Cassorova"
    }
  ],
  "bro|Restaurante do Poção (Vila Poção)": [
    {
      "kind": "foto",
      "url": "https://pocaobrotas.com.br//wp-content/uploads/2020/08/Day-Use.jpg",
      "credito": "Restaurante do Poção (Vila Poção) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.pocaobrotas.com.br/",
      "alt": "Foto de Restaurante do Poção (Vila Poção) (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://pocaobrotas.com.br/wp-content/uploads/2019/12/Pocao-Brotas-26-1024x683-449x300.jpg",
      "credito": "Restaurante do Poção (Vila Poção) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.pocaobrotas.com.br/",
      "alt": "Pocao Brotas  1024x683 449x300 — Restaurante do Poção (Vila Poção)"
    },
    {
      "kind": "foto",
      "url": "https://pocaobrotas.com.br/wp-content/uploads/2019/12/Pocao-Brotas-26.jpg",
      "credito": "Restaurante do Poção (Vila Poção) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.pocaobrotas.com.br/",
      "alt": "Pocao Brotas — Restaurante do Poção (Vila Poção)"
    },
    {
      "kind": "foto",
      "url": "https://pocaobrotas.com.br//wp-content/uploads/2020/07/Pocao-Brotas-116.jpg",
      "credito": "Restaurante do Poção (Vila Poção) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.pocaobrotas.com.br/",
      "alt": "Pocao Brotas — Restaurante do Poção (Vila Poção)"
    },
    {
      "kind": "foto",
      "url": "https://pocaobrotas.com.br//wp-content/uploads/2020/07/Pocao-Brotas-253.jpg",
      "credito": "Restaurante do Poção (Vila Poção) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.pocaobrotas.com.br/",
      "alt": "Pocao Brotas — Restaurante do Poção (Vila Poção)"
    }
  ],
  "cjo|Choperia Baden Baden": [
    {
      "kind": "foto",
      "url": "https://obadenbaden.com.br/img/leaf-new-1.png",
      "credito": "Choperia Baden Baden — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://obadenbaden.com.br/",
      "alt": "Leaf new 1 — Choperia Baden Baden"
    },
    {
      "kind": "foto",
      "url": "https://obadenbaden.com.br/img/leaf-new-2.png",
      "credito": "Choperia Baden Baden — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://obadenbaden.com.br/",
      "alt": "Leaf new 2 — Choperia Baden Baden"
    },
    {
      "kind": "foto",
      "url": "https://obadenbaden.com.br/uploads/attachments/301/fachada-baden.jpg",
      "credito": "Choperia Baden Baden — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://obadenbaden.com.br/",
      "alt": "Fachada baden — Choperia Baden Baden"
    },
    {
      "kind": "foto",
      "url": "https://obadenbaden.com.br/img/lupulo.png",
      "credito": "Choperia Baden Baden — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://obadenbaden.com.br/",
      "alt": "Foto de Choperia Baden Baden (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://obadenbaden.com.br/img/bg-pratos.png",
      "credito": "Choperia Baden Baden — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://obadenbaden.com.br/",
      "alt": "Bg pratos — Choperia Baden Baden"
    }
  ],
  "cjo|Libertango Parrilla Argentina": [
    {
      "kind": "foto",
      "url": "https://libertango.com.br/wp-content/uploads/2026/09/Restaurante-em-Campos-do-Jordao-Libertango-ambiente-externo.webp",
      "credito": "Restaurante Libertango Parrilla Argentina — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://libertango.com.br/",
      "alt": "Restaurante em Campos do Jordao Libertango ambiente externo — Restaurante Libertango Parrilla Argentina"
    },
    {
      "kind": "foto",
      "url": "https://libertango.com.br/wp-content/uploads/2026/09/Campos-do-Jordao-Restaurante-Libertango-ambiente-interno-2.webp",
      "credito": "Restaurante Libertango Parrilla Argentina — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://libertango.com.br/",
      "alt": "Campos do Jordao Restaurante Libertango ambiente interno 2 — Restaurante Libertango Parrilla Argentina"
    },
    {
      "kind": "foto",
      "url": "https://libertango.com.br/wp-content/uploads/2026/09/restaurante-em-campos-do-jordao-Libertango-Carnes-nobres-churrascaria.webp",
      "credito": "Restaurante Libertango Parrilla Argentina — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://libertango.com.br/",
      "alt": "Restaurante em campos do jordao Libertango Carnes nobres churrascaria — Restaurante Libertango Parrilla Argentina"
    },
    {
      "kind": "foto",
      "url": "https://libertango.com.br/wp-content/uploads/2026/09/Campos-do-Jordao-Restaurante-Libertango-carne-parrilla.webp",
      "credito": "Restaurante Libertango Parrilla Argentina — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://libertango.com.br/",
      "alt": "Campos do Jordao Restaurante Libertango carne parrilla — Restaurante Libertango Parrilla Argentina"
    }
  ],
  "cjo|Matterhorn": [
    {
      "kind": "foto",
      "url": "https://www.matterhorn.com.br/img/home/1600x650/matterhorn-slide2.jpg",
      "credito": "Restaurante Matterhorn — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.matterhorn.com.br/",
      "alt": "Matterhorn slide2 — Restaurante Matterhorn"
    },
    {
      "kind": "foto",
      "url": "https://www.matterhorn.com.br/img/home/1600x650/matterhorn-slide.jpg",
      "credito": "Restaurante Matterhorn — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.matterhorn.com.br/",
      "alt": "Matterhorn slide — Restaurante Matterhorn"
    },
    {
      "kind": "foto",
      "url": "https://www.matterhorn.com.br/img/home/1600x650/matterhorn-slide3.jpg",
      "credito": "Restaurante Matterhorn — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.matterhorn.com.br/",
      "alt": "Matterhorn slide3 — Restaurante Matterhorn"
    },
    {
      "kind": "foto",
      "url": "https://www.matterhorn.com.br/img/home/1600x650/matterhorn-slide4.jpg",
      "credito": "Restaurante Matterhorn — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.matterhorn.com.br/",
      "alt": "Matterhorn slide4 — Restaurante Matterhorn"
    },
    {
      "kind": "foto",
      "url": "https://www.matterhorn.com.br/img/home/1600x650/matterhorn-slide5.jpg",
      "credito": "Restaurante Matterhorn — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.matterhorn.com.br/",
      "alt": "Matterhorn slide5 — Restaurante Matterhorn"
    }
  ],
  "cjo|Mercearia Campos": [
    {
      "kind": "foto",
      "url": "https://cdn.prod.website-files.com/638f5faac7bda45177e447a5/6a88931404b8729c87667928_RPE_Website_Home_Foto_Header-1.jpg",
      "credito": "Restaurante Mercearia Campos — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.merceariacampos.com.br/",
      "alt": "6a88931404b8729c87667928 RPE Website Home Foto Header 1 — Restaurante Mercearia Campos"
    },
    {
      "kind": "foto",
      "url": "https://cdn.prod.website-files.com/638f5faac7bda45177e447a5/6a8c82bdd5647be6113e295f_prato-4.jpg",
      "credito": "Restaurante Mercearia Campos — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.merceariacampos.com.br/",
      "alt": "6a8c82bdd5647be6113e295f prato 4 — Restaurante Mercearia Campos"
    },
    {
      "kind": "foto",
      "url": "https://cdn.prod.website-files.com/638f5faac7bda45177e447a5/6a8c831a606f9b9622f2da9c_fondue-3.jpg",
      "credito": "Restaurante Mercearia Campos — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.merceariacampos.com.br/",
      "alt": "6a8c831a606f9b9622f2da9c fondue 3 — Restaurante Mercearia Campos"
    },
    {
      "kind": "foto",
      "url": "https://cdn.prod.website-files.com/638f5faac7bda45177e447a5/6a8c83319302f92548ab35fe_petisco-4.jpg",
      "credito": "Restaurante Mercearia Campos — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.merceariacampos.com.br/",
      "alt": "6a8c83319302f92548ab35fe petisco 4 — Restaurante Mercearia Campos"
    },
    {
      "kind": "foto",
      "url": "https://cdn.prod.website-files.com/638f5faac7bda45177e447a5/6a8c831ab906b59754c339c8_fondue-1.jpg",
      "credito": "Restaurante Mercearia Campos — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.merceariacampos.com.br/",
      "alt": "6a8c831ab906b59754c339c8 fondue 1 — Restaurante Mercearia Campos"
    }
  ],
  "cjo|Restaurante Bella Vista": [
    {
      "kind": "foto",
      "url": "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/27991483-5aaf-4adc-b271-708ea65a942f/id-preview-9550b68d--d0b76bb0-fceb-407f-afb5-76e71a123170.lovable.app-1782682943644.png",
      "credito": "Restaurante Bella Vista — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://chriswellnesshotel.com.br/",
      "alt": "Id preview 9550b68d d0b76bb0 fceb 407f afb5 76e71a123170.lovable.app — Restaurante Bella Vista"
    },
    {
      "kind": "foto",
      "url": "https://chriswellnesshotel.com.br/__l5e/assets-v1/aefaeee2-15d5-41bc-a318-dbac6c70837f/hero-home-2026-poster.webp",
      "credito": "Restaurante Bella Vista — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://chriswellnesshotel.com.br/",
      "alt": "Hero home  poster — Restaurante Bella Vista"
    },
    {
      "kind": "foto",
      "url": "https://chriswellnesshotel.com.br/__l5e/assets-v1/a2cd9f89-0d07-4570-acfb-877a82179e41/black-verao.png",
      "credito": "Restaurante Bella Vista — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://chriswellnesshotel.com.br/",
      "alt": "Black verao — Restaurante Bella Vista"
    },
    {
      "kind": "foto",
      "url": "https://chriswellnesshotel.com.br/__l5e/assets-v1/701a048d-810f-4215-9eaa-04df6469ad1e/emblem.webp",
      "credito": "Restaurante Bella Vista — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://chriswellnesshotel.com.br/",
      "alt": "Foto de Restaurante Bella Vista (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://chriswellnesshotel.com.br/__l5e/assets-v1/6a00e85a-d937-4b7a-9b6c-e1c74f02c55b/home-presidencial.webp",
      "credito": "Restaurante Bella Vista — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://chriswellnesshotel.com.br/",
      "alt": "Home presidencial — Restaurante Bella Vista"
    }
  ],
  "cps|Bellini Ristorante": [
    {
      "kind": "foto",
      "url": "https://belliniristorante.com.br/wp-content/uploads/2026/12/ANCHO-BERKSHIRE-AL-LIMONE-banner-site.png",
      "credito": "Bellini Ristorante — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.belliniristorante.com.br/",
      "alt": "ANCHO BERKSHIRE AL LIMONE banner site — Bellini Ristorante"
    },
    {
      "kind": "foto",
      "url": "https://belliniristorante.com.br/wp-content/uploads/2026/12/ANCHO-BERKSHIRE-AL-LIMONE-banner-site-1536x404.png.webp",
      "credito": "Bellini Ristorante — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.belliniristorante.com.br/",
      "alt": "ANCHO BERKSHIRE AL LIMONE banner site 1536x404.png — Bellini Ristorante"
    },
    {
      "kind": "foto",
      "url": "https://belliniristorante.com.br/wp-content/uploads/2026/10/Banner-7-pratos-bellini-002-1536x404.png.webp",
      "credito": "Bellini Ristorante — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.belliniristorante.com.br/",
      "alt": "Banner 7 pratos bellini  1536x404.png — Bellini Ristorante"
    },
    {
      "kind": "foto",
      "url": "https://belliniristorante.com.br/wp-content/uploads/2026/10/Banner-7-pratos-bellini-002.png",
      "credito": "Bellini Ristorante — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.belliniristorante.com.br/",
      "alt": "Banner 7 pratos bellini — Bellini Ristorante"
    },
    {
      "kind": "foto",
      "url": "https://belliniristorante.com.br/wp-content/uploads/2026/07/Banner-Site-Bellini-Natal-Bellini-2026-1536x404.png.webp",
      "credito": "Bellini Ristorante — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.belliniristorante.com.br/",
      "alt": "Banner Site Bellini Natal Bellini  1536x404.png — Bellini Ristorante"
    }
  ],
  "cps|Cantina Fellini": [
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/f8d20f_31e22c65b870415b91df50f3e0b08497~mv2.jpg/v1/fill/w_302,h_237,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/restaurante-italiano-fellini-cambui.jpg",
      "credito": "Cantina Fellini — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.cantinafellini.com.br/",
      "alt": "Restaurante italiano fellini cambui — Cantina Fellini"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/f8d20f_349b1f8370514a3b8067761825d202d6~mv2.jpg/v1/fill/w_302,h_237,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/restaurante-estacionamento-proprio-cambui-fellini.jpg",
      "credito": "Cantina Fellini — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.cantinafellini.com.br/",
      "alt": "Restaurante estacionamento proprio cambui fellini — Cantina Fellini"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/f8d20f_366f63c425a843d597de251d48837b19~mv2.jpg/v1/fill/w_302,h_237,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/massas-artezanais-tradiao-italiana-fellini-restaurante-cambui.jpg",
      "credito": "Cantina Fellini — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.cantinafellini.com.br/",
      "alt": "Massas artezanais tradiao italiana fellini restaurante cambui — Cantina Fellini"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/f8d20f_13326a5b20134b0083dc7b199a7b9d86~mv2.jpg/v1/fill/w_302,h_237,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/almo%C3%A7o-executivo-cambui-restaurante-italiano-fellini.jpg",
      "credito": "Cantina Fellini — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.cantinafellini.com.br/",
      "alt": "Almoço executivo cambui restaurante italiano fellini — Cantina Fellini"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/f8d20f_2a96d6c56b8644c99762b86e7be3ef0f~mv2.jpg/v1/fill/w_302,h_237,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/receitas-tradicionais-italia-brasil-cantina-fellini.jpg",
      "credito": "Cantina Fellini — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.cantinafellini.com.br/",
      "alt": "Receitas tradicionais italia brasil cantina fellini — Cantina Fellini"
    }
  ],
  "cps|D'autore Restaurante": [
    {
      "kind": "foto",
      "url": "https://restaurantedautore.com.br/wp-content/themes/c4-theme/img/background/bg-polvo-top.png",
      "credito": "D'autore Restaurante — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://restaurantedautore.com.br/",
      "alt": "Bg polvo top — D'autore Restaurante"
    },
    {
      "kind": "foto",
      "url": "https://restaurantedautore.com.br/wp-content/themes/c4-theme/img/background/bg-polvo-evento.png",
      "credito": "D'autore Restaurante — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://restaurantedautore.com.br/",
      "alt": "Bg polvo evento — D'autore Restaurante"
    },
    {
      "kind": "foto",
      "url": "https://restaurantedautore.com.br/wp-content/themes/c4-theme/img/plantas/mesa_u_12_lugares.png",
      "credito": "D'autore Restaurante — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://restaurantedautore.com.br/",
      "alt": "Mesa u  lugares — D'autore Restaurante"
    },
    {
      "kind": "foto",
      "url": "https://restaurantedautore.com.br/wp-content/themes/c4-theme/img/plantas/duas_mesas_20_lugares.png",
      "credito": "D'autore Restaurante — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://restaurantedautore.com.br/",
      "alt": "Duas mesas  lugares — D'autore Restaurante"
    },
    {
      "kind": "foto",
      "url": "https://restaurantedautore.com.br/wp-content/themes/c4-theme/img/plantas/24_lugares.png",
      "credito": "D'autore Restaurante — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://restaurantedautore.com.br/",
      "alt": "Foto de D'autore Restaurante (site oficial)"
    }
  ],
  "cps|Jangada Campinas (Cambuí)": [
    {
      "kind": "foto",
      "url": "https://restaurantejangada.com.br/wp-content/themes/jangada/assets/img/btn-delivery-sm.png",
      "credito": "Jangada Campinas (Cambuí) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://restaurantejangada.com.br/",
      "alt": "Btn delivery sm — Jangada Campinas (Cambuí)"
    },
    {
      "kind": "foto",
      "url": "https://restaurantejangada.com.br/wp-content/themes/jangada/assets/img/btn-reservas-sm.png",
      "credito": "Jangada Campinas (Cambuí) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://restaurantejangada.com.br/",
      "alt": "Btn reservas sm — Jangada Campinas (Cambuí)"
    },
    {
      "kind": "foto",
      "url": "https://restaurantejangada.com.br/wp-content/themes/jangada/assets/img/salmao-crosta-top-view.png",
      "credito": "Jangada Campinas (Cambuí) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://restaurantejangada.com.br/",
      "alt": "Salmao crosta top view — Jangada Campinas (Cambuí)"
    },
    {
      "kind": "foto",
      "url": "https://restaurantejangada.com.br/wp-content/themes/jangada/assets/img/sobre2.jpg",
      "credito": "Jangada Campinas (Cambuí) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://restaurantejangada.com.br/",
      "alt": "Foto de Jangada Campinas (Cambuí) (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://restaurantejangada.com.br/wp-content/themes/jangada/assets/img/timao.png",
      "credito": "Jangada Campinas (Cambuí) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://restaurantejangada.com.br/",
      "alt": "Foto de Jangada Campinas (Cambuí) (site oficial)"
    }
  ],
  "cps|Kindai": [
    {
      "kind": "foto",
      "url": "https://kindai.com.br/wp-content/uploads/2025/06/destaque-1-300x262.jpg",
      "credito": "Kindai — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.kindai.com.br/",
      "alt": "Destaque 1 300x262 — Kindai"
    },
    {
      "kind": "foto",
      "url": "https://kindai.com.br/wp-content/uploads/2025/06/destaque-1.jpg",
      "credito": "Kindai — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.kindai.com.br/",
      "alt": "Destaque 1 — Kindai"
    },
    {
      "kind": "foto",
      "url": "https://kindai.com.br/wp-content/uploads/2025/06/destaque-2-300x262.jpg",
      "credito": "Kindai — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.kindai.com.br/",
      "alt": "Destaque 2 300x262 — Kindai"
    },
    {
      "kind": "foto",
      "url": "https://kindai.com.br/wp-content/uploads/2025/06/destaque-2.jpg",
      "credito": "Kindai — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.kindai.com.br/",
      "alt": "Destaque 2 — Kindai"
    },
    {
      "kind": "foto",
      "url": "https://kindai.com.br/wp-content/uploads/2025/06/almoco-jantar-300x249.png",
      "credito": "Kindai — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.kindai.com.br/",
      "alt": "Almoco jantar 300x249 — Kindai"
    }
  ],
  "cps|SeoRosa": [
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/65d055_a807f0d4406c41448545b5d90984e41d~mv2.png/v1/fill/w_123,h_54,al_c,q_85,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/65d055_a807f0d4406c41448545b5d90984e41d~mv2.png",
      "credito": "SeoRosa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.seorosa.com.br/",
      "alt": "Foto de SeoRosa (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/65d055_04fa3e87b05f40d788c3537da10ca4fc~mv2.jpg/v1/fill/w_336,h_505,q_90,enc_avif,quality_auto/65d055_04fa3e87b05f40d788c3537da10ca4fc~mv2.jpg",
      "credito": "SeoRosa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.seorosa.com.br/",
      "alt": "Foto de SeoRosa (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/65d055_4c260328879847b09a43cfb8a20ec94d~mv2.jpg/v1/fill/w_337,h_505,q_90,enc_avif,quality_auto/65d055_4c260328879847b09a43cfb8a20ec94d~mv2.jpg",
      "credito": "SeoRosa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.seorosa.com.br/",
      "alt": "65d055 4c260328879847b09a43cfb8a20ec94d~mv2 — SeoRosa"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/65d055_4760a596b5ad449a9255aaedabecef4b~mv2.jpg/v1/fill/w_336,h_505,q_90,enc_avif,quality_auto/65d055_4760a596b5ad449a9255aaedabecef4b~mv2.jpg",
      "credito": "SeoRosa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.seorosa.com.br/",
      "alt": "65d055 4760a596b5ad449a9255aaedabecef4b~mv2 — SeoRosa"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/65d055_c9575acf3e6c4876bdce25ce339e8ace~mv2.jpg/v1/fill/w_336,h_505,q_90,enc_avif,quality_auto/65d055_c9575acf3e6c4876bdce25ce339e8ace~mv2.jpg",
      "credito": "SeoRosa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.seorosa.com.br/",
      "alt": "65d055 c9575acf3e6c4876bdce25ce339e8ace~mv2 — SeoRosa"
    }
  ],
  "gua|Les Épices (Hotel Jequitimar)": [
    {
      "kind": "foto",
      "url": "https://www.hoteljequitimar.com.br/wp-content/uploads/sites/72/2024/10/Hotel-Jequitimar-Guaruja-Resort-Spa-by-Accor-3.jpg",
      "credito": "Les Épices (Hotel Jequitimar) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.hoteljequitimar.com.br",
      "alt": "Hotel Jequitimar Guaruja Resort Spa by Accor 3 — Les Épices (Hotel Jequitimar)"
    },
    {
      "kind": "foto",
      "url": "https://www.hoteljequitimar.com.br/wp-content/uploads/sites/72/2026/12/BANNER-SITE-HOTEL-2400X1200-PX.jpg",
      "credito": "Les Épices (Hotel Jequitimar) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.hoteljequitimar.com.br",
      "alt": "BANNER SITE HOTEL 2400X1200 PX — Les Épices (Hotel Jequitimar)"
    },
    {
      "kind": "foto",
      "url": "https://www.hoteljequitimar.com.br/wp-content/uploads/sites/72/2026/12/BANNER-SITE-HOTEL-2400X1200-PX-150x75.jpg",
      "credito": "Les Épices (Hotel Jequitimar) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.hoteljequitimar.com.br",
      "alt": "BANNER SITE HOTEL 2400X1200 PX 150x75 — Les Épices (Hotel Jequitimar)"
    },
    {
      "kind": "foto",
      "url": "https://www.hoteljequitimar.com.br/wp-content/uploads/sites/72/2026/11/Banner-2400px-×-1200px-Reveillon.png",
      "credito": "Les Épices (Hotel Jequitimar) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.hoteljequitimar.com.br",
      "alt": "Banner 2400px × 1200px Reveillon — Les Épices (Hotel Jequitimar)"
    },
    {
      "kind": "foto",
      "url": "https://www.hoteljequitimar.com.br/wp-content/uploads/sites/72/2026/11/Banner-2400px-×-1200px.png",
      "credito": "Les Épices (Hotel Jequitimar) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.hoteljequitimar.com.br",
      "alt": "Banner 2400px × 1200px — Les Épices (Hotel Jequitimar)"
    }
  ],
  "gua|Mar Casado (Hotel Jequitimar)": [
    {
      "kind": "foto",
      "url": "https://www.hoteljequitimar.com.br/wp-content/uploads/sites/72/2024/10/Hotel-Jequitimar-Guaruja-Resort-Spa-by-Accor-3.jpg",
      "credito": "Mar Casado (Hotel Jequitimar) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.hoteljequitimar.com.br",
      "alt": "Hotel Jequitimar Guaruja Resort Spa by Accor 3 — Mar Casado (Hotel Jequitimar)"
    },
    {
      "kind": "foto",
      "url": "https://www.hoteljequitimar.com.br/wp-content/uploads/sites/72/2026/12/BANNER-SITE-HOTEL-2400X1200-PX.jpg",
      "credito": "Mar Casado (Hotel Jequitimar) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.hoteljequitimar.com.br",
      "alt": "BANNER SITE HOTEL 2400X1200 PX — Mar Casado (Hotel Jequitimar)"
    },
    {
      "kind": "foto",
      "url": "https://www.hoteljequitimar.com.br/wp-content/uploads/sites/72/2026/12/BANNER-SITE-HOTEL-2400X1200-PX-150x75.jpg",
      "credito": "Mar Casado (Hotel Jequitimar) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.hoteljequitimar.com.br",
      "alt": "BANNER SITE HOTEL 2400X1200 PX 150x75 — Mar Casado (Hotel Jequitimar)"
    },
    {
      "kind": "foto",
      "url": "https://www.hoteljequitimar.com.br/wp-content/uploads/sites/72/2026/11/Banner-2400px-×-1200px-Reveillon.png",
      "credito": "Mar Casado (Hotel Jequitimar) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.hoteljequitimar.com.br",
      "alt": "Banner 2400px × 1200px Reveillon — Mar Casado (Hotel Jequitimar)"
    },
    {
      "kind": "foto",
      "url": "https://www.hoteljequitimar.com.br/wp-content/uploads/sites/72/2026/11/Banner-2400px-×-1200px.png",
      "credito": "Mar Casado (Hotel Jequitimar) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.hoteljequitimar.com.br",
      "alt": "Banner 2400px × 1200px — Mar Casado (Hotel Jequitimar)"
    }
  ],
  "gua|Rufino's": [
    {
      "kind": "foto",
      "url": "https://www.rufinos.com.br/imagens/galeria/home/01.jpg",
      "credito": "Rufino's — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.rufinos.com.br/",
      "alt": "Foto de Rufino's (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://www.rufinos.com.br/imagens/galeria/home/02.jpg",
      "credito": "Rufino's — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.rufinos.com.br/",
      "alt": "Foto de Rufino's (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://www.rufinos.com.br/imagens/galeria/home/03.jpg",
      "credito": "Rufino's — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.rufinos.com.br/",
      "alt": "Foto de Rufino's (site oficial)"
    }
  ],
  "hol|Casa Bela (Restaurante e Café/Bistrô)": [
    {
      "kind": "foto",
      "url": "https://casabelarestaurante.com.br/wp-content/uploads/2025/02/BRU_9396-scaled-4-2048x1362.jpg",
      "credito": "Casa Bela (Restaurante e Café/Bistrô) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.casabelarestaurante.com.br/",
      "alt": "BRU  scaled 4 2048x1362 — Casa Bela (Restaurante e Café/Bistrô)"
    },
    {
      "kind": "foto",
      "url": "https://casabelarestaurante.com.br/wp-content/uploads/2025/02/BRU_9396-scaled-4.jpg",
      "credito": "Casa Bela (Restaurante e Café/Bistrô) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.casabelarestaurante.com.br/",
      "alt": "BRU  scaled 4 — Casa Bela (Restaurante e Café/Bistrô)"
    },
    {
      "kind": "foto",
      "url": "https://casabelarestaurante.com.br/wp-content/uploads/2025/02/BRU_9003-scaled.jpg",
      "credito": "Casa Bela (Restaurante e Café/Bistrô) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.casabelarestaurante.com.br/",
      "alt": "BRU  scaled — Casa Bela (Restaurante e Café/Bistrô)"
    },
    {
      "kind": "foto",
      "url": "https://casabelarestaurante.com.br/wp-content/uploads/2025/02/BRU_8936-1024x681-1.jpg",
      "credito": "Casa Bela (Restaurante e Café/Bistrô) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.casabelarestaurante.com.br/",
      "alt": "BRU  1024x681 1 — Casa Bela (Restaurante e Café/Bistrô)"
    },
    {
      "kind": "foto",
      "url": "https://casabelarestaurante.com.br/wp-content/uploads/2025/02/BRU_9339-scaled-2.jpg",
      "credito": "Casa Bela (Restaurante e Café/Bistrô) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.casabelarestaurante.com.br/",
      "alt": "BRU  scaled 2 — Casa Bela (Restaurante e Café/Bistrô)"
    }
  ],
  "hol|Confeitaria Martin Holandesa": [
    {
      "kind": "foto",
      "url": "https://www.martinholandesa.com.br/images/booking.png",
      "credito": "Confeitaria Martin Holandesa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.martinholandesa.com.br/",
      "alt": "Foto de Confeitaria Martin Holandesa (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://www.martinholandesa.com.br/content/foto1.png",
      "credito": "Confeitaria Martin Holandesa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.martinholandesa.com.br/",
      "alt": "Foto de Confeitaria Martin Holandesa (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://www.martinholandesa.com.br/content/foto2.png",
      "credito": "Confeitaria Martin Holandesa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.martinholandesa.com.br/",
      "alt": "Foto de Confeitaria Martin Holandesa (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://www.martinholandesa.com.br/content/foto3.jpeg",
      "credito": "Confeitaria Martin Holandesa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.martinholandesa.com.br/",
      "alt": "Foto de Confeitaria Martin Holandesa (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://www.martinholandesa.com.br/content/foto4.jpeg",
      "credito": "Confeitaria Martin Holandesa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.martinholandesa.com.br/",
      "alt": "Foto de Confeitaria Martin Holandesa (site oficial)"
    }
  ],
  "ilh|Espaço Tangará": [
    {
      "kind": "foto",
      "url": "https://www.tangarailhabela.com.br/public/wallpaper.webp?v=1.4",
      "credito": "Espaço Tangará — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.tangarailhabela.com.br/",
      "alt": "Wallpaper — Espaço Tangará"
    },
    {
      "kind": "foto",
      "url": "https://www.tangarailhabela.com.br/public/webp/espaco-01.webp?v=1.4",
      "credito": "Espaço Tangará — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.tangarailhabela.com.br/",
      "alt": "Foto de Espaço Tangará (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://www.tangarailhabela.com.br/public/webp/espaco-02.webp?v=1.4",
      "credito": "Espaço Tangará — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.tangarailhabela.com.br/",
      "alt": "Foto de Espaço Tangará (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://www.tangarailhabela.com.br/public/webp/espaco-03.webp?v=1.4",
      "credito": "Espaço Tangará — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.tangarailhabela.com.br/",
      "alt": "Foto de Espaço Tangará (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://www.tangarailhabela.com.br/public/webp/espaco-04.webp?v=1.4",
      "credito": "Espaço Tangará — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.tangarailhabela.com.br/",
      "alt": "Foto de Espaço Tangará (site oficial)"
    }
  ],
  "ilh|Papagaio Bar": [
    {
      "kind": "foto",
      "url": "https://papagaioilhabela.com.br/paisagem2.JPG",
      "credito": "Papagaio Bar — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://papagaioilhabela.com.br/",
      "alt": "Paisagem2 — Papagaio Bar"
    },
    {
      "kind": "foto",
      "url": "https://papagaioilhabela.com.br/prato1.jpg",
      "credito": "Papagaio Bar — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://papagaioilhabela.com.br/",
      "alt": "Foto de Papagaio Bar (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://papagaioilhabela.com.br/prato2.jpg",
      "credito": "Papagaio Bar — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://papagaioilhabela.com.br/",
      "alt": "Foto de Papagaio Bar (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://papagaioilhabela.com.br/prato3.jpg",
      "credito": "Papagaio Bar — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://papagaioilhabela.com.br/",
      "alt": "Foto de Papagaio Bar (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://papagaioilhabela.com.br/prato4.jpg",
      "credito": "Papagaio Bar — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://papagaioilhabela.com.br/",
      "alt": "Foto de Papagaio Bar (site oficial)"
    }
  ],
  "lin|Família Olivotto (Sítio São João)": [
    {
      "kind": "foto",
      "url": "https://www.restauranteolivotto.com.br/material/og.jpg",
      "credito": "Família Olivotto (Sítio São João) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://restauranteolivotto.com.br/",
      "alt": "Foto de Família Olivotto (Sítio São João) (site oficial)"
    }
  ],
  "lin|Restaurante Shangri-Lá (Pousada Shangri-La)": [
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/aa385e7f/dms3rep/multi/opt/fundo+default-1920w.jpg",
      "credito": "Restaurante Shangri-Lá (Pousada Shangri-La) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://shangrila.com.br/restaurante/",
      "alt": "Fundo+default 1920w — Restaurante Shangri-Lá (Pousada Shangri-La)"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/aa385e7f/dms3rep/multi/opt/1-c8e4acbc-1920w.webp",
      "credito": "Restaurante Shangri-Lá (Pousada Shangri-La) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://shangrila.com.br/restaurante/",
      "alt": "1 c8e4acbc 1920w — Restaurante Shangri-Lá (Pousada Shangri-La)"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/aa385e7f/dms3rep/multi/opt/2-ca677f48-1920w.webp",
      "credito": "Restaurante Shangri-Lá (Pousada Shangri-La) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://shangrila.com.br/restaurante/",
      "alt": "Foto de Restaurante Shangri-Lá (Pousada Shangri-La) (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/aa385e7f/dms3rep/multi/opt/3-6f80592e-1920w.webp",
      "credito": "Restaurante Shangri-Lá (Pousada Shangri-La) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://shangrila.com.br/restaurante/",
      "alt": "Foto de Restaurante Shangri-Lá (Pousada Shangri-La) (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/aa385e7f/dms3rep/multi/opt/1-e61a8543-1920w.webp",
      "credito": "Restaurante Shangri-Lá (Pousada Shangri-La) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://shangrila.com.br/restaurante/",
      "alt": "Foto de Restaurante Shangri-Lá (Pousada Shangri-La) (site oficial)"
    }
  ],
  "mve|Cantina Portale di Napoli — Casa do Polpettone": [
    {
      "kind": "foto",
      "url": "https://portaledinapoli.com.br/wp-content/uploads/destaque_cantina.jpg",
      "credito": "Cantina Portale di Napoli — Casa do Polpettone — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.portaledinapoli.com.br/",
      "alt": "Destaque cantina — Cantina Portale di Napoli — Casa do Polpettone"
    },
    {
      "kind": "foto",
      "url": "https://portaledinapoli.com.br/wp-content/uploads/Cantina-Portale-di-Napoli-monte-verde.jpg",
      "credito": "Cantina Portale di Napoli — Casa do Polpettone — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.portaledinapoli.com.br/",
      "alt": "Cantina Portale di Napoli monte verde — Cantina Portale di Napoli — Casa do Polpettone"
    },
    {
      "kind": "foto",
      "url": "https://portaledinapoli.com.br/wp-content/uploads/cantina-portale-di-napoli-culinaria-italiana-monte-verde-mg-1.jpg",
      "credito": "Cantina Portale di Napoli — Casa do Polpettone — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.portaledinapoli.com.br/",
      "alt": "Cantina portale di napoli culinaria italiana monte verde mg 1 — Cantina Portale di Napoli — Casa do Polpettone"
    },
    {
      "kind": "foto",
      "url": "https://portaledinapoli.com.br/wp-content/uploads/banner-trip-adviror.jpg",
      "credito": "Cantina Portale di Napoli — Casa do Polpettone — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.portaledinapoli.com.br/",
      "alt": "Banner trip adviror — Cantina Portale di Napoli — Casa do Polpettone"
    },
    {
      "kind": "foto",
      "url": "https://portaledinapoli.com.br/wp-content/uploads/1449334611.jpg",
      "credito": "Cantina Portale di Napoli — Casa do Polpettone — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.portaledinapoli.com.br/",
      "alt": "Foto de Cantina Portale di Napoli — Casa do Polpettone (site oficial)"
    }
  ],
  "mve|Mont Vert — A Casa do Fondue": [
    {
      "kind": "foto",
      "url": "https://casadofondue.com.br/wp-content/uploads/2026/05/capa_destacada.webp",
      "credito": "Mont Vert — A Casa do Fondue — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.casadofondue.com.br/",
      "alt": "Capa destacada — Mont Vert — A Casa do Fondue"
    },
    {
      "kind": "foto",
      "url": "https://casadofondue.com.br/wp-content/uploads/2026/05/sem-titulo-71-1.webp",
      "credito": "Mont Vert — A Casa do Fondue — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.casadofondue.com.br/",
      "alt": "Sem titulo  1 — Mont Vert — A Casa do Fondue"
    },
    {
      "kind": "foto",
      "url": "https://casadofondue.com.br/wp-content/uploads/2026/05/sem-titulo-112-1.webp",
      "credito": "Mont Vert — A Casa do Fondue — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.casadofondue.com.br/",
      "alt": "Sem titulo  1 — Mont Vert — A Casa do Fondue"
    },
    {
      "kind": "foto",
      "url": "https://casadofondue.com.br/wp-content/uploads/2026/05/sem-titulo-123-1.webp",
      "credito": "Mont Vert — A Casa do Fondue — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.casadofondue.com.br/",
      "alt": "Sem titulo  1 — Mont Vert — A Casa do Fondue"
    },
    {
      "kind": "foto",
      "url": "https://casadofondue.com.br/wp-content/uploads/2026/05/sem-titulo-45-1.webp",
      "credito": "Mont Vert — A Casa do Fondue — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.casadofondue.com.br/",
      "alt": "Sem titulo  1 — Mont Vert — A Casa do Fondue"
    }
  ],
  "mve|Paulo das Trutas (Trutário)": [
    {
      "kind": "foto",
      "url": "https://www.paulodastrutas.com.br/img/brand-casinoroyale.png?v=cb0792b8",
      "credito": "Paulo das Trutas (Trutário) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.paulodastrutas.com.br/",
      "alt": "Brand casinoroyale — Paulo das Trutas (Trutário)"
    },
    {
      "kind": "foto",
      "url": "https://www.paulodastrutas.com.br/img/brand-goldbetpro.png?v=073b4753",
      "credito": "Paulo das Trutas (Trutário) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.paulodastrutas.com.br/",
      "alt": "Brand goldbetpro — Paulo das Trutas (Trutário)"
    },
    {
      "kind": "foto",
      "url": "https://www.paulodastrutas.com.br/img/brand-luxurybet.png?v=332cb21d",
      "credito": "Paulo das Trutas (Trutário) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.paulodastrutas.com.br/",
      "alt": "Brand luxurybet — Paulo das Trutas (Trutário)"
    },
    {
      "kind": "foto",
      "url": "https://www.paulodastrutas.com.br/img/brand-cryptoking.png?v=7db421ba",
      "credito": "Paulo das Trutas (Trutário) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.paulodastrutas.com.br/",
      "alt": "Brand cryptoking — Paulo das Trutas (Trutário)"
    },
    {
      "kind": "foto",
      "url": "https://www.paulodastrutas.com.br/img/author.webp?v=0181c0d8",
      "credito": "Paulo das Trutas (Trutário) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.paulodastrutas.com.br/",
      "alt": "Foto de Paulo das Trutas (Trutário) (site oficial)"
    }
  ],
  "mve|Villa Amarela (Boteco Villa Amarela)": [
    {
      "kind": "foto",
      "url": "https://gigbrasil.com.br/og.png",
      "credito": "Villa Amarela (Boteco Villa Amarela) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://villaamarela.com.br/",
      "alt": "Foto de Villa Amarela (Boteco Villa Amarela) (site oficial)"
    }
  ],
  "olp|Dat Badan Restaurante": [
    {
      "kind": "foto",
      "url": "https://www.restaurantedatbadan.com.br/img/localizacao.jpg",
      "credito": "Dat Badan Restaurante — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.restaurantedatbadan.com.br/",
      "alt": "Localizacao — Dat Badan Restaurante"
    },
    {
      "kind": "foto",
      "url": "https://www.restaurantedatbadan.com.br/img/estrutura.jpg",
      "credito": "Dat Badan Restaurante — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.restaurantedatbadan.com.br/",
      "alt": "Estrutura — Dat Badan Restaurante"
    },
    {
      "kind": "foto",
      "url": "https://www.restaurantedatbadan.com.br/img/cardapio.jpg",
      "credito": "Dat Badan Restaurante — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.restaurantedatbadan.com.br/",
      "alt": "Cardapio — Dat Badan Restaurante"
    }
  ],
  "olp|Mix Picanha Olímpia": [
    {
      "kind": "foto",
      "url": "https://cdn.landingpage.app.br/lp.mixpicanhaolimpia.com.br/1770673855/imagens/desktop/443578-580413da79a668afb632e54c2e550b58.png",
      "credito": "Mix Picanha Olímpia — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://lp.mixpicanhaolimpia.com.br/",
      "alt": "580413da79a668afb632e54c2e550b58 — Mix Picanha Olímpia"
    }
  ],
  "olp|Tropicália Restaurante e Pizzaria": [
    {
      "kind": "foto",
      "url": "https://tropicaliaolimpia.com.br/terraemar/img/slide6.jpg",
      "credito": "Tropicália Restaurante e Pizzaria — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.tropicaliaolimpia.com.br/",
      "alt": "Foto de Tropicália Restaurante e Pizzaria (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://www.tropicaliaolimpia.com.br/img/capapizza.jpg",
      "credito": "Tropicália Restaurante e Pizzaria — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.tropicaliaolimpia.com.br/",
      "alt": "Capapizza — Tropicália Restaurante e Pizzaria"
    },
    {
      "kind": "foto",
      "url": "https://www.tropicaliaolimpia.com.br/terraemar/fotos/20230802112335.jpg",
      "credito": "Tropicália Restaurante e Pizzaria — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.tropicaliaolimpia.com.br/",
      "alt": "Foto de Tropicália Restaurante e Pizzaria (site oficial)"
    }
  ],
  "pgr|Arducci Gelatos e Açaí (Praia Grande)": [
    {
      "kind": "foto",
      "url": "https://arducci.com.br/assets/images/galeria/petit-gateau-galeria.webp",
      "credito": "Arducci Gelatos — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://arducci.com.br/",
      "alt": "Petit gateau galeria — Arducci Gelatos"
    },
    {
      "kind": "foto",
      "url": "https://arducci.com.br/assets/images/rotagastronomica/arducci_rota_1.webp",
      "credito": "Arducci Gelatos — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://arducci.com.br/",
      "alt": "Arducci rota 1 — Arducci Gelatos"
    },
    {
      "kind": "foto",
      "url": "https://arducci.com.br/assets/images/rotagastronomica/arducci_rota_2.webp",
      "credito": "Arducci Gelatos — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://arducci.com.br/",
      "alt": "Arducci rota 2 — Arducci Gelatos"
    },
    {
      "kind": "foto",
      "url": "https://arducci.com.br/assets/images/rotagastronomica/arducci_rota.webp",
      "credito": "Arducci Gelatos — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://arducci.com.br/",
      "alt": "Arducci rota — Arducci Gelatos"
    },
    {
      "kind": "foto",
      "url": "https://arducci.com.br/assets/images/rotagastronomica/roca_acai.webp",
      "credito": "Arducci Gelatos — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://arducci.com.br/",
      "alt": "Roca acai — Arducci Gelatos"
    }
  ],
  "rib|Choperia Pinguim — Centro (a original, desde 1936)": [
    {
      "kind": "foto",
      "url": "https://pinguimochopp.com.br/wp-content/uploads/2020/11/IMG_4212_file-a-fazendeiro.jpg",
      "credito": "Choperia Pinguim — Centro (a original, desde 1936) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.pinguimochopp.com.br/",
      "alt": "IMG  file a fazendeiro — Choperia Pinguim — Centro (a original, desde 1936)"
    },
    {
      "kind": "foto",
      "url": "https://pinguimochopp.com.br/wp-content/uploads/2020/11/IMG_4212_file-a-fazendeiro-1024x683.jpg",
      "credito": "Choperia Pinguim — Centro (a original, desde 1936) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.pinguimochopp.com.br/",
      "alt": "IMG  file a fazendeiro 1024x683 — Choperia Pinguim — Centro (a original, desde 1936)"
    },
    {
      "kind": "foto",
      "url": "https://pinguimochopp.com.br/wp-content/uploads/2020/11/PINGUIM-CENTRO-fotos-FERNANDO-BATTISTETTI-13-1.jpg",
      "credito": "Choperia Pinguim — Centro (a original, desde 1936) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.pinguimochopp.com.br/",
      "alt": "PINGUIM CENTRO fotos FERNANDO BATTISTETTI  1 — Choperia Pinguim — Centro (a original, desde 1936)"
    },
    {
      "kind": "foto",
      "url": "https://pinguimochopp.com.br/wp-content/uploads/2020/11/PINGUIM-CENTRO-fotos-FERNANDO-BATTISTETTI-13-1-1024x698.jpg",
      "credito": "Choperia Pinguim — Centro (a original, desde 1936) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.pinguimochopp.com.br/",
      "alt": "PINGUIM CENTRO fotos FERNANDO BATTISTETTI  1 1024x698 — Choperia Pinguim — Centro (a original, desde 1936)"
    }
  ],
  "rib|Mirai": [
    {
      "kind": "foto",
      "url": "https://www.mirairestaurante.com.br/assets/img/img-banner@2x.jpg",
      "credito": "Mirai Restaurante Japonês — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.mirairestaurante.com.br/",
      "alt": "Img banner@2x — Mirai Restaurante Japonês"
    },
    {
      "kind": "foto",
      "url": "https://www.mirairestaurante.com.br/assets/img/img-banner.jpg",
      "credito": "Mirai Restaurante Japonês — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.mirairestaurante.com.br/",
      "alt": "Img banner — Mirai Restaurante Japonês"
    },
    {
      "kind": "foto",
      "url": "https://www.mirairestaurante.com.br/assets/img/img-mirai@2x.jpg",
      "credito": "Mirai Restaurante Japonês — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.mirairestaurante.com.br/",
      "alt": "Img mirai@2x — Mirai Restaurante Japonês"
    },
    {
      "kind": "foto",
      "url": "https://www.mirairestaurante.com.br/assets/img/img-mirai.jpg",
      "credito": "Mirai Restaurante Japonês — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.mirairestaurante.com.br/",
      "alt": "Img mirai — Mirai Restaurante Japonês"
    },
    {
      "kind": "foto",
      "url": "https://www.mirairestaurante.com.br/assets/img/img-cardapio@2x.jpg",
      "credito": "Mirai Restaurante Japonês — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.mirairestaurante.com.br/",
      "alt": "Img cardapio@2x — Mirai Restaurante Japonês"
    }
  ],
  "rib|Pinguim — RibeirãoShopping": [
    {
      "kind": "foto",
      "url": "https://pinguimochopp.com.br/wp-content/gallery/ribeiraoshopping/IMG_9647.JPG",
      "credito": "Pinguim — RibeirãoShopping — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pinguimochopp.com.br/pinguim-ribeirao-shopping/",
      "alt": "Foto de Pinguim — RibeirãoShopping (site oficial)"
    }
  ],
  "san|Bar Heinz": [
    {
      "kind": "foto",
      "url": "https://barechopperiaheinz.com.br/images/2.jpg",
      "credito": "Bar Heinz — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://barechopperiaheinz.com.br/",
      "alt": "Foto de Bar Heinz (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://barechopperiaheinz.com.br/images/gfoto-4.jpg",
      "credito": "Bar Heinz — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://barechopperiaheinz.com.br/",
      "alt": "Foto de Bar Heinz (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://barechopperiaheinz.com.br/images/caranguejo-1.png",
      "credito": "Bar Heinz — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://barechopperiaheinz.com.br/",
      "alt": "Caranguejo 1 — Bar Heinz"
    },
    {
      "kind": "foto",
      "url": "https://barechopperiaheinz.com.br/images/caranguejo-2.png",
      "credito": "Bar Heinz — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://barechopperiaheinz.com.br/",
      "alt": "Caranguejo 2 — Bar Heinz"
    },
    {
      "kind": "foto",
      "url": "https://barechopperiaheinz.com.br/images/cardapio.jpg",
      "credito": "Bar Heinz — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://barechopperiaheinz.com.br/",
      "alt": "Cardapio — Bar Heinz"
    }
  ],
  "sao|A Casa do Porco Bar": [
    {
      "kind": "foto",
      "url": "https://acasadoporco.com.br/img/illustration_corner_top_left.png",
      "credito": "A Casa do Porco Bar — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://acasadoporco.com.br/",
      "alt": "Illustration corner top left — A Casa do Porco Bar"
    },
    {
      "kind": "foto",
      "url": "https://acasadoporco.com.br/img/illustration_corner_top_left_mobile.png",
      "credito": "A Casa do Porco Bar — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://acasadoporco.com.br/",
      "alt": "Illustration corner top left mobile — A Casa do Porco Bar"
    },
    {
      "kind": "foto",
      "url": "https://acasadoporco.com.br/img/illustration_corner_top_right.png",
      "credito": "A Casa do Porco Bar — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://acasadoporco.com.br/",
      "alt": "Illustration corner top right — A Casa do Porco Bar"
    },
    {
      "kind": "foto",
      "url": "https://acasadoporco.com.br/img/illustration_corner_top_right_mobile.png",
      "credito": "A Casa do Porco Bar — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://acasadoporco.com.br/",
      "alt": "Illustration corner top right mobile — A Casa do Porco Bar"
    },
    {
      "kind": "foto",
      "url": "https://acasadoporco.com.br/img/illustration_corner_bottom_left.png",
      "credito": "A Casa do Porco Bar — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://acasadoporco.com.br/",
      "alt": "Illustration corner bottom left — A Casa do Porco Bar"
    }
  ],
  "sao|Bar da Dona Onça": [
    {
      "kind": "foto",
      "url": "https://bardadonaonca.com.br/wordpress/wp-content/uploads/2018/11/bar-dona-onca-300x200.jpg",
      "credito": "Bar da Dona Onça — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://bardadonaonca.com.br/",
      "alt": "Bar dona onca 300x200 — Bar da Dona Onça"
    },
    {
      "kind": "foto",
      "url": "https://bardadonaonca.com.br/wordpress/wp-content/uploads/2018/11/bar-dona-onca.jpg",
      "credito": "Bar da Dona Onça — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://bardadonaonca.com.br/",
      "alt": "Bar dona onca — Bar da Dona Onça"
    }
  ],
  "sao|D.O.M.": [
    {
      "kind": "foto",
      "url": "https://domrestaurante.com.br/wp-content/uploads/2026/11/Banner-home-dom-restaurante-alex-atala01-home003.png",
      "credito": "D.O.M. — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.domrestaurante.com.br/",
      "alt": "Banner home dom restaurante alex atala01 home003 — D.O.M."
    },
    {
      "kind": "foto",
      "url": "https://domrestaurante.com.br/wp-content/uploads/2026/11/brejo-dom-set2026-restaurante-alex-atalapng-768x670.webp",
      "credito": "D.O.M. — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.domrestaurante.com.br/",
      "alt": "Brejo dom set2026 restaurante alex atalapng 768x670 — D.O.M."
    },
    {
      "kind": "foto",
      "url": "https://domrestaurante.com.br/wp-content/uploads/2026/11/brejo-dom-set2026-restaurante-alex-atalapng.webp",
      "credito": "D.O.M. — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.domrestaurante.com.br/",
      "alt": "Brejo dom set2026 restaurante alex atalapng — D.O.M."
    },
    {
      "kind": "foto",
      "url": "https://domrestaurante.com.br/wp-content/uploads/2025/02/alex-atalla-dom-restaurante-e1739925279110-226x300.png",
      "credito": "D.O.M. — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.domrestaurante.com.br/",
      "alt": "Alex atalla dom restaurante e1739925279110 226x300 — D.O.M."
    },
    {
      "kind": "foto",
      "url": "https://domrestaurante.com.br/wp-content/uploads/2025/02/alex-atalla-dom-restaurante-e1739925279110.png",
      "credito": "D.O.M. — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.domrestaurante.com.br/",
      "alt": "Alex atalla dom restaurante e1739925279110 — D.O.M."
    }
  ],
  "sao|Famiglia Mancini": [
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/490ec2_0ee62979b3b04732a4a47a66af30f396~mv2.png/v1/fill/w_272,h_439,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/490ec2_0ee62979b3b04732a4a47a66af30f396~mv2.png",
      "credito": "Famiglia Mancini — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.famigliamancini.com.br/",
      "alt": "Foto de Famiglia Mancini (site oficial)"
    }
  ],
  "sao|Mercadão — Bar do Mané / Hocca Bar": [
    {
      "kind": "foto",
      "url": "https://hoccabrasil.com.br/wp-content/uploads/2025/08/chef-horacio-gabriel-238x300.webp",
      "credito": "Mercadão — Bar do Mané / Hocca Bar — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hoccabrasil.com.br/",
      "alt": "Chef horacio gabriel 238x300 — Mercadão — Bar do Mané / Hocca Bar"
    },
    {
      "kind": "foto",
      "url": "https://hoccabrasil.com.br/wp-content/uploads/2025/08/chef-horacio-gabriel.webp",
      "credito": "Mercadão — Bar do Mané / Hocca Bar — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hoccabrasil.com.br/",
      "alt": "Chef horacio gabriel — Mercadão — Bar do Mané / Hocca Bar"
    }
  ],
  "sao|Picchi": [
    {
      "kind": "foto",
      "url": "https://restaurantepicchi.com.br/wp/wp-content/uploads/2024/09/og.png",
      "credito": "Picchi — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.restaurantepicchi.com.br/",
      "alt": "Foto de Picchi (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://restaurantepicchi.com.br/wp/wp-content/uploads/2024/08/sobre-o-picchi-768x1151.jpg",
      "credito": "Picchi — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.restaurantepicchi.com.br/",
      "alt": "Sobre o picchi 768x1151 — Picchi"
    },
    {
      "kind": "foto",
      "url": "https://restaurantepicchi.com.br/wp/wp-content/uploads/2024/08/picchi-restaurante-ambiente-03-420x280.jpg",
      "credito": "Picchi — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.restaurantepicchi.com.br/",
      "alt": "Picchi restaurante ambiente  420x280 — Picchi"
    },
    {
      "kind": "foto",
      "url": "https://restaurantepicchi.com.br/wp/wp-content/uploads/2024/08/picchi-restaurante-ambiente-01-420x280.jpg",
      "credito": "Picchi — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.restaurantepicchi.com.br/",
      "alt": "Picchi restaurante ambiente  420x280 — Picchi"
    },
    {
      "kind": "foto",
      "url": "https://restaurantepicchi.com.br/wp/wp-content/uploads/2024/08/picchi-restaurante-ambiente-04-420x280.jpg",
      "credito": "Picchi — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.restaurantepicchi.com.br/",
      "alt": "Picchi restaurante ambiente  420x280 — Picchi"
    }
  ],
  "sao|Ryo Gastronomia": [
    {
      "kind": "foto",
      "url": "https://static1.squarespace.com/static/5f062ece50c32336acbd23f8/t/5f22e76c73c1573a7362aeed/1596122992394/ryo.png?format=1500w",
      "credito": "Ryo Gastronomia — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.ryogastronomia.com.br/",
      "alt": "Foto de Ryo Gastronomia (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://images.squarespace-cdn.com/content/v1/5f062ece50c32336acbd23f8/1596122989684-PBUNSURWCR2LY0T78UOY/ryo.png?format=1500w",
      "credito": "Ryo Gastronomia — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.ryogastronomia.com.br/",
      "alt": "Foto de Ryo Gastronomia (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://images.squarespace-cdn.com/content/v1/5f062ece50c32336acbd23f8/1596663463859-7RJE35GHHPUV17RFLSXZ/20170407-IMG_2475-ilanalichtenstein_ryo.jpg",
      "credito": "Ryo Gastronomia — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.ryogastronomia.com.br/",
      "alt": "IMG  ilanalichtenstein ryo — Ryo Gastronomia"
    },
    {
      "kind": "foto",
      "url": "https://images.squarespace-cdn.com/content/v1/5f062ece50c32336acbd23f8/1595607102572-S0M5FN8AIBKCKZ18G7EU/RYO_19-MAIO_13322.jpg?format=2500w",
      "credito": "Ryo Gastronomia — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.ryogastronomia.com.br/",
      "alt": "RYO  MAIO — Ryo Gastronomia"
    },
    {
      "kind": "foto",
      "url": "https://images.squarespace-cdn.com/content/v1/5f062ece50c32336acbd23f8/1597445050394-DSMOAY8JYFJ3ADM3ECQX/20170407-IMG_2433-ilanalichtenstein_ryo.jpg?format=2500w",
      "credito": "Ryo Gastronomia — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.ryogastronomia.com.br/",
      "alt": "IMG  ilanalichtenstein ryo — Ryo Gastronomia"
    }
  ],
  "sao|Terraço Itália": [
    {
      "kind": "foto",
      "url": "https://terracoitalia.com.br/wp-content/uploads/2026/10/terraco-italia-og.png",
      "credito": "Terraço Itália — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://terracoitalia.com.br/",
      "alt": "Terraco italia og — Terraço Itália"
    },
    {
      "kind": "foto",
      "url": "https://terracoitalia.com.br/wp-content/uploads/2026/10/home-banner-1-1-600x400.jpg",
      "credito": "Terraço Itália — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://terracoitalia.com.br/",
      "alt": "Home banner 1 1 600x400 — Terraço Itália"
    },
    {
      "kind": "foto",
      "url": "https://terracoitalia.com.br/wp-content/uploads/2026/10/home-banner-02-600x400.jpg",
      "credito": "Terraço Itália — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://terracoitalia.com.br/",
      "alt": "Home banner  600x400 — Terraço Itália"
    },
    {
      "kind": "foto",
      "url": "https://terracoitalia.com.br/wp-content/uploads/2026/10/home-banner-3-1-1-600x400.jpg",
      "credito": "Terraço Itália — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://terracoitalia.com.br/",
      "alt": "Home banner 3 1 1 600x400 — Terraço Itália"
    },
    {
      "kind": "foto",
      "url": "https://terracoitalia.com.br/wp-content/uploads/2026/10/home-video-cover-360x640.jpg",
      "credito": "Terraço Itália — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://terracoitalia.com.br/",
      "alt": "Home video cover 360x640 — Terraço Itália"
    }
  ],
  "sao|Tuju": [
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/2f08f6_f398ff695d094575a58c7079ab787eb5~mv2.png/v1/fill/w_120,h_80,al_c,q_85,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/2f08f6_f398ff695d094575a58c7079ab787eb5~mv2.png",
      "credito": "Tuju — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.tuju.com.br/",
      "alt": "Foto de Tuju (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/2f08f6_e61830fb51ab4026b2a2f97e32afbdc3~mv2.png/v1/fill/w_120,h_79,al_c,q_85,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/2f08f6_e61830fb51ab4026b2a2f97e32afbdc3~mv2.png",
      "credito": "Tuju — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.tuju.com.br/",
      "alt": "2f08f6 e61830fb51ab4026b2a2f97e32afbdc3~mv2 — Tuju"
    }
  ],
  "sap|Restaurante Donna Pinha": [
    {
      "kind": "foto",
      "url": "https://donnapinha.com.br/dados/slider/1.jpg",
      "credito": "Restaurante Donna Pinha — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://donnapinha.com.br/",
      "alt": "Foto de Restaurante Donna Pinha (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://donnapinha.com.br/dados/slider/2.jpg",
      "credito": "Restaurante Donna Pinha — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://donnapinha.com.br/",
      "alt": "Foto de Restaurante Donna Pinha (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://donnapinha.com.br/dados/slider/3.jpg",
      "credito": "Restaurante Donna Pinha — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://donnapinha.com.br/",
      "alt": "Foto de Restaurante Donna Pinha (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://donnapinha.com.br/dados/slider/5.jpg",
      "credito": "Restaurante Donna Pinha — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://donnapinha.com.br/",
      "alt": "Foto de Restaurante Donna Pinha (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://donnapinha.com.br/dados/layout/ramo.png",
      "credito": "Restaurante Donna Pinha — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://donnapinha.com.br/",
      "alt": "Foto de Restaurante Donna Pinha (site oficial)"
    }
  ],
  "sap|Restaurante Sabor com Arte": [
    {
      "kind": "foto",
      "url": "https://www.restaurantesaborcomarte.com.br/_astro/17.CcHoo1g5_1UyYz9.webp",
      "credito": "Restaurante Sabor com Arte — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.restaurantesaborcomarte.com.br/",
      "alt": ".CcHoo1g5 1UyYz9 — Restaurante Sabor com Arte"
    },
    {
      "kind": "foto",
      "url": "https://www.restaurantesaborcomarte.com.br/_astro/7.D5XRzd6P_ZQ5sGp.webp",
      "credito": "Restaurante Sabor com Arte — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.restaurantesaborcomarte.com.br/",
      "alt": "7.D5XRzd6P ZQ5sGp — Restaurante Sabor com Arte"
    },
    {
      "kind": "foto",
      "url": "https://www.restaurantesaborcomarte.com.br/_astro/382.BKEThkOq_Y5eNQ.webp",
      "credito": "Restaurante Sabor com Arte — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.restaurantesaborcomarte.com.br/",
      "alt": ".BKEThkOq Y5eNQ — Restaurante Sabor com Arte"
    },
    {
      "kind": "foto",
      "url": "https://www.restaurantesaborcomarte.com.br/_astro/57.C3mZLOJu_1WkumI.webp",
      "credito": "Restaurante Sabor com Arte — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.restaurantesaborcomarte.com.br/",
      "alt": ".C3mZLOJu 1WkumI — Restaurante Sabor com Arte"
    },
    {
      "kind": "foto",
      "url": "https://www.restaurantesaborcomarte.com.br/_astro/236.Bg2geXSO_1toVwL.webp",
      "credito": "Restaurante Sabor com Arte — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.restaurantesaborcomarte.com.br/",
      "alt": ".Bg2geXSO 1toVwL — Restaurante Sabor com Arte"
    }
  ],
  "seb|Badauê (Maresias)": [
    {
      "kind": "foto",
      "url": "https://restaurantebadaue.com.br/maresias/og.jpg",
      "credito": "Badauê (Maresias) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://restaurantebadaue.com.br/maresias/",
      "alt": "Foto de Badauê (Maresias) (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://restaurantebadaue.com.br/maresias/img/hero-vista.webp",
      "credito": "Badauê (Maresias) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://restaurantebadaue.com.br/maresias/",
      "alt": "Hero vista — Badauê (Maresias)"
    },
    {
      "kind": "foto",
      "url": "https://restaurantebadaue.com.br/maresias/img/hero-praia-cores.webp",
      "credito": "Badauê (Maresias) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://restaurantebadaue.com.br/maresias/",
      "alt": "Hero praia cores — Badauê (Maresias)"
    },
    {
      "kind": "foto",
      "url": "https://restaurantebadaue.com.br/maresias/img/hero-clientes.webp",
      "credito": "Badauê (Maresias) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://restaurantebadaue.com.br/maresias/",
      "alt": "Hero clientes — Badauê (Maresias)"
    },
    {
      "kind": "foto",
      "url": "https://restaurantebadaue.com.br/maresias/img/hero-deck.webp",
      "credito": "Badauê (Maresias) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://restaurantebadaue.com.br/maresias/",
      "alt": "Hero deck — Badauê (Maresias)"
    }
  ],
  "seb|Barracuda Beach Bar (Toque-Toque Pequeno)": [
    {
      "kind": "foto",
      "url": "https://www.barracudabeachbar.com.br/images/praia/barracuda_beach_bar_restaurante_toqutoque.jpg",
      "credito": "Barracuda Beach Bar (Toque-Toque Pequeno) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.barracudabeachbar.com.br/",
      "alt": "Barracuda beach bar restaurante toqutoque — Barracuda Beach Bar (Toque-Toque Pequeno)"
    }
  ],
  "seb|Restaurante da Pousada Porto Mare": [
    {
      "kind": "foto",
      "url": "https://pousadaportomare.com.br/wp-content/uploads/2026/05/cropped-ORIGINAL-1-1.png",
      "credito": "Restaurante da Pousada Porto Mare — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadaportomare.com.br/",
      "alt": "Cropped ORIGINAL 1 1 — Restaurante da Pousada Porto Mare"
    },
    {
      "kind": "foto",
      "url": "https://pousadaportomare.com.br/wp-content/uploads/2023/07/xL0AVdrq.png",
      "credito": "Restaurante da Pousada Porto Mare — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadaportomare.com.br/",
      "alt": "XL0AVdrq — Restaurante da Pousada Porto Mare"
    },
    {
      "kind": "foto",
      "url": "https://pousadaportomare.com.br/wp-content/uploads/2026/12/pousada-sustentavel-maresias-piscina-porto-mare.jpg",
      "credito": "Restaurante da Pousada Porto Mare — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadaportomare.com.br/",
      "alt": "Pousada sustentavel maresias piscina porto mare — Restaurante da Pousada Porto Mare"
    },
    {
      "kind": "foto",
      "url": "https://pousadaportomare.com.br/wp-content/uploads/2026/12/pousada-sustentavel-maresias-piscina-porto-mare-225x300.jpg",
      "credito": "Restaurante da Pousada Porto Mare — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadaportomare.com.br/",
      "alt": "Pousada sustentavel maresias piscina porto mare 225x300 — Restaurante da Pousada Porto Mare"
    },
    {
      "kind": "foto",
      "url": "https://pousadaportomare.com.br/wp-content/uploads/2026/12/playground-jardim-pousada-porto-mare-maresias.jpg",
      "credito": "Restaurante da Pousada Porto Mare — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadaportomare.com.br/",
      "alt": "Playground jardim pousada porto mare maresias — Restaurante da Pousada Porto Mare"
    }
  ],
  "srq|Don Patto Village / Vila Don Patto (complexo)": [
    {
      "kind": "foto",
      "url": "https://infinitta.link/uploads/avatars/54a45378013b705ca1d18b39e494809a.jpg",
      "credito": "Don Patto Village / Vila Don Patto (complexo) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://infinitta.link/viladonpatto",
      "alt": "Foto de Don Patto Village / Vila Don Patto (complexo) (site oficial)"
    }
  ],
  "srq|Quinta do Olivardo (restaurante português da vinícola)": [
    {
      "kind": "foto",
      "url": "https://quintadoolivardo.com.br/wp-content/uploads/2023/01/avatar-sar-foto.jpg",
      "credito": "Quinta do Olivardo (restaurante português da vinícola) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.quintadoolivardo.com.br/",
      "alt": "Avatar sar foto — Quinta do Olivardo (restaurante português da vinícola)"
    },
    {
      "kind": "foto",
      "url": "https://quintadoolivardo.com.br/wp-content/uploads/2026/04/quinta-olivardo-pinheiros.jpg",
      "credito": "Quinta do Olivardo (restaurante português da vinícola) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.quintadoolivardo.com.br/",
      "alt": "Quinta olivardo pinheiros — Quinta do Olivardo (restaurante português da vinícola)"
    }
  ],
  "uba|Restaurante Raízes (Itaguá)": [
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/1a4d9d_1065171e67ed48e5bb75dd91a1af3a24%7Emv2.jpg/v1/fit/w_2500,h_1330,al_c/1a4d9d_1065171e67ed48e5bb75dd91a1af3a24%7Emv2.jpg",
      "credito": "Restaurante Raízes (Itaguá) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.raizesubatuba.com/",
      "alt": "Foto de Restaurante Raízes (Itaguá) (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/3437d1_64d7745a36dd4cb0a446713c4f3bcf4c~mv2.png",
      "credito": "Restaurante Raízes (Itaguá) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.raizesubatuba.com/",
      "alt": "3437d1 64d7745a36dd4cb0a446713c4f3bcf4c~mv2 — Restaurante Raízes (Itaguá)"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/3437d1_9e772d8c56d548b1be9d1cd20cd9d35c~mv2.jpg/v1/crop/x_0,y_90,w_1080,h_1018/fill/w_451,h_425,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/_DSC0287.jpg",
      "credito": "Restaurante Raízes (Itaguá) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.raizesubatuba.com/",
      "alt": "Foto de Restaurante Raízes (Itaguá) (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/3437d1_99e9df5601fa4727a2895919500b3450~mv2.jpg/v1/crop/x_0,y_345,w_4448,h_2629/fill/w_445,h_263,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/DSC08608.jpg",
      "credito": "Restaurante Raízes (Itaguá) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.raizesubatuba.com/",
      "alt": "DSC08608 — Restaurante Raízes (Itaguá)"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/3437d1_02e61a06286342e7916e45cda1548586~mv2.jpg/v1/crop/x_0,y_701,w_4613,h_2721/fill/w_448,h_264,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/DSC00308.jpg",
      "credito": "Restaurante Raízes (Itaguá) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.raizesubatuba.com/",
      "alt": "DSC00308 — Restaurante Raízes (Itaguá)"
    }
  ]
};
