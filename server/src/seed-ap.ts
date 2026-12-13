// ─────────────────────────────────────────────────────────────────────────────
// AMAPÁ — carga real coletada em 12/12/2026
// (base_amapa.md em ~/workspace/axis-travel/dados_reais_2027-02-12/,
// coleta principal + rodada complementar de 12/12/2026 — a coleta
// principal foi interrompida por limite de requisições, HTTP 429,
// e a rodada complementar fechou Oiapoque, Serra do Navio e as
// diárias de Macapá na mesma data)
// 4 destinos: Macapá, Mazagão (Mazagão Velho), Oiapoque e Serra
// do Navio — carga do Norte (macrorregião "norte"). 39 fichas de
// hospedagem, 13 de restaurantes e 18 passeios.
// LEITURA DE CONTAGEM contra a tabela-resumo da base
// (registrada, nunca resolvida em silêncio — a base manda):
// hospedagens 39 = a soma da própria tabela da base (Macapá 13,
// Mazagão 4, Oiapoque 21, Serra do Navio 1 VERIFICADA). As 2
// casas de Serra do Navio registradas SÓ em fonte de 2010
// (Hotel Serra do Navio e Pousada Borboleta, com diárias de
// jan/2010) ficam FORA da carga e entram só em AP_PENDENCIAS —
// precedente da carga do PA: o que a base marca como não
// confirmado fica fora da lista vendável até confirmação. Se
// forem confirmadas, entram como hospedagens novas e o total
// fecha em 41. Restaurantes 13 e passeios 18 = as somas exatas
// da tabela da base, sem divergência.
// FATOS TRAVADOS DA BASE (não violar):
// — PONTE BINACIONAL DO OIAPOQUE ABERTA ao tráfego desde
// 20/03/2017 (Oiapoque ↔ Saint-Georges-de-l'Oyapock).
// Documentos — REGRA OFICIAL da Embaixada da França no Brasil:
// desde 31/07/2026 brasileiros NÃO precisam de visto de curta
// duração para a Guiana Francesa — suspensão em TESTE de 6
// meses (expira ~31/01/2027; renovação não publicada até
// 28/11/2026; REVALIDAR antes de viagens a partir de
// fev/2027). Estadas de até 30 dias por período de 6 meses;
// passaporte válido por 3+ meses além da saída; seguro-viagem
// com cobertura médica ≥ € 30.000; comprovante de hospedagem;
// comprovação de recursos; certificado internacional de
// febre amarela (vacina ≥ 10 dias antes). A isenção NÃO cobre
// trabalho/atividade comercial; a Guiana Francesa é DROM, NÃO
// é espaço Schengen. A fronteira entra como FATO DE ACESSO
// com a ressalva e as datas — NENHUMA travessia é prometida.
// Guias anteriores a 31/07/2026 que listam visto consular
// obrigatório estão DESATUALIZADOS (registrado na ficha).
// — TAXA DE TURISMO: taxa municipal/estadual de turismo do
// Amapá/Macapá NÃO localizada em nenhuma fonte da coleta —
// taxaFixa/taxaDia/taxaUnica ZERADAS nos 4 destinos, nunca
// inventar taxa. Ingressos confirmados: Fortaleza de São José
// GRATUITA (Ibram); Museu Kuahí GRATUITO (Instituto Iepé);
// PNMT sem ingresso, mas com autorização prévia do ICMBio e
// guia obrigatório. Museu Sacaca: gratuidade afirmada por
// guias × NÃO confirmada pelo Ibram — a ficha NÃO promete
// gratuidade oficial. Marco Zero: gratuidade sustentada só
// por guias, nenhuma fonte oficial de cobrança localizada.
// — MACAPÁ NÃO TEM LIGAÇÃO POR ESTRADA com o resto do país
// (chegada aérea ou fluvial) — contexto logístico travado do
// destino, declarado no snapNote; os valores road dos 4
// destinos são PARÂMETROS DO MODELO pelo corredor Belém
// (rodovia até Belém + travessia do Amazonas), como a carga
// do PA declarou os seus.
// — FORTALEZA DE SÃO JOSÉ: EM RESTAURO por etapas, ABERTA com
// funcionamento normal e entrada EXCLUSIVAMENTE pela lateral
// sul (Agência Amapá/Governo do AP); horário 8h–17h30 × 8h–17h
// × 9h–17h divergente entre fontes — registrado sem escolha.
// — MARCO ZERO DO EQUADOR: EM OBRA de restauração/
// requalificação em 2026 (R$ 6,6 milhões, Governo do AP) —
// acesso ao obelisco pode estar restrito; Estádio Zerão em
// revitalização em 2026 (visita só externa). O fenômeno do
// equinócio NÃO ocorre em dezembro (só março/setembro).
// — TRAPICHE ELIEZER LEVY: reaberto em 27/12/2024 após mais
// de uma década fechado (estava fechado em ago/2023 —
// histórico superado, NÃO é excluído).
// — FESTA DE SÃO TIAGO (Mazagão Velho): 16 a 28 de JULHO —
// em dezembro está FORA DE ÉPOCA; entra como patrimônio/
// sazonalidade, nunca como evento disponível.
// — MAZAGÃO: base real fraca CONFIRMADA por fonte oficial
// (Diagnóstico Fecomércio via Setur/AP: só 6 meios de
// hospedagem e 34 de alimentação em TODO o município); 3 das
// 4 hospedagens vêm de UM guia antigo (TripSardou, ~694 dias)
// e entram marcadas NÃO VERIFICADAS no pq, como a base as
// escreveu — o destino funciona hoje como bate-volta de
// Macapá. A distância ~30 km de Macapá é a do escopo, NÃO
// reconfirmada em fonte nesta coleta (registrado).
// — SERRA DO NAVIO É DESTINO DE NICHO: base mínima real
// (1 hotel verificado em 2026), 0 restaurantes coletados.
// O trem de passageiros Santana ↔ Serra do Navio tem operação
// em 2026 NÃO confirmada (fonte antiga) — NÃO é citado como
// opção vigente em ficha alguma. PNMT: a estação chuvosa
// (dez–jun) dificulta as expedições — DEZEMBRO É JANELA RUIM
// nos dois polos (Oiapoque e Amapari).
// — BR-156 MACAPÁ–OIAPOQUE (DNIT, fonte oficial): mais de
// R$ 185 mi investidos em 2025; tempo de viagem caiu de 18h
// para 7h; 2,5 anos sem atoleiros; asfalto só até Calçoene
// (~374 km), depois ~110 km alternando terra e asfalto; seca
// (set–nov) 7h30–9h; chuvas (jan–jul) 10h ou mais. Dezembro
// é FIM DA SECA no Amapá (estação seca ≈ jul–dez).
// Diárias publicadas: Macapá 6/13 (todas "a partir de" de
// guia/agregador — NENHUMA tarifa oficial fechada); Mazagão
// 0/4; Oiapoque 0/21 (fichas Places sem nota e sem diária
// capturadas — pendência expressa); Serra do Navio 0/1.
// NENHUM valor em moeda estrangeira foi convertido (os
// preços em EUR do Top3Hotels para Macapá foram IGNORADOS
// pela base). Notas: hospedagem na escala 0–10 da ficha —
// nota 0–10 publicada COM nº de avaliações entra como está;
// nota Google/Places 0–5 COM nº é convertida ×2 com a
// conversão DECLARADA na fonteNota; "mais de X avaliações"
// entra pelo piso X, com a declaração (convenção das cargas
// anteriores). EXCEÇÃO ditada pela base: a nota 8,0/10 do
// Hotel Verde Mares NÃO é lançada — a base registra
// expressamente "sem nº de avaliações — não utilizável pela
// regra" (fica citada na fonteNota, com nota: null).
// Restaurantes: rExt na escala ORIGINAL 0–5 da fonte, sempre
// com nº de avaliações — só 1 restaurante de toda a carga tem
// nota utilizável (Rodeios, Oiapoque: 5,0 em apenas 4
// avaliações — amostra mínima, com a cautela expressa da
// base). NENHUM cardápio com preços foi localizado —
// AP_MENUS vazio e ticket "sob consulta" em todas as fichas.
// WhatsApp: NENHUM número desta carga foi rotulado como
// WhatsApp pelas fontes, EXCETO o +55 96 99148-0386 do Hotel
// do Forte, rotulado "(Somente Whatsapp)" na descrição da
// própria casa — é o único whats da carga; todos os demais
// telefones entram como tel, sem presumir. O telefone do
// Restaurante Sabor Brasileiro (Oiapoque) tem DDD 68 (Acre)
// numa ficha do Amapá (DDD 96): registrado EXATAMENTE como
// na fonte, com o alerta no pq, como a base manda.
// Fotos: NENHUMA coletada — AP_DEST_MEDIA vazio.
// Ids: "mcp" Macapá, "maz" Mazagão, "oia" Oiapoque, "sdn"
// Serra do Navio — nenhum colide com os ids existentes
// (verificado contra seed.ts e todos os seed-*.ts). Micros
// "ap-*" mapeiam para a macro "norte". Parâmetros de destino
// (hotelDia, alimDia, vooBase, road, pop, desloc, nota, fit,
// transferH) seguem o padrão das cargas anteriores:
// hotelDia/alimDia derivados das diárias e custos publicados
// na base; vooBase/road são parâmetros do modelo a partir
// das capitais de origem do app (for/nat/rec/jpa), base em
// Macapá (hub do estado, aeroporto MCP) + acréscimo real de
// cada destino (BR-156, AP-010 ou corredor do manganês,
// conforme a base); transferH = tempo do aeroporto de
// Macapá (MCP) até o destino.
// ─────────────────────────────────────────────────────────────────────────────

import type { SeedDest, SeedEstab, SeedHotel, SeedMedia, SeedMenuItem, SeedTour } from "./seed";

// Nenhuma foto foi coletada na base do Amapá — sem mídia de
// destino nesta carga (pendência registrada em AP_PENDENCIAS).
export const AP_DEST_MEDIA: Record<string, SeedMedia[]> = {};

// Nenhum cardápio oficial completo com preços foi coletado na
// base do Amapá — AP_MENUS vazio.
export const AP_MENUS: Record<string, { estabNome: string; items: SeedMenuItem[] }[]> = {};

