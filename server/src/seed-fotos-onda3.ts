// ── FOTOS — ONDA 3 (16/12/2026) ───────────────────────────────────────────
// Instagram oficial como fonte de ÚLTIMO RECURSO (direção do Adelci em
// 16/12/2026): só entra ficha que seguiu sem foto nas ondas 1–2 por não
// ter fonte gravável melhor (sem site oficial utilizável, sem Wikimedia).
// O perfil tem de ser o OFICIAL do local (confirmado pelo site oficial
// ou por provas cruzadas, mesmo critério das peças "Casa em destaque").
// Toda foto carrega fonte e crédito: "Instagram oficial @perfil" e o
// permalink do post de onde a foto saiu (fonteUrl).
// ⚠️ As URLs são do CDN do Instagram (scontent*.cdninstagram.com) — são
// ASSINADAS e EXPIRAM: a ficha pode ficar com a foto quebrada até a
// recaptura. A atualização mensal do catálogo precisa recapturar estas
// URLs, e a galeria do cliente (ui.tsx) pula foto que falha ao carregar
// em vez de mostrar imagem quebrada. Método de leitura: instagram-cli
// (analytics-top-post em janelas de 45/150/365/730 dias rende os posts
// mais curtidos com media_url/thumbnail_url; media-understanding
// descreve o conteúdo para o crivo — fora flyer/arte com texto, foto de
// banco e o que não for o local).
// Quem aplica no banco vivo é a passagem guardada applyFotosOnda3V1 em
// actions.ts (marcador "fotos_onda3_v1"), fill-only: só grava mediaJson
// onde a ficha está sem mídia — edição do proprietário nunca é
// sobrescrita. Este módulo também entra no merge do SEED (banco fresco).
// Conferência: tabela em ~/workspace/axis-travel/fotos-onda3-work/.

import type { SeedMedia } from "./seed";

export const FOTOS_ONDA3_HOTEL_MEDIA: Record<string, SeedMedia[]> = {
  "gos|Pousada Casa de Taipa": [
    {
      "alt": "Apartamento temático Pôr do Sol de Inverno: cama de casal com quadro do pôr do sol sobre a cabeceira, armário roxo e TV",
      "credito": "Pousada Casa de Taipa — Instagram oficial @pousadacasadetaipa",
      "fonte": "Instagram oficial",
      "fonteUrl": "https://www.instagram.com/p/CryxGJrOJSx/",
      "kind": "foto",
      "url": "https://scontent.cdninstagram.com/v/t51.82787-15/657076826_18097917877997423_2646078005123746718_n.webp?stp=dst-jpg_e35_tt6&_nc_cat=100&ig_cache_key=MzA5NDc1MTgxNDIzOTIwNDYzNQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=a54f6b&efg=eyJlZmdfdGFnIjoiYmVzdF9pbWFnZV91cmxnZW4uQ0FST1VTRUxfSVRFTS5DMyJ9&_nc_ohc=nxE8NciexSwQ7kNvwHtGi2W&_nc_oc=Adp3VipvjN66ea8j6mqConqy5SkwriKglllQztKXf85UIq2dC1l-UlaCZyvlSZx5UA84AZecX_VHV9xTzc8Sr0zj&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&_nc_gid=vNazrwM79M2jWsQ7gsG2RA&_nc_ct=FQQlFBUKLDwVChUCAAAA&oh=00_AQVhB9HnguGSXt56Evf02pRAPh8MOOol9JcPwgrrLXUZnw&oe=6B286014"
    }
  ],
  "pip|Île de Pipa – Ma Plage Hotel": [
    {
      "alt": "Piscina principal do hotel, com espreguiçadeiras, guarda-sóis e o prédio do hotel ao fundo (quadro do reel oficial)",
      "credito": "Île de Pipa – Ma Plage Hotel — Instagram oficial @iledepipamaplage",
      "fonte": "Instagram oficial",
      "fonteUrl": "https://www.instagram.com/reel/DS-PEDcDvn_/",
      "kind": "foto",
      "url": "https://scontent-ord5-1.cdninstagram.com/v/t51.71878-15/610610756_1170177661851161_6140379191209224061_n.jpg?stp=dst-jpg_e35_s640x640_tt6&_nc_cat=108&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=yR-Ip59qP3YQ7kNvwF7j7y_&_nc_oc=AdrVUk8IY6sG5eemdx3IFvK5nYjfrCZHSQD8nEm_n5KZtbQISyVoYgeccha9WASFDRcO31W7XIGV5HPfxP9i80AG&_nc_zt=23&_nc_ht=scontent-ord5-1.cdninstagram.com&_nc_gid=V5e3LEoqvNcP4xLxMBvKDg&_nc_ct=FQQlBhUKLDwVChUIAAAA&oh=00_AQUCnTzMB22MUVS5SB0AMMFizN5Ydm-GoaL_D2EfXGGPEQ&oe=6B28509A"
    }
  ]
};

export const FOTOS_ONDA3_TOUR_MEDIA: Record<string, SeedMedia[]> = {

};

export const FOTOS_ONDA3_ESTAB_MEDIA: Record<string, SeedMedia[]> = {

};
