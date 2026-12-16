// ── FOTOS VERIFICADAS — ONDA 1 (16/12/2026) ───────────────────────────────
// Coleta de fotos reais das fichas (hospedagens, passeios e restaurantes)
// pedida por Adelci em 16/12/2026, começando pelas 23 casas da fila
// "Casa em destaque" e pelos destinos do RN, com os passeios e
// restaurantes dos mesmos destinos (destinos das 23 casas + RN).
// Regras da coleta (decisões de Adelci, 16/12/2026):
// - foto SÓ entra conferida como sendo daquele lugar exato; fonte
//   principal Google Places na identificação e, para a galeria gravada,
//   site oficial da casa/operadora e Wikimedia Commons (autor + licença
//   confirmados) — toda foto carrega fonte e crédito no registro;
// - fotos do Google Places NÃO são gravadas (termos do Google: exibição
//   via API com atribuição — é o que o piloto placePhoto já faz);
// - URLs de OTA (Booking/Agoda) e de redes sociais (que expiram) não
//   entram; casa sem foto verificada fica sem galeria, nunca com foto
//   genérica ou de outro lugar.
// Quem aplica no banco vivo é a passagem guardada applyFotosOnda1V1 em
// actions.ts (marcador "fotos_onda1_v1"), fill-only: só grava mediaJson
// onde a ficha está sem mídia — edição do proprietário nunca é
// sobrescrita. Este módulo também entra no merge do SEED (banco fresco).
// Conferência: tabela em ~/workspace/axis-travel/fotos-onda1-work/.

import type { SeedMedia } from "./seed";