// ── HOSPEDAGENS — Macapá ───────────────────────────────────────────────────
// Capital do Amapá, única capital brasileira cortada pela
// Linha do Equador, à margem do Rio Amazonas. Hospedagem
// concentrada no Bairro Central e na orla (os guias recomendam
// não se afastar desse miolo); aeroporto a ~3 km do Centro.
// 6 das 13 fichas têm diária "a partir de" publicada (guia/
// agregador — nenhuma tarifa oficial fechada); 7 seguem "sob
// consulta" (pendência). Hotel do Forte e Magnus Plaza têm
// ficha completa (endereço, coordenadas, telefone, site).
export const AP_HOTELS: Record<string, SeedHotel[]> = {
  mcp: [
    { nome: "Hotel do Forte", tipo: "Hotel · Orla/Centro (R. Beira Rio, ao lado da Fortaleza de São José)", diaria: 275, nota: 8.6, aval: 107, fonteNota: "Google 4,3/5 em 107 avaliações (ficha Places, rodada complementar de 12/12/2026), convertido ×2 para a escala 0–10 da ficha (convenção das cargas anteriores) — Booking 8,1/10 em mais de 750 hóspedes (Quero Viajar Mais), registrado sem uso como nota principal — o 7,8/10 do Top3Hotels segue sem nº de avaliações, não utilizável", endereco: "R. Beira Rio, 248 — Macapá-AP (ficha Places; o guia turismo.macapa.br cita 'Av. Beira Rio, ao lado da Fortaleza' — divergência de logradouro registrada)", tel: "+55 96 3223-2855", whats: "+55 96 99148-0386", site: "hoteldoforte.com", lat: 0.027275, lon: -51.052755, pq: "Diária 'a partir de' R$ 275 (Quero Viajar Mais, 12/12/2026), faixa Intermediária. Telefones adicionais da casa: 3224-8476 e 3222-4699. O número +55 96 99148-0386 é ROTULADO '(Somente Whatsapp)' na descrição da própria casa — o único WhatsApp rotulado de toda esta carga. A casa opera dois restaurantes internos (Forte Burger e restaurante do Forte — ficha própria nos restaurantes)." },
    { nome: "Magnus Plaza Hotel", tipo: "Hotel · Centro (Rua São José)", diaria: 296, nota: 8.2, aval: 45, fonteNota: "Google 4,1/5 em 45 avaliações (ficha Places), convertido ×2 para a escala 0–10 da ficha — Booking DIVERGENTE entre páginas do mesmo guia: 7,7/10 (Quero Viajar Mais, guia principal; nº de avaliações truncado na fonte) × 8,0/10 (guia do Centro) — divergência registrada, sem uso como nota principal", endereco: "Rua São José, 1689 — Macapá-AP (Top3Hotels; ficha Places)", tel: "+55 96 3223-2202", site: "magnusplazahotel.com", lat: 0.038225, lon: -51.051612, pq: "Diária 'a partir de' R$ 296 (Quero Viajar Mais, guia do Centro, 12/12/2026), faixa Intermediária. WhatsApp não rotulado — não presumir." },
    { nome: "Hotel Verde Mares", tipo: "Hotel · Zona Norte (ao lado de agência da CEF)", diaria: null, nota: null, aval: null, fonteNota: "Nota NÃO lançada: o Top3Hotels cita 8,0/10 SEM nº de avaliações — a base registra expressamente 'não utilizável pela regra' (nota sem nº não entra nesta carga)", endereco: "Rua Adilson José Pinto Pereira, 1101 — Zona Norte, Macapá-AP (Top3Hotels)", pq: "Diária SOB CONSULTA (o único valor exibido estava em EUR no Top3Hotels — moeda estrangeira NÃO convertida nesta base). Telefone, site oficial e coordenadas não encontrados nesta coleta (pendência)." },
    { nome: "Amapá Hotel", tipo: "Hotel · Central (Rua Tiradentes)", diaria: 280, nota: 8.3, aval: 960, fonteNota: "Booking 8,3/10 em MAIS DE 960 avaliações (Quero Viajar Mais, guia do Centro) — a ficha usa o piso citado (960)", endereco: "Rua Tiradentes, 303 – Central, Macapá-AP (Klook, rodada complementar de 12/12/2026)", pq: "Diárias DIVERGENTES registradas, sem arbitrar: 'a partir de' R$ 280 (Quero Viajar Mais) × menor preço em 30 dias R$ 368,88 (Klook, tarifa exibida para 22/dez) — a ficha usa o primeiro valor citado, faixa Intermediária. Porte divergente entre fontes: 22 quartos (Klook) × 96 apartamentos (guia turismo.macapa.br), registrado sem arbitragem. Taxa pet R$ 50/noite (Klook). Fica a ~800 m da Casa do Artesão e do Trapiche Eliezer Levy (Melhores Lugares). Telefone, site oficial e coordenadas não encontrados nesta coleta (pendência)." },
    { nome: "Hotel Macapaba", tipo: "Hotel · Orla (a ~1,5 km da Fortaleza)", diaria: 200, nota: 8.3, aval: 170, fonteNota: "Booking 8,3/10 em MAIS DE 170 avaliações (Quero Viajar Mais, guia do Centro, rodada complementar) — a ficha usa o piso citado (170)", endereco: "Macapá-AP, próximo à orla (endereço numerado não encontrado nesta coleta)", pq: "Diária 'a partir de' R$ 200 (Quero Viajar Mais, guia do Centro, 12/12/2026), faixa Econômica. Café da manhã bem avaliado (Pé na Estrada). Telefone, site oficial e coordenadas não encontrados nesta coleta (pendência)." },
    { nome: "Royal Hotel & Gastronomia", tipo: "Apart-hotel · Bairro Central (com restaurante e piscina)", diaria: 229, nota: 8.3, aval: 600, fonteNota: "Booking DIVERGENTE entre páginas do mesmo guia: 8,3/10 em MAIS DE 600 avaliações (Quero Viajar Mais, guia principal) × 8,0/10 em MAIS DE 870 avaliações (guia do Centro) — a ficha usa a leitura do guia principal, com o piso citado (600)", endereco: "Bairro Central, Macapá-AP (endereço numerado não encontrado nesta coleta)", pq: "Diárias DIVERGENTES: 'a partir de' R$ 229 (guia principal) × R$ 270 (guia do Centro) — a ficha usa o menor valor citado, faixa Econômica. Telefone, site oficial e coordenadas não encontrados nesta coleta (pendência)." },
    { nome: "Hotel Rio Mar", tipo: "Hotel · Orla (a ~850 m da Fortaleza)", diaria: null, nota: null, aval: null, fonteNota: "Nota com nº de avaliações NÃO encontrada nesta coleta", endereco: "Macapá-AP, perto da orla (endereço numerado não encontrado nesta coleta)", pq: "Diária SOB CONSULTA (nenhum valor em R$ publicado localizado). Telefone, site oficial e coordenadas não encontrados nesta coleta (pendência)." },
    { nome: "Frota Palace Hotel", tipo: "Hotel · Orla/Centro (faixa 2 estrelas; Rede Andrade Frota)", diaria: null, nota: null, aval: null, fonteNota: "Nota com nº de avaliações NÃO encontrada nesta coleta", endereco: "Macapá-AP, proximidades da orla, a menos de 10 min a pé da Fortaleza (endereço numerado não encontrado nesta coleta)", pq: "Diária SOB CONSULTA. A Rede Andrade Frota é citada como econômica no Centro (Pé na Estrada). Telefone, site oficial e coordenadas não encontrados nesta coleta (pendência)." },
    { nome: "Atalanta Hotel", tipo: "Hotel · Região central", diaria: null, nota: null, aval: null, fonteNota: "Nota com nº de avaliações NÃO encontrada nesta coleta", endereco: "Macapá-AP, região central (endereço numerado não encontrado nesta coleta)", pq: "Diária SOB CONSULTA. Grafia DIVERGENTE entre guias: 'Atalanta Hotel' × 'Atlanta Hotel' — divergência de grafia registrada, sem escolha. Telefone, site oficial e coordenadas não encontrados nesta coleta (pendência)." },
    { nome: "Hotel Norte", tipo: "Hotel · Área comercial central (acesso conveniente ao aeroporto e ao Museu Sacaca)", diaria: null, nota: null, aval: null, fonteNota: "Nota com nº de avaliações NÃO encontrada nesta coleta", endereco: "Macapá-AP, área comercial central (endereço numerado não encontrado nesta coleta)", pq: "Diária SOB CONSULTA. Telefone, site oficial e coordenadas não encontrados nesta coleta (pendência)." },
    { nome: "Hotel Equatorial", tipo: "Hotel · Área comercial central ('destaque de excelência' no guia turismo.macapa.br)", diaria: null, nota: null, aval: null, fonteNota: "Nota com nº de avaliações NÃO encontrada nesta coleta", endereco: "Macapá-AP, área comercial central (endereço numerado não encontrado nesta coleta)", pq: "Diária SOB CONSULTA. Também grafado 'Equatorial Hotel' nas fontes. Telefone, site oficial e coordenadas não encontrados nesta coleta (pendência)." },
    { nome: "Ceta Ecotel", tipo: "Ecotel · citado pelo guia turismo.macapa.br (indicado para famílias)", diaria: null, nota: null, aval: null, fonteNota: "Nota com nº de avaliações NÃO encontrada nesta coleta", endereco: "Macapá-AP (endereço não encontrado nesta coleta)", pq: "Diária SOB CONSULTA — ficha mínima registrada pela citação no guia oficial de turismo; completar antes de uso comercial (pendência)." },
    { nome: "Hotel Holliday", tipo: "Hotel · Centro (a 2 min a pé do Estádio Glicério Marques)", diaria: 149, nota: 7.0, aval: 480, fonteNota: "Booking 7,0/10 em MAIS DE 480 avaliações (Quero Viajar Mais, rodada complementar de 12/12/2026) — a ficha usa o piso citado (480)", endereco: "Macapá-AP (endereço numerado não encontrado nesta coleta)", pq: "Diária 'a partir de' R$ 149 (Quero Viajar Mais, rodada complementar), faixa Econômica. Promovido de 'citado não contado' a ficha contada na rodada complementar de 12/12/2026. Telefone, site oficial e coordenadas não encontrados nesta coleta (pendência)." },
  ],
// ── HOSPEDAGENS — Mazagão (Mazagão Velho) ──────────────────────────────────
// Distrito histórico a ~30 km de Macapá (distância do escopo,
// NÃO reconfirmada em fonte nesta coleta). Base real fraca
// CONFIRMADA por fonte oficial: o Diagnóstico do Turismo no
// Amapá (Instituto Fecomércio, via Setur/AP) catalogou no
// município inteiro apenas 6 meios de hospedagem, 34
// estabelecimentos de alimentação e 14 atrativos. As fichas
// 1–3 vêm de UM ÚNICO guia antigo (TripSardou, ~694 dias) —
// NÃO verificadas, como a base as registra; a ficha 4 tem
// ficha de local ativa exibida em busca. Nenhuma diária,
// nenhuma nota. O destino funciona hoje, com segurança, como
// BATE-VOLTA de Macapá; pernoite só após recoleta.
  maz: [
    { nome: "Pousada São Tiago", tipo: "Pousada · Mazagão Velho (vista para o Rio Mutuacá) — ⚠️ NÃO VERIFICADA: fonte única antiga (TripSardou, ~694 dias)", diaria: null, nota: null, aval: null, fonteNota: "Nota NÃO encontrada nesta coleta", endereco: "Mazagão Velho, Mazagão-AP (endereço numerado não encontrado nesta coleta)", pq: "Ficha registrada pela relevância, NÃO como oferta confirmada: vem de um único guia antigo e pode estar desatualizada ou fechada — confirmar existência por Places/telefone antes de qualquer venda (pendência). Diária SOB CONSULTA; telefone, site oficial e coordenadas não encontrados nesta coleta." },
    { nome: "Hotel Mazagão", tipo: "Hotel · Centro de Mazagão (sede do município) — ⚠️ NÃO VERIFICADO: fonte única antiga (TripSardou)", diaria: null, nota: null, aval: null, fonteNota: "Nota NÃO encontrada nesta coleta", endereco: "Centro, Mazagão-AP (endereço numerado não encontrado nesta coleta)", pq: "Ficha registrada pela relevância, NÃO como oferta confirmada (guia único antigo) — confirmar existência na recoleta (pendência). Diária SOB CONSULTA; telefone, site oficial e coordenadas não encontrados nesta coleta." },
    { nome: "Pousada Rio Cajari", tipo: "Pousada de natureza (chalés simples) — ⚠️ NÃO VERIFICADA: fonte única antiga (TripSardou)", diaria: null, nota: null, aval: null, fonteNota: "Nota NÃO encontrada nesta coleta", endereco: "Mazagão-AP (localização exata não encontrada nesta coleta)", pq: "Ficha registrada pela relevância, NÃO como oferta confirmada (guia único antigo) — confirmar existência na recoleta (pendência). Diária SOB CONSULTA; telefone, site oficial e coordenadas não encontrados nesta coleta." },
    { nome: "Haras São Tiago", tipo: "Lodge/haras · Rod. AP-010, km 28", diaria: null, nota: null, aval: null, fonteNota: "Nota NÃO encontrada nesta coleta", endereco: "Rod. AP-010, s/n, km 28 — Mazagão-AP (ficha exibida em resultado de busca)", tel: "+55 96 99133-3492", lat: -0.212609, lon: -51.438185, pq: "Diária SOB CONSULTA. Ficha de local ativa exibida em busca, com coordenadas e telefone — mas SEM confirmação de que recebe turista avulso (pendência). Telefone NÃO rotulado como WhatsApp na fonte — não presumir." },
  ],
// ── HOSPEDAGENS — Oiapoque ─────────────────────────────────────────────────
// Cidade de fronteira no extremo norte do Amapá, às margens
// do rio Oiapoque, ligada a Saint-Georges-de-l'Oyapock
// (Guiana Francesa) pela Ponte Binacional. Rede de pousadas e
// hotéis simples de fronteira concentrada no eixo Honório
// Caetano da Silva / Caripunas / Santos Dumont. Fichas a
// partir de fichas Places exibidas em resultados de busca
// (status "Active"), consultadas em 12/12/2026. ⚠️ NENHUMA
// nota e NENHUMA diária foi capturada para estas 21 casas —
// nota e diária são pendência expressa, sem invenção. Nenhum
// telefone foi rotulado como WhatsApp pelas fontes.
  oia: [
    { nome: "Pousada Rota Amazônica", tipo: "Pousada · Oiapoque", diaria: null, nota: null, aval: null, fonteNota: "Nota NÃO capturada nesta rodada (ficha Places sem nota — pendência)", endereco: "Passagem Santa Terezinha, 41 — Oiapoque-AP", tel: "+55 96 98408-0901", lat: 3.843879, lon: -51.824496, pq: "Diária SOB CONSULTA (nenhum valor publicado capturado nesta rodada). Telefone NÃO rotulado como WhatsApp na fonte — não presumir." },
    { nome: "Pousada Martins", tipo: "Pousada · Oiapoque", diaria: null, nota: null, aval: null, fonteNota: "Nota NÃO capturada nesta rodada (ficha Places sem nota — pendência)", endereco: "Av. Caripunas, 49 — Oiapoque-AP", tel: "+55 96 3521-1360", lat: 3.848204, lon: -51.831327, pq: "Diária SOB CONSULTA. Telefone NÃO rotulado como WhatsApp — não presumir." },
    { nome: "Pousada Fortaleza", tipo: "Pousada · Oiapoque (quartos climatizados e com ventilador, 'do simples ao luxo'; faixa de preço moderada — ficha)", diaria: null, nota: null, aval: null, fonteNota: "Nota NÃO capturada nesta rodada (ficha Places sem nota — pendência)", endereco: "R. Honório Caetano da Silva, 635 — Oiapoque-AP", tel: "+55 96 98125-2619", lat: 3.846542, lon: -51.834816, pq: "Diária SOB CONSULTA. ⚠️ A Pousada Marinho registra o MESMO endereço (nº 635), com place_id e telefone diferentes — divergência registrada na base, sem fusão. Telefone NÃO rotulado como WhatsApp — não presumir." },
    { nome: "Pousada Thaissa", tipo: "Pousada · Oiapoque", diaria: null, nota: null, aval: null, fonteNota: "Nota NÃO capturada nesta rodada (ficha Places sem nota — pendência)", endereco: "Rua Honório Caetano da Silva, 60 — Oiapoque-AP", tel: "+55 96 3521-2334", lat: 3.843869, lon: -51.839197, pq: "Diária SOB CONSULTA. Telefone NÃO rotulado como WhatsApp — não presumir." },
    { nome: "Pousada São Cristovão", tipo: "Pousada · Oiapoque", diaria: null, nota: null, aval: null, fonteNota: "Nota NÃO capturada nesta rodada (ficha Places sem nota — pendência)", endereco: "R. Honório Caetano da Silva, 369 — Oiapoque-AP", tel: "+55 96 98128-7404", lat: 3.847036, lon: -51.834055, pq: "Diária SOB CONSULTA. Grafia da ficha da fonte: 'Cristovão', registrada como está. Telefone NÃO rotulado como WhatsApp — não presumir." },
    { nome: "Pousada Fronteira", tipo: "Pousada · Oiapoque", diaria: null, nota: null, aval: null, fonteNota: "Nota NÃO capturada nesta rodada (ficha Places sem nota — pendência)", endereco: "Rua Santos Dumont, 690 — Oiapoque-AP", tel: "+55 96 3521-2589", lat: 3.847868, lon: -51.833620, pq: "Diária SOB CONSULTA. Telefone NÃO rotulado como WhatsApp — não presumir." },
    { nome: "Pousada Marinho", tipo: "Pousada · Oiapoque", diaria: null, nota: null, aval: null, fonteNota: "Nota NÃO capturada nesta rodada (ficha Places sem nota — pendência)", endereco: "Rua Honório Caetano da Silva, 635 — Oiapoque-AP", tel: "+55 96 9187-7207", lat: 3.846659, lon: -51.835052, pq: "Diária SOB CONSULTA. ⚠️ MESMO endereço da Pousada Fortaleza (nº 635), com place_id e telefone diferentes — divergência registrada na base, sem fusão e sem escolha. Telefone NÃO rotulado como WhatsApp — não presumir." },
    { nome: "Pousada Miranda", tipo: "Pousada · Oiapoque", diaria: null, nota: null, aval: null, fonteNota: "Nota NÃO capturada nesta rodada (ficha Places sem nota — pendência)", endereco: "R. Norberto Pennafort, s/n — Oiapoque-AP", tel: "+55 96 3521-2947", lat: 3.843307, lon: -51.833642, pq: "Diária SOB CONSULTA. Telefone NÃO rotulado como WhatsApp — não presumir." },
    { nome: "Pousada Vitória", tipo: "Pousada · Oiapoque", diaria: null, nota: null, aval: null, fonteNota: "Nota NÃO capturada nesta rodada (ficha Places sem nota — pendência)", endereco: "Rua Joaquim Caetano da Silva, 720 — Oiapoque-AP", tel: "+55 96 3521-1505", lat: 3.847706, lon: -51.835541, pq: "Diária SOB CONSULTA. Telefone NÃO rotulado como WhatsApp — não presumir." },
    { nome: "Pousada Recanto da Fronteira", tipo: "Pousada · Oiapoque", diaria: null, nota: null, aval: null, fonteNota: "Nota NÃO capturada nesta rodada (ficha Places sem nota — pendência)", endereco: "Rua Honório Caetano da Silva / Av. Cabralzinho, 220 — Oiapoque-AP", tel: "+55 96 99973-3456", lat: 3.844276, lon: -51.839158, pq: "Diária SOB CONSULTA. Telefone NÃO rotulado como WhatsApp — não presumir." },
    { nome: "Pousada Caye", tipo: "Pousada · Oiapoque", diaria: null, nota: null, aval: null, fonteNota: "Nota NÃO capturada nesta rodada (ficha Places sem nota — pendência)", endereco: "Avenida Veiga Cabral, 37 — Oiapoque-AP", tel: "+55 96 99911-3422", lat: 3.846192, lon: -51.837888, pq: "Diária SOB CONSULTA. Telefone NÃO rotulado como WhatsApp — não presumir." },
    { nome: "Pousada Oiapoque Aventura", tipo: "Pousada · Oiapoque", diaria: null, nota: null, aval: null, fonteNota: "Nota NÃO capturada nesta rodada (ficha Places sem nota — pendência)", endereco: "R. Santos Dumont, 228 — Oiapoque-AP", tel: "+55 96 98423-0194", lat: 3.845895, lon: -51.837343, pq: "Diária SOB CONSULTA. Telefone NÃO rotulado como WhatsApp — não presumir." },
    { nome: "Pousada J.R.", tipo: "Pousada · Oiapoque", diaria: null, nota: null, aval: null, fonteNota: "Nota NÃO capturada nesta rodada (ficha Places sem nota — pendência)", endereco: "Av. Caripunas, 470-556 — Oiapoque-AP", tel: "+55 96 3521-1457", lat: 3.847925, lon: -51.831208, pq: "Diária SOB CONSULTA. Telefone NÃO rotulado como WhatsApp — não presumir." },
    { nome: "Espaço Vip Pousada", tipo: "Pousada · Oiapoque", diaria: null, nota: null, aval: null, fonteNota: "Nota NÃO capturada nesta rodada (ficha Places sem nota — pendência)", endereco: "Av. Barão do Rio Branco, s/n — Oiapoque-AP", tel: "+55 96 98105-1103", lat: 3.833275, lon: -51.829313, pq: "Diária SOB CONSULTA. Telefone NÃO rotulado como WhatsApp — não presumir." },
    { nome: "Hotel Chez Denise", tipo: "Hotel · Oiapoque (provável perfil franco-guianense — ver pq)", diaria: null, nota: null, aval: null, fonteNota: "Nota NÃO capturada nesta rodada (ficha Places sem nota — pendência)", endereco: "Rua Honório Caetano da Silva, 417 — Oiapoque-AP (ficha 1) × nº 451 (ficha 2) — duas fichas divergentes, registradas sem escolha", tel: "+55 96 3521-3335", lat: 3.845615, lon: -51.836786, pq: "Diária SOB CONSULTA. ⚠️ DUAS fichas divergentes da mesma casa na fonte: (1) Rua Honorio Silva, 417, tel. +55 96 3521-3335, coordenadas 3,845615, -51,836786; (2) R. Honório Caetano da Silva, 451, tel. FRANCÊS +33 612281489, coordenadas 3,845765, -51,836296 — registradas as duas, sem fusão; provável casa de perfil franco-guianense. Telefones NÃO rotulados como WhatsApp — não presumir." },
    { nome: "Novo Hotel", tipo: "Hotel · Oiapoque", diaria: null, nota: null, aval: null, fonteNota: "Nota NÃO capturada nesta rodada (ficha Places sem nota — pendência)", endereco: "Av. Nair Guarani, 17 (ao lado da Elegance) — Oiapoque-AP", tel: "+55 96 98117-8811", lat: 3.848508, lon: -51.833196, pq: "Diária SOB CONSULTA. Instagram da casa: @novohoteloiapoque. Telefone NÃO rotulado como WhatsApp — não presumir." },
    { nome: "Voyage Hotel", tipo: "Hotel · Oiapoque", diaria: null, nota: null, aval: null, fonteNota: "Nota NÃO capturada nesta rodada (ficha Places sem nota — pendência)", endereco: "R. Honório Caetano da Silva, s/n — Oiapoque-AP", tel: "+55 96 99171-0973", lat: 3.846099, lon: -51.835638, pq: "Diária SOB CONSULTA. Telefone NÃO rotulado como WhatsApp — não presumir." },
    { nome: "Hotel Voyage 2", tipo: "Hotel · Oiapoque (segunda unidade da rede Voyage)", diaria: null, nota: null, aval: null, fonteNota: "Nota NÃO capturada nesta rodada (ficha Places sem nota — pendência)", endereco: "Av. Caripunas, 60 — Oiapoque-AP", tel: "+55 96 92000-1739", lat: 3.844174, lon: -51.829622, pq: "Diária SOB CONSULTA. Telefone NÃO rotulado como WhatsApp — não presumir." },
    { nome: "Hotel Parking Priv", tipo: "Hotel · Oiapoque", diaria: null, nota: null, aval: null, fonteNota: "Nota NÃO capturada nesta rodada (ficha Places sem nota — pendência)", endereco: "Rua Santos Dumont, 299 — Oiapoque-AP", tel: "+55 96 98128-4544", lat: 3.846959, lon: -51.835455, pq: "Diária SOB CONSULTA. Grafia da ficha da fonte: 'Hotel Parkig Priv' — registrada aqui sem correção no registro da divergência; o nome da ficha usa a grafia legível da tabela da base. Telefone NÃO rotulado como WhatsApp — não presumir." },
    { nome: "Hotel do Norte", tipo: "Hotel · Oiapoque", diaria: null, nota: null, aval: null, fonteNota: "Nota NÃO capturada nesta rodada (ficha Places sem nota — pendência)", endereco: "Av. Nair Guarani, 95 — Oiapoque-AP", tel: "+55 96 98119-7649", lat: 3.848203, lon: -51.833181, pq: "Diária SOB CONSULTA. Telefone NÃO rotulado como WhatsApp — não presumir." },
    { nome: "Hotel Case Creole", tipo: "Hotel · Oiapoque", diaria: null, nota: null, aval: null, fonteNota: "Nota NÃO capturada nesta rodada (ficha Places sem nota — pendência)", endereco: "Av. Coaraci Nunes, 620-702 — Oiapoque-AP", tel: "+55 96 3521-2821", lat: 3.842732, lon: -51.832598, pq: "Diária SOB CONSULTA. Telefone NÃO rotulado como WhatsApp — não presumir." },
  ],
// ── HOSPEDAGENS — Serra do Navio ───────────────────────────────────────────
// Vila planejada do ciclo do manganês da ICOMI (projeto de
// Oswaldo Bratke), patrimônio tombado pelo Iphan, no centro
// do Amapá. Base MÍNIMA real: 1 hospedagem VERIFICADA (ficha
// Places ativa em 12/12/2026). As 2 casas registradas só em
// fonte de 2010 (Hotel Serra do Navio e Pousada Borboleta,
// com diárias históricas de R$ 60–80 de jan/2010, NÃO
// vigentes) ficam FORA desta carga — só em AP_PENDENCIAS.
  sdn: [
    { nome: "Hotel Serra Norte", tipo: "Hotel · Serra do Navio — ÚNICA hospedagem verificada do destino (ficha Places ativa, 12/12/2026)", diaria: null, nota: 8.0, aval: 6, fonteNota: "Google 4,0/5 em apenas 6 avaliações (ficha Places), convertido ×2 para a escala 0–10 da ficha — AMOSTRA PEQUENA, registrada com a cautela da base", endereco: "R. Três Primária, 1326-1582 — Serra do Navio-AP", tel: "+55 96 98806-4101", site: "hotelsserranorte.placeweb.site", lat: 0.892989, lon: -52.002271, pq: "Diária SOB CONSULTA (nenhum valor publicado localizado); faixa de preço moderada (ficha). Telefone NÃO rotulado como WhatsApp na fonte — não presumir. As outras duas casas citadas para o destino (Hotel Serra do Navio e Pousada Borboleta) constam SÓ de fonte de 2010, sem existência atual confirmada, e ficam FORA desta carga, como pendência de verificação — os valores de 2010 delas NÃO são usados." },
  ],
};

