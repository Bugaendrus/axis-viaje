// ── CORREÇÃO DAS FOTOS — ONDA 5B–5E (18/12/2026) ────────────────────────
// Correção de DOIS defeitos achados na verificação ao vivo pós-subida
// das ondas 5B–5E. NÃO é carga nova e NÃO é fill-only: é corretiva e
// restrita às 40 chaves deste mapa.
//
// Defeito 1 — a varredura de sites oficiais capturou, em 39 fichas,
// imagens de site que NÃO são fotos do lugar: avatar do robô de vendas
// "Aurora" do Tauá (perfil_Aurora_bot), capas de pacote (Natal, Ano
// Novo), banners de portal de prefeitura (PBH, Caxambu, Saquarema,
// IEMA, INIS), banners de rede idênticos em várias fichas (Slaviero
// "Banner Site Motor", Blue Tree campanha + cartões de outras cidades,
// Deville rede/promo), banners promocionais datados (Dia das Mães,
// Sweet Friday, FDS20), thumbs de delivery, banner de cupom, botão
// gráfico de protocolo, avatar de portal de reservas, banner-footer
// etc. Revisão ficha a ficha sobre os consolidados das ondas 5B–5E
// (results/consolidado.json de cada pasta fotos-onda5{b,c,d,e}-work):
// cada conjunto abaixo é o conjunto do consolidado SEM os itens
// confirmados como não-foto. 11 fichas ficaram sem nenhuma foto real e
// entram com conjunto VAZIO de propósito: a passagem limpa o mediaJson
// delas (ficam sem foto, honesto, em vez de exibir gráfico de site).
//
// Defeito 2 — Pousada Barlavento (anc, Anchieta/ES): a produção exibe
// 1 foto do Santuário Nacional de São José de Anchieta (igreja), mídia
// pré-existente de carga antiga que NÃO é da pousada. A passagem
// fill-only da 5B pulou a ficha por ela já ter mídia. A foto do
// consolidado da 5B (hospedada no site da pousada) foi conferida
// VISUALMENTE em 18/12/2026 e TAMBÉM é o Santuário (a galeria da
// pousada usa foto do atrativo da cidade) — trocar seria trocar uma
// igreja por outra. Por isso a ficha entra com conjunto VAZIO: a
// passagem limpa o mediaJson e ela fica sem foto até haver foto real
// da pousada.
//
// Quem aplica é a passagem guardada applyFotosOnda5FixV1 em actions.ts
// (marcador "fotos_onda5_fix_v1"), registrada DEPOIS das passagens das
// ondas 5B–5E nos dois ramos (banco existente e banco fresco): para as
// chaves deste mapa, ela sobrescreve o mediaJson com o conjunto
// corrigido — inclusive com [] nas fichas esvaziadas. Este módulo NÃO
// entra no merge do seed.ts: em banco fresco, o seed grava a mídia das
// ondas 5B–5E e a passagem, que roda em seguida no mesmo ramo, corrige
// as 40 chaves — o resultado final é o mesmo sem duplicar os dados.
// NENHUM outro campo de ficha é tocado (nome, diária, nota etc.).
// Ordem de subida: este arquivo PRIMEIRO, actions.ts POR ÚLTIMO.

import type { SeedMedia } from "./seed";

