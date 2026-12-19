// ── NATAL — PASSEIOS DE CEARÁ-MIRIM (19/12/2026) ─────────────────────────
// 2 fichas novas no destino JÁ EXISTENTE `nat`, inseridas pela
// passagem guardada backfillNatalCearaMirimV1 em actions.ts
// (marcador "natal_cearamirim_v1"), INSERT-only com dedupe por nome
// normalizado — o precedente é o backfillNatalPasseiosV1
// (seed-nat-passeios.ts). Nasceu do PED-AXIS-0014 (visitante digitou
// "Trem Ceará-Mirim", 17/12/2026) e da conferência
// conferencia-caico-cearamirim-2026-12-18.md: Adelci aprovou em
// 19/12/2026 as DUAS fichas como passeios de Natal, com a Rota dos
// Engenhos como ficha PRÓPRIA "sob consulta" (decisão: manter ficha
// própria — NÃO fundir na ficha do Trem, embora o trem percorra
// parte do mesmo roteiro).
// Base: ~/workspace/axis-travel/dados_rn/base_natal_passeios_cearamirim.md
// (coleta 18/12/2026, peças oficiais da operadora e imprensa regional).
// Regras da carga:
// - preço SÓ onde publicado, com fonte e data: o Trem tem preço
//   publicado nas peças oficiais (R$ 139 Pix/dinheiro · R$ 149 cartão
//   em até 3×; criança de até 10 anos paga meia); a Rota dos
//   Engenhos NÃO tem preço publicado localizado → "sob consulta"
//   (campo numérico ausente, com a explicação no pq);
// - operadora Barão Turismo e Eventos, SEM site oficial (só
//   Facebook/Instagram) — o canal das fichas é o WhatsApp
//   (84) 99156-9060, rotulado nas peças oficiais da operadora;
// - nenhuma nota externa com contagem de avaliações localizada
//   (a operadora não tem ficha no Google Places) → fonteNota "em
//   coleta", sem nota (precedente das fichas sem volume do
//   seed-nat-passeios.ts);
// - o voucher sugerido na conferência (AXIS-BARAO) NÃO foi aprovado
//   e NÃO entra nas fichas — comissão/parceria nunca aparecem ao
//   cliente e voucher não significa parceria;
// - NENHUMA foto nesta carga (mediaJson vazio) — as imagens reais
//   indicadas na base (álbum oficial do trem com os engenhos, fotos
//   oficiais das edições) entram em onda de fotos própria;
// - "Roteiro dos Engenhos" (nome com que a operadora intitula o
//   produto) é a MESMA família do Trem — NÃO é terceira ficha; a
//   ficha própria aprovada é a "Rota dos Engenhos de Ceará-Mirim".

import type { SeedTour } from "./seed";

export const NAT_CEARAMIRIM_TOURS: SeedTour[] = [
  {
    nome: "Trem com Engenho Ceará-Mirim",
    tipo: "Trem turístico e roteiro dos engenhos · bate-volta de Natal",
    descricao: "O bate-volta de trem mais diferente de Natal: embarque no VLT (trem urbano) Natal→Ceará-Mirim e um dia de vale dos engenhos — Mercado Público de Ceará-Mirim, city tour dos engenhos, Engenho Verde Nasce com degustação e almoço em fazenda com piscinas. Produto de edições numeradas da Barão Turismo: a 108ª foi em 05/12/2026 e a 109ª está marcada para 09/01/2027.",
    preco: 139,
    precoTipo: "pessoa",
    duracao: "Dia inteiro",
    inclui: "Passagem de trem (VLT) Natal–Ceará-Mirim, visita ao Mercado Público de Ceará-Mirim, city tour dos engenhos, Engenho Verde Nasce com degustação e almoço em fazenda com piscinas. Criança de até 10 anos paga meia.",
    operadora: "Barão Turismo e Eventos",
    whats: "(84) 99156-9060",
    fonteNota: "nenhuma nota externa com contagem de avaliações localizada nesta coleta (18/12/2026) — a operadora não tem ficha no Google Places; a ficha entra 'em coleta' de reputação, sem nota.",
    pq: "R$ 139 por pessoa no Pix/dinheiro ou R$ 149 no cartão (em até 3×), preços publicados nas peças oficiais da operadora para as edições de 05/12/2026 e 09/01/2027 (consultadas em 18/12/2026); criança de até 10 anos paga meia. A operadora NÃO tem site oficial — só Facebook/Instagram (@baraoturismorn e @roteirodosengenhosrn); o canal desta ficha é o WhatsApp (84) 99156-9060, rotulado nas peças oficiais. É o único passeio de Natal que troca a praia pelo interior açucareiro: o vale do Ceará-Mirim em modo trem + engenho.",
    fonte: "Peças oficiais da operadora Barão Turismo e Eventos (Facebook/Instagram @baraoturismorn e @roteirodosengenhosrn) e imprensa regional (Folha do RN), consultadas em 18/12/2026",
  },
  {
    nome: "Rota dos Engenhos de Ceará-Mirim",
    tipo: "Roteiro histórico guiado · bate-volta de Natal",
    descricao: "O roteiro-patrimônio oficial de Ceará-Mirim: Engenho Verde Nasce, Engenho São Leopoldo, Engenho Mucuripe, Museu Nilo Pereira, Mercado do Café, Solar dos Antunes e a Matriz — a história do ciclo da cana-de-açúcar no vale do Ceará-Mirim, em tour guiado sob agendamento com a Barão Turismo.",
    operadora: "Barão Turismo e Eventos",
    whats: "(84) 99156-9060",
    fonteNota: "nenhuma nota externa com contagem de avaliações localizada nesta coleta (18/12/2026) — a operadora não tem ficha no Google Places; a ficha entra 'em coleta' de reputação, sem nota.",
    pq: "sob consulta: nenhum preço publicado localizado nesta coleta (18/12/2026) — o roteiro é vendido como tour guiado sob agendamento (há registro de tour completo em 30/12/2024). NÃO é um segundo produto de prateleira da operadora: é o roteiro-patrimônio oficial do município, e o Trem com Engenho Ceará-Mirim percorre parte dele; a ficha própria existe porque é o termo que o visitante busca (PED-AXIS-0014) — decisão do proprietário em 19/12/2026. Canal da ficha: WhatsApp da operadora, (84) 99156-9060.",
    fonte: "Peças oficiais da operadora Barão Turismo e Eventos e blog 'O Barão de Ceará-Mirim' (perfil oficial), consultados em 18/12/2026",
  },
];