// ── RESTAURANTES — Macapá ──────────────────────────────────────────────────
// A cena confirmada é a da orla/Santa Inês (camarão no bafo,
// açaí com peixe/camarão, tacacá no fim da tarde) + peixaria
// da orla central e o Mercado Central. NENHUM preço de prato
// foi publicado nas fontes desta coleta — tudo "sob
// consulta" — e NENHUMA nota com nº de avaliações foi
// capturada para as casas de Macapá (pendência expressa, sem
// nota inventada). Casas citadas de passagem e NÃO contadas:
// restaurantes da Praia da Fazendinha e do Complexo do Araxá,
// sem nome individual confirmado.
export const AP_ESTABLISHMENTS: Record<string, SeedEstab[]> = {
  mcp: [
    { nome: "João do Camarão", tipo: "Camarão no bafo e cozinha de rio · Santa Inês (polo de camarão/açaí da orla)", rExt: null, nAval: null, fonteNota: "Nota com nº de avaliações NÃO encontrada nesta coleta", endereco: "Rua André de Oliveira Costa, 772 — Santa Inês, Macapá-AP (Viaja na Milha, citando Labra 'onde comer em Macapá', 20/02/2026)", pq: "Preço SOB CONSULTA — a fonte recomenda olhar o preço no cardápio antes de pedir. Contato e coordenadas não encontrados nesta coleta." },
    { nome: "Guarnição Açaí", tipo: "Açaí no modo local (tomado com peixe ou camarão) · Santa Inês", rExt: null, nAval: null, fonteNota: "Nota com nº de avaliações NÃO encontrada nesta coleta", endereco: "Rua André de Oliveira Costa, 1032 — Santa Inês, Macapá-AP (Viaja na Milha via Labra, 20/02/2026)", pq: "Preço SOB CONSULTA. Contato e coordenadas não encontrados nesta coleta." },
    { nome: "Na Beira", tipo: "Cozinha de rio com vista do Amazonas, no complexo da Rampa do Açaí (píer em T de 60 m, açaiteria, restaurantes e mirante de 120 m² — Prefeitura) · Santa Inês", rExt: null, nAval: null, fonteNota: "Nota com nº de avaliações NÃO encontrada nesta coleta", endereco: "Rampa do Açaí, orla — Santa Inês, Macapá-AP (Viaja na Milha)", pq: "Preço SOB CONSULTA. Contato e coordenadas não encontrados nesta coleta." },
    { nome: "Amazonas Peixaria", tipo: "Peixes amazônicos — 'um dos restaurantes mais conhecidos, especializado em peixes' (Viagens e Caminhos) · Orla, em frente à Casa do Artesão", rExt: null, nAval: null, fonteNota: "Nota com nº de avaliações NÃO encontrada nesta coleta", endereco: "Orla de Macapá, em frente à Casa do Artesão — Macapá-AP (endereço numerado não encontrado nesta coleta)", pq: "Preço SOB CONSULTA. Contato e coordenadas não encontrados nesta coleta." },
    { nome: "Mercado Central de Macapá", tipo: "Praça de alimentação do mercado — peixe e camarão frito com açaí e tacacá; 'ponto clássico para provar peixes regionais' (Vai de Promo) · Centro/orla", rExt: null, nAval: null, fonteNota: "Nota com nº de avaliações NÃO encontrada nesta coleta", endereco: "Centro/orla, Macapá-AP (endereço numerado não encontrado nesta coleta)", pq: "Preço SOB CONSULTA (preço no balcão/cardápio). Contato e coordenadas não encontrados nesta coleta." },
    { nome: "Colonial Kilo's", tipo: "Buffet por quilo — 'ótimo buffet' (Viagens e Caminhos) · Centro, próximo ao Amapá Hotel", rExt: null, nAval: null, fonteNota: "Nota com nº de avaliações NÃO encontrada nesta coleta", endereco: "Centro, Macapá-AP, próximo ao Amapá Hotel (endereço numerado não encontrado nesta coleta)", pq: "Preço SOB CONSULTA. Contato e coordenadas não encontrados nesta coleta." },
    { nome: "V8 Gastronomia", tipo: "Brasileira/regional amapaense — casquinha de caranguejo, camarão pitu no bafo, peixe crocante, caldeirada mista, peixe grelhado com redução de tucupi", rExt: null, nAval: null, fonteNota: "Notas NÃO capturadas com nº de avaliações nesta coleta", endereco: "Rua Claudomiro de Moraes, 360 — Macapá-AP", tel: "+55 96 97400-7883", site: "menu.cardapioweb.com", lat: 0.025635, lon: -51.076709, pq: "Preço SOB CONSULTA (a ficha marca 'price level: inexpensive', sem valores de cardápio capturados). Telefone da ficha — NÃO rotulado como WhatsApp na fonte; não presumir. Horários da ficha: dom 12h–0h; ter–qua 19h–0h; qui–sex 17h–0h; sáb 12h–0h. Cardápio web da casa no site registrado." },
    { nome: "Restaurante do Trapiche Eliezer Levy", tipo: "Restaurante do atrativo — funciona dentro do Trapiche Eliezer Levy (reaberto em 27/12/2024), com sorveteria e bondinho · Orla/Centro", rExt: null, nAval: null, fonteNota: "Nota com nº de avaliações NÃO encontrada nesta coleta", endereco: "Trapiche Eliezer Levy, orla do Amazonas, Centro — Macapá-AP", pq: "Preço SOB CONSULTA. Contato e coordenadas não encontrados nesta coleta." },
    { nome: "Forte Burger e Restaurante do Forte", tipo: "Restaurantes internos do Hotel do Forte — o Forte Burger (hamburgueria) e o restaurante do Forte · R. Beira Rio, 248", rExt: null, nAval: null, fonteNota: "Notas NÃO capturadas nesta rodada", endereco: "Dentro do Hotel do Forte, R. Beira Rio, 248 — Macapá-AP", pq: "Existência confirmada pela descrição da própria casa (exibida em resultado de busca, 12/12/2026) — ficha mínima registrada pela existência confirmada; cardápio, preços e notas pendentes. Preço SOB CONSULTA." },
  ],
// ── RESTAURANTES — Mazagão ─────────────────────────────────────────────────
  maz: [
    { nome: "Restô da Lucinha", tipo: "Peixes, carnes, camarão, açaí e sucos · Mazagão Velho (Instagram @restodalucinha.mzgv)", rExt: null, nAval: null, fonteNota: "Nota com nº de avaliações NÃO encontrada nesta coleta", endereco: "Mazagão Velho, Mazagão-AP (endereço numerado não encontrado nesta coleta)", pq: "Casa ATIVA em 2026: post da própria casa no Instagram em 27/07/2026 agradecendo o público da Festa de São Tiago 2026. Preço SOB CONSULTA; telefone e coordenadas não encontrados nesta coleta." },
    { nome: "Restaurante São Tiago", tipo: "Peixes e frutos do mar frescos · Mazagão Velho — ⚠️ NÃO VERIFICADO (fonte única antiga, TripSardou)", rExt: null, nAval: null, fonteNota: "Nota com nº de avaliações NÃO encontrada nesta coleta", endereco: "Mazagão Velho, Mazagão-AP (endereço não encontrado nesta coleta)", pq: "NÃO verificado — confirmar existência na recoleta antes de divulgar (pendência). O guia local (amapaguiadeturismo.com.br) indica para Mazagão Velho o modelo de almoço em restaurante comunitário ou residência cadastrada (filhote assado, pirapitinga frita, camarão regional, maniçoba festiva e açaí). Preço SOB CONSULTA." },
  ],
// ── RESTAURANTES — Oiapoque ────────────────────────────────────────────────
  oia: [
    { nome: "Restaurante Sabor Brasileiro", tipo: "Brasileira caseira (bife de fígado acebolado, bife a cavalo, assado de panela, filé de peixe frito, bife a milanesa) · Oiapoque — faixa econômica (ficha)", rExt: null, nAval: null, fonteNota: "Nota NÃO capturada nesta rodada", endereco: "Av. Barão do Rio Branco, 151A — Oiapoque-AP (ficha duplicada na fonte — ver pq)", tel: "+55 68 99971-8551", site: "rtesab.vercel.app", lat: 3.846052, lon: -51.835989, pq: "⚠️ O telefone da ficha tem DDD 68 (Acre) numa ficha do Amapá (DDD 96) — registrado EXATAMENTE como na fonte, com alerta de provável erro da ficha: confirmar antes de usar. Ficha DUPLICADA na fonte: 'Avenida Rio Branco 151, Campeche', com coordenadas divergentes 3,846052, -51,835989 × 3,844765, -51,837112 — registradas as duas, sem arbitragem (a ficha usa o primeiro par). Horário da ficha: seg–sáb 8h–16h. Preço de prato SOB CONSULTA." },
    { nome: "Restaurante e Pizzaria Rodeios", tipo: "Restaurante e pizzaria · Oiapoque — faixa econômica (ficha)", rExt: 5.0, nAval: 4, fonteNota: "Google 5,0/5 em apenas 4 avaliações — AMOSTRA MÍNIMA: registrada com a cautela expressa da base, sem uso promocional da nota", endereco: "R. Pres. Kennedy, 406 — Oiapoque-AP", tel: "+55 96 3521-2517", lat: 3.845281, lon: -51.833718, pq: "Horário da ficha: todos os dias 17h–0h. Preço de prato SOB CONSULTA. Telefone NÃO rotulado como WhatsApp — não presumir." },
  ],
// ── RESTAURANTES — Serra do Navio: 0 COLETADOS nesta base ──────────────────
// Nenhum restaurante foi localizado com ficha mínima na
// rodada complementar — pendência expressa em AP_PENDENCIAS.
// Não inventar: a alimentação do visitante hoje se apoia,
// pelo que as fontes mostram, nos hotéis/pousadas e em casas
// locais sem presença digital capturável nesta coleta.
};

