// ── ICAPUÍ (CE) — DESTINO NOVO (15/12/2026) ─────────────────────────────────
// Base: ~/workspace/axis-travel/dados_ce/base_icapi.md (consulta
// 15/12/2026), coletada e conferida; carga aprovada por Adelci em
// 15/12/2026 ("pode subir todos eles… se tiver WhatsApp, qualquer
// outra coisa do contato pode publicar"). Destino novo `ica`, micro
// `ce-icapui`. Quem insere no banco vivo é a passagem guardada
// loadMossoroIcapuiV1 em actions.ts (marcador "mossoro_icapui_v1"),
// INSERT-only com dedupe por (destino, nome normalizado), reusando o
// inserter genérico das cargas Argentina/Uruguai; este módulo também
// entra no merge do SEED (banco fresco).
// Regras da coleta (as mesmas das cargas recentes):
// - preço SÓ onde publicado em fonte da casa/motor oficial: nesta
//   coleta, SÓ a âncora tem diária de motor oficial (Omnibees);
//   snapshots de agregador (KAYAK/Hotéis.com/Planet of Hotels) NÃO
//   entram como preço — ficam registrados no texto da ficha como
//   snapshot datado e a casa entra "sob consulta";
// - nota externa primária = a de MAIOR VOLUME de avaliações, com as
//   demais registradas na ficha (fonteNota/pq), lado a lado, sem
//   média e sem escolha silenciosa; hotéis em escala 0–10 (fontes
//   0–5 convertidas ×2 com a conversão DECLARADA no fonteNota);
//   restaurantes e passeios em rExt na escala original 0–5, só com
//   nº de avaliações;
// - WhatsApp SÓ quando a fonte da própria casa rotula o número como
//   WhatsApp: nesta coleta, só o Refúgio Canaã (número exibido como
//   WhatsApp no material do perfil oficial da casa). Os números que
//   guias de terceiros rotulam como WhatsApp da Casa do Mar NÃO
//   entraram — o site oficial não confirmou nenhum nesta coleta;
// - canal de reserva direta: o motor Omnibees da Casa do Mar foi LIDO
//   e confirmado nesta coleta (URL exata retornada pela busca e
//   aberta em 15/12/2026); o site oficial da casa não teve texto
//   extraível nas tentativas de leitura (coleta e carga), portanto o
//   href do botão "Reservar" da home oficial NÃO foi visto
//   diretamente — a gravação do motor nesta carga tem autorização
//   expressa de Adelci (15/12/2026) e a confirmação visual do href
//   fica registrada como pendência (ICA_PENDENCIAS nº 1). Nenhuma URL
//   foi montada;
// - NENHUMA casa desta carga tem fator de parceiro (nem campo, nem
//   menção): o fator é exclusivo da Bugaendrus (decisão de Adelci,
//   15/12/2026);
// - cardápios: a base NÃO coletou nenhum cardápio com preços —
//   ICA_MENUS fica vazio de propósito.
// Parâmetros do destino (declarados, NÃO são preços ao cliente):
// - hotelDia R$ 290 = MEDIANA DECLARADA dos snapshots "a partir de"
//   coletados em 15/12/2026 (Lyttos ~R$ 214; Tremembé ~R$ 226;
//   Panulirus ~R$ 253; Canaã ~R$ 290; âncora Omnibees R$ 320,06; Amor
//   a Mar ~R$ 368; Oh! Linda ~R$ 404), no precedente de Baía Formosa.
//   Ressalva da base: só a âncora tem preço de motor oficial; os
//   demais são snapshots de agregadores para datas próximas —
//   validar antes de usar o parâmetro em total público.
// - alimDia R$ 120 = PARÂMETRO no precedente das cargas sem cardápio
//   publicado (AM/AP e RN Litoral Sul) — nenhum cardápio com preços
//   foi lido nesta coleta (a base registra alimDia como pendência de
//   coleta, não como estimativa de preço).
// - nota do destino 8,9 = MÉDIA das notas (0–10) das 10 hospedagens
//   avaliadas da ficha (convenção Argentina/RN Sul): Casa do Mar 8,6 ·
//   Oh! Linda 9,4 · Pousada Tremembé 8,9 · Beija-Flor 8,8 · Encanto Há
//   9,2 · Refúgio Canaã 8,6 · Casa Mar & Céu 9,2 · Lyttos 8,8 · Amor a
//   Mar 8,8 · Panulirus 9,1 → soma 89,4 ÷ 10 = 8,94.
// - taxas zeradas: NENHUMA taxa de turismo/preservação cobrada do
//   visitante foi localizada em fonte oficial nesta coleta (APAs
//   municipais e estadual existem, sem cobrança de ingresso).
// - road de Natal: a base registra DUAS rotas reais (BR-304 pelo
//   interior, 346 km/4h24 × Costa Branca litorânea com balsa,
//   ~240 km) e recomenda a BR-304 como rota-modelo (única 100%
//   asfaltada e sem balsa) até decisão do proprietário — o
//   parâmetro usa a BR-304 e a divergência fica registrada.
// - `snap` AUSENTE de propósito: nenhuma tarifa de voo da origem
//   Fortaleza (FOR) foi lida nesta coleta; os fatos de acesso aéreo
//   (FOR principal; Aracati/ARX alternativo) ficam no snapNote.

import type { SeedDest, SeedEstab, SeedHotel, SeedMedia, SeedMenuItem, SeedTour } from "./seed";

