// ── NATAL — PASSEIOS NOVOS (coleta de 15/12/2026, decisões de Adelci) ──────
// Fecha duas lacunas apontadas pelo comparativo de curadoria com o Viaje
// na Viagem (14/12/2026): Natal só tinha 3 passeios no catálogo — o buggy
// da Luck (sob consulta), o bate-volta a Maracajaú e o Forte dos Reis
// Magos. Base: coleta_passeios_buggy_catamara_jacare_2026-12-15.md
// (conferida e decidida por Adelci em 15/12/2026).
// NÃO é carga de destino novo nem entra no merge do SEED: quem insere é a
// passagem guardada backfillNatalPasseiosV1 em actions.ts (marcador
// "natal_passeios_v1"), INSERT-only com dedupe por (destino, nome
// normalizado) — nada do que já está no ar é tocado ou sobrescrito.
// Decisões de Adelci (15/12/2026), aplicadas exatamente:
// - Buggy da Marazul Receptivo entra SOB CONSULTA (preco null): NÃO se
//   publica o "a partir de R$ 150" do site da operadora nem a referência
//   de R$ 200–220 de guia — a tarifa é cotada no contato.
// - Auto do Potengi entra COM o preço de R$ 90/pessoa, de fonte
//   secundária ROTULADA na ficha (guia Explora Brasil citando o site da
//   operadora, out/2026) — Adelci aprovou publicar assim.
// - Jacaré (João Pessoa): NENHUMA alteração nesta carga — as fichas
//   atuais (Caribe Mar Azul e combo Paraíba Travel) ficam como estão.

import type { SeedTour } from "./seed";

export const NAT_PASSEIOS_TOURS: SeedTour[] = [
  {
    nome: "Buggy compartilhado pelo litoral norte (Genipabu) — Marazul",
    tipo: "Buggy · Natal",
    descricao: "O roteiro clássico do litoral norte em buggy compartilhado (até 4 passageiros): Redinha, Santa Rita, Genipabu, Barra do Rio, Graçandu, Pitangui e Jacumã, com os parques de dunas de Genipabu, Pitangui e Jacumã e banho nas três lagoas — no formato 'com emoção' ou 'sem emoção'.",
    preco: null,
    precoTipo: "pessoa",
    duracao: "Cerca de 7 horas",
    horarioSaida: "Busca nos hotéis de Ponta Negra, Via Costeira e praias do centro; horário exato confirmado na reserva",
    inclui: "Buggy compartilhado com bugueiro credenciado e busca em hotéis selecionados. NÃO inclui travessia de balsa + entrada das dunas (R$ 30/pessoa, referência do anúncio da própria operadora), refeições, Aquário Natal nem atividades nas lagoas (aerobunda, esquibunda e kamikaze pagos no local)",
    operadora: "Marazul Receptivo",
    site: "https://marazulreceptivo.com.br",
    tel: "(84) 3219-2221",
    voucher: "AXIS-MARAZUL",
    rExt: 4.9,
    nAval: null,
    fonteNota: "4,9/5 atribuído à operadora por guia especializado (Mala de Aventuras, dez/2026); contagem de avaliações a confirmar",
    pq: "Preço SOB CONSULTA (decisão do proprietário, 15/12/2026): a tarifa é cotada no contato com a operadora — central de reservas (84) 99608-8000 e reservas@marazulreceptivo.com.br (endereço: R. Vereador Manoel Sátiro, 75, Lj 1, Ponta Negra).",
    fonte: "Site oficial da operadora (marazulreceptivo.com.br), consultado em 15/12/2026; preço sob consulta por decisão do proprietário (15/12/2026)",
    fonteUrl: "https://marazulreceptivo.com.br/blog/o-que-fazer-em-natal/",
  },
  {
    nome: "Auto do Potengi — catamarã com espetáculo no pôr do sol (Redinha)",
    tipo: "Catamarã e espetáculo · Natal",
    descricao: "Catamarã de dois pavimentos que navega pelo rio Potengi no fim da tarde com espetáculo de teatro musical sobre a fundação de Natal — personagens, música e humor, passando pela Ponte Newton Navarro e pelo Forte dos Reis Magos, com forró no encerramento e o pôr do sol sobre o rio.",
    preco: 90,
    precoTipo: "pessoa",
    duracao: "Cerca de 1h30 de navegação",
    horarioSaida: "Quintas e domingos, às 16h; embarque na Redinha (R. Francisco Ivo, Natal/RN) — chegar com antecedência; reserva antecipada recomendada",
    inclui: "Navegação de catamarã com o espetáculo musical/teatral a bordo. Transporte até a Redinha NÃO incluído na venda avulsa (receptivos vendem combos com city tour/Genipabu e traslado)",
    operadora: "Auto do Potengi (produção do espetáculo — razão social a confirmar)",
    site: null,
    tel: "(84) 3224-2177",
    voucher: "AXIS-AUTO-DO-POTENGI",
    rExt: 5.0,
    nAval: 132,
    fonteNota: "Google 5,0/5 em 132 avaliações (ficha da atração, consultada em 15/12/2026)",
    pq: "PREÇO DE FONTE SECUNDÁRIA: R$ 90/pessoa publicado pelo guia Explora Brasil citando o site da operadora (out/2026) — NÃO localizamos site oficial de vendas do espetáculo nesta coleta; hoje a venda acontece via receptivos de Natal (ex.: Noz Tour, nos combos City Tour + Auto do Potengi às quintas e Genipabu + Auto do Potengi). DIAS DIVERGENTES nas fontes: quintas e domingos (guia) × só quintas no compartilhado da Noz Tour. Confirmar tarifa, dias e canal direto com a produção (tel. (84) 3224-2177) antes de vender.",
    fonte: "Explora Brasil — Guia de Natal (preços conferidos em out/2026 em sites de operadores); Noz Tour (site oficial); ficha da atração no Google (endereço, telefone e nota) — coleta de 15/12/2026",
    fonteUrl: "https://explorabrasil.com.br/guia-natal/",
  },
];