export const FOTOS_ONDA1_HOTEL_MEDIA: Record<string, SeedMedia[]> = {
  "tou|Pousada Bugaendrus": [
    {
      "kind": "foto",
      "url": "https://bugaendrus.com.br/wp-content/uploads/2026/02/05cb2546-86a7-46cd-9bf1-7736cbe36b2c-1024x576.jpg",
      "credito": "Pousada Bugaendrus — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://bugaendrus.com.br/",
      "alt": "Área de hospedagem da Pousada Bugaendrus Paradise, em Touros/RN"
    },
    {
      "kind": "foto",
      "url": "https://bugaendrus.com.br/wp-content/uploads/2026/04/WhatsApp-Image-2026-04-24-at-14.38.47-1024x576.png",
      "credito": "Pousada Bugaendrus — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://bugaendrus.com.br/",
      "alt": "Área de lazer e day use da Pousada Bugaendrus Paradise"
    },
    {
      "kind": "foto",
      "url": "https://bugaendrus.com.br/wp-content/uploads/2026/04/WhatsApp-Image-2026-04-24-at-14.38.48-765x1024.jpeg",
      "credito": "Pousada Bugaendrus — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://bugaendrus.com.br/",
      "alt": "Acomodação da Pousada Bugaendrus Paradise"
    },
    {
      "kind": "foto",
      "url": "https://bugaendrus.com.br/wp-content/uploads/2026/02/imgi_54_626505630_18133846465504477_249528653201153474_n.webp",
      "credito": "Pousada Bugaendrus — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://bugaendrus.com.br/",
      "alt": "Parque aquático da Pousada Bugaendrus Paradise"
    },
    {
      "kind": "foto",
      "url": "https://bugaendrus.com.br/wp-content/uploads/2026/02/da36fc62-ecd9-4d02-9e0d-4ef4a64f363e-768x576.jpg",
      "credito": "Pousada Bugaendrus — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://bugaendrus.com.br/",
      "alt": "Estrutura da Pousada Bugaendrus Paradise, na Praia de Carnaubinha, Touros/RN"
    }
  ],
  "tou|Pousada Costa Prestige": [
    {
      "kind": "foto",
      "url": "https://res.cloudinary.com/amenitiz/image/upload/w_768,dpr_auto,f_auto,q_auto:good/v1728069334/uyowkp5mwgopai6yztz6.jpg",
      "credito": "Pousada Costa Prestige — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadacostaprestige.com.br",
      "alt": "Vista da Pousada Costa Prestige, em Touros/RN"
    },
    {
      "kind": "foto",
      "url": "https://res.cloudinary.com/amenitiz/image/upload/w_768,dpr_auto,f_auto,q_auto:good/v1737325273/auvrf80o1iye3hupkjcj.png",
      "credito": "Pousada Costa Prestige — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadacostaprestige.com.br",
      "alt": "Área da Pousada Costa Prestige"
    },
    {
      "kind": "foto",
      "url": "https://res.cloudinary.com/amenitiz/image/upload/w_768,dpr_auto,f_auto,q_auto:good/v1737325261/bnlpmhpkbzhj4cemmb2z.png",
      "credito": "Pousada Costa Prestige — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadacostaprestige.com.br",
      "alt": "Estrutura da Pousada Costa Prestige"
    },
    {
      "kind": "foto",
      "url": "https://res.cloudinary.com/amenitiz/image/upload/w_768,dpr_auto,f_auto,q_auto:good/v1743437075/ububhylx0yrp7oxsss63.png",
      "credito": "Pousada Costa Prestige — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadacostaprestige.com.br",
      "alt": "Piscina e área externa da Pousada Costa Prestige"
    }
  ],
  "tou|Siri Paraíso Hotel": [
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/986d48_a8ab5463ef204df8afe03f312643a12f~mv2.jpg/v1/fill/w_980,h_652,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/986d48_a8ab5463ef204df8afe03f312643a12f~mv2.jpg",
      "credito": "Siri Paraíso Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.siriparaiso.com.br/",
      "alt": "Vista do Siri Paraíso Hotel, em Touros/RN"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/986d48_b43a591ba6964a859bd4f07b46ff5f65~mv2.jpg/v1/fill/w_318,h_211,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/986d48_b43a591ba6964a859bd4f07b46ff5f65~mv2.jpg",
      "credito": "Siri Paraíso Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.siriparaiso.com.br/",
      "alt": "Área do Siri Paraíso Hotel"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/986d48_5edce129a4034381b8f0770f4fc7a5fe~mv2.jpg/v1/fill/w_304,h_202,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/986d48_5edce129a4034381b8f0770f4fc7a5fe~mv2.jpg",
      "credito": "Siri Paraíso Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.siriparaiso.com.br/",
      "alt": "Acomodação do Siri Paraíso Hotel"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/986d48_a008b1886ec74c819b70085944d7812b~mv2.jpg/v1/fill/w_304,h_202,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/986d48_a008b1886ec74c819b70085944d7812b~mv2.jpg",
      "credito": "Siri Paraíso Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.siriparaiso.com.br/",
      "alt": "Restaurante e bar do Siri Paraíso Hotel"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/986d48_0196be83d7e8407bb5981f77170dfd62~mv2.jpg/v1/fill/w_588,h_391,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/986d48_0196be83d7e8407bb5981f77170dfd62~mv2.jpg",
      "credito": "Siri Paraíso Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.siriparaiso.com.br/",
      "alt": "Área de lazer do Siri Paraíso Hotel, à beira-mar em Touros/RN"
    }
  ],
  "tou|Vila Galé Resort Touros": [
    {
      "alt": "Vista aérea do Vila Galé Touros e da praia",
      "credito": "Vila Galé Touros — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.vilagale.com/pt-pt/hoteis-brasil/hoteis-rio-grande-do-norte/vila-gale-touros/",
      "kind": "foto",
      "url": "https://d2h50f2ee3zau3.cloudfront.net/app/uploads/2026/03/11161912/vg-touros-aerea-1_baixa.jpg"
    },
    {
      "alt": "Piscina e área externa do resort",
      "credito": "Vila Galé Touros — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.vilagale.com/pt-pt/hoteis-brasil/hoteis-rio-grande-do-norte/vila-gale-touros/",
      "kind": "foto",
      "url": "https://d2h50f2ee3zau3.cloudfront.net/app/uploads/2026/03/11145302/VG_TOUROS-foto-secundaria-scaled.webp"
    },
    {
      "alt": "Suíte do Vila Galé Touros",
      "credito": "Vila Galé Touros — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.vilagale.com/pt-pt/hoteis-brasil/hoteis-rio-grande-do-norte/vila-gale-touros/",
      "kind": "foto",
      "url": "https://d2h50f2ee3zau3.cloudfront.net/app/uploads/2026/03/11152549/vg-touros-quarto-suite-1_baixa.jpg"
    },
    {
      "alt": "Restaurante principal do resort",
      "credito": "Vila Galé Touros — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.vilagale.com/pt-pt/hoteis-brasil/hoteis-rio-grande-do-norte/vila-gale-touros/",
      "kind": "foto",
      "url": "https://d2h50f2ee3zau3.cloudfront.net/app/uploads/2026/03/11145423/VG_TOUROS-restaurante-versatil.webp"
    },
    {
      "alt": "Spa Satsanga do Vila Galé Touros",
      "credito": "Vila Galé Touros — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.vilagale.com/pt-pt/hoteis-brasil/hoteis-rio-grande-do-norte/vila-gale-touros/",
      "kind": "foto",
      "url": "https://d2h50f2ee3zau3.cloudfront.net/app/uploads/2026/03/11161911/vg-touros-spa-5_baixa.jpg"
    },
    {
      "alt": "Bar da piscina do resort",
      "credito": "Vila Galé Touros — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.vilagale.com/pt-pt/hoteis-brasil/hoteis-rio-grande-do-norte/vila-gale-touros/",
      "kind": "foto",
      "url": "https://d2h50f2ee3zau3.cloudfront.net/app/uploads/2026/03/11145433/VG_TOUROS-bar-splash.webp"
    }
  ],
  "gos|Bangalô Kauli Seadi Eco-Resort": [
    {
      "alt": "Bangalôs Kauli Seadi no jardim do eco-resort",
      "credito": "Bangalô Kauli Seadi Eco-Resort — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://bangalokauliseadiecoresort.com.br",
      "kind": "foto",
      "url": "https://bangalokauliseadiecoresort.com.br/wp-content/uploads/2022/09/Bangalos-Kauli-Seadi-1024x682.jpeg"
    },
    {
      "alt": "Bangalô do eco-resort",
      "credito": "Bangalô Kauli Seadi Eco-Resort — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://bangalokauliseadiecoresort.com.br",
      "kind": "foto",
      "url": "https://bangalokauliseadiecoresort.com.br/wp-content/uploads/2022/08/BANGALO-68-1024x683.jpg"
    },
    {
      "alt": "Área externa dos bangalôs",
      "credito": "Bangalô Kauli Seadi Eco-Resort — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://bangalokauliseadiecoresort.com.br",
      "kind": "foto",
      "url": "https://bangalokauliseadiecoresort.com.br/wp-content/uploads/2022/08/BANGALO-175-1024x683.jpg"
    },
    {
      "alt": "Loja SurfWear do eco-resort",
      "credito": "Bangalô Kauli Seadi Eco-Resort — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://bangalokauliseadiecoresort.com.br",
      "kind": "foto",
      "url": "https://bangalokauliseadiecoresort.com.br/wp-content/uploads/2022/08/loja-1024x682.jpeg"
    },
    {
      "alt": "Bar e restaurante do eco-resort",
      "credito": "Bangalô Kauli Seadi Eco-Resort — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://bangalokauliseadiecoresort.com.br",
      "kind": "foto",
      "url": "https://bangalokauliseadiecoresort.com.br/wp-content/uploads/2024/10/BANGALO-100-edited.png"
    }
  ],
  "gos|Jaya Pousada Boutique": [
    {
      "alt": "Jaya Pousada Boutique em São Miguel do Gostoso",
      "credito": "Jaya Pousada Boutique — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.jayapousada.com.br/",
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/eabdf1_52f93887d05a46ce9e1640ba8740aef0~mv2.jpg/v1/fill/w_1450,h_735,q_90,enc_avif,quality_auto/eabdf1_52f93887d05a46ce9e1640ba8740aef0~mv2.jpg"
    },
    {
      "alt": "Ambiente da Jaya Pousada Boutique",
      "credito": "Jaya Pousada Boutique — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.jayapousada.com.br/",
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/eabdf1_a51469c13d614af694eeb8a99bb33195~mv2.jpeg/v1/fill/w_498,h_332,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Jaya_0080_.jpeg"
    },
    {
      "alt": "Área externa da Jaya Pousada Boutique",
      "credito": "Jaya Pousada Boutique — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.jayapousada.com.br/",
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/eabdf1_d71cd35e57d6461789eee3826dd7f0be~mv2.jpg/v1/fill/w_980,h_545,q_90,enc_avif,quality_auto/eabdf1_d71cd35e57d6461789eee3826dd7f0be~mv2.jpg"
    }
  ],
  "gos|Mestizo Pousada (MESTIZO)": [
    {
      "alt": "Mestizo Pousada em São Miguel do Gostoso",
      "credito": "Mestizo Pousada — motor de reservas oficial (Omnibees)",
      "fonte": "Site oficial",
      "fonteUrl": "https://book.omnibees.com/chain/10185/hotel/19330",
      "kind": "foto",
      "url": "https://media.omnibees.com/Images/19330/Property/105x70/1598116.jpg"
    },
    {
      "alt": "Área externa da Mestizo Pousada",
      "credito": "Mestizo Pousada — motor de reservas oficial (Omnibees)",
      "fonte": "Site oficial",
      "fonteUrl": "https://book.omnibees.com/chain/10185/hotel/19330",
      "kind": "foto",
      "url": "https://media.omnibees.com/Images/19330/Property/105x70/1333695.jpeg"
    },
    {
      "alt": "Ambiente da Mestizo Pousada",
      "credito": "Mestizo Pousada — motor de reservas oficial (Omnibees)",
      "fonte": "Site oficial",
      "fonteUrl": "https://book.omnibees.com/chain/10185/hotel/19330",
      "kind": "foto",
      "url": "https://media.omnibees.com/Images/19330/Property/105x70/1333697.jpeg"
    },
    {
      "alt": "Acomodação da Mestizo Pousada",
      "credito": "Mestizo Pousada — motor de reservas oficial (Omnibees)",
      "fonte": "Site oficial",
      "fonteUrl": "https://book.omnibees.com/chain/10185/hotel/19330",
      "kind": "foto",
      "url": "https://media.omnibees.com/Images/19330/Property/105x70/1333698.jpeg"
    },
    {
      "alt": "Detalhe da Mestizo Pousada",
      "credito": "Mestizo Pousada — motor de reservas oficial (Omnibees)",
      "fonte": "Site oficial",
      "fonteUrl": "https://book.omnibees.com/chain/10185/hotel/19330",
      "kind": "foto",
      "url": "https://media.omnibees.com/Images/19330/Property/105x70/1333702.jpeg"
    },
    {
      "alt": "Vista da Mestizo Pousada",
      "credito": "Mestizo Pousada — motor de reservas oficial (Omnibees)",
      "fonte": "Site oficial",
      "fonteUrl": "https://book.omnibees.com/chain/10185/hotel/19330",
      "kind": "foto",
      "url": "https://media.omnibees.com/Images/19330/Property/105x70/1333707.jpeg"
    }
  ],
  "gos|Nanii Hotel": [
    {
      "alt": "Nanii Hotel em São Miguel do Gostoso",
      "credito": "Nanii Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://naniihotel.com.br",
      "kind": "foto",
      "url": "https://naniihotel.com.br/dados/homeSlider/2.jpg"
    },
    {
      "alt": "Área externa do Nanii Hotel",
      "credito": "Nanii Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://naniihotel.com.br",
      "kind": "foto",
      "url": "https://naniihotel.com.br/dados/homeSlider/1.jpg"
    },
    {
      "alt": "Ambiente do Nanii Hotel",
      "credito": "Nanii Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://naniihotel.com.br",
      "kind": "foto",
      "url": "https://naniihotel.com.br/dados/homeSlider/3.jpg"
    },
    {
      "alt": "Acomodação do Nanii Hotel",
      "credito": "Nanii Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://naniihotel.com.br",
      "kind": "foto",
      "url": "https://naniihotel.com.br/dados/homeSlider/4.jpg"
    },
    {
      "alt": "Vista do Nanii Hotel",
      "credito": "Nanii Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://naniihotel.com.br",
      "kind": "foto",
      "url": "https://naniihotel.com.br/dados/homeSlider/5.jpg"
    }
  ],
  "gos|Portofino Pousada": [
    {
      "alt": "Quarto superior da Portofino Pousada",
      "credito": "Portofino Pousada — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.portofinopousada.com/en/welcome/",
      "kind": "foto",
      "url": "https://www.portofinopousada.com/wp-content/uploads/2018/06/PORTOFINO-Superior01-600x370.jpg"
    },
    {
      "alt": "Suíte master da Portofino Pousada",
      "credito": "Portofino Pousada — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.portofinopousada.com/en/welcome/",
      "kind": "foto",
      "url": "https://www.portofinopousada.com/wp-content/uploads/2018/06/PORTOFINO-Master02-600x370.jpg"
    },
    {
      "alt": "Quarto superior da Portofino Pousada",
      "credito": "Portofino Pousada — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.portofinopousada.com/en/welcome/",
      "kind": "foto",
      "url": "https://www.portofinopousada.com/wp-content/uploads/2018/06/PORTOFINO-Superior02-600x370.jpg"
    },
    {
      "alt": "Suíte master da Portofino Pousada",
      "credito": "Portofino Pousada — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.portofinopousada.com/en/welcome/",
      "kind": "foto",
      "url": "https://www.portofinopousada.com/wp-content/uploads/2018/06/PORTOFINO-Master03-600x370.jpg"
    },
    {
      "alt": "Suíte master da Portofino Pousada",
      "credito": "Portofino Pousada — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.portofinopousada.com/en/welcome/",
      "kind": "foto",
      "url": "https://www.portofinopousada.com/wp-content/uploads/2018/06/PORTOFINO-Master05-600x370.jpg"
    },
    {
      "alt": "Acomodação da Portofino Pousada",
      "credito": "Portofino Pousada — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.portofinopousada.com/en/welcome/",
      "kind": "foto",
      "url": "https://www.portofinopousada.com/wp-content/uploads/2024/01/IMG_4175-1-600x370-f-600x370.jpg"
    }
  ],
  "gos|Pousada Brisa do Cardeiro": [
    {
      "alt": "Rooftop com pergolado da Pousada Brisa do Cardeiro",
      "credito": "Pousada Brisa do Cardeiro — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.pousadabrisadocardeiro.com.br/",
      "kind": "foto",
      "url": "https://www.pousadabrisadocardeiro.com.br/assets/img/rooftop-pergolado-1280.webp"
    }
  ],
  "gos|Pousada Ilha do Vento": [
    {
      "alt": "Área externa da Pousada Ilha do Vento",
      "credito": "Pousada Ilha do Vento — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://ilhadovento.com.br/",
      "kind": "foto",
      "url": "https://ilhadovento.com.br/wp-content/uploads/2024/07/IMG_6715.jpg?x34991"
    },
    {
      "alt": "Pousada Ilha do Vento em São Miguel do Gostoso",
      "credito": "Pousada Ilha do Vento — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://ilhadovento.com.br/",
      "kind": "foto",
      "url": "https://ilhadovento.com.br/wp-content/uploads/2024/07/IMG_7580.jpg?x34991"
    },
    {
      "alt": "Ambiente da Pousada Ilha do Vento",
      "credito": "Pousada Ilha do Vento — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://ilhadovento.com.br/",
      "kind": "foto",
      "url": "https://ilhadovento.com.br/wp-content/uploads/2024/07/IMG_4802.jpg?x34991"
    },
    {
      "alt": "Jardim da Pousada Ilha do Vento",
      "credito": "Pousada Ilha do Vento — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://ilhadovento.com.br/",
      "kind": "foto",
      "url": "https://ilhadovento.com.br/wp-content/uploads/2023/05/WhatsApp-Image-2021-08-26-at-15.49.06.jpeg?x34991"
    },
    {
      "alt": "Detalhe da Pousada Ilha do Vento",
      "credito": "Pousada Ilha do Vento — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://ilhadovento.com.br/",
      "kind": "foto",
      "url": "https://ilhadovento.com.br/wp-content/uploads/2023/05/IMG_1750-3_500kb-780x1040.jpg?x34991"
    },
    {
      "alt": "Vista da Pousada Ilha do Vento",
      "credito": "Pousada Ilha do Vento — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://ilhadovento.com.br/",
      "kind": "foto",
      "url": "https://ilhadovento.com.br/wp-content/uploads/2014/05/IMG_2510.jpg?x34991"
    }
  ],
  "gos|Pousada Oasis dos Ventos": [
    {
      "alt": "Pousada Oasis dos Ventos em São Miguel do Gostoso",
      "credito": "Pousada Oasis dos Ventos — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.oasisdosventos.com.br/",
      "kind": "foto",
      "url": "https://www.oasisdosventos.com.br/media/66fc46d1f48c182cfdae87bd"
    },
    {
      "alt": "Área externa da Pousada Oasis dos Ventos",
      "credito": "Pousada Oasis dos Ventos — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.oasisdosventos.com.br/",
      "kind": "foto",
      "url": "https://www.oasisdosventos.com.br/media/66fc46d0b883423236725a58"
    },
    {
      "alt": "Ambiente da Pousada Oasis dos Ventos",
      "credito": "Pousada Oasis dos Ventos — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.oasisdosventos.com.br/",
      "kind": "foto",
      "url": "https://www.oasisdosventos.com.br/media/66fc46d0f48c182cfdae87ba"
    },
    {
      "alt": "Acomodação da Pousada Oasis dos Ventos",
      "credito": "Pousada Oasis dos Ventos — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.oasisdosventos.com.br/",
      "kind": "foto",
      "url": "https://www.oasisdosventos.com.br/media/66fc46d0f48c182cfdae87b2"
    },
    {
      "alt": "Jardim da Pousada Oasis dos Ventos",
      "credito": "Pousada Oasis dos Ventos — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.oasisdosventos.com.br/",
      "kind": "foto",
      "url": "https://www.oasisdosventos.com.br/media/66fc46d0f48c182cfdae87b6"
    },
    {
      "alt": "Vista da Pousada Oasis dos Ventos",
      "credito": "Pousada Oasis dos Ventos — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.oasisdosventos.com.br/",
      "kind": "foto",
      "url": "https://www.oasisdosventos.com.br/media/66fc46d3f48c182cfdae87df"
    }
  ],
  "gos|Pousada Sal e Sol": [
    {
      "alt": "Pousada Sal e Sol em São Miguel do Gostoso",
      "credito": "Pousada Sal e Sol — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadasalesol.com.br",
      "kind": "foto",
      "url": "https://pousadasalesol.com.br/pousada-sal-e-sol-sao-miguel-do-gostoso-rn-hospedagem-7.jpeg"
    },
    {
      "alt": "Acomodação da Pousada Sal e Sol",
      "credito": "Pousada Sal e Sol — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadasalesol.com.br",
      "kind": "foto",
      "url": "https://pousadasalesol.com.br/pousada-sal-e-sol-pousada-em-sao-miguel-do-gostoso-rn-hospedagem-6.jpg"
    }
  ],
  "gos|Pousada Solarium de Gostoso": [
    {
      "alt": "Quarto Duplo da pousada",
      "credito": "Pousada Solarium de Gostoso — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadasolariumdegostoso.com.br",
      "kind": "foto",
      "url": "https://pousadasolariumdegostoso.com.br/images/duplo/01.webp"
    },
    {
      "alt": "Quarto Triplo da pousada",
      "credito": "Pousada Solarium de Gostoso — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadasolariumdegostoso.com.br",
      "kind": "foto",
      "url": "https://pousadasolariumdegostoso.com.br/images/triplo/01.webp"
    },
    {
      "alt": "Quarto Quádruplo da pousada",
      "credito": "Pousada Solarium de Gostoso — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadasolariumdegostoso.com.br",
      "kind": "foto",
      "url": "https://pousadasolariumdegostoso.com.br/images/quadruplo/01.webp"
    },
    {
      "alt": "Suíte Família Deluxe da pousada",
      "credito": "Pousada Solarium de Gostoso — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadasolariumdegostoso.com.br",
      "kind": "foto",
      "url": "https://pousadasolariumdegostoso.com.br/images/familia-deluxe/01.webp"
    },
    {
      "alt": "Suíte Família Premium da pousada",
      "credito": "Pousada Solarium de Gostoso — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadasolariumdegostoso.com.br",
      "kind": "foto",
      "url": "https://pousadasolariumdegostoso.com.br/images/familia-premium/01.webp"
    },
    {
      "alt": "Vista geral da Pousada Solarium de Gostoso",
      "credito": "Pousada Solarium de Gostoso — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadasolariumdegostoso.com.br",
      "kind": "foto",
      "url": "https://pousadasolariumdegostoso.com.br/images/bgv.webp"
    }
  ],
  "gos|Pousada Spa dos Amores": [
    {
      "alt": "Pousada Spa dos Amores",
      "credito": "Pousada Spa dos Amores — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadaspadosamores.com.br/",
      "kind": "foto",
      "url": "https://pousadaspadosamores.com.br/assets/photos/5014948435408391342.jpg"
    },
    {
      "alt": "Área externa da Pousada Spa dos Amores",
      "credito": "Pousada Spa dos Amores — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadaspadosamores.com.br/",
      "kind": "foto",
      "url": "https://pousadaspadosamores.com.br/assets/photos/5014948435408391343.jpg"
    },
    {
      "alt": "Ambiente da Pousada Spa dos Amores",
      "credito": "Pousada Spa dos Amores — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadaspadosamores.com.br/",
      "kind": "foto",
      "url": "https://pousadaspadosamores.com.br/assets/photos/5014948435408391344.jpg"
    },
    {
      "alt": "Chalé romântico com hidromassagem",
      "credito": "Pousada Spa dos Amores — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadaspadosamores.com.br/",
      "kind": "foto",
      "url": "https://pousadaspadosamores.com.br/assets/acomodacoes/chale-romantico-com-hidro/5022009868449156252.jpg"
    },
    {
      "alt": "Bangalô luxo da Pousada Spa dos Amores",
      "credito": "Pousada Spa dos Amores — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadaspadosamores.com.br/",
      "kind": "foto",
      "url": "https://pousadaspadosamores.com.br/assets/acomodacoes/bangalo-luxo/5022009868449156238.jpg"
    },
    {
      "alt": "Café da manhã da Pousada Spa dos Amores",
      "credito": "Pousada Spa dos Amores — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadaspadosamores.com.br/",
      "kind": "foto",
      "url": "https://pousadaspadosamores.com.br/assets/img/pousada-cafe01.webp"
    }
  ],
  "gos|Pousada Só Alegria": [
    {
      "alt": "Área externa da Pousada Só Alegria",
      "credito": "Pousada Só Alegria — motor de reservas oficial (Omnibees)",
      "fonte": "Site oficial",
      "fonteUrl": "https://book.omnibees.com/chain/1511/hotel/6679",
      "kind": "foto",
      "url": "https://media.omnibees.com/Images/6679/Property/105x70/1620723.jpeg"
    },
    {
      "alt": "Área externa da Pousada Só Alegria",
      "credito": "Pousada Só Alegria — motor de reservas oficial (Omnibees)",
      "fonte": "Site oficial",
      "fonteUrl": "https://book.omnibees.com/chain/1511/hotel/6679",
      "kind": "foto",
      "url": "https://media.omnibees.com/Images/6679/Property/240x162/1620708.jpeg"
    },
    {
      "alt": "Área externa da Pousada Só Alegria",
      "credito": "Pousada Só Alegria — motor de reservas oficial (Omnibees)",
      "fonte": "Site oficial",
      "fonteUrl": "https://book.omnibees.com/chain/1511/hotel/6679",
      "kind": "foto",
      "url": "https://media.omnibees.com/Images/6679/Property/240x162/1620709.jpeg"
    },
    {
      "alt": "Área externa da Pousada Só Alegria",
      "credito": "Pousada Só Alegria — motor de reservas oficial (Omnibees)",
      "fonte": "Site oficial",
      "fonteUrl": "https://book.omnibees.com/chain/1511/hotel/6679",
      "kind": "foto",
      "url": "https://media.omnibees.com/Images/6679/Property/240x162/1620712.jpeg"
    },
    {
      "alt": "Área externa da Pousada Só Alegria",
      "credito": "Pousada Só Alegria — motor de reservas oficial (Omnibees)",
      "fonte": "Site oficial",
      "fonteUrl": "https://book.omnibees.com/chain/1511/hotel/6679",
      "kind": "foto",
      "url": "https://media.omnibees.com/Images/6679/Property/240x162/1620714.jpeg"
    },
    {
      "alt": "Café da manhã da Pousada Só Alegria",
      "credito": "Pousada Só Alegria — motor de reservas oficial (Omnibees)",
      "fonte": "Site oficial",
      "fonteUrl": "https://book.omnibees.com/chain/1511/hotel/6679",
      "kind": "foto",
      "url": "https://media.omnibees.com/Images/6679/Property/105x70/1620715.jpeg"
    }
  ],
  "gos|Pousada Villa di Luna": [
    {
      "alt": "Pousada Villa di Luna em São Miguel do Gostoso",
      "credito": "Pousada Villa di Luna — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.pousadavilladiluna.com.br/",
      "kind": "foto",
      "url": "https://irp.cdn-website.com/7564d8d7/dms3rep/multi/opt/dafb4400b06d4f5a899ae14283b40ff4-1920w.webp"
    },
    {
      "alt": "Área externa da Pousada Villa di Luna",
      "credito": "Pousada Villa di Luna — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.pousadavilladiluna.com.br/",
      "kind": "foto",
      "url": "https://irp.cdn-website.com/7564d8d7/dms3rep/multi/opt/2f956da9b5974488ba8faa0a904f3463-1920w.webp"
    },
    {
      "alt": "Piscina da Pousada Villa di Luna",
      "credito": "Pousada Villa di Luna — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.pousadavilladiluna.com.br/",
      "kind": "foto",
      "url": "https://irp.cdn-website.com/7564d8d7/dms3rep/multi/opt/f5f40aafe3094490b6503590ce4b7d55-1920w.webp"
    },
    {
      "alt": "Acomodação da Pousada Villa di Luna",
      "credito": "Pousada Villa di Luna — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.pousadavilladiluna.com.br/",
      "kind": "foto",
      "url": "https://irp.cdn-website.com/7564d8d7/dms3rep/multi/opt/dc088a53a2474dd1bc51b0121a951790-1920w.webp"
    },
    {
      "alt": "Jardim da Pousada Villa di Luna",
      "credito": "Pousada Villa di Luna — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.pousadavilladiluna.com.br/",
      "kind": "foto",
      "url": "https://irp.cdn-website.com/7564d8d7/dms3rep/multi/opt/d585cf19dd414bb5990d61dac2069526-1920w.webp"
    },
    {
      "alt": "Ambiente da Pousada Villa di Luna",
      "credito": "Pousada Villa di Luna — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.pousadavilladiluna.com.br/",
      "kind": "foto",
      "url": "https://irp.cdn-website.com/7564d8d7/dms3rep/multi/opt/c1e86d11f3e64822ae68a8ac48bf6859-1920w.webp"
    }
  ],
  "gos|Vila Mistral": [
    {
      "alt": "Fachada da Vila Mistral",
      "credito": "Vila Mistral — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://vilamistral.com.br/",
      "kind": "foto",
      "url": "https://vilamistral.com.br/wp-content/uploads/2024/08/faixada-1024x683.webp"
    },
    {
      "alt": "Área externa da Vila Mistral",
      "credito": "Vila Mistral — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://vilamistral.com.br/",
      "kind": "foto",
      "url": "https://vilamistral.com.br/wp-content/uploads/2024/08/a31b9101ed1c4f6ac219e7162af2180c-scaled.webp"
    },
    {
      "alt": "Quarto da Vila Mistral",
      "credito": "Vila Mistral — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://vilamistral.com.br/",
      "kind": "foto",
      "url": "https://vilamistral.com.br/wp-content/uploads/2024/08/Quarto_07_Cama02-1-scaled.jpg"
    },
    {
      "alt": "Rooftop da Vila Mistral",
      "credito": "Vila Mistral — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://vilamistral.com.br/",
      "kind": "foto",
      "url": "https://vilamistral.com.br/wp-content/uploads/2024/08/Rooftop_02-scaled.jpg"
    },
    {
      "alt": "Ambiente da Vila Mistral",
      "credito": "Vila Mistral — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://vilamistral.com.br/",
      "kind": "foto",
      "url": "https://vilamistral.com.br/wp-content/uploads/2024/08/9b1fa0760b60dceff379af603a4dfa24.webp"
    },
    {
      "alt": "Quarto da Vila Mistral",
      "credito": "Vila Mistral — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://vilamistral.com.br/",
      "kind": "foto",
      "url": "https://vilamistral.com.br/wp-content/uploads/2024/08/Quarto_07_Cama01-scaled.jpg"
    }
  ],
  "pip|Back to the Beach Hostel - Pipa": [
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/1920c2_7940f653942a4b95af37b8a8aaadd779~mv2.jpg/v1/fill/w_980,h_684,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/1920c2_7940f653942a4b95af37b8a8aaadd779~mv2.jpg",
      "credito": "Back to the Beach Hostel - Pipa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.backtothebeachhostel.com/",
      "alt": "Vista principal do hostel"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/1920c2_92e99436a16347e6aa1e8894ebd8a2ce~mv2.jpg/v1/fill/w_980,h_386,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/1920c2_92e99436a16347e6aa1e8894ebd8a2ce~mv2.jpg",
      "credito": "Back to the Beach Hostel - Pipa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.backtothebeachhostel.com/",
      "alt": "Área do hostel"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/1920c2_05225cc7bd894f1097008c10b80f23a1~mv2.jpg/v1/fill/w_460,h_600,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Apartamentos%20e%20Quartos.jpg",
      "credito": "Back to the Beach Hostel - Pipa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.backtothebeachhostel.com/",
      "alt": "Apartamentos e quartos do hostel"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/1920c2_66ae8dc6e00e47bca4bd7227778836f7~mv2.jpg/v1/fill/w_720,h_480,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/1920c2_66ae8dc6e00e47bca4bd7227778836f7~mv2.jpg",
      "credito": "Back to the Beach Hostel - Pipa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.backtothebeachhostel.com/",
      "alt": "Flat privativo do hostel"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/1920c2_397340a86f7543249f4b8bc27bcdf4d9~mv2.jpg/v1/fill/w_490,h_526,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/1920c2_397340a86f7543249f4b8bc27bcdf4d9~mv2.jpg",
      "credito": "Back to the Beach Hostel - Pipa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.backtothebeachhostel.com/",
      "alt": "Piscina e área de lazer do hostel"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/1920c2_038bb8beb7bf42ea9c958ee388b5fa13~mv2.jpg/v1/fill/w_980,h_653,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/1920c2_038bb8beb7bf42ea9c958ee388b5fa13~mv2.jpg",
      "credito": "Back to the Beach Hostel - Pipa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.backtothebeachhostel.com/",
      "alt": "Galeria do hostel"
    }
  ],
  "pip|Hotel Pipa Atlântico": [
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/4880ab3b/dms3rep/multi/opt/hpa-ft-09-1920w.jpg",
      "credito": "Hotel Pipa Atlântico — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pipaatlantico.com.br",
      "alt": "Piscina do hotel cercada por palmeiras e espreguiçadeiras"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/4880ab3b/dms3rep/multi/opt/14%C2%BA+FOTO-1920w.jpg",
      "credito": "Hotel Pipa Atlântico — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pipaatlantico.com.br",
      "alt": "Área do hotel"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/4880ab3b/dms3rep/multi/opt/2%C2%BA+FOTO-1920w.jpg",
      "credito": "Hotel Pipa Atlântico — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pipaatlantico.com.br",
      "alt": "Área de lazer do hotel"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/4880ab3b/dms3rep/multi/opt/0%C2%BA+PRINCIPAL-1920w.jpg",
      "credito": "Hotel Pipa Atlântico — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pipaatlantico.com.br",
      "alt": "Foto principal do hotel"
    }
  ],
  "pip|Hotel Sombra e Água Fresca": [
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/9157196a/dms3rep/multi/opt/Foto+28-09-2021+18+28+59-1920w.jpg",
      "credito": "Hotel Sombra e Água Fresca — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.sombraeaguafresca.com.br/en",
      "alt": "Hotel Sombra e Água Fresca"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/9157196a/dms3rep/multi/opt/Foto+28-09-2021+18+36+59-1920w.jpg",
      "credito": "Hotel Sombra e Água Fresca — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.sombraeaguafresca.com.br/en",
      "alt": "Hotel Sombra e Água Fresca — área externa"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/9157196a/dms3rep/multi/opt/Foto+28-09-2021+18+30+50-1920w.jpg",
      "credito": "Hotel Sombra e Água Fresca — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.sombraeaguafresca.com.br/en",
      "alt": "Hotel Sombra e Água Fresca — piscina/vista"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/9157196a/dms3rep/multi/opt/Foto+28-09-2021+18+30+01-1920w.jpg",
      "credito": "Hotel Sombra e Água Fresca — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.sombraeaguafresca.com.br/en",
      "alt": "Hotel Sombra e Água Fresca — ambiente"
    }
  ],
  "pip|Hotel da Pipa": [
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/97e2a77b/dms3rep/multi/opt/DSC02416-compressed-2304w.jpg",
      "credito": "Hotel da Pipa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.hoteldapipa.com/",
      "alt": "Vista do hotel sobre a falésia"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/97e2a77b/dms3rep/multi/opt/DJI_0444-2-2304w.jpg",
      "credito": "Hotel da Pipa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.hoteldapipa.com/",
      "alt": "Vista aérea do hotel"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/97e2a77b/dms3rep/multi/opt/DSC02346-compressed-2304w.jpg",
      "credito": "Hotel da Pipa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.hoteldapipa.com/",
      "alt": "Área do hotel"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/97e2a77b/dms3rep/multi/opt/DJI_0438-2-f317e438-2304w.jpg",
      "credito": "Hotel da Pipa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.hoteldapipa.com/",
      "alt": "Vista aérea do hotel e da piscina"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/97e2a77b/dms3rep/multi/opt/DSC02505-compressed-2304w.jpg",
      "credito": "Hotel da Pipa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.hoteldapipa.com/",
      "alt": "Piscina e deck do hotel"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/97e2a77b/dms3rep/multi/opt/DSC02235-compressed-4f3a35a4-1920w.jpg",
      "credito": "Hotel da Pipa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.hoteldapipa.com/",
      "alt": "Jardins e blocos do hotel"
    }
  ],
  "pip|Kilombo Villas": [
    {
      "kind": "foto",
      "url": "https://www.kilombovillas.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fimage-1.188chce1sflst.jpg&w=1080&q=75&dpl=dpl_Ftwh6jbTd65hrKPZCJpbJdWgqzfW",
      "credito": "Kilombo Villas — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.kilombovillas.com/pt-BR/acomodacoes",
      "alt": "Villa Sibraáma Ocean — ambiente com cama-sofá e escada de bambu"
    },
    {
      "kind": "foto",
      "url": "https://www.kilombovillas.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fimage-2.0m_3o78~49_v-.jpg&w=1080&q=75&dpl=dpl_Ftwh6jbTd65hrKPZCJpbJdWgqzfW",
      "credito": "Kilombo Villas — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.kilombovillas.com/pt-BR/acomodacoes",
      "alt": "Villa Sibraáma Ocean — mesa, frigobar e escada"
    },
    {
      "kind": "foto",
      "url": "https://www.kilombovillas.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Facomodacoes-full-image-banner.03mq4g6jg5p7j.png&w=3840&q=75&dpl=dpl_Ftwh6jbTd65hrKPZCJpbJdWgqzfW",
      "credito": "Kilombo Villas — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.kilombovillas.com/pt-BR/acomodacoes",
      "alt": "Hóspede em rede na varanda de villa com vista para o oceano"
    },
    {
      "kind": "foto",
      "url": "https://www.kilombovillas.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Facomodacoes-experience-1.07~w._~r-dd9i.png&w=1920&q=75&dpl=dpl_Ftwh6jbTd65hrKPZCJpbJdWgqzfW",
      "credito": "Kilombo Villas — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.kilombovillas.com/pt-BR/acomodacoes",
      "alt": "Mordomo com drink ao lado da piscina do hotel"
    },
    {
      "kind": "foto",
      "url": "https://www.kilombovillas.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Facomodacoes-experience-3.17d_c7773z0q5.png&w=1920&q=75&dpl=dpl_Ftwh6jbTd65hrKPZCJpbJdWgqzfW",
      "credito": "Kilombo Villas — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.kilombovillas.com/pt-BR/acomodacoes",
      "alt": "Interior de villa do hotel"
    },
    {
      "kind": "foto",
      "url": "https://www.kilombovillas.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Facomodacoes-experience-4.0td2z-lz-l-8b.png&w=1920&q=75&dpl=dpl_Ftwh6jbTd65hrKPZCJpbJdWgqzfW",
      "credito": "Kilombo Villas — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.kilombovillas.com/pt-BR/acomodacoes",
      "alt": "Mesa de café da manhã com vista para o oceano de Sibaúma"
    }
  ],
  "pip|Kûara Pipa Pousada": [
    {
      "kind": "foto",
      "url": "https://kuarapipa.com.br/marcas/kuarapipa/fotos/hero-01.webp",
      "credito": "Kûara Pipa Pousada — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://kuarapipa.com.br",
      "alt": "Jardim da pousada iluminado à noite, entre coqueiros"
    },
    {
      "kind": "foto",
      "url": "https://kuarapipa.com.br/marcas/kuarapipa/fotos/pousada-01.webp",
      "credito": "Kûara Pipa Pousada — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://kuarapipa.com.br",
      "alt": "Jardim e piscina da pousada"
    },
    {
      "kind": "foto",
      "url": "https://kuarapipa.com.br/marcas/kuarapipa/fotos/pousada-02.webp",
      "credito": "Kûara Pipa Pousada — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://kuarapipa.com.br",
      "alt": "Lounge no jardim, entre as árvores"
    },
    {
      "kind": "foto",
      "url": "https://kuarapipa.com.br/marcas/kuarapipa/fotos/pousada-04.webp",
      "credito": "Kûara Pipa Pousada — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://kuarapipa.com.br",
      "alt": "Cadeira no deck do jardim da pousada"
    },
    {
      "kind": "foto",
      "url": "https://kuarapipa.com.br/marcas/kuarapipa/fotos/pousada-05.webp",
      "credito": "Kûara Pipa Pousada — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://kuarapipa.com.br",
      "alt": "Almofadas no gramado, ao lado da piscina"
    },
    {
      "kind": "foto",
      "url": "https://kuarapipa.com.br/marcas/kuarapipa/fotos/pousada-06.webp",
      "credito": "Kûara Pipa Pousada — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://kuarapipa.com.br",
      "alt": "Chalé entre as flores do jardim"
    }
  ],
  "pip|Pousada Alto da Pipa": [
    {
      "alt": "Vista da Pousada Alto da Pipa",
      "credito": "Pousada Alto da Pipa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadaaltodapipa.com.br",
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/1702e8_0bd4053cb30f438ca65acd24fdd57279~mv2.jpg/v1/fill/w_980,h_400,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/1702e8_0bd4053cb30f438ca65acd24fdd57279~mv2.jpg"
    },
    {
      "alt": "Quarto da pousada",
      "credito": "Pousada Alto da Pipa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadaaltodapipa.com.br",
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/9c608a_843cbc1101c646b09ff112d0b0ef3c4c.jpg/v1/fill/w_980,h_573,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/9c608a_843cbc1101c646b09ff112d0b0ef3c4c.jpg"
    },
    {
      "alt": "Restaurante da pousada",
      "credito": "Pousada Alto da Pipa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadaaltodapipa.com.br",
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/1702e8_5e53cab4713e47a5b805dd21cef15c38~mv2.jpg/v1/fill/w_980,h_407,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/1702e8_5e53cab4713e47a5b805dd21cef15c38~mv2.jpg"
    },
    {
      "alt": "Área da pousada",
      "credito": "Pousada Alto da Pipa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadaaltodapipa.com.br",
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/1702e8_b6d1f80aa0514e918efe52115fb4c578~mv2.jpg/v1/fill/w_980,h_433,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/1702e8_b6d1f80aa0514e918efe52115fb4c578~mv2.jpg"
    }
  ],
  "pip|Pousada Cavalo Marinho": [
    {
      "kind": "foto",
      "url": "https://www.cavalomarinhopipa.com/wp-content/uploads/2016/12/Pisc-Dia-3-370x247.jpg",
      "credito": "Pousada Cavalo Marinho — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://cavalomarinhopipa.com",
      "alt": "Piscina da pousada durante o dia"
    },
    {
      "kind": "foto",
      "url": "https://www.cavalomarinhopipa.com/wp-content/uploads/2016/12/Pisc-Tarde-4-370x247.jpg",
      "credito": "Pousada Cavalo Marinho — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://cavalomarinhopipa.com",
      "alt": "Piscina da pousada à tarde"
    },
    {
      "kind": "foto",
      "url": "https://www.cavalomarinhopipa.com/wp-content/uploads/2016/12/Pisc-Dia-1-370x247.jpg",
      "credito": "Pousada Cavalo Marinho — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://cavalomarinhopipa.com",
      "alt": "Piscina da pousada"
    },
    {
      "kind": "foto",
      "url": "https://www.cavalomarinhopipa.com/wp-content/uploads/2016/12/Jardim-Baixo-1-370x247.jpg",
      "credito": "Pousada Cavalo Marinho — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://cavalomarinhopipa.com",
      "alt": "Jardim da pousada"
    },
    {
      "kind": "foto",
      "url": "https://www.cavalomarinhopipa.com/wp-content/uploads/2016/12/Jacuzzi-Tarde-2-370x247.jpg",
      "credito": "Pousada Cavalo Marinho — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://cavalomarinhopipa.com",
      "alt": "Jacuzzi da pousada à tarde"
    },
    {
      "kind": "foto",
      "url": "https://www.cavalomarinhopipa.com/wp-content/uploads/2016/09/Drone-1-370x247.jpeg",
      "credito": "Pousada Cavalo Marinho — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://cavalomarinhopipa.com",
      "alt": "Vista de drone da pousada"
    }
  ],
  "pip|Pousada Oasis": [
    {
      "kind": "foto",
      "url": "https://pousadaoasispipa.com/wp-content/uploads/2015/09/apartamento-1024x576.jpeg",
      "credito": "Pousada Oasis — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadaoasispipa.com",
      "alt": "Apartamento da pousada"
    },
    {
      "kind": "foto",
      "url": "https://pousadaoasispipa.com/wp-content/uploads/2020/07/img-chales-oasis.jpg",
      "credito": "Pousada Oasis — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadaoasispipa.com",
      "alt": "Chalés da pousada"
    },
    {
      "kind": "foto",
      "url": "https://pousadaoasispipa.com/wp-content/uploads/2020/07/img-2-chales-oasis.jpg",
      "credito": "Pousada Oasis — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadaoasispipa.com",
      "alt": "Chalés e jardim da pousada"
    },
    {
      "kind": "foto",
      "url": "https://pousadaoasispipa.com/wp-content/uploads/2020/07/img-piscina-oasis.jpg",
      "credito": "Pousada Oasis — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadaoasispipa.com",
      "alt": "Piscina da pousada"
    },
    {
      "kind": "foto",
      "url": "https://pousadaoasispipa.com/wp-content/uploads/2020/07/img-jardim-oasis.jpg",
      "credito": "Pousada Oasis — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadaoasispipa.com",
      "alt": "Jardim da pousada"
    },
    {
      "kind": "foto",
      "url": "https://pousadaoasispipa.com/wp-content/uploads/2020/07/img-apartamentos-oasis.jpg",
      "credito": "Pousada Oasis — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadaoasispipa.com",
      "alt": "Apartamentos da pousada"
    }
  ],
  "pip|Pousada da Pipa": [
    {
      "kind": "foto",
      "url": "https://pousadapipa.com.br/images/cafe-da-manha.jpeg",
      "credito": "Pousada da Pipa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadapipa.com.br/",
      "alt": "Café da manhã no deck da pousada com vista para o mar"
    },
    {
      "kind": "foto",
      "url": "https://pousadapipa.com.br/images/quarto-casal.jpeg",
      "credito": "Pousada da Pipa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadapipa.com.br/",
      "alt": "Quarto casal com varanda"
    },
    {
      "kind": "foto",
      "url": "https://pousadapipa.com.br/images/quarto-triplo.jpeg",
      "credito": "Pousada da Pipa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadapipa.com.br/",
      "alt": "Quarto triplo com teto de madeira"
    },
    {
      "kind": "foto",
      "url": "https://pousadapipa.com.br/images/quarto-quadruplo.jpeg",
      "credito": "Pousada da Pipa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadapipa.com.br/",
      "alt": "Quarto quádruplo"
    },
    {
      "kind": "foto",
      "url": "https://pousadapipa.com.br/images/quarto-familia.jpeg",
      "credito": "Pousada da Pipa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadapipa.com.br/",
      "alt": "Quarto família com cama de casal e beliche"
    }
  ],
  "pip|Serhs Villas da Pipa Hotel": [
    {
      "kind": "foto",
      "url": "https://serhsvillasdapipahotel.com/wp-content/uploads/2025/08/VS-1-Custom.jpg",
      "credito": "Serhs Villas da Pipa Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.serhsvillasdapipahotel.com/",
      "alt": "Villa Superior do hotel"
    },
    {
      "kind": "foto",
      "url": "https://serhsvillasdapipahotel.com/wp-content/uploads/2023/07/VN-1-Custom.jpg",
      "credito": "Serhs Villas da Pipa Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.serhsvillasdapipahotel.com/",
      "alt": "Villa Nupcial do hotel"
    },
    {
      "kind": "foto",
      "url": "https://serhsvillasdapipahotel.com/wp-content/uploads/2025/08/Exterior3-Custom.jpg",
      "credito": "Serhs Villas da Pipa Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.serhsvillasdapipahotel.com/",
      "alt": "Exterior das villas do hotel"
    },
    {
      "kind": "foto",
      "url": "https://serhsvillasdapipahotel.com/wp-content/uploads/2025/08/1-Custom.jpg",
      "credito": "Serhs Villas da Pipa Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.serhsvillasdapipahotel.com/",
      "alt": "Galeria do hotel — villa e piscina"
    },
    {
      "kind": "foto",
      "url": "https://serhsvillasdapipahotel.com/wp-content/uploads/2025/08/2-Custom.jpg",
      "credito": "Serhs Villas da Pipa Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.serhsvillasdapipahotel.com/",
      "alt": "Galeria do hotel — área externa"
    },
    {
      "kind": "foto",
      "url": "https://serhsvillasdapipahotel.com/wp-content/uploads/2025/08/3-Custom.jpg",
      "credito": "Serhs Villas da Pipa Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.serhsvillasdapipahotel.com/",
      "alt": "Galeria do hotel — ambiente da villa"
    }
  ],
  "pip|Sombra e Água Fresca Floresta": [
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/9157196a/dms3rep/multi/opt/spa+%287%29-1920w.jpg",
      "credito": "Sombra e Água Fresca Floresta — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.sombraeaguafresca.com.br/en",
      "alt": "Spa Floresta — chalés na mata"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/9157196a/dms3rep/multi/opt/05_MateyaLux_846A3899-HDR-Edit-65fa7748-1920w.jpg",
      "credito": "Sombra e Água Fresca Floresta — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.sombraeaguafresca.com.br/en",
      "alt": "Spa Floresta — ambiente"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/9157196a/dms3rep/multi/opt/08_MateyaLux_846A9894-Edit-9dc1a0f1-1920w.jpg",
      "credito": "Sombra e Água Fresca Floresta — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.sombraeaguafresca.com.br/en",
      "alt": "Spa Floresta — piscina/área de lazer"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/9157196a/dms3rep/multi/opt/spa+%283%29-1920w.jpg",
      "credito": "Sombra e Água Fresca Floresta — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.sombraeaguafresca.com.br/en",
      "alt": "Spa Floresta — área externa"
    }
  ],
  "nat|Coral Plaza Apart Hotel": [
    {
      "kind": "foto",
      "url": "https://coralplaza.com.br/wp-content/uploads/2019/01/FCH8518Coral.Plaza17-445x300.jpg",
      "credito": "Coral Plaza Apart Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://coralplaza.com.br/",
      "alt": "Foto do Coral Plaza Apart Hotel"
    },
    {
      "kind": "foto",
      "url": "https://coralplaza.com.br/wp-content/uploads/2019/01/FCH8505Coral.Plaza17-445x300.jpg",
      "credito": "Coral Plaza Apart Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://coralplaza.com.br/",
      "alt": "Foto do Coral Plaza Apart Hotel"
    },
    {
      "kind": "foto",
      "url": "https://coralplaza.com.br/wp-content/uploads/2019/01/FCH8461Coral.Plaza17-445x300.jpg",
      "credito": "Coral Plaza Apart Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://coralplaza.com.br/",
      "alt": "Foto do Coral Plaza Apart Hotel"
    },
    {
      "kind": "foto",
      "url": "https://coralplaza.com.br/wp-content/uploads/2019/01/FCH8457Coral.Plaza18-445x300.jpg",
      "credito": "Coral Plaza Apart Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://coralplaza.com.br/",
      "alt": "Foto do Coral Plaza Apart Hotel"
    },
    {
      "kind": "foto",
      "url": "https://coralplaza.com.br/wp-content/uploads/2019/01/FCH8298Coral.Plaza18-445x300.jpg",
      "credito": "Coral Plaza Apart Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://coralplaza.com.br/",
      "alt": "Foto do Coral Plaza Apart Hotel"
    },
    {
      "kind": "foto",
      "url": "https://coralplaza.com.br/wp-content/uploads/2019/01/FCH8319Coral.Plaza18-445x300.jpg",
      "credito": "Coral Plaza Apart Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://coralplaza.com.br/",
      "alt": "Foto do Coral Plaza Apart Hotel"
    }
  ],
  "nat|Costeira Palace Beach Resort All Inclusive": [
    {
      "kind": "foto",
      "url": "https://costeirapalace.com.br/img/about-1.jpg",
      "credito": "Costeira Palace Beach Resort All Inclusive — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://costeirapalace.com.br",
      "alt": "Área do resort Costeira Palace"
    },
    {
      "kind": "foto",
      "url": "https://costeirapalace.com.br/img/about-2.jpg",
      "credito": "Costeira Palace Beach Resort All Inclusive — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://costeirapalace.com.br",
      "alt": "Área do resort Costeira Palace"
    },
    {
      "kind": "foto",
      "url": "https://costeirapalace.com.br/img/about-3.jpg",
      "credito": "Costeira Palace Beach Resort All Inclusive — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://costeirapalace.com.br",
      "alt": "Área do resort Costeira Palace"
    },
    {
      "kind": "foto",
      "url": "https://costeirapalace.com.br/img/about-4.jpg",
      "credito": "Costeira Palace Beach Resort All Inclusive — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://costeirapalace.com.br",
      "alt": "Espaço gourmet do resort"
    },
    {
      "kind": "foto",
      "url": "https://costeirapalace.com.br/img/room-1.jpg",
      "credito": "Costeira Palace Beach Resort All Inclusive — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://costeirapalace.com.br",
      "alt": "Quarto Superior sem vista mar"
    },
    {
      "kind": "foto",
      "url": "https://costeirapalace.com.br/img/room-2.jpg",
      "credito": "Costeira Palace Beach Resort All Inclusive — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://costeirapalace.com.br",
      "alt": "Quarto Luxo com vista mar"
    }
  ],
  "nat|El Aram Imirá Beach Resort": [
    {
      "kind": "foto",
      "url": "https://aramimiraresort.com/assets/hero-resort-VduK0YXP.webp",
      "credito": "El Aram Imirá Beach Resort — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://aramimiraresort.com",
      "alt": "Resort ao entardecer na Via Costeira"
    },
    {
      "kind": "foto",
      "url": "https://aramimiraresort.com/assets/galerija_10-DxT_jGxT.webp",
      "credito": "El Aram Imirá Beach Resort — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://aramimiraresort.com",
      "alt": "Espreguiçadeiras de frente para o mar no resort"
    },
    {
      "kind": "foto",
      "url": "https://aramimiraresort.com/assets/dining-w6bPY_jk.webp",
      "credito": "El Aram Imirá Beach Resort — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://aramimiraresort.com",
      "alt": "Buffet de frente para a praia no resort"
    },
    {
      "kind": "foto",
      "url": "https://aramimiraresort.com/assets/leisure-pool-BN6osf9w.webp",
      "credito": "El Aram Imirá Beach Resort — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://aramimiraresort.com",
      "alt": "Piscinas do resort ao pôr do sol com palmeiras"
    }
  ],
  "nat|El Aram Natal Mar Hotel": [
    {
      "kind": "foto",
      "url": "https://elaramhoteis.com.br/wp-content/uploads/2024/10/banner-inicial-el-aram-natal-mar-copiar.webp",
      "credito": "El Aram Natal Mar Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://elaramhoteis.com.br/hotel/hotel-mar-natal/",
      "alt": "Banner do El Aram Natal Mar Hotel"
    },
    {
      "kind": "foto",
      "url": "https://elaramhoteis.com.br/wp-content/uploads/2024/10/gal-bar-06.webp",
      "credito": "El Aram Natal Mar Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://elaramhoteis.com.br/hotel/hotel-mar-natal/",
      "alt": "GÁL Hotel Bar do El Aram Natal Mar"
    },
    {
      "kind": "foto",
      "url": "https://elaramhoteis.com.br/wp-content/uploads/2024/10/270797149-1.jpg",
      "credito": "El Aram Natal Mar Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://elaramhoteis.com.br/hotel/hotel-mar-natal/",
      "alt": "Quarto Standard do hotel"
    },
    {
      "kind": "foto",
      "url": "https://elaramhoteis.com.br/wp-content/uploads/2024/10/5Y7A1419-CR2_DxO_DeepPRIME.webp",
      "credito": "El Aram Natal Mar Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://elaramhoteis.com.br/hotel/hotel-mar-natal/",
      "alt": "Quarto Luxo Vista Mar"
    },
    {
      "kind": "foto",
      "url": "https://elaramhoteis.com.br/wp-content/uploads/2024/10/DSC09146-scaled.jpg",
      "credito": "El Aram Natal Mar Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://elaramhoteis.com.br/hotel/hotel-mar-natal/",
      "alt": "Área externa do hotel"
    },
    {
      "kind": "foto",
      "url": "https://elaramhoteis.com.br/wp-content/uploads/2024/10/Recepcao-2025-scaled.webp",
      "credito": "El Aram Natal Mar Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://elaramhoteis.com.br/hotel/hotel-mar-natal/",
      "alt": "Recepção do hotel"
    }
  ],
  "nat|Esmeralda Praia Hotel": [
    {
      "kind": "foto",
      "url": "https://esmeraldapraiahotel.com.br/wp-content/uploads/2026/01/4galeria-dia-do-cliente-2026-jpg-1024x576.jpg",
      "credito": "Esmeralda Praia Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://esmeraldapraiahotel.com.br/hotel/",
      "alt": "Deck suspenso do hotel de frente para a Praia de Ponta Negra"
    },
    {
      "kind": "foto",
      "url": "https://esmeraldapraiahotel.com.br/wp-content/uploads/2026/10/DSC06545.jpg-1024x683.jpeg",
      "credito": "Esmeralda Praia Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://esmeraldapraiahotel.com.br/hotel/",
      "alt": "Casal no deck do hotel com vista para o mar"
    },
    {
      "kind": "foto",
      "url": "https://esmeraldapraiahotel.com.br/wp-content/uploads/2026/01/5galeria-dia-do-cliente-2026-jpg-1024x576.jpg",
      "credito": "Esmeralda Praia Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://esmeraldapraiahotel.com.br/hotel/",
      "alt": "Varanda do hotel com vista para a piscina e o mar"
    },
    {
      "kind": "foto",
      "url": "https://esmeraldapraiahotel.com.br/wp-content/uploads/2026/10/CARD-ESQUENTA-9-1024x538.jpg",
      "credito": "Esmeralda Praia Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://esmeraldapraiahotel.com.br/hotel/",
      "alt": "Família à beira da piscina do hotel"
    },
    {
      "kind": "foto",
      "url": "https://esmeraldapraiahotel.com.br/wp-content/uploads/2026/10/CARD-ESQUENTA-14-1024x538.jpg",
      "credito": "Esmeralda Praia Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://esmeraldapraiahotel.com.br/hotel/",
      "alt": "Família na varanda de quarto do hotel com vista para a praia"
    }
  ],
  "nat|Golden Tulip Natal Ponta Negra": [
    {
      "kind": "foto",
      "url": "https://www.goldentulipnatal.com.br/images/acomodacoes/standard-1.jpg",
      "credito": "Golden Tulip Natal Ponta Negra — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://goldentulipnatal.com.br",
      "alt": "Quarto Standard"
    },
    {
      "kind": "foto",
      "url": "https://www.goldentulipnatal.com.br/images/acomodacoes/superior-1.jpg",
      "credito": "Golden Tulip Natal Ponta Negra — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://goldentulipnatal.com.br",
      "alt": "Quarto Superior"
    },
    {
      "kind": "foto",
      "url": "https://www.goldentulipnatal.com.br/images/acomodacoes/luxo-1.jpg",
      "credito": "Golden Tulip Natal Ponta Negra — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://goldentulipnatal.com.br",
      "alt": "Quarto Luxo"
    },
    {
      "kind": "foto",
      "url": "https://www.goldentulipnatal.com.br/images/acomodacoes/suite-1.jpg",
      "credito": "Golden Tulip Natal Ponta Negra — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://goldentulipnatal.com.br",
      "alt": "Suíte Presidencial"
    },
    {
      "kind": "foto",
      "url": "https://www.goldentulipnatal.com.br/_image?href=%2F_astro%2Fgallery-1.BQ8byMO4.jpg&w=800&q=80&f=webp",
      "credito": "Golden Tulip Natal Ponta Negra — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://goldentulipnatal.com.br",
      "alt": "Piscina com vista para o mar"
    },
    {
      "kind": "foto",
      "url": "https://www.goldentulipnatal.com.br/_image?href=%2F_astro%2Fgallery-2.COd8ilbK.jpg&w=800&q=80&f=webp",
      "credito": "Golden Tulip Natal Ponta Negra — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://goldentulipnatal.com.br",
      "alt": "Restaurante Yuru do hotel"
    }
  ],
  "nat|Ocean Palace All Inclusive Premium": [
    {
      "alt": "Experiência resort all inclusive",
      "credito": "Ocean Palace All Inclusive Premium — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://oceanpalace.com.br",
      "kind": "foto",
      "url": "https://www.oceanpalace.com.br/storage/resort_cards/01KK9RY28Z1YTV5866PB0EDCW0.png"
    },
    {
      "alt": "Área de lazer em família",
      "credito": "Ocean Palace All Inclusive Premium — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://oceanpalace.com.br",
      "kind": "foto",
      "url": "https://www.oceanpalace.com.br/storage/resort_cards/01KK9RWZ8FKDSCZK983W69B4E2.png"
    },
    {
      "alt": "Vista na Via Costeira",
      "credito": "Ocean Palace All Inclusive Premium — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://oceanpalace.com.br",
      "kind": "foto",
      "url": "https://www.oceanpalace.com.br/storage/resort_cards/01KK9RZ6YTQZZMAD5TG6K74K6R.png"
    },
    {
      "alt": "Apartamentos",
      "credito": "Ocean Palace All Inclusive Premium — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://oceanpalace.com.br",
      "kind": "foto",
      "url": "https://www.oceanpalace.com.br/storage/acomodacoes/categorias/swiper/01KMRPF192JD2VJWX1BFG1Q871.jpg"
    },
    {
      "alt": "Suítes",
      "credito": "Ocean Palace All Inclusive Premium — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://oceanpalace.com.br",
      "kind": "foto",
      "url": "https://www.oceanpalace.com.br/storage/acomodacoes/categorias/swiper/01KMRPXAM93W5VX6JV1VF46672.jpg"
    },
    {
      "alt": "Restaurante e gastronomia",
      "credito": "Ocean Palace All Inclusive Premium — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://oceanpalace.com.br",
      "kind": "foto",
      "url": "https://www.oceanpalace.com.br/storage/all_inclusive_benefits/01KKF2DTP8YSHM7QKRGYEQRKRV.png"
    }
  ],
  "nat|Pousada Nossa Natal": [
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/c05cf9_833ada1fbf58410dbeec50dcacb89daf~mv2.jpeg/v1/fill/w_304,h_406,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Pousada%20Nossa_JPEG.jpeg",
      "credito": "Pousada Nossa Natal — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadanossa.com",
      "alt": "Pousada Nossa em Ponta Negra"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/c05cf9_1c382c6c85a94b17b2f282882e460511~mv2.jpeg/v1/fill/w_304,h_406,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/IMG_1600_JPEG.jpeg",
      "credito": "Pousada Nossa Natal — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadanossa.com",
      "alt": "Área da Pousada Nossa"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/c05cf9_ed1bc1e1248548a5a453639d741f8f7d~mv2.jpg/v1/fill/w_305,h_406,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Pousada%20Nossa_JPG.jpg",
      "credito": "Pousada Nossa Natal — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadanossa.com",
      "alt": "Pousada Nossa em Ponta Negra"
    }
  ],
  "nat|SERHS Beach Hotel (ex-Kristie Resort)": [
    {
      "kind": "foto",
      "url": "https://serhsbeach.com/wp-content/uploads/2026/07/IMG_5943_retocada-2-scaled.jpg",
      "credito": "SERHS Beach Hotel (ex-Kristie Resort) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://serhsbeach.com",
      "alt": "Área do SERHS Beach Hotel em Ponta Negra"
    },
    {
      "kind": "foto",
      "url": "https://serhsbeach.com/wp-content/uploads/2026/07/IMG_4911_retocada-scaled.jpg",
      "credito": "SERHS Beach Hotel (ex-Kristie Resort) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://serhsbeach.com",
      "alt": "Área do SERHS Beach Hotel"
    },
    {
      "kind": "foto",
      "url": "https://serhsbeach.com/wp-content/uploads/2026/07/IMG_5881_retocada2-scaled.jpg",
      "credito": "SERHS Beach Hotel (ex-Kristie Resort) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://serhsbeach.com",
      "alt": "Área do SERHS Beach Hotel"
    },
    {
      "kind": "foto",
      "url": "https://serhsbeach.com/wp-content/uploads/2026/07/IMG_6279-scaled.jpg",
      "credito": "SERHS Beach Hotel (ex-Kristie Resort) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://serhsbeach.com",
      "alt": "Área do SERHS Beach Hotel"
    },
    {
      "kind": "foto",
      "url": "https://serhsbeach.com/wp-content/uploads/2026/07/IMG_5291-HDR_retocada-2-scaled.jpg",
      "credito": "SERHS Beach Hotel (ex-Kristie Resort) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://serhsbeach.com",
      "alt": "Interior do SERHS Beach Hotel"
    },
    {
      "kind": "foto",
      "url": "https://serhsbeach.com/wp-content/uploads/2026/07/CAPA-STUDIO-TERRACO.png",
      "credito": "SERHS Beach Hotel (ex-Kristie Resort) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://serhsbeach.com",
      "alt": "Studio Terraço do hotel"
    }
  ],
  "nat|Vogal Luxury Beach Hotel & SPA": [
    {
      "kind": "foto",
      "url": "https://vogalhotel.com.br/wp-content/uploads/2018/12/foto-home-front.jpg",
      "credito": "Vogal Luxury Beach Hotel & SPA — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://vogalhotel.com.br",
      "alt": "Fachada do Vogal Luxury Beach Hotel"
    },
    {
      "kind": "foto",
      "url": "https://vogalhotel.com.br/wp-content/uploads/2022/09/capa-suite-premium-plus.jpg",
      "credito": "Vogal Luxury Beach Hotel & SPA — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://vogalhotel.com.br",
      "alt": "Suíte Premium Plus do hotel"
    },
    {
      "kind": "foto",
      "url": "https://vogalhotel.com.br/wp-content/uploads/2018/11/FCH2922Vogal18s.jpg",
      "credito": "Vogal Luxury Beach Hotel & SPA — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://vogalhotel.com.br",
      "alt": "Interior de suíte do hotel"
    },
    {
      "kind": "foto",
      "url": "https://vogalhotel.com.br/wp-content/uploads/2018/11/gal-3.jpg",
      "credito": "Vogal Luxury Beach Hotel & SPA — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://vogalhotel.com.br",
      "alt": "Área do hotel Vogal"
    },
    {
      "kind": "foto",
      "url": "https://vogalhotel.com.br/wp-content/uploads/2018/12/foto-home-rest.jpg",
      "credito": "Vogal Luxury Beach Hotel & SPA — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://vogalhotel.com.br",
      "alt": "Restaurante do hotel"
    },
    {
      "kind": "foto",
      "url": "https://vogalhotel.com.br/wp-content/uploads/2018/11/gal-1.jpg",
      "credito": "Vogal Luxury Beach Hotel & SPA — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://vogalhotel.com.br",
      "alt": "Área de lazer do hotel"
    }
  ],
  "nat|Wish Natal Resort (ex-Pestana/Prodigy)": [
    {
      "alt": "Wish Natal Resort",
      "credito": "Wish Natal Resort (ex-Pestana/Prodigy) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://grupowish.com",
      "kind": "foto",
      "url": "https://irp.cdn-website.com/f78219b8/dms3rep/multi/opt/mobile-wnatal-5d809932-1920w.png"
    },
    {
      "alt": "Resort à beira-mar",
      "credito": "Wish Natal Resort (ex-Pestana/Prodigy) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://grupowish.com",
      "kind": "foto",
      "url": "https://irp.cdn-website.com/f78219b8/dms3rep/multi/opt/banner-wnatal-9011448c-2304w.png"
    },
    {
      "alt": "Férias de verão no resort",
      "credito": "Wish Natal Resort (ex-Pestana/Prodigy) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://grupowish.com",
      "kind": "foto",
      "url": "https://irp.cdn-website.com/f78219b8/dms3rep/multi/opt/ferias-de-ver%C3%A3o-wnatal-banner-mobile-1920w.png"
    }
  ],
  "baia-formosa|Arandu Sagi Inn": [
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/980f9d_0a1dde329f6347549ae9e545a52f6997~mv2.jpg",
      "credito": "Arandu Sagi Inn — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://arandusagi.com.br",
      "alt": "Vista do Arandu Sagi Inn"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/980f9d_1a18fc6cb0384cc3aca21a3f7b4977df~mv2.jpg",
      "credito": "Arandu Sagi Inn — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://arandusagi.com.br",
      "alt": "Área externa do Arandu Sagi Inn"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/980f9d_36442a58b3cb44ea974d9aae24257412~mv2.jpg",
      "credito": "Arandu Sagi Inn — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://arandusagi.com.br",
      "alt": "Ambiente do Arandu Sagi Inn"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/980f9d_37ea6298cf0e4635934da8e5dd412c4a~mv2.jpg",
      "credito": "Arandu Sagi Inn — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://arandusagi.com.br",
      "alt": "Suíte 6 do Arandu Sagi Inn"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/980f9d_4dad02d3cd3c4861b479ba93defa4a0e~mv2.jpg",
      "credito": "Arandu Sagi Inn — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://arandusagi.com.br",
      "alt": "Interior do Arandu Sagi Inn"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/980f9d_d05fdd0041754f7fb6129eb605aa0ccb~mv2.jpg",
      "credito": "Arandu Sagi Inn — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://arandusagi.com.br",
      "alt": "Piscina do Arandu Sagi Inn"
    }
  ],
  "baia-formosa|Chalemar Hotel Pousada": [
    {
      "kind": "foto",
      "url": "https://chalemar.com.br/wp-content/uploads/2023/10/chelemar24.webp",
      "credito": "Chalemar Hotel Pousada — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://chalemar.com.br",
      "alt": "Vista do Chalemar Hotel de frente para o mar"
    },
    {
      "kind": "foto",
      "url": "https://chalemar.com.br/wp-content/uploads/2023/10/chelemar15.webp",
      "credito": "Chalemar Hotel Pousada — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://chalemar.com.br",
      "alt": "Área externa do Chalemar Hotel"
    },
    {
      "kind": "foto",
      "url": "https://chalemar.com.br/wp-content/uploads/2023/10/chelemar46.webp",
      "credito": "Chalemar Hotel Pousada — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://chalemar.com.br",
      "alt": "Chalés do Chalemar entre coqueiros"
    },
    {
      "kind": "foto",
      "url": "https://chalemar.com.br/wp-content/uploads/2023/10/hotel-img-768x511.jpg",
      "credito": "Chalemar Hotel Pousada — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://chalemar.com.br",
      "alt": "Fachada e jardim do Chalemar Hotel"
    },
    {
      "kind": "foto",
      "url": "https://chalemar.com.br/wp-content/uploads/2023/10/chelemar16.webp",
      "credito": "Chalemar Hotel Pousada — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://chalemar.com.br",
      "alt": "Piscina do Chalemar Hotel"
    },
    {
      "kind": "foto",
      "url": "https://chalemar.com.br/wp-content/uploads/2023/10/restaurante.webp",
      "credito": "Chalemar Hotel Pousada — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://chalemar.com.br",
      "alt": "Restaurante do Chalemar Hotel"
    }
  ],
  "baia-formosa|Pousada La Bonita": [
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/cea73647/dms3rep/multi/12_PAT0011B.jpg",
      "credito": "Pousada La Bonita — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadalabonita.com",
      "alt": "Vista panorâmica da Pousada La Bonita"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/cea73647/dms3rep/multi/IMG_7200.jpg",
      "credito": "Pousada La Bonita — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadalabonita.com",
      "alt": "Área externa da Pousada La Bonita"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/cea73647/dms3rep/multi/Quartos+Simples+Exterior.jpg",
      "credito": "Pousada La Bonita — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadalabonita.com",
      "alt": "Exterior dos quartos da Pousada La Bonita"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/cea73647/dms3rep/multi/SuiteMasterExteriores.jpg",
      "credito": "Pousada La Bonita — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadalabonita.com",
      "alt": "Exterior da suíte master da Pousada La Bonita"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/cea73647/dms3rep/multi/SuiteStandardRede9.jpg",
      "credito": "Pousada La Bonita — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadalabonita.com",
      "alt": "Suíte standard com rede da Pousada La Bonita"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/cea73647/dms3rep/multi/Cafe-DaManha-2.webp",
      "credito": "Pousada La Bonita — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadalabonita.com",
      "alt": "Café da manhã da Pousada La Bonita"
    }
  ],
  "baia-formosa|Pousada Sabambugi": [
    {
      "kind": "foto",
      "url": "https://sabambugi.com.br/images/image1.jpg",
      "credito": "Pousada Sabambugi — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://sabambugi.com.br",
      "alt": "Vista da Pousada Sabambugi"
    },
    {
      "kind": "foto",
      "url": "https://sabambugi.com.br/images/gPhotoLarge/gSede_11_lg.jpg",
      "credito": "Pousada Sabambugi — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://sabambugi.com.br",
      "alt": "Sede da Pousada Sabambugi"
    },
    {
      "kind": "foto",
      "url": "https://sabambugi.com.br/images/gPhotoLarge/gRefugio_9_lg.jpg",
      "credito": "Pousada Sabambugi — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://sabambugi.com.br",
      "alt": "Bangalô Refúgio da Pousada Sabambugi"
    },
    {
      "kind": "foto",
      "url": "https://sabambugi.com.br/images/gPhotoLarge/016.jpg",
      "credito": "Pousada Sabambugi — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://sabambugi.com.br",
      "alt": "Área externa da Pousada Sabambugi"
    },
    {
      "kind": "foto",
      "url": "https://sabambugi.com.br/images/maine_camaCenter.jpg",
      "credito": "Pousada Sabambugi — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://sabambugi.com.br",
      "alt": "Quarto da Pousada Sabambugi"
    },
    {
      "kind": "foto",
      "url": "https://sabambugi.com.br/images/gPhotoLarge/gLower_4_lg.jpg",
      "credito": "Pousada Sabambugi — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://sabambugi.com.br",
      "alt": "Jardim da Pousada Sabambugi"
    }
  ],
  "baia-formosa|Pousada Sagi Iti": [
    {
      "kind": "foto",
      "url": "https://pousadasagiiti.com.br/wp-content/uploads/2024/07/1-2.png",
      "credito": "Pousada Sagi Iti — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadasagiiti.com.br",
      "alt": "Vista da Pousada Sagi Iti"
    },
    {
      "kind": "foto",
      "url": "https://pousadasagiiti.com.br/wp-content/uploads/2024/07/2.png",
      "credito": "Pousada Sagi Iti — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadasagiiti.com.br",
      "alt": "Área externa da Pousada Sagi Iti"
    },
    {
      "kind": "foto",
      "url": "https://pousadasagiiti.com.br/wp-content/uploads/2024/07/Piscina_.png",
      "credito": "Pousada Sagi Iti — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadasagiiti.com.br",
      "alt": "Piscina da Pousada Sagi Iti"
    },
    {
      "kind": "foto",
      "url": "https://pousadasagiiti.com.br/wp-content/uploads/2024/07/Suite-master-1.png",
      "credito": "Pousada Sagi Iti — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadasagiiti.com.br",
      "alt": "Suíte master da Pousada Sagi Iti"
    },
    {
      "kind": "foto",
      "url": "https://pousadasagiiti.com.br/wp-content/uploads/2024/07/casal.png",
      "credito": "Pousada Sagi Iti — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadasagiiti.com.br",
      "alt": "Quarto de casal da Pousada Sagi Iti"
    },
    {
      "kind": "foto",
      "url": "https://pousadasagiiti.com.br/wp-content/uploads/2024/07/praia.png",
      "credito": "Pousada Sagi Iti — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadasagiiti.com.br",
      "alt": "Praia do Sagi em frente à pousada"
    }
  ],
  "barra-do-cunhau|Barravilha Chalés": [
    {
      "kind": "foto",
      "url": "https://barravilha.com.br/wp-content/uploads/2023/08/Barra-do-Cunhau-Barravilha-Chales-em-Canguaretama-RN-Home.jpg",
      "credito": "Barravilha Chalés — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://barravilha.com.br",
      "alt": "Vista dos Barravilha Chalés em Barra do Cunhaú"
    },
    {
      "kind": "foto",
      "url": "https://barravilha.com.br/wp-content/uploads/2021/01/Banner-casa-em-barra-do-cunhau-Barravilha-Chales-Canguaretama-RN-21.jpg",
      "credito": "Barravilha Chalés — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://barravilha.com.br",
      "alt": "Casa dos Barravilha Chalés"
    },
    {
      "kind": "foto",
      "url": "https://barravilha.com.br/wp-content/uploads/2023/08/Chale-para-casal-Barravilha-Chales-Canguaretama-RN-Home.jpeg",
      "credito": "Barravilha Chalés — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://barravilha.com.br",
      "alt": "Chalé para casal do Barravilha"
    },
    {
      "kind": "foto",
      "url": "https://barravilha.com.br/wp-content/uploads/2023/08/Chale-para-familia-grande-Barravilha-Chales-Canguaretama-RN-Home.jpeg",
      "credito": "Barravilha Chalés — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://barravilha.com.br",
      "alt": "Chalé família grande do Barravilha"
    },
    {
      "kind": "foto",
      "url": "https://barravilha.com.br/wp-content/uploads/2023/08/Chale-para-familia-pequena-Barravilha-Chales-Canguaretama-RN-Home.jpeg",
      "credito": "Barravilha Chalés — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://barravilha.com.br",
      "alt": "Chalé família pequena do Barravilha"
    },
    {
      "kind": "foto",
      "url": "https://barravilha.com.br/wp-content/uploads/2023/08/Quem-Somos-Barravilha-Chales-em-Canguaretama-RN-Home.jpg",
      "credito": "Barravilha Chalés — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://barravilha.com.br",
      "alt": "Área externa dos Barravilha Chalés"
    }
  ],
  "barra-do-cunhau|Filho do Vento Kite & Lodge": [
    {
      "kind": "foto",
      "url": "https://filhodovento.com.br/wp-content/uploads/cover-home-fdv-scaled.jpg",
      "credito": "Filho do Vento Kite & Lodge — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://filhodovento.com.br",
      "alt": "Vista do Filho do Vento Kite & Lodge de frente para o mar"
    },
    {
      "kind": "foto",
      "url": "https://filhodovento.com.br/wp-content/uploads/filho-do-vento-room-deluxe-gallery-6.jpg",
      "credito": "Filho do Vento Kite & Lodge — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://filhodovento.com.br",
      "alt": "Quarto deluxe do Filho do Vento"
    },
    {
      "kind": "foto",
      "url": "https://filhodovento.com.br/wp-content/uploads/filho-do-vento-room-deluxe-gallery-9.jpg",
      "credito": "Filho do Vento Kite & Lodge — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://filhodovento.com.br",
      "alt": "Interior de quarto do Filho do Vento"
    },
    {
      "kind": "foto",
      "url": "https://filhodovento.com.br/wp-content/uploads/filho-do-vento-room-deluxe-superior-photo-1.jpg",
      "credito": "Filho do Vento Kite & Lodge — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://filhodovento.com.br",
      "alt": "Suíte deluxe superior do Filho do Vento"
    },
    {
      "kind": "foto",
      "url": "https://filhodovento.com.br/wp-content/uploads/elementor/thumbs/filho-do-vento-dinings-qigkrrfubuiyhxgci35p5bez2ax3mkpcjae9glnt0g.jpg",
      "credito": "Filho do Vento Kite & Lodge — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://filhodovento.com.br",
      "alt": "Área de refeições do Filho do Vento"
    },
    {
      "kind": "foto",
      "url": "https://filhodovento.com.br/wp-content/uploads/elementor/thumbs/filho-do-vento-photo-9-qignrkjg6s3w3uutz6s9mm17u9jngtp1ow2403t9cw.jpg",
      "credito": "Filho do Vento Kite & Lodge — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://filhodovento.com.br",
      "alt": "Área externa do Filho do Vento"
    }
  ],
  "barra-do-cunhau|Pousada Nova Holanda": [
    {
      "kind": "foto",
      "url": "https://pousadanovaholanda.com/uploads/e740a202bcb452fc.webp",
      "credito": "Pousada Nova Holanda — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadanovaholanda.com",
      "alt": "Pousada Nova Holanda em Barra do Cunhaú"
    }
  ],
  "barra-do-cunhau|Pousada Vila da Barra": [
    {
      "kind": "foto",
      "url": "https://pousadaviladabarra.files.wordpress.com/2016/06/visual-da-praia-2.jpg",
      "credito": "Pousada Vila da Barra — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadaviladabarra.wordpress.com",
      "alt": "Visual da praia em frente à Pousada Vila da Barra"
    }
  ],
  "mar|Pousada Mirante do Zumbi": [
    {
      "alt": "Entrada da pousada",
      "credito": "Pousada Mirante do Zumbi — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://mirantedezumbi.blogspot.com",
      "kind": "foto",
      "url": "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhiUF8tQp40MvOYuXCO-GdpOJnPbM89HUbnQcFWalKBqao1IXOla7DPUc_fQC25fc9WBP04MnmQDg2KF10pxH7aXnb29aAflAqTbVV9VfaXEbCSRZJGQEYkR3eahPaBj9JSSeRuDqdk8oNj/s320/20170816_193909_LLS.jpg"
    },
    {
      "alt": "Área externa sossegada da pousada",
      "credito": "Pousada Mirante do Zumbi — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://mirantedezumbi.blogspot.com",
      "kind": "foto",
      "url": "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiqf5thS1qqqWKFkBPlMFAT2dISTkyD93wny3O2yCSHZcE9xQLR0tBudjNpCbBlLvSbvDsSPHoQc3zrXxBWAGFucJvwIQzG5bZzHqVy8OO7ZFhVqR_7YV-O5gQ2f-ZSjpPNjP5_ukaKI64_/s1600/Jan+e+Fev+2015+(114).jpg"
    },
    {
      "alt": "Apartamento da pousada",
      "credito": "Pousada Mirante do Zumbi — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://mirantedezumbi.blogspot.com",
      "kind": "foto",
      "url": "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjU8Pz3AxT4Q2pesi4158YuNutvRLD1fFo6KXcSKJTISZRQpAerbAaspcaqiSlpWgJzkTM-LoHs6UHNeZPcGLep2_jM2-OLqQrEQXz6sLVHvqMkc_pJrccG0KV9IRSyc9KMoiYeujPZkd8V/s1600/zumbi-023.jpg"
    },
    {
      "alt": "Apartamento em outro ângulo",
      "credito": "Pousada Mirante do Zumbi — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://mirantedezumbi.blogspot.com",
      "kind": "foto",
      "url": "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgqYH2tSw_UbgGM9Ue0SkU_QzJZxscuC3ze9pFbWRw8ymc6Kpesbu0cskDOIhE0qu2CNt8ij_155uvjl4HahyVQl0331CBRV3jOBq3TYTbLuIC0wvvVPL4BP2PsenI8-4f5H-t43tZsE0no/s1600/zumbi-071.jpg"
    },
    {
      "alt": "Sacada com rede e vista",
      "credito": "Pousada Mirante do Zumbi — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://mirantedezumbi.blogspot.com",
      "kind": "foto",
      "url": "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgx0LHMlfnR28xKgLIsbwy1gxkTJCiW8LO-TcHaCHuT7GGB9HTsC-_wzdZJyoG-998jFT8SsuGmsGpWJ6IB57tazpFZb-c-ebtwQh7_7KGOg2303FPIK3kwnJcHQDbt0-nIblodUbktI2OC/s1600/Sacada+uma+rede+II.jpg"
    },
    {
      "alt": "Sacada dos apartamentos com vista para o mar",
      "credito": "Pousada Mirante do Zumbi — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://mirantedezumbi.blogspot.com",
      "kind": "foto",
      "url": "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhxDnmZb8Z-d7KirUZs4x-6soOo-vBxbCUbU3BtZamuStkoRFqD9OUxGsXgdRUXTfOaqAsqrNAAh_C1c5TTbwANh8i-SpjamwNu8SnK6iMKF6RAUbTsLGeL-1AMQJJganJgqijdrWUuHp-Z/s1600/zumbi-030.jpg"
    }
  ],
  "mos|Garbos Trade Hotel": [
    {
      "kind": "foto",
      "url": "https://hotelgarbos.com.br/images/hotel-fachada.jpg",
      "credito": "Garbos Trade Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.hotelgarbos.com.br/",
      "alt": "Fachada do Garbos Trade Hotel"
    },
    {
      "kind": "foto",
      "url": "https://hotelgarbos.com.br/images/piscina-noite.png",
      "credito": "Garbos Trade Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.hotelgarbos.com.br/",
      "alt": "Piscina do Garbos Trade Hotel à noite"
    },
    {
      "kind": "foto",
      "url": "https://hotelgarbos.com.br/images/quarto-suite-master.jpg",
      "credito": "Garbos Trade Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.hotelgarbos.com.br/",
      "alt": "Suíte master do Garbos Trade Hotel"
    },
    {
      "kind": "foto",
      "url": "https://hotelgarbos.com.br/images/restaurante.jpg",
      "credito": "Garbos Trade Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.hotelgarbos.com.br/",
      "alt": "Restaurante do Garbos Trade Hotel"
    }
  ],
  "mos|Hotel Terra do Sal": [
    {
      "kind": "foto",
      "url": "https://hotelterradosal.com.br/image/hotel-2026/fachada-aerea.webp",
      "credito": "Hotel Terra do Sal — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hotelterradosal.com.br/",
      "alt": "Fachada aérea do Hotel Terra do Sal"
    },
    {
      "kind": "foto",
      "url": "https://hotelterradosal.com.br/image/hotel-2026/fachada-entardecer.webp",
      "credito": "Hotel Terra do Sal — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hotelterradosal.com.br/",
      "alt": "Fachada do Hotel Terra do Sal ao entardecer"
    },
    {
      "kind": "foto",
      "url": "https://hotelterradosal.com.br/image/hotel-2026/quarto-madeira.webp",
      "credito": "Hotel Terra do Sal — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hotelterradosal.com.br/",
      "alt": "Quarto do Hotel Terra do Sal"
    },
    {
      "kind": "foto",
      "url": "https://hotelterradosal.com.br/image/hotel-2026/quarto-cinza.webp",
      "credito": "Hotel Terra do Sal — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hotelterradosal.com.br/",
      "alt": "Quarto do Hotel Terra do Sal"
    },
    {
      "kind": "foto",
      "url": "https://hotelterradosal.com.br/image/hotel-2026/restaurante.webp",
      "credito": "Hotel Terra do Sal — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hotelterradosal.com.br/",
      "alt": "Restaurante do Hotel Terra do Sal"
    },
    {
      "kind": "foto",
      "url": "https://hotelterradosal.com.br/image/hotel-2026/recepcao.webp",
      "credito": "Hotel Terra do Sal — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hotelterradosal.com.br/",
      "alt": "Recepção do Hotel Terra do Sal"
    }
  ],
  "mos|Hotel Thermas": [
    {
      "kind": "foto",
      "url": "https://www.hotelthermas.com.br/manus-storage/vista-hotel_a26c959e.webp",
      "credito": "Hotel Thermas — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.hotelthermas.com.br/",
      "alt": "Vista do Hotel Thermas"
    },
    {
      "kind": "foto",
      "url": "https://www.hotelthermas.com.br/manus-storage/hero-noturno_14b67e58.webp",
      "credito": "Hotel Thermas — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.hotelthermas.com.br/",
      "alt": "Hotel Thermas à noite"
    },
    {
      "kind": "foto",
      "url": "https://www.hotelthermas.com.br/manus-storage/parque_df038c9f.webp",
      "credito": "Hotel Thermas — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.hotelthermas.com.br/",
      "alt": "Parque aquático do Hotel Thermas"
    },
    {
      "kind": "foto",
      "url": "https://www.hotelthermas.com.br/manus-storage/quarto_edbbab2f.webp",
      "credito": "Hotel Thermas — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.hotelthermas.com.br/",
      "alt": "Quarto do Hotel Thermas"
    },
    {
      "kind": "foto",
      "url": "https://www.hotelthermas.com.br/manus-storage/termal-noite_ea1baa29.webp",
      "credito": "Hotel Thermas — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.hotelthermas.com.br/",
      "alt": "Piscina termal à noite"
    },
    {
      "kind": "foto",
      "url": "https://www.hotelthermas.com.br/manus-storage/cascata_baf7053d.webp",
      "credito": "Hotel Thermas — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.hotelthermas.com.br/",
      "alt": "Cascata do parque aquático"
    }
  ],
  "mos|Hotel VillaOeste": [
    {
      "kind": "foto",
      "url": "https://villaoeste.com.br/wp-content/uploads/2026/10/IMG_4119.JPG-compressed.webp",
      "credito": "Hotel VillaOeste — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://villaoeste.com.br/",
      "alt": "Hotel VillaOeste em Mossoró"
    },
    {
      "kind": "foto",
      "url": "https://villaoeste.com.br/wp-content/uploads/2026/10/IMG_4117.JPG-compressed.webp",
      "credito": "Hotel VillaOeste — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://villaoeste.com.br/",
      "alt": "Hotel VillaOeste"
    },
    {
      "kind": "foto",
      "url": "https://villaoeste.com.br/wp-content/uploads/2026/10/YUR02589-compressed.webp",
      "credito": "Hotel VillaOeste — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://villaoeste.com.br/",
      "alt": "Hotel VillaOeste"
    },
    {
      "kind": "foto",
      "url": "https://villaoeste.com.br/wp-content/uploads/2026/10/YUR02532-compressed.webp",
      "credito": "Hotel VillaOeste — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://villaoeste.com.br/",
      "alt": "Hotel VillaOeste"
    },
    {
      "kind": "foto",
      "url": "https://villaoeste.com.br/wp-content/uploads/2026/10/MG_6580-compressed.webp",
      "credito": "Hotel VillaOeste — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://villaoeste.com.br/",
      "alt": "Hotel VillaOeste"
    },
    {
      "kind": "foto",
      "url": "https://villaoeste.com.br/wp-content/uploads/2026/10/DSCF0367-compressed.webp",
      "credito": "Hotel VillaOeste — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://villaoeste.com.br/",
      "alt": "Hotel VillaOeste"
    }
  ],
  "mos|Vitória Palace Hotel": [
    {
      "kind": "foto",
      "url": "https://vitoriapalacehotel.com.br/wp-content/uploads/2023/09/IMG_3509.jpg",
      "credito": "Vitória Palace Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.vitoriapalacehotel.com.br/",
      "alt": "Vitória Palace Hotel em Mossoró"
    },
    {
      "kind": "foto",
      "url": "https://vitoriapalacehotel.com.br/wp-content/uploads/2023/09/IMG_3540.jpg",
      "credito": "Vitória Palace Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.vitoriapalacehotel.com.br/",
      "alt": "Vitória Palace Hotel"
    },
    {
      "kind": "foto",
      "url": "https://vitoriapalacehotel.com.br/wp-content/uploads/2023/09/IMG_3569.jpg",
      "credito": "Vitória Palace Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.vitoriapalacehotel.com.br/",
      "alt": "Vitória Palace Hotel"
    },
    {
      "kind": "foto",
      "url": "https://vitoriapalacehotel.com.br/wp-content/uploads/2023/09/IMG_3599.jpg",
      "credito": "Vitória Palace Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.vitoriapalacehotel.com.br/",
      "alt": "Vitória Palace Hotel"
    },
    {
      "kind": "foto",
      "url": "https://vitoriapalacehotel.com.br/wp-content/uploads/2026/09/slide-01o.jpg",
      "credito": "Vitória Palace Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.vitoriapalacehotel.com.br/",
      "alt": "Vitória Palace Hotel"
    }
  ],
  "mos|ibis Mossoró": [
    {
      "kind": "foto",
      "url": "https://m.ahstatic.com/is/image/accorhotels/HCM_P_6775774:4by3?$1024_768$",
      "credito": "ibis Mossoró — site oficial Accor",
      "fonte": "Site oficial",
      "fonteUrl": "https://all.accor.com/lien_externe.svlt?goto=fiche_hotel&code_hotel=6517&merchantid=seo-maps-BR-6517&sourceid=aw-cen",
      "alt": "ibis Mossoró"
    },
    {
      "kind": "foto",
      "url": "https://m.ahstatic.com/is/image/accorhotels/HCM_P_2054470:4by3?$1024_768$",
      "credito": "ibis Mossoró — site oficial Accor",
      "fonte": "Site oficial",
      "fonteUrl": "https://all.accor.com/lien_externe.svlt?goto=fiche_hotel&code_hotel=6517&merchantid=seo-maps-BR-6517&sourceid=aw-cen",
      "alt": "ibis Mossoró"
    },
    {
      "kind": "foto",
      "url": "https://m.ahstatic.com/is/image/accorhotels/HCM_P_4405067:4by3?$1024_768$",
      "credito": "ibis Mossoró — site oficial Accor",
      "fonte": "Site oficial",
      "fonteUrl": "https://all.accor.com/lien_externe.svlt?goto=fiche_hotel&code_hotel=6517&merchantid=seo-maps-BR-6517&sourceid=aw-cen",
      "alt": "ibis Mossoró"
    },
    {
      "kind": "foto",
      "url": "https://m.ahstatic.com/is/image/accorhotels/HCM_P_1614982:4by3?$1024_768$",
      "credito": "ibis Mossoró — site oficial Accor",
      "fonte": "Site oficial",
      "fonteUrl": "https://all.accor.com/lien_externe.svlt?goto=fiche_hotel&code_hotel=6517&merchantid=seo-maps-BR-6517&sourceid=aw-cen",
      "alt": "ibis Mossoró"
    }
  ],
  "mrg|Salinas Maragogi": [
    {
      "alt": "Vista aérea do complexo de piscinas do Salinas Maragogi",
      "credito": "Salinas Maragogi — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.salinas.com.br/pt/maragogi",
      "kind": "foto",
      "url": "https://www.salinas.com.br/_astro/resortImageMain.Cp9YWLDO_gFB5F.webp"
    },
    {
      "alt": "Camas de praia em frente ao resort",
      "credito": "Salinas Maragogi — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.salinas.com.br/pt/maragogi",
      "kind": "foto",
      "url": "https://www.salinas.com.br/_astro/resortImageSmall01.B6xRimyD_2igzCe.webp"
    },
    {
      "alt": "Vista aérea do resort com piscinas e prédios de telhado vermelho",
      "credito": "Salinas Maragogi — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.salinas.com.br/pt/maragogi",
      "kind": "foto",
      "url": "https://www.salinas.com.br/_astro/resortImageSmall02.Cg1gtTBl_ZphcKP.webp"
    },
    {
      "alt": "Parque aquático com toboáguas do resort",
      "credito": "Salinas Maragogi — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.salinas.com.br/pt/maragogi",
      "kind": "foto",
      "url": "https://www.salinas.com.br/_astro/resortImageSmall03.C7BAmdVh_ZoGd9G.webp"
    },
    {
      "alt": "Vista de cima do complexo de piscinas do resort",
      "credito": "Salinas Maragogi — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.salinas.com.br/pt/maragogi",
      "kind": "foto",
      "url": "https://www.salinas.com.br/_astro/05-img.DTRuw2FA_1igfCY.webp"
    },
    {
      "alt": "Vista aérea do resort cercado por vegetação e pelo rio",
      "credito": "Salinas Maragogi — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.salinas.com.br/pt/maragogi",
      "kind": "foto",
      "url": "https://www.salinas.com.br/_astro/01-img.b6_imbCW_Z2toerS.webp"
    }
  ],
  "fln|Costão do Santinho Resort All Inclusive": [
    {
      "alt": "Piscinas do Costão do Santinho Resort",
      "credito": "Costão do Santinho Resort All Inclusive — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.costao.com.br/en/info/structure",
      "kind": "foto",
      "url": "https://www.costao.com.br/_next/image?url=https%3A%2F%2Fcms.costao.com.br%2Fassets%2F01b11fc3-4bce-4ebb-964e-163e95be7737&w=3840&q=75"
    },
    {
      "alt": "Piscina do resort",
      "credito": "Costão do Santinho Resort All Inclusive — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.costao.com.br/en/info/structure",
      "kind": "foto",
      "url": "https://www.costao.com.br/_next/image?url=https%3A%2F%2Fcms.costao.com.br%2Fassets%2F3bac1cab-29ea-4d68-a3c0-c2e985209de6&w=3840&q=75"
    },
    {
      "alt": "Área de piscinas do resort",
      "credito": "Costão do Santinho Resort All Inclusive — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.costao.com.br/en/info/structure",
      "kind": "foto",
      "url": "https://www.costao.com.br/_next/image?url=https%3A%2F%2Fcms.costao.com.br%2Fassets%2Fe58a52eb-d2c1-4df9-8bfa-89fdabe740f8&w=3840&q=75"
    },
    {
      "alt": "Piscina com vista para o mar",
      "credito": "Costão do Santinho Resort All Inclusive — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.costao.com.br/en/info/structure",
      "kind": "foto",
      "url": "https://www.costao.com.br/_next/image?url=https%3A%2F%2Fcms.costao.com.br%2Fassets%2F7e67d008-9c17-4bb8-8614-309f0069b681&w=3840&q=75"
    },
    {
      "alt": "Parque aquático infantil do resort",
      "credito": "Costão do Santinho Resort All Inclusive — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.costao.com.br/en/info/structure",
      "kind": "foto",
      "url": "https://www.costao.com.br/_next/image?url=https%3A%2F%2Fcms.costao.com.br%2Fassets%2Fbe768fcb-7ee3-46ac-bc30-1fe28ae3ae87&w=3840&q=75"
    },
    {
      "alt": "Lounge com vista para o mar em frente ao Hotel Internacional",
      "credito": "Costão do Santinho Resort All Inclusive — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.costao.com.br/en/info/structure",
      "kind": "foto",
      "url": "https://www.costao.com.br/_next/image?url=https%3A%2F%2Fcms.costao.com.br%2Fassets%2Fe4e85363-4a81-40e2-acf8-3a63bf82b0bb&w=3840&q=75"
    }
  ],
  "foz|Mabu Thermas Grand Resort": [
    {
      "alt": "Piscina",
      "credito": "Mabu Thermas Grand Resort — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.hoteismabu.com.br",
      "kind": "foto",
      "url": "https://irp.cdn-website.com/0715b05b/dms3rep/multi/opt/890c80f1834e0b4a4f738a7c66e5e9fabe3f1512-4e2d7c4c-674h.jpg"
    }
  ],
  "foz|Tarobá Hotel": [
    {
      "alt": "Fachada do Tarobá Hotel em Foz do Iguaçu",
      "credito": "Tarobá Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.hoteltarobafoz.com.br/estrutura-e-servicos-do-hotel/",
      "kind": "foto",
      "url": "https://www.hoteltarobafoz.com.br/wp-content/uploads/2025/03/IMG_5340-6-scaled.jpg"
    },
    {
      "alt": "Playground e área de jogos infantil do hotel",
      "credito": "Tarobá Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.hoteltarobafoz.com.br/galeria-de-fotos-taroba-hotel/",
      "kind": "foto",
      "url": "https://www.hoteltarobafoz.com.br/wp-content/uploads/2025/01/playground-com-escorregador-e-sinuca-para-criancas-no-hotel-148861.webp"
    }
  ],
  "mco|Hotel Brisa Praia": [
    {
      "alt": "Vista do hotel",
      "credito": "Hotel Brisa Praia — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://brisapraia.com.br",
      "kind": "foto",
      "url": "https://irp.cdn-website.com/ba5c6d98/dms3rep/multi/opt/Brisa+Praia+%285%29-cd906fad-1920w.png"
    },
    {
      "alt": "Vista do hotel",
      "credito": "Hotel Brisa Praia — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://brisapraia.com.br",
      "kind": "foto",
      "url": "https://irp.cdn-website.com/ba5c6d98/dms3rep/multi/opt/Brisa+Praia+%284%29-96cdc8dc-1920w.png"
    },
    {
      "alt": "Vista do hotel",
      "credito": "Hotel Brisa Praia — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://brisapraia.com.br",
      "kind": "foto",
      "url": "https://irp.cdn-website.com/ba5c6d98/dms3rep/multi/opt/Brisa+Praia+%288%29-14801f75-1920w.png"
    },
    {
      "alt": "Vista do hotel",
      "credito": "Hotel Brisa Praia — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://brisapraia.com.br",
      "kind": "foto",
      "url": "https://irp.cdn-website.com/ba5c6d98/dms3rep/multi/opt/Brisa+Praia+%283%29-6cdef1c5-1920w.png"
    }
  ],
  "mco|Jatiúca Hotel & Resort": [
    {
      "alt": "Piscinas — vista aérea",
      "credito": "Jatiúca Hotel & Resort — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hoteljatiuca.com.br",
      "kind": "foto",
      "url": "https://www.hoteljatiuca.com.br/_next/image?url=%2Fmedia%2Fhome%2Fpiscinas-aerea.webp&w=3840&q=75&dpl=dpl_EuNQzSUy9PRmzLndbrpMuxnd7yoE"
    },
    {
      "alt": "Vista aérea do resort",
      "credito": "Jatiúca Hotel & Resort — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hoteljatiuca.com.br",
      "kind": "foto",
      "url": "https://www.hoteljatiuca.com.br/_next/image?url=%2Fmedia%2Fhome%2Faereas-drone-02-hi.webp&w=3840&q=75&dpl=dpl_EuNQzSUy9PRmzLndbrpMuxnd7yoE"
    },
    {
      "alt": "Restaurante Canoas",
      "credito": "Jatiúca Hotel & Resort — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hoteljatiuca.com.br",
      "kind": "foto",
      "url": "https://www.hoteljatiuca.com.br/_next/image?url=%2Fmedia%2Fhome%2Fmeia-pensao-volte.webp&w=3840&q=75&dpl=dpl_EuNQzSUy9PRmzLndbrpMuxnd7yoE"
    },
    {
      "alt": "Gastronomia",
      "credito": "Jatiúca Hotel & Resort — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hoteljatiuca.com.br",
      "kind": "foto",
      "url": "https://www.hoteljatiuca.com.br/_next/image?url=%2Fmedia%2Fhome%2Fgastronomia-mesa.webp&w=3840&q=75&dpl=dpl_EuNQzSUy9PRmzLndbrpMuxnd7yoE"
    },
    {
      "alt": "Restaurante de parrilla",
      "credito": "Jatiúca Hotel & Resort — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hoteljatiuca.com.br",
      "kind": "foto",
      "url": "https://www.hoteljatiuca.com.br/_next/image?url=%2Fmedia%2Fhome%2Fveni-parrilla.webp&w=3840&q=75&dpl=dpl_EuNQzSUy9PRmzLndbrpMuxnd7yoE"
    },
    {
      "alt": "Café da manhã",
      "credito": "Jatiúca Hotel & Resort — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hoteljatiuca.com.br",
      "kind": "foto",
      "url": "https://www.hoteljatiuca.com.br/_next/image?url=%2Fmedia%2Fhome%2Fpaes.webp&w=3840&q=75&dpl=dpl_EuNQzSUy9PRmzLndbrpMuxnd7yoE"
    }
  ],
  "nor|Pousada Maravilha": [
    {
      "alt": "Restaurante Maravilha",
      "credito": "Pousada Maravilha — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadamaravilha.com.br",
      "kind": "foto",
      "url": "https://irp.cdn-website.com/8cacd0f8/dms3rep/multi/opt/maravilhagastronomia-2-1920w.jpg"
    },
    {
      "alt": "Espaço Wellness e terapias da pousada",
      "credito": "Pousada Maravilha — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadamaravilha.com.br",
      "kind": "foto",
      "url": "https://irp.cdn-website.com/8cacd0f8/dms3rep/multi/opt/massoterapia-134-1920w.jpg"
    },
    {
      "alt": "Piscina de borda infinita com deck e vista para o mar",
      "credito": "Pousada Maravilha — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadamaravilha.com.br",
      "kind": "foto",
      "url": "https://irp.cdn-website.com/8cacd0f8/dms3rep/multi/opt/Design+sem+nome+%282%29-822e91ce-1920w.jpg"
    },
    {
      "alt": "Espreguiçadeiras à beira da piscina com vista para o mar",
      "credito": "Pousada Maravilha — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadamaravilha.com.br",
      "kind": "foto",
      "url": "https://irp.cdn-website.com/8cacd0f8/dms3rep/multi/opt/Design+sem+nome-40405a66-1920w.jpg"
    },
    {
      "alt": "Lounge com vista para a piscina de borda infinita e o mar",
      "credito": "Pousada Maravilha — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadamaravilha.com.br",
      "kind": "foto",
      "url": "https://irp.cdn-website.com/8cacd0f8/dms3rep/multi/opt/vista+piscina+aquecida-1920w.jpg"
    },
    {
      "alt": "Espreguiçadeiras junto à piscina com vista para o mar",
      "credito": "Pousada Maravilha — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadamaravilha.com.br",
      "kind": "foto",
      "url": "https://irp.cdn-website.com/8cacd0f8/dms3rep/multi/opt/Design+sem+nome+%283%29-1920w.jpg"
    }
  ],
  "nor|Pousada do Vale": [
    {
      "alt": "Suíte Master da Pousada do Vale",
      "credito": "Pousada do Vale — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadadovale.com",
      "kind": "foto",
      "url": "https://www.pousadadovale.com/_next/image/?url=%2F_next%2Fstatic%2Fimmutable%2Fmedia%2Fcover.0zqibksx1fs3g.jpg&w=3840&q=75"
    },
    {
      "alt": "Suíte VIP da Pousada do Vale",
      "credito": "Pousada do Vale — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadadovale.com",
      "kind": "foto",
      "url": "https://www.pousadadovale.com/_next/image/?url=%2F_next%2Fstatic%2Fimmutable%2Fmedia%2Fcover.0ktmh2sx2i4v-.jpg&w=3840&q=75"
    },
    {
      "alt": "Pousada do Vale em Fernando de Noronha",
      "credito": "Pousada do Vale — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadadovale.com",
      "kind": "foto",
      "url": "https://www.pousadadovale.com/_next/image/?url=%2F_next%2Fstatic%2Fimmutable%2Fmedia%2Flarge-1.2d97suuqfs1-j.jpg&w=3840&q=75"
    },
    {
      "alt": "Ponte do Jardim Elizabeth na pousada",
      "credito": "Pousada do Vale — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadadovale.com",
      "kind": "foto",
      "url": "https://www.pousadadovale.com/_next/image/?url=%2F_next%2Fstatic%2Fimmutable%2Fmedia%2Fabout-1.0423cb40mq0r4.jpg&w=1200&q=75"
    },
    {
      "alt": "Fachada da pousada entre as árvores do Jardim Elizabeth",
      "credito": "Pousada do Vale — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadadovale.com",
      "kind": "foto",
      "url": "https://www.pousadadovale.com/_next/image/?url=%2F_next%2Fstatic%2Fimmutable%2Fmedia%2Fabout-2.3seoh-i2rep9w.jpg&w=1200&q=75"
    },
    {
      "alt": "Prato de frutos do mar do restaurante da pousada",
      "credito": "Pousada do Vale — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadadovale.com",
      "kind": "foto",
      "url": "https://www.pousadadovale.com/_next/image/?url=%2F_next%2Fstatic%2Fimmutable%2Fmedia%2Fabout-4.04jt8zsv51pk9.jpg&w=1200&q=75"
    }
  ],
  "brr|Porto Preguiças Resort": [
    {
      "alt": "Vista geral do Porto Preguiças Resort",
      "credito": "Porto Preguiças Resort — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://portopreguicas.com.br",
      "kind": "foto",
      "url": "https://portopreguicas.com.br/storage/general/at-fernanddosantos-0462.jpg"
    },
    {
      "alt": "Chalé do resort",
      "credito": "Porto Preguiças Resort — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://portopreguicas.com.br",
      "kind": "foto",
      "url": "https://portopreguicas.com.br/storage/rooms/at-fernanddosantos-0534.jpg"
    },
    {
      "alt": "Interior de chalé do resort",
      "credito": "Porto Preguiças Resort — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://portopreguicas.com.br",
      "kind": "foto",
      "url": "https://portopreguicas.com.br/storage/rooms/at-fernanddosantos-0535.jpg"
    }
  ],
  "jer|Hurricane Jeri": [
    {
      "alt": "Bangalô do Hurricane Jeri",
      "credito": "Hurricane Jeri — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://jerihurricane.com.br",
      "kind": "foto",
      "url": "https://jerihurricane.com.br/wp-content/uploads/2026/11/hr261113-897e19060cabd9bf7dcf460996ed70fe83db2ed0-scaled.webp"
    },
    {
      "alt": "Acomodação do Hurricane Jeri",
      "credito": "Hurricane Jeri — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://jerihurricane.com.br",
      "kind": "foto",
      "url": "https://jerihurricane.com.br/wp-content/uploads/2026/11/d5f047241f3049c889adc8020e4e6c6b256f19f4-scaled.webp"
    },
    {
      "alt": "Área externa do hotel para encontros e eventos",
      "credito": "Hurricane Jeri — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://jerihurricane.com.br",
      "kind": "foto",
      "url": "https://jerihurricane.com.br/wp-content/uploads/2026/10/imgImg82313-1.webp"
    },
    {
      "alt": "Espaço de celebrações do hotel",
      "credito": "Hurricane Jeri — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://jerihurricane.com.br",
      "kind": "foto",
      "url": "https://jerihurricane.com.br/wp-content/uploads/2026/11/hr261113-b82a5dfcde0e893d13a9a7a88fb8ef3017684af9-scaled.webp"
    },
    {
      "alt": "Spa Mandi do Hurricane Jeri",
      "credito": "Hurricane Jeri — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://jerihurricane.com.br",
      "kind": "foto",
      "url": "https://jerihurricane.com.br/wp-content/uploads/2026/10/imgImg71663-1.webp"
    },
    {
      "alt": "Área de bem-estar do Spa Mandi",
      "credito": "Hurricane Jeri — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://jerihurricane.com.br",
      "kind": "foto",
      "url": "https://jerihurricane.com.br/wp-content/uploads/2026/11/hr261113-f13d7ec2f1560ccdfcc73a6bf56742115684c52a-scaled.webp"
    }
  ],
  "jer|Vila Kalango": [
    {
      "alt": "Vista da Vila Kalango em Jericoacoara",
      "credito": "Vila Kalango — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://vilakalango.com.br",
      "kind": "foto",
      "url": "https://vilakalango.com.br/wp-content/uploads/2026/10/img-vila-kalango-01-01.jpg"
    },
    {
      "alt": "Área externa da Vila Kalango",
      "credito": "Vila Kalango — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://vilakalango.com.br",
      "kind": "foto",
      "url": "https://vilakalango.com.br/wp-content/uploads/2026/10/img-vila-kalango-02.jpg"
    },
    {
      "alt": "Acomodação da Vila Kalango",
      "credito": "Vila Kalango — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://vilakalango.com.br",
      "kind": "foto",
      "url": "https://vilakalango.com.br/wp-content/uploads/2026/10/img-vila-kalango-03.jpg"
    },
    {
      "alt": "Jardim e coqueiral da Vila Kalango",
      "credito": "Vila Kalango — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://vilakalango.com.br",
      "kind": "foto",
      "url": "https://vilakalango.com.br/wp-content/uploads/2026/10/img-vila-kalango-04.jpg"
    },
    {
      "alt": "Área de convivência da Vila Kalango",
      "credito": "Vila Kalango — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://vilakalango.com.br",
      "kind": "foto",
      "url": "https://vilakalango.com.br/wp-content/uploads/2026/10/img-vila-kalango-05.jpg"
    },
    {
      "alt": "Vista da Vila Kalango entre os coqueiros",
      "credito": "Vila Kalango — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://vilakalango.com.br",
      "kind": "foto",
      "url": "https://vilakalango.com.br/wp-content/uploads/2026/10/img-vila-kalango-06-06.jpg"
    }
  ],
  "gra|Locanda Casa D'Oro – Hotel Boutique": [
    {
      "alt": "Acomodação com cama king size de 55 m²",
      "credito": "Locanda Casa D'Oro – Hotel Boutique — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.locandacasadoro.com.br",
      "kind": "foto",
      "url": "https://locandacasadoro.com.br/wp-content/uploads/2026/10/foto_2000x1500.jpg"
    },
    {
      "alt": "Acomodação com cama queen size",
      "credito": "Locanda Casa D'Oro – Hotel Boutique — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.locandacasadoro.com.br",
      "kind": "foto",
      "url": "https://locandacasadoro.com.br/wp-content/uploads/2025/04/1-3.webp"
    },
    {
      "alt": "Suíte 304 do hotel",
      "credito": "Locanda Casa D'Oro – Hotel Boutique — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.locandacasadoro.com.br",
      "kind": "foto",
      "url": "https://locandacasadoro.com.br/wp-content/uploads/2024/01/Suite-304-4.jpg"
    },
    {
      "alt": "Quarto do hotel",
      "credito": "Locanda Casa D'Oro – Hotel Boutique — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.locandacasadoro.com.br",
      "kind": "foto",
      "url": "https://locandacasadoro.com.br/wp-content/uploads/2025/04/2-2.webp"
    },
    {
      "alt": "Suíte 302 do hotel",
      "credito": "Locanda Casa D'Oro – Hotel Boutique — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.locandacasadoro.com.br",
      "kind": "foto",
      "url": "https://locandacasadoro.com.br/wp-content/uploads/2024/01/Suite-302-4.jpg"
    }
  ]
};