export const FOTOS_ONDA5FIX_MEDIA: Record<string, SeedMedia[]> = {
  "anc|hotel|Pousada Barlavento": [],
  "gpi|tour|Três Ilhas — barco e mergulho/snorkel em Setiba": [
    {
      "kind": "foto",
      "url": "https://www.iema.es.gov.br/media/Not%C3%ADcias/Volunt%C3%A1rios%20PEI%202025-1%20%2813%29-1.jpg",
      "credito": "Três Ilhas — barco e mergulho/snorkel em Setiba — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.iema.es.gov.br/",
      "alt": "Voluntários PEI  1 () 1 — Três Ilhas — barco e mergulho/snorkel em Setiba"
    }
  ],
  "pet|estab|Locanda Trattoria": [],
  "pet|tour|Museu Imperial de Petrópolis": [
    {
      "kind": "foto",
      "url": "https://museuimperial.museus.gov.br/wp-content/uploads/2026/12/SaveClip.App_930665374_1643566457808063_6032566707271838490_n.jpg",
      "credito": "Museu Imperial de Petrópolis — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://museuimperial.museus.gov.br/",
      "alt": "SaveClip.App    n — Museu Imperial de Petrópolis"
    },
    {
      "kind": "foto",
      "url": "https://museuimperial.museus.gov.br/wp-content/uploads/2024/10/Anuario-2023-edited.jpg",
      "credito": "Museu Imperial de Petrópolis — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://museuimperial.museus.gov.br/",
      "alt": "Anuario  edited — Museu Imperial de Petrópolis"
    },
    {
      "kind": "foto",
      "url": "https://museuimperial.museus.gov.br/wp-content/uploads/2026/07/213.png",
      "credito": "Museu Imperial de Petrópolis — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://museuimperial.museus.gov.br/",
      "alt": "Foto de Museu Imperial de Petrópolis (site oficial)"
    }
  ],
  "rio|hotel|Hotel Arpoador": [
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/3b5567b1/dms3rep/multi/opt/home_05-1920w.jpg",
      "credito": "Hotel Arpoador — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.hotelarpoador.com/",
      "alt": "Home  1920w — Hotel Arpoador"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/3b5567b1/dms3rep/multi/opt/home_03-1920w.jpg",
      "credito": "Hotel Arpoador — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.hotelarpoador.com/",
      "alt": "Home  1920w — Hotel Arpoador"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/3b5567b1/dms3rep/multi/opt/home_02-1920w.jpg",
      "credito": "Hotel Arpoador — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.hotelarpoador.com/",
      "alt": "Home  1920w — Hotel Arpoador"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/3b5567b1/dms3rep/multi/opt/Arp+Bar_foto+Rodrigo+Azevedo_20260401_166+%281%29-1920w.jpg",
      "credito": "Hotel Arpoador — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.hotelarpoador.com/",
      "alt": "Arp+Bar foto+Rodrigo+Azevedo  +(1) 1920w — Hotel Arpoador"
    }
  ],
  "rio|hotel|Ipanema Inn Hotel": [
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/6d231d1d/dms3rep/multi/opt/Prancheta+1-1920w.png",
      "credito": "Ipanema Inn Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.ipanemainn.com.br/",
      "alt": "Prancheta+1 1920w — Ipanema Inn Hotel"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/6d231d1d/dms3rep/multi/opt/02_HOME-PAGE_banner_secundario-1045w.jpg",
      "credito": "Ipanema Inn Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.ipanemainn.com.br/",
      "alt": "HOME PAGE banner secundario 1045w — Ipanema Inn Hotel"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/6d231d1d/dms3rep/multi/opt/05_HOME-PAGE_banner_conjunto-01-1920w.jpg",
      "credito": "Ipanema Inn Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.ipanemainn.com.br/",
      "alt": "HOME PAGE banner conjunto  1920w — Ipanema Inn Hotel"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/6d231d1d/dms3rep/multi/opt/05_HOME-PAGE_banner_conjunto-03-1920w.jpg",
      "credito": "Ipanema Inn Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.ipanemainn.com.br/",
      "alt": "HOME PAGE banner conjunto  1920w — Ipanema Inn Hotel"
    }
  ],
  "rio|hotel|Petit Rio Hotel": [
    {
      "kind": "foto",
      "url": "https://petitriohotel.com.br/wp-content/uploads/2017/03/1P5A9543-1600x500.jpg",
      "credito": "Petit Rio Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://petitriohotel.com.br/",
      "alt": "Foto de Petit Rio Hotel (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://petitriohotel.com.br/wp-content/uploads/2017/05/1P5A6005-1-1600x500.jpg",
      "credito": "Petit Rio Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://petitriohotel.com.br/",
      "alt": "Foto de Petit Rio Hotel (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://petitriohotel.com.br/wp-content/uploads/2016/12/1P5A9577-1600x500.jpg",
      "credito": "Petit Rio Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://petitriohotel.com.br/",
      "alt": "Foto de Petit Rio Hotel (site oficial)"
    }
  ],
  "saq|tour|Praia de Itaúna — surfe (etapa do Mundial)": [],
  "ste|tour|INMA — Museu de Biologia Prof. Mello Leitão": [
    {
      "kind": "foto",
      "url": "https://www.gov.br/inma/pt-br/assuntos/noticias/instituto-ultimos-refugios-faz-exposicao-no-museu-de-biologia-professor-mello-leitao/@@images/image-869-7411f1456d29cd210562908dd5882cbf.jpeg",
      "credito": "INMA — Museu de Biologia Prof. Mello Leitão — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.gov.br/inma",
      "alt": "Image  7411f1456d29cd210562908dd5882cbf — INMA — Museu de Biologia Prof. Mello Leitão"
    },
    {
      "kind": "foto",
      "url": "https://www.gov.br/inma/pt-br/assuntos/noticias/fauna-silvestre-e-suas-interfaces-com-a-saude-e-o-tema-da-nova-edicao-do-boletim-do-museu-de-biologia-mello-leitao-serie-inma/@@images/image-869-4bf7704089ac66a7014c520696927ea5.jpeg",
      "credito": "INMA — Museu de Biologia Prof. Mello Leitão — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.gov.br/inma",
      "alt": "Image  4bf7704089ac66a7014c520696927ea5 — INMA — Museu de Biologia Prof. Mello Leitão"
    }
  ],
  "vix|tour|Projeto Tamar Vitória": [
    {
      "kind": "foto",
      "url": "https://tamar.org.br/imagens/topo2.jpg",
      "credito": "Projeto Tamar Vitória — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://tamar.org.br/centros_visitantes.php?cod=24",
      "alt": "Foto de Projeto Tamar Vitória (site oficial)"
    }
  ],
  "arx|estab|Chez Beja (Grande Hotel)": [
    {
      "kind": "foto",
      "url": "https://images.tauaresorts.com.br/historia_638x510px_0303ab12bb.webp",
      "credito": "Chez Beja (Grande Hotel) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.grandehotelaraxa.com/",
      "alt": "Historia 638x510px 0303ab12bb — Chez Beja (Grande Hotel)"
    }
  ],
  "arx|hotel|Grande Hotel e Termas de Araxá (Tauá)": [
    {
      "kind": "foto",
      "url": "https://images.tauaresorts.com.br/historia_638x510px_0303ab12bb.webp",
      "credito": "Grande Hotel e Termas de Araxá (Tauá) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.grandehotelaraxa.com/",
      "alt": "Historia 638x510px 0303ab12bb — Grande Hotel e Termas de Araxá (Tauá)"
    }
  ],
  "bhz|tour|MM Gerdau — Museu das Minas e do Metal": [
    {
      "kind": "foto",
      "url": "https://mmgerdau.org.br/site2021/wp-content/uploads/2021/06/bg-granulado.jpg",
      "credito": "MM Gerdau — Museu das Minas e do Metal — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.mmgerdau.org.br/",
      "alt": "Bg granulado — MM Gerdau — Museu das Minas e do Metal"
    }
  ],
  "bhz|tour|Parque Municipal Américo Renné Giannetti": [],
  "cip|tour|Cachoeira Véu da Noiva (ACM)": [
    {
      "kind": "foto",
      "url": "https://acmmg.com.br/wp-content/uploads/2023/07/banner-VEUDANOIVA-1.jpg-300x135.png",
      "credito": "Cachoeira Véu da Noiva (ACM) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.acmmg.com.br/",
      "alt": "Banner VEUDANOIVA 1.jpg 300x135 — Cachoeira Véu da Noiva (ACM)"
    },
    {
      "kind": "foto",
      "url": "https://acmmg.com.br/wp-content/uploads/2023/07/banner-VEUDANOIVA-1.jpg.png",
      "credito": "Cachoeira Véu da Noiva (ACM) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.acmmg.com.br/",
      "alt": "Banner VEUDANOIVA 1.jpg — Cachoeira Véu da Noiva (ACM)"
    },
    {
      "kind": "foto",
      "url": "https://acmmg.com.br/wp-content/uploads/2026/03/ACM-MG-SITE.jpg",
      "credito": "Cachoeira Véu da Noiva (ACM) — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.acmmg.com.br/",
      "alt": "ACM MG SITE — Cachoeira Véu da Noiva (ACM)"
    }
  ],
  "cxb|estab|Restaurante Quintal Caxambu": [],
  "cxb|tour|Teleférico do Morro de Caxambu": [],
  "poc|hotel|Hotel Minas Gerais": [
    {
      "kind": "foto",
      "url": "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1440,h=756,fit=crop,f=jpeg/Y4LV3Gz6KQSM15Dl/images-1-Y4LvPMpQbrFGQWxk.png",
      "credito": "Hotel Minas Gerais — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.hotelminasgerais.com.br/",
      "alt": "Images 1 Y4LvPMpQbrFGQWxk — Hotel Minas Gerais"
    },
    {
      "kind": "foto",
      "url": "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,fit=crop/Y4LV3Gz6KQSM15Dl/512px-AMqbMJxzkRU5l07g.png",
      "credito": "Hotel Minas Gerais — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.hotelminasgerais.com.br/",
      "alt": "512px AMqbMJxzkRU5l07g — Hotel Minas Gerais"
    },
    {
      "kind": "foto",
      "url": "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1920,fit=crop/Y4LV3Gz6KQSM15Dl/dc14fadc-13ed-4a6d-9450-3700b6f472a7-MUelbdFzm3YyTL1p.PNG",
      "credito": "Hotel Minas Gerais — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.hotelminasgerais.com.br/",
      "alt": "Dc14fadc 13ed 4a6d  3700b6f472a7 MUelbdFzm3YyTL1p — Hotel Minas Gerais"
    }
  ],
  "bcb|hotel|Hotel Melo": [
    {
      "kind": "foto",
      "url": "https://www.hotelmelo.com.br/img/hotel-melo-bc-share.jpg",
      "credito": "Hotel Melo — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.hotelmelo.com.br/",
      "alt": "Hotel melo bc share — Hotel Melo"
    },
    {
      "kind": "foto",
      "url": "https://www.hotelmelo.com.br/img/seguranca-covid-melo.png",
      "credito": "Hotel Melo — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.hotelmelo.com.br/",
      "alt": "Seguranca covid melo — Hotel Melo"
    }
  ],
  "blu|hotel|Slaviero Essential Blumenau": [
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/09fed11e/dms3rep/multi/opt/SCVA+-+%C3%81rea+Externa+%2813%29-61390379-1920w.jpg",
      "credito": "Slaviero Essential Blumenau — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.slavierohoteis.com.br",
      "alt": "SCVA+ +Área+Externa+()  1920w — Slaviero Essential Blumenau"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/09fed11e/dms3rep/multi/opt/SCVA+-+Externas+%288%29-2f3afbae-2304w.jpg",
      "credito": "Slaviero Essential Blumenau — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.slavierohoteis.com.br",
      "alt": "SCVA+ +Externas+(8) 2f3afbae 2304w — Slaviero Essential Blumenau"
    }
  ],
  "blu|tour|Rua XV de Novembro e Centro Histórico": [
    {
      "kind": "foto",
      "url": "https://casadoturista.com.br/wp-content/uploads/2016/05/MG_5961.jpg",
      "credito": "Rua XV de Novembro e Centro Histórico — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://casadoturista.com.br/xv-de-novembro-rua-de-blumenau",
      "alt": "Foto de Rua XV de Novembro e Centro Histórico (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://casadoturista.com.br/wp-content/uploads/2017/02/blumenau-cta.png",
      "credito": "Rua XV de Novembro e Centro Histórico — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://casadoturista.com.br/xv-de-novembro-rua-de-blumenau",
      "alt": "Blumenau cta — Rua XV de Novembro e Centro Histórico"
    }
  ],
  "ctb|hotel|Full Jazz by Slaviero Hotéis": [
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/09fed11e/dms3rep/multi/opt/SCVA+-+%C3%81rea+Externa+%2813%29-61390379-1920w.jpg",
      "credito": "Full Jazz by Slaviero Hotéis — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.slavierohoteis.com.br",
      "alt": "SCVA+ +Área+Externa+()  1920w — Full Jazz by Slaviero Hotéis"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/09fed11e/dms3rep/multi/opt/SCVA+-+Externas+%288%29-2f3afbae-2304w.jpg",
      "credito": "Full Jazz by Slaviero Hotéis — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.slavierohoteis.com.br",
      "alt": "SCVA+ +Externas+(8) 2f3afbae 2304w — Full Jazz by Slaviero Hotéis"
    }
  ],
  "fln|hotel|Blue Tree Premium Florianópolis": [],
  "fln|hotel|Slaviero Ingleses Convention": [
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/09fed11e/dms3rep/multi/opt/SCVA+-+%C3%81rea+Externa+%2813%29-61390379-1920w.jpg",
      "credito": "Slaviero Ingleses Convention — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.slavierohoteis.com.br",
      "alt": "SCVA+ +Área+Externa+()  1920w — Slaviero Ingleses Convention"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/09fed11e/dms3rep/multi/opt/SCVA+-+Externas+%288%29-2f3afbae-2304w.jpg",
      "credito": "Slaviero Ingleses Convention — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.slavierohoteis.com.br",
      "alt": "SCVA+ +Externas+(8) 2f3afbae 2304w — Slaviero Ingleses Convention"
    }
  ],
  "foz|hotel|Rafain Palace Hotel & Convention Center": [
    {
      "kind": "foto",
      "url": "https://rafainpalace.com.br/assets/site/img/slide/041255rafain_reveillon_2027_1366x695.png",
      "credito": "Rafain Palace Hotel & Convention Center — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://rafainpalace.com.br",
      "alt": "041255rafain reveillon  1366x695 — Rafain Palace Hotel & Convention Center"
    },
    {
      "kind": "foto",
      "url": "https://rafainpalace.com.br/assets/site/img/slide/0717431366x695.jpg",
      "credito": "Rafain Palace Hotel & Convention Center — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://rafainpalace.com.br",
      "alt": "Foto de Rafain Palace Hotel & Convention Center (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://rafainpalace.com.br/assets/site/img/content/welcome-rafain.jpg",
      "credito": "Rafain Palace Hotel & Convention Center — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://rafainpalace.com.br",
      "alt": "Welcome rafain — Rafain Palace Hotel & Convention Center"
    }
  ],
  "itj|tour|Parque Natural Municipal do Atalaia e Canto do Morcego": [
    {
      "kind": "foto",
      "url": "https://api-portal.itajai.sc.gov.br/public/portaladm-pmitajai/noticias/foto/169399.jpg",
      "credito": "Parque Natural Municipal do Atalaia e Canto do Morcego — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://inis.itajai.sc.gov.br/",
      "alt": "Foto de Parque Natural Municipal do Atalaia e Canto do Morcego (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://api-portal.itajai.sc.gov.br/public/portaladm-pmitajai/noticias/foto/169348.jpg",
      "credito": "Parque Natural Municipal do Atalaia e Canto do Morcego — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://inis.itajai.sc.gov.br/",
      "alt": "Foto de Parque Natural Municipal do Atalaia e Canto do Morcego (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://api-portal.itajai.sc.gov.br/public/portaladm-pmitajai/noticias/foto/169289.jpg",
      "credito": "Parque Natural Municipal do Atalaia e Canto do Morcego — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://inis.itajai.sc.gov.br/",
      "alt": "Foto de Parque Natural Municipal do Atalaia e Canto do Morcego (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://api-portal.itajai.sc.gov.br/public/portaladm-pmitajai/noticias/foto/169241.jpg",
      "credito": "Parque Natural Municipal do Atalaia e Canto do Morcego — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://inis.itajai.sc.gov.br/",
      "alt": "Foto de Parque Natural Municipal do Atalaia e Canto do Morcego (site oficial)"
    }
  ],
  "joi|hotel|Blue Tree Towers Joinville": [],
  "lon|hotel|Blue Tree Premium Londrina": [],
  "lon|hotel|Golden Blue Hotel": [
    {
      "kind": "foto",
      "url": "https://goldenblue.com.br/img/Job-5091A_original2.png",
      "credito": "Golden Blue Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://goldenblue.com.br",
      "alt": "Job 5091A original2 — Golden Blue Hotel"
    },
    {
      "kind": "foto",
      "url": "https://goldenblue.com.br/img/footer/tabaco.png",
      "credito": "Golden Blue Hotel — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://goldenblue.com.br",
      "alt": "Foto de Golden Blue Hotel (site oficial)"
    }
  ],
  "mga|hotel|Hotel Deville Prime Maringá": [
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/e11124be/dms3rep/multi/opt/MGF_HOME_PISCINA_1200x630-1920w.png",
      "credito": "Hotel Deville Prime Maringá — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.deville.com.br/hotel-deville-prime-maringa",
      "alt": "MGF HOME PISCINA 1200x630 1920w — Hotel Deville Prime Maringá"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/e11124be/dms3rep/multi/opt/banner_site_desktop_1920x400_mgf-1920w.png",
      "credito": "Hotel Deville Prime Maringá — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.deville.com.br/hotel-deville-prime-maringa",
      "alt": "Banner site desktop 1920x400 mgf 1920w — Hotel Deville Prime Maringá"
    }
  ],
  "pom|tour|Alles Park": [
    {
      "kind": "foto",
      "url": "https://allespark.com.br/wp-content/uploads/2025/09/AF_ALLES_compl_COR.png",
      "credito": "Alles Park — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.allespark.com.br/",
      "alt": "AF ALLES compl COR — Alles Park"
    },
    {
      "kind": "foto",
      "url": "https://allespark.com.br/wp-content/themes/theme-alles-park/assets/img/btn-ingressos.png",
      "credito": "Alles Park — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.allespark.com.br/",
      "alt": "Btn ingressos — Alles Park"
    },
    {
      "kind": "foto",
      "url": "https://allespark.com.br/wp-content/uploads/2026/02/Banner-Mini-Cidade.jpg-1536x614.jpeg",
      "credito": "Alles Park — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.allespark.com.br/",
      "alt": "Banner Mini Cidade.jpg 1536x614 — Alles Park"
    },
    {
      "kind": "foto",
      "url": "https://allespark.com.br/wp-content/uploads/2026/02/Banner-Mini-Cidade.jpg.jpeg",
      "credito": "Alles Park — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.allespark.com.br/",
      "alt": "Banner Mini Cidade.jpg — Alles Park"
    }
  ],
  "pom|tour|Paraíso Enxaimel Mundo Antigo": [
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/424083_bd898c0e7df04d74887330792b0e7a96~mv2.jpg",
      "credito": "Paraíso Enxaimel Mundo Antigo — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.mundoantigo.com.br/",
      "alt": "Foto de Paraíso Enxaimel Mundo Antigo (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/2947ce_feed674b137943b7888b8376defce933~mv2.png/v1/fill/w_325,h_336,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/2947ce_feed674b137943b7888b8376defce933~mv2.png",
      "credito": "Paraíso Enxaimel Mundo Antigo — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.mundoantigo.com.br/",
      "alt": "2947ce feed674b137943b7888b8376defce933~mv2 — Paraíso Enxaimel Mundo Antigo"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/2947ce_0956eac6f49e4eb3aac31c939d8d5f78~mv2.jpg/v1/fit/w_1752,h_845,q_90,enc_avif,quality_auto/2947ce_0956eac6f49e4eb3aac31c939d8d5f78~mv2.jpg",
      "credito": "Paraíso Enxaimel Mundo Antigo — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.mundoantigo.com.br/",
      "alt": "2947ce 0956eac6f49e4eb3aac31c939d8d5f78~mv2 — Paraíso Enxaimel Mundo Antigo"
    },
    {
      "kind": "foto",
      "url": "https://static.wixstatic.com/media/2947ce_3cc123931ba54bdb820b2a1cc3d4a82f~mv2.jpg/v1/fit/w_1920,h_927,q_90,enc_avif,quality_auto/2947ce_3cc123931ba54bdb820b2a1cc3d4a82f~mv2.jpg",
      "credito": "Paraíso Enxaimel Mundo Antigo — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.mundoantigo.com.br/",
      "alt": "2947ce 3cc123931ba54bdb820b2a1cc3d4a82f~mv2 — Paraíso Enxaimel Mundo Antigo"
    }
  ],
  "ptg|tour|Centro histórico de Ponta Grossa — Catedral, Museu Campos Gerais e praças": [],
  "ben|estab|Galeto Di Paolo — Bento Gonçalves": [],
  "ben|estab|Maria Valduga": [
    {
      "kind": "foto",
      "url": "https://www.casavalduga.com.br/wp-content/uploads/2026/10/casa-valduga-aviso.jpeg",
      "credito": "Maria Valduga — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.casavalduga.com.br/enoturismo/gastronomia/",
      "alt": "Casa valduga aviso — Maria Valduga"
    }
  ],
  "cnl|hotel|Pousada Doce Canela": [
    {
      "kind": "foto",
      "url": "https://www.pousadadocecanela.com.br/wp-content/uploads/2022/09/pousada-com-piscina-em-canela-rs.jpg",
      "credito": "Pousada Doce Canela — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.pousadadocecanela.com.br/",
      "alt": "Pousada com piscina em canela rs — Pousada Doce Canela"
    },
    {
      "kind": "foto",
      "url": "https://www.pousadadocecanela.com.br/wp-content/uploads/2021/04/conforto-01.jpg",
      "credito": "Pousada Doce Canela — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.pousadadocecanela.com.br/",
      "alt": "Conforto — Pousada Doce Canela"
    },
    {
      "kind": "foto",
      "url": "https://www.pousadadocecanela.com.br/wp-content/uploads/elementor/thumbs/conforto-03-ra6b2bxddmmbps00p0ac71a5uf8ti8wqkzfqtjvgg8.jpg",
      "credito": "Pousada Doce Canela — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.pousadadocecanela.com.br/",
      "alt": "Conforto  ra6b2bxddmmbps00p0ac71a5uf8ti8wqkzfqtjvgg8 — Pousada Doce Canela"
    },
    {
      "kind": "foto",
      "url": "https://www.pousadadocecanela.com.br/wp-content/uploads/elementor/thumbs/pousada-com-piscina-em-canela-ra6b40311he22ox782uli0hx0n1q0whz6npq42a694.jpg",
      "credito": "Pousada Doce Canela — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.pousadadocecanela.com.br/",
      "alt": "Pousada com piscina em canela ra6b40311he22ox782uli0hx0n1q0whz6npq42a694 — Pousada Doce Canela"
    }
  ],
  "gra|hotel|Hotel Fioreze Centro": [
    {
      "kind": "foto",
      "url": "https://www.hoteisfioreze.com.br/wp-content/uploads/2019/08/flexslider-02-1.jpg",
      "credito": "Hotel Fioreze Centro — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.hoteisfioreze.com.br/hotel-fioreze-centro",
      "alt": "Flexslider  1 — Hotel Fioreze Centro"
    },
    {
      "kind": "foto",
      "url": "https://www.hoteisfioreze.com.br/wp-content/uploads/2026/09/Prancheta-1-7.png",
      "credito": "Hotel Fioreze Centro — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.hoteisfioreze.com.br/hotel-fioreze-centro",
      "alt": "Prancheta 1 7 — Hotel Fioreze Centro"
    },
    {
      "kind": "foto",
      "url": "https://www.hoteisfioreze.com.br/wp-content/uploads/2026/09/HK4A8444-scaled.jpg",
      "credito": "Hotel Fioreze Centro — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.hoteisfioreze.com.br/hotel-fioreze-centro",
      "alt": "HK4A8444 scaled — Hotel Fioreze Centro"
    },
    {
      "kind": "foto",
      "url": "https://www.hoteisfioreze.com.br/wp-content/uploads/2026/09/Group-141-svg.png",
      "credito": "Hotel Fioreze Centro — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.hoteisfioreze.com.br/hotel-fioreze-centro",
      "alt": "Group  svg — Hotel Fioreze Centro"
    }
  ],
  "poa|hotel|Hotel Deville Prime Porto Alegre": [
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/e11124be/dms3rep/multi/opt/POA_HOME_PISCINA_1200x630-1920w.png",
      "credito": "Hotel Deville Prime Porto Alegre — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.deville.com.br/hotel-deville-prime-porto-alegre",
      "alt": "POA HOME PISCINA 1200x630 1920w — Hotel Deville Prime Porto Alegre"
    },
    {
      "kind": "foto",
      "url": "https://irp.cdn-website.com/e11124be/dms3rep/multi/opt/banner_site_mobile_393x550_poa-1920w.png",
      "credito": "Hotel Deville Prime Porto Alegre — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://www.deville.com.br/hotel-deville-prime-porto-alegre",
      "alt": "Banner site mobile 393x550 poa 1920w — Hotel Deville Prime Porto Alegre"
    }
  ],
  "poa|tour|MARGS — Museu de Arte do Rio Grande do Sul": [
    {
      "kind": "foto",
      "url": "https://margs.rs.gov.br/wp-content/uploads/2025/12/OBRAS_3-2048x896.png",
      "credito": "MARGS — Museu de Arte do Rio Grande do Sul — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "https://margs.rs.gov.br/",
      "alt": "OBRAS 3 2048x896 — MARGS — Museu de Arte do Rio Grande do Sul"
    }
  ],
  "sma|estab|Della Verità": [
    {
      "kind": "foto",
      "url": "https://blobflyx.blob.core.windows.net/nellapietra/topo.jpg",
      "credito": "Della Verità — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.nellapietra.com.br",
      "alt": "Foto de Della Verità (site oficial)"
    },
    {
      "kind": "foto",
      "url": "https://blobflyx.blob.core.windows.net/nellapietra/nella-pietra-rodizio.jpg",
      "credito": "Della Verità — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.nellapietra.com.br",
      "alt": "Nella pietra rodizio — Della Verità"
    },
    {
      "kind": "foto",
      "url": "https://blobflyx.blob.core.windows.net/nellapietra/meio-nella-pietra-anuncio.jpg",
      "credito": "Della Verità — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.nellapietra.com.br",
      "alt": "Meio nella pietra anuncio — Della Verità"
    },
    {
      "kind": "foto",
      "url": "https://blobflyx.blob.core.windows.net/nellapietra/caxias-do-sul-nova.jpg",
      "credito": "Della Verità — site oficial",
      "fonte": "Site oficial",
      "fonteUrl": "http://www.nellapietra.com.br",
      "alt": "Caxias do sul nova — Della Verità"
    }
  ],
};