export const ICA_DESTINATIONS: SeedDest[] = [
  {
    id: "ica",
    nome: "Icapuí (CE)",
    micro: "ce-icapui",
    lat: -4.71278,
    lon: -37.355,
    busca: "Icapuí",
    hotelDia: 290,
    alimDia: 120,
    taxaFixa: 0,
    taxaDia: 0,
    taxaUnica: 0,
    vooBase: null,
    vooKm: null,
    road: {
      for: { km: 202, h: 3 },
      nat: { km: 346, h: 4.4 },
    },
    pop: 0.021433,
    desloc: 3,
    nota: 8.9,
    fit: { descanso: 0.9, praia: 0.95, gastronomia: 0.75, cultura: 0.55, aventura: 0.6, hotel: 0.45, regiao: 0.7 },
    transferH: 0,
    snapNote: "Base real coletada em 15/12/2026 (site oficial e motor Omnibees da casa-âncora, Places, TripAdvisor, Booking/Expedia via agregadores, Prefeitura de Icapuí, IBGE) — Icapuí, município mais oriental do Ceará (21.433 hab., Censo 2022 IBGE; divergência menor registrada: uma fonte secundária cita 21.361 para o mesmo Censo), ~64–65 km de litoral e 16 praias, 'terra da lagosta' (pesca artesanal e Festival da Lagosta) e turismo de base comunitária (Rede Tucum). 10 hospedagens (só a âncora com diária de motor oficial), 9 restaurantes (NENHUM com preço publicado — todos sob consulta) e 8 passeios/atrações (2 gratuitos; os de barco/buggy sob consulta, sem operadora local com tabela publicada). PARÂMETROS DO MODELO (não são preços publicados): hotelDia R$ 290 = mediana DECLARADA dos snapshots 'a partir de' da base (precedente Baía Formosa) — só a âncora tem preço de motor oficial, validar antes de usar em total público; alimDia R$ 120 = parâmetro das cargas sem cardápio publicado (AM/AP, RN Sul). FATOS TRAVADOS: NENHUMA taxa de turismo/preservação ao visitante localizada em fonte oficial — taxas zeradas. A Praia de Ponta Grossa já aparecia no app como parada do passeio de buggy 'Rota das Falésias' de Canoa Quebrada — com a criação de Icapuí, a praia é atração DESTE destino e a ficha do passeio de Canoa deve ser revisada para não duplicar a praia como atração de dois destinos sem regra (pendência registrada). Distância de Natal DIVERGE por rota: 346 km/4h24 pela BR-304 (rota-modelo gravada: 100% asfaltada, sem balsa) × ~240 km pela Costa Branca com balsa Grossos/Tibau — registradas sem fundir. Fortaleza: 202 km/~3h pela CE-040 + BR-304 + CE-261 (Prefeitura). Aeroporto principal: Fortaleza (FOR); alternativa regional: Aracati (ARX), a ~60 km — desde 01/10/2026 a Azul opera Confins–Aracati (triangular com Fortaleza) às quintas e domingos; só 2 frequências/semana. transferH: nenhum serviço tabelado localizado — registrado como pendência, não estimado. Melhor época: agosto a novembro (seco + vento + lagosta até nov); chuvas concentradas em fev–mai; ventos de kite jul–dez. DEFESO DA LAGOSTA: captura proibida de 1º de novembro a 30 de abril (temporada de pesca jun–nov) — pratos de lagosta fora da temporada dependem de estoque/origem, confirmar com cada casa. As praias de Tremembé, Redonda e Ponta Grossa ficam a 7–19 km da sede (coordenadas do destino são as da sede).",
  },
];

