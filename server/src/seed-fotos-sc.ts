// ── GALERIAS DE DESTINO — SANTA CATARINA (19/12/2026) ────────────
// Galerias (destMedia) dos 14 destinos de SC que estavam sem galeria
// de destino: SC_DEST_MEDIA é vazio em seed-sc.ts, então nenhum dos
// 15 destinos de SC tinha fotos de destino (Florianópolis/fln ganhou
// a dela em seed-fotos-fln.ts, na mesma data). 6 fotos reais do
// Wikimedia Commons por destino (84 no total), com autor/crédito e
// licença livre (CC BY, CC BY-SA ou domínio público), conferidas uma
// a uma na API do Commons. Fontes completas por foto em
// ~/workspace/axis-travel/fotos-sc-work/fontes-galerias-sc.md
// ⚠️ Carga SÓ DE MÍDIA de destino, só dos 14 destinos abaixo: entra
// no merge do SEED.destMedia (banco fresco) e, no banco vivo, pela
// passagem guardada fill-only applyFotosScV1 (marcador
// "fotos_sc_v1"). Nenhuma ficha, nota ou preço é tocado.

import type { SeedMedia } from "./seed";

export const SC_DEST_GALLERIES: Record<string, SeedMedia[]> = {

  // Balneário Camboriú
  "bcb": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Orla_da_Praia_Central%2C_Balne%C3%A1rio_Cambori%C3%BA_SC.JPG/960px-Orla_da_Praia_Central%2C_Balne%C3%A1rio_Cambori%C3%BA_SC.JPG",
      "alt": "Orla da Praia Central com arranha-céus ao fundo, Balneário Camboriú",
      "credito": "HVL — Wikimedia Commons (CC BY 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Orla_da_Praia_Central,_Balne%C3%A1rio_Cambori%C3%BA_SC.JPG",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Vista_panor%C3%A2mica_de_Balne%C3%A1rio_Cambori%C3%BA_SC_a_partir_do_Molhe_da_Barra_Sul.JPG/960px-Vista_panor%C3%A2mica_de_Balne%C3%A1rio_Cambori%C3%BA_SC_a_partir_do_Molhe_da_Barra_Sul.JPG",
      "alt": "Vista panorâmica da orla de Balneário Camboriú a partir do Molhe da Barra Sul",
      "credito": "HVL — Wikimedia Commons (CC BY 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Vista_panor%C3%A2mica_de_Balne%C3%A1rio_Cambori%C3%BA_SC_a_partir_do_Molhe_da_Barra_Sul.JPG",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/DanielVianna_CristoLuz_BalnearioCamboriu_SC_%2839233034810%29.jpg/960px-DanielVianna_CristoLuz_BalnearioCamboriu_SC_%2839233034810%29.jpg",
      "alt": "Monumento Cristo Luz iluminado, Balneário Camboriú",
      "credito": "MTur Destinos — Wikimedia Commons (domínio público)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:DanielVianna_CristoLuz_BalnearioCamboriu_SC_(39233034810).jpg",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Parque_Unipraias.jpg/960px-Parque_Unipraias.jpg",
      "alt": "Bondinho do Parque Unipraias sobre a mata, Balneário Camboriú",
      "credito": "Guilherme Frederico Gratsch — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Parque_Unipraias.jpg",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Roda_FG_big_wheel_Balne%C3%A1rio_Cambori%C3%BA.jpg/960px-Roda_FG_big_wheel_Balne%C3%A1rio_Cambori%C3%BA.jpg",
      "alt": "Roda-gigante FG Big Wheel, Balneário Camboriú",
      "credito": "Jessi.PJ — Wikimedia Commons (CC BY 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Roda_FG_big_wheel_Balne%C3%A1rio_Cambori%C3%BA.jpg",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Estrada_da_Rainha.jpg/960px-Estrada_da_Rainha.jpg",
      "alt": "Estrada da Rainha com vista para a Praia dos Amores, Balneário Camboriú",
      "credito": "Rodrigo de Oliveira Santos — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Estrada_da_Rainha.jpg",
      "kind": "foto"
    },
  ],
  // Itajaí
  "itj": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Renato_Soares_Porto_de_Itajai_Itajai_SC_%2827271408498%29.jpg/960px-Renato_Soares_Porto_de_Itajai_Itajai_SC_%2827271408498%29.jpg",
      "alt": "Porto de Itajaí com navios e contêineres, Itajaí",
      "credito": "MTur Destinos — Wikimedia Commons (domínio público)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Renato_Soares_Porto_de_Itajai_Itajai_SC_(27271408498).jpg",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Renato_Soares_Farol_e_Molhes_da_Barra_Itajai_SC_%2826713614887%29.jpg/960px-Renato_Soares_Farol_e_Molhes_da_Barra_Itajai_SC_%2826713614887%29.jpg",
      "alt": "Farol e Molhes da Barra na foz do rio Itajaí-Açu, Itajaí",
      "credito": "MTur Destinos — Wikimedia Commons (domínio público)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Renato_Soares_Farol_e_Molhes_da_Barra_Itajai_SC_(26713614887).jpg",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Praia_Brava_Itaja%C3%AD.jpg/960px-Praia_Brava_Itaja%C3%AD.jpg",
      "alt": "Praia Brava com faixa de areia e prédios, Itajaí",
      "credito": "Eduardo Marquetti - on Flickr — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Praia_Brava_Itaja%C3%AD.jpg",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Igreja_Matriz_do_Sant%C3%ADssimo_Sacramento.jpg/960px-Igreja_Matriz_do_Sant%C3%ADssimo_Sacramento.jpg",
      "alt": "Fachada da Igreja Matriz do Santíssimo Sacramento, Itajaí",
      "credito": "Nivaldo Mianes — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Igreja_Matriz_do_Sant%C3%ADssimo_Sacramento.jpg",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Bico_do_Papagaio_%28Itaja%C3%AD%29.JPG/960px-Bico_do_Papagaio_%28Itaja%C3%AD%29.JPG",
      "alt": "Formação rochosa Bico do Papagaio no litoral, Itajaí",
      "credito": "Viridianosb — Wikimedia Commons (CC BY-SA 3.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Bico_do_Papagaio_(Itaja%C3%AD).JPG",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Centro_de_itaja%C3%AD.jpg/960px-Centro_de_itaja%C3%AD.jpg",
      "alt": "Vista do centro da cidade, Itajaí",
      "credito": "Pikolas14 — Wikimedia Commons (CC BY-SA 2.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Centro_de_itaja%C3%AD.jpg",
      "kind": "foto"
    },
  ],
  // Penha
  "pnh": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/RenatoSoares_BetoCarreroWorld_Penha_SC_%2827273435348%29.jpg/960px-RenatoSoares_BetoCarreroWorld_Penha_SC_%2827273435348%29.jpg",
      "alt": "Entrada e castelo do Beto Carrero World, Penha",
      "credito": "MTur Destinos — Wikimedia Commons (domínio público)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:RenatoSoares_BetoCarreroWorld_Penha_SC_(27273435348).jpg",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Vista_do_Beto_Carrero_World_a_partir_da_roda-gigante%2C_Penha_SC.JPG/960px-Vista_do_Beto_Carrero_World_a_partir_da_roda-gigante%2C_Penha_SC.JPG",
      "alt": "Vista do parque Beto Carrero World a partir da roda-gigante, Penha",
      "credito": "HVL — Wikimedia Commons (CC BY 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Vista_do_Beto_Carrero_World_a_partir_da_roda-gigante,_Penha_SC.JPG",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/RenatoSoares_Capela_deSaoJoaoBatista_Penha_SC_%2827273272508%29.jpg/960px-RenatoSoares_Capela_deSaoJoaoBatista_Penha_SC_%2827273272508%29.jpg",
      "alt": "Capela de São João Batista, Penha",
      "credito": "MTur Destinos — Wikimedia Commons (domínio público)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:RenatoSoares_Capela_deSaoJoaoBatista_Penha_SC_(27273272508).jpg",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/RenatoSoares_Arma%C3%A7aodoItapocoroi_Penha_SC_%2839337965050%29.jpg/960px-RenatoSoares_Arma%C3%A7aodoItapocoroi_Penha_SC_%2839337965050%29.jpg",
      "alt": "Praia de Armação do Itapocorói, Penha",
      "credito": "MTur Destinos — Wikimedia Commons (domínio público)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:RenatoSoares_Arma%C3%A7aodoItapocoroi_Penha_SC_(39337965050).jpg",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/RenatoSoares_PraiaVermelha_Penha_SC_%2840434982784%29.jpg/960px-RenatoSoares_PraiaVermelha_Penha_SC_%2840434982784%29.jpg",
      "alt": "Praia Vermelha cercada de mata, Penha",
      "credito": "MTur Destinos — Wikimedia Commons (domínio público)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:RenatoSoares_PraiaVermelha_Penha_SC_(40434982784).jpg",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Entardecer_na_Praia_do_Trapiche_-_SC.JPG/960px-Entardecer_na_Praia_do_Trapiche_-_SC.JPG",
      "alt": "Entardecer na Praia do Trapiche, Penha",
      "credito": "Tainá Souza de Meneses (Tainá Lossëhelin) — Wikimedia Commons (CC BY-SA 3.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Entardecer_na_Praia_do_Trapiche_-_SC.JPG",
      "kind": "foto"
    },
  ],
  // Itapema e Porto Belo
  "ipb": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Renato_Soares_Meia_Praia_Itapema_SC_%2841542353072%29.jpg/960px-Renato_Soares_Meia_Praia_Itapema_SC_%2841542353072%29.jpg",
      "alt": "Orla da Meia Praia com prédios à beira-mar, Itapema",
      "credito": "MTur Destinos — Wikimedia Commons (domínio público)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Renato_Soares_Meia_Praia_Itapema_SC_(41542353072).jpg",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/RenatoSoares_Mirante_do_Encanto_Itapema_SC_%2826274205907%29.jpg/960px-RenatoSoares_Mirante_do_Encanto_Itapema_SC_%2826274205907%29.jpg",
      "alt": "Vista do Mirante do Encanto sobre o mar, Itapema",
      "credito": "MTur Destinos — Wikimedia Commons (domínio público)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:RenatoSoares_Mirante_do_Encanto_Itapema_SC_(26274205907).jpg",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/R%C3%ADo_perequ%C3%A9.jpg/960px-R%C3%ADo_perequ%C3%A9.jpg",
      "alt": "Rio Perequê entre Itapema e Porto Belo",
      "credito": "Gonzalo Rivero — Wikimedia Commons (CC BY-SA 3.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:R%C3%ADo_perequ%C3%A9.jpg",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Porto_Belo_boats_sunset.jpg/960px-Porto_Belo_boats_sunset.jpg",
      "alt": "Barcos ao pôr do sol na baía de Porto Belo",
      "credito": "Rachmaninoff — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Porto_Belo_boats_sunset.jpg",
      "kind": "foto"
    },
    {
      "url": "https://upload.wikimedia.org/wikipedia/commons/3/3d/Amanhecer_na_cidade_de_Porto_Belo_%28Sc%29.jpg",
      "alt": "Amanhecer sobre a orla de Porto Belo",
      "credito": "Luis Gustavo Rosa — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Amanhecer_na_cidade_de_Porto_Belo_(Sc).jpg",
      "kind": "foto"
    },
    {
      "url": "https://upload.wikimedia.org/wikipedia/commons/2/27/Vista_Sul_Caixa_D%27A%C3%A7o.jpg",
      "alt": "Enseada do Caixa d'Aço com mar calmo, Porto Belo",
      "credito": "Prefeituraportobelo — Wikimedia Commons (CC BY-SA 3.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Vista_Sul_Caixa_D%27A%C3%A7o.jpg",
      "kind": "foto"
    },
  ],
  // Bombinhas
  "bom": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Praia_da_Sepultura%2C_Bombinhas%2C_Santa_Catarina.jpg/960px-Praia_da_Sepultura%2C_Bombinhas%2C_Santa_Catarina.jpg",
      "alt": "Praia da Sepultura com águas claras em Bombinhas",
      "credito": "Sarah Helena Linke — Wikimedia Commons (CC BY-SA 3.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Praia_da_Sepultura,_Bombinhas,_Santa_Catarina.jpg",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Morro_do_Macaco_-_Bombinhas_-_SC.jpg/960px-Morro_do_Macaco_-_Bombinhas_-_SC.jpg",
      "alt": "Vista do Morro do Macaco em Bombinhas",
      "credito": "Ieda Funari — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Morro_do_Macaco_-_Bombinhas_-_SC.jpg",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Renato_Soares_Morro_do_Macaco_com_Canto_Grande_mar_de_Fora_Bombinhas_SC_%2840252069964%29.jpg/960px-Renato_Soares_Morro_do_Macaco_com_Canto_Grande_mar_de_Fora_Bombinhas_SC_%2840252069964%29.jpg",
      "alt": "Vista de Canto Grande e do Mar de Fora a partir do Morro do Macaco, em Bombinhas",
      "credito": "MTur Destinos — Wikimedia Commons (domínio público)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Renato_Soares_Morro_do_Macaco_com_Canto_Grande_mar_de_Fora_Bombinhas_SC_(40252069964).jpg",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Praia_Quatro_Ilhas_Bombinhas.jpg/960px-Praia_Quatro_Ilhas_Bombinhas.jpg",
      "alt": "Praia de Quatro Ilhas em Bombinhas",
      "credito": "Leonardo Pallotta — Wikimedia Commons (CC BY 2.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Praia_Quatro_Ilhas_Bombinhas.jpg",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/MARISCAL_SC_-_panoramio_%281%29.jpg/960px-MARISCAL_SC_-_panoramio_%281%29.jpg",
      "alt": "Praia de Mariscal em Bombinhas",
      "credito": "W.Feistler — Wikimedia Commons (CC BY-SA 3.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:MARISCAL_SC_-_panoramio_(1).jpg",
      "kind": "foto"
    },
    {
      "url": "https://upload.wikimedia.org/wikipedia/commons/e/ec/Bombinhas_SC_2.jpg",
      "alt": "Vista geral da orla de Bombinhas",
      "credito": "Marina Bordin — Wikimedia Commons (CC BY-SA 3.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Bombinhas_SC_2.jpg",
      "kind": "foto"
    },
  ],
  // Blumenau
  "blu": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Blumenau_vila_germanica.jpg/960px-Blumenau_vila_germanica.jpg",
      "alt": "Parque Vila Germânica em Blumenau",
      "credito": "DT.Stein — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Blumenau_vila_germanica.jpg",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Prefeitura_de_Blumenau._%286606770015%29.jpg/960px-Prefeitura_de_Blumenau._%286606770015%29.jpg",
      "alt": "Prefeitura Municipal de Blumenau",
      "credito": "Marinelson Almeida - Traveling through Brazil from Niteroi, Brasil — Wikimedia Commons (CC BY 2.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Prefeitura_de_Blumenau._(6606770015).jpg",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Teatro_Carlos_Gomes_%288317126545%29.jpg/960px-Teatro_Carlos_Gomes_%288317126545%29.jpg",
      "alt": "Teatro Carlos Gomes em Blumenau",
      "credito": "Davi Sanchez — Wikimedia Commons (CC BY 2.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Teatro_Carlos_Gomes_(8317126545).jpg",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Ponte_de_Ferro_Blumenau_%288317121951%29.jpg/960px-Ponte_de_Ferro_Blumenau_%288317121951%29.jpg",
      "alt": "Ponte de Ferro Aldo Pereira de Andrade em Blumenau",
      "credito": "Davi Sanchez — Wikimedia Commons (CC BY 2.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Ponte_de_Ferro_Blumenau_(8317121951).jpg",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Renato_Soares_Rua_XV_de_Novembro_Blumenau_SC_%2827012964278%29.jpg/960px-Renato_Soares_Rua_XV_de_Novembro_Blumenau_SC_%2827012964278%29.jpg",
      "alt": "Rua XV de Novembro, no centro de Blumenau",
      "credito": "MTur Destinos — Wikimedia Commons (domínio público)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Renato_Soares_Rua_XV_de_Novembro_Blumenau_SC_(27012964278).jpg",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Blumenau%2C_Brazil.jpg/960px-Blumenau%2C_Brazil.jpg",
      "alt": "Vista panorâmica de Blumenau e do rio Itajaí-Açu",
      "credito": "CivArmy — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Blumenau,_Brazil.jpg",
      "kind": "foto"
    },
  ],
  // Pomerode
  "pom": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Portal_de_Pomerode.jpg/960px-Portal_de_Pomerode.jpg",
      "alt": "Portal de entrada de Pomerode",
      "credito": "Marinelson Almeida — Wikimedia Commons (CC BY 2.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Portal_de_Pomerode.jpg",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Teatromunicipaldepomerode.jpg/960px-Teatromunicipaldepomerode.jpg",
      "alt": "Teatro Municipal de Pomerode",
      "credito": "Andrevruas — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Teatromunicipaldepomerode.jpg",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Zoo_Pomerode_-_entrada.jpg/960px-Zoo_Pomerode_-_entrada.jpg",
      "alt": "Entrada do Zoo Pomerode, em Pomerode",
      "credito": "Giro720 — Wikimedia Commons (CC BY-SA 3.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Zoo_Pomerode_-_entrada.jpg",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Casa_Enxaimel._Pomerode_-_SC_-_Brasil_%287902589328%29.jpg/960px-Casa_Enxaimel._Pomerode_-_SC_-_Brasil_%287902589328%29.jpg",
      "alt": "Casa em estilo enxaimel em Pomerode",
      "credito": "Marinelson Almeida - Traveling through Brazil from Niteroi, Brasil — Wikimedia Commons (CC BY 2.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Casa_Enxaimel._Pomerode_-_SC_-_Brasil_(7902589328).jpg",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/RenatoSoares_RotaEnxaimel_Pomerode_SC_%2839772266680%29.jpg/960px-RenatoSoares_RotaEnxaimel_Pomerode_SC_%2839772266680%29.jpg",
      "alt": "Casa enxaimel da Rota do Enxaimel, em Pomerode",
      "credito": "MTur Destinos — Wikimedia Commons (domínio público)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:RenatoSoares_RotaEnxaimel_Pomerode_SC_(39772266680).jpg",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Arquitetura_Alem%C3%A3_em_Pomerode_-_SC_%2836219725254%29.jpg/960px-Arquitetura_Alem%C3%A3_em_Pomerode_-_SC_%2836219725254%29.jpg",
      "alt": "Arquitetura alemã no centro de Pomerode",
      "credito": "Marinelson Almeida - Traveling through Brazil from Niteroi, Brasil — Wikimedia Commons (CC BY 2.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Arquitetura_Alem%C3%A3_em_Pomerode_-_SC_(36219725254).jpg",
      "kind": "foto"
    },
  ],
  // Joinville
  "joi": [
    {
      "url": "https://upload.wikimedia.org/wikipedia/commons/7/7c/Rua_das_Palmeiras%2C_Joinville.jpg",
      "alt": "Rua das Palmeiras em Joinville",
      "credito": "Fagundes — Wikimedia Commons (CC BY 2.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Rua_das_Palmeiras,_Joinville.jpg",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Catedral_S%C3%A3o_Francisco_Xavier_%28Joinville%2C_Brasil%29.JPG/960px-Catedral_S%C3%A3o_Francisco_Xavier_%28Joinville%2C_Brasil%29.JPG",
      "alt": "Catedral São Francisco Xavier em Joinville",
      "credito": "Eugenio Hansen, OFS — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Catedral_S%C3%A3o_Francisco_Xavier_(Joinville,_Brasil).JPG",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Pal%C3%A1cio_dos_Pr%C3%ADncipes_de_Joinville_frontal.jpg/960px-Pal%C3%A1cio_dos_Pr%C3%ADncipes_de_Joinville_frontal.jpg",
      "alt": "Fachada do Palácio dos Príncipes, sede do Museu Nacional de Imigração e Colonização, em Joinville",
      "credito": "Giulianobr — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Pal%C3%A1cio_dos_Pr%C3%ADncipes_de_Joinville_frontal.jpg",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Joinville%2C_Moinho_do_Portal_-_panoramio.jpg/960px-Joinville%2C_Moinho_do_Portal_-_panoramio.jpg",
      "alt": "Moinho do Portal da Rua XV em Joinville",
      "credito": "Boris Karpuk — Wikimedia Commons (CC BY-SA 3.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Joinville,_Moinho_do_Portal_-_panoramio.jpg",
      "kind": "foto"
    },
    {
      "url": "https://upload.wikimedia.org/wikipedia/commons/f/f8/01_JoinvilleCentro.jpg",
      "alt": "Vista do centro de Joinville",
      "credito": "Unmoralisch — Wikimedia Commons (CC BY-SA 3.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:01_JoinvilleCentro.jpg",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Entrada_de_Joinville.jpg/960px-Entrada_de_Joinville.jpg",
      "alt": "Pórtico de entrada da cidade de Joinville",
      "credito": "Werner Zotz — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Entrada_de_Joinville.jpg",
      "kind": "foto"
    },
  ],
  // São Francisco do Sul
  "sfs": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Centro_Hist%C3%B3rico_de_S%C3%A3o_Francisco_do_Sul_e_Ba%C3%ADa_da_Babitonga_%28jul_2025%29_01.jpg/960px-Centro_Hist%C3%B3rico_de_S%C3%A3o_Francisco_do_Sul_e_Ba%C3%ADa_da_Babitonga_%28jul_2025%29_01.jpg",
      "alt": "Casario do Centro Histórico à beira da Baía da Babitonga, em São Francisco do Sul",
      "credito": "Stanglavine — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Centro_Hist%C3%B3rico_de_S%C3%A3o_Francisco_do_Sul_e_Ba%C3%ADa_da_Babitonga_(jul_2025)_01.jpg",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Igreja_Matriz_Nossa_Senhora_da_Gra%C3%A7a.jpg/960px-Igreja_Matriz_Nossa_Senhora_da_Gra%C3%A7a.jpg",
      "alt": "Igreja Matriz Nossa Senhora da Graça, em São Francisco do Sul",
      "credito": "Stanglavine — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Igreja_Matriz_Nossa_Senhora_da_Gra%C3%A7a.jpg",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Ba%C3%ADa_da_Babitonga%2C_vista_do_Morro_do_Hosp%C3%ADcio.jpg/960px-Ba%C3%ADa_da_Babitonga%2C_vista_do_Morro_do_Hosp%C3%ADcio.jpg",
      "alt": "Baía da Babitonga vista do Morro do Hospício, em São Francisco do Sul",
      "credito": "Stanglavine — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Ba%C3%ADa_da_Babitonga,_vista_do_Morro_do_Hosp%C3%ADcio.jpg",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Praia_de_S%C3%A3o_Francisco_do_Sul_-_SC.jpg/960px-Praia_de_S%C3%A3o_Francisco_do_Sul_-_SC.jpg",
      "alt": "Praia em São Francisco do Sul",
      "credito": "Juliohenriquefonseca — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Praia_de_S%C3%A3o_Francisco_do_Sul_-_SC.jpg",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Prainha%2C_no_in%C3%ADcio_de_2025.jpg/960px-Prainha%2C_no_in%C3%ADcio_de_2025.jpg",
      "alt": "Prainha, em São Francisco do Sul",
      "credito": "Stanglavine — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Prainha,_no_in%C3%ADcio_de_2025.jpg",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/S%C3%A3o_Francisco_do_Sul_-_SC_-_Brasil_-_panoramio.jpg/960px-S%C3%A3o_Francisco_do_Sul_-_SC_-_Brasil_-_panoramio.jpg",
      "alt": "Vista panorâmica de São Francisco do Sul",
      "credito": "caetano051068 — Wikimedia Commons (CC BY-SA 3.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:S%C3%A3o_Francisco_do_Sul_-_SC_-_Brasil_-_panoramio.jpg",
      "kind": "foto"
    },
  ],
  // Urubici
  "uru": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Urubici_Pedra_Furada.jpg/960px-Urubici_Pedra_Furada.jpg",
      "alt": "Pedra Furada vista do Morro da Igreja, em Urubici",
      "credito": "Lionel Baur — Wikimedia Commons (CC BY-SA 3.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Urubici_Pedra_Furada.jpg",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Cascata_do_Avencal-_Urubici-_SC_01.jpg/960px-Cascata_do_Avencal-_Urubici-_SC_01.jpg",
      "alt": "Cascata do Avencal vista de baixo, em Urubici",
      "credito": "Elaine Alessio — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Cascata_do_Avencal-_Urubici-_SC_01.jpg",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Serra_do_Corvo_Branco-SC_01.jpg/960px-Serra_do_Corvo_Branco-SC_01.jpg",
      "alt": "Serra do Corvo Branco, em Urubici",
      "credito": "Elaine Alessio — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Serra_do_Corvo_Branco-SC_01.jpg",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Morro_do_Campestre_Urubici.jpg/960px-Morro_do_Campestre_Urubici.jpg",
      "alt": "Morro do Campestre, em Urubici",
      "credito": "Rachmaninoff — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Morro_do_Campestre_Urubici.jpg",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Igreja_matriz_de_Urubici%2C_cidade_mais_fria_do_Brasil._%286612247637%29.jpg/960px-Igreja_matriz_de_Urubici%2C_cidade_mais_fria_do_Brasil._%286612247637%29.jpg",
      "alt": "Igreja Matriz Nossa Senhora Mãe dos Homens, em Urubici",
      "credito": "Marinelson Almeida - Traveling through Brazil from Niteroi, Brasil — Wikimedia Commons (CC BY 2.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Igreja_matriz_de_Urubici,_cidade_mais_fria_do_Brasil._(6612247637).jpg",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Cascata_V%C3%A9u_de_Noiva.jpg/960px-Cascata_V%C3%A9u_de_Noiva.jpg",
      "alt": "Cascata Véu de Noiva, em Urubici",
      "credito": "Viniciusambonatti — Wikimedia Commons (CC BY-SA 3.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Cascata_V%C3%A9u_de_Noiva.jpg",
      "kind": "foto"
    },
  ],
  // São Joaquim
  "sjo": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Neve_na_SC-438_em_S%C3%A3o_Joaquim.JPG/960px-Neve_na_SC-438_em_S%C3%A3o_Joaquim.JPG",
      "alt": "Neve na rodovia SC-438, em São Joaquim",
      "credito": "Arthur Puls — Wikimedia Commons (CC BY-SA 3.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Neve_na_SC-438_em_S%C3%A3o_Joaquim.JPG",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Field_covered_with_snow_in_Sao_Joaqim%2C_Brazil_August_4%2C_2010.jpg/960px-Field_covered_with_snow_in_Sao_Joaqim%2C_Brazil_August_4%2C_2010.jpg",
      "alt": "Campo coberto de neve nos arredores de São Joaquim",
      "credito": "HMFS — Wikimedia Commons (CC BY-SA 3.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Field_covered_with_snow_in_Sao_Joaqim,_Brazil_August_4,_2010.jpg",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Villa_Francioni.JPG/960px-Villa_Francioni.JPG",
      "alt": "Vinícola Villa Francioni, em São Joaquim",
      "credito": "Mariospassos — Wikimedia Commons (CC BY-SA 3.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Villa_Francioni.JPG",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Vinhedos_da_Serra_Catarinense_01.jpg/960px-Vinhedos_da_Serra_Catarinense_01.jpg",
      "alt": "Vinhedos da Villa Francioni, em São Joaquim",
      "credito": "Elaine Alessio — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Vinhedos_da_Serra_Catarinense_01.jpg",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Parque_Nacional_de_S%C3%A3o_Joaquim_-_SC_Serra.jpg/960px-Parque_Nacional_de_S%C3%A3o_Joaquim_-_SC_Serra.jpg",
      "alt": "Paisagem de serra no Parque Nacional de São Joaquim",
      "credito": "Adriane Rado — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Parque_Nacional_de_S%C3%A3o_Joaquim_-_SC_Serra.jpg",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Neve_no_Parque_Nacional_de_S%C3%A3o_Joaquim.jpg/960px-Neve_no_Parque_Nacional_de_S%C3%A3o_Joaquim.jpg",
      "alt": "Vegetação coberta de neve no Parque Nacional de São Joaquim",
      "credito": "Evair Legal — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Neve_no_Parque_Nacional_de_S%C3%A3o_Joaquim.jpg",
      "kind": "foto"
    },
  ],
  // Garopaba
  "gar": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Praia_da_Ferrugem_-_Garopaba_SC_-_Elis_Luna_%2803%29.jpg/960px-Praia_da_Ferrugem_-_Garopaba_SC_-_Elis_Luna_%2803%29.jpg",
      "alt": "Praia da Ferrugem com faixa de areia e mar em Garopaba",
      "credito": "Elis Luna — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Praia_da_Ferrugem_-_Garopaba_SC_-_Elis_Luna_(03).jpg",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Praia_da_Silveira_-_Garopaba_-_SC_-_panoramio.jpg/960px-Praia_da_Silveira_-_Garopaba_-_SC_-_panoramio.jpg",
      "alt": "Praia da Silveira entre morros verdes em Garopaba",
      "credito": "Antônio João — Wikimedia Commons (CC BY-SA 3.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Praia_da_Silveira_-_Garopaba_-_SC_-_panoramio.jpg",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Praia_de_Garopaba.jpg/960px-Praia_de_Garopaba.jpg",
      "alt": "Praia central de Garopaba com orla e barcos de pesca",
      "credito": "Rochele Bagatini — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Praia_de_Garopaba.jpg",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Baleia_em_GAROPABA_-_panoramio_-_Ant%C3%B4nio_Jo%C3%A3o.jpg/960px-Baleia_em_GAROPABA_-_panoramio_-_Ant%C3%B4nio_Jo%C3%A3o.jpg",
      "alt": "Baleia-franca avistada no mar de Garopaba",
      "credito": "Antônio João — Wikimedia Commons (CC BY-SA 3.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Baleia_em_GAROPABA_-_panoramio_-_Ant%C3%B4nio_Jo%C3%A3o.jpg",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Lagoa_de_Garopaba_-_panoramio_-_Ant%C3%B4nio_Jo%C3%A3o_%2819%29.jpg/960px-Lagoa_de_Garopaba_-_panoramio_-_Ant%C3%B4nio_Jo%C3%A3o_%2819%29.jpg",
      "alt": "Lagoa de Garopaba cercada por vegetação em Garopaba",
      "credito": "Antônio João — Wikimedia Commons (CC BY-SA 3.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Lagoa_de_Garopaba_-_panoramio_-_Ant%C3%B4nio_Jo%C3%A3o_(19).jpg",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Igreja_Matriz_de_Garopaba_-_17.12.2025_01.jpg/960px-Igreja_Matriz_de_Garopaba_-_17.12.2025_01.jpg",
      "alt": "Igreja Matriz São Joaquim no centro histórico de Garopaba",
      "credito": "Parzeus — Wikimedia Commons (CC BY 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Igreja_Matriz_de_Garopaba_-_17.12.2025_01.jpg",
      "kind": "foto"
    },
  ],
  // Imbituba e Praia do Rosa
  "imb": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Praia_do_Rosa.jpg/960px-Praia_do_Rosa.jpg",
      "alt": "Vista da Praia do Rosa com mar e morros em Imbituba",
      "credito": "Rafael Simões de Castro — Wikimedia Commons (CC BY-SA 3.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Praia_do_Rosa.jpg",
      "kind": "foto"
    },
    {
      "url": "https://upload.wikimedia.org/wikipedia/commons/a/ae/Lagoa_do_Meio_Praia_do_Rosa.jpg",
      "alt": "Lagoa do Meio na Praia do Rosa, em Imbituba",
      "credito": "AndreaSimone — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Lagoa_do_Meio_Praia_do_Rosa.jpg",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Nascer_do_sol._Praia_do_Rosa.jpg/960px-Nascer_do_sol._Praia_do_Rosa.jpg",
      "alt": "Nascer do sol sobre a Praia do Rosa, em Imbituba",
      "credito": "Andredasociais — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Nascer_do_sol._Praia_do_Rosa.jpg",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Porto_de_imbituba.jpg/960px-Porto_de_imbituba.jpg",
      "alt": "Porto de Imbituba com navios e guindastes",
      "credito": "canoafurada — Wikimedia Commons (CC BY 2.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Porto_de_imbituba.jpg",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Praia_do_Porto_%2815603300170%29.jpg/960px-Praia_do_Porto_%2815603300170%29.jpg",
      "alt": "Praia do Porto com faixa de areia em Imbituba",
      "credito": "Otávio Nogueira from Fortaleza, BR — Wikimedia Commons (CC BY 2.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Praia_do_Porto_(15603300170).jpg",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Dunas_da_Ribanceira_-_Imbituba_-_SC_01.jpg/960px-Dunas_da_Ribanceira_-_Imbituba_-_SC_01.jpg",
      "alt": "Dunas da Ribanceira com vegetação em Imbituba",
      "credito": "Valter Castanho — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Dunas_da_Ribanceira_-_Imbituba_-_SC_01.jpg",
      "kind": "foto"
    },
  ],
  // Laguna
  "lag": [
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Farol_de_Santa_Marta_%2815371914593%29.jpg/960px-Farol_de_Santa_Marta_%2815371914593%29.jpg",
      "alt": "Farol de Santa Marta sobre o morro em Laguna",
      "credito": "Otávio Nogueira from Fortaleza, BR — Wikimedia Commons (CC BY 2.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Farol_de_Santa_Marta_(15371914593).jpg",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/Casario_do_Centro_Hist%C3%B3rico_de_Laguna.jpg/960px-Casario_do_Centro_Hist%C3%B3rico_de_Laguna.jpg",
      "alt": "Casario colorido do Centro Histórico de Laguna",
      "credito": "Wilson Schuelter — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Casario_do_Centro_Hist%C3%B3rico_de_Laguna.jpg",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Laguna_Ponte_Anita_Garibaldi.JPG/960px-Laguna_Ponte_Anita_Garibaldi.JPG",
      "alt": "Ponte Anita Garibaldi sobre a lagoa em Laguna",
      "credito": "Raquelveludo — Wikimedia Commons (CC BY-SA 3.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Laguna_Ponte_Anita_Garibaldi.JPG",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Lagoa_Santo_Ant%C3%B4nio_dos_Anjos_de_Laguna.jpg/960px-Lagoa_Santo_Ant%C3%B4nio_dos_Anjos_de_Laguna.jpg",
      "alt": "Lagoa Santo Antônio dos Anjos com barcos em Laguna",
      "credito": "Márcio Flávio Ramos Moreira — Wikimedia Commons (domínio público)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Lagoa_Santo_Ant%C3%B4nio_dos_Anjos_de_Laguna.jpg",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Pedra_do_Frade_Laguna.jpg/960px-Pedra_do_Frade_Laguna.jpg",
      "alt": "Pedra do Frade, formação rochosa em Laguna",
      "credito": "Jhquoos — Wikimedia Commons (CC BY-SA 4.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Pedra_do_Frade_Laguna.jpg",
      "kind": "foto"
    },
    {
      "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Praia_do_Mar_Grosso_%2815681579738%29.jpg/960px-Praia_do_Mar_Grosso_%2815681579738%29.jpg",
      "alt": "Praia do Mar Grosso com faixa de areia em Laguna",
      "credito": "Otávio Nogueira from Fortaleza, BR — Wikimedia Commons (CC BY 2.0)",
      "fonte": "Wikimedia Commons",
      "fonteUrl": "https://commons.wikimedia.org/wiki/File:Praia_do_Mar_Grosso_(15681579738).jpg",
      "kind": "foto"
    },
  ],
};
