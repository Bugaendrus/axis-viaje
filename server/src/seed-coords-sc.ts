// ── COORDENADAS RECOLETADAS — SANTA CATARINA (19/12/2026) ────────
// Recoleta de coordenadas das fichas de SC (hospedagens e
// estabelecimentos) que entraram sem lat/lng na carga de 12/12/2026
// e por isso não apareciam na busca por raio. Fonte: busca de lugares
// (local-search/Places), ficha a ficha, aceita SÓ com nome e cidade
// conferidos (e endereço, quando a ficha o traz) — nenhuma coordenada
// estimada ou copiada de outro lugar. Registros completos (nome
// casado, endereço casado, place_id e nota de evidência por ficha) em
// ~/workspace/axis-travel/fotos-sc-work/coords/coords-consolidado.json
// e no relatório coords-sc-relatorio.md da mesma pasta.
// Chave: "destId|nome da ficha" (mesmo desenho do ESTAB_COORDS).
// Aplicado no banco vivo pela passagem guardada applyCoordsScV1
// (marcador "coords_sc_v1"), fill-only: só preenche linha cuja
// lat/lon está nula — coordenada digitada pelo proprietário fica.
// Parcial honesto: 78 de 266 fichas sem coordenada foram confirmadas
// nesta rodada; o provedor de busca impôs rate limit (HTTP 429) no
// meio da coleta e 156 fichas NÃO foram verificadas (ficam para a
// rodada complementar), 24 foram buscadas sem correspondência segura
// e 8 ficaram ambíguas — todas listadas no relatório da pasta de
// trabalho. Os 108 passeios de SC não entram: a tabela tours não tem
// colunas lat/lon no schema.