// ── HOSPEDAGENS (10) ─────────────────────────────────────────────────────────
export const ICA_HOTELS: Record<string, SeedHotel[]> = {
  ica: [
    {
      nome: "Hotel Casa do Mar",
      tipo: "hotel / beach resort · Praia de Tremembé (beach club, 2 piscinas — 1 de borda infinita —, 3 jacuzzis, restaurante e spa)",
      diaria: 320.06,
      nota: 8.39,
      aval: 1286,
      fonteNota: "Booking 8,6/10 · 830 avaliações (via Planet of Hotels, atualizado 02/11/2026) — fonte primária por decisão da conferência (maior volume de fonte única identificada). Divergências registradas: TripAdvisor 3,5/5 · 185 avaliações (→ 7,0/10); Places/Google 4,8/5 · 21 avaliações (→ 9,6/10, amostra pequena); Expedia/Hotéis.com 8,6/10 · 248–253 avaliações; trivago tRI 8,3/10 · ~2.590 pontuações agregadas; agregações da mesma base Booking sobem a ~1.331–1.335 avaliações (KAYAK/momondo) — a contagem varia por recorte/data de cada agregador. Lado a lado, sem média. ‖ Nota integrada (régua de 15/12/2026): Booking 8,6·830 + TripAdvisor 7·185 + Expedia 8,6·250 + Google 9,6·21 = 8,39 · 1.286 avaliações.",
      reserva: "https://book.omnibees.com/chain/4288/hotel/7615",
      tel: "+55 88 98171-1952",
      email: "reservas@hotelcasadomar.com.br",
      site: "https://www.hotelcasadomar.com.br/",
      endereco: "Rodovia CE-261, 3597, Praia de Tremembé, Icapuí/CE, 62810-000",
      lat: -4.733236,
      lon: -37.293912,
      pq: "A única hospedagem estruturada de Tremembé — piscina, restaurante e beach club para o viajante que quer Icapuí sem abrir mão de hotel completo. Estrutura (motor Omnibees, lido em 15/12/2026): check-in 15h / check-out 12h, café 7h–10h, recepção 6h–22h, acesso direto à praia. Porte DIVERGENTE: 46 aptos (material da casa) × 44 acomodações (KAYAK/Traveloka) — registrado sem escolha. DIÁRIA publicada: a partir de R$ 320,06/noite no motor oficial Omnibees (lido em 15/12/2026; impostos e taxas não inclusos); snapshot de agregador no mesmo período: a partir de R$ 310 (KAYAK) — não usado como preço oficial. CANAL DIRETO: o motor gravado é o Omnibees LIDO nesta coleta (URL exata, com 'Diárias a partir de R$ 320,06'); o site oficial não teve texto extraível nas tentativas de leitura (coleta e carga), portanto o href do botão 'Reservar' da home oficial NÃO foi visto diretamente — confirmação visual pendente (pendência nº 1), com a gravação autorizada expressamente por Adelci em 15/12/2026. TELEFONES divergentes registrados: (88) 3432-4149 (fichas de viagem/KAYAK) × +55 88 98171-1952 (Places — o da ficha); o telefone exibido no rodapé do motor Omnibees (+84 3422-1218) é provável central da rede/motor e NÃO foi usado como telefone da casa; um agregador exibe ainda +55 84 98846-9545 (DDD incompatível com a região — provável erro da base agregadora, não usado). WhatsApp NÃO confirmado com rótulo no site oficial nesta coleta: guias de terceiros rotulam ora o 98171-1952, ora o 3432-4149 como WhatsApp, sem confirmação oficial — por isso nenhum número entra como WhatsApp. E-mail de reservas via ficha viajando.com.br (15/12/2026) — confirmar no site oficial."
    },
    {
      nome: "Oh! Linda Pousada",
      tipo: "pousada de chalés (10 quartos/chalés) no topo da falésia · 35.000 m², 3 mirantes, piscina e restaurante de frutos do mar · Praia da Redonda",
      nota: 9.4,
      aval: 772,
      fonteNota: "Booking 9,4/10 · 772 avaliações (via ficha lemeshotel, coleta 15/12/2026). Registro da mesma família de base: momondo 9,4/10 · 167 avaliações verificadas — contagens distintas por recorte, registradas as duas; a ficha usa a de maior volume.",
      tel: "+55 88 99307-3771",
      site: "http://www.ohlindapousada.com.br/",
      endereco: "Rua da Serra, 100, Praia da Redonda, Icapuí/CE, 62810-000",
      pq: "sob consulta para publicação: a diária localizada é SNAPSHOT de agregador (a partir de R$ 404, KAYAK, qui 17/12/2026) — não é preço oficial publicado. O mirante clássico da Redonda: chalé privativo, piscina e o pôr do sol do alto da falésia. Telefone DIVERGENTE registrado: +55 88 99307-3771 (KAYAK/momondo — o da ficha) × (88) 3432-3025 (ficha viajando) — confirmar com a casa. WhatsApp não localizado com rótulo em fonte oficial nesta coleta. Coordenadas não encontradas via Places nesta coleta."
    },
    {
      nome: "Pousada e Restaurante Tremembé",
      tipo: "pousada familiar pé na areia com restaurante · Praia de Tremembé",
      nota: 8.9,
      aval: 412,
      fonteNota: "trivago tRI 8,9/10 · 412 pontuações (coleta 15/12/2026). Registro de amostra pequena: Priceline 8,7/10 · 12 reviews. Uma ficha de agregador cita média 4,6★ em 'mais de 235 opiniões' sem plataforma nomeada — NÃO usada como nota. A ficha usa o trivago pelo maior volume.",
      endereco: "Praia de Tremembé, 16, Icapuí/CE, 62810-000",
      pq: "sob consulta para publicação: as diárias localizadas são SNAPSHOTS de agregador (a partir de ~R$ 226, trivago; preço médio R$ 240, Planet of Hotels, atualizado 07/12/2026) — não são preço oficial. Pé na areia simples e bem avaliada em Tremembé, com restaurante próprio — o contraponto familiar à âncora. Divergência menor de endereço: a ficha lemeshotel traz 'Beira Mar, 6'. Telefone, site e WhatsApp não encontrados em fonte oficial nesta coleta; coordenadas não encontradas via Places."
    },
    {
      nome: "Pousada Beija-Flor",
      tipo: "pousada de chalés · pet friendly, a ~300 m da praia · Praia da Redonda",
      nota: 8.8,
      aval: 287,
      fonteNota: "Agregador (lemeshotel) 8,8/10 · 287 reviews (coleta 15/12/2026). Divergência registrada: KAYAK 9,0/10 · 38 avaliações verificadas — bases distintas, lado a lado; a ficha usa a de maior volume.",
      tel: "+55 88 99460-4718",
      endereco: "Rua da Serra, 555, Praia da Redonda, Icapuí/CE, 62810-000",
      pq: "sob consulta (agregadores em US$/€, sem tarifa oficial em R$ lida nesta coleta, 15/12/2026). Chalés com vista na serra da Redonda para quem viaja com pet e quer ficar perto de tudo a pé. Divergências registradas: telefone +55 88 99460-4718 (lemeshotel — o da ficha) × +55 88 99211-4922 (KAYAK/momondo); endereço Rua da Serra, 555 × 'Serra de Redonda, s/n' (KAYAK); quartos 8 × 12 entre fichas. Site oficial não encontrado nesta coleta; WhatsApp não localizado com rótulo; coordenadas não encontradas via Places."
    },
    {
      nome: "Pousada Encanto Há",
      tipo: "pousada (8 apartamentos) · deck panorâmico com piscina e acesso privativo à praia por escadaria · Praia da Redonda",
      nota: 9.2,
      aval: 229,
      fonteNota: "trivago tRI 9,2/10 · 229 pontuações (coleta 15/12/2026). Divergência registrada: TripAdvisor 4,4/5 · 43 avaliações (→ 8,8/10) — lado a lado, sem média; a ficha usa o trivago pelo maior volume.",
      tel: "+55 85 98671-4599",
      endereco: "Rua da Serra da Redonda, s/n, Praia da Redonda, Icapuí/CE, 62810-000",
      lat: -4.653301,
      lon: -37.464766,
      pq: "sob consulta (snapshot antigo de R$ 130 em base secundária descartado por data, 15/12/2026). Pequena, colorida e com a vista mais fotografada da Redonda — pousada de charme para casal. O telefone do Places tem DDD 85 num município de DDD 88 — registrado como está na fonte (pode ser número real de Fortaleza ou erro de cadastro; não 'corrigir' sem a casa). Site oficial não encontrado nesta coleta (Places sem link de site); WhatsApp não localizado com rótulo (o perfil da casa no Instagram responde preços pelo WhatsApp da bio, sem número exposto no texto coletado)."
    },
    {
      nome: "Pousada Refúgio Canaã",
      tipo: "pousada e restaurante pé na areia · piscinas, quartos duplos/triplos familiares · Praia de Ponta Grossa (Canaã Tur)",
      nota: 8.6,
      aval: 448,
      fonteNota: "trivago tRI 8,6/10 · 448 pontuações (coleta 15/12/2026). Divergência FORTE registrada: Planet of Hotels 7,5/10 · 18 avaliações (recorte Booking pequeno) — lado a lado, sem média; a ficha usa o trivago pelo maior volume.",
      whats: "+55 88 99244-1676",
      endereco: "Rua da Praia, Ponta Grossa, Icapuí/CE, 62810-000",
      pq: "sob consulta para publicação: a diária localizada é preço médio de agregador (R$ 290, Planet of Hotels, atualizado 07/12/2026) — snapshot, não tarifa oficial. A base de Ponta Grossa: dormir, almoçar e sair de barco/buggy com a mesma família anfitriã. WhatsApp: (88) 99244-1676 é exibido como WhatsApp no material da PRÓPRIA casa (perfil oficial @refugiocanaapontagrossa, 2025–2026) — é a única hospedagem desta coleta com número rotulado como WhatsApp em fonte da própria casa; por ser mídia social (não site oficial), a confirmação segue registrada como pendência. Divergência de localidade: parte das fichas de agregador situa a casa em 'Retiro Grande' (vila vizinha) — o endereço da ficha é Ponta Grossa, com a variante registrada. Site oficial não encontrado nesta coleta; coordenadas não encontradas via Places."
    },
    {
      nome: "Pousada Casa Mar & Céu",
      tipo: "pousada de charme no alto da falésia · lounge bar e restaurante, vista para Peroba/Redonda · Praia de Peroba",
      nota: 9.2,
      aval: 48,
      fonteNota: "TripAdvisor 4,6/5 · 48 avaliações → conversão ×2 = 9,2/10 declarada (coleta 15/12/2026) — nº 1 de 8 pousadas de Icapuí na plataforma.",
      tel: "+55 88 99471-6991",
      endereco: "Falésia de Peroba, Praia de Peroba, Icapuí/CE, 62810-000",
      lat: -4.655076,
      lon: -37.457696,
      pq: "sob consulta (nenhuma diária oficial lida nesta coleta, 15/12/2026). A pousada boutique da falésia de Peroba — poucas unidades, vista grande e cozinha elogiada. O 'site' do Places é uma página Canva da casa — não tratada como site oficial estruturado. WhatsApp não localizado com rótulo nesta coleta."
    },
    {
      nome: "Lyttos Bungalows",
      tipo: "bangalôs/hotel (24 acomodações) · 2 piscinas + infantil, restaurante/cafeteria, entre Peroba e Picos · Praia de Picos",
      nota: 8.8,
      aval: 66,
      fonteNota: "Expedia/Hotéis.com 8,8/10 · 66 avaliações verificadas (coleta 15/12/2026; recorte Traveloka igual: 8,8/66). Divergência de contagem registrada: listagem Expedia de quartos vizinhos cita 9,0/10 · 705 avaliações para a propriedade em outra página — a ficha usa as 66 verificadas, leitura conservadora.",
      endereco: "Serra de Picos, s/n, Praia de Picos, Icapuí/CE, 62810-000",
      pq: "sob consulta para publicação: a diária localizada é SNAPSHOT de agregador (a partir de R$ 214, Hotéis.com, 28–29/12/2026) — não é preço oficial. Bangalô com piscina e vista da Praia de Picos — estrutura de hotel com clima de pousada, entre Redonda e a sede. Check-in 14h–22h e recepção 6h–22h (Expedia/Hotéis.com). Único preço alimentar publicado do destino nesta coleta: café da manhã avulso R$ 30–66/pessoa (Expedia) — insuficiente para derivar parâmetro de alimentação. Telefone, site e WhatsApp não encontrados em fonte oficial nesta coleta; coordenadas não encontradas via Places."
    },
    {
      nome: "Pousada Amor a Mar",
      tipo: "pousada pé na areia com piscina, jardim, playground e restaurante · Praia de Barreiras",
      nota: 8.8,
      aval: 881,
      fonteNota: "trivago tRI 8,8/10 · 881 pontuações (coleta 15/12/2026). Divergências registradas (quatro leituras, lado a lado): TripAdvisor 4,3/5 · 15 avaliações (→ 8,6/10); KAYAK 8,5/10 · 271 avaliações verificadas; Google 4,5/5 · 83 avaliações (→ 9,0/10, via ficha de terceiros) — sem média; a ficha usa o trivago pelo maior volume.",
      endereco: "Rua Principal, s/n, Barreiras, Icapuí/CE, 62810-000",
      pq: "sob consulta para publicação: a diária localizada é SNAPSHOT de agregador (a partir de R$ 368, KAYAK, 21–22/12/2026) — não é preço oficial. Pé na areia em Barreiras com o restaurante elogiado pelo custo-benefício da orla central. RESSALVA registrada: avaliações citam mar em frente nem sempre próprio para banho (maré alta permanente) — confirmar antes de vender como praia de banho. Variante de endereço: 'Av. Beira Mar, s/n, Barreiras'. Telefone, site e WhatsApp não encontrados em fonte oficial nesta coleta; coordenadas não encontradas via Places."
    },
    {
      nome: "Chalés Panulirus",
      tipo: "chalés/apartamentos com cozinha (5 unidades) · terraço e jardim, a passos da praia · Praia da Redonda",
      nota: 9.1,
      aval: 74,
      fonteNota: "KAYAK 9,1/10 · 74 avaliações (coleta 15/12/2026). Registro: a Expedia exibe 8,6/10 para a casa, mas o nº de avaliações não foi exibido no trecho coletado — NÃO usado como nota isolada.",
      endereco: "Praia da Redonda, Icapuí/CE, 62810-000",
      pq: "sob consulta para publicação: a diária localizada é SNAPSHOT de agregador (a partir de R$ 253, KAYAK, 20/12/2026) — não é preço oficial. Cozinha própria e pé na areia na Redonda — a opção de estadia longa e de família que cozinha. Check-in 9h–21h e check-out até 13h (Expedia). Telefone, site e WhatsApp não encontrados em fonte oficial nesta coleta; coordenadas não encontradas via Places."
    },
  ],
};