// ── PASSEIOS — Macapá ──────────────────────────────────────────────────────
export const AP_TOURS: Record<string, SeedTour[]> = {
  mcp: [
    { nome: "Fortaleza de São José de Macapá", tipo: "Maior fortificação colonial portuguesa da Amazônia (1764–1782, eng. Henrique Antônio Gallúcio), tombada pelo Iphan em 1950, museu desde 2007, à beira do Amazonas, com Parque do Forte e Pedra do Guindaste no entorno · R. Cândido Mendes, 1611, Centro", preco: 0, precoTipo: "entrada", duracao: "Livre (sugerido: 2h–3h)", inclui: "Entrada GRATUITA (Cadastro Nacional de Museus do Ibram, atualizado em 16/09/2026). Horário DIVERGENTE entre fontes, registrado sem escolha: ter–dom 8h–17h30 (Ibram via WebBusca; Agência Amapá — 'horário inalterado' durante o restauro) × 8h–17h (Ibram via Viajandar, conferência de 02/11/2026) × 9h–17h (Dica de Viagens). ⚠️ EM RESTAURO por etapas, com funcionamento normal e entrada EXCLUSIVAMENTE pela lateral sul (sentido Parque do Forte) — Agência Amapá/Governo do AP. Visita guiada sem agendamento (Ibram via WebBusca).", rExt: 4.7, nAval: 5900, fonteNota: "Google 4,7/5 em ~5.900 avaliações (Viaja na Milha, citando Google Maps, 17–18/11/2026) — a ficha usa o piso aproximado citado (5.900); atração mais bem avaliada da cidade segundo o guia", fonte: "Cadastro Nacional de Museus do Ibram; Agência Amapá (Governo do AP), 12/12/2026" },
    { nome: "Museu Sacaca", tipo: "Museu de Desenvolvimento Sustentável Sacaca — museu a céu aberto do IEPA sobre modos de vida ribeirinhos, indígenas e quilombolas (Casa dos Ribeirinhos sobre palafitas, Casa das Parteiras da Floresta, maloca Waiãpi, casa de farinha, barco regatão), em homenagem ao Mestre Sacaca · Av. Feliciano Coelho, 1509, Trem", preco: null, duracao: "Meio dia (sugerido)", inclui: "Horário (Ibram): ter–dom 8h30–17h30, FECHA às segundas. ⚠️ Gratuidade AFIRMADA por guias recentes (Dica de Viagens, rev. 14/11/2026; Viaja na Milha) × NÃO confirmada pelo Cadastro do Ibram consultado — NÃO prometer entrada gratuita como fato oficial fechado; confirmar no IEPA/site do museu (pendência).", rExt: 4.7, nAval: 3964, fonteNota: "Google 4,7/5 em 3.964 avaliações (Viaja na Milha, citando Google Maps)", fonte: "Ibram; Viaja na Milha, 12/12/2026" },
    { nome: "Trapiche Eliezer Levy e Orla do Amazonas", tipo: "Píer histórico (inaugurado em 1945) sobre o Amazonas, com bondinho elétrico, restaurante, sorveteria, área coberta e praça; a orla de Macapá tem ~6 km de calçadão/ciclovia com quiosques, da Fortaleza ao Trapiche · Centro", preco: null, duracao: "Livre (sugerido: fim de tarde, pôr do sol)", inclui: "REABERTO em 27/12/2024 após mais de uma década fechado (Prefeitura de Macapá) — em ago/2023 estava fechado; situação superada. Centro de Atendimento ao Turista da Prefeitura no local, todos os dias 8h–18h (notícia de inauguração, mar/2025). Extensão DIVERGENTE: 386 m (Viagens e Caminhos) × 427,36 m (Prefeitura via WebBusca) — registrados os dois, sem escolha. NENHUMA cobrança de acesso localizada nesta coleta — não afirmar gratuidade oficial; bondinho e restaurante sob consulta.", rExt: 3.8, nAval: 893, fonteNota: "Google 3,8/5 em 893 avaliações (Viaja na Milha) — a mais baixa entre os pontos do guia: ir pela vista e pelo pôr do sol, não pela estrutura", fonte: "Prefeitura de Macapá via WebBusca; Viaja na Milha, 12/12/2026" },
    { nome: "Monumento Marco Zero do Equador, Estádio Zerão e Parque Meio do Mundo", tipo: "Obelisco de ~30 m (1987) sobre a Linha do Equador, com abertura circular no topo — nos equinócios o sol atravessa a abertura e projeta a luz sobre a linha; foto clássica com um pé em cada hemisfério. Ao lado, o Estádio Milton Corrêa (Zerão), cuja linha de meio-campo coincide com o Equador, e o Parque Meio do Mundo · Jardim Marco Zero, zona sul, ~5,5 km do Centro", preco: 0, precoTipo: "entrada", duracao: "Livre (sugerido: 1h–2h)", inclui: "Acesso livre/grátis segundo guias (Dica de Viagens; Viaja com Gus) — NENHUMA fonte oficial de cobrança localizada; horário divergente entre guias (9h–17h × 24h para a área externa). ⚠️ EM RESTAURAÇÃO/REQUALIFICAÇÃO em 2026 (obra de R$ 6,6 milhões do Governo do AP, noticiada em março/2026): acesso ao obelisco e às áreas superiores pode estar restrito ou alterado — não prometer acesso pleno sem checagem local imediata. O Zerão está em revitalização em 2026: visita só externa, não prometer entrada nem jogo (ingressos 'a partir de aprox. R$ 20–60' são referência de guia, NÃO tarifa oficial). ⚠️ O fenômeno do sol na abertura só ocorre nos EQUINÓCIOS (março e setembro) — dezembro NÃO tem o fenômeno. Parque Meio do Mundo: entrada gratuita, ter–dom 8h–11h e 16h–22h (fonte única de guia, não oficial).", fonte: "Governo do AP via The Brazil Scope; Dica de Viagens; Viaja com Gus, 12/12/2026" },
    { nome: "Casa do Artesão Amapaense", tipo: "Artesanato local (peças das culturas regionais, cerâmica) — ponto da orla central citado por todos os guias como parada padrão do circuito Centro/orla", preco: null, duracao: "Livre (sugerido: 30 min–1h)", inclui: "Preço e horário NÃO encontrados nesta coleta — sob consulta. Endereço numerado não encontrado (pendência).", fonte: "Guias de Macapá consultados em 12/12/2026" },
    { nome: "Balneário da Fazendinha", tipo: "Balneário a ~15–16 km do Centro, único balneário do Amapá às margens do Amazonas (Prefeitura), com restaurantes de camarão no bafo — há concurso anual do prato entre as casas da região", preco: null, duracao: "Meio dia (sugerido)", inclui: "Preço SOB CONSULTA (nenhum valor de restaurante/barco publicado nesta coleta). A programação do Macapá Verão é de JULHO — fora de época em dezembro. Passeio de barco pela APA da Fazendinha citado pela Prefeitura, mas operador, preço e operação em dezembro NÃO confirmados — não vender sem recoleta (pendência).", fonte: "Prefeitura de Macapá via WebBusca; Destino do Sonho, 12/12/2026" },
    { nome: "Bioparque da Amazônia", tipo: "Parque de natureza com trilhas e tirolesa", preco: null, duracao: "Meio dia (sugerido)", inclui: "Horário de guia: qua–dom 9h–17h (Destino do Sonho; Vai de Promo). Preço NÃO encontrado nesta coleta — sob consulta. Ficha mínima; completar antes de uso comercial (pendência).", fonte: "Vai de Promo; Destino do Sonho, 12/12/2026" },
    { nome: "Comunidade e APA do Rio Curiaú", tipo: "Área quilombola e de proteção ambiental próxima a Macapá — banho de rio e cultura do Marabaixo citada nos guias", preco: null, duracao: "Meio dia (sugerido)", inclui: "⚠️ PASSEIO DE JANELA SECA: 'Curiaú fica para a janela sem chuva' (Viaja na Milha) — dezembro é o FIM da janela seca; a viabilidade deve ser checada localmente perto da viagem. Preço e operador NÃO encontrados nesta coleta — sob consulta. Ficha mínima — não vender sem recoleta (pendência).", fonte: "Viaja na Milha, 12/12/2026" },
  ],
// ── PASSEIOS — Mazagão ─────────────────────────────────────────────────────
  maz: [
    { nome: "Festa de São Tiago (Mazagão Velho)", tipo: "Festa religiosa/cultural ininterrupta desde o séc. XVIII — missas e procissões, cavalhadas, encenação da batalha entre mouros e cristãos, música, dança, gastronomia e feira de artesanato; patrimônio vivo afro-amazônico/lusófono", preco: null, duracao: "16 a 28 de julho (sazonal)", inclui: "⚠️ SAZONAL: a festa acontece de 16 a 28 de JULHO — em dezembro está FORA DE ÉPOCA. Registrar como motivo de viagem de julho; em dezembro, o que se visita é a vila e a igreja SEM a festa. Edição 2026 confirmada como realizada (post do Restô da Lucinha, 27/07/2026). Nenhuma cobrança localizada (festa de rua/comunitária — não afirmar gratuidade oficial).", fonte: "Setur/AP (turismoamapa.com.br); TripSardou; guia local, 12/12/2026" },
    { nome: "Igreja de São Tiago e conjunto histórico de Mazagão Velho", tipo: "Igreja do séc. XVIII e casario/ruínas da vila fundada em 23/01/1770 para abrigar famílias transferidas da Mazagão portuguesa no Marrocos (Setur/AP) — o Iphan destaca Mazagão Velho entre os lugares históricos do interior do Amapá; passeio a pé pela vila com guias locais citados pelos guias", preco: null, duracao: "Livre (sugerido: 1h–2h, no bate-volta de Macapá)", inclui: "Visita externa livre presumida pelos guias, SEM confirmação oficial capturada nesta coleta. Nome oficial da igreja e estado das ruínas divergem entre guias genéricos — ficha a completar, sem arbitrar (pendência).", fonte: "Setur/AP (turismoamapa.com.br); Iphan via WebBusca, 12/12/2026" },
    { nome: "Orla do Rio Mutuacá", tipo: "Contemplação da paisagem ribeirinha, cotidiano dos moradores e registro fotográfico (guia local); banho de rio citado por guia genérico", preco: null, duracao: "Livre", inclui: "Espaço público, sem preço. Operação em dezembro (chuva/nível do rio) NÃO confirmada nesta coleta.", fonte: "amapaguiadeturismo.com.br, 12/12/2026" },
    { nome: "Casa do Artesão de Mazagão Velho e artesanato local", tipo: "Artesanato inspirado nas culturas Cunani e Maracá — cerâmicas e objetos de artesãos da comunidade (guia local)", preco: null, duracao: "Livre (sugerido: 30 min)", inclui: "Preço e horário NÃO encontrados nesta coleta — sob consulta.", fonte: "amapaguiadeturismo.com.br, 12/12/2026" },
    { nome: "Cachoeira do Rio Maracá e Lago do Ajuruxi", tipo: "Natureza — destaques naturais do município de Mazagão segundo a Setur/AP", preco: null, duracao: "A confirmar", inclui: "⚠️ FICHA MÍNIMA DE CONTEXTO — NÃO VENDER sem recoleta: distâncias, acesso por estrada de chão, preço e status em dezembro NÃO encontrados/confirmações nesta coleta (pendência).", fonte: "Setur/AP (turismoamapa.com.br), 12/12/2026" },
  ],
// ── PASSEIOS — Oiapoque ────────────────────────────────────────────────────
  oia: [
    { nome: "Museu Kuahí dos Povos Indígenas", tipo: "Museu dos povos indígenas do Oiapoque (Karipuna, Palikur, Galibi Marworno, Galibi Kalina) — acervo de mais de 500 peças etnográficas e arqueológicas, plataforma Tainacan, biblioteca e loja de artesanato; gestão integral das etnias · Av. Barão do Rio Branco, 160, Oiapoque-AP", preco: 0, precoTipo: "entrada", duracao: "Livre (sugerido: 1h–2h)", inclui: "Entrada GRATUITA (Instituto Iepé). REINAUGURADO em 19/07/2025, após fechamento de 2014 a jul/2025 (SciELO; Agência Amapá). Horário DIVERGENTE, registrado sem escolha: ter–dom 9h–17h (Agência Amapá) × ter–sex 10h–12h e 14h–16h (ficha Places) — confirmar localmente. Cadastrado no visite.museus.gov.br (Ibram). Tel. do museu: +55 96 3521-3293.", tel: "+55 96 3521-3293", fonte: "Agência Amapá (Governo do AP); Instituto Iepé, 12/12/2026" },
    { nome: "Ponte Binacional do Oiapoque e travessia à Guiana Francesa", tipo: "Experiência de fronteira — travessia a pé ou de veículo pela ponte sobre o rio Oiapoque até Saint-Georges-de-l'Oyapock (Guiana Francesa, departamento francês — DROM, fora do espaço Schengen)", preco: null, duracao: "Livre (controle de entrada na PAF de Saint-Georges: todos os dias, 7h–19h)", inclui: "Ponte ABERTA ao tráfego desde 20/03/2017. A travessia em si não tem tarifa localizada nesta coleta; os custos são os do seguro/documentos do lado francês (valores em EUR registrados SEM conversão). DOCUMENTOS — regra oficial da Embaixada da França no Brasil: desde 31/07/2026, brasileiros NÃO precisam de visto de curta duração para a Guiana Francesa — suspensão em TESTE de 6 meses (expira ~31/01/2027; renovação não publicada até 28/11/2026) — REVALIDAR a regra antes de viagens a partir de fev/2027. Estadas de até 30 dias por período de 6 meses. Exigências: passaporte válido por 3+ meses além da data de saída; seguro-viagem com cobertura médica ≥ € 30.000; comprovante de hospedagem (reserva ou attestation d'accueil); comprovação de recursos suficientes; certificado internacional de vacinação contra febre amarela (vacina ≥ 10 dias antes). A isenção NÃO cobre atividade comercial/trabalho. Controle de saída na Polícia Federal em Oiapoque. Veículo: CNH + PID, CRLV e seguro auto internacional; sem seguro válido, seguro temporário na alfândega francesa por ~€ 95/15 dias. ⚠️ Guias anteriores a 31/07/2026 que listam visto consular francês obrigatório estão DESATUALIZADOS — vale a página da Embaixada da França. A travessia é registrada como FATO DE ACESSO com esta ressalva — nenhuma travessia é prometida.", fonte: "Embaixada da França no Brasil (regra reproduzida por guias atualizados em 28/11/2026); Wikipedia EN, 12/12/2026" },
    { nome: "Parque Nacional Montanhas do Tumucumaque — Polo Oiapoque (Cachoeira do Anotaie e Vila Brasil)", tipo: "Acesso fluvial ao maior parque nacional de floresta tropical do mundo a partir de Oiapoque: Cachoeira do Anotaie (rio Anotaie, ~40 km de voadeira da sede, com camping na base da cachoeira) e Vila Brasil (comunidade em frente a Camopi, na Guiana Francesa) — plano de manejo do ICMBio", preco: null, duracao: "Expedição (vários dias)", inclui: "Regime geral do parque: SEM cobrança de ingresso, mas com AUTORIZAÇÃO PRÉVIA do ICMBio e guia/operadores autorizados obrigatórios (ver a ficha do Polo Amapari, em Serra do Navio). Preço e operador NÃO localizados nesta coleta — sob consulta; expedição fluvial a confirmar com operador local/ICMBio antes de qualquer venda. ⚠️ A estação chuvosa (dez–jun) dificulta as expedições — dezembro é janela ruim.", fonte: "Wikipedia, citando o plano de manejo do ICMBio; ICMBio via guia, 12/12/2026" },
  ],
// ── PASSEIOS — Serra do Navio ──────────────────────────────────────────────
  sdn: [
    { nome: "Vila histórica da ICOMI e Parque Natural Municipal do Cancão", tipo: "Conjunto urbano planejado dos anos 1950 (projeto urbanístico de Oswaldo Bratke para a ICOMI, ciclo do manganês), tombado pelo Iphan; o Parque Natural Municipal do Cancão é a opção de natureza acessível para visitas curtas de 1–2 dias", preco: null, duracao: "Livre (sugerido: 1 dia)", inclui: "Preço e horário NÃO localizados nesta coleta — sob consulta. Contextos citados em fonte antiga (2010), NÃO reconfirmados para 2026: Festa da Mina (julho), Baile das Flores e o beija-flor brilho-de-fogo — espécie rara registrada no Brasil só nesta região, citado como atrativo de observação.", fonte: "Dissertação UFPA (2010); guia Big Viagem, 12/12/2026" },
    { nome: "Parque Nacional Montanhas do Tumucumaque — Polo Amapari (expedição)", tipo: "Maior parque nacional de floresta tropical do mundo (mais de 3,8 milhões de ha — ICMBio). Acesso pelo Polo Amapari: de Serra do Navio/Pedra Branca do Amapari, ~90 km de voadeira pelo rio Amapari até a base rústica (acampamento em rede); trilhas sinalizadas citadas: Trilha da Copaíba e Caminhos do Tumucumaque", preco: null, duracao: "Expedições típicas de 4–7 dias", inclui: "REGRAS (ICMBio, via guia atualizado): SEM cobrança de ingresso, mas exige AUTORIZAÇÃO PRÉVIA e planejamento com o ICMBio + expedição fluvial especializada; guia/operadores autorizados OBRIGATÓRIOS. Contato ICMBio (Macapá): (96) 3243-1555 · icmbioamapacentral@icmbio.gov.br. Operador citado: Amapá Eco Camping (expedição de 4 dias) — preço vigente não localizado. ⚠️ SAZONALIDADE: a estação chuvosa (dez–jun) dificulta as expedições (rios cheios, trilhas alagadas) — DEZEMBRO É A JANELA RUIM; a estação seca é a preferida. NÃO vender expedição de dezembro sem confirmação direta do ICMBio/operador.", tel: "+55 96 3243-1555", email: "icmbioamapacentral@icmbio.gov.br", fonte: "ICMBio via Big Viagem (atualizado ~12 dias antes de 12/12/2026); Mercadizar" },
  ],
};

