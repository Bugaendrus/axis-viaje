// ── FOTOS VERIFICADAS — ONDA 2 (16/12/2026) ───────────────────────────────
// Continuação da onda 1, aprovada por Adelci em 16/12/2026: os 114 itens
// marcados "não coletado nesta rodada" na onda 1, nova tentativa nas 5
// casas da fila "Casa em destaque" que ficaram sem foto (Aquaria Natal,
// Copacabana Palace, NANNAI Noronha, Île de Pipa e Casa de Taipa) e
// retentativa nos pontos fracos da onda 1 (hotéis de Maracajaú,
// restaurantes de Barra do Cunhaú, de Touros e de Jericoacoara) — 190
// itens no total. Caminhos alternativos usados nesta onda: extração do
// HTML bruto (curl) de sites oficiais que a leitura renderizada não
// expunha, subpáginas de galeria/gastronomia e Wikimedia Commons.
// As regras da coleta são as mesmas da onda 1: foto só entra conferida
// como sendo daquele lugar exato; fontes graváveis = site oficial e
// Wikimedia Commons (autor + licença confirmados); Google Places só
// identifica/confere (fotos dele NÃO são gravadas); nada de OTA, rede
// social, Street View, foto genérica ou gerada por IA — toda foto
// carrega fonte e crédito no registro.
// Quem aplica no banco vivo é a passagem guardada applyFotosOnda2V1 em
// actions.ts (marcador "fotos_onda2_v1"), fill-only: só grava mediaJson
// onde a ficha está sem mídia — edição do proprietário nunca é
// sobrescrita. Este módulo também entra no merge do SEED (banco fresco).
// Conferência: tabela em ~/workspace/axis-travel/fotos-onda2-work/.

import type { SeedMedia } from "./seed";