// ── RESTAURANTES (9) ─────────────────────────────────────────────────────────
export const ICA_ESTABLISHMENTS: Record<string, SeedEstab[]> = {
  ica: [
    {
      nome: "Restaurante O Jangadeiro",
      tipo: "frutos do mar / brasileira · restaurante de praia · Praia da Redonda",
      fonteNota: "nenhuma nota com contagem de avaliações capturada nesta coleta (15/12/2026) — Places sem rating no resumo consultado; a ficha entra 'em coleta' de reputação, sem nota.",
      tel: "+55 85 98615-1882",
      site: "https://instagram.com/restauranteojangadeiro",
      endereco: "R. da Praia, Praia da Redonda, Icapuí/CE, 62810-000",
      lat: -4.652407,
      lon: -37.465151,
      horarioTxt: "Dom, Qui, Sex e Sáb · 8h–17h; Seg a Qua sem horário no Places",
      abreAlmoco: true,
      abreJantar: false,
      pq: "sob consulta (nenhum cardápio com preços foi lido nesta coleta, 15/12/2026). O almoço de frente para as jangadas da Redonda — peixe do dia sem sair da beira-mar. Prato de festival: consomê de lagosta (XIV Festival da Lagosta, Secult/CE, 2021). Horário PARCIALMENTE confirmado: seg–qua sem horário no Places — confirmar antes da carga seguinte; nos dias com horário, fecha às 17h (não entra em slot de jantar). O telefone do Places tem DDD 85, registrado como está na fonte. WhatsApp não localizado com rótulo nesta coleta."
    },
    {
      nome: "Barraca do Carlinhos",
      tipo: "frutos do mar · barraca de praia e bar · Praia da Redonda",
      rExt: 4.5,
      nAval: 11,
      fonteNota: "Places/Google 4,5/5 · apenas 11 avaliações (via busca, coleta 15/12/2026) — amostra pequena, registrada com o sinal. Restaurante mantém a escala original 0–5.",
      tel: "+55 88 99960-2711",
      endereco: "R. da Praia, Praia da Redonda, Icapuí/CE, 62810-000",
      lat: -4.650523,
      lon: -37.472533,
      horarioTxt: "Seg a Qui · 7h–18h; Sex a Dom · 7h–22h (Places)",
      abreAlmoco: true,
      abreJantar: true,
      pq: "sob consulta (preço histórico de imprensa — R$ 40 por lagosta em matéria antiga — DESCARTADO por data, 15/12/2026). A barraca clássica da Redonda para lagosta ao alho e óleo com os pés na areia (prato de festival: lagosta ao alho e óleo, Secult/CE, 2021). Jantar só de sexta a domingo (até 22h); seg–qui fecha às 18h. Telefone DIVERGENTE registrado: +55 88 99960-2711 (Places — o da ficha) × +55 85 99977-6997 (Restaurant Guru, DDD divergente). Site oficial não encontrado nesta coleta (Places aponta Facebook/Instagram do local); WhatsApp não localizado com rótulo."
    },
    {
      nome: "Barraca da Boneca",
      tipo: "frutos do mar · barraca de praia e bar · Praia da Redonda",
      fonteNota: "nenhuma nota com contagem de avaliações capturada nesta coleta (15/12/2026) — Places sem rating no resumo; citada como 'melhor restaurante' em avaliação TripAdvisor da Praia da Redonda (menção, não nota). A ficha entra 'em coleta' de reputação, sem nota.",
      tel: "+55 88 99258-8136",
      endereco: "Praia da Redonda, Icapuí/CE",
      lat: -4.649987,
      lon: -37.473557,
      horarioTxt: "Dom e Ter a Sáb · 9h–20h; Seg sem horário no Places",
      abreAlmoco: true,
      abreJantar: true,
      pq: "sob consulta (nenhum cardápio com preços foi lido nesta coleta, 15/12/2026). Barraca tradicional tocada pela família da Boneca — e a porta do passeio de barco aos peixinhos e ao peixe-boi (agendamento com o Janilo, a partir da barraca). Prato de festival: espetinho de lagosta (Secult/CE, 2021). Segunda-feira sem horário no Places — confirmar. WhatsApp não localizado com rótulo nesta coleta (o contato da casa é o telefone da ficha, sem rótulo confirmado)."
    },
    {
      nome: "Casa da Gil",
      tipo: "italiana e brasileira / frutos do mar · restaurante no alto da falésia com vista · Praia da Redonda",
      rExt: 4.0,
      nAval: 33,
      fonteNota: "TripAdvisor 4,0/5 · 33 avaliações (coleta 15/12/2026). Restaurante mantém a escala original 0–5.",
      endereco: "R. da Praia, 1488, Praia da Redonda, Icapuí/CE, 62810-990",
      pq: "sob consulta (nenhum cardápio com preços foi lido nesta coleta, 15/12/2026). O jantar com vista da Redonda: cozinha autoral de frutos do mar no topo da falésia (pratos citados: polvo grelhado, risoto de camarão com banana; prato de festival: linguine ao molho de lagosta, Secult/CE, 2021). HORÁRIO NÃO CONFIRMADO — três grades incompatíveis: TripAdvisor (dom 10h–22h, seg 10h–16h, ter–qua FECHADO, qui 10h–16h, sex–sáb 10h–22h) × guia Rota das Falésias (seg/qui/dom 10h–18h, sex–sáb 10h–22h, sem citar ter–qua) × dica Airbnb (seg–qui 10h–17h, sex–sáb 10h–22h): abreAlmoco/abreJantar ficam NULOS até confirmação com a casa — é o restaurante com maior risco de erro de turno do destino. Telefone, site e WhatsApp não encontrados nesta coleta; coordenadas não encontradas via Places (o guia Rota das Falésias situa a casa na CE-261)."
    },
    {
      nome: "Barraca Pantanal",
      tipo: "brasileira / frutos do mar · barraca de praia · Ponta Grossa",
      rExt: 4.6,
      nAval: 24,
      fonteNota: "TripAdvisor 4,6/5 · 24 avaliações (coleta 15/12/2026). Restaurante mantém a escala original 0–5.",
      tel: "+55 88 99233-4170",
      endereco: "Rua da Praia, s/n, Ponta Grossa, Icapuí/CE, 62810-990",
      pq: "sob consulta (nenhum cardápio com preços foi lido nesta coleta, 15/12/2026). A barraca de apoio de Ponta Grossa para almoçar entre a falésia e o banho de mar (prato de festival: Lagosta Pantanal, Secult/CE, 2021). Horário NÃO encontrado nesta coleta — abreAlmoco/abreJantar nulos até confirmação. Telefone via Wanderlog; o 'site' antigo (blogspot) é tratado como pista, não como site oficial. WhatsApp não localizado com rótulo; coordenadas não encontradas via Places."
    },
    {
      nome: "Restaurante Garfo com Letras",
      tipo: "frutos do mar, italiana e brasileira (também vegetariano/vegano) · ambiente familiar · Ponta Grossa",
      rExt: 5.0,
      nAval: 10,
      fonteNota: "TripAdvisor 5,0/5 · apenas 10 avaliações (coleta 15/12/2026) — amostra pequena, registrada com o sinal. Restaurante mantém a escala original 0–5.",
      tel: "+55 88 99254-4966",
      site: "https://instagram.com/garfocomletras",
      endereco: "Pv Ponta Grossa, Praia de Ponta Grossa, Icapuí/CE, 62810-000",
      lat: -4.633088,
      lon: -37.508479,
      horarioTxt: "Dom · 9h–21h; Seg a Qua · 9h–17h; Qui e Sex · 9h–21h; Sáb · 9h–22h (Places)",
      abreAlmoco: true,
      abreJantar: true,
      pq: "sob consulta (nenhum cardápio com preços foi lido nesta coleta, 15/12/2026). A mesa mais celebrada de Ponta Grossa: lagosta e massa artesanal a poucos passos da falésia (prato de festival: 'Lagosta o pescador' / lagosta ao molho quatro queijos, Secult/CE e Circuito 2020). Jantar dom e qui–sáb; seg–qua fecha às 17h. Telefone com divergência TRIPLA registrada: +55 88 99254-4966 (Places — o da ficha) × (88) 99290-4390 (TripAdvisor) × +55 88 99274-6766 (Wanderlog) — não escolher sem confirmar com a casa. WhatsApp não localizado com rótulo nesta coleta."
    },
    {
      nome: "Restaurante do Hotel Casa do Mar",
      tipo: "regional, massas, saladas e frutos do mar · restaurante do hotel-âncora · Praia de Tremembé",
      endereco: "Rodovia CE-261, 3597, Praia de Tremembé, Icapuí/CE, 62810-000",
      lat: -4.733236,
      lon: -37.293912,
      pq: "sob consulta (nenhum cardápio com preços foi lido nesta coleta, 15/12/2026). A mesa estruturada de Tremembé para quem está hospedado — ou de day use — sem sair do hotel. Contatos: os mesmos da ficha do Hotel Casa do Mar (ver hospedagens). Horário: café da manhã 7h–10h (motor Omnibees); almoço/jantar NÃO encontrados nesta coleta — abreAlmoco/abreJantar nulos até confirmação. Nota: a do hotel — NÃO há nota separada do restaurante nesta coleta, por isso a ficha entra sem rExt. Prato de festival: 'lagosta ao thermidor' (XIV Festival, 2021) × 'arroz de lagosta' (I Circuito, 2020) — eventos diferentes, nenhum dos dois é cardápio atual."
    },
    {
      nome: "Restaurante da Pousada Tremembé",
      tipo: "brasileira tradicional (brunch, almoço, jantar e coquetéis nas fichas de reserva) · Praia de Tremembé",
      endereco: "Praia de Tremembé, 16, Icapuí/CE, 62810-000",
      pq: "sob consulta (nenhum cardápio com preços foi lido nesta coleta, 15/12/2026). Cozinha caseira pé na areia em Tremembé, aberta no ritmo da pousada — confirmar atendimento a não hóspedes antes de vender. Prato de festival: lagosta no abacaxi (Secult/CE, 2021). Horário NÃO encontrado nesta coleta — abreAlmoco/abreJantar nulos até confirmação. Nota: a da pousada — sem nota separada do restaurante nesta coleta, por isso a ficha entra sem rExt. Telefone, site e WhatsApp não encontrados em fonte oficial nesta coleta; coordenadas não encontradas."
    },
    {
      nome: "Barraca do João Velho",
      tipo: "brasileira / frutos do mar · barraca de praia · Praia da Requenguela",
      rExt: 4.5,
      nAval: 51,
      fonteNota: "TripAdvisor 4,5/5 · 51 avaliações (via lista de restaurantes de Icapuí, dez/2026). Restaurante mantém a escala original 0–5.",
      endereco: "Praia da Requenguela, Icapuí/CE",
      pq: "sob consulta (nenhum cardápio com preços foi lido nesta coleta, 15/12/2026). A barraca da Requenguela para petiscar aratu e peixe frito depois do manguezal — quando a passarela reabrir, é o almoço do passeio (prato de festival: 'Lagosta costa do sol', Secult/CE, 2021). Horário NÃO encontrado nesta coleta — abreAlmoco/abreJantar nulos até confirmação. Telefone, site e WhatsApp não encontrados nesta coleta; coordenadas não encontradas."
    },
  ],
};

