// ── FOTOS — RODADA COMPLEMENTAR DA ONDA 5B (18/12/2026) ───────────────
// Rio de Janeiro e Espírito Santo (25 destinos): rodada complementar das
// 135 fichas da onda 5B que ficaram SEM coleta de site oficial na
// primeira passagem (busca manual parcial). Resultado: 1 ficha com foto,
// 1 foto (Taberna Alpina, Teresópolis — o site oficial só expõe 1 foto
// real aproveitável), de site oficial, coletada pela rota sem cartão
// (browser.open; Wikimedia Commons sem fotos específicas destes
// estabelecimentos). As demais 134 fichas foram verificadas uma a uma e
// ficaram sem foto: presença só em Instagram/Facebook/OTA (fora da
// rota), site oficial inexistente, inacessível nesta rota ou sem
// imagens aproveitáveis — motivos ficha a ficha na tabela de
// conferência. Duas fichas tiveram fotos coletadas de sites em domínio
// vercel.app de oficialidade contestada e foram SEGURADAS (não sobem;
// decisão do proprietário, mídia arquivada no workdir da rodada).
// Fontes: site oficial do estabelecimento/operador. Google Places não é
// gravável; Instagram não entrou. Nenhuma URL http://.
// ⚠️ Carga SÓ DE MÍDIA: nenhuma ficha muda de nome, diária, nota ou
// qualquer outro campo. As 27 divergências registradas na tabela de
// conferência são decisão do proprietário e ficam FORA desta carga.
// Quem aplica no banco vivo é a passagem guardada applyFotosOnda5b2V1
// em actions.ts (marcador "fotos_onda5b2_v1"), fill-only. Este módulo
// também entra no merge do SEED (banco fresco).
// Conferência: tabela em ~/workspace/axis-travel/fotos-onda5comp-work/
// (tabela_conferencia_comp5b.md; consolidado em
// results/consolidado-comp-5b.json).

import type { SeedMedia } from "./seed";

export const FOTOS_ONDA5B2_HOTEL_MEDIA: Record<string, SeedMedia[]> = {
};

export const FOTOS_ONDA5B2_TOUR_MEDIA: Record<string, SeedMedia[]> = {
};

export const FOTOS_ONDA5B2_ESTAB_MEDIA: Record<string, SeedMedia[]> = {
  "ter|Taberna Alpina": [
    {
      "kind": "foto",
      "url": "https://www.tabernaalpina.com.br/images/gastronomia/linguado-moda-alpina-03.jpg",
      "credito": "Taberna Alpina — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.tabernaalpina.com.br",
      "alt": "Prato Linguado à Moda Alpina gratinado, destaque da casa — Taberna Alpina",
    },
  ],
};
