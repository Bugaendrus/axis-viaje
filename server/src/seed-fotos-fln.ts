// ── GALERIA DE DESTINO — FLORIANÓPOLIS (19/12/2026) ────────────────
// Galeria (destMedia) de Florianópolis (fln), que estava sem galeria
// de destino: SC_DEST_MEDIA é vazio em seed-sc.ts, então nenhum dos
// 15 destinos de SC tinha fotos de destino (lacuna observada no
// carrossel do verão de 19/12/2026; Adelci pediu a atualização).
// 6 fotos reais do Wikimedia Commons com autor/crédito e licença,
// conferidas na página de cada arquivo e na API do Commons.
// Fontes: ~/workspace/axis-travel/fotos-fln-work/fontes-florianopolis.md
// ⚠️ Carga SÓ DE MÍDIA de destino, só do fln: entra no merge do
// SEED.destMedia (banco fresco) e, no banco vivo, pela passagem
// guardada fill-only applyFotosFlnV1 (marcador "fotos_fln_v1").
// Nenhuma ficha, nota ou preço é tocado.

import type { SeedMedia } from "./seed";

export const FLN_DEST_MEDIA: Record<string, SeedMedia[]> = {
  "fln": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Ponte_Herc%C3%ADlio_Luz%2C_Florian%C3%B3polis.jpg/960px-Ponte_Herc%C3%ADlio_Luz%2C_Florian%C3%B3polis.jpg",
      "alt": "Ponte Hercílio Luz, o cartão-postal de Florianópolis, com o centro da cidade ao fundo",
      "credito": "Daniel Becher — Wikimedia Commons (CC BY 2.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Ponte_Herc%C3%ADlio_Luz,_Florian%C3%B3polis.jpg",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Caio_Vilela_Lagoa_Florianopolis_SC_%2840156241304%29.jpg/960px-Caio_Vilela_Lagoa_Florianopolis_SC_%2840156241304%29.jpg",
      "alt": "Lagoa da Conceição, no leste da Ilha de Santa Catarina, em Florianópolis",
      "credito": "Caio Vilela/MTur — Wikimedia Commons (domínio público)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Caio_Vilela_Lagoa_Florianopolis_SC_(40156241304).jpg",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Praia_Mole_%282%29_-_Florianopolis_-_Brasil.JPG/960px-Praia_Mole_%282%29_-_Florianopolis_-_Brasil.JPG",
      "alt": "Praia Mole, praia de mar aberto e de surfe no leste da ilha, em Florianópolis",
      "credito": "Leandro Kibisz — Wikimedia Commons (CC BY-SA 3.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Praia_Mole_(2)_-_Florianopolis_-_Brasil.JPG",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Por_do_sol_em_Santo_Ant%C3%B4nio_de_Lisboa.jpg/960px-Por_do_sol_em_Santo_Ant%C3%B4nio_de_Lisboa.jpg",
      "alt": "Pôr do sol em Santo Antônio de Lisboa, bairro histórico açoriano de Florianópolis",
      "credito": "Joao Paulo Cavalcanti Rolim — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Por_do_sol_em_Santo_Ant%C3%B4nio_de_Lisboa.jpg",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Mercado_P%C3%BAblico_de_Florian%C3%B3polis_%28interna_1%29.jpg/960px-Mercado_P%C3%BAblico_de_Florian%C3%B3polis_%28interna_1%29.jpg",
      "alt": "Interior do Mercado Público de Florianópolis, no centro histórico",
      "credito": "Petra Mafalda/Prefeitura de Florianópolis — Wikimedia Commons (CC BY 2.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Mercado_P%C3%BAblico_de_Florian%C3%B3polis_(interna_1).jpg",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Avenida_Beira_Mar_%28Florian%C3%B3polis%29_%283422587900%29.jpg/960px-Avenida_Beira_Mar_%28Florian%C3%B3polis%29_%283422587900%29.jpg",
      "alt": "Avenida Beira-Mar Norte e a orla do centro de Florianópolis",
      "credito": "Rodrigo Soldon — Wikimedia Commons (CC BY 2.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Avenida_Beira_Mar_(Florian%C3%B3polis)_(3422587900).jpg",
      "kind": "foto"
    }
  ]
};