export const SC_HOTEL_COORDS: Record<string, { lat: number; lon: number }> = {
  "bcb|Camboriú Praia Hotel": { lat: -26.97865324, lon: -48.63657537 },
  "bcb|Centromar Hotel": { lat: -26.9878521, lon: -48.63540001 },
  "bcb|Hotel Guinza": { lat: -26.98979336, lon: -48.64111926 },
  "bcb|Hotel Melo": { lat: -26.99271601, lon: -48.63013588 },
  "bcb|Hotel Plaza Camboriú": { lat: -26.98672243, lon: -48.63495294 },
  "bcb|Hotel Sibara SPA & Convenções": { lat: -26.98772771, lon: -48.63433284 },
  "bcb|Mercure Camboriú": { lat: -26.98749355, lon: -48.63246879 },
  "bcb|ibis Balneário Camboriú": { lat: -26.98026114, lon: -48.64000432 },
  "bom|Bombinhas Tourist Apart": { lat: -27.14583317, lon: -48.49607177 },
  "bom|Hotel Atalaia do Mariscal": { lat: -27.16468421, lon: -48.49663126 },
  "bom|Hotel Vila do Farol": { lat: -27.14941336, lon: -48.48822682 },
  "bom|Pousada Canto das Trilhas": { lat: -27.18118026, lon: -48.54030382 },
  "bom|Pousada do Arvoredo": { lat: -27.15104725, lon: -48.48291186 },
  "imb|Fazenda Verde — Praia do Rosa": { lat: -28.13078689, lon: -48.64310462 },
  "imb|Hospedaria das Brisas": { lat: -28.13103728, lon: -48.64805023 },
  "imb|Pousada Descanso do Rei": { lat: -28.12710883, lon: -48.64590793 },
  "imb|Pousada Gauleses": { lat: -28.12097039, lon: -48.65031452 },
  "imb|Pousada Morada dos Bougainvilles": { lat: -28.13058132, lon: -48.64781818 },
  "imb|Pousada Morro do Rosa": { lat: -28.12657065, lon: -48.64692516 },
  "imb|Pousada Rosa 08": { lat: -28.12411798, lon: -48.64991366 },
  "imb|Pousada Watu Kerere": { lat: -28.13056004, lon: -48.653617 },
  "imb|Quinta do Bucanero Hotel de Charme": { lat: -28.12646662, lon: -48.64857314 },
  "imb|Solar Mirador Exclusive Resort & SPA": { lat: -28.12889849, lon: -48.64664573 },
  "imb|Village Praia do Rosa": { lat: -28.13324217, lon: -48.64454082 },
  "ipb|Hotel Itapema Meia Praia": { lat: -27.13274593, lon: -48.59958579 },
  "ipb|Itapema Beach Hotel & Convention": { lat: -27.07474719, lon: -48.59634968 },
  "ipb|Nobile Grand Itapema": { lat: -27.14519111, lon: -48.58937566 },
  "ipb|Pousada Jardim Porto Belo": { lat: -27.15856253, lon: -48.5391523 },
  "ipb|Pousada Vô Jaques": { lat: -27.14915361, lon: -48.57864437 },
  "ipb|Sofistic Hotel": { lat: -27.13713739, lon: -48.59753861 },
  "itj|Casa Arrô — Pousada Boutique": { lat: -26.93128426, lon: -48.63509131 },
  "itj|Hilton Garden Inn Itajaí — Praia Brava": { lat: -26.95318087, lon: -48.63969001 },
  "itj|Hotel Marambaia Cabeçudas": { lat: -26.92967854, lon: -48.6305621 },
  "itj|Hotel Rota do Mar Inn Itajaí Navegantes": { lat: -26.90594376, lon: -48.65534769 },
  "itj|Mercure Itajaí Navegantes": { lat: -26.90269564, lon: -48.65892246 },
  "itj|Novotel Itajaí": { lat: -26.9065921, lon: -48.65554883 },
  "itj|Sandri Palace Hotel": { lat: -26.92045982, lon: -48.65328006 },
  "lag|Flipper Hotel": { lat: -28.47905457, lon: -48.76878902 },
  "lag|Pousada Barra Sul": { lat: -28.50170288, lon: -48.76002303 },
  "lag|Pousada Cardoso Surf Camping": { lat: -28.6065589, lon: -48.82066973 },
  "lag|Pousada Quinta do Ypuã": { lat: -28.53994788, lon: -48.77800348 },
  "lag|Pousada Vento & Cia": { lat: -28.60209149, lon: -48.81727437 },
  "lag|Ravena Cassino Hotel": { lat: -28.48910577, lon: -48.76615174 },
  "sfs|Aratuca Pousada": { lat: -26.23573996, lon: -48.50685631 },
  "sfs|Casa da Praia": { lat: -26.23058439, lon: -48.50183879 },
  "sfs|Ohana Dullius Pousada": { lat: -26.23419111, lon: -48.50298522 },
  "sfs|Pedra das Tartarugas": { lat: -26.23040616, lon: -48.61997253 },
  "sfs|Pousada Vida Simples": { lat: -26.23055929, lon: -48.62057131 },
  "sfs|Pousada do Milagre": { lat: -26.22008782, lon: -48.52487692 },
  "sfs|Recanto Indaiá": { lat: -26.21957731, lon: -48.6792409 },
  "sfs|Residencial dos Reis": { lat: -26.22684586, lon: -48.5137038 },
  "sjo|Cabanas Jardim de Tereza": { lat: -28.28776591, lon: -49.93789565 },
  "sjo|Pousada Alternativa Aconchego da Serra": { lat: -28.30278438, lon: -49.9278596 },
  "sjo|Pousada Colina da Neve": { lat: -28.29375983, lon: -49.93983402 },
  "sjo|Pousada Cravo e Canela SJ": { lat: -28.28618534, lon: -49.93375009 },
  "sjo|Pousada Maçã Araucária": { lat: -28.24439887, lon: -49.89246797 },
  "sjo|Pousada Querência Tarumã": { lat: -28.2563601, lon: -49.89862078 },
  "uru|Cabanas Flor de Mel": { lat: -28.00122353, lon: -49.55191849 },
  "uru|Dom Pietro Pousada": { lat: -27.99865002, lon: -49.58421203 },
  "uru|Pousada Flor de Tuna": { lat: -27.99623236, lon: -49.58506211 },
  "uru|Pousada da Gruta": { lat: -28.02446041, lon: -49.50057037 },
  "uru|Recanto do Riacho": { lat: -28.02133718, lon: -49.56796378 },
  "uru|Refúgio do Invernador": { lat: -27.98178782, lon: -49.55793138 },
  "uru|Valle do Avencal": { lat: -28.03554847, lon: -49.61446289 },
  "uru|Vila dos Butiás": { lat: -28.01792417, lon: -49.59443323 },
};

export const SC_ESTAB_COORDS: Record<string, { lat: number; lon: number }> = {
  "ipb|Ilha de Pirão Restaurante": { lat: -27.15566739, lon: -48.54531747 },
  "ipb|La Ponte Restaurante": { lat: -27.15670702, lon: -48.54709075 },
  "itj|Baobá Bar e Restaurante": { lat: -26.94439264, lon: -48.62902747 },
  "itj|Cappi Forneria": { lat: -26.90594828, lon: -48.65568477 },
  "lag|Boião Restaurante e Choperia": { lat: -28.49798173, lon: -48.76139688 },
  "lag|Geraldo Restaurante": { lat: -28.49797637, lon: -48.76152712 },
  "lag|Mix Choperia": { lat: -28.47960712, lon: -48.76906629 },
  "lag|Restaurante Arrastão": { lat: -28.47948513, lon: -48.76904345 },
  "sfs|Bar do Banana": { lat: -26.23037999, lon: -48.50119796 },
  "sfs|Deck 66": { lat: -26.22599936, lon: -48.51229566 },
  "sjo|Restaurante da Villa Francioni": { lat: -28.25709651, lon: -49.95335525 },
  "sjo|Vinhedos do Monte Agudo — Restaurante": { lat: -28.24628562, lon: -49.96212342 },
  "uru|Casa Negra Trutaria": { lat: -28.01127393, lon: -49.59127535 },
};