export const FOTOS_ONDA1_TOUR_MEDIA: Record<string, SeedMedia[]> = {
  "tou|Mergulho nos parrachos de Perobas (saída de Touros)": [
    {
      "kind": "foto",
      "url": "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1920,fit=crop/ALpBDaJKWgcboZjl/dji_fly_20221212_124010_171_1670865122445_photo_optimized-mv05DkxMO9ckQaQK.jpg",
      "credito": "Anselmo Passeios — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://anselmopasseios.com.br",
      "alt": "Vista aérea dos parrachos de Perobas, em Touros/RN"
    },
    {
      "kind": "foto",
      "url": "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=837,fit=crop/ALpBDaJKWgcboZjl/dji_fly_20230106_094506_314_1673009419289_photo_optimized~2-YyvX3yaP31t7Mkem.jpg",
      "credito": "Anselmo Passeios — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://anselmopasseios.com.br",
      "alt": "Mar cristalino dos parrachos de Perobas"
    },
    {
      "kind": "foto",
      "url": "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=768,fit=crop/ALpBDaJKWgcboZjl/passeio1-mk38zlyJQDIr6Dlb.jpg",
      "credito": "Anselmo Passeios — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://anselmopasseios.com.br",
      "alt": "Passeio de lancha aos parrachos de Perobas"
    },
    {
      "kind": "foto",
      "url": "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=768,fit=crop/ALpBDaJKWgcboZjl/passeio2-A0xew3WjBwfZoMNz.jpg",
      "credito": "Anselmo Passeios — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://anselmopasseios.com.br",
      "alt": "Embarque para o mergulho nos parrachos de Perobas"
    }
  ],
  "tou|Passeios de buggy pela região de Touros": [
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/3/38/Calcanhar_Lighthouse.jpg",
      "credito": "Thyrone Domingos — CC BY-SA 2.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Calcanhar_Lighthouse.jpg",
      "alt": "Farol do Calcanhar, em Touros/RN, parada clássica dos passeios de buggy"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/d/dd/Farol_do_Calcanhar_-_Touros_RN_%2852111751142%29.jpg",
      "credito": "Marinha do Brasil — CC BY-SA 2.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Farol_do_Calcanhar_-_Touros_RN_(52111751142).jpg",
      "alt": "Farol do Calcanhar visto da praia, em Touros/RN"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/9/92/Farol_do_Calcanhar_-_Touros_RN_%2852114668141%29.jpg",
      "credito": "Marinha do Brasil — CC BY-SA 2.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Farol_do_Calcanhar_-_Touros_RN_(52114668141).jpg",
      "alt": "Farol do Calcanhar em detalhe, Touros/RN"
    }
  ],
  "gos|Buggy exclusivo para a Praia de Galinhos": [
    {
      "alt": "Três buggies da Gostoso Buggy nas dunas de Galinhos",
      "credito": "Gostoso Buggy — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://gostosobuggy.com.br/passeios/buggy-galinhos?pessoas=2",
      "kind": "foto",
      "url": "https://gostosobuggy.com.br/_next/image?url=%2Fimages%2Ftours%2Fbuggy-galinhos%2Fr1.webp&w=3840&q=75"
    }
  ],
  "gos|Buggy pôr do sol em Tourinhos": [
    {
      "alt": "Grupo assistindo ao pôr do sol na Praia de Tourinhos",
      "credito": "Gostoso Buggy — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://gostosobuggy.com.br/?passeio=buggy-galinhos&pessoas=2",
      "kind": "foto",
      "url": "https://gostosobuggy.com.br/_next/image?url=%2Fimages%2Ftours%2Fbuggy-por-do-sol-tourinhos%2Ft1.webp&w=3840&q=75"
    }
  ],
  "pip|Buggy litoral sul — rota Sibaúma": [
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/3/3b/Humberto_Sales_Praia_do_Amor_Pipa_Tibau_do_Sul_RN_%2826690345177%29.jpg",
      "credito": "Humberto Sales / MTur Destinos — Domínio público",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Humberto_Sales_Praia_do_Amor_Pipa_Tibau_do_Sul_RN_(26690345177).jpg",
      "alt": "Praia do Amor, em Pipa — parada da rota de buggy"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/e/e0/Praia_do_Amor_-_Tibau_do_Sul.jpg",
      "credito": "Suellen as — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Praia_do_Amor_-_Tibau_do_Sul.jpg",
      "alt": "Praia do Amor, Tibau do Sul"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/8/8b/Chapad%C3%A3o_-_Nome_das_fal%C3%A9sias_da_Praia_de_Pipa%2C_pr%C3%B3ximo_de_Natal%2C_Rio_Grande_do_Norte._01.jpg",
      "credito": "Katbizz — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Chapad%C3%A3o_-_Nome_das_fal%C3%A9sias_da_Praia_de_Pipa,_pr%C3%B3ximo_de_Natal,_Rio_Grande_do_Norte._01.jpg",
      "alt": "Chapadão, falésias da Pipa — parada da rota de buggy"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/f/fd/Piscinas_naturais_da_Praia_do_Amor.JPG",
      "credito": "Raquel Saggin — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Piscinas_naturais_da_Praia_do_Amor.JPG",
      "alt": "Piscinas naturais da Praia do Amor, Pipa"
    }
  ],
  "pip|Santuário Ecológico de Pipa": [
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/8/8d/Santu%C3%A1rio_Ecol%C3%B3gico_de_Pipa.jpg",
      "credito": "Helder da Rocha — CC BY-SA 2.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Santu%C3%A1rio_Ecol%C3%B3gico_de_Pipa.jpg",
      "alt": "Santuário Ecológico de Pipa, em Tibau do Sul"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/c/c6/Santu%C3%A1rio_ecol%C3%B3gico_de_Pipa%2C_ar_puro.jpg",
      "credito": "Cristina Bernat Molina — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Santu%C3%A1rio_ecol%C3%B3gico_de_Pipa,_ar_puro.jpg",
      "alt": "Mata do Santuário Ecológico de Pipa"
    }
  ],
  "baia-formosa|Buggy de Pipa a Baía Formosa (Rota Litoral Sul 3)": [
    {
      "kind": "foto",
      "url": "https://nossaagenciapipa.com.br/assets/img/buggy-litoral-sul-rota-3/midia-01.jpeg",
      "credito": "Nossa Agência Pipa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://nossaagenciapipa.com.br",
      "alt": "Buggy na rota Pipa–Baía Formosa (1)"
    },
    {
      "kind": "foto",
      "url": "https://nossaagenciapipa.com.br/assets/img/buggy-litoral-sul-rota-3/midia-02.jpeg",
      "credito": "Nossa Agência Pipa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://nossaagenciapipa.com.br",
      "alt": "Buggy na rota Pipa–Baía Formosa (2)"
    },
    {
      "kind": "foto",
      "url": "https://nossaagenciapipa.com.br/assets/img/buggy-litoral-sul-rota-3/midia-03.jpeg",
      "credito": "Nossa Agência Pipa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://nossaagenciapipa.com.br",
      "alt": "Buggy na rota Pipa–Baía Formosa (3)"
    },
    {
      "kind": "foto",
      "url": "https://nossaagenciapipa.com.br/assets/img/buggy-litoral-sul-rota-3/midia-04.jpeg",
      "credito": "Nossa Agência Pipa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://nossaagenciapipa.com.br",
      "alt": "Buggy na rota Pipa–Baía Formosa (4)"
    },
    {
      "kind": "foto",
      "url": "https://nossaagenciapipa.com.br/assets/img/buggy-litoral-sul-rota-3/midia-05.jpeg",
      "credito": "Nossa Agência Pipa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://nossaagenciapipa.com.br",
      "alt": "Buggy na rota Pipa–Baía Formosa (5)"
    }
  ],
  "baia-formosa|Buggy de Pipa à Praia do Sagi via Baía Formosa (Rota Litoral Sul 4)": [
    {
      "kind": "foto",
      "url": "https://nossaagenciapipa.com.br/assets/img/buggy-litoral-sul-rota-4/midia-01.jpeg",
      "credito": "Nossa Agência Pipa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://nossaagenciapipa.com.br",
      "alt": "Buggy na rota Pipa–Praia do Sagi (1)"
    },
    {
      "kind": "foto",
      "url": "https://nossaagenciapipa.com.br/assets/img/buggy-litoral-sul-rota-4/midia-02.jpeg",
      "credito": "Nossa Agência Pipa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://nossaagenciapipa.com.br",
      "alt": "Buggy na rota Pipa–Praia do Sagi (2)"
    },
    {
      "kind": "foto",
      "url": "https://nossaagenciapipa.com.br/assets/img/buggy-litoral-sul-rota-4/midia-03.jpeg",
      "credito": "Nossa Agência Pipa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://nossaagenciapipa.com.br",
      "alt": "Buggy na rota Pipa–Praia do Sagi (3)"
    },
    {
      "kind": "foto",
      "url": "https://nossaagenciapipa.com.br/assets/img/buggy-litoral-sul-rota-4/midia-04.jpeg",
      "credito": "Nossa Agência Pipa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://nossaagenciapipa.com.br",
      "alt": "Buggy na rota Pipa–Praia do Sagi (4)"
    },
    {
      "kind": "foto",
      "url": "https://nossaagenciapipa.com.br/assets/img/buggy-litoral-sul-rota-4/midia-05.jpeg",
      "credito": "Nossa Agência Pipa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://nossaagenciapipa.com.br",
      "alt": "Buggy na rota Pipa–Praia do Sagi (5)"
    }
  ],
  "baia-formosa|Passeio de buggy local: centro, Lagoa da Coca-Cola, Praia do Sagi e Rio Guaju": [
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/4/4f/Baia_Formosa_-_Rio_Grande_do_Norte._%2815502531903%29.jpg",
      "credito": "Marinelson Almeida — CC BY 2.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Baia_Formosa_-_Rio_Grande_do_Norte._(15502531903).jpg",
      "alt": "Praia de Baía Formosa (RN)"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/9/9e/Baia_Formosa_-_Rio_Grande_do_Norte._%2815936466547%29.jpg",
      "credito": "Marinelson Almeida — CC BY 2.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Baia_Formosa_-_Rio_Grande_do_Norte._(15936466547).jpg",
      "alt": "Orla de Baía Formosa (RN)"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/4/4d/Baia_Formosa_-_Rio_Grande_do_Norte._%2816096463066%29.jpg",
      "credito": "Marinelson Almeida — CC BY 2.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Baia_Formosa_-_Rio_Grande_do_Norte._(16096463066).jpg",
      "alt": "Mar de Baía Formosa (RN)"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/1/12/Ba%C3%ADa_Formosa%2C_RN.jpg",
      "credito": "Otávio Nogueira — CC BY 2.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Ba%C3%ADa_Formosa,_RN.jpg",
      "alt": "Vista de Baía Formosa (RN)"
    }
  ],
  "baia-formosa|Passeio de quadriciclo — BF Tour": [
    {
      "kind": "foto",
      "url": "https://www.baiaformosatour.com.br/quadriciculo/01.webp",
      "credito": "BF Tour (Baía Formosa Tour) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.baiaformosatour.com.br/passeios/quadriciclo",
      "alt": "Quadriciclo no passeio da BF Tour em Baía Formosa"
    },
    {
      "kind": "foto",
      "url": "https://www.baiaformosatour.com.br/quadriciculo/02.webp",
      "credito": "BF Tour (Baía Formosa Tour) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.baiaformosatour.com.br/passeios/quadriciclo",
      "alt": "Trilha de quadriciclo em Baía Formosa"
    },
    {
      "kind": "foto",
      "url": "https://www.baiaformosatour.com.br/quadriciculo/03.webp",
      "credito": "BF Tour (Baía Formosa Tour) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.baiaformosatour.com.br/passeios/quadriciclo",
      "alt": "Passeio de quadriciclo da BF Tour"
    },
    {
      "kind": "foto",
      "url": "https://www.baiaformosatour.com.br/quadriciculo/04.webp",
      "credito": "BF Tour (Baía Formosa Tour) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.baiaformosatour.com.br/passeios/quadriciclo",
      "alt": "Quadriciclos na praia de Baía Formosa"
    },
    {
      "kind": "foto",
      "url": "https://www.baiaformosatour.com.br/quadriciculo/05.webp",
      "credito": "BF Tour (Baía Formosa Tour) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.baiaformosatour.com.br/passeios/quadriciclo",
      "alt": "Roteiro de quadriciclo da BF Tour"
    },
    {
      "kind": "foto",
      "url": "https://www.baiaformosatour.com.br/quadriciculo/06.webp",
      "credito": "BF Tour (Baía Formosa Tour) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.baiaformosatour.com.br/passeios/quadriciclo",
      "alt": "Paisagem do passeio de quadriciclo em Baía Formosa"
    }
  ],
  "baia-formosa|Surf no Pontal e aula de surf (Praia do Porto/Cacimba)": [
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/d/da/Baia_Formosa_-_Rio_Grande_do_Norte._%2816122273185%29.jpg",
      "credito": "Marinelson Almeida — CC BY 2.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Baia_Formosa_-_Rio_Grande_do_Norte._(16122273185).jpg",
      "alt": "Praia de Baía Formosa, pico de surf do Pontal"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/d/d7/Baia_Formosa_-_Rio_Grande_do_Norte_-_Brasil_%2811547010214%29.jpg",
      "credito": "Marinelson Almeida — CC BY 2.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Baia_Formosa_-_Rio_Grande_do_Norte_-_Brasil_(11547010214).jpg",
      "alt": "Ondas de Baía Formosa (RN)"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/3/32/Ba%C3%ADa_Formosa_view%2C_Rio_Grande_do_Norte%2C_Brazil.jpg",
      "credito": "Flaviohmg — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Ba%C3%ADa_Formosa_view,_Rio_Grande_do_Norte,_Brazil.jpg",
      "alt": "Vista da baía de Baía Formosa (RN)"
    }
  ],
  "barra-do-cunhau|Buggy Litoral Sul Rota 2: Sibaúma + Barra do Cunhaú (saída de Pipa)": [
    {
      "kind": "foto",
      "url": "https://nossaagenciapipa.com.br/assets/img/buggy-litoral-sul-rota-2/midia-01.jpeg",
      "credito": "Nossa Agência Pipa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://nossaagenciapipa.com.br",
      "alt": "Buggy na rota Sibaúma–Barra do Cunhaú (1)"
    },
    {
      "kind": "foto",
      "url": "https://nossaagenciapipa.com.br/assets/img/buggy-litoral-sul-rota-2/midia-02.jpeg",
      "credito": "Nossa Agência Pipa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://nossaagenciapipa.com.br",
      "alt": "Buggy na rota Sibaúma–Barra do Cunhaú (2)"
    },
    {
      "kind": "foto",
      "url": "https://nossaagenciapipa.com.br/assets/img/buggy-litoral-sul-rota-2/midia-03.jpeg",
      "credito": "Nossa Agência Pipa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://nossaagenciapipa.com.br",
      "alt": "Buggy na rota Sibaúma–Barra do Cunhaú (3)"
    },
    {
      "kind": "foto",
      "url": "https://nossaagenciapipa.com.br/assets/img/buggy-litoral-sul-rota-2/midia-04.jpeg",
      "credito": "Nossa Agência Pipa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://nossaagenciapipa.com.br",
      "alt": "Buggy na rota Sibaúma–Barra do Cunhaú (4)"
    },
    {
      "kind": "foto",
      "url": "https://nossaagenciapipa.com.br/assets/img/buggy-litoral-sul-rota-2/midia-05.jpeg",
      "credito": "Nossa Agência Pipa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://nossaagenciapipa.com.br",
      "alt": "Buggy na rota Sibaúma–Barra do Cunhaú (5)"
    }
  ],
  "mos|Catedral de Santa Luzia e Capela de São Vicente": [
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/3/36/Igreja-S%C3%A3o-Vicente-Mossor%C3%B3.jpg",
      "credito": "Patrick — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Igreja-São-Vicente-Mossoró.jpg",
      "alt": "Igreja de São Vicente, Mossoró"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/7/74/Torre-Igreja-S%C3%A3o-Vicente-Mossor%C3%B3.jpg",
      "credito": "Patrick — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Torre-Igreja-São-Vicente-Mossoró.jpg",
      "alt": "Torre da Igreja de São Vicente, Mossoró"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/b/bd/Igreja_S%C3%A3o_Vicente%2C_Mossor%C3%B3_%28RN%29.jpg",
      "credito": "Marcos Elias de Oliveira Júnior — CC0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Igreja_São_Vicente,_Mossoró_(RN).jpg",
      "alt": "Igreja de São Vicente vista do centro de Mossoró"
    }
  ],
  "mos|Lajedo de Soledade (Apodi) — bate-volta": [
    {
      "kind": "foto",
      "url": "https://www.lajedodesoledade.org.br/public/img/slide/foto1.jpg",
      "credito": "Lajedo de Soledade — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.lajedodesoledade.org.br/",
      "alt": "Lajedo de Soledade, Apodi (RN)"
    },
    {
      "kind": "foto",
      "url": "https://www.lajedodesoledade.org.br/public/img/slide/foto2.jpg",
      "credito": "Lajedo de Soledade — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.lajedodesoledade.org.br/",
      "alt": "Lajedo de Soledade"
    },
    {
      "kind": "foto",
      "url": "https://www.lajedodesoledade.org.br/public/img/slide/foto3.jpg",
      "credito": "Lajedo de Soledade — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.lajedodesoledade.org.br/",
      "alt": "Lajedo de Soledade"
    }
  ],
  "mos|Memorial da Resistência": [
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/c/c6/Apr2024._Memorial_da_Resist%C3%AAncia_de_Mossor%C3%B3%2C_state_of_Rio_Grande_do_Norte%2C_Brazil_02.jpg",
      "credito": "Ridiculopathy — CC0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Apr2024._Memorial_da_Resist%C3%AAncia_de_Mossor%C3%B3%2C_state_of_Rio_Grande_do_Norte%2C_Brazil_02.jpg",
      "alt": "Memorial da Resistência de Mossoró"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/1/15/Apr2024._Memorial_da_Resist%C3%AAncia_de_Mossor%C3%B3%2C_state_of_Rio_Grande_do_Norte%2C_Brazil_03.jpg",
      "credito": "Ridiculopathy — CC0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Apr2024._Memorial_da_Resist%C3%AAncia_de_Mossor%C3%B3%2C_state_of_Rio_Grande_do_Norte%2C_Brazil_03.jpg",
      "alt": "Memorial da Resistência de Mossoró"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/d/d1/Apr2024._Memorial_da_Resist%C3%AAncia_de_Mossor%C3%B3%2C_state_of_Rio_Grande_do_Norte%2C_Brazil_04.jpg",
      "credito": "Ridiculopathy — CC0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Apr2024._Memorial_da_Resist%C3%AAncia_de_Mossor%C3%B3%2C_state_of_Rio_Grande_do_Norte%2C_Brazil_04.jpg",
      "alt": "Memorial da Resistência de Mossoró"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/4/4d/Apr2024._Memorial_da_Resist%C3%AAncia_de_Mossor%C3%B3%2C_state_of_Rio_Grande_do_Norte%2C_Brazil_05.jpg",
      "credito": "Ridiculopathy — CC0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Apr2024._Memorial_da_Resist%C3%AAncia_de_Mossor%C3%B3%2C_state_of_Rio_Grande_do_Norte%2C_Brazil_05.jpg",
      "alt": "Memorial da Resistência de Mossoró"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/8/85/Apr2024._Memorial_da_Resist%C3%AAncia_de_Mossor%C3%B3%2C_state_of_Rio_Grande_do_Norte%2C_Brazil_06.jpg",
      "credito": "Ridiculopathy — CC0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Apr2024._Memorial_da_Resist%C3%AAncia_de_Mossor%C3%B3%2C_state_of_Rio_Grande_do_Norte%2C_Brazil_06.jpg",
      "alt": "Memorial da Resistência de Mossoró"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/f/f3/Apr2024._Memorial_da_Resist%C3%AAncia_de_Mossor%C3%B3%2C_state_of_Rio_Grande_do_Norte%2C_Brazil_07.jpg",
      "credito": "Ridiculopathy — CC0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Apr2024._Memorial_da_Resist%C3%AAncia_de_Mossor%C3%B3%2C_state_of_Rio_Grande_do_Norte%2C_Brazil_07.jpg",
      "alt": "Memorial da Resistência de Mossoró"
    }
  ],
  "mos|Museu Histórico Lauro da Escóssia (Museu Municipal)": [
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/9/99/Pacifico_Medeiros_Museu_Hist%C3%B3rico_Mossor%C3%B3_RN_%2826032932737%29.jpg",
      "credito": "MTur Destinos / Rodrigo Sena — Public domain",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Pacifico_Medeiros_Museu_Hist%C3%B3rico_Mossor%C3%B3_RN_(26032932737).jpg",
      "alt": "Museu Histórico Lauro da Escóssia, Mossoró"
    }
  ],
  "mos|Planeta Água — Parque Aquático do Hotel Thermas": [
    {
      "kind": "foto",
      "url": "https://www.hotelthermas.com.br/manus-storage/parque_df038c9f.webp",
      "credito": "Hotel Thermas — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.hotelthermas.com.br/planeta-agua",
      "alt": "Parque aquático Planeta Água"
    },
    {
      "kind": "foto",
      "url": "https://www.hotelthermas.com.br/manus-storage/toboagua_47160696.webp",
      "credito": "Hotel Thermas — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.hotelthermas.com.br/planeta-agua",
      "alt": "Toboágua do Planeta Água"
    },
    {
      "kind": "foto",
      "url": "https://www.hotelthermas.com.br/manus-storage/kids_84ad56fd.webp",
      "credito": "Hotel Thermas — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.hotelthermas.com.br/planeta-agua",
      "alt": "Área infantil do Planeta Água"
    },
    {
      "kind": "foto",
      "url": "https://www.hotelthermas.com.br/manus-storage/cascata_baf7053d.webp",
      "credito": "Hotel Thermas — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.hotelthermas.com.br/planeta-agua",
      "alt": "Cascata do Planeta Água"
    }
  ],
  "mos|Praia de Tibau — bate-volta (42 km)": [
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/1/13/Praia-de-Tibau-2.jpg",
      "credito": "Patrick — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Praia-de-Tibau-2.jpg",
      "alt": "Praia de Tibau (RN)"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/7/7d/Praia_de_Tibau%2C_Rio_Grande_do_Norte.JPG",
      "credito": "Luciano cta — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Praia_de_Tibau,_Rio_Grande_do_Norte.JPG",
      "alt": "Praia de Tibau, Rio Grande do Norte"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/3/3d/Praia_de_Tibau_-_lado_do_Rio_Grande_do_Norte.jpg",
      "credito": "Tibau — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Praia_de_Tibau_-_lado_do_Rio_Grande_do_Norte.jpg",
      "alt": "Praia de Tibau — lado do RN"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/e/e0/Amanhecer_de_Tibau_04_-_panoramio.jpg",
      "credito": "Luiz Nazareno de Souza — CC BY 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Amanhecer_de_Tibau_04_-_panoramio.jpg",
      "alt": "Amanhecer na Praia de Tibau"
    }
  ],
  "mos|Salinas da Costa Branca (Areia Branca / Grossos) — bate-volta": [
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/a/af/Rodrigo_Sena_Salinas_Porto_Ilha_Areaia_Branca_RN_%2827034739158%29.jpg",
      "credito": "MTur Destinos / Rodrigo Sena — Public domain",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Rodrigo_Sena_Salinas_Porto_Ilha_Areaia_Branca_RN_(27034739158).jpg",
      "alt": "Salinas de Areia Branca (Porto-Ilha)"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/8/82/Rodrigo_Sena_Salinas_Porto_Ilha_Areaia_Branca_RN_%2840197010484%29.jpg",
      "credito": "MTur Destinos / Rodrigo Sena — Public domain",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Rodrigo_Sena_Salinas_Porto_Ilha_Areaia_Branca_RN_(40197010484).jpg",
      "alt": "Salinas de Areia Branca (Porto-Ilha)"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/6/67/Rodrigo_Sena_Salinas_Porto_Ilha_Areaia_Branca_RN_%2840197011324%29.jpg",
      "credito": "MTur Destinos / Rodrigo Sena — Public domain",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Rodrigo_Sena_Salinas_Porto_Ilha_Areaia_Branca_RN_(40197011324).jpg",
      "alt": "Salinas de Areia Branca (Porto-Ilha)"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/e/e6/Rodrigo_Sena_Salinas_Porto_Ilha_Areaia_Branca_RN_%2840905595851%29.jpg",
      "credito": "MTur Destinos / Rodrigo Sena — Public domain",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Rodrigo_Sena_Salinas_Porto_Ilha_Areaia_Branca_RN_(40905595851).jpg",
      "alt": "Salinas de Areia Branca (Porto-Ilha)"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/3/30/Rodrigo_Sena_Salinas_Porto_Ilha_Areia_Branca_Mossor%C3%B3_RN_%2840665672705%29.jpg",
      "credito": "MTur Destinos / Rodrigo Sena — Public domain",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Rodrigo_Sena_Salinas_Porto_Ilha_Areia_Branca_Mossor%C3%B3_RN_(40665672705).jpg",
      "alt": "Salinas de Areia Branca (Porto-Ilha)"
    }
  ],
  "mrg|Buggy Litoral Norte": [
    {
      "kind": "foto",
      "url": "https://www.passeiosaguaazul.com.br/img/nb.79b23b18.webp",
      "credito": "Água Azul Turismo — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://passeiosaguaazul.com.br",
      "alt": "Buggy no litoral de Maragogi"
    },
    {
      "kind": "foto",
      "url": "https://www.passeiosaguaazul.com.br/img/f4.7149dd68.webp",
      "credito": "Água Azul Turismo — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://passeiosaguaazul.com.br",
      "alt": "Buggy na orla norte de Maragogi"
    },
    {
      "kind": "foto",
      "url": "https://www.passeiosaguaazul.com.br/img/f5.601f4c4d.webp",
      "credito": "Água Azul Turismo — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://passeiosaguaazul.com.br",
      "alt": "Passeio de buggy em Maragogi"
    }
  ],
  "mrg|Buggy Litoral Sul e Ponta a Ponta": [
    {
      "kind": "foto",
      "url": "https://www.passeiosaguaazul.com.br/img/f10.2bb068e5.webp",
      "credito": "Água Azul Turismo — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://passeiosaguaazul.com.br",
      "alt": "Buggy no litoral sul de Maragogi"
    },
    {
      "kind": "foto",
      "url": "https://www.passeiosaguaazul.com.br/img/f12.dc5b7ad1.webp",
      "credito": "Água Azul Turismo — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://passeiosaguaazul.com.br",
      "alt": "Buggy Ponta a Ponta, Maragogi"
    },
    {
      "kind": "foto",
      "url": "https://www.passeiosaguaazul.com.br/img/nb.79b23b18.webp",
      "credito": "Água Azul Turismo — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://passeiosaguaazul.com.br",
      "alt": "Buggy no litoral de Maragogi"
    }
  ],
  "mrg|Crôas de São Bento de jangada": [
    {
      "kind": "foto",
      "url": "https://www.passeiosaguaazul.com.br/img/f1.dc2cbde2.webp",
      "credito": "Água Azul Turismo — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://passeiosaguaazul.com.br",
      "alt": "Jangada nas Crôas de São Bento"
    },
    {
      "kind": "foto",
      "url": "https://www.passeiosaguaazul.com.br/img/f7.e4b1075c.webp",
      "credito": "Água Azul Turismo — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://passeiosaguaazul.com.br",
      "alt": "Jangada em São Bento, Maragogi"
    },
    {
      "kind": "foto",
      "url": "https://www.passeiosaguaazul.com.br/img/f9.af7cd643.webp",
      "credito": "Água Azul Turismo — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://passeiosaguaazul.com.br",
      "alt": "Banco de areia das Crôas de São Bento"
    },
    {
      "kind": "foto",
      "url": "https://www.passeiosaguaazul.com.br/img/f11.5a705334.webp",
      "credito": "Água Azul Turismo — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://passeiosaguaazul.com.br",
      "alt": "Crôas de São Bento, banco de areia"
    }
  ],
  "mrg|Galés de Maragogi de catamarã": [
    {
      "kind": "foto",
      "url": "https://www.passeiosaguaazul.com.br/img/c6.1251a2bf.webp",
      "credito": "Água Azul Turismo — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://passeiosaguaazul.com.br",
      "alt": "Catamarã sobre as piscinas naturais das Galés"
    },
    {
      "kind": "foto",
      "url": "https://www.passeiosaguaazul.com.br/img/c8.e3c1a94c.webp",
      "credito": "Água Azul Turismo — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://passeiosaguaazul.com.br",
      "alt": "Catamarã e cardume nas Galés de Maragogi"
    },
    {
      "kind": "foto",
      "url": "https://www.passeiosaguaazul.com.br/img/c9.f5417516.webp",
      "credito": "Água Azul Turismo — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://passeiosaguaazul.com.br",
      "alt": "Proa do catamarã nas piscinas naturais"
    },
    {
      "kind": "foto",
      "url": "https://www.passeiosaguaazul.com.br/img/f0.3c4b8c12.webp",
      "credito": "Água Azul Turismo — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://passeiosaguaazul.com.br",
      "alt": "Embarque para as Galés de Maragogi"
    },
    {
      "kind": "foto",
      "url": "https://www.passeiosaguaazul.com.br/img/p11.84c0d203.webp",
      "credito": "Água Azul Turismo — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://passeiosaguaazul.com.br",
      "alt": "Vista aérea dos recifes e barcos de Maragogi"
    },
    {
      "kind": "foto",
      "url": "https://www.passeiosaguaazul.com.br/img/p10.5dce0f81.webp",
      "credito": "Água Azul Turismo — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://passeiosaguaazul.com.br",
      "alt": "Barcos sobre os recifes de Maragogi"
    }
  ],
  "mrg|Lancha às piscinas naturais": [
    {
      "kind": "foto",
      "url": "https://www.passeiosaguaazul.com.br/img/f2.2090e435.webp",
      "credito": "Água Azul Turismo — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://passeiosaguaazul.com.br",
      "alt": "Lancha rumo às piscinas naturais"
    },
    {
      "kind": "foto",
      "url": "https://www.passeiosaguaazul.com.br/img/f3.d06db9dd.webp",
      "credito": "Água Azul Turismo — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://passeiosaguaazul.com.br",
      "alt": "Proa de lancha em Maragogi"
    },
    {
      "kind": "foto",
      "url": "https://www.passeiosaguaazul.com.br/img/n2.ec902472.webp",
      "credito": "Água Azul Turismo — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://passeiosaguaazul.com.br",
      "alt": "Passeio de lancha em Maragogi"
    },
    {
      "kind": "foto",
      "url": "https://www.passeiosaguaazul.com.br/img/fam.a83eba31.webp",
      "credito": "Água Azul Turismo — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://passeiosaguaazul.com.br",
      "alt": "Família em passeio de lancha"
    }
  ],
  "mrg|Quadriciclo em Barra Grande": [
    {
      "kind": "foto",
      "url": "https://www.passeiosaguaazul.com.br/img/q12.1278a59d.webp",
      "credito": "Água Azul Turismo — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://passeiosaguaazul.com.br",
      "alt": "Quadriciclo em Barra Grande, Maragogi"
    },
    {
      "kind": "foto",
      "url": "https://www.passeiosaguaazul.com.br/img/q13.091184e3.webp",
      "credito": "Água Azul Turismo — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://passeiosaguaazul.com.br",
      "alt": "Passeio de quadriciclo em Barra Grande"
    }
  ],
  "fln|Centro Histórico — Praça XV, Catedral e Palácio Cruz e Sousa": [
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Florianopolis_Cruz_e_Sousa.JPG/500px-Florianopolis_Cruz_e_Sousa.JPG",
      "credito": "Lionel Baur — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Florianopolis_Cruz_e_Sousa.JPG",
      "alt": "Palácio Cruz e Sousa, na Praça XV"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Pal%C3%A1cio_Cruz_e_Sousa_.JPG/500px-Pal%C3%A1cio_Cruz_e_Sousa_.JPG",
      "credito": "Eugenio Hansen, OFS — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Pal%C3%A1cio_Cruz_e_Sousa_.JPG",
      "alt": "Fachada do Palácio Cruz e Sousa"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Pal%C3%A1cio_Cruz_e_Sousa_005.JPG/500px-Pal%C3%A1cio_Cruz_e_Sousa_005.JPG",
      "credito": "Eugenio Hansen, OFS — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Pal%C3%A1cio_Cruz_e_Sousa_005.JPG",
      "alt": "Palácio Cruz e Sousa"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Pal%C3%A1cio_Cruz_e_Sousa_016.JPG/500px-Pal%C3%A1cio_Cruz_e_Sousa_016.JPG",
      "credito": "Eugenio Hansen, OFS — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Pal%C3%A1cio_Cruz_e_Sousa_016.JPG",
      "alt": "Detalhe do Palácio Cruz e Sousa"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Pal%C3%A1cio_Cruz_e_Sousa_017.JPG/500px-Pal%C3%A1cio_Cruz_e_Sousa_017.JPG",
      "credito": "Eugenio Hansen, OFS — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Pal%C3%A1cio_Cruz_e_Sousa_017.JPG",
      "alt": "Palácio Cruz e Sousa visto da praça"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Pal%C3%A1cio_Cruz_e_Sousa_019.JPG/500px-Pal%C3%A1cio_Cruz_e_Sousa_019.JPG",
      "credito": "Eugenio Hansen, OFS — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Pal%C3%A1cio_Cruz_e_Sousa_019.JPG",
      "alt": "Palácio Cruz e Sousa e a Praça XV"
    }
  ],
  "fln|Costa da Lagoa — trilha e barco": [
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/%2B_Costa_da_Lagoa_%286807194604%29.jpg/500px-%2B_Costa_da_Lagoa_%286807194604%29.jpg",
      "credito": "Otávio Nogueira from Fortaleza, BR — CC BY 2.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:%2B_Costa_da_Lagoa_(6807194604).jpg",
      "alt": "Costa da Lagoa"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/%2B_Costa_da_Lagoa_%286807195694%29.jpg/500px-%2B_Costa_da_Lagoa_%286807195694%29.jpg",
      "credito": "Otávio Nogueira from Fortaleza, BR — CC BY 2.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:%2B_Costa_da_Lagoa_(6807195694).jpg",
      "alt": "Orla da Costa da Lagoa"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/%2B_Costa_da_Lagoa_%286807230538%29.jpg/500px-%2B_Costa_da_Lagoa_%286807230538%29.jpg",
      "credito": "Otávio Nogueira from Fortaleza, BR — CC BY 2.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:%2B_Costa_da_Lagoa_(6807230538).jpg",
      "alt": "Costa da Lagoa e os barcos"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Caminho_da_Costa_da_Lagoa.jpg/500px-Caminho_da_Costa_da_Lagoa.jpg",
      "credito": "Tiago de Albuquerque Reis — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Caminho_da_Costa_da_Lagoa.jpg",
      "alt": "Caminho/trilha da Costa da Lagoa"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Arte_na_Costa_%2824145948563%29.jpg/500px-Arte_na_Costa_%2824145948563%29.jpg",
      "credito": "Papa Pic from Eldorado, Argentina — CC0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Arte_na_Costa_(24145948563).jpg",
      "alt": "Arte na Costa da Lagoa"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Canal_da_Barra_e_Costa_da_Lagoa.jpg/500px-Canal_da_Barra_e_Costa_da_Lagoa.jpg",
      "credito": "Samii.jpeg — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Canal_da_Barra_e_Costa_da_Lagoa.jpg",
      "alt": "Canal da Barra e Costa da Lagoa"
    }
  ],
  "fln|Dunas da Joaquina — Parque Natural Municipal das Dunas da Lagoa da Conceição": [
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/1/17/FLorian%C3%B3polis-Brasil_-_Praia_da_Joaquina..jpg",
      "credito": "Douglas José Gomes — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:FLorian%C3%B3polis-Brasil_-_Praia_da_Joaquina..jpg",
      "alt": "Praia da Joaquina, ao lado das dunas"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/As_dunas_de_Florian%C3%B3polis_%2831143158536%29.jpg/500px-As_dunas_de_Florian%C3%B3polis_%2831143158536%29.jpg",
      "credito": "Marinelson Almeida - Traveling through Brazil from Niteroi, Brasil — CC BY 2.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:As_dunas_de_Florian%C3%B3polis_(31143158536).jpg",
      "alt": "Dunas da região da Lagoa da Conceição e Joaquina"
    }
  ],
  "fln|Fortaleza de Santa Cruz de Anhatomirim": [
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/1998_Fort_S_Cruz_de_Anhatomirim_1.jpg/500px-1998_Fort_S_Cruz_de_Anhatomirim_1.jpg",
      "credito": "Carlos Luis M C da Cruz — Public domain",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:1998_Fort_S_Cruz_de_Anhatomirim_1.jpg",
      "alt": "Fortaleza de Santa Cruz de Anhatomirim"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/1998_fort_s_c_anhatomirim_2.jpg/500px-1998_fort_s_c_anhatomirim_2.jpg",
      "credito": "Carlos Luis M C da Cruz — Public domain",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:1998_fort_s_c_anhatomirim_2.jpg",
      "alt": "Muralhas da Fortaleza de Anhatomirim"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/1998_fort_s_c_anhatomirim_3.jpg/500px-1998_fort_s_c_anhatomirim_3.jpg",
      "credito": "Carlos Luis M C da Cruz — Public domain",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:1998_fort_s_c_anhatomirim_3.jpg",
      "alt": "Interior da Fortaleza de Anhatomirim"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/1998_fort_s_c_anhatomirim_4.jpg/500px-1998_fort_s_c_anhatomirim_4.jpg",
      "credito": "Carlos Luis M C da Cruz — Public domain",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:1998_fort_s_c_anhatomirim_4.jpg",
      "alt": "Fortaleza de Anhatomirim vista do mar"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/1998_fort_s_c_anhatomirim_5.jpg/500px-1998_fort_s_c_anhatomirim_5.jpg",
      "credito": "Carlos Luis M C da Cruz — Public domain",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:1998_fort_s_c_anhatomirim_5.jpg",
      "alt": "Edificações da Fortaleza de Anhatomirim"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/1998_fort_s_c_anhatomirim_p_armas.jpg/500px-1998_fort_s_c_anhatomirim_p_armas.jpg",
      "credito": "Carlos Luis M C da Cruz — Public domain",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:1998_fort_s_c_anhatomirim_p_armas.jpg",
      "alt": "Pátio de armas da Fortaleza de Anhatomirim"
    }
  ],
  "fln|Ilha do Campeche": [
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Florianopolis_Campeche_Ilha.JPG/500px-Florianopolis_Campeche_Ilha.JPG",
      "credito": "Lionel Baur — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Florianopolis_Campeche_Ilha.JPG",
      "alt": "Ilha do Campeche"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Ilha_do_Campeche%2C_Florian%C3%B3polis_-_SC_%2820%29.JPG/500px-Ilha_do_Campeche%2C_Florian%C3%B3polis_-_SC_%2820%29.JPG",
      "credito": "Núbia de Rodrigues Araújo — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Ilha_do_Campeche,_Florian%C3%B3polis_-_SC_(20).JPG",
      "alt": "Praia da Ilha do Campeche"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Ilha_do_Campeche_%283443159309%29.jpg/500px-Ilha_do_Campeche_%283443159309%29.jpg",
      "credito": "Rodrigo Soldon from Rio de Janeiro, Brazil — CC BY 2.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Ilha_do_Campeche_(3443159309).jpg",
      "alt": "Águas claras da Ilha do Campeche"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Ilha_do_Campeche_%283443983556%29.jpg/500px-Ilha_do_Campeche_%283443983556%29.jpg",
      "credito": "Rodrigo Soldon from Rio de Janeiro, Brazil — CC BY 2.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Ilha_do_Campeche_(3443983556).jpg",
      "alt": "Orla da Ilha do Campeche"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Ilha_do_Campeche_e_sua_natureza_exuberante.jpg/500px-Ilha_do_Campeche_e_sua_natureza_exuberante.jpg",
      "credito": "Luluhgomes — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Ilha_do_Campeche_e_sua_natureza_exuberante.jpg",
      "alt": "Natureza da Ilha do Campeche"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Ilha_do_Campeche_um_destino_imperd%C3%ADvel_e_selvagem.jpg/500px-Ilha_do_Campeche_um_destino_imperd%C3%ADvel_e_selvagem.jpg",
      "credito": "Luluhgomes — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Ilha_do_Campeche_um_destino_imperd%C3%ADvel_e_selvagem.jpg",
      "alt": "Ilha do Campeche vista da praia"
    }
  ],
  "fln|Lagoa da Conceição e travessia Lagoa ↔ Barra da Lagoa (barco)": [
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/Lagoa_Da_Conceicao.jpg/500px-Lagoa_Da_Conceicao.jpg",
      "credito": "Tiago de Albuquerque Reis — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Lagoa_Da_Conceicao.jpg",
      "alt": "Lagoa da Conceição"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Lagoa_da_Concei%C3%A7%C3%A3o_-_Florian%C3%B3polis_%281%29.jpg/500px-Lagoa_da_Concei%C3%A7%C3%A3o_-_Florian%C3%B3polis_%281%29.jpg",
      "credito": "Rodrigo.Argenton — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Lagoa_da_Concei%C3%A7%C3%A3o_-_Florian%C3%B3polis_(1).jpg",
      "alt": "Lagoa da Conceição vista do morro"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Vista_da_Lagoa_da_Concei%C3%A7%C3%A3o_-_panoramio.jpg/500px-Vista_da_Lagoa_da_Concei%C3%A7%C3%A3o_-_panoramio.jpg",
      "credito": "Cleison Cipriani — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Vista_da_Lagoa_da_Concei%C3%A7%C3%A3o_-_panoramio.jpg",
      "alt": "Vista panorâmica da Lagoa da Conceição"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/BARCOSLAGOA.jpg/500px-BARCOSLAGOA.jpg",
      "credito": "Boaventuravinicius — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:BARCOSLAGOA.jpg",
      "alt": "Barcos na Lagoa da Conceição"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Boatslagoa01.jpg/500px-Boatslagoa01.jpg",
      "credito": "Boaventuravinicius — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Boatslagoa01.jpg",
      "alt": "Barcos de passeio na Lagoa da Conceição"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Caio_Vilela_Lagoa_Florianopolis_SC_%2840156241304%29.jpg/500px-Caio_Vilela_Lagoa_Florianopolis_SC_%2840156241304%29.jpg",
      "credito": "MTur Destinos — Public domain",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Caio_Vilela_Lagoa_Florianopolis_SC_(40156241304).jpg",
      "alt": "Lagoa da Conceição e os barcos da travessia"
    }
  ],
  "fln|Mercado Público de Florianópolis": [
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Mercado_P%C3%BAblico_-_Florian%C3%B3polis.jpg/500px-Mercado_P%C3%BAblico_-_Florian%C3%B3polis.jpg",
      "credito": "Abreu, H.F. — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Mercado_P%C3%BAblico_-_Florian%C3%B3polis.jpg",
      "alt": "Mercado Público de Florianópolis"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Mercado_P%C3%BAblico_de_Florian%C3%B3polis_%283886761127%29.jpg/500px-Mercado_P%C3%BAblico_de_Florian%C3%B3polis_%283886761127%29.jpg",
      "credito": "Rodrigo Soldon from Rio de Janeiro, Brazil — CC BY 2.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Mercado_P%C3%BAblico_de_Florian%C3%B3polis_(3886761127).jpg",
      "alt": "Fachada do Mercado Público de Florianópolis"
    }
  ],
  "fln|Ponte Hercílio Luz e Parque da Luz": [
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Detalhes_da_estrutura_-_Ponte_Herc%C3%ADlio_Luz.jpg/500px-Detalhes_da_estrutura_-_Ponte_Herc%C3%ADlio_Luz.jpg",
      "credito": "ARS — CC BY 2.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Detalhes_da_estrutura_-_Ponte_Herc%C3%ADlio_Luz.jpg",
      "alt": "Detalhes da estrutura da Ponte Hercílio Luz"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Ponte_Herc%C3%ADlio_Luz_-_Passarela_de_pedestres.jpg/500px-Ponte_Herc%C3%ADlio_Luz_-_Passarela_de_pedestres.jpg",
      "credito": "ARS — CC BY 2.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Ponte_Herc%C3%ADlio_Luz_-_Passarela_de_pedestres.jpg",
      "alt": "Passarela de pedestres da Ponte Hercílio Luz"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Ponte_Herc%C3%ADlio_Luz_FREITASFOTOS_002.jpg/500px-Ponte_Herc%C3%ADlio_Luz_FREITASFOTOS_002.jpg",
      "credito": "FREITASFOTOS — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Ponte_Herc%C3%ADlio_Luz_FREITASFOTOS_002.jpg",
      "alt": "Ponte Hercílio Luz"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/Ponte_Herc%C3%ADlio_Luz_Florian%C3%B3polis_-_Floripa.jpg/500px-Ponte_Herc%C3%ADlio_Luz_Florian%C3%B3polis_-_Floripa.jpg",
      "credito": "Geisa Martins — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Ponte_Herc%C3%ADlio_Luz_Florian%C3%B3polis_-_Floripa.jpg",
      "alt": "Ponte Hercílio Luz sobre a baía"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Ponte_Hercilio_Luz_na_%C3%A9poca_da_reinagura%C3%A7%C3%A3o.jpg/500px-Ponte_Hercilio_Luz_na_%C3%A9poca_da_reinagura%C3%A7%C3%A3o.jpg",
      "credito": "Boaventuravinicius — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Ponte_Hercilio_Luz_na_%C3%A9poca_da_reinagura%C3%A7%C3%A3o.jpg",
      "alt": "Ponte Hercílio Luz na reinauguração"
    }
  ],
  "fln|Projeto Tamar — Centro de Visitantes da Barra da Lagoa": [
    {
      "kind": "foto",
      "url": "https://www.tamar.org.br/fotos/fundacao projeto tamar_floripa01.jpg",
      "credito": "Fundação Projeto Tamar — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://tamar.org.br/noticia1.php?cod=1012",
      "alt": "Centro de Visitantes do Projeto Tamar em Florianópolis"
    },
    {
      "kind": "foto",
      "url": "https://www.tamar.org.br/fotos_news/images/fundacao%20projeto%20tamar_floripa04.jpg",
      "credito": "Fundação Projeto Tamar — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://tamar.org.br/noticia1.php?cod=1012",
      "alt": "Tanques do Centro de Visitantes do Tamar"
    },
    {
      "kind": "foto",
      "url": "https://www.tamar.org.br/fotos_news/images/fundacao%20projeto%20tamar_floripa06.jpg",
      "credito": "Fundação Projeto Tamar — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://tamar.org.br/noticia1.php?cod=1012",
      "alt": "Tartaruga-marinha no Projeto Tamar"
    },
    {
      "kind": "foto",
      "url": "https://www.tamar.org.br/fotos_news/images/fundacao%20projeto%20tamar_floripa05.jpg",
      "credito": "Fundação Projeto Tamar — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://tamar.org.br/noticia1.php?cod=1012",
      "alt": "Projeto Tamar na Barra da Lagoa"
    }
  ],
  "fln|Santo Antônio de Lisboa — núcleo histórico e orla": [
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Florianopilis-Santo_Antonio_de_Lisboa-Praca01.jpg/500px-Florianopilis-Santo_Antonio_de_Lisboa-Praca01.jpg",
      "credito": "Pedrassani — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Florianopilis-Santo_Antonio_de_Lisboa-Praca01.jpg",
      "alt": "Praça de Santo Antônio de Lisboa"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Florianopolis-Santo_Antonio_de_Lisboa-Igreja-01.jpg/500px-Florianopolis-Santo_Antonio_de_Lisboa-Igreja-01.jpg",
      "credito": "Pedrassani — CC BY 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Florianopolis-Santo_Antonio_de_Lisboa-Igreja-01.jpg",
      "alt": "Igreja de Santo Antônio de Lisboa"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Florianopolis-Santo_Antonio_de_Lisboa-Praia01.jpg/500px-Florianopolis-Santo_Antonio_de_Lisboa-Praia01.jpg",
      "credito": "Pedrassani — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Florianopolis-Santo_Antonio_de_Lisboa-Praia01.jpg",
      "alt": "Praia de Santo Antônio de Lisboa"
    }
  ],
  "foz|Dreams Park Show (Dreamland)": [
    {
      "kind": "foto",
      "url": "https://dreamsparkshow.com.br/wp-content/uploads/2026/12/dreams-ice-bar-curiosidades-sobre-o-gelo-1024x536.webp",
      "credito": "Dreams Park Show — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.dreamsparkshow.com.br/",
      "alt": "Dreams Ice Bar"
    },
    {
      "kind": "foto",
      "url": "https://dreamsparkshow.com.br/wp-content/uploads/2026/11/turismo-inclusivo-foz-1024x536.webp",
      "credito": "Dreams Park Show — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.dreamsparkshow.com.br/",
      "alt": "Dreams Park Show, em Foz do Iguaçu"
    },
    {
      "kind": "foto",
      "url": "https://dreamsparkshow.com.br/wp-content/uploads/2021/12/reveillon-dreams-motor-show-1024x536.webp",
      "credito": "Dreams Park Show — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.dreamsparkshow.com.br/",
      "alt": "Dreams Motor Show"
    }
  ],
  "foz|Itaipu Binacional — Itaipu Especial": [
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Itaipu_D%C3%A9cembre_2007_-_Int%C3%A9rieur_du_barrage.jpg/500px-Itaipu_D%C3%A9cembre_2007_-_Int%C3%A9rieur_du_barrage.jpg",
      "credito": "Martin St-Amant (S23678) — CC BY 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Itaipu_D%C3%A9cembre_2007_-_Int%C3%A9rieur_du_barrage.jpg",
      "alt": "Casa de máquinas da Usina de Itaipu"
    }
  ],
  "foz|Itaipu Binacional — Itaipu Panorâmica": [
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Itaipu_Aerea.jpg/500px-Itaipu_Aerea.jpg",
      "credito": "International Hydropower Association (IHA) — CC BY 2.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Itaipu_Aerea.jpg",
      "alt": "Vista aérea da Usina de Itaipu"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Itaipu_geral.jpg/500px-Itaipu_geral.jpg",
      "credito": "Jonas de Carvalho — CC BY-SA 2.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Itaipu_geral.jpg",
      "alt": "Barragem da Usina de Itaipu"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Itaipu_panorama.jpg/500px-Itaipu_panorama.jpg",
      "credito": "John Seb Barber — CC BY 2.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Itaipu_panorama.jpg",
      "alt": "Panorama da Usina de Itaipu"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Itaipu_%C3%A0_noite.jpg/500px-Itaipu_%C3%A0_noite.jpg",
      "credito": "Alan Franco — CC BY-SA 2.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Itaipu_%C3%A0_noite.jpg",
      "alt": "Itaipu iluminada à noite"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Itaipu_204.jpg/500px-Itaipu_204.jpg",
      "credito": "Herr stahlhoefer — Public domain",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Itaipu_204.jpg",
      "alt": "Usina Hidrelétrica de Itaipu"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Itaipu_Eingang.JPG/500px-Itaipu_Eingang.JPG",
      "credito": "Adrian Michael — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Itaipu_Eingang.JPG",
      "alt": "Entrada da Usina de Itaipu"
    }
  ],
  "foz|Marco das Três Fronteiras": [
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Marco_das_3_fronteiras-edit.jpg/500px-Marco_das_3_fronteiras-edit.jpg",
      "credito": "Antonio gil — Public domain",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Marco_das_3_fronteiras-edit.jpg",
      "alt": "Obelisco do Marco das Três Fronteiras"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Marco_das_3_fronteiras.jpg/500px-Marco_das_3_fronteiras.jpg",
      "credito": "Antonio-gil — Public domain",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Marco_das_3_fronteiras.jpg",
      "alt": "Marco das Três Fronteiras"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Marco3FronteirasBrasilFoz.jpg/500px-Marco3FronteirasBrasilFoz.jpg",
      "credito": "SamirNosteb — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Marco3FronteirasBrasilFoz.jpg",
      "alt": "Marco das Três Fronteiras, lado brasileiro"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Marcos_das_Tres_Fronteiras_-_Foz_do_Iguacu.jpg/500px-Marcos_das_Tres_Fronteiras_-_Foz_do_Iguacu.jpg",
      "credito": "Ricardo.pretto — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Marcos_das_Tres_Fronteiras_-_Foz_do_Iguacu.jpg",
      "alt": "Encontro das águas no Marco das Três Fronteiras"
    }
  ],
  "foz|Mesquita Omar Ibn Al-Khattab": [
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/MesquitaFozDoIgua%C3%A7uParanaBrasil.JPG/500px-MesquitaFozDoIgua%C3%A7uParanaBrasil.JPG",
      "credito": "SamirNosteb — CC BY 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:MesquitaFozDoIgua%C3%A7uParanaBrasil.JPG",
      "alt": "Mesquita Omar Ibn Al-Khattab, em Foz do Iguaçu"
    }
  ],
  "foz|Parque Nacional do Iguaçu — Cataratas do Iguaçu (lado brasileiro)": [
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Aerial_Foz_de_Igua%C3%A7u_26_Nov_2005.jpg/500px-Aerial_Foz_de_Igua%C3%A7u_26_Nov_2005.jpg",
      "credito": "Mariordo (Mario Roberto Durán Ortiz) — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Aerial_Foz_de_Igua%C3%A7u_26_Nov_2005.jpg",
      "alt": "Vista aérea das Cataratas do Iguaçu"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/e/ec/Iguacufromair.JPG",
      "credito": "Gerdschenkel — CC BY 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Iguacufromair.JPG",
      "alt": "Cataratas do Iguaçu vistas do ar"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Iguazu_Cataratas2.jpg/500px-Iguazu_Cataratas2.jpg",
      "credito": "Enaldo Valadares — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Iguazu_Cataratas2.jpg",
      "alt": "Cataratas do Iguaçu"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/Iguazu_D%C3%A9cembre_2007_-_Panorama_3.jpg/500px-Iguazu_D%C3%A9cembre_2007_-_Panorama_3.jpg",
      "credito": "Martin St-Amant (S23678) — CC BY 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Iguazu_D%C3%A9cembre_2007_-_Panorama_3.jpg",
      "alt": "Panorama das Cataratas do Iguaçu"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Iguazu_D%C3%A9cembre_2007_-_Panorama_7.jpg/500px-Iguazu_D%C3%A9cembre_2007_-_Panorama_7.jpg",
      "credito": "Martin St-Amant (S23678) — CC BY 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Iguazu_D%C3%A9cembre_2007_-_Panorama_7.jpg",
      "alt": "Panorama das quedas do Iguaçu"
    }
  ],
  "foz|Parque das Aves": [
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Parque_das_Aves-1.JPG/500px-Parque_das_Aves-1.JPG",
      "credito": "Leon petrosyan — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Parque_das_Aves-1.JPG",
      "alt": "Parque das Aves, em Foz do Iguaçu"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Parque_das_Aves-2.JPG/500px-Parque_das_Aves-2.JPG",
      "credito": "Leon petrosyan — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Parque_das_Aves-2.JPG",
      "alt": "Viveiro do Parque das Aves"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Parque_das_Aves-3.JPG/500px-Parque_das_Aves-3.JPG",
      "credito": "Leon petrosyan — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Parque_das_Aves-3.JPG",
      "alt": "Aves no Parque das Aves"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Parque_das_Aves%2C_Foz_do_Iguacu%2C_Brazil-12Feb2011.jpg/500px-Parque_das_Aves%2C_Foz_do_Iguacu%2C_Brazil-12Feb2011.jpg",
      "credito": "Jorge Andrade from Rio de Janeiro, Brazil — CC BY 2.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Parque_das_Aves,_Foz_do_Iguacu,_Brazil-12Feb2011.jpg",
      "alt": "Parque das Aves"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Bare_fronted_piping_guan_at_Parque_das_Aves.jpg/500px-Bare_fronted_piping_guan_at_Parque_das_Aves.jpg",
      "credito": "Manuelito2021consupadre — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Bare_fronted_piping_guan_at_Parque_das_Aves.jpg",
      "alt": "Ave nativa no Parque das Aves"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Cariama_cristata_at_Parque_das_Aves_%28Foz_do_Igua%C3%A7u%29-1.jpg/500px-Cariama_cristata_at_Parque_das_Aves_%28Foz_do_Igua%C3%A7u%29-1.jpg",
      "credito": "Lars Curfs (Grashoofd) — CC BY-SA 3.0 nl",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Cariama_cristata_at_Parque_das_Aves_(Foz_do_Igua%C3%A7u)-1.jpg",
      "alt": "Seriema no Parque das Aves"
    }
  ],
  "foz|Templo Budista Chen Tien": [
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Templo_Budista_de_Foz_do_Igua%C3%A7u.jpg/500px-Templo_Budista_de_Foz_do_Igua%C3%A7u.jpg",
      "credito": "Jonas de Carvalho — CC BY-SA 2.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Templo_Budista_de_Foz_do_Igua%C3%A7u.jpg",
      "alt": "Templo Budista Chen Tien, em Foz do Iguaçu"
    }
  ],
  "foz|Wonder Park Foz — Movie Cars, Show das Águas, Lumina Park e Big Land": [
    {
      "kind": "foto",
      "url": "https://wonderparkfoz.com.br/wp-content/uploads/2025/03/Movie-cars-familia-1024x682.jpg",
      "credito": "Wonder Park Foz — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://wonderparkfoz.com.br/quem-somos/",
      "alt": "Movie Cars, no Wonder Park Foz"
    },
    {
      "kind": "foto",
      "url": "https://wonderparkfoz.com.br/wp-content/uploads/2025/04/moviecars-1024x576.jpeg",
      "credito": "Wonder Park Foz — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://wonderparkfoz.com.br/quem-somos/",
      "alt": "Carros de cinema do Movie Cars"
    },
    {
      "kind": "foto",
      "url": "https://wonderparkfoz.com.br/wp-content/uploads/2025/03/show-das-aguas-1-1024x682.jpeg",
      "credito": "Wonder Park Foz — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://wonderparkfoz.com.br/quem-somos/",
      "alt": "Show das Águas"
    },
    {
      "kind": "foto",
      "url": "https://wonderparkfoz.com.br/wp-content/uploads/2024/12/lumina-park-atraca-para-criancas-no-wonder-park-foz-1024x536.jpg",
      "credito": "Wonder Park Foz — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://wonderparkfoz.com.br/quem-somos/",
      "alt": "Lumina Park"
    },
    {
      "kind": "foto",
      "url": "https://wonderparkfoz.com.br/wp-content/uploads/2025/04/WhatsApp-Image-2025-04-14-at-15.37.38-1-1024x576.jpeg",
      "credito": "Wonder Park Foz — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://wonderparkfoz.com.br/quem-somos/",
      "alt": "Wonder Park Foz"
    }
  ],
  "foz|Yup Star Foz (roda-gigante)": [
    {
      "kind": "foto",
      "url": "https://foz.yupstar.com.br/media/filer_public/60/0d/600d3461-162c-46b4-84b4-5ed9cc7d1ad0/732x620_foz.jpg",
      "credito": "Yup Star Foz — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://foz.yupstar.com.br/",
      "alt": "Roda-gigante Yup Star Foz"
    },
    {
      "kind": "foto",
      "url": "https://foz.yupstar.com.br/media/filer_public/5f/f0/5ff07398-fc0b-4bcc-9b1e-d6ec97021c16/8.jpg",
      "credito": "Yup Star Foz — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://foz.yupstar.com.br/",
      "alt": "Yup Star Foz ao entardecer"
    },
    {
      "kind": "foto",
      "url": "https://foz.yupstar.com.br/media/filer_public/af/11/af11b791-6f9d-4506-a461-93738d369903/10.jpg",
      "credito": "Yup Star Foz — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://foz.yupstar.com.br/",
      "alt": "Cabines da Yup Star Foz"
    },
    {
      "kind": "foto",
      "url": "https://foz.yupstar.com.br/media/filer_public/2b/d8/2bd8d9b4-cd4b-46dc-bbde-391864644259/9.jpg",
      "credito": "Yup Star Foz — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://foz.yupstar.com.br/",
      "alt": "Vista da Yup Star Foz"
    },
    {
      "kind": "foto",
      "url": "https://foz.yupstar.com.br/media/filer_public/b3/2b/b32b8105-e786-44d9-8ffa-7ed5ee02d91e/11.jpg",
      "credito": "Yup Star Foz — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://foz.yupstar.com.br/",
      "alt": "Yup Star Foz iluminada"
    }
  ],
  "rio|AquaRio — Aquário Marinho do Rio": [
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/AquaRio_05.jpg/500px-AquaRio_05.jpg",
      "credito": "Tânia Rêgo/Agência Brasil — CC BY 2.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:AquaRio_05.jpg",
      "alt": "Interior do AquaRio"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/AquaRio_14.jpg/500px-AquaRio_14.jpg",
      "credito": "Tânia Rêgo/Agência Brasil — CC BY 2.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:AquaRio_14.jpg",
      "alt": "Tanque do AquaRio"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Telhado_Solar_AquaRio.jpg/500px-Telhado_Solar_AquaRio.jpg",
      "credito": "Mwaldeck — Public domain",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Telhado_Solar_AquaRio.jpg",
      "alt": "Telhado solar do AquaRio"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/AquaRio_RioStar.jpg/500px-AquaRio_RioStar.jpg",
      "credito": "Mwaldeck — Public domain",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:AquaRio_RioStar.jpg",
      "alt": "AquaRio e a roda-gigante ao fundo"
    }
  ],
  "rio|Bondinho Pão de Açúcar": [
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Bondinho_do_P%C3%A3o_de_A%C3%A7%C3%BAcar.jpg/500px-Bondinho_do_P%C3%A3o_de_A%C3%A7%C3%BAcar.jpg",
      "credito": "Halley Pacheco de Oliveira — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Bondinho_do_P%C3%A3o_de_A%C3%A7%C3%BAcar.jpg",
      "alt": "Bondinho do Pão de Açúcar"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Bondinho_do_P%C3%A3o_de_A%C3%A7%C3%BAcar_by_Diego_Baravelli.jpg/500px-Bondinho_do_P%C3%A3o_de_A%C3%A7%C3%BAcar_by_Diego_Baravelli.jpg",
      "credito": "Diego Baravelli — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Bondinho_do_P%C3%A3o_de_A%C3%A7%C3%BAcar_by_Diego_Baravelli.jpg",
      "alt": "Bondinho subindo o Pão de Açúcar"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Cable_Car_Coming_Up_to_the_Sugarloaf_Mountain.jpg/500px-Cable_Car_Coming_Up_to_the_Sugarloaf_Mountain.jpg",
      "credito": "Donatas Dabravolskas — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Cable_Car_Coming_Up_to_the_Sugarloaf_Mountain.jpg",
      "alt": "Bondinho chegando ao Pão de Açúcar"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/63734937_bondinho4.jpg/500px-63734937_bondinho4.jpg",
      "credito": "Autor desconhecido — Public domain",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:63734937_bondinho4.jpg",
      "alt": "Bondinho do Pão de Açúcar em foto antiga"
    }
  ],
  "rio|Cristo Redentor — Trem do Corcovado": [
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/1_cristor_redentor_2014.jpg/500px-1_cristor_redentor_2014.jpg",
      "credito": "Chensiyuan — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:1_cristor_redentor_2014.jpg",
      "alt": "Cristo Redentor visto de frente"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Christ_the_Redeemer-%28Corcovado%29_front_view.jpg/500px-Christ_the_Redeemer-%28Corcovado%29_front_view.jpg",
      "credito": "Mucio Scorzelli — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Christ_the_Redeemer-(Corcovado)_front_view.jpg",
      "alt": "Cristo Redentor, vista frontal"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Christ_the_Redeemer_-_Cristo_Redentor.jpg/500px-Christ_the_Redeemer_-_Cristo_Redentor.jpg",
      "credito": "Arne Müseler — CC BY-SA 3.0 de",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Christ_the_Redeemer_-_Cristo_Redentor.jpg",
      "alt": "Cristo Redentor sobre o Corcovado"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Cristo3-14062007.jpg/500px-Cristo3-14062007.jpg",
      "credito": "Ricardo Stuckert/PR — CC BY 3.0 br",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Cristo3-14062007.jpg",
      "alt": "Cristo Redentor ao entardecer"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Cristo_Redentor_-_Rio_de_Janeiro_-_20230321170956.jpg/500px-Cristo_Redentor_-_Rio_de_Janeiro_-_20230321170956.jpg",
      "credito": "Donatas Dabravolskas — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Cristo_Redentor_-_Rio_de_Janeiro_-_20230321170956.jpg",
      "alt": "Cristo Redentor e a paisagem do Rio"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Cristo_Redentor_-_Rio_de_Janeiro_-_20240411064509.jpg/500px-Cristo_Redentor_-_Rio_de_Janeiro_-_20240411064509.jpg",
      "credito": "Donatas Dabravolskas — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Cristo_Redentor_-_Rio_de_Janeiro_-_20240411064509.jpg",
      "alt": "Cristo Redentor ao amanhecer"
    }
  ],
  "rio|Escadaria Selarón, Arcos da Lapa e Bonde de Santa Teresa": [
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Escadaria_Selar%C3%B3n_-_Rio_de_Janeiro_-_20240417062601.jpg/500px-Escadaria_Selar%C3%B3n_-_Rio_de_Janeiro_-_20240417062601.jpg",
      "credito": "Donatas Dabravolskas — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Escadaria_Selar%C3%B3n_-_Rio_de_Janeiro_-_20240417062601.jpg",
      "alt": "Escadaria Selarón"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/BR-rio-esc-selaron-1.jpg/500px-BR-rio-esc-selaron-1.jpg",
      "credito": "Balou46 — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:BR-rio-esc-selaron-1.jpg",
      "alt": "Degraus coloridos da Escadaria Selarón"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/BR-rio-esc-selaron-2.jpg/500px-BR-rio-esc-selaron-2.jpg",
      "credito": "Balou46 — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:BR-rio-esc-selaron-2.jpg",
      "alt": "Azulejos da Escadaria Selarón"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/BR-rio-esc-selaron-3.jpg/500px-BR-rio-esc-selaron-3.jpg",
      "credito": "Balou46 — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:BR-rio-esc-selaron-3.jpg",
      "alt": "Escadaria Selarón vista de cima"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Arcos_de_Lapa.jpg/500px-Arcos_de_Lapa.jpg",
      "credito": "Anabela plos — CC BY 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Arcos_de_Lapa.jpg",
      "alt": "Arcos da Lapa"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/2018_Rio_de_Janeiro_-_Aqueduto_da_Carioca.jpg/500px-2018_Rio_de_Janeiro_-_Aqueduto_da_Carioca.jpg",
      "credito": "Felipe Restrepo Acosta — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:2018_Rio_de_Janeiro_-_Aqueduto_da_Carioca.jpg",
      "alt": "Aqueduto da Carioca (Arcos da Lapa)"
    }
  ],
  "rio|Jardim Botânico do Rio de Janeiro": [
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Aleia_Barbosa_Rodrigues%2C_no_Jardim_Bot%C3%A2nico_do_Rio_de_Janeiro_-_Brasil.jpg/500px-Aleia_Barbosa_Rodrigues%2C_no_Jardim_Bot%C3%A2nico_do_Rio_de_Janeiro_-_Brasil.jpg",
      "credito": "feliven — CC BY 2.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Aleia_Barbosa_Rodrigues,_no_Jardim_Bot%C3%A2nico_do_Rio_de_Janeiro_-_Brasil.jpg",
      "alt": "Alameda das Palmeiras (Aleia Barbosa Rodrigues)"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Jardim_Japon%C3%AAs%2C_Jardim_Bot%C3%A2nico_-_Botanical_garden_%283903335809%29.jpg/500px-Jardim_Japon%C3%AAs%2C_Jardim_Bot%C3%A2nico_-_Botanical_garden_%283903335809%29.jpg",
      "credito": "Rodrigo Soldon from Rio de Janeiro, Brazil — CC BY 2.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Jardim_Japon%C3%AAs,_Jardim_Bot%C3%A2nico_-_Botanical_garden_(3903335809).jpg",
      "alt": "Jardim Japonês do Jardim Botânico"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Orquid%C3%A1rio_Jardim_Bot%C3%A2nico_2.jpg/500px-Orquid%C3%A1rio_Jardim_Bot%C3%A2nico_2.jpg",
      "credito": "Gabriel Mattos de Oliveira — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Orquid%C3%A1rio_Jardim_Bot%C3%A2nico_2.jpg",
      "alt": "Orquidário do Jardim Botânico"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Vit%C3%B3rias_R%C3%A9gias_do_Jardim_Bot%C3%A2nico.jpg/500px-Vit%C3%B3rias_R%C3%A9gias_do_Jardim_Bot%C3%A2nico.jpg",
      "credito": "Dudamedeirosss — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Vit%C3%B3rias_R%C3%A9gias_do_Jardim_Bot%C3%A2nico.jpg",
      "alt": "Vitórias-régias no lago do Jardim Botânico"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Bertichem_1856_jardim_botanico_rio_janeiro.jpg/500px-Bertichem_1856_jardim_botanico_rio_janeiro.jpg",
      "credito": "P. G. Bertichem — Public domain",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Bertichem_1856_jardim_botanico_rio_janeiro.jpg",
      "alt": "Jardim Botânico em gravura de 1856"
    }
  ],
  "rio|MAR — Museu de Arte do Rio": [
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Museu_de_Arte_do_Rio_3.jpg/500px-Museu_de_Arte_do_Rio_3.jpg",
      "credito": "Mwaldeck — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Museu_de_Arte_do_Rio_3.jpg",
      "alt": "Museu de Arte do Rio (MAR)"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Pra%C3%A7a_Mau%C3%A1_11_2015_Rio_708.JPG/500px-Pra%C3%A7a_Mau%C3%A1_11_2015_Rio_708.JPG",
      "credito": "Mariordo (Mario Roberto Durán Ortiz) — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Pra%C3%A7a_Mau%C3%A1_11_2015_Rio_708.JPG",
      "alt": "Praça Mauá, em frente ao MAR"
    }
  ],
  "rio|Museu do Amanhã": [
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Museu_do_Amanha_05_2016_Rio_2085.jpg/500px-Museu_do_Amanha_05_2016_Rio_2085.jpg",
      "credito": "Mariordo (Mario Roberto Durán Ortiz) — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Museu_do_Amanha_05_2016_Rio_2085.jpg",
      "alt": "Fachada do Museu do Amanhã"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Museu_do_Amanh%C3%A3_em_sua_inaugura%C3%A7%C3%A3o_01.jpg/500px-Museu_do_Amanh%C3%A3_em_sua_inaugura%C3%A7%C3%A3o_01.jpg",
      "credito": "Tomaz Silva/Agência Brasil — CC BY 3.0 br",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Museu_do_Amanh%C3%A3_em_sua_inaugura%C3%A7%C3%A3o_01.jpg",
      "alt": "Museu do Amanhã na inauguração"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Museu_do_Amanh%C3%A3_em_sua_inaugura%C3%A7%C3%A3o_09.jpg/500px-Museu_do_Amanh%C3%A3_em_sua_inaugura%C3%A7%C3%A3o_09.jpg",
      "credito": "Tomaz Silva/Agência Brasil — CC BY 3.0 br",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Museu_do_Amanh%C3%A3_em_sua_inaugura%C3%A7%C3%A3o_09.jpg",
      "alt": "Museu do Amanhã e a Praça Mauá"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Museu_do_Amanh%C3%A3_em_sua_inaugura%C3%A7%C3%A3o_14.jpg/500px-Museu_do_Amanh%C3%A3_em_sua_inaugura%C3%A7%C3%A3o_14.jpg",
      "credito": "Tomaz Silva/Agência Brasil — CC BY 3.0 br",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Museu_do_Amanh%C3%A3_em_sua_inaugura%C3%A7%C3%A3o_14.jpg",
      "alt": "Museu do Amanhã visto da praça"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Museu_do_Amanh%C3%A3_em_sua_inaugura%C3%A7%C3%A3o_16.jpg/500px-Museu_do_Amanh%C3%A3_em_sua_inaugura%C3%A7%C3%A3o_16.jpg",
      "credito": "Tomaz Silva/Agência Brasil — CC BY 3.0 br",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Museu_do_Amanh%C3%A3_em_sua_inaugura%C3%A7%C3%A3o_16.jpg",
      "alt": "Entorno do Museu do Amanhã"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Museu_do_Amanh%C3%A3_rio.jpg/500px-Museu_do_Amanh%C3%A3_rio.jpg",
      "credito": "Arne Müseler — CC BY-SA 3.0 de",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Museu_do_Amanh%C3%A3_rio.jpg",
      "alt": "Museu do Amanhã à beira da baía"
    }
  ],
  "rio|Parque Lage e Forte de Copacabana": [
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Parque_Lage%2C_Rio_de_Janeiro.jpg/500px-Parque_Lage%2C_Rio_de_Janeiro.jpg",
      "credito": "Wilfredo Rodríguez (Wilfredor) — CC0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Parque_Lage,_Rio_de_Janeiro.jpg",
      "alt": "Parque Lage"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Cavalari%C3%A7a_Parque_Lage.jpg/500px-Cavalari%C3%A7a_Parque_Lage.jpg",
      "credito": "Daniel Basilio — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Cavalari%C3%A7a_Parque_Lage.jpg",
      "alt": "Cavalariça do Parque Lage"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Que_Vista%21_-_Parque_Lage.jpg/500px-Que_Vista%21_-_Parque_Lage.jpg",
      "credito": "Alexandre Cesar Salem e Silva — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Que_Vista!_-_Parque_Lage.jpg",
      "alt": "Vista a partir do Parque Lage"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Forte_de_Copacabana_-_Rio_Brasil.jpg/500px-Forte_de_Copacabana_-_Rio_Brasil.jpg",
      "credito": "Boris Lessa — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Forte_de_Copacabana_-_Rio_Brasil.jpg",
      "alt": "Forte de Copacabana"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Forte_de_Copacabana_panorama.jpg/500px-Forte_de_Copacabana_panorama.jpg",
      "credito": "Gabriel Heusi/Brasil2016.gov.br — CC BY 3.0 br",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Forte_de_Copacabana_panorama.jpg",
      "alt": "Panorama do Forte de Copacabana"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/4/48/Museu_Hist%C3%B3rico_do_Ex%C3%A9rcito_%28Forte_de_Copacabana%29.png",
      "credito": "Exército Brasileiro — Public domain",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Museu_Hist%C3%B3rico_do_Ex%C3%A9rcito_(Forte_de_Copacabana).png",
      "alt": "Museu Histórico do Exército, no Forte de Copacabana"
    }
  ],
  "rio|Parque Nacional da Tijuca (setores Floresta, Serra da Carioca e Pedra Bonita/Gávea)": [
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Floresta_da_Tijuca_06.jpg/500px-Floresta_da_Tijuca_06.jpg",
      "credito": "Halley Pacheco de Oliveira — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Floresta_da_Tijuca_06.jpg",
      "alt": "Floresta da Tijuca"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Floresta_da_Tijuca_60.jpg/500px-Floresta_da_Tijuca_60.jpg",
      "credito": "Halley Pacheco de Oliveira — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Floresta_da_Tijuca_60.jpg",
      "alt": "Trilha na Floresta da Tijuca"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Floresta_da_Tijuca_e_Pedra_da_G%C3%A1vea.jpg/500px-Floresta_da_Tijuca_e_Pedra_da_G%C3%A1vea.jpg",
      "credito": "Anacarla az — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Floresta_da_Tijuca_e_Pedra_da_G%C3%A1vea.jpg",
      "alt": "Floresta da Tijuca e Pedra da Gávea"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Macaco_na_Floresta_da_Tijuca.jpg/500px-Macaco_na_Floresta_da_Tijuca.jpg",
      "credito": "Rdelfino — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Macaco_na_Floresta_da_Tijuca.jpg",
      "alt": "Macaco na Floresta da Tijuca"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Panor%C3%A2mica_da_Floresta_da_Tijuca_a_partir_do_Pico_do_Papagaio.jpg/500px-Panor%C3%A2mica_da_Floresta_da_Tijuca_a_partir_do_Pico_do_Papagaio.jpg",
      "credito": "Renato.moura.b — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Panor%C3%A2mica_da_Floresta_da_Tijuca_a_partir_do_Pico_do_Papagaio.jpg",
      "alt": "Vista da Floresta da Tijuca a partir do Pico do Papagaio"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Vista_chinesa.jpg/500px-Vista_chinesa.jpg",
      "credito": "G Furtado — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Vista_chinesa.jpg",
      "alt": "Vista Chinesa, na Floresta da Tijuca"
    }
  ],
  "rio|Tour Maracanã": [
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Est%C3%A1dio_Maracan%C3%A3_1_by_Diego_Baravelli.jpg/500px-Est%C3%A1dio_Maracan%C3%A3_1_by_Diego_Baravelli.jpg",
      "credito": "Diego Baravelli — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Est%C3%A1dio_Maracan%C3%A3_1_by_Diego_Baravelli.jpg",
      "alt": "Estádio do Maracanã"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Maracana_2022.jpg/500px-Maracana_2022.jpg",
      "credito": "Arne Müseler — CC BY-SA 3.0 de",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Maracana_2022.jpg",
      "alt": "Maracanã"
    }
  ],
  "rio|Yup Star Rio (roda-gigante)": [
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Rio_Star.jpg/500px-Rio_Star.jpg",
      "credito": "Agent010 — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Rio_Star.jpg",
      "alt": "Roda-gigante Rio Star (atual Yup Star Rio)"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/RioStar_2019-10-31_1.jpg/500px-RioStar_2019-10-31_1.jpg",
      "credito": "Mwaldeck — Public domain",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:RioStar_2019-10-31_1.jpg",
      "alt": "Roda-gigante na zona portuária do Rio"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/RioStar_2019-10-31_2.jpg/500px-RioStar_2019-10-31_2.jpg",
      "credito": "Mwaldeck — Public domain",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:RioStar_2019-10-31_2.jpg",
      "alt": "Cabines da roda-gigante Rio Star"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/RioStar_2019-10-31_3.jpg/500px-RioStar_2019-10-31_3.jpg",
      "credito": "Mwaldeck — Public domain",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:RioStar_2019-10-31_3.jpg",
      "alt": "Roda-gigante Rio Star vista de baixo"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/RioStar_2019-12-22_1.jpg/500px-RioStar_2019-12-22_1.jpg",
      "credito": "Mwaldeck — Public domain",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:RioStar_2019-12-22_1.jpg",
      "alt": "Roda-gigante Rio Star ao entardecer"
    },
    {
      "kind": "foto",
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/RioStar_2019-12-22_2.jpg/500px-RioStar_2019-12-22_2.jpg",
      "credito": "Mwaldeck — Public domain",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:RioStar_2019-12-22_2.jpg",
      "alt": "Roda-gigante Rio Star e o entorno do AquaRio"
    }
  ],
  "mco|Barco pelas Nove Ilhas (Lagoa Mundaú)": [
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/4/4c/Lagoa_do_Pontal.jpg",
      "credito": "Cicero Baptista — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Lagoa_do_Pontal.jpg",
      "alt": "Lagoa no Pontal da Barra, Maceió"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/3/3b/Pontal_da_Barra_-_Porto_das_Canoas_-_Pra%C3%A7a_Am%C3%A9rico_Cust%C3%B3dio.jpg",
      "credito": "Rveralli — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Pontal_da_Barra_-_Porto_das_Canoas_-_Pra%C3%A7a_Am%C3%A9rico_Cust%C3%B3dio.jpg",
      "alt": "Porto das Canoas, Pontal da Barra"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/8/84/Porto_das_Canoas_-_Pra%C3%A7a_Am%C3%A9rico_Cust%C3%B3dio.jpg",
      "credito": "Rveralli — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Porto_das_Canoas_-_Pra%C3%A7a_Am%C3%A9rico_Cust%C3%B3dio.jpg",
      "alt": "Canoas no Pontal da Barra, Maceió"
    }
  ],
  "mco|Bate-volta a Maragogi (Galés)": [
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/3/3d/Corais_de_Maragogi.jpg",
      "credito": "Mayane K Baumgärtner — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Corais_de_Maragogi.jpg",
      "alt": "Corais de Maragogi, Alagoas"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/d/d5/Barreira_de_corais_em_Maragogi-AL_-_panoramio.jpg",
      "credito": "enioprado — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Barreira_de_corais_em_Maragogi-AL_-_panoramio.jpg",
      "alt": "Barreira de corais em Maragogi"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/7/7d/Mar_de_Maragogi.jpg",
      "credito": "Alessandra Chanquet — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Mar_de_Maragogi.jpg",
      "alt": "Mar de Maragogi, Alagoas"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/e/e9/Balsa_em_Maragogi.JPG",
      "credito": "Fabiana Dias Canzian — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Balsa_em_Maragogi.JPG",
      "alt": "Balsa em Maragogi, Alagoas"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/3/3c/Maragogi%2C_Alagoas%2C_Brazil_%2851383254672%29.jpg",
      "credito": "Daniel Alves from Brazil — Public domain",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Maragogi,_Alagoas,_Brazil_(51383254672).jpg",
      "alt": "Praia de Maragogi, Alagoas"
    }
  ],
  "mco|Bate-volta à Praia do Gunga": [
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/7/7e/Praia_do_Gunga.jpg",
      "credito": "Stefanie Schwarz — CC BY-SA 2.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Praia_do_Gunga.jpg",
      "alt": "Praia do Gunga, Alagoas"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/f/f0/Mirante_Praia_do_Gunga.jpg",
      "credito": "Clarissa Herz — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Mirante_Praia_do_Gunga.jpg",
      "alt": "Mirante da Praia do Gunga"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/8/88/Bares_do_Gunga.JPG",
      "credito": "Bernadete Hurtado — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Bares_do_Gunga.JPG",
      "alt": "Bares da Praia do Gunga"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/1/1f/Planta%C3%A7%C3%A3o_Coqueiros_-_Praia_do_Gunga.jpg",
      "credito": "CLAITON LUIS MORAES — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Planta%C3%A7%C3%A3o_Coqueiros_-_Praia_do_Gunga.jpg",
      "alt": "Coqueiral da Praia do Gunga"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/a/ae/Lagoa_meets_Ocean_in_Gunga.jpg",
      "credito": "Leonardo Montecchi — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Lagoa_meets_Ocean_in_Gunga.jpg",
      "alt": "Encontro da lagoa com o mar no Gunga"
    }
  ],
  "mco|Capitão Nikolas Beach Club — Carro Quebrado": [
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/5/56/Jangada_-_Praia_de_Carro_Quebrado_-_Alagoas_%288403204006%29.jpg",
      "credito": "Cícero R. C. Omena — CC BY 2.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Jangada_-_Praia_de_Carro_Quebrado_-_Alagoas_(8403204006).jpg",
      "alt": "Jangada na Praia de Carro Quebrado, Alagoas"
    }
  ],
  "mco|City Tour Maceió": [
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/2/2d/Farol_de_Ponta_Verde_-_Macei%C3%B3_-_Alagoas_%2816364669419%29.jpg",
      "credito": "Marinelson Almeida - Traveling through Brazil from Niteroi, Brasil — CC BY 2.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Farol_de_Ponta_Verde_-_Macei%C3%B3_-_Alagoas_(16364669419).jpg",
      "alt": "Farol de Ponta Verde, Maceió"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/b/bf/Igreja_Bom_Jesus_dos_Mart%C3%ADrios_%28Macei%C3%B3-AL%29.jpg",
      "credito": "WiredAlexandria — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Igreja_Bom_Jesus_dos_Mart%C3%ADrios_(Macei%C3%B3-AL).jpg",
      "alt": "Igreja Bom Jesus dos Martírios, Maceió"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/9/95/Jaragu%C3%A1%2C_Macei%C3%B3_%2851264141123%29.jpg",
      "credito": "Daniel Alves from Brazil — Public domain",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Jaragu%C3%A1,_Macei%C3%B3_(51264141123).jpg",
      "alt": "Bairro do Jaraguá, Maceió"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/f/f1/Centro%2C_Macei%C3%B3_%2851264084693%29.jpg",
      "credito": "Daniel Alves from Brazil — Public domain",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Centro,_Macei%C3%B3_(51264084693).jpg",
      "alt": "Centro de Maceió"
    }
  ],
  "mco|Dunas de Marapé (Jequiá da Praia)": [
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/f/fc/Fal%C3%A9sias_de_Jequi%C3%A1_da_Praia_-_AL.JPG",
      "credito": "Gilson Candido — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Fal%C3%A9sias_de_Jequi%C3%A1_da_Praia_-_AL.JPG",
      "alt": "Falésias de Jequiá da Praia, Alagoas"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/4/45/Jequi%C3%A1_-_Duas_Barras.jpg",
      "credito": "Julice Aristides — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Jequi%C3%A1_-_Duas_Barras.jpg",
      "alt": "Praia de Duas Barras, Jequiá da Praia"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/1/17/Fal%C3%A9sias_da_praia_de_Jacarecica_do_Sul_01.jpg",
      "credito": "Sunny Kelma Oliveira Miranda — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Fal%C3%A9sias_da_praia_de_Jacarecica_do_Sul_01.jpg",
      "alt": "Falésias de Jacarecica do Sul, Jequiá da Praia"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/e/e8/Vegeta%C3%A7%C3%A3o_aqu%C3%A1tica_da_lagoa_do_Jequi%C3%A1_da_Praia.jpeg",
      "credito": "Desconhecido — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Vegeta%C3%A7%C3%A3o_aqu%C3%A1tica_da_lagoa_do_Jequi%C3%A1_da_Praia.jpeg",
      "alt": "Lagoa de Jequiá da Praia"
    }
  ],
  "mco|Feira e Pavilhão do Artesanato da Pajuçara": [
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/6/67/Feirinha_de_Artesanato_da_Paju%C3%A7ara.jpg",
      "credito": "Unknown authorUnknown author — CC BY 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Feirinha_de_Artesanato_da_Paju%C3%A7ara.jpg",
      "alt": "Feirinha de Artesanato da Pajuçara, Maceió"
    }
  ],
  "mco|Foz do Rio São Francisco (Piaçabuçu)": [
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/8/8a/Coqueiros_-_Foz_do_S%C3%A3o_Francisco_-_panoramio.jpg",
      "credito": "laesteves — CC BY 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Coqueiros_-_Foz_do_S%C3%A3o_Francisco_-_panoramio.jpg",
      "alt": "Coqueiros na foz do Rio São Francisco"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/7/75/Barco_no_Rio_S%C3%A3o_Francisco_%2849932723046%29.jpg",
      "credito": "Rafael Vianna Croffi from São Paulo, Brazil — CC BY 2.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Barco_no_Rio_S%C3%A3o_Francisco_(49932723046).jpg",
      "alt": "Barco no Rio São Francisco, Piaçabuçu"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/a/a0/Rio_S%C3%A3o_Francisco_em_Pia%C3%A7abu%C3%A7u-Al.jpg",
      "credito": "Luiz Pantoja from São Paulo — CC BY 2.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Rio_S%C3%A3o_Francisco_em_Pia%C3%A7abu%C3%A7u-Al.jpg",
      "alt": "Rio São Francisco em Piaçabuçu"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/5/5c/Pia%C3%A7abu%C3%A7u_%28Rio_S%C3%A3o_Francisco%29.JPG",
      "credito": "Miltonviegas — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Pia%C3%A7abu%C3%A7u_(Rio_S%C3%A3o_Francisco).JPG",
      "alt": "Rio São Francisco em Piaçabuçu"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/3/3e/%C3%81REA_DE_PROTE%C3%87%C3%83O_AMBIENTAL_DE_PIA%C3%87ABU%C3%87U-AL_%281%29.jpg",
      "credito": "Farol da Foz Ecoturismo — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:%C3%81REA_DE_PROTE%C3%87%C3%83O_AMBIENTAL_DE_PIA%C3%87ABU%C3%87U-AL_(1).jpg",
      "alt": "APA de Piaçabuçu, Alagoas"
    }
  ],
  "mco|Hibiscus Beach Club — day use (Ipioca)": [
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/c/c0/Equatorais_flora_in_Ipioca%2C_Macei%C3%B2_-_Brasil_-_panoramio.jpg",
      "credito": "patano — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Equatorais_flora_in_Ipioca,_Macei%C3%B2_-_Brasil_-_panoramio.jpg",
      "alt": "Vegetação da praia de Ipioca, Maceió"
    }
  ],
  "mco|Jangada às piscinas naturais da Pajuçara": [
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/4/4e/Jangadas_na_Praia_de_Paju%C3%A7ara.jpg",
      "credito": "Claudiorpmsousa — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Jangadas_na_Praia_de_Paju%C3%A7ara.jpg",
      "alt": "Jangadas na Praia de Pajuçara, Maceió"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/d/dd/Paju%C3%A7ara.jpg",
      "credito": "Dario Sanches — CC BY-SA 2.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Paju%C3%A7ara.jpg",
      "alt": "Praia de Pajuçara, Maceió"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/8/81/Maceio02.jpg",
      "credito": "Adriano Ribeiro — CC BY-SA 2.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Maceio02.jpg",
      "alt": "Jangadas em Maceió"
    }
  ],
  "mco|Museu Théo Brandão de Antropologia e Folclore": [
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/4/4f/Museu_Th%C3%A9o_Brand%C3%A3o.jpg",
      "credito": "Blogilberto — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Museu_Th%C3%A9o_Brand%C3%A3o.jpg",
      "alt": "Museu Théo Brandão, Maceió"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/b/b1/Museu_Th%C3%A9o_Brand%C3%A3o_de_Antropologia_e_Folclore.jpg",
      "credito": "Blogilberto — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Museu_Th%C3%A9o_Brand%C3%A3o_de_Antropologia_e_Folclore.jpg",
      "alt": "Museu Théo Brandão de Antropologia e Folclore"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/a/a8/Fim_de_tarde_no_Museu_Th%C3%A9o_Brand%C3%A3o.jpg",
      "credito": "Anna Clara Souza Sales — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Fim_de_tarde_no_Museu_Th%C3%A9o_Brand%C3%A3o.jpg",
      "alt": "Fim de tarde no Museu Théo Brandão"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/a/a7/Av._da_Paz_e_antigo_Palacete_dos_Machado%2C_atual_Museu_Th%C3%A9o_Brand%C3%A3o%2C_RELU_%2801%29.jpg",
      "credito": "Grupo de Pesquisa Representações do Lugar (RELU) — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Av._da_Paz_e_antigo_Palacete_dos_Machado,_atual_Museu_Th%C3%A9o_Brand%C3%A3o,_RELU_(01).jpg",
      "alt": "Palacete dos Machado, atual Museu Théo Brandão"
    }
  ],
  "mco|Pontal da Barra — rendeiras do filé": [
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/4/49/Alagoas_-_Texturas.jpg",
      "credito": "Dlaurini — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Alagoas_-_Texturas.jpg",
      "alt": "Textura do bordado filé de Alagoas"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/c/c9/Alagoas_-_Texturas-2.jpg",
      "credito": "Dlaurini — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Alagoas_-_Texturas-2.jpg",
      "alt": "Textura do bordado filé de Alagoas"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/2/23/Pontal_da_Barra_-_Igreja_de_S%C3%A3o_Sebasti%C3%A3o.jpg",
      "credito": "Rveralli — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Pontal_da_Barra_-_Igreja_de_S%C3%A3o_Sebasti%C3%A3o.jpg",
      "alt": "Igreja de São Sebastião, Pontal da Barra"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/3/3b/Pontal_da_Barra_-_Porto_das_Canoas_-_Pra%C3%A7a_Am%C3%A9rico_Cust%C3%B3dio.jpg",
      "credito": "Rveralli — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Pontal_da_Barra_-_Porto_das_Canoas_-_Pra%C3%A7a_Am%C3%A9rico_Cust%C3%B3dio.jpg",
      "alt": "Porto das Canoas, Pontal da Barra"
    }
  ],
  "mco|Praia do Francês + tour panorâmico por Maceió": [
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/b/b2/Praia_do_Franc%C3%AAs%2C_Alagoas_%2851427608181%29.jpg",
      "credito": "Daniel Alves from Brazil — Public domain",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Praia_do_Franc%C3%AAs,_Alagoas_(51427608181).jpg",
      "alt": "Praia do Francês, Alagoas"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/e/e4/Fim_de_Tarde_na_Praia_do_Franc%C3%AAs_-_AL.jpg",
      "credito": "Alexsandro cavalcante ferreira — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Fim_de_Tarde_na_Praia_do_Franc%C3%AAs_-_AL.jpg",
      "alt": "Fim de tarde na Praia do Francês"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/8/86/Praia_do_Franc%C3%AAs_-_Arrecifes.jpg",
      "credito": "www.guiapraiadofrances.com.br — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Praia_do_Franc%C3%AAs_-_Arrecifes.jpg",
      "alt": "Arrecifes da Praia do Francês"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/2/2d/Farol_de_Ponta_Verde_-_Macei%C3%B3_-_Alagoas_%2816364669419%29.jpg",
      "credito": "Marinelson Almeida - Traveling through Brazil from Niteroi, Brasil — CC BY 2.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Farol_de_Ponta_Verde_-_Macei%C3%B3_-_Alagoas_(16364669419).jpg",
      "alt": "Farol de Ponta Verde, Maceió"
    }
  ],
  "nor|Barco dos golfinhos (Em Noronha)": [
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/e/e6/Baia_dos_Golfinhos_1.JPG",
      "credito": "Adelano Lázaro — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Baia_dos_Golfinhos_1.JPG",
      "alt": "Baía dos Golfinhos, Fernando de Noronha"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/9/94/Baia_dos_Golfinhos_2.JPG",
      "credito": "Adelano Lázaro — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Baia_dos_Golfinhos_2.JPG",
      "alt": "Baía dos Golfinhos, Fernando de Noronha"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/3/34/Baia_dos_Golfinhos_3.JPG",
      "credito": "Adelano Lázaro — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Baia_dos_Golfinhos_3.JPG",
      "alt": "Baía dos Golfinhos, Fernando de Noronha"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/9/9f/Baia_dos_Golfinhos_4.JPG",
      "credito": "Adelano Lázaro — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Baia_dos_Golfinhos_4.JPG",
      "alt": "Baía dos Golfinhos, Fernando de Noronha"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/f/f3/Fernando_de_Noronha_-_Mirantes_dos_Golfinhos%2C_Ba%C3%ADa_do_Sancho.JPG",
      "credito": "Emerson Fernandes da Cunha — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Fernando_de_Noronha_-_Mirantes_dos_Golfinhos,_Ba%C3%ADa_do_Sancho.JPG",
      "alt": "Mirante dos Golfinhos e Baía do Sancho"
    }
  ],
  "nor|Barco tradicional (Atalaia Noronha)": [
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/0/04/033vista_do_porto.jpg",
      "credito": "Anaximandrogabriel — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:033vista_do_porto.jpg",
      "alt": "Vista do porto de Santo Antônio, Noronha"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/6/6d/11_Porto_de_Santo_Ant%C3%B4nio_01.jpg",
      "credito": "Adelano Lázaro — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:11_Porto_de_Santo_Ant%C3%B4nio_01.jpg",
      "alt": "Porto de Santo Antônio, Noronha"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/4/44/11_Porto_de_Santo_Ant%C3%B4nio_02.jpg",
      "credito": "Adelano Lázaro — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:11_Porto_de_Santo_Ant%C3%B4nio_02.jpg",
      "alt": "Porto de Santo Antônio, Noronha"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/e/e8/Arquip%C3%A9lago_Fernando_de_Noronha.JPG",
      "credito": "Rosely Miranda — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Arquip%C3%A9lago_Fernando_de_Noronha.JPG",
      "alt": "Arquipélago de Fernando de Noronha visto do mar"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/0/0d/Arquip%C3%A9lago_de_Fernando_de_Noronha_01.jpg",
      "credito": "Elisangela Rocha — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Arquip%C3%A9lago_de_Fernando_de_Noronha_01.jpg",
      "alt": "Arquipélago de Fernando de Noronha"
    }
  ],
  "nor|Entardecer VIP (Em Noronha)": [
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/0/09/Entardecer_na_Praia_do_Sancho.jpg",
      "credito": "Mjmenossi — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Entardecer_na_Praia_do_Sancho.jpg",
      "alt": "Entardecer na Praia do Sancho"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/9/9e/Final_do_dia_no_Sancho.jpg",
      "credito": "Carolina Sallouti Allegrini — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Final_do_dia_no_Sancho.jpg",
      "alt": "Final do dia no Sancho, Noronha"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/a/aa/028por_do_sol_forte_dos_remedios.jpg",
      "credito": "Anaximandrogabriel — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:028por_do_sol_forte_dos_remedios.jpg",
      "alt": "Pôr do sol no Forte dos Remédios, Noronha"
    }
  ],
  "nor|Entardecer no barco (Atalaia Noronha)": [
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/d/da/Entardecer_na_praia_do_Sancho.jpg",
      "credito": "Jfurlan2 — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Entardecer_na_praia_do_Sancho.jpg",
      "alt": "Entardecer na Praia do Sancho"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/9/94/Entardecer_em_Noronha.jpg",
      "credito": "Mjmenossi — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Entardecer_em_Noronha.jpg",
      "alt": "Entardecer em Fernando de Noronha"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/9/92/Anoitecer_em_Fernando_de_Noronha.JPG",
      "credito": "Thábata Utsumi da Silveira Teles — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Anoitecer_em_Fernando_de_Noronha.JPG",
      "alt": "Anoitecer em Fernando de Noronha"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/b/b3/E_o_sol_se_vai.JPG",
      "credito": "Thábata Utsumi da Silveira Teles — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:E_o_sol_se_vai.JPG",
      "alt": "Pôr do sol em Fernando de Noronha"
    }
  ],
  "nor|Ilha Tour (Em Noronha)": [
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/8/82/111_Praia_do_Sancho_01.jpg",
      "credito": "Adelano Lázaro — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:111_Praia_do_Sancho_01.jpg",
      "alt": "Praia do Sancho, Fernando de Noronha"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/c/cb/Ba%C3%ADa_do_Sancho.jpg",
      "credito": "Osaki — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Ba%C3%ADa_do_Sancho.jpg",
      "alt": "Baía do Sancho vista do alto"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/f/f0/Ba%C3%ADa_dos_Porcos%2C_Fernando_de_Noronha.jpg",
      "credito": "guilherme jofili — CC BY 2.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Ba%C3%ADa_dos_Porcos,_Fernando_de_Noronha.jpg",
      "alt": "Baía dos Porcos, Fernando de Noronha"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/a/ac/111_Morro_dois_irm%C3%A3os_01.jpg",
      "credito": "Adelano Lázaro — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:111_Morro_dois_irm%C3%A3os_01.jpg",
      "alt": "Morro Dois Irmãos, Fernando de Noronha"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/a/a2/111_Ba%C3%ADa_do_Sueste_01.jpg",
      "credito": "Adelano Lázaro — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:111_Ba%C3%ADa_do_Sueste_01.jpg",
      "alt": "Baía do Sueste, Fernando de Noronha"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/6/69/Mirante_do_Sancho.jpg",
      "credito": "Danilo de Castro — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Mirante_do_Sancho.jpg",
      "alt": "Mirante do Sancho, Fernando de Noronha"
    }
  ],
  "nor|Ilhatur (Atalaia Noronha)": [
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/6/61/111_Praia_do_Sancho_02.jpg",
      "credito": "Adelano Lázaro — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:111_Praia_do_Sancho_02.jpg",
      "alt": "Praia do Sancho, Fernando de Noronha"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/a/a2/111_Baia_dos_Porcos_02.jpg",
      "credito": "Adelano Lázaro — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:111_Baia_dos_Porcos_02.jpg",
      "alt": "Baía dos Porcos, Fernando de Noronha"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/3/35/111_Baia_do_Sueste_03.jpg",
      "credito": "Adelano Lázaro — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:111_Baia_do_Sueste_03.jpg",
      "alt": "Baía do Sueste, Fernando de Noronha"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/d/de/Ba%C3%ADa_do_Sancho_vista_do_mirante.jpg",
      "credito": "Tatiane Kátia — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Ba%C3%ADa_do_Sancho_vista_do_mirante.jpg",
      "alt": "Baía do Sancho vista do mirante"
    }
  ],
  "nor|Mergulho de batismo (Atlantis Divers)": [
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/3/3e/006_-_mergulho_no_sancho.jpg",
      "credito": "Anaximandrogabriel — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:006_-_mergulho_no_sancho.jpg",
      "alt": "Mergulho na Baía do Sancho, Noronha"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/9/96/007_%282%29_-_cardume_praia_do_sancho.jpg",
      "credito": "Anaximandrogabriel — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:007_(2)_-_cardume_praia_do_sancho.jpg",
      "alt": "Cardume na Praia do Sancho, Noronha"
    }
  ],
  "nor|Mergulho de batismo (Noronha Diver)": [
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/a/a8/Mergulho_na_Ba%C3%ADa_do_Sancho.JPG",
      "credito": "Nayara Felipe — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Mergulho_na_Ba%C3%ADa_do_Sancho.JPG",
      "alt": "Mergulho na Baía do Sancho, Noronha"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/9/96/007_%282%29_-_cardume_praia_do_sancho.jpg",
      "credito": "Anaximandrogabriel — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:007_(2)_-_cardume_praia_do_sancho.jpg",
      "alt": "Cardume na Praia do Sancho, Noronha"
    }
  ],
  "nor|Mergulho para credenciados (Atlantis Divers)": [
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/a/a8/Mergulho_na_Ba%C3%ADa_do_Sancho.JPG",
      "credito": "Nayara Felipe — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Mergulho_na_Ba%C3%ADa_do_Sancho.JPG",
      "alt": "Mergulho na Baía do Sancho, Noronha"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/3/3e/006_-_mergulho_no_sancho.jpg",
      "credito": "Anaximandrogabriel — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:006_-_mergulho_no_sancho.jpg",
      "alt": "Mergulho na Baía do Sancho, Noronha"
    }
  ],
  "nor|Mergulho Águas Claras": [
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/3/3e/006_-_mergulho_no_sancho.jpg",
      "credito": "Anaximandrogabriel — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:006_-_mergulho_no_sancho.jpg",
      "alt": "Mergulho na Baía do Sancho, Noronha"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/a/a8/Mergulho_na_Ba%C3%ADa_do_Sancho.JPG",
      "credito": "Nayara Felipe — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Mergulho_na_Ba%C3%ADa_do_Sancho.JPG",
      "alt": "Mergulho na Baía do Sancho, Noronha"
    }
  ],
  "nor|Trilhas do Parque Nacional Marinho": [
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/4/46/Parque_Nacional_Marinho_de_Fernando_de_Noronha_Camilla_Bellini_03.jpg",
      "credito": "Camilla Bonatto Bellini — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Parque_Nacional_Marinho_de_Fernando_de_Noronha_Camilla_Bellini_03.jpg",
      "alt": "Parque Nacional Marinho de Fernando de Noronha"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/b/b3/Parque_Nacional_Marinho_de_Fernando_de_Noronha_Camilla_Bellini_04.jpg",
      "credito": "Camilla Bonatto Bellini — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Parque_Nacional_Marinho_de_Fernando_de_Noronha_Camilla_Bellini_04.jpg",
      "alt": "Parque Nacional Marinho de Fernando de Noronha"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/8/8a/Estrada_do_Sueste.JPG",
      "credito": "Izacorrea — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Estrada_do_Sueste.JPG",
      "alt": "Estrada do Sueste, Noronha"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/d/da/Fernando_De_Noronha_Weg_Zur_Baia_Do_Sancho_%28125362951%29.jpeg",
      "credito": "Dronepicr — CC BY 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Fernando_De_Noronha_Weg_Zur_Baia_Do_Sancho_(125362951).jpeg",
      "alt": "Caminho para a Baía do Sancho, Noronha"
    }
  ],
  "brr|Atins e Canto do Atins — bate-volta de Barreirinhas (4x4)": [
    {
      "kind": "foto",
      "url": "https://lencoismaranhenses.maventur.com.br/fotos-passeios/barreirinhas/ci-circuito-atins-canto.webp",
      "credito": "MAventur — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://lencoismaranhenses.maventur.com.br/",
      "alt": "Circuito Atins e Lagoas do Canto do Atins"
    },
    {
      "kind": "foto",
      "url": "https://lencoismaranhenses.maventur.com.br/fotos-passeios/atins/at-canto-do-atins.webp",
      "credito": "MAventur — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://lencoismaranhenses.maventur.com.br/",
      "alt": "Lagoas do Canto do Atins"
    }
  ],
  "brr|Caburé — combo quadriciclo + lancha": [
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/2/2a/Cabur%C3%A9_%288293178567%29.jpg",
      "credito": "Otávio Nogueira from Fortaleza, BR — CC BY 2.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Cabur%C3%A9_(8293178567).jpg",
      "alt": "Praia de Caburé, Barreirinhas"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/e/e0/Cabur%C3%A9_%288294232644%29.jpg",
      "credito": "Otávio Nogueira from Fortaleza, BR — CC BY 2.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Cabur%C3%A9_(8294232644).jpg",
      "alt": "Caburé, península entre o rio e o mar"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/9/91/Cabur%C3%A9_%288313843713%29.jpg",
      "credito": "Otávio Nogueira from Fortaleza, BR — CC BY 2.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Cabur%C3%A9_(8313843713).jpg",
      "alt": "Orla de Caburé"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/4/48/Playa_de_Cabur%C3%A9_3.jpg",
      "credito": "LBM1948 — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Playa_de_Cabur%C3%A9_3.jpg",
      "alt": "Praia de Caburé na maré baixa"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/3/36/Playa_de_Cabur%C3%A9_4.jpg",
      "credito": "LBM1948 — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Playa_de_Cabur%C3%A9_4.jpg",
      "alt": "Poças da maré na Praia de Caburé"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/2/2b/Playa_de_Cabur%C3%A9_6.jpg",
      "credito": "LBM1948 — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Playa_de_Cabur%C3%A9_6.jpg",
      "alt": "Praia de Caburé, Barreirinhas"
    }
  ],
  "brr|Circuito Lagoa Azul — 4x4 credenciado": [
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/9/96/BIAMAN_PRADO_LAGOA_AZUL_BARREIRINHAS_%2839802638550%29.jpg",
      "credito": "Biaman Prado/MTur — Domínio público",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:BIAMAN_PRADO_LAGOA_AZUL_BARREIRINHAS_(39802638550).jpg",
      "alt": "Lagoa Azul entre as dunas dos Lençóis Maranhenses"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/8/81/BIAMAN_PRADO_LAGOA_AZUL_BARREIRINHAS_MA_%2827050743148%29.jpg",
      "credito": "Biaman Prado/MTur — Domínio público",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:BIAMAN_PRADO_LAGOA_AZUL_BARREIRINHAS_MA_(27050743148).jpg",
      "alt": "Lagoa Azul, Parque Nacional dos Lençóis Maranhenses"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/d/df/BIAMAN_PRADO_LAGOA_AZUL_BARREIRINHAS_MA_%2840899755354%29.jpg",
      "credito": "Biaman Prado/MTur — Domínio público",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:BIAMAN_PRADO_LAGOA_AZUL_BARREIRINHAS_MA_(40899755354).jpg",
      "alt": "Águas cristalinas da Lagoa Azul, Barreirinhas"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/d/d9/Lagoa_Azul_-_Lencois_Maranhenses.jpg",
      "credito": "Luiza Nunes — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Lagoa_Azul_-_Lencois_Maranhenses.jpg",
      "alt": "Lagoa Azul cercada de dunas"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/f/ff/Lagoa_Azul_-_Len%C3%A7ois_Maranhenses.jpg",
      "credito": "Mayra Pavanello Munerato — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Lagoa_Azul_-_Len%C3%A7ois_Maranhenses.jpg",
      "alt": "Lagoa Azul, Lençóis Maranhenses"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/0/00/Len%C3%A7%C3%B3is_Maranhenses_-_Lagoa_Azul%2C_P%C3%B4r_do_Sol.JPG",
      "credito": "Aloysio Correa Junior — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Len%C3%A7%C3%B3is_Maranhenses_-_Lagoa_Azul,_P%C3%B4r_do_Sol.JPG",
      "alt": "Pôr do sol na Lagoa Azul"
    }
  ],
  "brr|Circuito Lagoa Bonita — 4x4 credenciado": [
    {
      "kind": "foto",
      "url": "https://lencoismaranhenses.maventur.com.br/fotos-passeios/barreirinhas/ci-circuito-lagoa-bonita.webp",
      "credito": "MAventur — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://lencoismaranhenses.maventur.com.br/",
      "alt": "Circuito Lagoa Bonita, Lençóis Maranhenses"
    }
  ],
  "brr|Quadriciclo Barreirinhas → Caburé (Pequenos Lençóis)": [
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/f/f8/APA_da_Foz_do_Rio_das_Pregui%C3%A7as_-_Pequenos_Len%C3%A7%C3%B3is_-_Regi%C3%A3o_Lagunar_Adjacente_-_Cinthia_Picelli_%2801%29_01.jpg",
      "credito": "Cinthiapicelli — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:APA_da_Foz_do_Rio_das_Pregui%C3%A7as_-_Pequenos_Len%C3%A7%C3%B3is_-_Regi%C3%A3o_Lagunar_Adjacente_-_Cinthia_Picelli_(01)_01.jpg",
      "alt": "Pequenos Lençóis — APA da Foz do Rio Preguiças"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/8/8c/APA_da_Foz_do_Rio_das_Pregui%C3%A7as_-_Pequenos_Len%C3%A7%C3%B3is_-_Regi%C3%A3o_Lagunar_Adjacente_por_Maur%C3%ADlia_Pereira_da_Costa_%2801%29.jpg",
      "credito": "Maurília Pereira da Costa — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:APA_da_Foz_do_Rio_das_Pregui%C3%A7as_-_Pequenos_Len%C3%A7%C3%B3is_-_Regi%C3%A3o_Lagunar_Adjacente_por_Maur%C3%ADlia_Pereira_da_Costa_(01).jpg",
      "alt": "Região lagunar dos Pequenos Lençóis"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/a/ae/%C3%81rea_de_Prote%C3%A7%C3%A3o_Ambiental_da_Foz_do_Rio_das_Pregui%C3%A7as_-_Pequenos_Len%C3%A7%C3%B3is_-_Regi%C3%A3o_Lagunar_Adjacente_-_Elcio_Omar_Diniz_Junior_%2801%29.jpg",
      "credito": "Elcio Omar Diniz Junior — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:%C3%81rea_de_Prote%C3%A7%C3%A3o_Ambiental_da_Foz_do_Rio_das_Pregui%C3%A7as_-_Pequenos_Len%C3%A7%C3%B3is_-_Regi%C3%A3o_Lagunar_Adjacente_-_Elcio_Omar_Diniz_Junior_(01).jpg",
      "alt": "Dunas e lagoas dos Pequenos Lençóis"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/8/88/%C3%81rea_de_Prote%C3%A7%C3%A3o_Ambiental_da_Foz_do_Rio_das_Pregui%C3%A7as_-_Pequenos_Len%C3%A7%C3%B3is_-_Regi%C3%A3o_Lagunar_Adjacente_Matheus_Hobold_Sovernigo_%2801%29.jpg",
      "credito": "Matheus Hobold Sovernigo — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:%C3%81rea_de_Prote%C3%A7%C3%A3o_Ambiental_da_Foz_do_Rio_das_Pregui%C3%A7as_-_Pequenos_Len%C3%A7%C3%B3is_-_Regi%C3%A3o_Lagunar_Adjacente_Matheus_Hobold_Sovernigo_(01).jpg",
      "alt": "Paisagem dos Pequenos Lençóis"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/c/cc/%C3%81rea_de_Prote%C3%A7%C3%A3o_Ambiental_da_Foz_do_Rio_das_Pregui%C3%A7as_Pequenos_Len%C3%A7ois_Maranh%C3%A3o_M%C3%A1rcio_Lauria_Filho_%2807%29.jpg",
      "credito": "Márcio Lauria Filho — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:%C3%81rea_de_Prote%C3%A7%C3%A3o_Ambiental_da_Foz_do_Rio_das_Pregui%C3%A7as_Pequenos_Len%C3%A7ois_Maranh%C3%A3o_M%C3%A1rcio_Lauria_Filho_(07).jpg",
      "alt": "APA da Foz do Rio Preguiças, Pequenos Lençóis"
    }
  ],
  "brr|Rio Preguiças de lancha — Vassouras, Mandacaru e Caburé": [
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/c/ce/Pregui%C3%A7as_%282007%29_11.jpg",
      "credito": "LBM1948 — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Pregui%C3%A7as_(2007)_11.jpg",
      "alt": "Lancha voadeira com guia no Rio Preguiças"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/9/94/Pregui%C3%A7as_%282007%29_12.jpg",
      "credito": "LBM1948 — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Pregui%C3%A7as_(2007)_12.jpg",
      "alt": "Navegação pelo Rio Preguiças"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/e/e4/Biaman_Prado_Farol_Pregui%C3%A7as_Povoado_Mandacaru_Barreirinhas_MA_%2827050743748%29.jpg",
      "credito": "MTur Destinos — Domínio público",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Biaman_Prado_Farol_Pregui%C3%A7as_Povoado_Mandacaru_Barreirinhas_MA_(27050743748).jpg",
      "alt": "Farol Preguiças, povoado Mandacaru"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/c/cc/Pregui%C3%A7as_Lighthouse.jpg",
      "credito": "Jairo from São Paulo, Brazil — CC BY 2.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Pregui%C3%A7as_Lighthouse.jpg",
      "alt": "Farol Preguiças (Farol de Mandacaru)"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/a/ad/Mandacaru_%282007%29_04.jpg",
      "credito": "LBM1948 — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Mandacaru_(2007)_04.jpg",
      "alt": "Vista a partir do Farol de Mandacaru"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/1/16/Farol_do_Mandacaru_-2_%2853239422084%29.jpg",
      "credito": "Otávio Nogueira from Fortaleza, BR — CC BY 2.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Farol_do_Mandacaru_-2_(53239422084).jpg",
      "alt": "Farol de Mandacaru, Barreirinhas"
    }
  ],
  "brr|Sobrevoo dos Lençóis — avião panorâmico": [
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/a/a7/Len%C3%A7%C3%B3is_Maranhenses_2018.jpg",
      "credito": "Julius Dadalti — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Len%C3%A7%C3%B3is_Maranhenses_2018.jpg",
      "alt": "Vista aérea dos Lençóis Maranhenses"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/5/55/Len%C3%A7%C3%B3is_Maranhenses_2018_%28cropped%29.jpg",
      "credito": "Julius Dadalti — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Len%C3%A7%C3%B3is_Maranhenses_2018_(cropped).jpg",
      "alt": "Lagoas entre dunas vistas do alto"
    }
  ],
  "jer|Buggy Litoral Leste — Lagoa do Paraíso, Lagoa Azul, Árvore da Preguiça, Preá e Buraco Azul": [
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/f/fe/Azul_Cristalino.jpg",
      "credito": "Mauro Fernando Cardoso Peltier Freire — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Azul_Cristalino.jpg",
      "alt": "Águas cristalinas da Lagoa Azul, Jijoca"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/e/ee/Jericoacoara_-_Lagoa_de_Jijoca_%28%C3%A1gua_doce%29._-_2.jpg",
      "credito": "Antônio Marcos Capobianco — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Jericoacoara_-_Lagoa_de_Jijoca_(%C3%A1gua_doce)._-_2.jpg",
      "alt": "Lagoa de Jijoca, Jericoacoara"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/6/6b/Jericoacoara_-_Lagoa_de_Jijoca_%28%C3%A1gua_doce%29._-_4.jpg",
      "credito": "Antônio Marcos Capobianco — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Jericoacoara_-_Lagoa_de_Jijoca_(%C3%A1gua_doce)._-_4.jpg",
      "alt": "Lagoa de Jijoca vista da margem"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/b/be/Arvore_da_pregui%C3%A7a.JPG",
      "credito": "Wendell Vita — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Arvore_da_pregui%C3%A7a.JPG",
      "alt": "Árvore da Preguiça, Jericoacoara"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/5/55/%C3%81rvore_da_Pregui%C3%A7a%2C_Jericoacoara.jpg",
      "credito": "Bart van Dorp — CC BY 2.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:%C3%81rvore_da_Pregui%C3%A7a,_Jericoacoara.jpg",
      "alt": "Árvore da Preguiça deitada pelo vento"
    }
  ],
  "jer|Buggy Litoral Oeste — Tatajuba, Mangue Seco (Guriú) e cavalos-marinhos": [
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/9/94/De_tatajuba_a_jeri-3_%2853274204913%29.jpg",
      "credito": "Otávio Nogueira from Fortaleza, BR — CC BY 2.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:De_tatajuba_a_jeri-3_(53274204913).jpg",
      "alt": "Trajeto de buggy de Tatajuba a Jeri"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/7/7b/De_tatajuba_a_jeri-4_%2853274205178%29.jpg",
      "credito": "Otávio Nogueira from Fortaleza, BR — CC BY 2.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:De_tatajuba_a_jeri-4_(53274205178).jpg",
      "alt": "Dunas no caminho de Tatajuba"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/c/c2/De_tatajuba_a_jeri_%2853274204628%29.jpg",
      "credito": "Otávio Nogueira from Fortaleza, BR — CC BY 2.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:De_tatajuba_a_jeri_(53274204628).jpg",
      "alt": "Buggy entre Tatajuba e Jericoacoara"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/7/77/Copiando_Trilha_Tatajuba_-_panoramio.jpg",
      "credito": "Claudio Oliveira Lim… — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Copiando_Trilha_Tatajuba_-_panoramio.jpg",
      "alt": "Trilha de Tatajuba"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/d/d5/Soberania_%C3%81rida.jpg",
      "credito": "Kakauexcllusiva — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Soberania_%C3%81rida.jpg",
      "alt": "Paisagem árida de Tatajuba"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/5/5d/Praia_de_Tatajuba_-_Cear%C3%A1.JPG",
      "credito": "Willame carvalho e silva — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Praia_de_Tatajuba_-_Cear%C3%A1.JPG",
      "alt": "Praia e lagoa de Tatajuba"
    }
  ],
  "jer|Lagoa Azul": [
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/f/fe/Azul_Cristalino.jpg",
      "credito": "Mauro Fernando Cardoso Peltier Freire — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Azul_Cristalino.jpg",
      "alt": "Azul cristalino da Lagoa Azul, Jijoca"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/f/f1/Lagoa_de_Jijoca_-_Jericoacara.jpg",
      "credito": "Mauro Fernando Cardoso Peltier Freire — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Lagoa_de_Jijoca_-_Jericoacara.jpg",
      "alt": "Lagoa Azul de Jijoca de Jericoacoara"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/7/7c/%C3%81guas_Cristalinas_da_Lagoa_Azul.jpg",
      "credito": "Mauro Fernando Cardoso Peltier Freire — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:%C3%81guas_Cristalinas_da_Lagoa_Azul.jpg",
      "alt": "Águas cristalinas da Lagoa Azul"
    }
  ],
  "jer|Lagoa de Tatajuba — tirolesa e toboágua": [
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/2/23/Laguinho_da_Torta_2016.jpg",
      "credito": "TobiART — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Laguinho_da_Torta_2016.jpg",
      "alt": "Laguinho da Torta, Lagoa de Tatajuba"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/5/5d/Praia_de_Tatajuba_-_Cear%C3%A1.JPG",
      "credito": "Willame carvalho e silva — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Praia_de_Tatajuba_-_Cear%C3%A1.JPG",
      "alt": "Lagoa de Tatajuba (Lagoa do Amor)"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/c/ca/Tatajuba_parque_jericoacoara.jpg",
      "credito": "Renata gimenes — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Tatajuba_parque_jericoacoara.jpg",
      "alt": "Mangue junto à Lagoa de Tatajuba"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/3/37/Praia_de_Tatajuba_-_Jericoacoara_-_Cear%C3%A1_-_Brasil.JPG",
      "credito": "Alessimary carlos da silva — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Praia_de_Tatajuba_-_Jericoacoara_-_Cear%C3%A1_-_Brasil.JPG",
      "alt": "Praia de Tatajuba, Jericoacoara"
    }
  ],
  "jer|Pedra Furada": [
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/c/c7/02_-_Pedra-Furada-Jericoacoara-Ce_Helio_Bastos_salmon140722.jpg",
      "credito": "HELIO BASTOS SALMON — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:02_-_Pedra-Furada-Jericoacoara-Ce_Helio_Bastos_salmon140722.jpg",
      "alt": "Pedra Furada, Jericoacoara"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/5/5d/04_-Pedra_Furada_-Jericoacoara-Ce_Helio_Bastos_Salmon-140722.jpg",
      "credito": "HELIO BASTOS SALMON — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:04_-Pedra_Furada_-Jericoacoara-Ce_Helio_Bastos_Salmon-140722.jpg",
      "alt": "Formação em arco da Pedra Furada"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/3/3e/JadeQueiroz_Pedra_Furada_Jericoacoara_CE_%2840929108252%29.jpg",
      "credito": "Jade Queiroz/MTur — Domínio público",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:JadeQueiroz_Pedra_Furada_Jericoacoara_CE_(40929108252).jpg",
      "alt": "Pedra Furada, Jericoacoara (CE)"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/5/5f/JadeQueiroz_Pedra_Furada_Jericoacoara_CE_%2840970816951%29.jpg",
      "credito": "Jade Queiroz/MTur — Domínio público",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:JadeQueiroz_Pedra_Furada_Jericoacoara_CE_(40970816951).jpg",
      "alt": "Pedra Furada vista da praia"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/1/11/Jericoacoara_-_Pedra_Furada_-_Praia.jpg",
      "credito": "Antônio Marcos Capobianco — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Jericoacoara_-_Pedra_Furada_-_Praia.jpg",
      "alt": "Pedra Furada — Parque Nacional de Jericoacoara"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/9/9a/Pedra_Furada_em_Jericoacoara_com_agua.jpg",
      "credito": "TobiART — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Pedra_Furada_em_Jericoacoara_com_agua.jpg",
      "alt": "Pedra Furada com a maré"
    }
  ],
  "jer|Pôr do sol na Duna do Pôr do Sol": [
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/b/bb/Jericoacoara_-_Duna_do_Por_do_Sol_-_10.jpg",
      "credito": "Antônio Marcos Capobianco — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Jericoacoara_-_Duna_do_Por_do_Sol_-_10.jpg",
      "alt": "Duna do Pôr do Sol, Jericoacoara"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/c/c8/Jericoacoara_-_Duna_do_Por_do_Sol_-_11.jpg",
      "credito": "Antônio Marcos Capobianco — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Jericoacoara_-_Duna_do_Por_do_Sol_-_11.jpg",
      "alt": "Duna do Pôr do Sol vista da praia"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/9/98/Jericoacoara_-_Duna_do_Por_do_Sol_-_12.jpg",
      "credito": "Antônio Marcos Capobianco — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Jericoacoara_-_Duna_do_Por_do_Sol_-_12.jpg",
      "alt": "Alto da Duna do Pôr do Sol"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/e/ea/Jericoacoara_-_Duna_do_Por_do_Sol_-_14.jpg",
      "credito": "Antônio Marcos Capobianco — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Jericoacoara_-_Duna_do_Por_do_Sol_-_14.jpg",
      "alt": "Duna do Pôr do Sol, Parque Nacional de Jericoacoara"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/f/f4/Sunset_Dune.JPG",
      "credito": "Erik Yuki — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Sunset_Dune.JPG",
      "alt": "Pôr do sol na duna de Jericoacoara"
    }
  ],
  "jer|The Alchymist Beach Club — Lagoa do Paraíso": [
    {
      "kind": "foto",
      "url": "https://alchymistbeachclub.com.br/wp-content/uploads/2026/10/areas-VIP-BCPrancheta-2-copiar.webp",
      "credito": "The Alchymist Beach Club — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://alchymistbeachclub.com.br/",
      "alt": "Área VIP do Alchymist Beach Club"
    },
    {
      "kind": "foto",
      "url": "https://alchymistbeachclub.com.br/wp-content/uploads/2023/10/Jangada-Vip-3.webp",
      "credito": "The Alchymist Beach Club — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://alchymistbeachclub.com.br/",
      "alt": "Jangada VIP na Lagoa do Paraíso"
    },
    {
      "kind": "foto",
      "url": "https://alchymistbeachclub.com.br/wp-content/uploads/2023/10/Bangalo-Coracao-7-copiar.webp",
      "credito": "The Alchymist Beach Club — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://alchymistbeachclub.com.br/",
      "alt": "Bangalô do Alchymist Beach Club"
    },
    {
      "kind": "foto",
      "url": "https://alchymistbeachclub.com.br/wp-content/uploads/2023/10/Bangalo-Prive-2.webp",
      "credito": "The Alchymist Beach Club — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://alchymistbeachclub.com.br/",
      "alt": "Bangalô privativo do beach club"
    },
    {
      "kind": "foto",
      "url": "https://alchymistbeachclub.com.br/wp-content/uploads/2026/10/espriguicadeira.webp",
      "credito": "The Alchymist Beach Club — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://alchymistbeachclub.com.br/",
      "alt": "Espreguiçadeiras à beira da lagoa"
    },
    {
      "kind": "foto",
      "url": "https://alchymistbeachclub.com.br/wp-content/uploads/2026/10/casinha-paraiso.webp",
      "credito": "The Alchymist Beach Club — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://alchymistbeachclub.com.br/",
      "alt": "Estrutura do Alchymist na Lagoa do Paraíso"
    }
  ],
  "jer|Árvore da Preguiça": [
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/b/be/Arvore_da_pregui%C3%A7a.JPG",
      "credito": "Wendell Vita — CC BY-SA 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Arvore_da_pregui%C3%A7a.JPG",
      "alt": "Árvore da Preguiça, Jericoacoara"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/2/28/20250109_102516arvore_pregui%C3%A7osa_Chrystian_Paula.jpg",
      "credito": "Chrystian Paula Barçalobre Manoel — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:20250109_102516arvore_pregui%C3%A7osa_Chrystian_Paula.jpg",
      "alt": "Árvore da Preguiça deitada pelo vento"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/e/e9/Jericuacuara55.jpg",
      "credito": "Hans von Manteuffel — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Jericuacuara55.jpg",
      "alt": "Árvore moldada pelos ventos alísios"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/8/86/%C3%81RVORE_DA_PREGUI%C3%87A.jpg",
      "credito": "Marcelo Lema — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:%C3%81RVORE_DA_PREGUI%C3%87A.jpg",
      "alt": "Árvore da Preguiça"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/5/55/%C3%81rvore_da_Pregui%C3%A7a%2C_Jericoacoara.jpg",
      "credito": "Bart van Dorp — CC BY 2.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:%C3%81rvore_da_Pregui%C3%A7a,_Jericoacoara.jpg",
      "alt": "Árvore da Preguiça, Jericoacoara"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/e/e8/%C3%81rvore_da_Pregui%C3%A7a.jpg",
      "credito": "Bernardino Frederico Palheta Dacio — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:%C3%81rvore_da_Pregui%C3%A7a.jpg",
      "alt": "Árvore da Preguiça"
    }
  ],
  "gra|Acquamotion": [
    {
      "kind": "foto",
      "url": "https://acquamotion.com.br/media/attraction-toboales.png-676235daeb4dd618dd0827dfc000ff9f-desktop.webp",
      "credito": "Acquamotion — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://acquamotion.com.br",
      "alt": "ToboAles, toboáguas do Acquamotion"
    },
    {
      "kind": "foto",
      "url": "https://acquamotion.com.br/media/Design-sem-nome-(34).jpg-f10b0a127cc2604dc54ed3ff5f26d0c7-desktop.webp",
      "credito": "Acquamotion — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://acquamotion.com.br",
      "alt": "Tchêbum, piscina de ondas"
    },
    {
      "kind": "foto",
      "url": "https://acquamotion.com.br/media/attraction-acquaplay.jpg-8b8828a2ca910f597ed61f2739c6bd45-desktop.webp",
      "credito": "Acquamotion — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://acquamotion.com.br",
      "alt": "Acquaplay, área infantil"
    },
    {
      "kind": "foto",
      "url": "https://acquamotion.com.br/media/attraction-obah.png-51f9b33bc4e6317f05690a8f191638f5-desktop.webp",
      "credito": "Acquamotion — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://acquamotion.com.br",
      "alt": "Obah!, piscina termal de relaxamento"
    },
    {
      "kind": "foto",
      "url": "https://acquamotion.com.br/media/attraction-alegria.png-a7505ed880e41447f56dced9ce4d57e7-desktop.webp",
      "credito": "Acquamotion — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://acquamotion.com.br",
      "alt": "Alegria Infinita, piscina de borda infinita"
    },
    {
      "kind": "foto",
      "url": "https://acquamotion.com.br/media/piscina_externa_02.jpg-5709b044f437fe9c7f201ed5029c3d39-desktop.webp",
      "credito": "Acquamotion — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://acquamotion.com.br",
      "alt": "Piscinas externas de águas termais"
    }
  ],
  "gra|Centro histórico a pé — Rua Coberta, Igreja São Pedro, Fonte do Amor Eterno e Rua Torta": [
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/2/29/Gramado_%286051549336%29.jpg",
      "credito": "Cesar Cardoso from Brasilia, Brazil — CC BY 2.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Gramado_(6051549336).jpg",
      "alt": "Entrada da Rua Coberta, Gramado"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/f/f3/Gramado_%286051551298%29.jpg",
      "credito": "Cesar Cardoso from Brasilia, Brazil — CC BY 2.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Gramado_(6051551298).jpg",
      "alt": "Rua Coberta, Gramado"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/8/88/Rua_Coberta_%284654764634%29.jpg",
      "credito": "Leandro Neumann Ciuffo — CC BY 2.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Rua_Coberta_(4654764634).jpg",
      "alt": "Rua Coberta, rua com cobertura em Gramado"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/1/19/Rua_Coberta_-_Gramado_-_panoramio.jpg",
      "credito": "Larissa Fraga — CC BY 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Rua_Coberta_-_Gramado_-_panoramio.jpg",
      "alt": "Rua Coberta, Gramado"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/c/c5/Fonte_do_Amor_Eterno.jpg",
      "credito": "Lúcia Bischoff — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Fonte_do_Amor_Eterno.jpg",
      "alt": "Fonte do Amor Eterno, Gramado"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/3/30/Fonte_do_Amor_Eterno_2.jpg",
      "credito": "Lúcia Bischoff — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Fonte_do_Amor_Eterno_2.jpg",
      "alt": "Fonte do Amor Eterno com cadeados"
    }
  ],
  "gra|Lago Negro e pedalinhos": [
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/3/33/Lago_Negro_-_Gramado_-_RS_01.jpg",
      "credito": "Aline Victor — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Lago_Negro_-_Gramado_-_RS_01.jpg",
      "alt": "Lago Negro, Gramado"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/d/d5/Lago_Negro_-_Gramado_-_RS_02.jpg",
      "credito": "Aline Victor — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Lago_Negro_-_Gramado_-_RS_02.jpg",
      "alt": "Margens do Lago Negro"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/7/76/Lago_Negro%2C_Gramado-RS.jpg",
      "credito": "Amanda Likes — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Lago_Negro,_Gramado-RS.jpg",
      "alt": "Lago Negro, Gramado (RS)"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/0/00/Lago_Negro_-_Gramado_RS.jpg",
      "credito": "Dalton Scavassa — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Lago_Negro_-_Gramado_RS.jpg",
      "alt": "Lago Negro cercado de araucárias"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/4/44/Lago_Negro_Gramado.jpg",
      "credito": "Yeuxpapilon — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Lago_Negro_Gramado.jpg",
      "alt": "Lago Negro, Gramado"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/d/d9/Lago_Negro_-_Gramado_-_panoramio_%286%29.jpg",
      "credito": "Larissa Fraga — CC BY 3.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Lago_Negro_-_Gramado_-_panoramio_(6).jpg",
      "alt": "Lago Negro, Gramado"
    }
  ],
  "gra|Mini Mundo": [
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/e/e4/Mini_Mundo%2C_Gramado_%286051057327%29.jpg",
      "credito": "Cesar Cardoso from Brasilia, Brazil — CC BY 2.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Mini_Mundo,_Gramado_(6051057327).jpg",
      "alt": "Mini Mundo, Gramado — miniaturas"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/3/31/Mini_Mundo%2C_Gramado_%286051060601%29.jpg",
      "credito": "Cesar Cardoso from Brasilia, Brazil — CC BY 2.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Mini_Mundo,_Gramado_(6051060601).jpg",
      "alt": "Mini Mundo, Gramado — miniaturas"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/c/c3/Mini_Mundo%2C_Gramado_%286051061683%29.jpg",
      "credito": "Cesar Cardoso from Brasilia, Brazil — CC BY 2.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Mini_Mundo,_Gramado_(6051061683).jpg",
      "alt": "Mini Mundo, Gramado — miniaturas"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/f/f8/Mini_Mundo%2C_Gramado_%286051067057%29.jpg",
      "credito": "Cesar Cardoso from Brasilia, Brazil — CC BY 2.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Mini_Mundo,_Gramado_(6051067057).jpg",
      "alt": "Mini Mundo, Gramado — miniaturas"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/9/9c/Mini_Mundo%2C_Gramado_%286051068179%29.jpg",
      "credito": "Cesar Cardoso from Brasilia, Brazil — CC BY 2.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Mini_Mundo,_Gramado_(6051068179).jpg",
      "alt": "Mini Mundo, Gramado — miniaturas"
    },
    {
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/3/3e/Mini_Mundo%2C_Gramado_%286051607656%29.jpg",
      "credito": "Cesar Cardoso from Brasilia, Brazil — CC BY 2.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Mini_Mundo,_Gramado_(6051607656).jpg",
      "alt": "Mini Mundo, Gramado — miniaturas"
    }
  ],
  "gra|Natal Luz 2026/27 — espetáculos pagos e grade gratuita": [
    {
      "kind": "foto",
      "url": "https://natalluzdegramado.com.br/assets/desfile/hero-virada-crianca-neve-web.jpg",
      "credito": "Natal Luz de Gramado — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://natalluzdegramado.com.br",
      "alt": "Grande Desfile de Natal do Natal Luz"
    },
    {
      "kind": "foto",
      "url": "https://natalluzdegramado.com.br/assets/nl41/palco-rua-coberta-01.jpg",
      "credito": "Natal Luz de Gramado — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://natalluzdegramado.com.br",
      "alt": "Palco da Rua Coberta no Natal Luz"
    },
    {
      "kind": "foto",
      "url": "https://natalluzdegramado.com.br/assets/photo-desfile-1.jpg",
      "credito": "Natal Luz de Gramado — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://natalluzdegramado.com.br",
      "alt": "Desfile de Natal, Gramado"
    },
    {
      "kind": "foto",
      "url": "https://natalluzdegramado.com.br/assets/photo-desfile-2.jpg",
      "credito": "Natal Luz de Gramado — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://natalluzdegramado.com.br",
      "alt": "Desfile de Natal, Gramado"
    },
    {
      "kind": "foto",
      "url": "https://natalluzdegramado.com.br/assets/photo-desfile-3.jpg",
      "credito": "Natal Luz de Gramado — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://natalluzdegramado.com.br",
      "alt": "Desfile de Natal, Gramado"
    },
    {
      "kind": "foto",
      "url": "https://natalluzdegramado.com.br/assets/photo-nativitaten-1.jpg",
      "credito": "Natal Luz de Gramado — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://natalluzdegramado.com.br",
      "alt": "Espetáculo Nativitaten, Natal Luz"
    }
  ],
  "gra|Olivas de Gramado": [
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/4cc619_0e7013ac3cba434bb82d54d9c84a9156~mv2.jpg",
      "credito": "Olivas de Gramado — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://olivasdegramado.com.br",
      "alt": "Pôr do sol no Olivas de Gramado"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/4cc619_eb8e799e941145548dbe66b6d75adbb9~mv2.jpg",
      "credito": "Olivas de Gramado — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://olivasdegramado.com.br",
      "alt": "Tour Rural do Olivas de Gramado"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/4cc619_15a6d8d63f0b4b2699b6cb901c617db5~mv2.jpg",
      "credito": "Olivas de Gramado — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://olivasdegramado.com.br",
      "alt": "Trilhas e passeios no Olivas"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/4cc619_a0fc29985ef440a09461274e7704b45a~mv2.jpg",
      "credito": "Olivas de Gramado — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://olivasdegramado.com.br",
      "alt": "Fazendinha do Olivas de Gramado"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/4cc619_f5bb8cf832e74ac7bdb58b58d48bd9a4~mv2.jpg",
      "credito": "Olivas de Gramado — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://olivasdegramado.com.br",
      "alt": "Azeiteria do Olivas de Gramado"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/4cc619_45a30e01ef104380946d82d9cb487a41~mv2.jpeg",
      "credito": "Olivas de Gramado — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://olivasdegramado.com.br",
      "alt": "Degustação sensorial de azeites"
    }
  ],
  "gra|Snowland": [
    {
      "kind": "foto",
      "url": "https://www.snowland.com.br/media/DSC05038.jpg-8b54bd3726f6defbf21e3bd464a87722-desktop.webp",
      "credito": "Snowland — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.snowland.com.br",
      "alt": "Montanha de Neve do Snowland"
    },
    {
      "kind": "foto",
      "url": "https://www.snowland.com.br/media/DSC01752-(2).jpg-18810979ad84afe6e01b525fae18f8f7-desktop.webp",
      "credito": "Snowland — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.snowland.com.br",
      "alt": "Patinação no Gelo do Snowland"
    },
    {
      "kind": "foto",
      "url": "https://www.snowland.com.br/media/DSC02236.jpg-72ea632b2b1e548a1b1d694b52ece66a-desktop.webp",
      "credito": "Snowland — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.snowland.com.br",
      "alt": "Tubing no Snowland"
    },
    {
      "kind": "foto",
      "url": "https://www.snowland.com.br/media/ILCE-6700-(1206)-(1)-(1).jpg-eadd630459d27bc304d3f657601b9099-desktop.webp",
      "credito": "Snowland — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.snowland.com.br",
      "alt": "Aulas de esqui e snowboard no Snowland"
    },
    {
      "kind": "foto",
      "url": "https://www.snowland.com.br/media/DSC09325.jpg-4704c0f910059586e954345e1a5ce051-desktop.webp",
      "credito": "Snowland — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.snowland.com.br",
      "alt": "Ice Slide do Snowland"
    },
    {
      "kind": "foto",
      "url": "https://www.snowland.com.br/media/DSC09290.jpg-3f763ae23f82f2dd16f0e0fa42554105-desktop.webp",
      "credito": "Snowland — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.snowland.com.br",
      "alt": "Vila da Neve do Snowland"
    }
  ]
};