// ── DESTINOS DO AMAPÁ ──────────────────────────────────────────────────────
// Parâmetros por destino no padrão das cargas anteriores:
// hotelDia/alimDia = média diária de referência da base
// coletada; vooBase/vooKm = referência de tarifa aérea; road
// = parâmetro do modelo pelo corredor de Belém (rodovia até
// Belém + travessia do Amazonas — Macapá NÃO tem ligação por
// estrada com o resto do país, fato travado da base) a partir
// das 4 origens canônicas (for/nat/rec/jpa), base em Macapá
// (hub do estado, aeroporto MCP) + acréscimo real de cada
// destino (BR-156 para o Oiapoque, AP-010 para Mazagão,
// corredor Santana/Serra do Navio, conforme a base); pop em
// milhões (IBGE); desloc = peso de deslocamento interno;
// nota = avaliação editorial da base (mesma régua das cargas
// anteriores); fit = afinidade 0–1 por perfil; transferH =
// tempo do aeroporto de Macapá (MCP) até o destino. NENHUM
// dos 4 destinos tem taxa de visita lançada: nenhuma taxa
// municipal/estadual de turismo vigente foi localizada nas
// fontes de 12/12/2026 para destino algum do AP (ver
// cabeçalho) — taxa zero, nunca inventar.
export const AP_DESTINATIONS: SeedDest[] = [
  { id: "mcp", nome: "Macapá", micro: "ap-macapa", lat: 0.027275, lon: -51.052755, busca: "Macapá, AP", hotelDia: 260, alimDia: 110, vooBase: 600, vooKm: 0.5, road: { for: { km: 2680, h: 56 }, nat: { km: 2960, h: 62 }, rec: { km: 3360, h: 67 }, jpa: { km: 3130, h: 64 } }, pop: 0.44, desloc: 3, nota: 7.2, fit: { descanso: 0.5, praia: 0.3, gastronomia: 0.8, cultura: 0.9, aventura: 0.4, hotel: 0.6, regiao: 0.9 }, transferH: 0.3, taxaFixa: 0, taxaDia: 0, taxaUnica: 0,
    snapNote: "Base real coletada em 12/12/2026 (fontes na ficha de cada casa). Capital do Amapá (~443 mil hab., Censo 2022), única capital brasileira cortada pela Linha do Equador, à margem do Rio Amazonas. ⚠️ MACAPÁ NÃO TEM LIGAÇÃO POR ESTRADA com o resto do país — a chegada é aérea (Aeroporto Internacional de Macapá, ~3 km do Centro) ou fluvial; hospedagem concentrada no Centro e na orla. O miolo turístico é barato e majoritariamente gratuito: Fortaleza de São José GRATUITA (Ibram; em restauro por etapas, aberta com entrada pela lateral sul; horário divergente entre fontes), Museu Sacaca (gratuidade afirmada por guias × não confirmada pelo Ibram — não prometer), Trapiche Eliezer Levy REABERTO em 27/12/2024 (nota Google 3,8 — ir pela vista), Marco Zero do Equador EM OBRA de requalificação em 2026 (acesso pode estar restrito; o fenômeno do equinócio NÃO ocorre em dezembro). Hospedagem: 13 casas centrais e funcionais, 6 com diária 'a partir de' de guia/agregador (R$ 149–296) e 7 sob consulta — nenhuma tarifa oficial fechada. Restaurantes: 9 fichas (orla/Santa Inês: camarão no bafo, açaí com peixe, tacacá), NENHUM preço de prato publicado e nenhuma nota com nº capturada — tudo 'sob consulta'. Sazonalidade: estação seca ≈ julho a dezembro — dezembro é o FIM da janela seca/transição; na época chuvosa, Fortaleza e Sacaca são os passeios 'entre uma pancada e outra' e Curiaú/orla ficam para a janela sem chuva. Taxa municipal/estadual de turismo NÃO localizada em nenhuma fonte — nenhuma taxa é cobrada neste destino." },
  { id: "maz", nome: "Mazagão (Mazagão Velho)", micro: "ap-mazagao", lat: -0.1075, lon: -51.2869, busca: "Mazagão Velho, Mazagão, AP", hotelDia: 150, alimDia: 80, vooBase: 620, vooKm: 0.5, road: { for: { km: 2710, h: 57 }, nat: { km: 2990, h: 63 }, rec: { km: 3390, h: 68 }, jpa: { km: 3160, h: 65 } }, pop: 0.022, desloc: 1, nota: 6.8, fit: { descanso: 0.7, praia: 0.2, gastronomia: 0.5, cultura: 0.9, aventura: 0.3, hotel: 0.2, regiao: 0.7 }, transferH: 1, taxaFixa: 0, taxaDia: 0, taxaUnica: 0,
    snapNote: "Base real coletada em 12/12/2026 (fontes na ficha de cada casa). Distrito histórico de Mazagão Velho, vila fundada em 23/01/1770 para abrigar famílias transferidas da Mazagão portuguesa no Marrocos (Setur/AP), a ~30 km de Macapá (distância do escopo — NÃO reconfirmada em fonte nesta coleta; os guias tratam como bate-volta de Macapá). ⚠️ BASE REAL FRACA CONFIRMADA POR FONTE OFICIAL: o Diagnóstico do Turismo no Amapá (Instituto Fecomércio, via Setur/AP) catalogou no município inteiro apenas 6 meios de hospedagem, 34 estabelecimentos de alimentação e 14 atrativos. Hospedagem: 4 fichas — 3 de UM ÚNICO guia antigo (TripSardou, ~694 dias), marcadas NÃO VERIFICADAS nas próprias fichas (podem estar desatualizadas ou fechadas), e 1 haras com ficha ativa em busca; NENHUMA diária e NENHUMA nota. O destino funciona hoje, com segurança, como BATE-VOLTA de Macapá; pernoite só após recoleta telefônica/Places. Restaurantes: 2 (Restô da Lucinha, ativo em 2026; Restaurante São Tiago, não verificado) — o modelo local citado é o de almoço comunitário/residência cadastrada. FESTA DE SÃO TIAGO: 16 a 28 de JULHO — em dezembro está FORA DE ÉPOCA; em dezembro visita-se a vila e a igreja sem a festa. Nenhuma taxa ao visitante foi localizada — nenhuma taxa é cobrada neste destino." },
  { id: "oia", nome: "Oiapoque", micro: "ap-oiapoque", lat: 3.845544, lon: -51.836092, busca: "Oiapoque, AP", hotelDia: 180, alimDia: 90, vooBase: 680, vooKm: 0.5, road: { for: { km: 3270, h: 64 }, nat: { km: 3550, h: 70 }, rec: { km: 3950, h: 75 }, jpa: { km: 3720, h: 72 } }, pop: 0.028, desloc: 1, nota: 6.5, fit: { descanso: 0.5, praia: 0.1, gastronomia: 0.4, cultura: 0.8, aventura: 0.6, hotel: 0.3, regiao: 0.8 }, transferH: 8, taxaFixa: 0, taxaDia: 0, taxaUnica: 0,
    snapNote: "Base real coletada em 12/12/2026 (fontes na ficha de cada casa). Cidade de fronteira no extremo norte do Amapá, às margens do rio Oiapoque, ligada a Saint-Georges-de-l'Oyapock (Guiana Francesa) pela Ponte Binacional. ACESSO POR TERRA — BR-156 a partir de Macapá (DNIT, fonte oficial): mais de R$ 185 mi investidos em 2025, tempo de viagem caiu de 18h para 7h e a rodovia está há 2,5 anos sem atoleiros; asfalto só até Calçoene (~374 km), depois ~110 km alternando terra e asfalto; na seca (set–nov) 7h30–9h; nas chuvas (jan–jul) 10h ou mais — dezembro é fim da seca, com piora a partir de janeiro; checar localmente perto da viagem. PONTE BINACIONAL ABERTA desde 20/03/2017. DOCUMENTOS (Embaixada da França): desde 31/07/2026 brasileiros NÃO precisam de visto de curta duração para a Guiana Francesa — suspensão em TESTE de 6 meses, expira ~31/01/2027 (REVALIDAR antes de viagens a partir de fev/2027); até 30 dias por período de 6 meses, com passaporte válido 3+ meses além da saída, seguro-viagem ≥ € 30.000, comprovante de hospedagem, comprovação de recursos e certificado internacional de febre amarela (≥ 10 dias). A fronteira é FATO DE ACESSO com esta ressalva — nenhuma travessia é prometida. Hospedagem: 21 pousadas/hotéis simples de fronteira (eixo Honório Caetano da Silva/Caripunas/Santos Dumont), NENHUMA com nota ou diária capturada nesta rodada — tudo 'sob consulta' (pendência). Restaurantes: só 2 fichas. Museu Kuahí REINAUGURADO em 19/07/2025, entrada gratuita (horário divergente entre fontes). Nenhuma taxa ao visitante foi localizada — nenhuma taxa é cobrada neste destino." },
  { id: "sdn", nome: "Serra do Navio", micro: "ap-serra-do-navio", lat: 0.892989, lon: -52.002271, busca: "Serra do Navio, AP", hotelDia: 150, alimDia: 80, vooBase: 620, vooKm: 0.5, road: { for: { km: 2880, h: 60 }, nat: { km: 3160, h: 66 }, rec: { km: 3560, h: 71 }, jpa: { km: 3330, h: 68 } }, pop: 0.005, desloc: 1, nota: 6.8, fit: { descanso: 0.7, praia: 0, gastronomia: 0.2, cultura: 0.8, aventura: 0.7, hotel: 0.2, regiao: 0.7 }, transferH: 4, taxaFixa: 0, taxaDia: 0, taxaUnica: 0,
    snapNote: "Base real coletada em 12/12/2026 (fontes na ficha de cada casa). Vila planejada do ciclo do manganês da ICOMI (projeto urbanístico de Oswaldo Bratke), patrimônio tombado pelo Iphan, no centro do Amapá. ⚠️ BASE MÍNIMA REAL — DESTINO DE NICHO, NÃO DE VOLUME: 1 hospedagem VERIFICADA (Hotel Serra Norte, ficha Places ativa em 2026, Google 4,0 em 6 avaliações), 0 restaurantes coletados e 2 passeios. As 2 casas registradas só em fonte de 2010 (Hotel Serra do Navio e Pousada Borboleta, com diárias históricas de jan/2010) NÃO entram nesta carga — ficam como pendência de verificação, e os valores de 2010 NÃO são usados. O passeio maior é a expedição ao Parque Nacional Montanhas do Tumucumaque (Polo Amapari): SEM ingresso, mas com autorização prévia do ICMBio e guia obrigatório, 4–7 dias de voadeira — e DEZEMBRO É A JANELA RUIM (estação chuvosa dez–jun: rios cheios, trilhas alagadas). ⚠️ O trem de passageiros Santana ↔ Serra do Navio consta de relato antigo e sua operação em 2026 NÃO foi confirmada — não é citado como opção vigente. Nenhuma taxa ao visitante foi localizada — nenhuma taxa é cobrada neste destino." },
];

