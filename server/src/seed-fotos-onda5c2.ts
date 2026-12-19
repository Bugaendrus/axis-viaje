// ── FOTOS — RODADA COMPLEMENTAR DA ONDA 5C (18/12/2026) ───────────────
// Minas Gerais (15 destinos): rodada complementar das 195 fichas da onda
// 5C que ficaram SEM coleta de site oficial na primeira passagem (busca
// manual parcial). Resultado: 14 fichas com foto, 46 fotos — todas de
// site oficial, coletadas pela rota sem cartão (browser.open; a API do
// Wikimedia Commons não rendeu fotos específicas destes
// estabelecimentos pequenos). As demais 181 fichas foram verificadas uma
// a uma e ficaram sem foto: presença só em Instagram/Facebook/OTA (fora
// da rota), site oficial inexistente, fora do ar ou sem imagens
// aproveitáveis — motivos ficha a ficha na tabela de conferência.
// Fontes: site oficial do estabelecimento/operador. Google Places não é
// gravável; Instagram não entrou. Nenhuma URL http://.
// ⚠️ Carga SÓ DE MÍDIA: nenhuma ficha muda de nome, diária, nota ou
// qualquer outro campo. As 24 divergências registradas na tabela de
// conferência são decisão do proprietário e ficam FORA desta carga.
// Quem aplica no banco vivo é a passagem guardada applyFotosOnda5c2V1
// em actions.ts (marcador "fotos_onda5c2_v1"), fill-only. Este módulo
// também entra no merge do SEED (banco fresco).
// Conferência: tabela em ~/workspace/axis-travel/fotos-onda5comp-work/
// (tabela_conferencia_comp5c.md; consolidado em
// results/consolidado-comp-5c.json).

import type { SeedMedia } from "./seed";

