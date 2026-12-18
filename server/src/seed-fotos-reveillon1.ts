// ── FOTOS — FILA RÉVEILLON, ONDA 1 (17/12/2026) ─────────────────────────
// Primeiras 3 fichas-lacuna da fila "Casa em destaque" do Réveillon
// 2026/27 (peças de 22/12 e 23/12/2026): Hotel das Cataratas (Foz do
// Iguaçu), Pousada Belluno (Gramado) e Hotel Guinza (Balneário
// Camboriú). Fontes, na ordem da regra: site oficial (Cataratas/Belmond
// e Belluno); Instagram oficial como ÚLTIMO RECURSO no Guinza — a casa
// não tem site próprio, o motor oficial (Desbravador) responde 403 às
// leituras e o Wikimedia Commons não tem fotos dela; perfil
// @hotelguinza confirmado por provas cruzadas (bio com o link do motor
// oficial e os contatos da casa). Toda foto foi baixada e conferida
// VISUALMENTE na coleta (folhas de contato na pasta da coleta).
// ⚠️ As URLs do Guinza são do CDN do Instagram (scontent*.cdninstagram
// .com) — ASSINADAS e EXPIRAM: foram RECAPTURADAS nesta carga a partir
// dos permalinks (endpoint /media/?size=l de cada post), como na onda
// 3; a atualização mensal do catálogo precisa recapturá-las de novo, e
// a galeria do cliente pula foto que falha ao carregar.
// Quem aplica no banco vivo é a passagem guardada applyFotosReveillon1V1
// em actions.ts (marcador "fotos_reveillon1_v1"), fill-only: só grava
// mediaJson onde a ficha está sem mídia. Este módulo também entra no
// merge do SEED (banco fresco).
// Conferência: tabela em
// ~/workspace/axis-travel/fotos-fila-reveillon-onda1/.

import type { SeedMedia } from "./seed";