// ── PASSEIOS / ATRAÇÕES (8) ──────────────────────────────────────────────────
export const ICA_TOURS: Record<string, SeedTour[]> = {
  ica: [
    {
      nome: "Praia de Ponta Grossa e falésias coloridas",
      tipo: "praia em APA municipal · vila de pescadores (turismo comunitário/Rede Tucum), falésias multicoloridas, dunas e piscinas naturais na maré baixa",
      descricao: "O cartão-postal de Icapuí: falésia vermelha, duna dourada e vila que recebe o visitante em rede comunitária. Acesso gratuito à praia; serviços locais sob consulta. Contexto: a praia já aparecia no app como parada do buggy de Canoa Quebrada ('Rota das Falésias', ~40 km pela praia, ~2h30, depende da maré) — a tabela de Aracati (Decreto 026/2026) cita R$ 626 por buggy para Ponta Grossa, mas esse é o preço do passeio SAINDO DE CANOA, não de Icapuí: registrado sem transplantar.",
      preco: 0,
      precoTipo: "entrada",
      rExt: 4.6,
      nAval: 277,
      fonteNota: "TripAdvisor 4,6/5 · 277 avaliações (coleta 15/12/2026) — nº 1 de Icapuí na plataforma. Escala original 0–5.",
      fonte: "TripAdvisor e guias de viagem (coleta 15/12/2026)",
      pq: "Acesso GRATUITO (preco 0, entrada). Divergência registrada: há ficha duplicada da praia no TripAdvisor ('Praia De Ponta Grossa', 5,0/5 · apenas 2 avaliações) — NÃO fundida; a ficha usa a principal, de maior volume. Coordenadas da praia não encontradas via Places nesta coleta (não usar coordenada de restaurante como se fosse a da praia). Fotos reais: galeria TripAdvisor e Wikimedia Commons."
    },
    {
      nome: "Praia da Redonda",
      tipo: "praia-vila de pescadores · principal base de hospedagem/gastronomia do município, falésias baixas e jangadas",
      descricao: "A Redonda é a base prática da viagem: dormir, comer lagosta e embarcar para o mar no mesmo vilarejo. Acesso gratuito.",
      preco: 0,
      precoTipo: "entrada",
      rExt: 4.6,
      nAval: 171,
      fonteNota: "TripAdvisor 4,6/5 · 171 avaliações (coleta 15/12/2026) — a maior das fichas duplicadas da praia na plataforma. Escala original 0–5.",
      fonte: "TripAdvisor (coleta 15/12/2026)",
      pq: "Acesso GRATUITO (preco 0, entrada). Divergência registrada: o TripAdvisor tem TRÊS fichas da mesma praia (4,6/5 · 171 × 4,6/5 · 87 × 'Praia de Redonda' 4,5/5 · 17) — duplicidade da plataforma, não praias diferentes; a ficha usa a de maior volume, sem fundir. Cuidado: a 'Praia Redonda' de Canoa Quebrada/Aracati é OUTRA praia homônima — as notas dela foram descartadas. O endereço de referência da ficha TripAdvisor (Praça Adauto Róseo) é praça da SEDE, registrado com ressalva; coordenadas da praia não encontradas via Places nesta coleta."
    },
    {
      nome: "Praia de Tremembé e kitesurf",
      tipo: "praia ampla e tranquila (Tremembé/Quitérias) · base da âncora; kitesurf com ventos constantes (esporte regulamentado por lei municipal no fim de 2024)",
      descricao: "Mar aberto, vento certo de julho a dezembro e a maior faixa de areia sossegada do município. Acesso gratuito à praia; aulas/aluguel de kite sob consulta — nenhuma escola com tabela pública foi lida nesta coleta, por isso nenhuma operadora de kite é nomeada.",
      preco: 0,
      precoTipo: "entrada",
      rExt: 4.0,
      nAval: 11,
      fonteNota: "TripAdvisor 4,0/5 · apenas 11 avaliações (coleta 15/12/2026) — amostra pequena, registrada com o sinal. Escala original 0–5.",
      fonte: "TripAdvisor e guia Rota das Falésias (coleta 15/12/2026)",
      pq: "Acesso GRATUITO (preco 0, entrada); kite sob consulta. Coordenadas da praia não encontradas via Places nesta coleta (a coordenada da ficha do Hotel Casa do Mar é a do hotel, não a da praia)."
    },
    {
      nome: "Estação Ambiental Mangue Pequeno e Passarela no Mangue — Requenguela",
      tipo: "estação ambiental · passarela suspensa de ~235–240 m sobre o manguezal da Barra Grande, com observatório de vida marinha",
      descricao: "⚠️ ATRAÇÃO COM ALERTA — NÃO VENDER como passeio sem confirmação de reabertura: a Prefeitura intitula a página 'Passarela do Mangue (TEMPORARIAMENTE FECHADA)'; a gestão de turismo ouvida pelo O POVO (2025) diz fechada DESDE 2022 por danos estruturais; e Decreto municipal publicado em 26/02/2026 declara SITUAÇÃO EMERGENCIAL da Passarela (estrutura de madeira deteriorada, risco a visitantes). Avaliação de ago/2023 já relatava acesso interditado por laudo de engenharia. Quando aberta, a trilha é gratuita: o mangue por dentro, sem pisar nele — passarela, caranguejo-uçá e o mar que recua quilômetros na maré baixa.",
      preco: 0,
      precoTipo: "entrada",
      tel: "+55 88 9294-7922",
      rExt: 4.5,
      nAval: 64,
      fonteNota: "TripAdvisor 4,5/5 · 64 avaliações (coleta 15/12/2026). Registro: o Wanderlog agrega 4,7/5 · 918 avaliações (base Google agregada pelo Wanderlog — registrado como agregador, não como Google primário). Escala original 0–5.",
      fonte: "Prefeitura de Icapuí, Decreto municipal de 26/02/2026 e O POVO (coleta 15/12/2026)",
      pq: "Gratuito quando aberto (preco 0, entrada) — mas INTERDITADO na data da coleta: entra como ponto de interesse COM ALERTA; passeio vendável só após confirmação oficial de reabertura junto à Prefeitura/Secretaria de Turismo. Divergências registradas: comprimento 240 m (Prefeitura/guias) × ~235 m (Decreto de emergência); avaliações recentes (set/2025) descrevem visita com placas deterioradas — avaliação de visita NÃO é prova de reabertura oficial. O telefone é o do TripAdvisor, com a formatação da fonte — confirmar. Coordenadas não encontradas via Places nesta coleta."
    },
    {
      nome: "Passeio de buggy pelas praias de Icapuí (Ponta Grossa–Redonda)",
      tipo: "buggy/quadriciclo local · falésias, dunas e praias do oeste do município",
      descricao: "Falésia, duna e três praias numa manhã de maré baixa — o passeio que costura o destino. Duração relatada por viajantes: 2h a 3–4h conforme o roteiro e a maré. Ponto de saída: Ponta Grossa/Redonda, a combinar.",
      operadora: "Bugueiros locais e pousadas (Canaã Turismo citada em relato de viajante) — sem operadora oficial confirmada nesta coleta",
      fonte: "Relatos de viajantes e guias (coleta 15/12/2026)",
      pq: "sob consulta para saída de Icapuí: NENHUMA tabela oficial local foi lida. Relatos de viajantes citam R$ 200–250 por buggy/2h via Canaã Turismo e R$ 300–400/meio dia em portal de praia — RELATOS, não tabela: não publicar como preço. Referência externa (NÃO transplantar): o mesmo cenário saindo de Canoa Quebrada tem tabela municipal de Aracati — Ponta Grossa R$ 626/buggy (Decreto 026/2026, via guia especializado, 15/12/2026) — e relato antigo de R$ 350/buggy em blog; serve só para dimensionar a faixa."
    },
    {
      nome: "Passeio de barco aos peixinhos (piscinas naturais) — Redonda/Ponta Grossa",
      tipo: "barco/jangada de pescador · piscinas naturais e formações rochosas em alto mar, com mergulho entre peixes",
      descricao: "Água clara, recife e peixe colorido a poucos minutos da areia — o mergulho simples e inesquecível de Icapuí (Prefeitura de Icapuí, página de pontos turísticos). Em Redonda, o passeio é oferecido a partir da Barraca da Boneca (Janilo), com agendamento e dependência da tábua de marés. Duração não encontrada nesta coleta (depende da maré).",
      operadora: "Pescadores locais (em Redonda, agendamento via Barraca da Boneca)",
      fonte: "Prefeitura de Icapuí e guias locais (coleta 15/12/2026)",
      pq: "sob consulta: relato TripAdvisor antigo cita R$ 20/pessoa para jangada na Redonda — DESCARTADO como preço por data; vídeo de criador em jan/2026 cita R$ 40/pessoa para o mergulho com peixinhos a partir de Ponta Grossa — relato de mídia social, registrado como pista, não como tarifa. precoTipo de referência: por pessoa (a confirmar com a operadora local)."
    },
    {
      nome: "Passeio de barco para observação do peixe-boi — Peroba/Redonda",
      tipo: "barco para observação de peixe-boi-marinho · vida livre ou Recinto de Aclimatação da Praia de Peroba",
      descricao: "Ver o peixe-boi no habitat dele, com quem trabalha pela conservação — o passeio-assinatura de natureza de Icapuí. A espécie é patrimônio natural do município desde 2015, protegida pela APA Berçários da Vida Marinha (2022). Melhor janela: manhã (relatos de mídia de turismo, abr/2025). Agendamento via guias/pousadas e projeto local.",
      operadora: "Guias/projeto local e pescadores credenciados — sem contato oficial único confirmado nesta coleta",
      fonte: "Prefeitura de Icapuí (coleta 15/12/2026)",
      pq: "sob consulta (nenhuma tarifa pública lida nesta coleta, 15/12/2026). A observação NÃO é garantida — animal raro e protegido; observação à distância, sem interação."
    },
    {
      nome: "Passeio de barco pelo Manguezal da Barra Grande (+ trilha do mangue)",
      tipo: "barco na maré alta pelo estuário da Barra Grande/Requenguela · alternativa em terra: trilha a pé no manguezal",
      descricao: "O outro Icapuí, o do rio e do mangue: caranguejo, ave migratória e silêncio a 4 km da sede. É a forma ATUALMENTE VIÁVEL de viver o mangue enquanto a passarela está interditada — confirmar operadora local e ponto de embarque antes de vender.",
      operadora: "Não encontrada nesta coleta (sem operadora/tabela pública lida)",
      fonte: "Guias ADETURF/Rota das Falésias (coleta 15/12/2026)",
      pq: "sob consulta (sem operadora/tabela pública lida nesta coleta, 15/12/2026). Duração não encontrada. Relação com a Passarela (ficha própria): a passarela está interditada; este barco/trilha é a alternativa viva do mesmo ecossistema."
    },
  ],
};

