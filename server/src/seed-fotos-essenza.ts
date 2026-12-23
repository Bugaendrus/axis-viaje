// ── FOTOS — ESSENZA HOTEL, JERICOACOARA (23/12/2026) ─────────────────
// Coleta pedida por Adelci em 23/12/2026 ("colete mais imagens do
// Essenza"): 28 fotos únicas do site oficial essenzahotel.com.br
// (páginas home, hotel, acomodações, Essenza Cult, Essenza Lounge,
// gastronomia e Jericoacoara, incl. os fundos do Elementor), das
// quais esta é a seleção curada de 9 para a ficha jer|Essenza Hotel —
// as 8 recomendadas na coleta mais a img1.jpg, que já estava na ficha
// (a imgg2.jpg, também já presente em versão .webp, entra uma única
// vez, na URL .jpg literal do site). Registro da coleta em
// ~/workspace/axis-travel/essenza-imagens-2026-12-23/fontes.md.
// Crédito em todas: "Essenza Hotel — site oficial". Fotos de destino
// da página Jericoacoara (Pedra Furada, dunas) NÃO entram aqui: são
// do destino, não da casa.
// ⚠️ Carga SÓ DE MÍDIA: nenhum outro campo da ficha muda (nota,
// diária e contato ficam como estão). Quem aplica no banco vivo é a
// passagem guardada applyEssenzaFotosV1 em actions.ts (marcador
// "essenza_fotos_v1"), que grava esta lista SOMENTE se a ficha tiver
// no máximo 2 fotos — edição manual futura nunca é atropelada. Este
// módulo também entra no merge do SEED (banco fresco), depois da
// onda 8.

import type { SeedMedia } from "./seed";

export const ESSENZA_HOTEL_MEDIA: Record<string, SeedMedia[]> = {
  "jer|Essenza Hotel": [
    {
      kind: "foto",
      url: "https://essenzahotel.com.br/wp-content/uploads/2025/12/essenza-cult2.jpg",
      credito: "Essenza Hotel — site oficial",
      fonte: "Site oficial",
      fonteUrl: "https://essenzahotel.com.br/acomodacoes/essenza-cult/",
      alt: "Pessoa nadando na piscina privativa de vidro da suíte superior Essenza Cult, vista de fora, no Essenza Hotel em Jericoacoara",
    },
    {
      kind: "foto",
      url: "https://essenzahotel.com.br/wp-content/uploads/2025/12/essenza-hotel-jericoacoara.jpg",
      credito: "Essenza Hotel — site oficial",
      fonte: "Site oficial",
      fonteUrl: "https://essenzahotel.com.br",
      alt: "Fachada do Essenza Hotel em Jericoacoara, com as piscinas privativas suspensas das suítes superiores sobre a piscina central",
    },
    {
      kind: "foto",
      url: "https://essenzahotel.com.br/wp-content/uploads/2025/12/essenza-cult.jpg",
      credito: "Essenza Hotel — site oficial",
      fonte: "Site oficial",
      fonteUrl: "https://essenzahotel.com.br/acomodacoes/essenza-cult/",
      alt: "Piscina privativa da suíte Essenza Cult com bandeja flutuante de café da manhã e o mar de Jericoacoara ao fundo",
    },
    {
      kind: "foto",
      url: "https://essenzahotel.com.br/wp-content/uploads/2025/12/07-3.jpg",
      credito: "Essenza Hotel — site oficial",
      fonte: "Site oficial",
      fonteUrl: "https://essenzahotel.com.br/acomodacoes/essenza-cult/",
      alt: "Piscina privativa da suíte superior do Essenza Hotel à noite, com velas e champanhe, de frente para o mar de Jericoacoara",
    },
    {
      kind: "foto",
      url: "https://essenzahotel.com.br/wp-content/uploads/2025/12/1.jpg",
      credito: "Essenza Hotel — site oficial",
      fonte: "Site oficial",
      fonteUrl: "https://essenzahotel.com.br/acomodacoes/essenza-lounge/",
      alt: "Suíte térrea Essenza Lounge com varanda e saída direta para a piscina central do Essenza Hotel em Jericoacoara",
    },
    {
      kind: "foto",
      url: "https://essenzahotel.com.br/wp-content/uploads/2025/12/essenza-jeri3.jpg",
      credito: "Essenza Hotel — site oficial",
      fonte: "Site oficial",
      fonteUrl: "https://essenzahotel.com.br/acomodacoes/",
      alt: "Interior de suíte do Essenza Hotel em Jericoacoara, com cama de casal e vista para o mar",
    },
    {
      kind: "foto",
      url: "https://essenzahotel.com.br/wp-content/uploads/2025/12/menu-degustacao.jpg",
      credito: "Essenza Hotel — site oficial",
      fonte: "Site oficial",
      fonteUrl: "https://essenzahotel.com.br/gastronomia/",
      alt: "Fachada do Essenza Hotel à noite, com o letreiro ESSENZA iluminado e mesas do restaurante no jardim",
    },
    {
      kind: "foto",
      url: "https://essenzahotel.com.br/wp-content/uploads/2025/12/imgg2.jpg",
      credito: "Essenza Hotel — site oficial",
      fonte: "Site oficial",
      fonteUrl: "https://essenzahotel.com.br",
      alt: "Essenza Hotel em Jericoacoara, fachada com piscinas suspensas e palmeiras, em foto vertical",
    },
    {
      kind: "foto",
      url: "https://essenzahotel.com.br/wp-content/uploads/2025/12/img1.jpg",
      credito: "Essenza Hotel — site oficial",
      fonte: "Site oficial",
      fonteUrl: "https://essenzahotel.com.br",
      alt: "Piscina privativa da suíte superior do Essenza Hotel com bandeja flutuante e o mar de Jericoacoara ao fundo, em foto vertical",
    },
  ],
};
