// ── JOÃO PESSOA — FICHA GRÁTIS DA MARGEM DO JACARÉ (coleta 15/12/2026) ──
// A opção que faltava no pôr do sol do Jacaré: o mesmo espetáculo SEM
// embarcar, de graça, do Parque Turístico do Jacaré (revitalizado em
// 2024) + feirinha — ao lado dos catamarãs pagos que já estão no
// catálogo (Caribe Mar Azul e combo Paraíba Travel, que esta carga NÃO
// toca). Base: coleta_passeios_buggy_catamara_jacare_2026-12-15.md
// (FICHA NOVA 3), aprovada por Adelci em 15/12/2026.
// NÃO é carga de destino novo nem entra no merge do SEED: quem insere
// é a passagem guardada backfillJacareMargemV1 em actions.ts (marcador
// "jacare_margem_v1"), INSERT-only com dedupe por (destino, nome
// normalizado) — nada do que já está no ar é tocado ou sobrescrito.
// preco 0 = GRÁTIS, na mesma representação das demais fichas gratuitas
// do catálogo (preco: 0, precoTipo: "entrada" — museus, parques e
// espaços públicos de seed-ac/al/am/ap/ce): entra nos totais como
// R$ 0 e o fechamento da pesquisa exibe "grátis" quando ela é o
// passeio incluído; NÃO é "sob consulta" (isso é preco null).

import type { SeedTour } from "./seed";

export const JPA_JACARE_MARGEM_TOURS: SeedTour[] = [
  {
    nome: "Pôr do sol do Jacaré da margem — Parque Turístico do Jacaré e feirinha (grátis)",
    tipo: "Pôr do sol e feirinha · Cabedelo / João Pessoa",
    descricao: "O mesmo espetáculo sem embarcar: do calçadão e do deck do Parque Turístico do Jacaré (revitalizado em 2024), com a feirinha de artesanato, lojinhas, cafés e bares da orla fluvial — Jurandy do Sax toca o Bolero de Ravel na canoa, em frente à margem, e às 18h apresenta a Ave Maria no palco da orla.",
    preco: 0,
    precoTipo: "entrada",
    duracao: "Livre — chegar entre 16h e 16h30 para pegar bom lugar; Jurandy começa ~17h e o pôr do sol é ~17h15–17h35 o ano todo",
    horarioSaida: "Sem embarque — Praia do Jacaré, Cabedelo (Estrada Pôr do Sol do Jacaré), ~13 km de Tambaú; ir de carro ou aplicativo pela BR-230 (20–25 min)",
    inclui: "Acesso gratuito ao parque, ao calçadão e à feirinha de artesanato. Consumo em bares e restaurantes e o passeio de catamarã são à parte",
    operadora: "Espaço público — Parque Turístico do Jacaré (Cabedelo)",
    site: null,
    voucher: null,
    pq: "Opção gratuita confirmada pelos guias Melhores Destinos e Explora Brasil (coleta de 15/12/2026). Bares da orla podem cobrar couvert/consumação — a confirmar no local. Quem quer o Jurandy de perto e a animação a bordo vai de catamarã (ver a ficha da Caribe Mar Azul); da margem, vê-se e ouve-se o espetáculo inteiro sem gastar nada.",
    fonte: "Melhores Destinos — Pôr do sol na Praia do Jacaré; Explora Brasil — Praia do Jacaré Sunset Guide (consultados em 15/12/2026)",
    fonteUrl: "https://guia.melhoresdestinos.com.br/por-do-sol-na-praia-do-jacare-joao-pessoa.html",
  },
];