export const FOTOS_REVEILLON1_HOTEL_MEDIA: Record<string, SeedMedia[]> = {
  "foz|Hotel das Cataratas, A Belmond Hotel, Iguassu Falls": [
    {
      "kind": "foto",
      "url": "https://img.belmond.com/photos/cat/cat-hotel-das-cataratas-belmond-hotel-hero01.jpg",
      "credito": "Hotel das Cataratas, A Belmond Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.belmond.com/en/hotels/south-america/brazil/hotel-das-cataratas-iguassu-falls",
      "alt": "Vista aérea do Hotel das Cataratas com as Cataratas do Iguaçu ao fundo"
    },
    {
      "kind": "foto",
      "url": "https://img.belmond.com/photos/cat/cat-din-restaurant-y-terrace09.jpg",
      "credito": "Hotel das Cataratas, A Belmond Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.belmond.com/en/hotels/south-america/brazil/hotel-das-cataratas-iguassu-falls",
      "alt": "Terraço do Restaurante Y com as Cataratas ao fundo"
    },
    {
      "kind": "foto",
      "url": "https://img.belmond.com/photos/cat/cat-gst-lobby08.jpg",
      "credito": "Hotel das Cataratas, A Belmond Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.belmond.com/en/hotels/south-america/brazil/hotel-das-cataratas-iguassu-falls",
      "alt": "Lobby do Hotel das Cataratas, com lareira e lustre"
    },
    {
      "kind": "foto",
      "url": "https://img.belmond.com/photos/cat/cat-acc-suite-junior-king01.jpg",
      "credito": "Hotel das Cataratas, A Belmond Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.belmond.com/en/hotels/south-america/brazil/hotel-das-cataratas-iguassu-falls/accommodation",
      "alt": "Suíte Júnior King do Hotel das Cataratas"
    },
    {
      "kind": "foto",
      "url": "https://img.belmond.com/photos/cat/cat-acc-room-deluxe-falls-view-queen02.jpg",
      "credito": "Hotel das Cataratas, A Belmond Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.belmond.com/en/hotels/south-america/brazil/hotel-das-cataratas-iguassu-falls/accommodation",
      "alt": "Quarto Deluxe com vista para as Cataratas do Hotel das Cataratas"
    }
  ],
  "gra|Pousada Belluno": [
    {
      "kind": "foto",
      "url": "https://pousadabelluno.com.br/wp-content/uploads/2024/05/pousada-belluno-geral-5.jpg",
      "credito": "Pousada Belluno — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadabelluno.com.br",
      "alt": "Fachada da Pousada Belluno durante o dia, com hortênsias"
    },
    {
      "kind": "foto",
      "url": "https://pousadabelluno.com.br/wp-content/uploads/2024/05/pousada-belluno-geral-2.jpg",
      "credito": "Pousada Belluno — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadabelluno.com.br",
      "alt": "Fachada da Pousada Belluno ao entardecer, iluminada"
    },
    {
      "kind": "foto",
      "url": "https://pousadabelluno.com.br/wp-content/uploads/2024/05/pousada-belluno-geral-3.jpg",
      "credito": "Pousada Belluno — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadabelluno.com.br",
      "alt": "Placa da Pousada Belluno na calçada, na entrada"
    },
    {
      "kind": "foto",
      "url": "https://pousadabelluno.com.br/wp-content/uploads/2024/05/pousada-belluno-geral-7.jpg",
      "credito": "Pousada Belluno — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadabelluno.com.br",
      "alt": "Sala de estar da Pousada Belluno"
    },
    {
      "kind": "foto",
      "url": "https://pousadabelluno.com.br/wp-content/uploads/2024/05/pousada-belluno-apartamentos-2.jpg",
      "credito": "Pousada Belluno — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://pousadabelluno.com.br",
      "alt": "Quarto da Pousada Belluno com cama de casal"
    }
  ],
  "bcb|Hotel Guinza": [
    {
      "kind": "foto",
      "url": "https://scontent-sjc3-1.cdninstagram.com/v/t51.71878-15/491443599_1742623086691967_616044365922761939_n.jpg?stp=dst-jpg_e15_tt6&_nc_cat=110&_nc_map=urlgen_bucketless&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=z6Qi_D4DFdEQ7kNvwHEKO_0&_nc_oc=Ado7vqU4SRb_a9MsEzMGz-xVn-EbXD1YtJLl1ra6ATph0xrK4wO3QKAu07yavBJFJFXhp3kpkx08K9f9cYYwKhHL&_nc_zt=23&_nc_ht=scontent-sjc3-1.cdninstagram.com&_nc_gid=iIMx9ikhgVnu_UCmR8KNmg&_nc_ss=7b70f&_nc_ct=FQQlBhUKLDwVChUEAAAA&oh=00_AQXRIkic4GrdlBEhRGafVHViZLIZyed-KYHtYIliBdSp1A&oe=6B2A63E9",
      "credito": "Hotel Guinza — Instagram oficial @hotelguinza",
      "fonte": "Instagram oficial",
      "fonteUrl": "https://www.instagram.com/reel/CimwmbSLbQK/",
      "alt": "Letreiro 'Hotel Guinza' na fachada de tijolos do hotel"
    },
    {
      "kind": "foto",
      "url": "https://scontent-sjc3-1.cdninstagram.com/v/t39.30808-6/395588375_342704128305084_7127213535995031585_n.png?stp=dst-jpg_e15_tt6&_nc_cat=106&_nc_map=urlgen_bucketless&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0FST1VTRUxfSVRFTS5iZXN0X2ltYWdlX3VybGdlbi5DMyJ9&_nc_ohc=ra5rjXtggHgQ7kNvwFUaB3z&_nc_oc=AdpMCAvpwL-EmVo-9j-xkI1PzJcRiEUGb4Feu0RWilr8VLcJWh3UujSkot4aLhMIaOF7odGeOaTuV_ycSSf0Fva2&_nc_zt=23&_nc_ht=scontent-sjc3-1.cdninstagram.com&_nc_gid=GeodtcKt-wpU6zZyLnzvdg&_nc_ss=7b70f&_nc_ct=FQQlFBUKLDwVChUCAAAA&oh=00_AQVIm6Y7xi4Lo-jOqrVeYsYtPdpb5JNusN6lugNR9UkUpQ&oe=6B2A75DC",
      "credito": "Hotel Guinza — Instagram oficial @hotelguinza",
      "fonte": "Instagram oficial",
      "fonteUrl": "https://www.instagram.com/p/CzCjusppssk/",
      "alt": "Quarto duplo do Hotel Guinza, com cama, TV e janela"
    },
    {
      "kind": "foto",
      "url": "https://scontent-dfw5-1.cdninstagram.com/v/t51.71878-15/502736255_1058429302950881_1213585999193687395_n.jpg?stp=dst-jpg_e15_tt6&_nc_cat=110&_nc_map=urlgen_bucketless&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=2lwNSOnewmcQ7kNvwHNjw7w&_nc_oc=Adqh5NjTU8-QtaiR6RA17r0E3GNkmkeX8_F-YAkIWvkvYGNP77Qw6ftshw8oHzpSX8mw2eBWh46UAgN-e8CostJP&_nc_zt=23&_nc_ht=scontent-dfw5-1.cdninstagram.com&_nc_gid=-JfHCMtVtB41-bVPL6NwgA&_nc_ss=7b70f&_nc_ct=FQQlBhUKLDwVChUEAAAA&oh=00_AQW1fAcrKEKygXaHkM79YYggEm17wfOm4QooIZEwHdrCDA&oe=6B2A57DD",
      "credito": "Hotel Guinza — Instagram oficial @hotelguinza",
      "fonte": "Instagram oficial",
      "fonteUrl": "https://www.instagram.com/reel/CgPQuM7ldSD/",
      "alt": "Mesa do café da manhã do Hotel Guinza, com pães e bolos"
    },
    {
      "kind": "foto",
      "url": "https://scontent-lax3-1.cdninstagram.com/v/t51.71878-15/496666565_9826561054047459_8388611688194308453_n.jpg?stp=dst-jpg_e15_tt6&_nc_cat=109&_nc_map=urlgen_bucketless&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=dbYctez3lmoQ7kNvwFJmqPr&_nc_oc=Adpc2F6AxD-8n_TOX6rzEglvat2EW3JTkE1qIMcIT9e6Csmoh0X34mOZpGE9eTQW6qbADaZDhkWmKXtXe3Jbv-Wj&_nc_zt=23&_nc_ht=scontent-lax3-1.cdninstagram.com&_nc_gid=OKpHqKhu_zvljFglkMIJ-Q&_nc_ss=7b70f&_nc_ct=FQQlBhUKLDwVChUEAAAA&oh=00_AQU4H7hM2VLsEi75Jiie68d12kp1tt339vCOki82m7coaQ&oe=6B2A5F05",
      "credito": "Hotel Guinza — Instagram oficial @hotelguinza",
      "fonte": "Instagram oficial",
      "fonteUrl": "https://www.instagram.com/reel/Cj1bS03J6Ad/",
      "alt": "Fachada do Hotel Guinza à noite, com o letreiro iluminado e o nº 370"
    }
  ]
};

export const FOTOS_REVEILLON1_TOUR_MEDIA: Record<string, SeedMedia[]> = {

};

export const FOTOS_REVEILLON1_ESTAB_MEDIA: Record<string, SeedMedia[]> = {

};