// ── PENDÊNCIAS DE DADOS — Amapá ────────────────────────────────────────────
// Registradas a partir da base coletada em 12/12/2026.
// Nada aqui foi inventado: cada item aponta o que falta
// coletar ou confirmar antes de virar ficha pública.
export const AP_PENDENCIAS: string[] = [
  "AP/GERAL — Base parcial por construção (a coleta principal de 12/12/2026 foi interrompida por HTTP 429 e a rodada complementar, na mesma data, fechou Oiapoque, Serra do Navio e as diárias de Macapá): restam notas/preços dos restaurantes de Macapá, diárias de 7 hospedagens de Macapá, notas e diárias de Oiapoque (fichas Places sem nota/preço capturados) e restaurantes de Serra do Navio (0 coletados). Fotos: NENHUMA coletada nesta rodada (AP_DEST_MEDIA vazio). Cardápios: NENHUM cardápio com preços coletado (AP_MENUS vazio) — restaurantes de toda a carga estão 'sob consulta'.",
  "AP/CONTAGEM — Leitura de contagem contra a tabela-resumo da base (a base manda): hospedagens 39 = 13 Macapá + 4 Mazagão + 21 Oiapoque + 1 VERIFICADA de Serra do Navio. As 2 casas de Serra do Navio registradas só em fonte de 2010 (Hotel Serra do Navio, tel. (96) 3321-1409, diária R$ 70–80 em jan/2010; Pousada Borboleta, tel. (96) 3232-1157, diária R$ 60–80 em jan/2010 — valores HISTÓRICOS, não vigentes) ficam FORA da carga, só nesta pendência — precedente da carga do PA para o que a base marca como não confirmado. Se forem confirmadas, entram como hospedagens novas e o total fecha em 41. Restaurantes 13 e passeios 18 fecham exatos com a tabela da base.",
  "AP/FRONTEIRA — REVALIDAR a suspensão de visto para a Guiana Francesa (Embaixada da França no Brasil) antes de qualquer viagem a partir de fev/2027: a suspensão vigente desde 31/07/2026 é um TESTE de 6 meses que expira ~31/01/2027 e a renovação não estava publicada até 28/11/2026. Confirmar também, na retomada, o horário vigente da PAF de Saint-Georges (7h–19h nesta coleta) e o valor do seguro temporário na alfândega francesa (~€ 95/15 dias, sem conversão).",
  "MACAPÁ — Hospedagens: diárias das 7 casas 'sob consulta' (Hotel Verde Mares, Hotel Rio Mar, Frota Palace Hotel, Atalanta Hotel, Hotel Norte, Hotel Equatorial e Ceta Ecotel) e fichas das casas citadas pelos guias e NÃO contadas (Miraflores Hotel, Forte Express, Forte Suítes, Hotel Macapá, BeB Hotel Macapá, Xenius Hotel, Euro Amazon, Hotel Mais, Pousada Theodora, Pousada Ester, Pousada Sol, Mara Hotel). Endereços numerados/telefones/coordenadas faltam na maioria das 13 fichas atuais.",
  "MACAPÁ — Restaurantes: notas com nº de avaliações e preços de cardápio das 9 casas da carga NÃO foram coletados (único avanço da rodada complementar: os restaurantes internos do Hotel do Forte). Confirmar nome/endereço das casas da Praia da Fazendinha (quiosques em palafitas) e do Complexo do Araxá (quiosques à beira-rio) ou descartá-las.",
  "MACAPÁ — Passeios e oficiais: confirmar a gratuidade do Museu Sacaca no IEPA/site oficial (o Ibram não confirma); horário oficial vigente da Fortaleza de São José (8h–17h30 × 8h–17h) e o e-mail de agendamento da Fortaleza caractere a caractere na Agência Amapá (nesta coleta ele apareceu mascarado no resultado de busca — NÃO confirmado); status da obra de restauração do Marco Zero (previsão de término e o que está acessível) e situação do Estádio Zerão; passeio de barco pelo Amazonas (operador, preço publicado, saída e operação em dezembro — hoje só há citação do passeio pela APA da Fazendinha no Macapá Verão, julho); nível do Amazonas e impacto nos passeios de barco.",
  "MAZAGÃO — Verificação de existência: confirmar por Places/telefone se Pousada São Tiago, Hotel Mazagão, Pousada Rio Cajari e Restaurante São Tiago existem e operam (fichas de fonte única antiga, TripSardou); endereço/telefone do Restô da Lucinha; nome oficial e horário da igreja histórica de Mazagão Velho e estado das ruínas; distância/tempo Macapá–Mazagão Velho em fonte (os ~30 km são do escopo, não reconfirmados); condições de acesso pela AP-010 em dezembro.",
  "OIAPOQUE — Notas e diárias das 21 hospedagens (recoleta via Booking/Places com leitura de nota e diária em data fechada); confirmar o telefone de DDD 68 do Restaurante Sabor Brasileiro (provável erro da ficha); resolver as duplicidades registradas sem fusão: Pousada Marinho × Pousada Fortaleza (mesmo endereço nº 635), Hotel Chez Denise (duas fichas divergentes) e Restaurante Sabor Brasileiro (duas fichas com coordenadas divergentes).",
  "SERRA DO NAVIO — Restaurantes: NENHUM coletado nesta base (0) — coletar as casas locais com ficha mínima. Confirmar a existência atual do Hotel Serra do Navio e da Pousada Borboleta (só fonte de 2010). Trem de passageiros Santana ↔ Serra do Navio: confirmar se opera em 2026 (nesta coleta, só relato antigo — não citado como opção vigente). Condições de acesso ao destino em dezembro.",
  "TUMUCUMAQUE — Confirmar operador e preço vigente de expedição nos dois polos (Oiapoque: Cachoeira do Anotaie/Vila Brasil; Amapari: via Serra do Navio/Pedra Branca) e o procedimento atual de autorização do ICMBio; o regime (sem ingresso, autorização prévia, guia obrigatório, dezembro = janela ruim) está documentado nas fichas.",
  "AP/SAZONALIDADE — BR-156 documentada com fonte oficial do DNIT (investimentos de 2025, 7h Macapá–Oiapoque, sem atoleiros há 2,5 anos). Restam: condições de acesso a Mazagão (AP-010) e a Serra do Navio em dezembro, e o nível do Amazonas com impacto em passeios de barco em Macapá — NÃO confirmados nesta coleta, sem afirmação nas fichas.",
  "AP/TAXAS — Revalidar em fonte oficial antes de qualquer cobrança: taxa municipal/estadual de turismo do Amapá/Macapá NÃO localizada em nenhuma fonte desta coleta (Governo do AP/Setur-AP/Prefeituras). Nesta carga, NENHUMA taxa é lançada (taxaFixa/taxaDia/taxaUnica zeradas nos 4 destinos).",
];