export const FOTOS_ONDA1_ESTAB_MEDIA: Record<string, SeedMedia[]> = {
  "tou|Restaurante da Pousada Bugaendrus": [
    {
      "kind": "foto",
      "url": "https://bugaendrus.com.br/wp-content/uploads/2026/04/WhatsApp-Image-2026-04-24-at-14.38.47-1024x576.png",
      "credito": "Pousada Bugaendrus — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://bugaendrus.com.br/",
      "alt": "Área de lazer e gastronomia da Pousada Bugaendrus Paradise, em Touros/RN"
    },
    {
      "kind": "foto",
      "url": "https://bugaendrus.com.br/wp-content/uploads/2026/02/imgi_54_626505630_18133846465504477_249528653201153474_n.webp",
      "credito": "Pousada Bugaendrus — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://bugaendrus.com.br/",
      "alt": "Estrutura de day use e restaurante da Pousada Bugaendrus Paradise"
    },
    {
      "kind": "foto",
      "url": "https://bugaendrus.com.br/wp-content/uploads/2026/02/05cb2546-86a7-46cd-9bf1-7736cbe36b2c-1024x576.jpg",
      "credito": "Pousada Bugaendrus — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://bugaendrus.com.br/",
      "alt": "Vista da Pousada Bugaendrus Paradise, onde funciona o restaurante"
    }
  ],
  "gos|Kauli Seadi Water Sports Club": [
    {
      "alt": "Kauli Seadi Water Sports Club em São Miguel do Gostoso",
      "credito": "Kauli Seadi Water Sports Club — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://kauliseadibeachhotel.com/water-sports-club",
      "kind": "foto",
      "url": "https://kauliseadibeachhotel.com/wp-content/uploads/2024/05/Kite-Center-em-Sao-Miguel-do-Gostoso-Kauli-Seadi-Beach-Hotel-em-Sao-Miguel-do-Gostoso-3.jpeg"
    },
    {
      "alt": "Área de day use do Kauli Seadi Water Sports Club",
      "credito": "Kauli Seadi Water Sports Club — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://kauliseadibeachhotel.com/water-sports-club",
      "kind": "foto",
      "url": "https://kauliseadibeachhotel.com/wp-content/uploads/2024/05/Kite-Center-em-Sao-Miguel-do-Gostoso-Kauli-Seadi-Beach-Hotel-em-Sao-Miguel-do-Gostoso-5.jpg"
    },
    {
      "alt": "Restaurante do Kauli Seadi Water Sports Club",
      "credito": "Kauli Seadi Water Sports Club — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://kauliseadibeachhotel.com/water-sports-club",
      "kind": "foto",
      "url": "https://kauliseadibeachhotel.com/wp-content/uploads/2024/05/Kite-Center-Kauli-Seadi-em-Sao-Miguel-do-Gostoso-Kauli-Seadi-Beach-Hotel-100.jpeg"
    }
  ],
  "gos|Mar y Brasa Restaurante & Bar": [
    {
      "alt": "Restaurante Mar y Brasa, na Pousada Mi Secreto",
      "credito": "Mar y Brasa Restaurante & Bar — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://misecretopousada.com/en/gastronomy/",
      "kind": "foto",
      "url": "https://misecretopousada.com/wp-content/uploads/2025/10/mar-y-brasa-b.png"
    }
  ],
  "gos|Positano Pizzeria Italiana": [
    {
      "alt": "Pizza focaccia com queijo da Positano",
      "credito": "Positano Pizzeria Italiana — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://positanogostoso.menudino.com",
      "kind": "foto",
      "url": "https://files.menudino.com/merchants/c613a6a4-2faf-11ee-9964-0022483864db/items/images/small/b771bb2e-f77f-4913-8026-e880b8fdb6b0_20261123205136.webp"
    },
    {
      "alt": "Salada Tricolore da Positano",
      "credito": "Positano Pizzeria Italiana — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://positanogostoso.menudino.com",
      "kind": "foto",
      "url": "https://files.menudino.com/merchants/c613a6a4-2faf-11ee-9964-0022483864db/items/images/small/7032fa6f-3a45-4410-8166-3d5a327b789f_20261123211644.webp"
    },
    {
      "alt": "Salada Burrata da Positano",
      "credito": "Positano Pizzeria Italiana — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://positanogostoso.menudino.com",
      "kind": "foto",
      "url": "https://files.menudino.com/merchants/c613a6a4-2faf-11ee-9964-0022483864db/items/images/small/ac03ea9a-5844-4d42-8ddb-c7c50bf51649_20261123211644.webp"
    },
    {
      "alt": "Pizza Focaccia Celia da Positano",
      "credito": "Positano Pizzeria Italiana — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://positanogostoso.menudino.com",
      "kind": "foto",
      "url": "https://files.menudino.com/merchants/c613a6a4-2faf-11ee-9964-0022483864db/items/images/small/124bcc1a-a54d-4b05-a1c5-9cb7b112003d_20261123211645.webp"
    },
    {
      "alt": "Pizza Focaccia da Positano",
      "credito": "Positano Pizzeria Italiana — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://positanogostoso.menudino.com",
      "kind": "foto",
      "url": "https://files.menudino.com/merchants/c613a6a4-2faf-11ee-9964-0022483864db/items/images/small/b4921862-951a-471b-978a-57b69305d9ce_20261123205135.webp"
    },
    {
      "alt": "Focaccia Brie da Positano",
      "credito": "Positano Pizzeria Italiana — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://positanogostoso.menudino.com",
      "kind": "foto",
      "url": "https://files.menudino.com/merchants/c613a6a4-2faf-11ee-9964-0022483864db/items/images/small/0489bfc6-69e8-404b-895a-6fc8c9bed9d7_20261123211641.webp"
    }
  ],
  "gos|Restaurante da Pousada Ilha do Vento": [
    {
      "alt": "Café da manhã da Pousada Ilha do Vento",
      "credito": "Pousada Ilha do Vento — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://ilhadovento.com.br/en/breakfast/",
      "kind": "foto",
      "url": "https://ilhadovento.com.br/wp-content/uploads/2024/08/IMG_6748-e1722547315204-696x1024.jpg?x34991"
    },
    {
      "alt": "Café da manhã servido no jardim da Pousada Ilha do Vento",
      "credito": "Pousada Ilha do Vento — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://ilhadovento.com.br/en/breakfast/",
      "kind": "foto",
      "url": "https://ilhadovento.com.br/wp-content/uploads/2024/08/a76e50bd-d34a-438d-ab26-1b94c603c88a-e1722547341307-696x1024.jpg?x34991"
    },
    {
      "alt": "Mesa de café da manhã da Pousada Ilha do Vento",
      "credito": "Pousada Ilha do Vento — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://ilhadovento.com.br/en/breakfast/",
      "kind": "foto",
      "url": "https://ilhadovento.com.br/wp-content/uploads/2024/08/IMG_2854-e1722547367914-695x1024.jpg?x34991"
    },
    {
      "alt": "Café da manhã da Pousada Ilha do Vento",
      "credito": "Pousada Ilha do Vento — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://ilhadovento.com.br/en/breakfast/",
      "kind": "foto",
      "url": "https://ilhadovento.com.br/wp-content/uploads/2024/08/IMG_8479-e1722547475390-696x1024.jpg?x34991"
    },
    {
      "alt": "Café da manhã da Pousada Ilha do Vento",
      "credito": "Pousada Ilha do Vento — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://ilhadovento.com.br/en/breakfast/",
      "kind": "foto",
      "url": "https://ilhadovento.com.br/wp-content/uploads/2024/08/IMG_0917-e1722547533963-696x1024.jpg?x34991"
    },
    {
      "alt": "Café da manhã da Pousada Ilha do Vento",
      "credito": "Pousada Ilha do Vento — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://ilhadovento.com.br/en/breakfast/",
      "kind": "foto",
      "url": "https://ilhadovento.com.br/wp-content/uploads/2024/08/IMG_4352-e1722547573512-695x1024.jpg?x34991"
    }
  ],
  "gos|Trapiche Restaurante & Pizzaria": [
    {
      "alt": "Ambiente do Trapiche Restaurante",
      "credito": "Trapiche Restaurante & Pizzaria — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://trapicherestaurant.wixsite.com/trapicherestaurante",
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/d79d9a_56ae98060bfb4c19ab47b37ab6a78554~mv2.png/v1/crop/x_0,y_118,w_639,h_402/fill/w_233,h_146,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/d79d9a_56ae98060bfb4c19ab47b37ab6a78554~mv2.png"
    },
    {
      "alt": "Prato de frutos do mar, especialidade do Trapiche",
      "credito": "Trapiche Restaurante & Pizzaria — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://trapicherestaurant.wixsite.com/trapicherestaurante",
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/d79d9a_9645c9c2b815453cb406dd7f726b9979~mv2.jpg/v1/crop/x_73,y_0,w_855,h_538/fill/w_233,h_146,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/d79d9a_9645c9c2b815453cb406dd7f726b9979~mv2.jpg"
    },
    {
      "alt": "Celebração com amigos no Trapiche Restaurante",
      "credito": "Trapiche Restaurante & Pizzaria — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://trapicherestaurant.wixsite.com/trapicherestaurante",
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/d79d9a_d5597cafcd4545c8b1c05a5ba1f5b5e8~mv2.jpg/v1/crop/x_43,y_0,w_615,h_387/fill/w_237,h_146,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/d79d9a_d5597cafcd4545c8b1c05a5ba1f5b5e8~mv2.jpg"
    }
  ],
  "pip|Calígula Pizzaria e Ristorante": [
    {
      "kind": "foto",
      "url": "https://www.pizzariacaligula.com.br/assets/img/historiacaligula.webp",
      "credito": "Calígula Pizzaria e Ristorante — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.pizzariacaligula.com.br/",
      "alt": "Foto histórica da primeira Calígula na Praia da Pipa, em 1988"
    }
  ],
  "pip|Nômade Burger House": [
    {
      "kind": "foto",
      "url": "https://appsimpliza.com.br/modelSitePedidos/imagens/e50a8c4f939ebb2297a70fc8fb5998a0-HOUSE.jpeg",
      "credito": "Nômade Burger House — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://nomadeburger.appsimpliza.com.br",
      "alt": "Burger Nômade House"
    },
    {
      "kind": "foto",
      "url": "https://appsimpliza.com.br/modelSitePedidos/imagens/84daedf33b6e0e7039280cbd429e8034-BACON.jpeg",
      "credito": "Nômade Burger House — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://nomadeburger.appsimpliza.com.br",
      "alt": "Burger Bacon da Nômade"
    },
    {
      "kind": "foto",
      "url": "https://appsimpliza.com.br/modelSitePedidos/imagens/c7b177ffdfb0914fb145f3ee81736375-CLASSICO.jpeg",
      "credito": "Nômade Burger House — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://nomadeburger.appsimpliza.com.br",
      "alt": "Burger Clássico da Nômade"
    },
    {
      "kind": "foto",
      "url": "https://appsimpliza.com.br/modelSitePedidos/imagens/dde805b71791139bbcfd6c98fbf24284-GORGONZOLA.jpeg",
      "credito": "Nômade Burger House — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://nomadeburger.appsimpliza.com.br",
      "alt": "Burger Gorgonzola da Nômade"
    },
    {
      "kind": "foto",
      "url": "https://appsimpliza.com.br/modelSitePedidos/imagens/d8badbdda4341b93910aa28603f1f534-COSTELA.jpeg",
      "credito": "Nômade Burger House — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://nomadeburger.appsimpliza.com.br",
      "alt": "Burger Costela da Nômade"
    },
    {
      "kind": "foto",
      "url": "https://appsimpliza.com.br/modelSitePedidos/imagens/32c906b1e96994a2e9fbdb17bf0ffde7-TRIPLO.jpeg",
      "credito": "Nômade Burger House — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://nomadeburger.appsimpliza.com.br",
      "alt": "Burger Triplo Bacon da Nômade"
    }
  ],
  "pip|Restaurante Caxangá": [
    {
      "kind": "foto",
      "url": "https://www.caxangarestaurante.com.br/assets/img/img-06.jpg",
      "credito": "Restaurante Caxangá — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.caxangarestaurante.com.br/",
      "alt": "Placa do Restaurante Caxangá com o mar ao fundo"
    },
    {
      "kind": "foto",
      "url": "https://www.caxangarestaurante.com.br/assets/img/img-07.jpg",
      "credito": "Restaurante Caxangá — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.caxangarestaurante.com.br/",
      "alt": "Polvo grelhado com batata frita e salada"
    },
    {
      "kind": "foto",
      "url": "https://www.caxangarestaurante.com.br/assets/img/img-08.jpg",
      "credito": "Restaurante Caxangá — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.caxangarestaurante.com.br/",
      "alt": "Tábua de lula, camarão e polvo"
    },
    {
      "kind": "foto",
      "url": "https://www.caxangarestaurante.com.br/assets/img/img-09.jpg",
      "credito": "Restaurante Caxangá — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.caxangarestaurante.com.br/",
      "alt": "Moqueca de camarão com arroz e pirão"
    },
    {
      "kind": "foto",
      "url": "https://www.caxangarestaurante.com.br/assets/img/img-10.jpg",
      "credito": "Restaurante Caxangá — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.caxangarestaurante.com.br/",
      "alt": "Filé mignon ao molho de cogumelos"
    },
    {
      "kind": "foto",
      "url": "https://www.caxangarestaurante.com.br/assets/img/img-11.jpg",
      "credito": "Restaurante Caxangá — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.caxangarestaurante.com.br/",
      "alt": "Camarão ao creme servido no abacaxi"
    }
  ],
  "nat|Camarões Restaurante": [
    {
      "alt": "Ambiente do restaurante",
      "credito": "Camarões Restaurante — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.camaroes.com.br/",
      "kind": "foto",
      "url": "https://camaroes.com.br/wp-content/uploads/al_opt_content/IMAGE/camaroes.com.br/wp-content/uploads/2025/03/bg-slide-01.webp.bv.webp"
    }
  ],
  "nat|Cassol Restaurante": [
    {
      "alt": "Filé de frango à parmegiana executivo",
      "credito": "Cassol Restaurante — cardápio oficial (Cardápio Web)",
      "fonte": "Cardápio oficial (Cardápio Web)",
      "fonteUrl": "https://app.cardapioweb.com/cassolrestaurante",
      "kind": "foto",
      "url": "https://storage.googleapis.com/prod-cardapio-web/uploads/item/image/3517516/8067d8915687f000-0e46-464a-af9d-6685aa5ee6f6.jpeg"
    },
    {
      "alt": "Universitário — filé de frango",
      "credito": "Cassol Restaurante — cardápio oficial (Cardápio Web)",
      "fonte": "Cardápio oficial (Cardápio Web)",
      "fonteUrl": "https://app.cardapioweb.com/cassolrestaurante",
      "kind": "foto",
      "url": "https://storage.googleapis.com/prod-cardapio-web/uploads/item/image/3812849/fe776bf4e185cdc6-3499-46a2-942e-84b268450076.jpeg"
    }
  ],
  "nat|Dom Aquino Restaurante Gastrobar": [
    {
      "alt": "Prato da casa",
      "credito": "Dom Aquino Restaurante Gastrobar — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://dom-aquino-restaurante.vercel.app/",
      "kind": "foto",
      "url": "https://dom-aquino-restaurante.vercel.app/images/pratos.jpeg"
    },
    {
      "alt": "Camarão crocante Dom",
      "credito": "Dom Aquino Restaurante Gastrobar — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://dom-aquino-restaurante.vercel.app/",
      "kind": "foto",
      "url": "https://dom-aquino-restaurante.vercel.app/images/pratos 10 (3).jpeg"
    },
    {
      "alt": "Carne de sol à parmegiana",
      "credito": "Dom Aquino Restaurante Gastrobar — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://dom-aquino-restaurante.vercel.app/",
      "kind": "foto",
      "url": "https://dom-aquino-restaurante.vercel.app/images/pratos 10 (11).jpeg"
    },
    {
      "alt": "Baião de dois",
      "credito": "Dom Aquino Restaurante Gastrobar — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://dom-aquino-restaurante.vercel.app/",
      "kind": "foto",
      "url": "https://dom-aquino-restaurante.vercel.app/images/pratos 10 (5).jpeg"
    },
    {
      "alt": "Pizza artesanal",
      "credito": "Dom Aquino Restaurante Gastrobar — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://dom-aquino-restaurante.vercel.app/",
      "kind": "foto",
      "url": "https://dom-aquino-restaurante.vercel.app/images/FOTO PIZZA.jpeg"
    },
    {
      "alt": "Hambúrguer artesanal",
      "credito": "Dom Aquino Restaurante Gastrobar — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://dom-aquino-restaurante.vercel.app/",
      "kind": "foto",
      "url": "https://dom-aquino-restaurante.vercel.app/images/FOTO HAMBURGUER.jpeg"
    }
  ],
  "nat|La Brasserie de La Mer": [
    {
      "alt": "Salão",
      "credito": "La Brasserie de La Mer — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://labrasseriedelamer.com.br",
      "kind": "foto",
      "url": "https://labrasseriedelamer.com.br/wp-content/uploads/2025/07/DSC_7922-1024x683.jpg"
    },
    {
      "alt": "Prato da casa",
      "credito": "La Brasserie de La Mer — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://labrasseriedelamer.com.br",
      "kind": "foto",
      "url": "https://labrasseriedelamer.com.br/wp-content/uploads/2025/07/Design-sem-nome-1024x683.png"
    },
    {
      "alt": "Ambiente",
      "credito": "La Brasserie de La Mer — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://labrasseriedelamer.com.br",
      "kind": "foto",
      "url": "https://labrasseriedelamer.com.br/wp-content/uploads/2025/07/intro-02-1024x683.jpeg"
    },
    {
      "alt": "Cozinha",
      "credito": "La Brasserie de La Mer — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://labrasseriedelamer.com.br",
      "kind": "foto",
      "url": "https://labrasseriedelamer.com.br/wp-content/uploads/2025/07/framevideo-1024x680.jpg"
    },
    {
      "alt": "Ambiente",
      "credito": "La Brasserie de La Mer — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://labrasseriedelamer.com.br",
      "kind": "foto",
      "url": "https://labrasseriedelamer.com.br/wp-content/uploads/2025/07/intro-04-1024x683.jpg"
    }
  ],
  "nat|Mangai": [
    {
      "alt": "Trio pão de macaxeira",
      "credito": "Mangai — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.mangai.com.br/",
      "kind": "foto",
      "url": "https://mangai.com.br/wp-content/uploads/2022/09/12.1-TRIO-PÃO-DE-MACAXEIRA.jpg"
    },
    {
      "alt": "Prato Mangai",
      "credito": "Mangai — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.mangai.com.br/",
      "kind": "foto",
      "url": "https://mangai.com.br/wp-content/uploads/2022/09/MANGAIEIRO-INDIVIDUAL-3-scaled.jpg"
    },
    {
      "alt": "Pão de macaxeira",
      "credito": "Mangai — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.mangai.com.br/",
      "kind": "foto",
      "url": "https://mangai.com.br/wp-content/uploads/2022/09/PAO-DE-MACAXEIRA_Creh-Comunicacao-BSB-8-scaled.jpg"
    },
    {
      "alt": "Chapa de camarão e carne de sol",
      "credito": "Mangai — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.mangai.com.br/",
      "kind": "foto",
      "url": "https://mangai.com.br/wp-content/uploads/2022/09/CHAPA-DE-CAMARAO-E-CARNE-DE-SOL_Creh-Comunicacao-BSB-24-scaled.jpg"
    },
    {
      "alt": "Pão de macaxeira doce",
      "credito": "Mangai — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.mangai.com.br/",
      "kind": "foto",
      "url": "https://mangai.com.br/wp-content/uploads/2022/09/05-PAO-DE-MACAXEIRA-DOCE-1-1.jpg"
    },
    {
      "alt": "Chapa de carne de sol com queijo de manteiga",
      "credito": "Mangai — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.mangai.com.br/",
      "kind": "foto",
      "url": "https://mangai.com.br/wp-content/uploads/2022/09/CHAPA-DE-CARNE-DE-SOL-COM-QUEIJO-DE-MANTEIGA-DERRETIDO_CREH-BSB-19-scaled-e1736360371278.jpg"
    }
  ],
  "nat|NAU Frutos do Mar RN": [
    {
      "alt": "Camarão Praia de Ponta Negra",
      "credito": "NAU Frutos do Mar RN — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://naufrutosdomar.com.br",
      "kind": "foto",
      "url": "https://naufrutosdomar.com.br/wp-content/uploads/2022/09/NAU-Camarão-Praia-de-Ponta-Negra_IMG_0337.jpg"
    },
    {
      "alt": "Fettuccine com camarão",
      "credito": "NAU Frutos do Mar RN — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://naufrutosdomar.com.br",
      "kind": "foto",
      "url": "https://naufrutosdomar.com.br/wp-content/uploads/2022/09/FETTUTINNE-COM-CAMARÃO-INDIVIDUAL_IMG_0247.jpg"
    },
    {
      "alt": "Camarão sofisticado",
      "credito": "NAU Frutos do Mar RN — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://naufrutosdomar.com.br",
      "kind": "foto",
      "url": "https://naufrutosdomar.com.br/wp-content/uploads/2022/09/CAMARÃO-SOFISITICADO_IMG_0215.jpg"
    },
    {
      "alt": "Moqueca de camarão e peixe",
      "credito": "NAU Frutos do Mar RN — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://naufrutosdomar.com.br",
      "kind": "foto",
      "url": "https://naufrutosdomar.com.br/wp-content/uploads/2022/09/MOQUECA-DE-CAMARÃO-E-PEIXE_IMG_0183.jpg"
    },
    {
      "alt": "Camarão Poldina",
      "credito": "NAU Frutos do Mar RN — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://naufrutosdomar.com.br",
      "kind": "foto",
      "url": "https://naufrutosdomar.com.br/wp-content/uploads/2022/09/CAMARÃO-POLDINA-INDIVIDUAL_IMG_0199.jpg"
    },
    {
      "alt": "Camarão NAU",
      "credito": "NAU Frutos do Mar RN — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://naufrutosdomar.com.br",
      "kind": "foto",
      "url": "https://naufrutosdomar.com.br/wp-content/uploads/2022/09/CAMARÃO-NAU-INDICUAL_IMG_0144.jpg"
    }
  ],
  "nat|Páprika Pizzaria e Restaurante": [
    {
      "alt": "Fettuccine al Nero di Seppia",
      "credito": "Páprika Pizzaria e Restaurante — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://paprikanatal.com.br",
      "kind": "foto",
      "url": "https://www.paprikanatal.com.br/assets/photos/pratos/nero-di-seppia.png"
    },
    {
      "alt": "Paleta de cordeiro",
      "credito": "Páprika Pizzaria e Restaurante — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://paprikanatal.com.br",
      "kind": "foto",
      "url": "https://www.paprikanatal.com.br/assets/photos/pratos/paleta-cordeiro.jpg"
    },
    {
      "alt": "Risoto siciliano",
      "credito": "Páprika Pizzaria e Restaurante — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://paprikanatal.com.br",
      "kind": "foto",
      "url": "https://www.paprikanatal.com.br/assets/photos/pratos/risoto-siciliano.png"
    },
    {
      "alt": "Burrata do chef",
      "credito": "Páprika Pizzaria e Restaurante — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://paprikanatal.com.br",
      "kind": "foto",
      "url": "https://www.paprikanatal.com.br/assets/photos/pratos/burrata.png"
    },
    {
      "alt": "Polvo Páprika",
      "credito": "Páprika Pizzaria e Restaurante — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://paprikanatal.com.br",
      "kind": "foto",
      "url": "https://www.paprikanatal.com.br/assets/photos/pratos/polvo.png"
    },
    {
      "alt": "Grelhado de frutos do mar",
      "credito": "Páprika Pizzaria e Restaurante — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://paprikanatal.com.br",
      "kind": "foto",
      "url": "https://www.paprikanatal.com.br/assets/photos/pratos/frutos-do-mar.png"
    }
  ],
  "nat|Restaurante Potiguares": [
    {
      "alt": "Prato Monte seu Misturetto (massa)",
      "credito": "Restaurante Potiguares — cardápio oficial (Cardápio Web)",
      "fonte": "Cardápio oficial (Cardápio Web)",
      "fonteUrl": "https://app.cardapioweb.com/potiguaresrestaurante",
      "kind": "foto",
      "url": "https://storage.googleapis.com/prod-cardapio-web/uploads/item/image/3705598/thumb_246f064d46.png"
    }
  ],
  "baia-formosa|Bistrô Sagi Iti": [
    {
      "kind": "foto",
      "url": "https://pousadasagiiti.com.br/wp-content/uploads/2024/07/Bistro-1.png",
      "credito": "Bistrô Sagi Iti — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadasagiiti.com.br",
      "alt": "Salão do Bistrô Sagi Iti"
    },
    {
      "kind": "foto",
      "url": "https://pousadasagiiti.com.br/wp-content/uploads/2024/07/Bistro_.png",
      "credito": "Bistrô Sagi Iti — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadasagiiti.com.br",
      "alt": "Ambiente do Bistrô Sagi Iti"
    },
    {
      "kind": "foto",
      "url": "https://pousadasagiiti.com.br/wp-content/uploads/2024/07/cafe.png",
      "credito": "Bistrô Sagi Iti — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadasagiiti.com.br",
      "alt": "Café da manhã servido na Pousada Sagi Iti"
    }
  ],
  "baia-formosa|Restaurante La Bonita": [
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/cea73647/dms3rep/multi/RestauranteInterior2.webp",
      "credito": "Restaurante La Bonita — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadalabonita.com",
      "alt": "Interior do Restaurante La Bonita"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/cea73647/dms3rep/multi/Sal%C3%A3o%281%29.jpg",
      "credito": "Restaurante La Bonita — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadalabonita.com",
      "alt": "Salão do Restaurante La Bonita"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/cea73647/dms3rep/multi/Cafe-DaManha-2.webp",
      "credito": "Restaurante La Bonita — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadalabonita.com",
      "alt": "Café da manhã do Restaurante La Bonita"
    }
  ],
  "mar|Maracajaú Bistrô": [
    {
      "alt": "Ambiente do Maracajaú Bistrô, restaurante do Hotel Enseada Maracajaú",
      "credito": "Maracajaú Bistrô — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://enseadamaracajau.com.br/maracajau-bistro",
      "kind": "foto",
      "url": "https://enseadamaracajau.com.br/wp-content/uploads/2016/04/23-360x235.jpg"
    }
  ],
  "mos|Tábua de Carne — Mossoró": [
    {
      "kind": "foto",
      "url": "https://tabuadecarne.com.br/wp-content/uploads/2024/09/img_mossoro-2.webp",
      "credito": "Tábua de Carne — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://tabuadecarne.com.br/restaurantes/mossoro/",
      "alt": "Tábua de Carne unidade Mossoró"
    },
    {
      "kind": "foto",
      "url": "https://tabuadecarne.com.br/wp-content/uploads/2024/09/img_mossoro-3.webp",
      "credito": "Tábua de Carne — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://tabuadecarne.com.br/restaurantes/mossoro/",
      "alt": "Tábua de Carne unidade Mossoró"
    },
    {
      "kind": "foto",
      "url": "https://tabuadecarne.com.br/wp-content/uploads/2024/09/img_tabua-com-alimento.webp",
      "credito": "Tábua de Carne — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://tabuadecarne.com.br/restaurantes/mossoro/",
      "alt": "Prato do Tábua de Carne"
    }
  ],
  "mrg|Restaurante Tuyn": [
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/31067d_bed875f07f8442859b59aa359bf652a3~mv2_d_1600_1600_s_2.jpg",
      "credito": "Restaurante Tuyn — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.restaurante-tuyn.com.br/",
      "alt": "Caipirinha de manga com pimenta"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/31067d_4405bb82acd24647a06acec830aecd6c~mv2_d_1600_1600_s_2.jpg",
      "credito": "Restaurante Tuyn — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.restaurante-tuyn.com.br/",
      "alt": "Risoto de camarão do Tuyn"
    }
  ],
  "mrg|Russo Gastrobar": [
    {
      "kind": "foto",
      "url": "https://www.russogastrobar.com.br/lp/assets/020a85af5a-1280.webp",
      "credito": "Russo Gastrobar — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.russogastrobar.com.br/",
      "alt": "Deck do Russo Gastrobar na orla"
    },
    {
      "kind": "foto",
      "url": "https://www.russogastrobar.com.br/lp/assets/284b8ecd30.webp",
      "credito": "Russo Gastrobar — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.russogastrobar.com.br/",
      "alt": "Prato de camarões do Russo"
    },
    {
      "kind": "foto",
      "url": "https://www.russogastrobar.com.br/lp/assets/f9cd2c38f8-480.webp",
      "credito": "Russo Gastrobar — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.russogastrobar.com.br/",
      "alt": "Massa com camarões"
    },
    {
      "kind": "foto",
      "url": "https://www.russogastrobar.com.br/lp/assets/6e029ce620-480.webp",
      "credito": "Russo Gastrobar — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.russogastrobar.com.br/",
      "alt": "Bar do Russo Gastrobar"
    },
    {
      "kind": "foto",
      "url": "https://www.russogastrobar.com.br/lp/assets/379fcb252b.webp",
      "credito": "Russo Gastrobar — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.russogastrobar.com.br/",
      "alt": "Fachada do Russo à noite"
    },
    {
      "kind": "foto",
      "url": "https://www.russogastrobar.com.br/lp/assets/a0be243ad9.webp",
      "credito": "Russo Gastrobar — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.russogastrobar.com.br/",
      "alt": "Balcão do bar do Russo"
    }
  ],
  "fln|Artusi Ristorante": [
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/11add2_08179e530f994a4792599dcaf05ba8a4~mv2_d_5760_3840_s_4_2.jpg/v1/fill/w_1410,h_940,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/11add2_08179e530f994a4792599dcaf05ba8a4~mv2_d_5760_3840_s_4_2.jpg",
      "credito": "Artusi Ristorante — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://artusiristorante.com.br",
      "alt": "Artusi Ristorante"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/11add2_c55c0d991032467ab0d3259f23c20be0~mv2_d_5147_3450_s_4_2.jpg/v1/crop/x_0,y_418,w_5147,h_2614/fill/w_1260,h_640,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/11add2_c55c0d991032467ab0d3259f23c20be0~mv2_d_5147_3450_s_4_2.jpg",
      "credito": "Artusi Ristorante — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://artusiristorante.com.br",
      "alt": "Banner de boas-vindas do Artusi Ristorante"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/11add2_992d292023e24ef284d05206cb2b4d8cf000.jpg/v1/fill/w_980,h_551,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/11add2_992d292023e24ef284d05206cb2b4d8cf000.jpg",
      "credito": "Artusi Ristorante — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://artusiristorante.com.br",
      "alt": "Ambiente do Artusi Ristorante"
    }
  ],
  "fln|Macarronada Italiana": [
    {
      "kind": "foto",
      "url": "https://www.macarronada.com.br/assets/images/historia/historia-3.jpg",
      "credito": "Macarronada Italiana — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.macarronada.com.br/",
      "alt": "Interior da Macarronada Italiana"
    },
    {
      "kind": "foto",
      "url": "https://www.macarronada.com.br/assets/images/historia/historia-2.jpg",
      "credito": "Macarronada Italiana — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.macarronada.com.br/",
      "alt": "Fachada da Macarronada Italiana"
    },
    {
      "kind": "foto",
      "url": "https://www.macarronada.com.br/assets/images/historia/historia-1.png",
      "credito": "Macarronada Italiana — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.macarronada.com.br/",
      "alt": "Salão da Macarronada Italiana"
    }
  ],
  "fln|Ponta das Caranhas Restaurante & Lounge Bar": [
    {
      "kind": "foto",
      "url": "https://pontadascaranhas.com.br/wp-content/uploads/2022/01/IMG_2448-scaled.jpg",
      "credito": "Ponta das Caranhas Restaurante & Lounge Bar — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pontadascaranhas.com.br/",
      "alt": "Ponta das Caranhas, de frente para a Lagoa da Conceição"
    },
    {
      "kind": "foto",
      "url": "https://pontadascaranhas.com.br/wp-content/uploads/2022/01/IMG_2086-1-scaled.jpg",
      "credito": "Ponta das Caranhas Restaurante & Lounge Bar — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pontadascaranhas.com.br/",
      "alt": "Deck do Ponta das Caranhas"
    },
    {
      "kind": "foto",
      "url": "https://pontadascaranhas.com.br/wp-content/uploads/2022/01/IMG_1524.jpg",
      "credito": "Ponta das Caranhas Restaurante & Lounge Bar — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pontadascaranhas.com.br/",
      "alt": "Ponta das Caranhas Restaurante e Lounge Bar"
    },
    {
      "kind": "foto",
      "url": "https://pontadascaranhas.com.br/wp-content/uploads/2022/01/IMG_2414-scaled.jpg",
      "credito": "Ponta das Caranhas Restaurante & Lounge Bar — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pontadascaranhas.com.br/",
      "alt": "Vista da Lagoa a partir do Ponta das Caranhas"
    },
    {
      "kind": "foto",
      "url": "https://pontadascaranhas.com.br/wp-content/uploads/2022/01/IMG_1526.jpg",
      "credito": "Ponta das Caranhas Restaurante & Lounge Bar — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pontadascaranhas.com.br/",
      "alt": "Ambiente do Ponta das Caranhas"
    },
    {
      "kind": "foto",
      "url": "https://pontadascaranhas.com.br/wp-content/uploads/2022/01/IMG_9190-1024x683.jpg",
      "credito": "Ponta das Caranhas Restaurante & Lounge Bar — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pontadascaranhas.com.br/",
      "alt": "Eventos no Ponta das Caranhas"
    }
  ],
  "fln|Rancho Açoriano": [
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/599d58_11226bba9fb2459a88873f39c9b072fa~mv2.jpg/v1/fill/w_980,h_654,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/599d58_11226bba9fb2459a88873f39c9b072fa~mv2.jpg",
      "credito": "Rancho Açoriano — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://ranchoacoriano.com.br",
      "alt": "Rancho Açoriano (foto: Paulinho Sefton)"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/599d58_40419d825e024d9092fea27a8221d727~mv2.jpg/v1/fill/w_377,h_251,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/599d58_40419d825e024d9092fea27a8221d727~mv2.jpg",
      "credito": "Rancho Açoriano — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://ranchoacoriano.com.br",
      "alt": "Ostra Crispi do Rancho Açoriano"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/599d58_c1d1eb63a9b44c8e98eac934d1b791ec~mv2.jpg/v1/fill/w_376,h_282,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Rancho%20A%C3%A7oriano%20-%2018_julho_2019%20-%20Foto%20PaulinhoSefton_com%20%C2%A9-28.jpg",
      "credito": "Rancho Açoriano — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://ranchoacoriano.com.br",
      "alt": "Pastelzinho de camarão do Rancho Açoriano"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/599d58_b2d1a243e6a648978ec85c0cf84fef20~mv2.jpg/v1/fill/w_980,h_654,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/599d58_b2d1a243e6a648978ec85c0cf84fef20~mv2.jpg",
      "credito": "Rancho Açoriano — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://ranchoacoriano.com.br",
      "alt": "A casa do Rancho Açoriano"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/599d58_85630d13c3eb45d4902dfdab9316a1b5~mv2.jpg/v1/crop/x_0,y_1269,w_1667,h_1115/fill/w_431,h_288,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Rancho%20A%C3%A7oriano%20Happy%20Sunset%20-%2030_abril_2021%20-%20Foto%20PaulinhoSefton_com%20%C2%A9-147.jpg",
      "credito": "Rancho Açoriano — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://ranchoacoriano.com.br",
      "alt": "Camarão à milanesa do Rancho Açoriano"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/599d58_be5d52236774483584be83dc2ee94189~mv2.jpg/v1/fill/w_352,h_529,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Rancho%20A%C3%A7oriano%20-%2017_Setembro_2020%20-%20Foto%20PaulinhoSefton_com%20%C2%A9-88.jpg",
      "credito": "Rancho Açoriano — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://ranchoacoriano.com.br",
      "alt": "Ostras gratinadas do Rancho Açoriano"
    }
  ],
  "fln|Villa do Porto": [
    {
      "kind": "foto",
      "url": "https://villadoporto.com.br/historia.jpg",
      "credito": "Villa do Porto — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://villadoporto.com.br",
      "alt": "Villa do Porto, em Santo Antônio de Lisboa"
    }
  ],
  "foz|Bona Trattoria": [
    {
      "kind": "foto",
      "url": "https://bonatrattoria.com/wp-content/uploads/2020/05/0173023-1024x683.jpg",
      "credito": "Bona Trattoria — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://bonatrattoria.com/",
      "alt": "Prato da Bona Trattoria"
    },
    {
      "kind": "foto",
      "url": "https://bonatrattoria.com/wp-content/uploads/2020/05/Historia.jpg",
      "credito": "Bona Trattoria — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://bonatrattoria.com/",
      "alt": "História da Bona Trattoria"
    }
  ],
  "foz|Churrascaria Búfalo Branco": [
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/e45017_6fb01f9fb6d44e8399864c1d3737e01d~mv2.jpg/v1/fill/w_1100,h_733,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/e45017_6fb01f9fb6d44e8399864c1d3737e01d~mv2.jpg",
      "credito": "Churrascaria Búfalo Branco — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://bufalobranco.com.br",
      "alt": "Rodízio de carnes da Búfalo Branco"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/e45017_ec3bf86d2fc446f8a5dba1b24d7876ef~mv2.jpg/v1/fill/w_980,h_653,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/e45017_ec3bf86d2fc446f8a5dba1b24d7876ef~mv2.jpg",
      "credito": "Churrascaria Búfalo Branco — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://bufalobranco.com.br",
      "alt": "A casa — Churrascaria Búfalo Branco"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/e45017_df47cb75dde0459499d6f2521809f96e~mv2.jpg/v1/fill/w_980,h_653,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/e45017_df47cb75dde0459499d6f2521809f96e~mv2.jpg",
      "credito": "Churrascaria Búfalo Branco — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://bufalobranco.com.br",
      "alt": "Rodízio de carnes"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/e45017_aa7e119e4a0c40f0bc7996ed7e1fd6c9~mv2.jpg/v1/fill/w_980,h_653,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/e45017_aa7e119e4a0c40f0bc7996ed7e1fd6c9~mv2.jpg",
      "credito": "Churrascaria Búfalo Branco — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://bufalobranco.com.br",
      "alt": "Cortes servidos na Búfalo Branco"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/e45017_1c8705d029cd47b9bbcf1e96b954f787~mv2.jpg/v1/fill/w_980,h_653,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/e45017_1c8705d029cd47b9bbcf1e96b954f787~mv2.jpg",
      "credito": "Churrascaria Búfalo Branco — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://bufalobranco.com.br",
      "alt": "Buffet da Búfalo Branco"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/e45017_8629ce624c5940cba8addb40b56f9c47~mv2.jpg/v1/fill/w_980,h_653,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/e45017_8629ce624c5940cba8addb40b56f9c47~mv2.jpg",
      "credito": "Churrascaria Búfalo Branco — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://bufalobranco.com.br",
      "alt": "Sobremesas da Búfalo Branco"
    }
  ],
  "foz|Le Mir Comida Árabe": [
    {
      "kind": "foto",
      "url": "https://lemircomidaarabe.com.br/_next/image/?url=%2Fapi%2Fmedia%2Ffile%2FGroup-2-1192x1536-1.webp&w=750&q=75&dpl=dpl_2W6wecmnAk9sRG3o6oBY1J6zcTqP",
      "credito": "Le Mir Comida Árabe — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.lemircomidaarabe.com.br/",
      "alt": "Entrada árabe servida no Le Mir"
    },
    {
      "kind": "foto",
      "url": "https://lemircomidaarabe.com.br/_next/image/?url=%2Fapi%2Fmedia%2Ffile%2FGroup-1-1192x1536-1.webp&w=750&q=75&dpl=dpl_2W6wecmnAk9sRG3o6oBY1J6zcTqP",
      "credito": "Le Mir Comida Árabe — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.lemircomidaarabe.com.br/",
      "alt": "Prato árabe servido no Le Mir"
    },
    {
      "kind": "foto",
      "url": "https://lemircomidaarabe.com.br/_next/image/?url=%2Fapi%2Fmedia%2Ffile%2FSobre_nos-789x1024-1.webp&w=1080&q=75&dpl=dpl_2W6wecmnAk9sRG3o6oBY1J6zcTqP",
      "credito": "Le Mir Comida Árabe — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.lemircomidaarabe.com.br/",
      "alt": "Salão do restaurante Le Mir"
    }
  ],
  "foz|Sushi Hokkai": [
    {
      "kind": "foto",
      "url": "https://hokkaisushi.com.br/img/ev-nam-brinde-h.webp",
      "credito": "Sushi Hokkai — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hokkaisushi.com.br/",
      "alt": "Sushi Hokkai"
    },
    {
      "kind": "foto",
      "url": "https://hokkaisushi.com.br/img/ev-val-casal-v.webp",
      "credito": "Sushi Hokkai — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hokkaisushi.com.br/",
      "alt": "Sushi Hokkai — noite de casal"
    },
    {
      "kind": "foto",
      "url": "https://hokkaisushi.com.br/img/kaitai-salao-h.webp",
      "credito": "Sushi Hokkai — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hokkaisushi.com.br/",
      "alt": "Salão do Sushi Hokkai na Cerimônia Kaitai"
    }
  ],
  "rio|Churrascaria Palace": [
    {
      "kind": "foto",
      "url": "https://churrascariapalace.com.br/wp-content/uploads/2025/04/a-picanha-400x250.jpeg",
      "credito": "Churrascaria Palace — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://churrascariapalace.com.br/",
      "alt": "Costela Prime no espeto"
    },
    {
      "kind": "foto",
      "url": "https://churrascariapalace.com.br/wp-content/uploads/2025/04/picanha-400x250.jpeg",
      "credito": "Churrascaria Palace — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://churrascariapalace.com.br/",
      "alt": "Picanha no espeto"
    },
    {
      "kind": "foto",
      "url": "https://churrascariapalace.com.br/wp-content/uploads/2024/07/churrascaria_palace_carne_picanha-borboleta-400x250.jpg",
      "credito": "Churrascaria Palace — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://churrascariapalace.com.br/",
      "alt": "Picanha borboleta"
    },
    {
      "kind": "foto",
      "url": "https://churrascariapalace.com.br/wp-content/uploads/2024/09/BUFE1024-400x250.jpg",
      "credito": "Churrascaria Palace — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://churrascariapalace.com.br/",
      "alt": "Bufê da Churrascaria Palace"
    },
    {
      "kind": "foto",
      "url": "https://churrascariapalace.com.br/wp-content/uploads/2024/09/ostras-400x250.jpg",
      "credito": "Churrascaria Palace — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://churrascariapalace.com.br/",
      "alt": "Ostras frescas"
    },
    {
      "kind": "foto",
      "url": "https://churrascariapalace.com.br/wp-content/uploads/2024/07/french_rack-1-400x250.jpg",
      "credito": "Churrascaria Palace — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://churrascariapalace.com.br/",
      "alt": "French rack de cordeiro"
    }
  ],
  "rio|Satyricon Rio": [
    {
      "kind": "foto",
      "url": "https://satyricon.com.br/wp-content/uploads/2023/12/Home_03.jpg",
      "credito": "Satyricon Rio — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.satyricon.com.br/",
      "alt": "Satyricon Rio"
    },
    {
      "kind": "foto",
      "url": "https://satyricon.com.br/wp-content/uploads/2023/12/img-01.jpg",
      "credito": "Satyricon Rio — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.satyricon.com.br/",
      "alt": "Pratos do Satyricon Rio"
    },
    {
      "kind": "foto",
      "url": "https://satyricon.com.br/wp-content/uploads/2023/12/img-02.jpg",
      "credito": "Satyricon Rio — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.satyricon.com.br/",
      "alt": "Ambiente do Satyricon Rio"
    },
    {
      "kind": "foto",
      "url": "https://satyricon.com.br/wp-content/uploads/2023/12/Home_09.jpg",
      "credito": "Satyricon Rio — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.satyricon.com.br/",
      "alt": "Frutos do mar no Satyricon Rio"
    },
    {
      "kind": "foto",
      "url": "https://satyricon.com.br/wp-content/uploads/2023/12/Home_11.jpg",
      "credito": "Satyricon Rio — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.satyricon.com.br/",
      "alt": "Interior do Satyricon Rio"
    },
    {
      "kind": "foto",
      "url": "https://satyricon.com.br/wp-content/uploads/2023/12/Home_13.jpg",
      "credito": "Satyricon Rio — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.satyricon.com.br/",
      "alt": "Detalhe do Satyricon Rio"
    }
  ],
  "mco|Anamá": [
    {
      "kind": "foto",
      "url": "https://anamarestaurante.com.br/assets/casa-vertical.jpg",
      "credito": "Anamá — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://anamarestaurante.com.br",
      "alt": "Entrada e varanda do Anamá, Pajuçara"
    },
    {
      "kind": "foto",
      "url": "https://anamarestaurante.com.br/assets/hh-mesa.jpg",
      "credito": "Anamá — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://anamarestaurante.com.br",
      "alt": "Mesa de happy hour do Anamá"
    },
    {
      "kind": "foto",
      "url": "https://anamarestaurante.com.br/assets/dish-camarao-ostras.jpg",
      "credito": "Anamá — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://anamarestaurante.com.br",
      "alt": "Camarão Bar das Ostras, prato do Anamá"
    },
    {
      "kind": "foto",
      "url": "https://anamarestaurante.com.br/assets/dish-chapa.jpg",
      "credito": "Anamá — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://anamarestaurante.com.br",
      "alt": "Chapa de frutos do mar do Anamá"
    },
    {
      "kind": "foto",
      "url": "https://anamarestaurante.com.br/assets/dish-arroz-cremoso.jpg",
      "credito": "Anamá — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://anamarestaurante.com.br",
      "alt": "Arroz cremoso de camarão do Anamá"
    },
    {
      "kind": "foto",
      "url": "https://anamarestaurante.com.br/assets/dish-polvo-batatas.jpg",
      "credito": "Anamá — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://anamarestaurante.com.br",
      "alt": "Polvo com batatas do Anamá"
    }
  ],
  "mco|Armazém Guimarães": [
    {
      "kind": "foto",
      "url": "https://armazemguimaraes.com.br/imagens/armazem/1.jpg",
      "credito": "Armazém Guimarães — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://armazemguimaraes.com.br",
      "alt": "Salão do Armazém Guimarães, Maceió"
    },
    {
      "kind": "foto",
      "url": "https://armazemguimaraes.com.br/imagens/armazem/4.jpg",
      "credito": "Armazém Guimarães — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://armazemguimaraes.com.br",
      "alt": "Ambiente do Armazém Guimarães"
    },
    {
      "kind": "foto",
      "url": "https://armazemguimaraes.com.br/imagens/armazem/2.jpg",
      "credito": "Armazém Guimarães — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://armazemguimaraes.com.br",
      "alt": "Ambiente do Armazém Guimarães"
    },
    {
      "kind": "foto",
      "url": "https://armazemguimaraes.com.br/imagens/pizzas/1.jpg",
      "credito": "Armazém Guimarães — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://armazemguimaraes.com.br",
      "alt": "Pizza do Armazém Guimarães"
    },
    {
      "kind": "foto",
      "url": "https://armazemguimaraes.com.br/imagens/massas/1.jpg",
      "credito": "Armazém Guimarães — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://armazemguimaraes.com.br",
      "alt": "Massa artesanal do Armazém Guimarães"
    },
    {
      "kind": "foto",
      "url": "https://armazemguimaraes.com.br/imagens/armazem_jatiuca.jpg",
      "credito": "Armazém Guimarães — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://armazemguimaraes.com.br",
      "alt": "Unidade Jatiúca do Armazém Guimarães"
    }
  ],
  "mco|Cheiro da Terra": [
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/c172b3_c499ee5d299d480aa13360c6d0adf9bd~mv2.jpg/v1/fill/w_980,h_627,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/c172b3_c499ee5d299d480aa13360c6d0adf9bd~mv2.jpg",
      "credito": "Cheiro da Terra — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://cheirodaterramaceio.com.br",
      "alt": "Salão do Restaurante Cheiro da Terra, Maceió"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/11062b_8a191f202f9545b1842ee257cd8f226d~mv2.jpeg/v1/fill/w_479,h_319,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/11062b_8a191f202f9545b1842ee257cd8f226d~mv2.jpeg",
      "credito": "Cheiro da Terra — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://cheirodaterramaceio.com.br",
      "alt": "Sanfoneiro no Cheiro da Terra"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/0f4fa8_24120cf9ae6644bc93fc8f3e0020b733~mv2.jpg/v1/fill/w_980,h_1470,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/0f4fa8_24120cf9ae6644bc93fc8f3e0020b733~mv2.jpg",
      "credito": "Cheiro da Terra — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://cheirodaterramaceio.com.br",
      "alt": "Galeria do Cheiro da Terra"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/0f4fa8_0440a6804c024db587d345294e0c9f53~mv2.jpg/v1/fill/w_980,h_1470,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/0f4fa8_0440a6804c024db587d345294e0c9f53~mv2.jpg",
      "credito": "Cheiro da Terra — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://cheirodaterramaceio.com.br",
      "alt": "Galeria do Cheiro da Terra"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/0f4fa8_00f83e97a9db45ea88b57ebb03e4e19f~mv2.jpg/v1/fill/w_980,h_1470,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/0f4fa8_00f83e97a9db45ea88b57ebb03e4e19f~mv2.jpg",
      "credito": "Cheiro da Terra — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://cheirodaterramaceio.com.br",
      "alt": "Galeria do Cheiro da Terra"
    }
  ],
  "mco|Maria Antonieta": [
    {
      "kind": "foto",
      "url": "https://mariaantonieta-al.com.br/imagens/home1.jpg",
      "credito": "Maria Antonieta — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://mariaantonieta-al.com.br",
      "alt": "Salão do Restaurante Maria Antonieta, Maceió"
    },
    {
      "kind": "foto",
      "url": "https://mariaantonieta-al.com.br/imagens/home2.jpg",
      "credito": "Maria Antonieta — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://mariaantonieta-al.com.br",
      "alt": "Ambiente do Restaurante Maria Antonieta"
    },
    {
      "kind": "foto",
      "url": "https://mariaantonieta-al.com.br/imagens/cardapio/2.jpg",
      "credito": "Maria Antonieta — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://mariaantonieta-al.com.br",
      "alt": "Prato do Maria Antonieta: salada"
    },
    {
      "kind": "foto",
      "url": "https://mariaantonieta-al.com.br/imagens/cardapio/3.jpg",
      "credito": "Maria Antonieta — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://mariaantonieta-al.com.br",
      "alt": "Prato do Maria Antonieta: risoto de frutos do mar"
    },
    {
      "kind": "foto",
      "url": "https://mariaantonieta-al.com.br/imagens/cardapio/4.jpg",
      "credito": "Maria Antonieta — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://mariaantonieta-al.com.br",
      "alt": "Prato do Maria Antonieta: spaghetti com camarões"
    },
    {
      "kind": "foto",
      "url": "https://mariaantonieta-al.com.br/imagens/maria3.jpg",
      "credito": "Maria Antonieta — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://mariaantonieta-al.com.br",
      "alt": "Ambiente do Restaurante Maria Antonieta"
    }
  ],
  "nor|Restaurante Maravilha": [
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/8cacd0f8/dms3rep/multi/opt/maravilhagastronomia-2-1920w.jpg",
      "credito": "Restaurante Maravilha — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadamaravilha.com.br",
      "alt": "Gastronomia do Restaurante Maravilha, Noronha"
    }
  ],
  "nor|Restaurante do Vale": [
    {
      "kind": "foto",
      "url": "https://www.pousadadovale.com/_next/image/?url=%2F_next%2Fstatic%2Fimmutable%2Fmedia%2Fabout-4.04jt8zsv51pk9.jpg&w=1200&q=75",
      "credito": "Restaurante do Vale — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadadovale.com",
      "alt": "Prato de frutos do mar do restaurante da Pousada do Vale"
    },
    {
      "kind": "foto",
      "url": "https://www.pousadadovale.com/_next/image/?url=%2F_next%2Fstatic%2Fimmutable%2Fmedia%2Fabout-5.02a2bojlltot1.jpg&w=1200&q=75",
      "credito": "Restaurante do Vale — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadadovale.com",
      "alt": "Café da manhã na varanda, Pousada do Vale"
    }
  ],
  "brr|Bambaê Bar Restaurante e Pizzaria": [
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/292fea_cf95c878f4f04b58a5f99f4987b1f1f3~mv2.jpg",
      "credito": "Bambaê Bar Restaurante e Pizzaria — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.visiteobambae.com.br",
      "alt": "Drink servido no Bambaê"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/292fea_f9a4dea7bf0d441dbecc44417795138a~mv2.jpg",
      "credito": "Bambaê Bar Restaurante e Pizzaria — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.visiteobambae.com.br",
      "alt": "Pizza da casa, Bambaê"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/292fea_4a0e9464b0334849b1148c9182724d53~mv2.jpg",
      "credito": "Bambaê Bar Restaurante e Pizzaria — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.visiteobambae.com.br",
      "alt": "Pizzaria do Bambaê"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/292fea_e7d96d54acad4ac69eabad3e0645afbf~mv2.jpg",
      "credito": "Bambaê Bar Restaurante e Pizzaria — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.visiteobambae.com.br",
      "alt": "Pizza servida no Bambaê"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/292fea_4c107fd971264acc8acf79ed920661e2~mv2.jpg",
      "credito": "Bambaê Bar Restaurante e Pizzaria — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.visiteobambae.com.br",
      "alt": "Prato/pizza do Bambaê"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/292fea_cefb4db5b56d4cc29af311709d1631ff~mv2.jpg",
      "credito": "Bambaê Bar Restaurante e Pizzaria — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.visiteobambae.com.br",
      "alt": "Pizzaria Bambaê, Barreirinhas"
    }
  ],
  "gra|Chalezinho Gramado": [
    {
      "kind": "foto",
      "url": "https://gramado.chalezinho.com/wp-content/uploads/2026/09/lp-presente-fondue-vinho.jpg",
      "credito": "Chalezinho Gramado — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://gramado.chalezinho.com/",
      "alt": "Fondue de queijo com pão e vinho"
    },
    {
      "kind": "foto",
      "url": "https://gramado.chalezinho.com/wp-content/uploads/2026/09/lp-presente-ambiente-2.jpg",
      "credito": "Chalezinho Gramado — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://gramado.chalezinho.com/",
      "alt": "Mesa de fondue no Chalezinho"
    },
    {
      "kind": "foto",
      "url": "https://gramado.chalezinho.com/wp-content/uploads/2026/09/lp-presente-lareira-vertical.jpg",
      "credito": "Chalezinho Gramado — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://gramado.chalezinho.com/",
      "alt": "Salão com lareira do Chalezinho"
    },
    {
      "kind": "foto",
      "url": "https://gramado.chalezinho.com/wp-content/uploads/2026/10/home-eventos-cartao.jpg",
      "credito": "Chalezinho Gramado — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://gramado.chalezinho.com/",
      "alt": "Mesa posta para eventos"
    },
    {
      "kind": "foto",
      "url": "https://gramado.chalezinho.com/wp-content/uploads/2024/05/Chalezinho-Gramado-home-2.jpg",
      "credito": "Chalezinho Gramado — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://gramado.chalezinho.com/",
      "alt": "Chalezinho Gramado"
    },
    {
      "kind": "foto",
      "url": "https://gramado.chalezinho.com/wp-content/uploads/2024/09/natal-encantado-gramado-2024-6.jpg",
      "credito": "Chalezinho Gramado — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://gramado.chalezinho.com/",
      "alt": "Fachada do Chalezinho Gramado"
    }
  ],
  "gra|Chateau de La Fondue": [
    {
      "kind": "foto",
      "url": "https://assets.tagfood.com.br/site/01a0ca80-17ac-738b-8437-037cfd93b66b/vc1ZwtN8Dj6t86gfhvGr6xdfD9x801a1erOOrLSh.jpg",
      "credito": "Chateau de La Fondue — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.chateaudelafondue.com.br/",
      "alt": "Salão do Chateau de La Fondue"
    },
    {
      "kind": "foto",
      "url": "https://assets.tagfood.com.br/site/01a0ca80-17ac-738b-8437-037cfd93b66b/IRts8kVZjCSCLjZrFnIcRwGNO5QTHWSpPf2IYMqf.jpg",
      "credito": "Chateau de La Fondue — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.chateaudelafondue.com.br/",
      "alt": "Ambiente do Chateau de La Fondue"
    },
    {
      "kind": "foto",
      "url": "https://assets.tagfood.com.br/site/01a0ca80-17ac-738b-8437-037cfd93b66b/Qr4X01KBPeZfwTlFaPRCYQ0dfBJJFwSqOohRu0LF.jpg",
      "credito": "Chateau de La Fondue — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.chateaudelafondue.com.br/",
      "alt": "Chateau de La Fondue, Gramado"
    },
    {
      "kind": "foto",
      "url": "https://assets.tagfood.com.br/site/01a0ca80-17ac-738b-8437-037cfd93b66b/D7mNz7G2MOV6LQFOlGgTnDzvvwHWpvtncqc8AqUn.jpg",
      "credito": "Chateau de La Fondue — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.chateaudelafondue.com.br/",
      "alt": "Chateau de La Fondue"
    },
    {
      "kind": "foto",
      "url": "https://assets.tagfood.com.br/site/offers/01a0ca80-17ac-738b-8437-037cfd93b66b/zSQXGVp3wosnG4uzyccPGpggFVSuD7OJJcgNsIf6.jpg",
      "credito": "Chateau de La Fondue — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.chateaudelafondue.com.br/",
      "alt": "Fondue no almoço"
    },
    {
      "kind": "foto",
      "url": "https://assets.tagfood.com.br/site/offers/01a0ca80-17ac-738b-8437-037cfd93b66b/QIWunU4WH5aUlSyO3t3OLnjARfGWzPwZu08wMqp1.jpg",
      "credito": "Chateau de La Fondue — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.chateaudelafondue.com.br/",
      "alt": "Fondue no jantar"
    }
  ],
  "gra|Di Paolo Gramado (Casa Di Paolo)": [
    {
      "kind": "foto",
      "url": "https://dipaolo.com.br/wp-content/uploads/2023/10/gramado1.jpg",
      "credito": "Di Paolo Gramado (Casa Di Paolo) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://dipaolo.com.br/restaurantes/gramado/",
      "alt": "Unidade Di Paolo de Gramado"
    },
    {
      "kind": "foto",
      "url": "https://dipaolo.com.br/wp-content/uploads/2023/10/gramado2.jpg",
      "credito": "Di Paolo Gramado (Casa Di Paolo) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://dipaolo.com.br/restaurantes/gramado/",
      "alt": "Di Paolo Gramado"
    },
    {
      "kind": "foto",
      "url": "https://dipaolo.com.br/wp-content/uploads/2023/10/gramado3.jpg",
      "credito": "Di Paolo Gramado (Casa Di Paolo) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://dipaolo.com.br/restaurantes/gramado/",
      "alt": "Di Paolo Gramado"
    }
  ],
  "gra|Josephina Bistrô e Café": [
    {
      "kind": "foto",
      "url": "https://painelmenu.com.br/files/09102019011606fachadajosephinaba.jpg",
      "credito": "Josephina Bistrô e Café — cardápio digital oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.menudigital.site/josephina",
      "alt": "Fachada do Josephina Bistrô e Café"
    },
    {
      "kind": "foto",
      "url": "https://painelmenu.com.br/files/151420221013031584860554.jpg",
      "credito": "Josephina Bistrô e Café — cardápio digital oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.menudigital.site/josephina",
      "alt": "Burrata Cremosa do Josephina"
    },
    {
      "kind": "foto",
      "url": "https://painelmenu.com.br/files/item-479903-20250602-1228-495988.JPG",
      "credito": "Josephina Bistrô e Café — cardápio digital oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.menudigital.site/josephina",
      "alt": "Funghi com Escalopes de Filé"
    },
    {
      "kind": "foto",
      "url": "https://painelmenu.com.br/files/110420230512232101302733.jpg",
      "credito": "Josephina Bistrô e Café — cardápio digital oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.menudigital.site/josephina",
      "alt": "Posta de Salmão em Crosta de Amêndoas"
    },
    {
      "kind": "foto",
      "url": "https://painelmenu.com.br/files/251420221013571443438185.jpg",
      "credito": "Josephina Bistrô e Café — cardápio digital oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.menudigital.site/josephina",
      "alt": "Sopa de Cebola Alemã"
    },
    {
      "kind": "foto",
      "url": "https://painelmenu.com.br/files/12222024101404270920669.jpg",
      "credito": "Josephina Bistrô e Café — cardápio digital oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.menudigital.site/josephina",
      "alt": "Torta de Chocolate sem farinha"
    }
  ],
  "gra|Nonno Mio": [
    {
      "kind": "foto",
      "url": "https://site-assets.planne.com.br/clients/nonnomio/Rodizio-galeto.png",
      "credito": "Nonno Mio — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://nonnomio.com.br/",
      "alt": "Rodízio de galeto do Nonno Mio"
    },
    {
      "kind": "foto",
      "url": "https://site-assets.planne.com.br/clients/nonnomio/nonnotrip1.jpg",
      "credito": "Nonno Mio — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://nonnomio.com.br/",
      "alt": "Nonno Mio, Gramado"
    },
    {
      "kind": "foto",
      "url": "https://site-assets.planne.com.br/clients/nonnomio/nonnotrip2.jpg",
      "credito": "Nonno Mio — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://nonnomio.com.br/",
      "alt": "Nonno Mio, Gramado"
    },
    {
      "kind": "foto",
      "url": "https://site-assets.planne.com.br/clients/nonnomio/nonnotrip3.jpg",
      "credito": "Nonno Mio — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://nonnomio.com.br/",
      "alt": "Nonno Mio, Gramado"
    }
  ]
};