// ── CARDÁPIOS ────────────────────────────────────────────────────────────────
// A base NÃO coletou nenhum cardápio com preços (restaurantes todos "sob
// consulta") — fica vazio de propósito, como nas fichas sem menu das
// demais cargas.
export const ICA_MENUS: Record<string, { estabNome: string; items: SeedMenuItem[] }[]> = {
  ica: [],
};

// ── MÍDIA DO DESTINO ─────────────────────────────────────────────────────────
// Nenhuma foto foi baixada/verificada nesta coleta (a base só indica as
// fontes reais: galeria do motor Omnibees da âncora, galerias Places,
// TripAdvisor/Wikimedia de Ponta Grossa — conferir licença/uso) — sem
// mídia, como na carga Argentina.
export const ICA_DEST_MEDIA: Record<string, SeedMedia[]> = {};

export const ICA_PENDENCIAS: string[] = [
  "ICAPUÍ — Âncora, canal direto (BLOQUEANTE): abrir https://www.hotelcasadomar.com.br/ no navegador, clicar em 'Reservar' e confirmar o href exato (esperado: Omnibees https://book.omnibees.com/chain/4288/hotel/7615); na mesma visita, confirmar nº de aptos (44 × 46), e-mail de reservas, telefone principal e QUAL número é WhatsApp com o rótulo do site, day use/beach club (existe? preço publicado?) e horário de almoço/jantar do restaurante. O site não teve texto extraível nas tentativas de leitura da coleta (15/12/2026) nem da carga — a gravação do motor Omnibees foi autorizada expressamente por Adelci em 15/12/2026, mas a confirmação visual segue pendente.",
  "ICAPUÍ — Notas a validar na fonte primária: Casa do Mar (Booking direto — primária gravada: 8,6/10 · 830 via Planet of Hotels), Amor a Mar e Lyttos (contagens de agregador divergentes) e Refúgio Canaã (7,5 Planet × 8,6 trivago). Fixar UMA URL-fonte por ficha ao publicar.",
  "ICAPUÍ — Passarela do Mangue: confirmar com Prefeitura/Secretaria de Turismo o status em dez/2026 (interditada? obra do decreto de emergência iniciada? previsão?) — define se a atração vira passeio vendável e se Barraca do João Velho e o barco do mangue ganham o roteiro completo.",
  "ICAPUÍ — Buggy e barcos locais: identificar operadora(s) DE Icapuí (não de Canoa) com roteiro, duração, capacidade, ponto de embarque/saída e preço publicado para buggy, peixinhos, peixe-boi e mangue — sem isso ficam 'sob consulta' e o passeio-destaque do total precisa da ressalva.",
  "ICAPUÍ — transferH: levantar transfer regular/privativo Fortaleza–Icapuí e Aracati (ARX)–Icapuí com preço publicado, ou registrar oficialmente 'sem transfer tabelado' na ficha do destino.",
  "ICAPUÍ — road de Natal: decisão do proprietário sobre a rota-modelo (BR-304 asfaltada, gravada × Costa Branca com balsa) antes de tratar km/horas de `nat` como definitivos.",
  "ICAPUÍ — alimDia: coletar 3–5 cardápios com preços (Casa da Gil, Garfo com Letras, Jangadeiro, restaurante da âncora e uma barraca) para substituir o parâmetro R$ 120 por valor derivado; hoje todos os restaurantes estão 'sob consulta'.",
  "ICAPUÍ — hotelDia: validar a mediana de R$ 290 contra tarifas oficiais de pelo menos Oh! Linda, Lyttos e Amor a Mar (hoje são snapshots de agregador).",
  "ICAPUÍ — Confirmar com as casas: telefones de Oh! Linda, Beija-Flor, Carlinhos e Garfo com Letras; horário da Casa da Gil; seg–qua do Jangadeiro e segunda da Boneca; atendimento a não hóspedes no restaurante da Pousada Tremembé; banho de mar em frente à Amor a Mar; WhatsApp do Refúgio Canaã (rotulado pela casa em mídia social) em fonte oficial.",
  "ICAPUÍ — Coordenadas faltantes: Oh! Linda, Pousada Tremembé, Beija-Flor, Canaã, Lyttos, Amor a Mar, Panulirus, Casa da Gil, Pantanal, João Velho e as praias de Ponta Grossa/Redonda/Tremembé/Requenguela — obter via Places em rodada futura, sem reutilizar coordenada de vizinho.",
  "ICAPUÍ — Revisar a ficha do passeio de buggy 'Rota das Falésias' de Canoa Quebrada: Ponta Grossa agora é destino próprio (`ica`) — a praia não deve figurar como atração de dois destinos sem regra.",
  "ICAPUÍ — Segunda leva (reserva da base, sem ficha mínima fechada): Pousada Vila Matury, Pousada Maanain, Pousada Cenário Ideal (Vila Nova), Pousada do Francisco (Barreiras), Paraíso Tropical Beach (Ponta Grossa) e Aloha (Redonda); restaurantes Peixada do Toinho (Praia do Ceará), Oca Manzuá, Barraca Pôr do Sol, Restaurante O Tobias e Quitutes da Nega.",
];