export const FOTOS_ONDA5C2_HOTEL_MEDIA: Record<string, SeedMedia[]> = {
  "bhz|Royal Golden Hotel – Savassi": [
    {
      "kind": "foto",
      "url": "https://royalhoteis.com.br/wp-content/uploads/2026/10/fachadas-royal-golden-savassi-img-9542-hdr.jpg.webp",
      "credito": "Royal Golden Hotel – Savassi — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://royalhoteis.com.br/",
      "alt": "Fachada do hotel — Royal Golden Hotel – Savassi",
    },
    {
      "kind": "foto",
      "url": "https://royalhoteis.com.br/wp-content/uploads/2026/10/area-de-lazer-piscina-piscina-golden-1-1024x680.jpg.webp",
      "credito": "Royal Golden Hotel – Savassi — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://royalhoteis.com.br/",
      "alt": "Piscina e área de lazer — Royal Golden Hotel – Savassi",
    },
  ],
  "crc|Pousada Bicame de Pedra": [
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/0f2fc7_859688f29fab4714bdbe33ff50aba565~mv2.jpeg/v1/fill/w_980,h_626,al_c,q_85,usm_0.66_1.00_0.01,enc_auto/WhatsApp%20Image%202026-07-18%20at%2016_52_37.jpeg",
      "credito": "Pousada Bicame de Pedra — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.pousadabicamedepedra.com",
      "alt": "Vista da pousada aos pés da Serra do Caraça — Pousada Bicame de Pedra",
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/0f2fc7_dd422d72058e49b6b8447584897afd5a~mv2.jpeg/v1/fill/w_980,h_1225,al_c,q_85,usm_0.66_1.00_0.01,enc_auto/WhatsApp%20Image%202026-07-18%20at%2015_01_17%20(1).jpeg",
      "credito": "Pousada Bicame de Pedra — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.pousadabicamedepedra.com",
      "alt": "Acomodação da pousada — Pousada Bicame de Pedra",
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/0f2fc7_38e6fb60a9da46019c4ee3bc7e2a61fb~mv2.jpeg/v1/fill/w_980,h_1225,al_c,q_85,usm_0.66_1.00_0.01,enc_auto/WhatsApp%20Image%202026-07-18%20at%2015_26_16.jpeg",
      "credito": "Pousada Bicame de Pedra — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.pousadabicamedepedra.com",
      "alt": "Quarto da pousada — Pousada Bicame de Pedra",
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/0f2fc7_c5b9000ec13841ed814abeca8905ff84~mv2.jpeg/v1/fill/w_980,h_1225,al_c,q_85,usm_0.66_1.00_0.01,enc_auto/WhatsApp%20Image%202026-07-18%20at%2016_04_58.jpeg",
      "credito": "Pousada Bicame de Pedra — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.pousadabicamedepedra.com",
      "alt": "Acomodação com vista da serra — Pousada Bicame de Pedra",
    },
  ],
  "cxb|Hotel Caxambu": [
    {
      "kind": "foto",
      "url": "https://hotelcaxambu.com.br/wp-content/uploads/2023/08/Centro-de-Lazer-Pingo-Dagua4.png",
      "credito": "Hotel Caxambu — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hotelcaxambu.com.br/",
      "alt": "Centro de Lazer Pingo D'Água do hotel — Hotel Caxambu",
    },
    {
      "kind": "foto",
      "url": "https://hotelcaxambu.com.br/wp-content/uploads/2023/08/Centro-de-Lazer-Pingo-Dagua3.png",
      "credito": "Hotel Caxambu — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hotelcaxambu.com.br/",
      "alt": "Piscinas do Centro de Lazer Pingo D'Água — Hotel Caxambu",
    },
    {
      "kind": "foto",
      "url": "https://hotelcaxambu.com.br/wp-content/uploads/2023/08/Centro-de-Lazer-Pingo-Dagua2.png",
      "credito": "Hotel Caxambu — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hotelcaxambu.com.br/",
      "alt": "Área de lazer do hotel — Hotel Caxambu",
    },
    {
      "kind": "foto",
      "url": "https://hotelcaxambu.com.br/wp-content/uploads/2023/08/Centro-de-Lazer-Pingo-Dagua1.png",
      "credito": "Hotel Caxambu — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hotelcaxambu.com.br/",
      "alt": "Lago e natureza do Centro de Lazer Pingo D'Água — Hotel Caxambu",
    },
  ],
  "fur|Pousada Riviera Shangrylá": [
    {
      "kind": "foto",
      "url": "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1920,fit=crop/TnNTvLreEhm4Wu5k/whatsapp-image-2026-04-13-at-18.05.40-2BOF6PPPRWJfew3p.jpeg",
      "credito": "Pousada Riviera Shangrylá — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadarivierashangryla.com.br/",
      "alt": "Vista da pousada — Pousada Riviera Shangrylá",
    },
    {
      "kind": "foto",
      "url": "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1024,h=1365,fit=crop/TnNTvLreEhm4Wu5k/photo-2026-03-04-21-39-13-TLtBcAG8rengzSZu.jpg",
      "credito": "Pousada Riviera Shangrylá — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadarivierashangryla.com.br/",
      "alt": "Hospedagem da pousada — Pousada Riviera Shangrylá",
    },
    {
      "kind": "foto",
      "url": "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1440,h=1920,fit=crop/TnNTvLreEhm4Wu5k/whatsapp-image-2026-04-20-at-11.55.58-od64570psvuXwVHZ.jpeg",
      "credito": "Pousada Riviera Shangrylá — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadarivierashangryla.com.br/",
      "alt": "Café da manhã — Pousada Riviera Shangrylá",
    },
    {
      "kind": "foto",
      "url": "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=436,fit=crop/TnNTvLreEhm4Wu5k/photo-2026-03-04-21-43-20-zvUo63QhcsZaYgQz.jpg",
      "credito": "Pousada Riviera Shangrylá — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadarivierashangryla.com.br/",
      "alt": "Piscinas da pousada — Pousada Riviera Shangrylá",
    },
  ],
  "fur|Pousada Terramare": [
    {
      "kind": "foto",
      "url": "https://pousadaterramare.com.br/wp-content/uploads/elementor/thumbs/Copia-de-07-9-min-scaled-r24whgqkd2yy1x03fowkmr2qvssgctr62wwwsd9xv4.jpeg",
      "credito": "Pousada Terramare — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadaterramare.com.br/",
      "alt": "Vista da pousada às margens do Lago de Furnas — Pousada Terramare",
    },
    {
      "kind": "foto",
      "url": "https://pousadaterramare.com.br/wp-content/uploads/elementor/thumbs/Copia-de-03-3-min-scaled-r24wsicc08r1f7m0495o252iptbw43l5fa2ts4w61o.jpeg",
      "credito": "Pousada Terramare — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadaterramare.com.br/",
      "alt": "Área externa da pousada — Pousada Terramare",
    },
    {
      "kind": "foto",
      "url": "https://pousadaterramare.com.br/wp-content/uploads/elementor/thumbs/Copia-de-02-23-min-r24wvpyhcv54qwkjbk548fdwv46jbg0v9e7tkyb3om.jpeg",
      "credito": "Pousada Terramare — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadaterramare.com.br/",
      "alt": "Ambiente da pousada — Pousada Terramare",
    },
    {
      "kind": "foto",
      "url": "https://pousadaterramare.com.br/wp-content/uploads/elementor/thumbs/Copia-de-5-1-min-scaled-r24wkxr6aj0hvoueeihlosxm70vsqtd136k3ceenh0.jpeg",
      "credito": "Pousada Terramare — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadaterramare.com.br/",
      "alt": "Área de lazer da pousada — Pousada Terramare",
    },
  ],
  "oup|Hotel Pousada Arcádia Mineira": [
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com//fede9b64/dms3rep/multi/opt/WhatsApp+Image+2019-10-18+at+14.24.22-2304w.jpeg",
      "credito": "Hotel Pousada Arcádia Mineira — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.arcadiamineira.com.br/",
      "alt": "Foto da pousada — Hotel Pousada Arcádia Mineira",
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/fede9b64/dms3rep/multi/opt/Tezza_1534-2304w.jpeg",
      "credito": "Hotel Pousada Arcádia Mineira — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.arcadiamineira.com.br/",
      "alt": "Foto da pousada — Hotel Pousada Arcádia Mineira",
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/fede9b64/dms3rep/multi/opt/IMG_4560-2304w.jpeg",
      "credito": "Hotel Pousada Arcádia Mineira — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.arcadiamineira.com.br/",
      "alt": "Foto da pousada — Hotel Pousada Arcádia Mineira",
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/fede9b64/dms3rep/multi/opt/_DSC3563-2304w.jpg",
      "credito": "Hotel Pousada Arcádia Mineira — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.arcadiamineira.com.br/",
      "alt": "Foto da pousada — Hotel Pousada Arcádia Mineira",
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/fede9b64/dms3rep/multi/opt/_DSC3577-2304w.jpg",
      "credito": "Hotel Pousada Arcádia Mineira — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.arcadiamineira.com.br/",
      "alt": "Foto da pousada — Hotel Pousada Arcádia Mineira",
    },
  ],
  "oup|Hotel Pousada Casa Grande": [
    {
      "kind": "foto",
      "url": "https://nunos-prod.us-southeast-1.linodeobjects.com/places/88538d35ccca414fb643b4066139472a/site/hero/153076a9477b4aaa92e3f7f152ebe4f1.jpg",
      "credito": "Hotel Pousada Casa Grande — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.hotelpousadacasagrande.com.br/",
      "alt": "Foto principal da pousada — Hotel Pousada Casa Grande",
    },
  ],
  "slo|Pousada Campestre São Lourenço": [
    {
      "kind": "foto",
      "url": "https://www.pousadacampestremg.com.br/files/banner/foto/6/d016f860ebc29ed2609de0aa5762c627.jpg",
      "credito": "Pousada Campestre São Lourenço — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.pousadacampestremg.com.br/",
      "alt": "Vista da pousada — Pousada Campestre São Lourenço",
    },
    {
      "kind": "foto",
      "url": "https://www.pousadacampestremg.com.br/files/banner/foto/3/d79d993f38cf0dd3b63097d90131c416.jpg",
      "credito": "Pousada Campestre São Lourenço — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.pousadacampestremg.com.br/",
      "alt": "Rede na área externa — Pousada Campestre São Lourenço",
    },
    {
      "kind": "foto",
      "url": "https://www.pousadacampestremg.com.br/files/banner/foto/11/8adba010a9298dd2fc1710911a883f7c.jpg",
      "credito": "Pousada Campestre São Lourenço — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.pousadacampestremg.com.br/",
      "alt": "Piscina — Pousada Campestre São Lourenço",
    },
    {
      "kind": "foto",
      "url": "https://www.pousadacampestremg.com.br/files/home/foto/2/4efdd2f969559e8b1c92e99f32ded48e.jpg",
      "credito": "Pousada Campestre São Lourenço — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.pousadacampestremg.com.br/",
      "alt": "Foto da pousada — Pousada Campestre São Lourenço",
    },
  ],
  "tir|Pousada Pequena Tiradentes": [
    {
      "kind": "foto",
      "url": "https://pequenatiradentes.com.br/wp-content/uploads/2022/09/quartos-melhores-pousadas-em-tiradentes-pequena-tiradentes-jpg.webp",
      "credito": "Pousada Pequena Tiradentes — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pequenatiradentes.com.br/",
      "alt": "Quarto — Pousada Pequena Tiradentes",
    },
    {
      "kind": "foto",
      "url": "https://pequenatiradentes.com.br/wp-content/uploads/2022/09/pousada-com-jacuzzi-em-tiradentes-pequena-tiradentes-1-jpg.webp",
      "credito": "Pousada Pequena Tiradentes — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pequenatiradentes.com.br/",
      "alt": "Jacuzzi — Pousada Pequena Tiradentes",
    },
    {
      "kind": "foto",
      "url": "https://pequenatiradentes.com.br/wp-content/uploads/2022/09/cafe-da-manha-mineiro-pousada-pequena-tiradentes.jpg",
      "credito": "Pousada Pequena Tiradentes — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pequenatiradentes.com.br/",
      "alt": "Café da manhã mineiro — Pousada Pequena Tiradentes",
    },
    {
      "kind": "foto",
      "url": "https://pequenatiradentes.com.br/wp-content/uploads/2022/09/piscina-com-cascata-e-bar-molhado-pousada-pequena-tiradentes-jpg.webp",
      "credito": "Pousada Pequena Tiradentes — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pequenatiradentes.com.br/",
      "alt": "Piscina com cascata e bar molhado — Pousada Pequena Tiradentes",
    },
    {
      "kind": "foto",
      "url": "https://pequenatiradentes.com.br/wp-content/uploads/2022/09/ouro-quarto-pousada-pequena-tiradentes-jpg.webp",
      "credito": "Pousada Pequena Tiradentes — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pequenatiradentes.com.br/",
      "alt": "Quarto Ouro — Pousada Pequena Tiradentes",
    },
  ],
};