export const FOTOS_ONDA2_HOTEL_MEDIA: Record<string, SeedMedia[]> = {
  "pip|Boutique Hotel Marlin's": [
    {
      "alt": "Banheira de imersão com vista para o mar em suíte do hotel",
      "credito": "Boutique Hotel Marlin's — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.hotelmarlins.com.br/",
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/258eda_f56223271e734bf1b29b2431c33eb1b9~mv2_d_3000_2000_s_2.jpg/v1/fill/w_1200,al_c,q_85/258eda_f56223271e734bf1b29b2431c33eb1b9~mv2_d_3000_2000_s_2.jpg"
    },
    {
      "alt": "Suíte com banheiro integrado e vista para o mar",
      "credito": "Boutique Hotel Marlin's — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.hotelmarlins.com.br/",
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/258eda_ea7eab9ab2df458b9832e17e605a42dd~mv2.jpg/v1/fill/w_1200,al_c,q_85/258eda_ea7eab9ab2df458b9832e17e605a42dd~mv2.jpg"
    },
    {
      "alt": "Suíte ampla com hidromassagem e janelas para o mar",
      "credito": "Boutique Hotel Marlin's — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.hotelmarlins.com.br/",
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/258eda_4ff4b738709343fe810fe447e817b8a2~mv2.jpg/v1/fill/w_1200,al_c,q_85/258eda_4ff4b738709343fe810fe447e817b8a2~mv2.jpg"
    },
    {
      "alt": "Quarto de suíte com cama de casal e vista para o mar",
      "credito": "Boutique Hotel Marlin's — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.hotelmarlins.com.br/",
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/258eda_ac575c06a891498d86bc9863f7256420~mv2.jpg/v1/fill/w_1200,al_c,q_85/258eda_ac575c06a891498d86bc9863f7256420~mv2.jpg"
    }
  ],
  "pip|Lagarto na Banana Hostel": [
    {
      "alt": "Piscina do hostel com mural colorido",
      "credito": "Lagarto na Banana Hostel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://lagartonabanana.com/",
      "kind": "foto",
      "url": "https://lagartonabanana.com/wp-content/uploads/2023/12/pool-lagarto-na-banana-3.jpg"
    },
    {
      "alt": "Dormitório misto com beliches de madeira",
      "credito": "Lagarto na Banana Hostel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://lagartonabanana.com/",
      "kind": "foto",
      "url": "https://lagartonabanana.com/wp-content/uploads/2023/12/mixed-dorms-lagarto-na-banana-3-1-1.jpg"
    },
    {
      "alt": "Cabana privativa em meio à mata",
      "credito": "Lagarto na Banana Hostel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://lagartonabanana.com/",
      "kind": "foto",
      "url": "https://lagartonabanana.com/wp-content/uploads/2023/12/private-room-lagarto-na-banana-hostel-1-1-1.jpg"
    }
  ],
  "pip|Pousada Aconchego da Pipa": [
    {
      "alt": "Quarto casal da pousada",
      "credito": "Pousada Aconchego da Pipa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadaaconchegopipa.com.br/",
      "kind": "foto",
      "url": "https://pousadaaconchegopipa.com.br/wp-content/uploads/2026/11/Aconchego-Pousada-Pipa-Quarto-Casal-01.webp"
    },
    {
      "alt": "Quarto com terraço e vista para o oceano",
      "credito": "Pousada Aconchego da Pipa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadaaconchegopipa.com.br/",
      "kind": "foto",
      "url": "https://pousadaaconchegopipa.com.br/wp-content/uploads/2026/11/Aconchego-Pousada-Pipa-Quarto-com-terraco-e-vista-do-oceano-01.webp"
    },
    {
      "alt": "Quarto standard com varanda",
      "credito": "Pousada Aconchego da Pipa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadaaconchegopipa.com.br/",
      "kind": "foto",
      "url": "https://pousadaaconchegopipa.com.br/wp-content/uploads/2026/11/Aconchego-Pousada-Pipa-Quarto-Standard-com-Varanda-01.webp"
    },
    {
      "alt": "Quarto standard",
      "credito": "Pousada Aconchego da Pipa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadaaconchegopipa.com.br/",
      "kind": "foto",
      "url": "https://pousadaaconchegopipa.com.br/wp-content/uploads/2026/11/Aconchego-Pousada-Pipa-Quarto-Standard-01.webp"
    }
  ],
  "pip|Pousada Arriba Pipa": [
    {
      "alt": "Vista aérea da piscina da pousada",
      "credito": "Pousada Arriba Pipa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://arribapipa.com.br/",
      "kind": "foto",
      "url": "https://arribapipa.com.br/wp-content/uploads/2021/10/DJI_0021-1-1-768x512.jpg"
    },
    {
      "alt": "Terraço com flores e área de convivência",
      "credito": "Pousada Arriba Pipa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://arribapipa.com.br/",
      "kind": "foto",
      "url": "https://arribapipa.com.br/wp-content/uploads/2021/10/MAM_8070-1-scaled-1-768x512.jpg"
    },
    {
      "alt": "Quarto visto a partir da varanda",
      "credito": "Pousada Arriba Pipa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://arribapipa.com.br/",
      "kind": "foto",
      "url": "https://arribapipa.com.br/wp-content/uploads/2021/11/IMG_5389-1-768x512.jpg"
    }
  ],
  "pip|Pousada Catavento / Catavento da Pipa Hostel & Co-Living": [
    {
      "alt": "Jardim do hostel à noite durante evento",
      "credito": "Catavento da Pipa Hostel & Co-Living — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.cataventodapipa.com/",
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/f40589_1c38d1427786400688b121aad75815a8~mv2.jpg/v1/fill/w_1200,al_c,q_85/f40589_1c38d1427786400688b121aad75815a8~mv2.jpg"
    },
    {
      "alt": "Quarto privativo de casal",
      "credito": "Catavento da Pipa Hostel & Co-Living — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.cataventodapipa.com/",
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/f40589_bb5152619fc34600875181a6304ec642~mv2.jpg/v1/fill/w_1200,al_c,q_85/f40589_bb5152619fc34600875181a6304ec642~mv2.jpg"
    },
    {
      "alt": "Loft com mezanino e cozinha compacta",
      "credito": "Catavento da Pipa Hostel & Co-Living — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.cataventodapipa.com/",
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/f40589_2a4a078fb7334e26af0826dd5e44dca3~mv2.jpg/v1/fill/w_1200,al_c,q_85/f40589_2a4a078fb7334e26af0826dd5e44dca3~mv2.jpg"
    },
    {
      "alt": "Quarto familiar amplo com banheiro privativo",
      "credito": "Catavento da Pipa Hostel & Co-Living — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.cataventodapipa.com/",
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/f40589_d48d163addbc4f93992fbaf9cc88a35c~mv2.jpg/v1/fill/w_1200,al_c,q_85/f40589_d48d163addbc4f93992fbaf9cc88a35c~mv2.jpg"
    }
  ],
  "pip|Pousada Mãe Natureza": [
    {
      "alt": "Quarto da pousada",
      "credito": "Pousada Mãe Natureza — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadamaenatureza.com.br/",
      "kind": "foto",
      "url": "https://pousadamaenatureza.com.br/wp-content/uploads/2019/08/quarto1.jpg"
    },
    {
      "alt": "Quarto da pousada",
      "credito": "Pousada Mãe Natureza — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadamaenatureza.com.br/",
      "kind": "foto",
      "url": "https://pousadamaenatureza.com.br/wp-content/uploads/2019/08/quarto2.jpg"
    },
    {
      "alt": "Quarto da pousada",
      "credito": "Pousada Mãe Natureza — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadamaenatureza.com.br/",
      "kind": "foto",
      "url": "https://pousadamaenatureza.com.br/wp-content/uploads/2019/08/quarto3.jpg"
    },
    {
      "alt": "Foto da Pousada Mãe Natureza no site oficial",
      "credito": "Pousada Mãe Natureza — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadamaenatureza.com.br/",
      "kind": "foto",
      "url": "https://pousadamaenatureza.com.br/wp-content/uploads/2019/08/pousada-mae-natureza-01.jpg"
    }
  ],
  "pip|Pousada Pedra da Pipa": [
    {
      "alt": "Fachada e recepção da pousada ao entardecer, com piscina",
      "credito": "Pousada Pedra da Pipa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pedradapipa.com/",
      "kind": "foto",
      "url": "https://pedradapipa.com/wp-content/uploads/2025/09/pedra-da-pipa-fachada-3-1024x683.jpg"
    },
    {
      "alt": "Piscina da pousada à noite",
      "credito": "Pousada Pedra da Pipa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pedradapipa.com/",
      "kind": "foto",
      "url": "https://pedradapipa.com/wp-content/uploads/2025/09/pedra-da-pipa-piscina-4-1024x683.jpg"
    },
    {
      "alt": "Jardim com pergolado e área de convivência",
      "credito": "Pousada Pedra da Pipa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pedradapipa.com/",
      "kind": "foto",
      "url": "https://pedradapipa.com/wp-content/uploads/2025/09/pedra-da-pipa-jardim-2-1024x683.jpg"
    },
    {
      "alt": "Quarto deluxe com cama de casal e armário aberto",
      "credito": "Pousada Pedra da Pipa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pedradapipa.com/",
      "kind": "foto",
      "url": "https://pedradapipa.com/wp-content/uploads/2025/09/pedra-da-pipa-quarto-deluxe-1-scaled.jpg"
    }
  ],
  "pip|Recanto de Sophie (Villas)": [
    {
      "alt": "Placa de entrada 'El Patio de Sophie'",
      "credito": "Recanto de Sophie (Villas) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.recantodesophie.com/",
      "kind": "foto",
      "url": "https://s3-cdn.hotellinksolutions.com/hls/data/4720/gallery/3r8a6396_1705957778.jpg"
    },
    {
      "alt": "Villa com varanda, rede e piscina privativa",
      "credito": "Recanto de Sophie (Villas) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.recantodesophie.com/",
      "kind": "foto",
      "url": "https://s3-cdn.hotellinksolutions.com/hls/data/4720/gallery/3r8a6310_1705958087.jpg"
    },
    {
      "alt": "Corredor externo com luminárias de palha entre as villas",
      "credito": "Recanto de Sophie (Villas) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.recantodesophie.com/",
      "kind": "foto",
      "url": "https://s3-cdn.hotellinksolutions.com/hls/data/4720/gallery/2022-10-rds---patio-07---nova-porta_1676049587.jpg"
    },
    {
      "alt": "Quarto com cama de dossel e banheiro integrado",
      "credito": "Recanto de Sophie (Villas) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.recantodesophie.com/",
      "kind": "foto",
      "url": "https://s3-cdn.hotellinksolutions.com/hls/data/4720/gallery/3r8a6421_1705957803.jpg"
    }
  ],
  "pip|Vila Alemã": [
    {
      "alt": "Placa de entrada do Vila Alemã Boutique Hotel Apartments",
      "credito": "Vila Alemã — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.vila-alema.com/",
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/7f6888_c01f95cd6fe34cc188eb60b956271694~mv2.jpg/v1/fill/w_1200,al_c,q_85/7f6888_c01f95cd6fe34cc188eb60b956271694~mv2.jpg"
    },
    {
      "alt": "Prédio de apartamentos com varandas",
      "credito": "Vila Alemã — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.vila-alema.com/",
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/7f6888_9fef6892cc30435d9e7d639d6b284030~mv2.jpg/v1/fill/w_1200,al_c,q_85/7f6888_9fef6892cc30435d9e7d639d6b284030~mv2.jpg"
    },
    {
      "alt": "Jardim com fonte e casa principal",
      "credito": "Vila Alemã — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.vila-alema.com/",
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/7f6888_f7d8b3e50acc4e97ae99f88ab28b49df~mv2.jpg/v1/fill/w_1200,al_c,q_85/7f6888_f7d8b3e50acc4e97ae99f88ab28b49df~mv2.jpg"
    },
    {
      "alt": "Bolo servido no café da manhã da casa",
      "credito": "Vila Alemã — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.vila-alema.com/",
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/7f6888_390b33703aaf4fc088ed29338b4581bd~mv2.jpg/v1/fill/w_1200,al_c,q_85/7f6888_390b33703aaf4fc088ed29338b4581bd~mv2.jpg"
    }
  ],
  "nat|Aquaria Natal Hotel": [
    {
      "kind": "foto",
      "url": "https://site.hotelaquaria.com.br/wp-content/uploads/2020/10/piscina-01.jpg",
      "credito": "Aquaria Natal Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hotelaquaria.com.br",
      "alt": "Piscina do hotel"
    },
    {
      "kind": "foto",
      "url": "https://site.hotelaquaria.com.br/wp-content/uploads/2020/10/home-s-1.jpg",
      "credito": "Aquaria Natal Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hotelaquaria.com.br",
      "alt": "Fachada do hotel"
    },
    {
      "kind": "foto",
      "url": "https://site.hotelaquaria.com.br/wp-content/uploads/2020/10/visao-do-mar-01.jpg",
      "credito": "Aquaria Natal Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hotelaquaria.com.br",
      "alt": "Vista do mar a partir do hotel"
    },
    {
      "kind": "foto",
      "url": "https://site.hotelaquaria.com.br/wp-content/uploads/2020/10/Suite-Luxo-01.jpg",
      "credito": "Aquaria Natal Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hotelaquaria.com.br",
      "alt": "Suíte luxo"
    },
    {
      "kind": "foto",
      "url": "https://site.hotelaquaria.com.br/wp-content/uploads/2020/10/restaurante-01.jpg",
      "credito": "Aquaria Natal Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://hotelaquaria.com.br",
      "alt": "Restaurante do hotel"
    }
  ],
  "nat|D Beach Resort": [
    {
      "kind": "foto",
      "url": "https://irp-cdn.multiscreensite.com/cc159db7/dms3rep/multi/FOTO+FRENTE.jpg",
      "credito": "D Beach Resort — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.dbeachresort.com/",
      "alt": "Fachada do resort"
    },
    {
      "kind": "foto",
      "url": "https://irp-cdn.multiscreensite.com/cc159db7/dms3rep/multi/_FCH2094D.Beach.Resort.jpg",
      "credito": "D Beach Resort — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.dbeachresort.com/",
      "alt": "Piscina ao entardecer com vista do mar"
    },
    {
      "kind": "foto",
      "url": "https://irp-cdn.multiscreensite.com/cc159db7/dms3rep/multi/DJI_0117.jpg",
      "credito": "D Beach Resort — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.dbeachresort.com/",
      "alt": "Vista aérea do resort"
    },
    {
      "kind": "foto",
      "url": "https://irp-cdn.multiscreensite.com/cc159db7/dms3rep/multi/STD+VARANDA+1.jpg",
      "credito": "D Beach Resort — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.dbeachresort.com/",
      "alt": "Quarto standard com varanda"
    },
    {
      "kind": "foto",
      "url": "https://irp-cdn.multiscreensite.com/cc159db7/dms3rep/multi/_FCH1214D.Beach.Resort.2+%282%29.jpg",
      "credito": "D Beach Resort — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.dbeachresort.com/",
      "alt": "Frente do resort na orla de Ponta Negra"
    }
  ],
  "nat|Dunnas Park Hotel": [
    {
      "kind": "foto",
      "url": "https://gbhoteisnatal.com.br/wp-content/uploads/2023/09/fachada-gb-hoteis-natal.webp",
      "credito": "Dunnas Park Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.gbhoteisnatal.com.br/",
      "alt": "Fachada do hotel"
    },
    {
      "kind": "foto",
      "url": "https://gbhoteisnatal.com.br/wp-content/uploads/2023/09/gbquartoa03.webp",
      "credito": "Dunnas Park Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.gbhoteisnatal.com.br/",
      "alt": "Quarto"
    },
    {
      "kind": "foto",
      "url": "https://gbhoteisnatal.com.br/wp-content/uploads/2023/09/gbquartob02.webp",
      "credito": "Dunnas Park Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.gbhoteisnatal.com.br/",
      "alt": "Quarto"
    },
    {
      "kind": "foto",
      "url": "https://gbhoteisnatal.com.br/wp-content/uploads/2023/09/gbquartod02.webp",
      "credito": "Dunnas Park Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.gbhoteisnatal.com.br/",
      "alt": "Quarto"
    }
  ],
  "nat|Hotel Bruma Natal": [
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/03bc9248/dms3rep/multi/Externa+e+Recep%C3%A7%C3%A3o+%2817%29.jpg",
      "credito": "Hotel Bruma Natal — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.labellebeachhotel.com.br/",
      "alt": "Área externa e recepção"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/03bc9248/dms3rep/multi/Apartamentos+%281%29.jpg",
      "credito": "Hotel Bruma Natal — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.labellebeachhotel.com.br/",
      "alt": "Apartamento"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/03bc9248/dms3rep/multi/Apartamentos+%2821%29.jpg",
      "credito": "Hotel Bruma Natal — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.labellebeachhotel.com.br/",
      "alt": "Apartamento"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/03bc9248/dms3rep/multi/Caf%C3%A9+da+manh%C3%A3+%2821%29.jpg",
      "credito": "Hotel Bruma Natal — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.labellebeachhotel.com.br/",
      "alt": "Café da manhã"
    }
  ],
  "nat|Hotel Costa do Atlantico": [
    {
      "kind": "foto",
      "url": "https://costadoatlantico.com.br/wp-content/uploads/2026/01/aerea01.webp",
      "credito": "Hotel Costa do Atlantico — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://costadoatlantico.com.br/",
      "alt": "Vista aérea do hotel"
    },
    {
      "kind": "foto",
      "url": "https://costadoatlantico.com.br/wp-content/uploads/2025/06/quarto-vista-morro.webp",
      "credito": "Hotel Costa do Atlantico — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://costadoatlantico.com.br/",
      "alt": "Quarto com vista para o Morro do Careca"
    },
    {
      "kind": "foto",
      "url": "https://costadoatlantico.com.br/wp-content/uploads/2025/08/deluxe-superior2.webp",
      "credito": "Hotel Costa do Atlantico — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://costadoatlantico.com.br/",
      "alt": "Quarto deluxe superior"
    },
    {
      "kind": "foto",
      "url": "https://costadoatlantico.com.br/wp-content/uploads/2026/01/restaurante1.webp",
      "credito": "Hotel Costa do Atlantico — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://costadoatlantico.com.br/",
      "alt": "Restaurante do hotel"
    },
    {
      "kind": "foto",
      "url": "https://costadoatlantico.com.br/wp-content/uploads/2026/01/cafe-hca7.webp",
      "credito": "Hotel Costa do Atlantico — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://costadoatlantico.com.br/",
      "alt": "Café da manhã"
    },
    {
      "kind": "foto",
      "url": "https://costadoatlantico.com.br/wp-content/uploads/2025/03/drink-piscina.webp",
      "credito": "Hotel Costa do Atlantico — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://costadoatlantico.com.br/",
      "alt": "Área da piscina"
    }
  ],
  "nat|Hotel Marsol Beach Resort": [
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/fa8fe801/dms3rep/multi/localizacao-hotel-marsol-natal-03.jpg",
      "credito": "Hotel Marsol Beach Resort — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.hotelmarsol.com.br/",
      "alt": "Vista aérea do resort à beira-mar na Via Costeira"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/fa8fe801/dms3rep/multi/marsol-beach-all-inclusive-resort-hotel-14.jpg",
      "credito": "Hotel Marsol Beach Resort — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.hotelmarsol.com.br/",
      "alt": "Piscinas do resort"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/fa8fe801/dms3rep/multi/luxo-beach-front-marsol-hotel-natal-00.jpg",
      "credito": "Hotel Marsol Beach Resort — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.hotelmarsol.com.br/",
      "alt": "Quarto luxo frente mar"
    }
  ],
  "nat|Hotel Pousada O Tempo e o Vento": [
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/766a2362/dms3rep/multi/opt/Fotos+s+%2855%29-96e2736f-2304w.jpg",
      "credito": "Hotel Pousada O Tempo e o Vento — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.otempoeovento.com.br/",
      "alt": "Fachada com placa do hotel"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/766a2362/dms3rep/multi/opt/Fotos+s+%2815%29-7188875f-2304w.jpg",
      "credito": "Hotel Pousada O Tempo e o Vento — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.otempoeovento.com.br/",
      "alt": "Piscina"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/766a2362/dms3rep/multi/opt/Fotos+s+%283%29-9a712ddd-1920w.jpg",
      "credito": "Hotel Pousada O Tempo e o Vento — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.otempoeovento.com.br/",
      "alt": "Vista aérea da piscina"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/766a2362/dms3rep/multi/opt/Fotos+q+%281%29-2304w.jpg",
      "credito": "Hotel Pousada O Tempo e o Vento — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.otempoeovento.com.br/",
      "alt": "Quarto"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/766a2362/dms3rep/multi/opt/Fotos+%281%29-840w.jpg",
      "credito": "Hotel Pousada O Tempo e o Vento — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.otempoeovento.com.br/",
      "alt": "Restaurante"
    }
  ],
  "nat|Liiv Costeira – Natal Ponta Negra": [
    {
      "kind": "foto",
      "url": "https://pub-4baacf7132154250b7e24ed20a533185.r2.dev/hoteis-imagens/galeria/liiv-costeira-01.webp",
      "credito": "Liiv Costeira – Natal Ponta Negra — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://liivhoteis.com.br/en/destinos/natal/liiv-costeira",
      "alt": "Área do hotel"
    },
    {
      "kind": "foto",
      "url": "https://pub-4baacf7132154250b7e24ed20a533185.r2.dev/hoteis-imagens/galeria/liiv-costeira-02.webp",
      "credito": "Liiv Costeira – Natal Ponta Negra — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://liivhoteis.com.br/en/destinos/natal/liiv-costeira",
      "alt": "Área do hotel"
    },
    {
      "kind": "foto",
      "url": "https://pub-4baacf7132154250b7e24ed20a533185.r2.dev/hoteis-imagens/galeria/liiv-costeira-04.webp",
      "credito": "Liiv Costeira – Natal Ponta Negra — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://liivhoteis.com.br/en/destinos/natal/liiv-costeira",
      "alt": "Área do hotel"
    }
  ],
  "nat|Natal Dunnas Hotel": [
    {
      "kind": "foto",
      "url": "https://nataldunnas.com.br/wp-content/uploads/2026/06/comodidades-fachada-scaled.webp",
      "credito": "Natal Dunnas Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://nataldunnas.com.br/",
      "alt": "Fachada do hotel"
    },
    {
      "kind": "foto",
      "url": "https://nataldunnas.com.br/wp-content/uploads/2026/06/lazer-piscina-piscina-1-scaled.webp",
      "credito": "Natal Dunnas Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://nataldunnas.com.br/",
      "alt": "Piscina do hotel"
    },
    {
      "kind": "foto",
      "url": "https://nataldunnas.com.br/wp-content/uploads/2026/06/hero-hero-aerea-scaled.webp",
      "credito": "Natal Dunnas Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://nataldunnas.com.br/",
      "alt": "Vista aérea do hotel"
    },
    {
      "kind": "foto",
      "url": "https://nataldunnas.com.br/wp-content/uploads/2026/06/quartos-superior-01-scaled.webp",
      "credito": "Natal Dunnas Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://nataldunnas.com.br/",
      "alt": "Quarto superior"
    },
    {
      "kind": "foto",
      "url": "https://nataldunnas.com.br/wp-content/uploads/2026/06/comodidades-recepcao-scaled.webp",
      "credito": "Natal Dunnas Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://nataldunnas.com.br/",
      "alt": "Recepção do hotel"
    },
    {
      "kind": "foto",
      "url": "https://nataldunnas.com.br/wp-content/uploads/2026/06/gastronomia-cafe-buffet-scaled.webp",
      "credito": "Natal Dunnas Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://nataldunnas.com.br/",
      "alt": "Buffet de café da manhã"
    }
  ],
  "nat|Pousada America do Sol": [
    {
      "kind": "foto",
      "url": "https://www.pousadaamericadosol.com.br/wp-content/uploads/1-scaled.jpg",
      "credito": "Pousada America do Sol — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.pousadaamericadosol.com.br/",
      "alt": "Quarto com varanda e vista para o mar"
    },
    {
      "kind": "foto",
      "url": "https://www.pousadaamericadosol.com.br/wp-content/uploads/GOPR1685-scaled.jpg",
      "credito": "Pousada America do Sol — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.pousadaamericadosol.com.br/",
      "alt": "Entrada da pousada com o nome na porta de vidro"
    }
  ],
  "nat|Pousada Beija-Flor": [
    {
      "kind": "foto",
      "url": "https://pousadabeijaflornatal.com.br/imgs/5.jpg",
      "credito": "Pousada Beija-Flor — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadabeijaflornatal.com.br/",
      "alt": "Prédio e pátio da pousada"
    },
    {
      "kind": "foto",
      "url": "https://pousadabeijaflornatal.com.br/imgs/1.jpg",
      "credito": "Pousada Beija-Flor — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadabeijaflornatal.com.br/",
      "alt": "Piscina com cascata"
    },
    {
      "kind": "foto",
      "url": "https://pousadabeijaflornatal.com.br/imgs/7.jpg",
      "credito": "Pousada Beija-Flor — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadabeijaflornatal.com.br/",
      "alt": "Quarto da pousada"
    },
    {
      "kind": "foto",
      "url": "https://pousadabeijaflornatal.com.br/imgs/3.jpg",
      "credito": "Pousada Beija-Flor — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadabeijaflornatal.com.br/",
      "alt": "Terraço da pousada"
    }
  ],
  "nat|Pousada Estação do Sol Natal": [
    {
      "kind": "foto",
      "url": "https://estacaodosol.com.br/wp-content/uploads/2023/10/lazer13.webp",
      "credito": "Pousada Estação do Sol Natal — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://estacaodosol.com.br/",
      "alt": "Piscina e prédio da pousada com vista do mar"
    },
    {
      "kind": "foto",
      "url": "https://estacaodosol.com.br/wp-content/uploads/2023/10/11-01.webp",
      "credito": "Pousada Estação do Sol Natal — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://estacaodosol.com.br/",
      "alt": "Quarto casal com varanda"
    },
    {
      "kind": "foto",
      "url": "https://estacaodosol.com.br/wp-content/uploads/2023/10/09-06.webp",
      "credito": "Pousada Estação do Sol Natal — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://estacaodosol.com.br/",
      "alt": "Quarto família com beliche"
    }
  ],
  "nat|Pousada Manga Rosa Beira Mar": [
    {
      "kind": "foto",
      "url": "https://www.mangarosanatal.com.br/images/fachada1.jpg",
      "credito": "Pousada Manga Rosa Beira Mar — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.mangarosanatal.com.br/",
      "alt": "Fachada da pousada"
    },
    {
      "kind": "foto",
      "url": "https://www.mangarosanatal.com.br/images/frentemaropt.jpg",
      "credito": "Pousada Manga Rosa Beira Mar — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.mangarosanatal.com.br/",
      "alt": "Frente para o mar"
    },
    {
      "kind": "foto",
      "url": "https://www.mangarosanatal.com.br/images/recepopt.jpg",
      "credito": "Pousada Manga Rosa Beira Mar — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.mangarosanatal.com.br/",
      "alt": "Recepção"
    },
    {
      "kind": "foto",
      "url": "https://www.mangarosanatal.com.br/images/quartostd1opt.jpg",
      "credito": "Pousada Manga Rosa Beira Mar — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.mangarosanatal.com.br/",
      "alt": "Quarto standard"
    },
    {
      "kind": "foto",
      "url": "https://www.mangarosanatal.com.br/images/quartomaster2.jpg",
      "credito": "Pousada Manga Rosa Beira Mar — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.mangarosanatal.com.br/",
      "alt": "Quarto master"
    },
    {
      "kind": "foto",
      "url": "https://www.mangarosanatal.com.br/images/cafe.jpg",
      "credito": "Pousada Manga Rosa Beira Mar — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.mangarosanatal.com.br/",
      "alt": "Café da manhã"
    }
  ],
  "nat|Pousada Mar e Brisa": [
    {
      "kind": "foto",
      "url": "https://pousadamarebrisa.com.br/images/jkit/images/52-full.jpg",
      "credito": "Pousada Mar e Brisa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadamarebrisa.com.br/pt-br/",
      "alt": "Fachada com placa da pousada"
    },
    {
      "kind": "foto",
      "url": "https://pousadamarebrisa.com.br/images/jkit/images/13-full.jpg",
      "credito": "Pousada Mar e Brisa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadamarebrisa.com.br/pt-br/",
      "alt": "Área de lazer com piscina"
    },
    {
      "kind": "foto",
      "url": "https://pousadamarebrisa.com.br/images/jkit/images/16-med.jpg",
      "credito": "Pousada Mar e Brisa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadamarebrisa.com.br/pt-br/",
      "alt": "Quarto da pousada"
    }
  ],
  "nat|Pousada Nossa Senhora Aparecida": [
    {
      "kind": "foto",
      "url": "https://pousadanossa.com.br/wp-content/uploads/2018/12/foto-03-home.jpg",
      "credito": "Pousada Nossa Senhora Aparecida — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadanossa.com.br/",
      "alt": "Quarto da pousada"
    },
    {
      "kind": "foto",
      "url": "https://pousadanossa.com.br/wp-content/uploads/2026/11/cama-master-premium-site.jpg",
      "credito": "Pousada Nossa Senhora Aparecida — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadanossa.com.br/",
      "alt": "Quarto master premium"
    },
    {
      "kind": "foto",
      "url": "https://pousadanossa.com.br/wp-content/uploads/2025/06/superior-2-copia-1.jpg",
      "credito": "Pousada Nossa Senhora Aparecida — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadanossa.com.br/",
      "alt": "Quarto superior"
    },
    {
      "kind": "foto",
      "url": "https://pousadanossa.com.br/wp-content/uploads/2025/06/plus-2.jpg",
      "credito": "Pousada Nossa Senhora Aparecida — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadanossa.com.br/",
      "alt": "Quarto plus"
    }
  ],
  "nat|Pousada da Águia / Águia Flats Pousada": [
    {
      "kind": "foto",
      "url": "https://aguiaflats.weebly.com/uploads/1/2/3/1/123197074/fch8700aguiaflats18.jpg",
      "credito": "Pousada da Águia / Águia Flats Pousada — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://aguiaflats.weebly.com/",
      "alt": "Cozinha e sala do flat"
    },
    {
      "kind": "foto",
      "url": "https://aguiaflats.weebly.com/uploads/1/2/3/1/123197074/fch8702aguiaflats18.jpg",
      "credito": "Pousada da Águia / Águia Flats Pousada — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://aguiaflats.weebly.com/",
      "alt": "Sala de estar do flat"
    },
    {
      "kind": "foto",
      "url": "https://aguiaflats.weebly.com/uploads/1/2/3/1/123197074/fch8707aguiaflats18.jpg",
      "credito": "Pousada da Águia / Águia Flats Pousada — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://aguiaflats.weebly.com/",
      "alt": "Quarto do flat"
    },
    {
      "kind": "foto",
      "url": "https://aguiaflats.weebly.com/uploads/1/2/3/1/123197074/img-20181116-wa0044.jpg",
      "credito": "Pousada da Águia / Águia Flats Pousada — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://aguiaflats.weebly.com/",
      "alt": "Flat integrado: sala, jantar e cozinha"
    }
  ],
  "nat|Rede Andrade Bello Mare": [
    {
      "kind": "foto",
      "url": "https://www.redeandradebellomare.com.br/_files/estrutura/1/6773efd5c88ba.jpg",
      "credito": "Rede Andrade Bello Mare — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.redeandradebellomare.com.br/",
      "alt": "Fachada do hotel"
    },
    {
      "kind": "foto",
      "url": "https://www.redeandradebellomare.com.br/_files/estrutura/1/6773efd75d949.jpg",
      "credito": "Rede Andrade Bello Mare — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.redeandradebellomare.com.br/",
      "alt": "Piscina do hotel"
    },
    {
      "kind": "foto",
      "url": "https://www.redeandradebellomare.com.br/_files/estrutura/1/6773efdb3bf9c.jpg",
      "credito": "Rede Andrade Bello Mare — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.redeandradebellomare.com.br/",
      "alt": "Café da manhã"
    },
    {
      "kind": "foto",
      "url": "https://www.redeandradebellomare.com.br/_files/estrutura/1/6773efef5d08d.jpg",
      "credito": "Rede Andrade Bello Mare — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.redeandradebellomare.com.br/",
      "alt": "Quarto casal"
    },
    {
      "kind": "foto",
      "url": "https://www.redeandradebellomare.com.br/_files/estrutura/1/6773efee0115e.jpg",
      "credito": "Rede Andrade Bello Mare — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.redeandradebellomare.com.br/",
      "alt": "Quarto casal"
    }
  ],
  "nat|Transamerica Executive Natal (ex-Comfort Natal)": [
    {
      "kind": "foto",
      "url": "https://letsimage.s3.amazonaws.com/letsbook/274/galeria/25/2.jpg",
      "credito": "Transamerica Executive Natal (ex-Comfort Natal) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.letsatlantica.com.br/hotel/comfort-hotel-suites-natal",
      "alt": "Área do hotel"
    },
    {
      "kind": "foto",
      "url": "https://letsimage.s3.amazonaws.com/letsbook/274/galeria/25/3.jpg",
      "credito": "Transamerica Executive Natal (ex-Comfort Natal) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.letsatlantica.com.br/hotel/comfort-hotel-suites-natal",
      "alt": "Área do hotel"
    },
    {
      "kind": "foto",
      "url": "https://letsimage.s3.amazonaws.com/letsbook/274/galeria/25/6.jpg",
      "credito": "Transamerica Executive Natal (ex-Comfort Natal) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.letsatlantica.com.br/hotel/comfort-hotel-suites-natal",
      "alt": "Área do hotel"
    },
    {
      "kind": "foto",
      "url": "https://letsimage.s3.amazonaws.com/letsbook/274/galeria/25/7.jpg",
      "credito": "Transamerica Executive Natal (ex-Comfort Natal) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.letsatlantica.com.br/hotel/comfort-hotel-suites-natal",
      "alt": "Área do hotel"
    },
    {
      "kind": "foto",
      "url": "https://letsimage.s3.amazonaws.com/letsbook/274/galeria/25/10.jpg",
      "credito": "Transamerica Executive Natal (ex-Comfort Natal) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.letsatlantica.com.br/hotel/comfort-hotel-suites-natal",
      "alt": "Área do hotel"
    },
    {
      "kind": "foto",
      "url": "https://letsimage.s3.amazonaws.com/letsbook/274/quartos/157/fotoprincipal.jpg",
      "credito": "Transamerica Executive Natal (ex-Comfort Natal) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.letsatlantica.com.br/hotel/comfort-hotel-suites-natal",
      "alt": "Quarto do hotel"
    }
  ],
  "nat|Yak Beach Hotel Natal": [
    {
      "kind": "foto",
      "url": "https://www.yakbeachhotel.com.br/images/fotos/foto66.jpg",
      "credito": "Yak Beach Hotel Natal — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.yakbeachhotel.com.br/",
      "alt": "Fachada com letreiro do hotel"
    },
    {
      "kind": "foto",
      "url": "https://www.yakbeachhotel.com.br/images/slide-1.jpg",
      "credito": "Yak Beach Hotel Natal — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.yakbeachhotel.com.br/",
      "alt": "Entrada do hotel"
    },
    {
      "kind": "foto",
      "url": "https://www.yakbeachhotel.com.br/images/fotos/foto75.jpg",
      "credito": "Yak Beach Hotel Natal — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.yakbeachhotel.com.br/",
      "alt": "Deck e piscina"
    },
    {
      "kind": "foto",
      "url": "https://www.yakbeachhotel.com.br/images/acomodacoes/vista-mar-10.jpg",
      "credito": "Yak Beach Hotel Natal — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.yakbeachhotel.com.br/",
      "alt": "Quarto com vista para o mar"
    },
    {
      "kind": "foto",
      "url": "https://www.yakbeachhotel.com.br/images/acomodacoes/standard-1.jpg",
      "credito": "Yak Beach Hotel Natal — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.yakbeachhotel.com.br/",
      "alt": "Quarto standard"
    }
  ],
  "mar|Castelo da Cotia": [
    {
      "kind": "foto",
      "url": "https://castelodacotia.com/img/castle.jpeg",
      "credito": "Castelo da Cotia — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://castelodacotia.com/",
      "alt": "Fachada do Castelo da Cotia com torres de cúpulas verdes e fonte"
    },
    {
      "kind": "foto",
      "url": "https://castelodacotia.com/img/04.jpeg",
      "credito": "Castelo da Cotia — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://castelodacotia.com/",
      "alt": "Placa de entrada do Castelo da Cotia — pousada e restaurante rural"
    },
    {
      "kind": "foto",
      "url": "https://castelodacotia.com/img/09.jpeg",
      "credito": "Castelo da Cotia — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://castelodacotia.com/",
      "alt": "Almoço regional servido à beira da Lagoa da Cotia"
    }
  ],
  "mar|Condomínio Praia Caraubas": [
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/626baf_05433bf1378849838fdbe8a6ae325830~mv2.jpg",
      "credito": "Condomínio Praia Caraubas — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.maracajauturismo.com/condominiopraiacaraubas",
      "alt": "Blocos do condomínio em tijolinho com gramado, coqueiros e o mar ao fundo"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/626baf_00694f1b9e1540798f917bb669448e85~mv2.jpg",
      "credito": "Condomínio Praia Caraubas — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.maracajauturismo.com/condominiopraiacaraubas",
      "alt": "Quarto de uma das unidades do condomínio"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/626baf_21fb8f1bc4cd43018608222b570ee019~mv2.jpg",
      "credito": "Condomínio Praia Caraubas — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.maracajauturismo.com/condominiopraiacaraubas",
      "alt": "Vista aérea das casas do condomínio com as dunas ao fundo"
    }
  ],
  "mar|Condomínio Residencial Praia de Zumbi": [
    {
      "kind": "foto",
      "url": "https://praiazumbi.com/wp-content/uploads/2022/01/PZ-1.png",
      "credito": "Condomínio Residencial Praia de Zumbi — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://praiazumbi.com/album/",
      "alt": "Piscina do condomínio de frente para o mar, com quiosques e coqueiros"
    },
    {
      "kind": "foto",
      "url": "https://praiazumbi.com/wp-content/uploads/2022/01/PZ-2.png",
      "credito": "Condomínio Residencial Praia de Zumbi — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://praiazumbi.com/album/",
      "alt": "Casa do condomínio com varanda ampla, redes e gramado"
    },
    {
      "kind": "foto",
      "url": "https://praiazumbi.com/wp-content/uploads/2022/01/PZ-3.png",
      "credito": "Condomínio Residencial Praia de Zumbi — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://praiazumbi.com/album/",
      "alt": "Piscina privativa com as casas do condomínio e o mar ao fundo"
    }
  ],
  "mar|Hotel Enseada Maracajaú": [
    {
      "kind": "foto",
      "url": "https://enseadamaracajau.com.br/wp-content/uploads/2016/04/hotel05.jpg",
      "credito": "Hotel Enseada Maracajaú — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://enseadamaracajau.com.br",
      "alt": "Fachada e entrada do Hotel Enseada Maracajaú"
    },
    {
      "kind": "foto",
      "url": "https://enseadamaracajau.com.br/wp-content/uploads/2016/04/hotel01-1.jpg",
      "credito": "Hotel Enseada Maracajaú — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://enseadamaracajau.com.br",
      "alt": "Jardim com coqueiros e piscina ao fundo"
    },
    {
      "kind": "foto",
      "url": "https://enseadamaracajau.com.br/wp-content/uploads/2016/04/hotel15.jpg",
      "credito": "Hotel Enseada Maracajaú — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://enseadamaracajau.com.br",
      "alt": "Piscina do hotel ao entardecer"
    },
    {
      "kind": "foto",
      "url": "https://enseadamaracajau.com.br/wp-content/uploads/2016/04/hotel10.jpg",
      "credito": "Hotel Enseada Maracajaú — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://enseadamaracajau.com.br",
      "alt": "Jardim e prédio do hotel"
    }
  ],
  "mar|Kitesurf Oasis Maracajaú": [
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/75e0f3_6fd553753a9a4c5bba8077d0a80109d5~mv2.jpg",
      "credito": "Kitesurf Oasis Maracajaú — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.kitesurf-oasis-maracajau.com/",
      "alt": "Pergolado com redes, jardim e piscina da pousada"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/75e0f3_7e2dcea92f2f41dfb24c6533a1a767ed~mv2.jpg",
      "credito": "Kitesurf Oasis Maracajaú — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.kitesurf-oasis-maracajau.com/",
      "alt": "Vista elevada do jardim, chalés e piscina com o mar ao fundo"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/75e0f3_6d0a5439e1bf41a28a0860542a85bd18~mv2.jpeg",
      "credito": "Kitesurf Oasis Maracajaú — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.kitesurf-oasis-maracajau.com/",
      "alt": "Jardim com coqueiros e varanda da casa"
    }
  ],
  "mar|Lagoa dos Coqueiros": [
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/626baf_14f8ec0519bc40afbc301e4e11f82ea7~mv2.jpg",
      "credito": "Lagoa dos Coqueiros — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.maracajauturismo.com/lagoadoscoqueiros",
      "alt": "Chalé da Lagoa dos Coqueiros com varanda e redes entre coqueiros"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/626baf_763720595b1e42ffb00211caa0c26735~mv2.jpg",
      "credito": "Lagoa dos Coqueiros — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.maracajauturismo.com/lagoadoscoqueiros",
      "alt": "Piscina da casa com quiosque de palha e rede"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/626baf_86330a8e312842ca9249c8db598e35b4~mv2.jpg",
      "credito": "Lagoa dos Coqueiros — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.maracajauturismo.com/lagoadoscoqueiros",
      "alt": "Piscina e coqueiral da Lagoa dos Coqueiros"
    }
  ],
  "mar|Pousada Ponta dos Anéis": [
    {
      "kind": "foto",
      "url": "https://pousadapontadosaneis.com.br/wp-content/uploads/2018/09/DSC00678-scaled.jpg",
      "credito": "Pousada Ponta dos Anéis — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadapontadosaneis.com.br",
      "alt": "Pousada vista da praia, com quiosques e coqueiros"
    },
    {
      "kind": "foto",
      "url": "https://pousadapontadosaneis.com.br/wp-content/uploads/2018/09/DSC00720-scaled.jpg",
      "credito": "Pousada Ponta dos Anéis — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadapontadosaneis.com.br",
      "alt": "Piscina e deck de frente para o mar"
    },
    {
      "kind": "foto",
      "url": "https://pousadapontadosaneis.com.br/wp-content/uploads/2018/09/Mirante-1-scaled.jpg",
      "credito": "Pousada Ponta dos Anéis — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadapontadosaneis.com.br",
      "alt": "Mirante com piscina e vista da orla de Maracajaú"
    }
  ],
  "mar|Punaú Praia Hotel": [
    {
      "kind": "foto",
      "url": "https://punaupraiahotel.com.br/site/wp-content/themes/punaupraia/img/slides/img1.jpg",
      "credito": "Punaú Praia Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://punaupraiahotel.com.br/",
      "alt": "Prédios do Punaú Praia Hotel em meio ao coqueiral e ao gramado"
    },
    {
      "kind": "foto",
      "url": "https://punaupraiahotel.com.br/site/wp-content/uploads/punau-012-1.jpg",
      "credito": "Punaú Praia Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://punaupraiahotel.com.br/",
      "alt": "Palhoça de entrada e restaurante do hotel entre palmeiras"
    },
    {
      "kind": "foto",
      "url": "https://punaupraiahotel.com.br/site/wp-content/uploads/punau-104.jpg",
      "credito": "Punaú Praia Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://punaupraiahotel.com.br/",
      "alt": "Vista do hotel à margem do Rio Punaú, com a praia ao fundo"
    }
  ],
  "rio|Copacabana Palace, A Belmond Hotel": [
    {
      "alt": "Fachada do Copacabana Palace com o letreiro do hotel",
      "credito": "Patricia Figueira — CC BY-SA 2.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Copacabana_Palace_-_Fachada.jpg",
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/4/49/Copacabana_Palace_-_Fachada.jpg"
    },
    {
      "alt": "Entrada principal do Copacabana Palace à noite",
      "credito": "Wilfredo Rodríguez (Wilfredor) — CC0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Belmond_Copacabana_Palace_entrance_at_night,_Rio_de_Janeiro,_Brazil.jpg",
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/4/43/Belmond_Copacabana_Palace_entrance_at_night%2C_Rio_de_Janeiro%2C_Brazil.jpg"
    },
    {
      "alt": "Fachada iluminada do Copacabana Palace ao entardecer",
      "credito": "Wilfredo Rodríguez (Wilfredor) — CC0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Copacabana_Palace_Hotel,_Rio_de_Janeiro,_Brazil.jpg",
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/b/b9/Copacabana_Palace_Hotel%2C_Rio_de_Janeiro%2C_Brazil.jpg"
    }
  ],
  "nor|NANNAI Noronha (Solar dos Ventos)": [
    {
      "alt": "Varanda de bangalô com vista para a Baía do Sueste",
      "credito": "NANNAI — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.nannai.com.br/hoteis/noronha/acomodacoes",
      "kind": "foto",
      "url": "https://letsimage.s3.amazonaws.com/editor/nannai/imgs/1756044136285-bangalo-exclusivo-nannai-noronha-piscina-privativa-vista-mar.jpg"
    },
    {
      "alt": "Piscina e bangalôs de palha do NANNAI Noronha ao entardecer",
      "credito": "NANNAI — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.nannai.com.br/hoteis/noronha/antigo",
      "kind": "foto",
      "url": "https://letsimage.s3.amazonaws.com/editor/nannai/imgs/1739908609759-site-1.jpg"
    },
    {
      "alt": "Piscina com vista para a Baía do Sueste e os bangalôs",
      "credito": "NANNAI — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.nannai.com.br/hoteis/noronha/antigo",
      "kind": "foto",
      "url": "https://letsimage.s3.amazonaws.com/editor/nannai/imgs/1739908559734-site-3.jpg"
    },
    {
      "alt": "Terraço do restaurante com vista para a ilha do Sueste",
      "credito": "NANNAI — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.nannai.com.br/hoteis/noronha/antigo",
      "kind": "foto",
      "url": "https://letsimage.s3.amazonaws.com/editor/nannai/imgs/1739909298983-site-2.jpg"
    },
    {
      "alt": "Bangalô de palha com o Morro do Pico ao fundo",
      "credito": "NANNAI — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.nannai.com.br/hoteis/noronha/antigo",
      "kind": "foto",
      "url": "https://letsimage.s3.amazonaws.com/editor/nannai/imgs/1739908874786-site-4.jpg"
    }
  ]
};

