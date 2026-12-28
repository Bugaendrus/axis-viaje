// Ficha do Flat Bugaendrus Ponta Negra (Natal/RN), aprovada por Adelci
// em 28/12/2026. Dados confirmados por ele: apartamento de 60 m²,
// 2 quartos, centro de Ponta Negra, vista para o Morro do Careca e
// para o mar. Perfil publicado: @bugaendruspn. Contato: mesmo WhatsApp
// da Bugaendrus Paradise, (84) 99457-1001. Preço sob consulta (nenhum
// valor inventado). Nota: Adelci confirmou em 28/12/2026 que o flat é
// a unidade 402 e aprovou publicar a Nota AXIS 8,1 — Booking 9,5/10
// em 21 avaliações (via espelho do anúncio Bugaendrus Suites Ponta
// Negra, consulta em 28/12/2026), suave-50 e fator de parceria 1,05
// = 8,13, exibida 8,1. Fotos reais enviadas por Adelci em
// 28/12/2026, como assets do cliente.
import type { SeedHotel, SeedMedia } from "./seed";

export const FLAT_BUGAENDRUS_PN_DEST_ID = "nat" as const;

export const FLAT_BUGAENDRUS_PN_HOTEL: SeedHotel = {
  nome: "Flat Bugaendrus Ponta Negra",
  tipo: "Flat de temporada · 60 m² · 2 quartos · centro de Ponta Negra, Natal",
  diaria: null,
  nota: 9.5,
  aval: 21,
  fonteNota: "Booking 9,5/10 em 21 avaliações (via espelho do anúncio Bugaendrus Suites Ponta Negra, consulta em 28/12/2026).",
  voucher: "AXIS-BUGAENDRUS-PN",
  parceiro: true,
  apelidos: "bugaendrus ponta negra flat bugaendruspn",
  site: "https://instagram.com/bugaendruspn",
  tel: "(84) 99457-1001",
  whats: "5584994571001",
  whatsMsg: "Olá! Vim pela Axis Viaje e quero reservar o Flat Bugaendrus Ponta Negra",
  endereco: "Centro de Ponta Negra, Natal/RN",
  pq: "Apartamento de temporada de 60 m² com 2 quartos no centro de Ponta Negra, vista para o Morro do Careca e para o mar, a poucos passos da praia. Reserva direta pelo WhatsApp (84) 99457-1001 ou pelo Instagram @bugaendruspn. Diária sob consulta.",
};

export const FLAT_BUGAENDRUS_PN_MEDIA: SeedMedia[] = [
  {
    kind: "foto",
    asset: "flat-bugaendrus-pn-sala.jpg",
    credito: "Flat Bugaendrus Ponta Negra — foto do proprietário",
    fonte: "Foto enviada por Adelci em 28/12/2026",
    alt: "Sala de estar e jantar do Flat Bugaendrus Ponta Negra, com varanda",
  },
  {
    kind: "foto",
    asset: "flat-bugaendrus-pn-vista.jpg",
    credito: "Flat Bugaendrus Ponta Negra — foto do proprietário",
    fonte: "Foto enviada por Adelci em 28/12/2026",
    alt: "Vista da varanda do Flat Bugaendrus Ponta Negra para o mar de Ponta Negra",
  },
  {
    kind: "foto",
    asset: "flat-bugaendrus-pn-quarto1.jpg",
    credito: "Flat Bugaendrus Ponta Negra — foto do proprietário",
    fonte: "Foto enviada por Adelci em 28/12/2026",
    alt: "Quarto do Flat Bugaendrus Ponta Negra",
  },
  {
    kind: "foto",
    asset: "flat-bugaendrus-pn-quarto2.jpg",
    credito: "Flat Bugaendrus Ponta Negra — foto do proprietário",
    fonte: "Foto enviada por Adelci em 28/12/2026",
    alt: "Segundo quarto do Flat Bugaendrus Ponta Negra, com ar-condicionado",
  },
];