export const FOTOS_ONDA5C2_TOUR_MEDIA: Record<string, SeedMedia[]> = {
};

export const FOTOS_ONDA5C2_ESTAB_MEDIA: Record<string, SeedMedia[]> = {
  "arx|Restaurante Estância do Barreiro (Grande Hotel)": [
    {
      "kind": "foto",
      "url": "https://images.tauaresorts.com.br/12h17_mobile_061123_chez_beja_grande_hotel_termas_araxa_alta_0095_c5573bbf76/12h17_mobile_061123_chez_beja_grande_hotel_termas_araxa_alta_0095_c5573bbf76.webp",
      "credito": "Restaurante Estância do Barreiro (Grande Hotel) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.grandehotelaraxa.com/",
      "alt": "Prato do restaurante Chez Beja — Restaurante Estância do Barreiro (Grande Hotel)",
    },
    {
      "kind": "foto",
      "url": "https://images.tauaresorts.com.br/2024_01_31_GHTA_22239_mobile_be8d776360/2024_01_31_GHTA_22239_mobile_be8d776360.webp",
      "credito": "Restaurante Estância do Barreiro (Grande Hotel) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.grandehotelaraxa.com/",
      "alt": "Casal jantando no restaurante — Restaurante Estância do Barreiro (Grande Hotel)",
    },
    {
      "kind": "foto",
      "url": "https://images.tauaresorts.com.br/046_A0526_2dcf6cc1fd/046_A0526_2dcf6cc1fd.jpg",
      "credito": "Restaurante Estância do Barreiro (Grande Hotel) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.grandehotelaraxa.com/",
      "alt": "Prato servido no restaurante — Restaurante Estância do Barreiro (Grande Hotel)",
    },
    {
      "kind": "foto",
      "url": "https://images.tauaresorts.com.br/11h59_GH_mobile_GH_Araxa_132_1_d68761387c/11h59_GH_mobile_GH_Araxa_132_1_d68761387c.webp",
      "credito": "Restaurante Estância do Barreiro (Grande Hotel) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.grandehotelaraxa.com/",
      "alt": "Vista aérea do Grande Hotel no Barreiro — Restaurante Estância do Barreiro (Grande Hotel)",
    },
  ],
  "bhz|Restaurante Paladino": [
    {
      "kind": "foto",
      "url": "https://restaurantepaladino.com.br/wp-content/uploads/2023/04/Restaurante-Entrada-312175878_5337986566298988_8327230615273870143_n.jpg",
      "credito": "Restaurante Paladino — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://restaurantepaladino.com.br/",
      "alt": "Entrada do restaurante — Restaurante Paladino",
    },
    {
      "kind": "foto",
      "url": "https://restaurantepaladino.com.br/wp-content/uploads/2023/04/0L9A9420.jpg",
      "credito": "Restaurante Paladino — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://restaurantepaladino.com.br/",
      "alt": "Ambiente do restaurante — Restaurante Paladino",
    },
    {
      "kind": "foto",
      "url": "https://restaurantepaladino.com.br/wp-content/uploads/2023/04/0L9A9413.jpg",
      "credito": "Restaurante Paladino — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://restaurantepaladino.com.br/",
      "alt": "Salão do restaurante — Restaurante Paladino",
    },
    {
      "kind": "foto",
      "url": "https://restaurantepaladino.com.br/wp-content/uploads/2023/04/0L9A9762.jpg",
      "credito": "Restaurante Paladino — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://restaurantepaladino.com.br/",
      "alt": "Mesas e área verde — Restaurante Paladino",
    },
    {
      "kind": "foto",
      "url": "https://restaurantepaladino.com.br/wp-content/uploads/2023/04/0L9A9717.jpg",
      "credito": "Restaurante Paladino — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://restaurantepaladino.com.br/",
      "alt": "Ambiente externo do restaurante — Restaurante Paladino",
    },
  ],
  "poc|Doce da Roça": [
    {
      "kind": "foto",
      "url": "https://www.docedaroca.com.br/wp-content/uploads/2024/04/doces.webp",
      "credito": "Doce da Roça — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.docedaroca.com.br/",
      "alt": "Doces artesanais da loja — Doce da Roça",
    },
  ],
  "sjd|Colher de Pau": [
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/6afc1d_de6e78cc4f7947efb7fe1d240a9a6637~mv2.jpg/v1/fill/w_612,h_449,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/cdp001.jpg",
      "credito": "Colher de Pau — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.colherdepausjdr.com/",
      "alt": "Foto do restaurante — Colher de Pau",
    },
  ],
  "slo|Restaurante e Pizzaria Paladar Mineiro": [
    {
      "kind": "foto",
      "url": "https://restaurantepaladarmineiro.com.br/wp-content/uploads/2019/12/001.jpg",
      "credito": "Restaurante e Pizzaria Paladar Mineiro — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://restaurantepaladarmineiro.com.br/",
      "alt": "Foto do restaurante — Restaurante e Pizzaria Paladar Mineiro",
    },
    {
      "kind": "foto",
      "url": "https://restaurantepaladarmineiro.com.br/wp-content/uploads/2019/12/002.jpg",
      "credito": "Restaurante e Pizzaria Paladar Mineiro — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://restaurantepaladarmineiro.com.br/",
      "alt": "Foto do restaurante — Restaurante e Pizzaria Paladar Mineiro",
    },
  ],
};