export const FOTOS_ONDA2_TOUR_MEDIA: Record<string, SeedMedia[]> = {
  "foz|Itaipu Binacional — Refúgio Biológico Bela Vista + Ecomuseu": [
    {
      "alt": "Cachorro-do-mato entre a vegetação do Refúgio Biológico Bela Vista",
      "credito": "Turismo Itaipu — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://turismoitaipu.com.br/ingressos-e-passeios/itaipu-refugio-biologico/",
      "kind": "foto",
      "url": "https://turismoitaipu.com.br/wp-content/uploads/2024/09/m-EPtYyjFeeys2BsK.webp"
    },
    {
      "alt": "Onça-preta melânica descansando em tronco no Refúgio Biológico Bela Vista",
      "credito": "Turismo Itaipu — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://turismoitaipu.com.br/ingressos-e-passeios/itaipu-refugio-biologico/",
      "kind": "foto",
      "url": "https://turismoitaipu.com.br/wp-content/uploads/2024/09/m-VhrvVaS8xw52FKB.webp"
    },
    {
      "alt": "Visitantes em atividade de plantio de muda no Refúgio Biológico Bela Vista",
      "credito": "Turismo Itaipu — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://turismoitaipu.com.br/ingressos-e-passeios/itaipu-refugio-biologico/",
      "kind": "foto",
      "url": "https://turismoitaipu.com.br/wp-content/uploads/2024/09/m-AhzwyUiv0VxrNgq.webp"
    },
    {
      "alt": "Família às margens do lago de Itaipu durante a visita ao Refúgio Biológico",
      "credito": "Turismo Itaipu — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://turismoitaipu.com.br/ingressos-e-passeios/itaipu-refugio-biologico/",
      "kind": "foto",
      "url": "https://turismoitaipu.com.br/wp-content/uploads/2024/09/m-adq5gqsyy0Uh8DH.webp"
    }
  ],
  "foz|Macuco Safari": [
    {
      "alt": "Barco do Macuco Safari diante das Cataratas do Iguaçu",
      "credito": "Jamiledsp — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Cataratas_do_Igua%C3%A7u_e_Macuco_Safari.jpg",
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/8/81/Cataratas_do_Igua%C3%A7u_e_Macuco_Safari.jpg"
    },
    {
      "alt": "Arco-íris nas Cataratas visto do barco do Macuco Safari",
      "credito": "Eager to live — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:G0248511_Macuco_Saf%C3%A1ri.jpg",
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/5/5a/G0248511_Macuco_Saf%C3%A1ri.jpg"
    },
    {
      "alt": "Cânion do rio Iguaçu visto durante o passeio Macuco Safari",
      "credito": "Ana Beatriz do Nascimento Souza — CC BY-SA 4.0",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Rio_Igua%C3%A7u_-_Macuco_Safari.jpg",
      "kind": "foto",
      "url": "https://upload.wikimedia.org/wikipedia/commons/f/f7/Rio_Igua%C3%A7u_-_Macuco_Safari.jpg"
    }
  ]
};

export const FOTOS_ONDA2_ESTAB_MEDIA: Record<string, SeedMedia[]> = {
  "tou|Restaurante Beira Mar Paraíso do Brasil": [
    {
      "alt": "Garçom servindo pratos do restaurante",
      "credito": "Restaurante Beira Mar Paraíso do Brasil — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://paraisodobrasil.com/restaurante-beira-mar-com-piscinas",
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/a73d49_16a8432bb7914fcfa6021d5a2b988d95~mv2_d_4128_3096_s_4_2.jpg/v1/fill/w_1200,h_900,al_c,q_85/a73d49_16a8432bb7914fcfa6021d5a2b988d95~mv2_d_4128_3096_s_4_2.jpg"
    },
    {
      "alt": "Clientes almoçando sob a palhoça do restaurante",
      "credito": "Restaurante Beira Mar Paraíso do Brasil — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://paraisodobrasil.com/restaurante-beira-mar-com-piscinas",
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/a73d49_3359c350805d408f923fad5446dc0103~mv2_d_4128_3096_s_4_2.jpg/v1/fill/w_1200,h_900,al_c,q_85/a73d49_3359c350805d408f923fad5446dc0103~mv2_d_4128_3096_s_4_2.jpg"
    },
    {
      "alt": "Buffet do restaurante Beira Mar",
      "credito": "Restaurante Beira Mar Paraíso do Brasil — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://paraisodobrasil.com/restaurante-beira-mar-com-piscinas",
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/a73d49_33c083ebab3a4e8fb45441d013da4953~mv2_d_6000_4000_s_4_2.jpg/v1/fill/w_1200,h_900,al_c,q_85/a73d49_33c083ebab3a4e8fb45441d013da4953~mv2_d_6000_4000_s_4_2.jpg"
    },
    {
      "alt": "Moqueca de peixe com arroz servida no restaurante",
      "credito": "Restaurante Beira Mar Paraíso do Brasil — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://paraisodobrasil.com/restaurante-beira-mar-com-piscinas",
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/a73d49_90d14a7bdbc94a35aa759bad8e127a80~mv2_d_4128_3096_s_4_2.jpg/v1/fill/w_1200,h_900,al_c,q_85/a73d49_90d14a7bdbc94a35aa759bad8e127a80~mv2_d_4128_3096_s_4_2.jpg"
    },
    {
      "alt": "Mesa do restaurante com vista para o mar",
      "credito": "Restaurante Beira Mar Paraíso do Brasil — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://paraisodobrasil.com/restaurante-beira-mar-com-piscinas",
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/a73d49_d8f31b5407d74e39b14b7f3ee1935c06~mv2_d_5184_3456_s_4_2.jpg/v1/fill/w_1200,h_900,al_c,q_85/a73d49_d8f31b5407d74e39b14b7f3ee1935c06~mv2_d_5184_3456_s_4_2.jpg"
    },
    {
      "alt": "Peixe grelhado servido à beira-mar",
      "credito": "Restaurante Beira Mar Paraíso do Brasil — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://paraisodobrasil.com/restaurante-beira-mar-com-piscinas",
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/a73d49_e6a5fc735bc2450d88a7ee4ba6dd93b9~mv2_d_3250_2167_s_2.jpg/v1/fill/w_1200,h_900,al_c,q_85/a73d49_e6a5fc735bc2450d88a7ee4ba6dd93b9~mv2_d_3250_2167_s_2.jpg"
    }
  ],
  "tou|Restaurante do Anselmo": [
    {
      "alt": "Placa de boas-vindas do Restaurante do Anselmo",
      "credito": "Restaurante do Anselmo — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://anselmopasseios.com.br/restaurante",
      "kind": "foto",
      "url": "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1920,fit=crop/ALpBDaJKWgcboZjl/perobas_fotografias-3-YD0DbXDeJvcRBZ9a.jpg"
    },
    {
      "alt": "Prato de frutos do mar com fritas servido no restaurante",
      "credito": "Restaurante do Anselmo — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://anselmopasseios.com.br/restaurante",
      "kind": "foto",
      "url": "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=1045,fit=crop/ALpBDaJKWgcboZjl/perobas_fotografias-2-AoP6xKN7jLS2bkja.jpg"
    },
    {
      "alt": "Prato de carne com fritas e salada",
      "credito": "Restaurante do Anselmo — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://anselmopasseios.com.br/restaurante",
      "kind": "foto",
      "url": "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=629,fit=crop/ALpBDaJKWgcboZjl/perobas_fotografias-5-mxBlNK7zWeFebvNX.jpg"
    },
    {
      "alt": "Cozinheira preparando os pratos na cozinha do restaurante",
      "credito": "Restaurante do Anselmo — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://anselmopasseios.com.br/restaurante",
      "kind": "foto",
      "url": "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=616,fit=crop/ALpBDaJKWgcboZjl/perobas_fotografias-1-2-m6LDOXj0xZsBVkVz.jpg"
    },
    {
      "alt": "Drink servido no Restaurante do Anselmo",
      "credito": "Restaurante do Anselmo — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://anselmopasseios.com.br/restaurante",
      "kind": "foto",
      "url": "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=872,fit=crop/ALpBDaJKWgcboZjl/perobas_fotografias-9-d953jnKy4kTN4eMz.jpg"
    }
  ],
  "pip|Dall'Italiano Ristorante Pizzeria": [
    {
      "alt": "Fachada iluminada do Dall'Italiano à noite, com mesas na calçada",
      "credito": "Dall'Italiano Ristorante Pizzeria — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://dallitaliano.com.br/",
      "kind": "foto",
      "url": "https://dallitaliano.com.br/assets/fotos/fachada-dallitaliano.webp"
    },
    {
      "alt": "Pizza da casa com camarões e tomate seco, servida com cerveja artesanal",
      "credito": "Dall'Italiano Ristorante Pizzeria — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://dallitaliano.com.br/",
      "kind": "foto",
      "url": "https://dallitaliano.com.br/assets/fotos/pizza-da-casa.webp"
    },
    {
      "alt": "Massa artesanal ao pesto com camarões e burrata",
      "credito": "Dall'Italiano Ristorante Pizzeria — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://dallitaliano.com.br/",
      "kind": "foto",
      "url": "https://dallitaliano.com.br/assets/fotos/prato-da-casa.webp"
    },
    {
      "alt": "Adega de vinhos em madeira e vidro no salão do restaurante",
      "credito": "Dall'Italiano Ristorante Pizzeria — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://dallitaliano.com.br/",
      "kind": "foto",
      "url": "https://dallitaliano.com.br/assets/fotos/adega-ambiente.webp"
    }
  ],
  "pip|Moledo Pipa": [
    {
      "alt": "Fachada amarela do Moledo à noite, com letreiro e arcos verdes",
      "credito": "Moledo Pipa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://moledopipa.com.br/",
      "kind": "foto",
      "url": "https://mqkvvvrjfawfrydbtmnw.supabase.co/storage/v1/object/public/gallery-images/70248b87-2953-4885-aec6-0eab992cca3e/99f34380-f9fd-4ad3-84a1-4f1aba9569bb/1761529714425.jpg"
    },
    {
      "alt": "Mesa posta na varanda com pratos portugueses e taças de vinho",
      "credito": "Moledo Pipa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://moledopipa.com.br/",
      "kind": "foto",
      "url": "https://mqkvvvrjfawfrydbtmnw.supabase.co/storage/v1/object/public/gallery-images/70248b87-2953-4885-aec6-0eab992cca3e/27fbc168-daa0-4f9a-9f50-bbb7de07dc91/1761501927716.jpg"
    },
    {
      "alt": "Prato de bacalhau com batata palha servido com vinho branco",
      "credito": "Moledo Pipa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://moledopipa.com.br/",
      "kind": "foto",
      "url": "https://mqkvvvrjfawfrydbtmnw.supabase.co/storage/v1/object/public/gallery-images/70248b87-2953-4885-aec6-0eab992cca3e/014c3568-c7ef-445c-aab2-ca72368a3701/1761529121086.jpg"
    },
    {
      "alt": "Cesta de pães rústicos servida à mesa",
      "credito": "Moledo Pipa — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://moledopipa.com.br/",
      "kind": "foto",
      "url": "https://mqkvvvrjfawfrydbtmnw.supabase.co/storage/v1/object/public/gallery-images/70248b87-2953-4885-aec6-0eab992cca3e/c8026287-ab28-4ba6-8043-5cb1f115d859/1764808915856.jpg"
    }
  ],
  "pip|Restaurante Chapadão": [
    {
      "alt": "Placa de madeira do Restaurante Chapadão na entrada, entre plantas",
      "credito": "Restaurante Chapadão — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pauahotel.com/",
      "kind": "foto",
      "url": "https://pauahotel.com/wp-content/uploads/2025/02/paua-chapadao-fotos-3.webp"
    },
    {
      "alt": "Salão do restaurante à noite visto do jardim, com a piscina em primeiro plano",
      "credito": "Restaurante Chapadão — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pauahotel.com/",
      "kind": "foto",
      "url": "https://pauahotel.com/wp-content/uploads/2025/02/Restaurante-Chapadao-scaled.webp"
    },
    {
      "alt": "Salada com camarões grelhados, manga e queijo azul servida na casa",
      "credito": "Restaurante Chapadão — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pauahotel.com/",
      "kind": "foto",
      "url": "https://pauahotel.com/wp-content/uploads/2025/02/paua-chapadao-fotos.webp"
    },
    {
      "alt": "Prato de camarões sobre legumes grelhados, com drinque ao fundo",
      "credito": "Restaurante Chapadão — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pauahotel.com/",
      "kind": "foto",
      "url": "https://pauahotel.com/wp-content/uploads/2025/02/paua-chapadao-fotos-2.webp"
    }
  ],
  "barra-do-cunhau|Barraca Miramar — Barra do Cunhaú": [
    {
      "alt": "Vista aérea da Barraca Miramar em Barra do Cunhaú, com o restaurante, as cabanas e o rio",
      "credito": "Barraca Miramar — Barra do Cunhaú — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://restaurantemiramar.com.br/unidades/barra-do-cunhau/",
      "kind": "foto",
      "url": "https://restaurantemiramar.com.br/assets/cunhau-espacos-20261103-panorama-restaurante.webp"
    },
    {
      "alt": "Prato de frutos do mar da Barraca Miramar",
      "credito": "Barraca Miramar — Barra do Cunhaú — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://restaurantemiramar.com.br/unidades/barra-do-cunhau/",
      "kind": "foto",
      "url": "https://restaurantemiramar.com.br/assets/cunhau-espacos-20261103-frutos-mar-vista-superior.webp"
    },
    {
      "alt": "Prato de frutos do mar servido com a praia ao fundo",
      "credito": "Barraca Miramar — Barra do Cunhaú — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://restaurantemiramar.com.br/unidades/barra-do-cunhau/",
      "kind": "foto",
      "url": "https://restaurantemiramar.com.br/assets/cunhau-espacos-20261103-frutos-mar-praia.webp"
    },
    {
      "alt": "Porção de camarões empanados com molho",
      "credito": "Barraca Miramar — Barra do Cunhaú — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://restaurantemiramar.com.br/unidades/barra-do-cunhau/",
      "kind": "foto",
      "url": "https://restaurantemiramar.com.br/assets/cunhau-espacos-20261103-camaroes-empanados.webp"
    },
    {
      "alt": "Equipe apresentando prato na varanda da Barraca Miramar",
      "credito": "Barraca Miramar — Barra do Cunhaú — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://restaurantemiramar.com.br/unidades/barra-do-cunhau/",
      "kind": "foto",
      "url": "https://restaurantemiramar.com.br/assets/cunhau-espacos-20261103-atendimento-varanda.webp"
    }
  ],
  "mrg|Odoiá Maragogi (restaurante)": [
    {
      "alt": "Terraço do restaurante Odoiá à noite, com mesas na areia",
      "credito": "Odoiá Maragogi — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://odoiamaragogi.com.br/restaurante/",
      "kind": "foto",
      "url": "https://odoiamaragogi.com.br/wp-content/uploads/2023/10/Copia-de-Odoia-01.09-13-of-16-scaled.jpg"
    },
    {
      "alt": "Moqueca mista com arroz, pirão e farofa",
      "credito": "Odoiá Maragogi — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://odoiamaragogi.com.br/restaurante/",
      "kind": "foto",
      "url": "https://odoiamaragogi.com.br/wp-content/uploads/2024/10/pratos-2-pessoas_odoia-maragogi_moqueca-mista-2.jpg"
    },
    {
      "alt": "Risoto de limão-siciliano com camarões",
      "credito": "Odoiá Maragogi — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://odoiamaragogi.com.br/restaurante/",
      "kind": "foto",
      "url": "https://odoiamaragogi.com.br/wp-content/uploads/2024/10/massas_odoia-maragogi_risotto-limao-siciliano-e-camarao.jpg"
    },
    {
      "alt": "Risoto de polvo do Odoiá Maragogi",
      "credito": "Odoiá Maragogi — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://odoiamaragogi.com.br/",
      "kind": "foto",
      "url": "https://odoiamaragogi.com.br/wp-content/uploads/2024/08/Risoto-de-polvo--e1722594521654.jpg"
    }
  ],
  "jer|Restaurante Carcará": [
    {
      "alt": "Fachada da Pousada Carcará com a placa do Restaurante Carcará",
      "credito": "Restaurante Carcará — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadacarcara.com",
      "kind": "foto",
      "url": "https://pousadacarcara.com/wp-content/uploads/2026/04/pousadacarcara-secao-galeria-foto-12webp.webp"
    },
    {
      "alt": "Mesa posta do restaurante à noite, junto à piscina",
      "credito": "Restaurante Carcará — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadacarcara.com",
      "kind": "foto",
      "url": "https://pousadacarcara.com/wp-content/uploads/2024/11/pousadacarcara-secao-galeria-foto-9.webp"
    },
    {
      "alt": "Mesa servida do restaurante da pousada",
      "credito": "Restaurante Carcará — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadacarcara.com",
      "kind": "foto",
      "url": "https://pousadacarcara.com/wp-content/uploads/2024/11/pousadacarcara-secao-galeria-foto-10.webp"
    },
    {
      "alt": "Prato servido no restaurante da Pousada Carcará",
      "credito": "Restaurante Carcará — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadacarcara.com",
      "kind": "foto",
      "url": "https://pousadacarcara.com/wp-content/uploads/2024/11/pousadacarcara-secao-galeria-foto-5.webp"
    }
  ]
};
