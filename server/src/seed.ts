// Curated Axis Viaje catalog, collected by the owner (multi-source sweep and
// Decolar/Agoda snapshots consulted on 10/12/2026, window 12–16/02/2027).
// João Pessoa's lodging rows come from the expanded base of 137 establishments
// in ~/workspace/axis-travel/dados_reais_2027-02-12/base_hospedagens_joao_pessoa.md
// (Google Places, TripAdvisor, Booking/Hotels.com and Agoda, consulted
// 10/12/2026; Agoda alone had only 17 of the 137). Seeded into ctx.db once by
// the seedCatalog action; the loadJpaBase action swaps the jpa rows for that
// base on an already-seeded database. Afterwards the weekly price refresh and
// owner edits own the rows.

import { PE_DESTINATIONS, PE_DEST_MEDIA, PE_ESTABLISHMENTS, PE_HOTELS, PE_MENUS, PE_TOURS } from "./seed-pe";
import { AL_DEST_MEDIA, AL_DESTINATIONS, AL_ESTABLISHMENTS, AL_HOTELS, AL_HOTELS_2, AL_MENUS, AL_TOURS } from "./seed-al";
import { BA_DEST_MEDIA, BA_DESTINATIONS, BA_ESTABLISHMENTS, BA_HOTELS, BA_HOTELS_2, BA_HOTELS_3, BA_MENUS, BA_TOURS } from "./seed-ba";
import { CE_DEST_MEDIA, CE_DESTINATIONS, CE_ESTABLISHMENTS, CE_HOTELS, CE_HOTELS_2, CE_HOTELS_3, CE_MENUS, CE_TOURS } from "./seed-ce";
import { SE_DEST_MEDIA, SE_DESTINATIONS, SE_ESTABLISHMENTS, SE_HOTELS, SE_HOTELS_2, SE_HOTELS_3, SE_MENUS, SE_TOURS } from "./seed-se";
import { PI_DEST_MEDIA, PI_DESTINATIONS, PI_ESTABLISHMENTS, PI_HOTELS, PI_HOTELS_2, PI_HOTELS_3, PI_MENUS, PI_TOURS } from "./seed-pi";
import { MA_DEST_MEDIA, MA_DESTINATIONS, MA_ESTABLISHMENTS, MA_HOTELS, MA_HOTELS_2, MA_HOTELS_3, MA_MENUS, MA_TOURS } from "./seed-ma";
import { SP_DEST_MEDIA, SP_DESTINATIONS, SP_ESTABLISHMENTS, SP_ESTABLISHMENTS_2, SP_HOTELS, SP_HOTELS_2, SP_HOTELS_3, SP_MENUS, SP_TOURS, SP_TOURS_2 } from "./seed-sp";
import { RJ_DEST_MEDIA, RJ_DESTINATIONS, RJ_ESTABLISHMENTS, RJ_ESTABLISHMENTS_2, RJ_HOTELS, RJ_HOTELS_2, RJ_HOTELS_3, RJ_HOTELS_4, RJ_HOTELS_5, RJ_MENUS, RJ_TOURS, RJ_TOURS_2 } from "./seed-rj";
import { MG_DEST_MEDIA, MG_DESTINATIONS, MG_ESTABLISHMENTS, MG_ESTABLISHMENTS_2, MG_ESTABLISHMENTS_3, MG_HOTELS, MG_HOTELS_2, MG_HOTELS_3, MG_HOTELS_4, MG_HOTELS_5, MG_HOTELS_6, MG_MENUS, MG_TOURS, MG_TOURS_2, MG_TOURS_3 } from "./seed-mg";
import { ES_DEST_MEDIA, ES_DESTINATIONS, ES_ESTABLISHMENTS, ES_ESTABLISHMENTS_2, ES_ESTABLISHMENTS_3, ES_HOTELS, ES_HOTELS_2, ES_HOTELS_3, ES_HOTELS_4, ES_HOTELS_5, ES_MENUS, ES_TOURS, ES_TOURS_2, ES_TOURS_3 } from "./seed-es";
import { RNEXP_HOTELS } from "./seed-rn-exp";
import { RNREST_ESTABS } from "./seed-rn-rest";
import { PR_DEST_MEDIA, PR_DESTINATIONS, PR_ESTABLISHMENTS, PR_ESTABLISHMENTS_2, PR_ESTABLISHMENTS_3, PR_HOTELS, PR_HOTELS_2, PR_HOTELS_3, PR_HOTELS_4, PR_HOTELS_5, PR_MENUS, PR_TOURS, PR_TOURS_2, PR_TOURS_3 } from "./seed-pr";
import { SC_DEST_MEDIA, SC_DESTINATIONS, SC_ESTABLISHMENTS, SC_ESTABLISHMENTS_2, SC_ESTABLISHMENTS_3, SC_ESTABLISHMENTS_4, SC_ESTABLISHMENTS_5, SC_ESTABLISHMENTS_6, SC_HOTELS, SC_HOTELS_2, SC_HOTELS_3, SC_HOTELS_4, SC_HOTELS_5, SC_HOTELS_6, SC_MENUS, SC_TOURS, SC_TOURS_2, SC_TOURS_3, SC_TOURS_4, SC_TOURS_5, SC_TOURS_6 } from "./seed-sc";
import { RS_DEST_MEDIA, RS_DESTINATIONS, RS_ESTABLISHMENTS, RS_ESTABLISHMENTS_2, RS_ESTABLISHMENTS_3, RS_ESTABLISHMENTS_4, RS_ESTABLISHMENTS_5, RS_ESTABLISHMENTS_6, RS_HOTELS, RS_HOTELS_2, RS_HOTELS_3, RS_HOTELS_4, RS_HOTELS_5, RS_HOTELS_6, RS_HOTELS_7, RS_MENUS, RS_TOURS, RS_TOURS_2, RS_TOURS_3, RS_TOURS_4, RS_TOURS_5 } from "./seed-rs";
import { GODF_DEST_MEDIA, GODF_DESTINATIONS, GODF_ESTABLISHMENTS, GODF_ESTABLISHMENTS_2, GODF_ESTABLISHMENTS_3, GODF_ESTABLISHMENTS_4, GODF_HOTELS, GODF_HOTELS_2, GODF_HOTELS_3, GODF_HOTELS_4, GODF_HOTELS_5, GODF_HOTELS_6, GODF_HOTELS_7, GODF_HOTELS_8, GODF_MENUS, GODF_TOURS, GODF_TOURS_2, GODF_TOURS_3, GODF_TOURS_4 } from "./seed-godf";
import { MT_DEST_MEDIA, MT_DESTINATIONS, MT_ESTABLISHMENTS, MT_ESTABLISHMENTS_2, MT_ESTABLISHMENTS_3, MT_ESTABLISHMENTS_4, MT_HOTELS, MT_HOTELS_2, MT_HOTELS_3, MT_HOTELS_4, MT_HOTELS_5, MT_HOTELS_6, MT_HOTELS_7, MT_MENUS, MT_TOURS, MT_TOURS_2, MT_TOURS_3, MT_TOURS_4 } from "./seed-mt";
import { MS_DEST_MEDIA, MS_DESTINATIONS, MS_ESTABLISHMENTS, MS_ESTABLISHMENTS_2, MS_ESTABLISHMENTS_3, MS_ESTABLISHMENTS_4, MS_HOTELS, MS_HOTELS_2, MS_HOTELS_3, MS_HOTELS_4, MS_HOTELS_5, MS_HOTELS_6, MS_MENUS, MS_TOURS, MS_TOURS_2, MS_TOURS_3, MS_TOURS_4 } from "./seed-ms";
import { RO_DEST_MEDIA, RO_DESTINATIONS, RO_ESTABLISHMENTS, RO_ESTABLISHMENTS_2, RO_HOTELS, RO_HOTELS_2, RO_HOTELS_3, RO_MENUS, RO_TOURS, RO_TOURS_2 } from "./seed-ro";
import { TO_DEST_MEDIA, TO_DESTINATIONS, TO_ESTABLISHMENTS, TO_ESTABLISHMENTS_2, TO_HOTELS, TO_HOTELS_2, TO_HOTELS_3, TO_MENUS, TO_TOURS, TO_TOURS_2 } from "./seed-to";
import { AC_DEST_MEDIA, AC_DESTINATIONS, AC_ESTABLISHMENTS, AC_ESTABLISHMENTS_2, AC_HOTELS, AC_HOTELS_2, AC_HOTELS_3, AC_MENUS, AC_TOURS, AC_TOURS_2 } from "./seed-ac";
import { RR_DEST_MEDIA, RR_DESTINATIONS, RR_ESTABLISHMENTS, RR_HOTELS, RR_HOTELS_2, RR_MENUS, RR_TOURS, RR_TOURS_2 } from "./seed-rr";
import { PA_DEST_MEDIA, PA_DESTINATIONS, PA_ESTABLISHMENTS, PA_ESTABLISHMENTS_2, PA_HOTELS, PA_HOTELS_2, PA_HOTELS_3, PA_MENUS, PA_TOURS, PA_TOURS_2 } from "./seed-pa";
import { AP_DEST_MEDIA, AP_DESTINATIONS, AP_ESTABLISHMENTS, AP_HOTELS, AP_MENUS, AP_TOURS } from "./seed-ap";
import { AM_DEST_MEDIA, AM_DESTINATIONS, AM_ESTABLISHMENTS, AM_HOTELS, AM_HOTELS_MANAUS, AM_MENUS, AM_TOURS } from "./seed-am";
import { RNSUL_DEST_MEDIA, RNSUL_DESTINATIONS, RNSUL_ESTABLISHMENTS, RNSUL_HOTELS, RNSUL_MENUS, RNSUL_TOURS } from "./seed-rn-sul";
import { AR_DEST_MEDIA, AR_DESTINATIONS, AR_ESTABLISHMENTS, AR_HOTELS, AR_MENUS, AR_TOURS } from "./seed-ar";
import { UY_DEST_MEDIA, UY_DESTINATIONS, UY_ESTABLISHMENTS, UY_HOTELS, UY_MENUS, UY_TOURS } from "./seed-uy";
import { MOS_DEST_MEDIA, MOS_DESTINATIONS, MOS_ESTABLISHMENTS, MOS_HOTELS, MOS_MENUS, MOS_TOURS } from "./seed-mos";
import { ICA_DEST_MEDIA, ICA_DESTINATIONS, ICA_ESTABLISHMENTS, ICA_HOTELS, ICA_MENUS, ICA_TOURS } from "./seed-ica";
import { CND_DEST_MEDIA, CND_DESTINATIONS, CND_ESTABLISHMENTS, CND_HOTELS, CND_MENUS, CND_TOURS } from "./seed-cnd";
import { CAI_DEST_MEDIA, CAI_DESTINATIONS, CAI_ESTABLISHMENTS, CAI_HOTELS, CAI_MENUS, CAI_TOURS } from "./seed-cai";
import { FOTOS_ONDA1_ESTAB_MEDIA, FOTOS_ONDA1_HOTEL_MEDIA, FOTOS_ONDA1_TOUR_MEDIA } from "./seed-fotos-onda1";
import { FOTOS_ONDA2_ESTAB_MEDIA, FOTOS_ONDA2_HOTEL_MEDIA, FOTOS_ONDA2_TOUR_MEDIA } from "./seed-fotos-onda2";
import { FOTOS_ONDA3_ESTAB_MEDIA, FOTOS_ONDA3_HOTEL_MEDIA, FOTOS_ONDA3_TOUR_MEDIA } from "./seed-fotos-onda3";
import { FOTOS_ONDA4_ESTAB_MEDIA, FOTOS_ONDA4_HOTEL_MEDIA, FOTOS_ONDA4_TOUR_MEDIA } from "./seed-fotos-onda4";
import { FOTOS_REVEILLON1_ESTAB_MEDIA, FOTOS_REVEILLON1_HOTEL_MEDIA, FOTOS_REVEILLON1_TOUR_MEDIA } from "./seed-fotos-reveillon1";
import { FOTOS_ONDA5A_ESTAB_MEDIA, FOTOS_ONDA5A_HOTEL_MEDIA, FOTOS_ONDA5A_TOUR_MEDIA } from "./seed-fotos-onda5a";
import { FOTOS_ONDA5B_ESTAB_MEDIA, FOTOS_ONDA5B_HOTEL_MEDIA, FOTOS_ONDA5B_TOUR_MEDIA } from "./seed-fotos-onda5b";
import { FOTOS_ONDA5C_ESTAB_MEDIA, FOTOS_ONDA5C_HOTEL_MEDIA, FOTOS_ONDA5C_TOUR_MEDIA } from "./seed-fotos-onda5c";
import { FOTOS_ONDA5D_ESTAB_MEDIA, FOTOS_ONDA5D_HOTEL_MEDIA, FOTOS_ONDA5D_TOUR_MEDIA } from "./seed-fotos-onda5d";
import { FOTOS_ONDA5E_ESTAB_MEDIA, FOTOS_ONDA5E_HOTEL_MEDIA, FOTOS_ONDA5E_TOUR_MEDIA } from "./seed-fotos-onda5e";
import { FOTOS_ONDA5B2_ESTAB_MEDIA, FOTOS_ONDA5B2_HOTEL_MEDIA, FOTOS_ONDA5B2_TOUR_MEDIA } from "./seed-fotos-onda5b2";
import { FOTOS_ONDA5C2_ESTAB_MEDIA, FOTOS_ONDA5C2_HOTEL_MEDIA, FOTOS_ONDA5C2_TOUR_MEDIA } from "./seed-fotos-onda5c2";
import { FOTOS_ONDA5D2_ESTAB_MEDIA, FOTOS_ONDA5D2_HOTEL_MEDIA, FOTOS_ONDA5D2_TOUR_MEDIA } from "./seed-fotos-onda5d2";
import { FOTOS_ONDA6A_ESTAB_MEDIA, FOTOS_ONDA6A_HOTEL_MEDIA, FOTOS_ONDA6A_TOUR_MEDIA } from "./seed-fotos-onda6a";
import { FOTOS_ONDA6B_ESTAB_MEDIA, FOTOS_ONDA6B_HOTEL_MEDIA, FOTOS_ONDA6B_TOUR_MEDIA } from "./seed-fotos-onda6b";
import { FOTOS_ONDA7_ESTAB_MEDIA, FOTOS_ONDA7_HOTEL_MEDIA, FOTOS_ONDA7_TOUR_MEDIA } from "./seed-fotos-onda7";
import { FOTOS_ONDA8_ESTAB_MEDIA, FOTOS_ONDA8_HOTEL_MEDIA, FOTOS_ONDA8_TOUR_MEDIA } from "./seed-fotos-onda8";
import { ESSENZA_HOTEL_MEDIA } from "./seed-fotos-essenza";
import { ONDA8G_DEST_MEDIA } from "./seed-fotos-onda8g";
import { FLN_DEST_MEDIA } from "./seed-fotos-fln";
import { SC_DEST_GALLERIES } from "./seed-fotos-sc";

export interface SeedSnap { preco: number; cia: string; esc: number; dur: number; idaTxt: string; voltaTxt: string }
export interface SeedDest {
  id: string; nome: string; micro: string; lat: number; lon: number; busca?: string | null;
  hotelDia?: number | null; hotelDiaAlta?: number | null; hotelDiaAltaNote?: string | null;
  alimDia?: number | null; taxaFixa?: number; taxaDia?: number; taxaUnica?: number;
  vooBase?: number | null; vooKm?: number | null; road?: Record<string, { km: number; h: number }>;
  pop?: number | null; desloc?: number | null; nota?: number | null; fit?: Record<string, number>;
  snap?: SeedSnap | null; snapFr?: number | null; snapHrec?: number | null; snapNote?: string | null; transferH?: number;
  img?: string; alt?: string;
}
export interface SeedHotel {
  nome: string; tipo?: string; diaria?: number | null;
  // Published rate in a foreign currency, exactly as published (display-only).
  diariaExt?: string | null;
  nota?: number | null; aval?: number | null;
  fonteNota?: string; voucher?: string | null;
  // Real partnership (owner decision, 14/12/2026): only Pousada
  // Bugaendrus. Voucher exists for every house and is NOT partnership.
  parceiro?: boolean;
  apelidos?: string; site?: string | null;
  reserva?: string; tel?: string | null; whats?: string | null; whatsMsg?: string;
  email?: string; agoda?: string | null; endereco?: string; lat?: number; lon?: number; pq?: string;
}
export interface SeedEstab {
  nome: string; tipo?: string; rExt?: number | null; nAval?: number | null;
  // Where the external rating came from, with scale and consultation date.
  fonteNota?: string | null; ticket?: number | null;
  // Published average ticket in a foreign currency, exactly as published.
  ticketExt?: string | null;
  parceiro?: boolean; voucher?: string; fluxo?: number | null; pq?: string;
  site?: string | null; whats?: string | null; tel?: string | null; email?: string | null;
  endereco?: string | null; cardapioFonte?: string | null; cardapioUrl?: string | null;
  // Opening hours, collected from Google Places / Google / the house's
  // official site (owner decision, 14/12/2026): horarioTxt is the short
  // display text; abreAlmoco/abreJantar say whether the house opens in
  // each slot — absent/null = hours not confirmed yet (the house may
  // enter the itinerary with the "confirmar o horário" warning). No
  // current ficha carries them: the hours collection fills them later.
  horarioTxt?: string | null; abreAlmoco?: boolean | null; abreJantar?: boolean | null;
  // Confirmed location for the "restaurantes perto de você" radius search,
  // geocoded 11/12/2026 from the house's published address (Nominatim/
  // OpenStreetMap) and checked against its locality. Absent = location not
  // confirmed yet; the house never enters the radius search.
  lat?: number | null; lon?: number | null;
}
// Tours and menus collected 11/12/2026 from the operators'/restaurants'
// published pages (see DATA-PLAN.md). Only published prices/dishes/contacts:
// preco null = not published / sob consulta; whats only when the source
// itself calls the number WhatsApp.
export interface SeedTour {
  nome: string; tipo?: string; descricao?: string;
  preco?: number | null;
  // Published price in a foreign currency, exactly as published.
  precoExt?: string | null;
  precoTipo?: "pessoa" | "veiculo" | "entrada";
  duracao?: string | null; horarioSaida?: string | null; inclui?: string | null;
  operadora?: string | null; site?: string | null; whats?: string | null;
  tel?: string | null; email?: string | null; voucher?: string | null;
  parceiro?: boolean; rExt?: number | null; nAval?: number | null;
  fonteNota?: string | null; fluxo?: number | null; pq?: string | null;
  fonte?: string | null; fonteUrl?: string | null;
}
export interface SeedMenuItem {
  nome: string; descricao?: string | null; preco?: number | null;
  // Published price in a foreign currency, exactly as published.
  precoExt?: string | null;
  categoria?: string | null;
}
// Verified real media of a tour/restaurant: a photo or short video of the
// actual place, always with credit and source (official operator/house
// photo with attribution, the team's own photo, or a freely licensed photo
// such as Wikimedia Commons). `asset` is a build-time file under
// client/src/assets/tours/ (owned bytes); `url` is for team-registered
// media. No generic or generated image ever stands in for the place: where
// nothing verified was collected, the detail simply has no gallery and the
// Owner Area lists it as a collection pendency.
export interface SeedMedia {
  kind: "foto" | "video";
  asset?: string;
  url?: string;
  credito: string;
  fonte: string;
  fonteUrl?: string;
  alt?: string;
}
export interface SeedData {
  destinations: SeedDest[];
  hotels: Record<string, SeedHotel[]>;
  establishments: Record<string, SeedEstab[]>;
  tours: Record<string, SeedTour[]>;
  // Menu items keyed by `${destId}|${establishment name}`.
  menus: Record<string, SeedMenuItem[]>;
  origins: Record<string, { nome: string; lat: number; lon: number }>;
  microLabels: Record<string, string>;
  microMacro: Record<string, string>;
  motivations: Record<string, string>;
  // Verified media keyed by `${destId}|${tour name}` / `${destId}|${name}`.
  tourMedia: Record<string, SeedMedia[]>;
  estabMedia: Record<string, SeedMedia[]>;
  destMedia: Record<string, SeedMedia[]>;
  hotelMedia: Record<string, SeedMedia[]>;
}

export const SEED: SeedData = {
 "destinations": [
  {
   "id": "jpa",
   "nome": "João Pessoa (PB)",
   "micro": "pb-joao-pessoa",
   "lat": -7.1215981,
   "lon": -34.882028,
   "busca": "João Pessoa",
   "hotelDia": 347,
   "alimDia": 180,
   "taxaFixa": 0,
   "taxaDia": 0,
   "taxaUnica": 0,
   "vooBase": null,
   "vooKm": null,
   "road": {
    "for": {
     "km": 636,
     "h": 9.8
    },
    "nat": {
     "km": 185,
     "h": 2.6
    },
    "rec": {
     "km": 120,
     "h": 2
    }
   },
   "pop": 1.3,
   "desloc": 2,
   "nota": 8.8,
   "fit": {
    "descanso": 0.9,
    "praia": 1,
    "gastronomia": 0.6,
    "cultura": 0.6,
    "aventura": 0.4,
    "hotel": 0.8,
    "regiao": 0.8
   ,
    "trabalho": 0.78},
   "snap": {
    "preco": 1479,
    "cia": "Azul",
    "esc": 1,
    "dur": 5.42,
    "idaTxt": "12/02 10:15 → 15:40 (via Recife)",
    "voltaTxt": "12h50, com pernoite em Recife (chegada 05:00 de 17/02)"
   },
   "snapFr": 5,
   "snapHrec": 6,
   "snapNote": "Não há voo direto FOR→JPA nesta janela. A volta mais barata pernoita em Recife; a 2ª opção (GOL+Azul, R$ 2.623) volta em 2h55 e derruba a fricção do retorno — confira no link de voos.",
   "transferH": 0,
   "img": "jpa-tambau.jpg",
   "alt": "Praia de Tambaú, em João Pessoa, vista da orla com os quiosques e o mar"
  },
  {
   "id": "rec",
   "nome": "Recife + Porto de Galinhas (PE)",
   "micro": "pe-recife",
   "lat": -8.5007855,
   "lon": -35.0030318,
   "busca": "Porto de Galinhas",
   "hotelDia": 198,
   "alimDia": 200,
   "taxaFixa": 0,
   "taxaDia": 0,
   "taxaUnica": 0,
   "vooBase": null,
   "vooKm": null,
   "road": {
    "for": {
     "km": 844,
     "h": 12.3
    }
   },
   "pop": 4,
   "desloc": 3,
   "nota": 8.7,
   "fit": {
    "descanso": 0.6,
    "praia": 0.9,
    "gastronomia": 0.8,
    "cultura": 0.9,
    "aventura": 0.5,
    "hotel": 0.8,
    "regiao": 0.9
   ,
    "trabalho": 0.89},
   "snap": {
    "preco": 894,
    "cia": "Azul",
    "esc": 0,
    "dur": 1.25,
    "idaTxt": "12/02 10:15 → 11:30",
    "voltaTxt": "direta, 1h25"
   },
   "snapFr": 1,
   "snapHrec": 2,
   "snapNote": "Voo direto a Recife; o tempo porta a porta inclui ~1h de transfer a Porto de Galinhas (custo do transfer não incluído). O leque de hospedagens coletado é o de Recife (Boa Viagem).",
   "transferH": 1,
   "img": "recife.jpg",
   "alt": "Marco Zero do Recife ao entardecer"
  },
  {
   "id": "nat",
   "nome": "Natal (RN)",
   "micro": "rn-natal",
   "lat": -5.7945,
   "lon": -35.211,
   "busca": "Natal",
   "hotelDia": 201,
   "alimDia": 190,
   "taxaFixa": 0,
   "taxaDia": 0,
   "taxaUnica": 0,
   "vooBase": null,
   "vooKm": null,
   "road": {
    "for": {
     "km": 586,
     "h": 8.5
    }
   },
   "pop": 1.6,
   "desloc": 2,
   "nota": 9,
   "fit": {
    "descanso": 0.7,
    "praia": 0.9,
    "gastronomia": 0.7,
    "cultura": 0.6,
    "aventura": 0.5,
    "hotel": 0.7,
    "regiao": 0.8
   ,
    "trabalho": 0.79},
   "snap": {
    "preco": 1211,
    "cia": "LATAM",
    "esc": 0,
    "dur": 1,
    "idaTxt": "12/02 14:20 → 15:20",
    "voltaTxt": "direta, 1h05"
   },
   "snapFr": 2,
   "snapHrec": 2,
   "snapNote": null,
   "transferH": 0.5,
   "img": "natal.jpg",
   "alt": "Vista aérea de praia do litoral do Rio Grande do Norte"
  },
  {
   "id": "pip",
   "nome": "Praia da Pipa / Tibau do Sul (RN)",
   "micro": "rn-litoral-sul",
   "lat": -6.2283,
   "lon": -35.0489,
   "busca": "Praia da Pipa",
   "hotelDia": 476,
   "alimDia": 200,
   "taxaFixa": 0,
   "taxaDia": 0,
   "taxaUnica": 0,
   "vooBase": null,
   "vooKm": null,
   "road": {},
   "pop": 0.02,
   "desloc": 2,
   "nota": 8.8,
   "fit": {
    "descanso": 0.8,
    "praia": 1,
    "gastronomia": 0.8,
    "cultura": 0.5,
    "aventura": 0.7,
    "hotel": 0.8,
    "regiao": 0.9
   },
   "snap": {
    "preco": 1211,
    "cia": "LATAM",
    "esc": 0,
    "dur": 1,
    "idaTxt": "12/02 14:20 → 15:20",
    "voltaTxt": "direta, 1h05"
   },
   "snapFr": 3,
   "snapHrec": 3,
   "snapNote": "Voo direto até Natal + ~1h28 de transfer terrestre até Pipa (tempo incluído no porta a porta; custo do transfer não incluído no preço).",
   "transferH": 1.5,
   "img": "pipa.jpg",
   "alt": "Falésias e enseada da Praia da Pipa, em Tibau do Sul"
  },
  {
   "id": "gos",
   "nome": "São Miguel do Gostoso (RN)",
   "micro": "rn-litoral-norte",
   "lat": -5.116,
   "lon": -35.711,
   "busca": "São Miguel do Gostoso",
   "hotelDia": 362,
   "alimDia": 170,
   "taxaFixa": 0,
   "taxaDia": 0,
   "taxaUnica": 0,
   "vooBase": null,
   "vooKm": null,
   "road": {},
   "pop": 0.01,
   "desloc": 1,
   "nota": 9.4,
   "fit": {
    "descanso": 1,
    "praia": 1,
    "gastronomia": 0.6,
    "cultura": 0.4,
    "aventura": 0.8,
    "hotel": 0.8,
    "regiao": 0.7
   },
   "snap": {
    "preco": 1211,
    "cia": "LATAM",
    "esc": 0,
    "dur": 1,
    "idaTxt": "12/02 14:20 → 15:20",
    "voltaTxt": "direta, 1h05"
   },
   "snapFr": 3,
   "snapHrec": 3,
   "snapNote": "Voo direto até Natal + ~1h35 de transfer terrestre (tempo incluído no porta a porta; custo do transfer não incluído no preço).",
   "transferH": 1.6,
   "img": "gostoso.jpg",
   "alt": "Praia de São Miguel do Gostoso, com faixa de areia e mar calmo"
  },
  {
   "id": "tou",
   "nome": "Touros (RN)",
   "micro": "rn-litoral-norte",
   "lat": -5.1986,
   "lon": -35.4608,
   "busca": "Touros",
   "hotelDia": 240,
   "alimDia": 170,
   "taxaFixa": 0,
   "taxaDia": 0,
   "taxaUnica": 0,
   "vooBase": null,
   "vooKm": null,
   "road": {},
   "pop": 0.03,
   "desloc": 1,
   "nota": 9.4,
   "fit": {
    "descanso": 0.9,
    "praia": 1,
    "gastronomia": 0.5,
    "cultura": 0.5,
    "aventura": 0.7,
    "hotel": 0.9,
    "regiao": 0.6
   },
   "snap": {
    "preco": 1211,
    "cia": "LATAM",
    "esc": 0,
    "dur": 1,
    "idaTxt": "12/02 14:20 → 15:20",
    "voltaTxt": "direta, 1h05"
   },
   "snapFr": 3,
   "snapHrec": 3,
   "snapNote": "Voo direto até Natal + ~1h32 de transfer terrestre (tempo incluído no porta a porta; custo do transfer não incluído no preço). É aqui que fica a Pousada Bugaendrus Paradise.",
   "transferH": 1.55,
   "img": "touros.jpg",
   "alt": "Farol do Calcanhar, em Touros"
  },
  {
   "id": "mar",
   "nome": "Maracajaú (RN)",
   "micro": "rn-litoral-norte",
   "lat": -5.3917,
   "lon": -35.3083,
   "busca": "Maracajaú",
   "hotelDia": 430,
   "alimDia": 180,
   "taxaFixa": 0,
   "taxaDia": 0,
   "taxaUnica": 0,
   "vooBase": null,
   "vooKm": null,
   "road": {},
   "pop": 0.01,
   "desloc": 1,
   "nota": 9.4,
   "fit": {
    "descanso": 0.9,
    "praia": 1,
    "gastronomia": 0.4,
    "cultura": 0.3,
    "aventura": 1,
    "hotel": 0.6,
    "regiao": 0.6
   },
   "snap": {
    "preco": 1211,
    "cia": "LATAM",
    "esc": 0,
    "dur": 1,
    "idaTxt": "12/02 14:20 → 15:20",
    "voltaTxt": "direta, 1h05"
   },
   "snapFr": 3,
   "snapHrec": 3,
   "snapNote": "Voo direto até Natal + 45–55 min de transfer terrestre (tempo incluído; custo não incluído). A oferta de hospedagem na Agoda é pequena — por isso o leque tem uma casa só, na vizinha Pititinga.",
   "transferH": 0.9,
   "img": "maracajau.jpg",
   "alt": "Plataforma flutuante e mergulhadores nos parrachos de Maracajaú"
  },
  {
   "id": "nor",
   "nome": "Fernando de Noronha (PE)",
   "micro": "pe-noronha",
   "lat": -3.8537498,
   "lon": -32.4198018,
   "busca": "Fernando de Noronha",
   "hotelDia": 430,
   "alimDia": 350,
   "taxaFixa": 0,
   "taxaDia": 105.79,
   "taxaUnica": 192,
   "vooBase": 420,
   "vooKm": 0.95,
   "road": {},
   "pop": 0.01,
   "desloc": 1,
   "nota": 8.7,
   "fit": {
    "descanso": 1,
    "praia": 1,
    "gastronomia": 0.6,
    "cultura": 0.4,
    "aventura": 0.9,
    "hotel": 0.9,
    "regiao": 0.8
   },
   "snap": {
    "preco": 2121,
    "cia": "Azul",
    "esc": 1,
    "dur": 3.83,
    "idaTxt": "12/02 10:15 → 15:05 (via Recife)",
    "voltaTxt": "8h40"
   },
   "snapFr": 3,
   "snapHrec": 5,
   "snapNote": "O voo não inclui a taxa ambiental (TPA, R$ 105,79/dia em 2026) nem o ingresso do Parque Nacional Marinho (R$ 192) — os dois já estão somados no custo, nas linhas de taxas.",
   "transferH": 0,
   "img": "noronha.jpg",
   "alt": "Baía dos Porcos e Morro Dois Irmãos em Fernando de Noronha"
  },
  {
   "id": "gra",
   "nome": "Gramado (RS)",
   "micro": "rs-gramado",
   "lat": -29.3792858,
   "lon": -50.8737019,
   "busca": "Gramado",
   "hotelDia": 287,
   "alimDia": 240,
   "taxaFixa": 0,
   "taxaDia": 0,
   "taxaUnica": 0,
   "vooBase": 170,
   "vooKm": 0.4,
   "road": {
    "for": {
     "km": 4223,
     "h": 55
    }
   },
   "pop": 0.3,
   "desloc": 2,
   "nota": 8.4,
   "fit": {
    "descanso": 0.8,
    "praia": 0.2,
    "gastronomia": 1,
    "cultura": 0.8,
    "aventura": 0.5,
    "hotel": 1,
    "regiao": 0.9
   },
   "snap": {
    "preco": 1622,
    "cia": "LATAM",
    "esc": 1,
    "dur": 10.25,
    "idaTxt": "12/02 11:15 → 21:30 (via São Paulo/GRU)",
    "voltaTxt": "8h10"
   },
   "snapFr": 3,
   "snapHrec": 6,
   "snapNote": "Voo a Porto Alegre + ~2h de transfer a Gramado (tempo incluído; custo não incluído). O leque de hospedagens coletado é o de Porto Alegre, a base do voo.",
   "transferH": 2,
   "img": "gramado.jpg",
   "alt": "Rua de Gramado ao entardecer, arquitetura alpina"
  },
  {
   "id": "bue",
   "nome": "Buenos Aires (AR)",
   "micro": "ar-buenos",
   "lat": -34.6095579,
   "lon": -58.3887904,
   "busca": "Buenos Aires",
   "hotelDia": 231,
   "alimDia": 260,
   "taxaFixa": 0,
   "taxaDia": 0,
   "taxaUnica": 0,
   "vooBase": 380,
   "vooKm": 0.42,
   "road": {
    "for": {
     "km": 4999,
     "h": 64.2
    }
   },
   "pop": 15,
   "desloc": 3,
   "nota": 8.7,
   "fit": {
    "descanso": 0.4,
    "praia": 0.2,
    "gastronomia": 1,
    "cultura": 1,
    "aventura": 0.5,
    "hotel": 0.9,
    "regiao": 1
   ,
    "trabalho": 0.9},
   "snap": {
    "preco": 4106,
    "cia": "LATAM",
    "esc": 1,
    "dur": 8.33,
    "idaTxt": "12/02 02:10 → 10:30 (via São Paulo/GRU)",
    "voltaTxt": "9h05"
   },
   "snapFr": 3,
   "snapHrec": 8,
   "snapNote": "Nesta janela não há voo direto FOR→Buenos Aires entre as 20 ofertas da Decolar — o menor preço é com 1 escala e saída de madrugada (02:10).",
   "transferH": 0,
   "img": "buenosaires.jpg",
   "alt": "Obelisco de Buenos Aires na Avenida 9 de Julio"
  },
  {
   "id": "len",
   "nome": "Lençóis Maranhenses (MA)",
   "micro": "ma-lencois",
   "lat": -2.7486,
   "lon": -42.8254,
   "busca": "Barreirinhas",
   "hotelDia": 430,
   "alimDia": 190,
   "taxaFixa": 0,
   "taxaDia": 0,
   "taxaUnica": 0,
   "vooBase": 200,
   "vooKm": 0.42,
   "road": {},
   "pop": 0.1,
   "desloc": 1,
   "nota": 8.7,
   "fit": {
    "descanso": 0.9,
    "praia": 0.8,
    "gastronomia": 0.5,
    "cultura": 0.5,
    "aventura": 1,
    "hotel": 0.7,
    "regiao": 0.7
   },
   "snap": null,
   "snapFr": null,
   "snapHrec": null,
   "snapNote": null,
   "transferH": 0,
   "img": "lencois.jpg",
   "alt": "Dunas brancas e lagoas turquesa dos Lençóis Maranhenses vistas de cima"
  },
  {
   "id": "rio",
   "nome": "Rio de Janeiro (RJ)",
   "micro": "rj-rio",
   "lat": -22.9068,
   "lon": -43.1729,
   "busca": "Rio de Janeiro",
   "hotelDia": 450,
   "alimDia": 230,
   "taxaFixa": 0,
   "taxaDia": 0,
   "taxaUnica": 0,
   "vooBase": 150,
   "vooKm": 0.35,
   "road": {},
   "pop": 13,
   "desloc": 4,
   "nota": 8.3,
   "fit": {
    "descanso": 0.5,
    "praia": 0.9,
    "gastronomia": 0.9,
    "cultura": 1,
    "aventura": 0.6,
    "hotel": 0.8,
    "regiao": 1
   ,
    "trabalho": 0.95},
   "snap": null,
   "snapFr": null,
   "snapHrec": null,
   "snapNote": null,
   "transferH": 0,
   "img": "rio.jpg",
   "alt": "Praia Vermelha, Pão de Açúcar e a enseada de Copacabana no Rio de Janeiro"
  },
  {
   "id": "cha",
   "nome": "Chapada dos Veadeiros (GO)",
   "micro": "go-chapada",
   "lat": -14.1331,
   "lon": -47.5233,
   "busca": "Alto Paraíso de Goiás",
   "hotelDia": 320,
   "alimDia": 170,
   "taxaFixa": 0,
   "taxaDia": 0,
   "taxaUnica": 0,
   "vooBase": 160,
   "vooKm": 0.4,
   "road": {},
   "pop": 0.05,
   "desloc": 1,
   "nota": 8.9,
   "fit": {
    "descanso": 0.9,
    "praia": 0.2,
    "gastronomia": 0.5,
    "cultura": 0.5,
    "aventura": 1,
    "hotel": 0.7,
    "regiao": 0.7
   },
   "snap": null,
   "snapFr": null,
   "snapHrec": null,
   "snapNote": null,
   "transferH": 0,
   "img": "chapada.jpg",
   "alt": "Cachoeira Salto, no Parque Nacional da Chapada dos Veadeiros"
  },
  {
   "id": "man",
   "nome": "Manaus e Amazônia (AM)",
   "micro": "am-manaus",
   "lat": -3.119,
   "lon": -60.0217,
   "busca": "Manaus",
   "hotelDia": 420,
   "alimDia": 210,
   "taxaFixa": 0,
   "taxaDia": 0,
   "taxaUnica": 0,
   "vooBase": 320,
   "vooKm": 0.55,
   "road": {},
   "pop": 2.6,
   "desloc": 2,
   "nota": 8.4,
   "fit": {
    "descanso": 0.7,
    "praia": 0.3,
    "gastronomia": 0.7,
    "cultura": 0.8,
    "aventura": 1,
    "hotel": 0.7,
    "regiao": 0.8
   ,
    "trabalho": 0.92},
   "snap": null,
   "snapFr": null,
   "snapHrec": null,
   "snapNote": null,
   "transferH": 0,
   "img": "manaus.jpg",
   "alt": "Encontro das Águas, onde o Rio Negro e o Solimões correm lado a lado em Manaus"
  }
 ],
 "hotels": {
  "jpa": [
  {
   "nome": "Laguna Praia Hotel",
   "tipo": "Hotel 4★ · Tambaú, João Pessoa",
   "diaria": 344,
   "nota": 8,
   "aval": 2630,
   "fonteNota": "Agoda",
   "endereco": "Av. Alm. Tamandaré, 716, Tambaú",
   "pq": "De frente para a orla de Tambaú. Diária de referência a partir de R$ 344 (Booking, coleta de 10/12/2026); na Agoda, para 25–26/12/2026, a mesma casa saía a R$ 1.731,51 — semana de Natal, bem acima do usual."
  },
  {
   "nome": "Atlântico Praia Hotel",
   "tipo": "Hotel 4★ · Tambaú, João Pessoa",
   "diaria": 252,
   "nota": 8.5,
   "aval": 2286,
   "fonteNota": "Booking",
   "endereco": "Av. Alm. Tamandaré, 440, Tambaú",
   "pq": "Na orla de Tambaú, com nota consolidada em mais de 2.200 avaliações no Booking. Diária de referência a partir de R$ 252 (Booking, coleta de 10/12/2026)."
  },
  {
   "nome": "Hotel Caiçara João Pessoa",
   "tipo": "Hotel 4★ · Tambaú, João Pessoa",
   "diaria": 265,
   "nota": 8.1,
   "aval": 792,
   "fonteNota": "Booking",
   "apelidos": "best western caicara hotel caicara",
   "site": "http://hotelcaicara.com/",
   "tel": "+55 83 2106-1000",
   "endereco": "Av. Olinda, 235, Tambaú",
   "lat": -7.112748,
   "lon": -34.824992,
   "pq": "O tradicional Best Western Hotel Caiçara, a poucos metros da praia de Tambaú. Diária de referência a partir de R$ 265 (Booking, coleta de 10/12/2026). WhatsApp não confirmado na coleta: contato direto pelo site oficial ou pelo telefone."
  },
  {
   "nome": "Hotel Pousada Tamandaré",
   "tipo": "Pousada/Hotel 3★ · Tambaú, João Pessoa",
   "diaria": 198,
   "nota": 8.7,
   "aval": 438,
   "fonteNota": "Booking",
   "site": "http://www.pousadatamandarepb.com.br/",
   "tel": "+55 83 3226-1159",
   "endereco": "Av. Alm. Tamandaré, 680, Tambaú",
   "lat": -7.11585,
   "lon": -34.823036,
   "pq": "Na avenida beira-mar de Tambaú, com diária leve para a orla: referência de R$ 198–228 (Booking, coleta de 10/12/2026)."
  },
  {
   "nome": "El Aram Beach & Convention",
   "tipo": "Hotel 4★ · Tambaú, João Pessoa",
   "diaria": 369,
   "nota": 8.1,
   "aval": 1452,
   "fonteNota": "Agoda",
   "site": "https://elaramhoteis.com.br/hotel/hotel-beach-joao-pessoa/",
   "tel": "+55 83 3512-8223",
   "endereco": "Av. Nossa Sra. dos Navegantes, 431, Tambaú",
   "lat": -7.11556,
   "lon": -34.825122,
   "pq": "Hotel de eventos e lazer em Tambaú. Diária de referência R$ 369,00 (Agoda, 25–26/12/2026, 2 adultos, com taxas)."
  },
  {
   "nome": "Ouro Branco Praia Hotel",
   "tipo": "Hotel · Tambaú, João Pessoa",
   "diaria": null,
   "nota": 6.6,
   "aval": 27,
   "fonteNota": "Google 3,3/5",
   "tel": "+55 83 4009-0100",
   "endereco": "Av. Nossa Sra. dos Navegantes, 431, Tambaú",
   "lat": -7.115521,
   "lon": -34.825299,
   "pq": "Em Tambaú, com nota baixa no Google (3,3/5 em 27 avaliações) — reputação fraca nas fontes consultadas."
  },
  {
   "nome": "Tambaú Beach Hotel",
   "tipo": "Hotel 4★ · Tambaú, João Pessoa",
   "diaria": 474,
   "nota": 8,
   "aval": 995,
   "fonteNota": "Booking",
   "site": "http://www.tambaubeachhotel.com.br/",
   "tel": "+55 83 3113-2788",
   "endereco": "R. Helena Meira Lima, 89, Tambaú",
   "lat": -7.116598,
   "lon": -34.823959,
   "pq": "A uma quadra da orla de Tambaú. Diária de referência R$ 474 (Booking, coleta de 10/12/2026); na Hotels.com a nota é 9,4/10 — vale a do Booking, com quase 1.000 avaliações."
  },
  {
   "nome": "Tambaú Mar Hotel",
   "tipo": "Hotel · Tambaú, João Pessoa",
   "diaria": null,
   "nota": null,
   "aval": null,
   "site": "https://www.tambaumarhotel.com.br/",
   "tel": "+55 83 99824-8134",
   "endereco": "Praça Santo Antônio, 22, Tambaú",
   "lat": -7.110734,
   "lon": -34.824114,
   "pq": "Em Tambaú, com site oficial e telefone coletados — mas nenhuma nota encontrada nas fontes consultadas em 10/12/2026."
  },
  {
   "nome": "Pousada Tambaú",
   "tipo": "Pousada · Tambaú, João Pessoa",
   "diaria": 160,
   "nota": 8.1,
   "aval": null,
   "fonteNota": "Booking",
   "tel": "+55 83 3506-0654",
   "endereco": "Av. Infante Dom Henrique, 329, Tambaú",
   "lat": -7.114529,
   "lon": -34.826337,
   "pq": "Pousada simples em Tambaú, com diária de referência de R$ 160 (Booking, coleta de 10/12/2026). Sem site próprio — contato pelo telefone."
  },
  {
   "nome": "Pousada Tambaú Praia",
   "tipo": "Pousada · Tambaú, João Pessoa",
   "diaria": null,
   "nota": 8.2,
   "aval": null,
   "fonteNota": "Booking",
   "tel": "+55 83 99663-1154",
   "endereco": "R. Osório Paes Carvalho Rocha, 65, Tambaú",
   "lat": -7.112032,
   "lon": -34.824176,
   "pq": "Pousada em Tambaú com nota 8,2 no Booking (nº de avaliações não informado pela fonte). Contato pelo telefone."
  },
  {
   "nome": "Pousada Walter Neto",
   "tipo": "Hotel · Tambaú, João Pessoa",
   "diaria": null,
   "nota": null,
   "aval": null,
   "tel": "+55 83 98860-7622",
   "endereco": "R. Monteiro Lobato, Tambaú",
   "lat": -7.116003,
   "lon": -34.827912,
   "pq": "Em Tambaú, sem nota nem diária encontradas nas fontes consultadas — só o telefone foi coletado."
  },
  {
   "nome": "Hotel Brisa do Mar Tambaú",
   "tipo": "Hotel · Tambaú, João Pessoa",
   "diaria": null,
   "nota": 10,
   "aval": 2,
   "fonteNota": "Google 5,0/5",
   "tel": "+55 83 3024-2112",
   "endereco": "Av. Izidro Gomes, 257, Tambaú",
   "lat": -7.112115,
   "lon": -34.826497,
   "pq": "Nota máxima no Google, mas com só 2 avaliações — amostra pequena demais para confiar. Sem site próprio (só Instagram)."
  },
  {
   "nome": "Suites do Mar",
   "tipo": "Hotel · Tambaú, João Pessoa",
   "diaria": null,
   "nota": null,
   "aval": null,
   "tel": "+55 83 3566-9610",
   "endereco": "Av. Profa. Maria Sales, 636, Tambaú",
   "lat": -7.116278,
   "lon": -34.825986,
   "pq": "Mesmo endereço do Tambau Suites (Av. Profa. Maria Sales, 636), com telefone diferente: possível duplicata, mantida como registro separado até verificação — não fundir sem confirmar."
  },
  {
   "nome": "Tambau Suites",
   "tipo": "Hotel · Tambaú, João Pessoa",
   "diaria": null,
   "nota": null,
   "aval": null,
   "tel": "+55 83 2186-6555",
   "endereco": "Av. Profa. Maria Sales, 636, Tambaú",
   "lat": -7.116591,
   "lon": -34.826123,
   "pq": "Mesmo endereço do Suites do Mar (Av. Profa. Maria Sales, 636), com telefone diferente: possível duplicata, mantida como registro separado até verificação — não fundir sem confirmar."
  },
  {
   "nome": "One Hotel",
   "tipo": "Hotel · Tambaú, João Pessoa",
   "diaria": null,
   "nota": null,
   "aval": null,
   "site": "https://onehoteljprecepcao.wixsite.com/joaopessoa",
   "tel": "+55 83 3508-2242",
   "endereco": "Av. Nego, 265, Tambaú",
   "lat": -7.114289,
   "lon": -34.82505,
   "pq": "Em Tambaú, com site e telefone coletados; nenhuma nota encontrada nas fontes consultadas."
  },
  {
   "nome": "Smart Hotel João Pessoa",
   "tipo": "Hotel 3★ · Tambaú, João Pessoa",
   "diaria": null,
   "nota": 8.9,
   "aval": null,
   "fonteNota": "Booking",
   "site": "http://www.hotelsmart.com.br/",
   "tel": "+55 83 3204-0554",
   "endereco": "Av. Nossa Sra. dos Navegantes, 602, Tambaú",
   "lat": -7.113532,
   "lon": -34.824463,
   "pq": "Nota 8,9–9,0 no Booking (nº de avaliações não informado) e 4,4/5 no Google. Diária não encontrada nas fontes — cotar direto com a casa."
  },
  {
   "nome": "Nord Luxxor Tambaú",
   "tipo": "Hotel 4★ · Tambaú, João Pessoa",
   "diaria": 440,
   "nota": 9.2,
   "aval": 1100,
   "fonteNota": "Booking",
   "pq": "O degrau premium da rede Nord em Tambaú, de frente para o mar: nota 9,2 no Booking em mais de 1.100 avaliações. Diária de referência de R$ 440–926 (Booking, coleta de 10/12/2026). Endereço e contato direto não constam da coleta — falar com a casa pelos canais oficiais dela."
  },
  {
   "nome": "Nord Luxxor Sapucaia",
   "tipo": "Hotel · Tambaú, João Pessoa",
   "diaria": null,
   "nota": 9.2,
   "aval": 1051,
   "fonteNota": "Booking ‖ Nota integrada (régua de 15/12/2026): TripAdvisor 9,2·1.051 = 9,2 · 1.051 avaliações. A fonte anterior, sem volume, ficou fora da conta.",
   "pq": "Unidade Sapucaia da rede Nord em Tambaú: 4,6/5 no TripAdvisor (1.051 avaliações) e 8,7–8,8 no Booking. Diária e contato direto não constam da coleta."
  },
  {
   "nome": "Quality Suites João Pessoa",
   "tipo": "Hotel 3,5★ · Tambaú (divisa com Cabo Branco), João Pessoa",
   "diaria": 399,
   "nota": 8.5,
   "aval": 1087,
   "fonteNota": "Booking",
   "pq": "Na divisa de Tambaú com o Cabo Branco, perfil executivo. Diária de referência R$ 399 (Booking, coleta de 10/12/2026)."
  },
  {
   "nome": "Hotel Village Premium João Pessoa",
   "tipo": "Hotel 4★ · Tambaú, João Pessoa",
   "diaria": null,
   "nota": 8.8,
   "aval": null,
   "fonteNota": "Booking",
   "apelidos": "village confort village premium",
   "pq": "O Booking cita esta casa também como Hotel Village Confort; o TripAdvisor lista um Village Confort separado em Manaíra — possível duplicata entre fontes, mantida separada até verificação. Diária e contato não constam da coleta."
  },
  {
   "nome": "Littoral Express",
   "tipo": "Flat/Hotel 3★ · Tambaú, João Pessoa",
   "diaria": 330,
   "nota": 8.7,
   "aval": null,
   "fonteNota": "Booking",
   "pq": "Flat da rede Littoral em Tambaú. Diária de referência de R$ 330–380 (Booking, coleta de 10/12/2026)."
  },
  {
   "nome": "W Tambaú Apart Hotel",
   "tipo": "Apart-hotel 3★ · Tambaú, João Pessoa",
   "diaria": null,
   "nota": 8.6,
   "aval": null,
   "fonteNota": "Booking",
   "pq": "Apart-hotel em Tambaú com nota 8,6 no Booking (nº de avaliações não informado). Diária e contato não constam da coleta."
  },
  {
   "nome": "Solar Tambaú",
   "tipo": "Flat/Apart-hotel 3★ · Tambaú, João Pessoa",
   "diaria": 1670.64,
   "nota": 8.9,
   "aval": 193,
   "fonteNota": "Agoda",
   "apelidos": "solar tambau residencial",
   "endereco": "Av. Antônio Lira, 751, Tambaú",
   "pq": "Registro fundido com o Solar Tambau Residencial do TripAdvisor (mesma casa) — verificar antes de uso comercial. Diária de referência R$ 1.670,64 (Agoda, 25–26/12/2026, semana de Natal)."
  },
  {
   "nome": "Acqua Tambaú",
   "tipo": "Flat · Tambaú, João Pessoa",
   "diaria": null,
   "nota": 8.5,
   "aval": null,
   "fonteNota": "Booking",
   "pq": "Flat em Tambaú com nota 8,5 no Booking (nº de avaliações não informado). Diária e contato não constam da coleta."
  },
  {
   "nome": "Move Flats",
   "tipo": "Flat · Tambaú, João Pessoa",
   "diaria": null,
   "nota": 8.4,
   "aval": null,
   "fonteNota": "Booking",
   "endereco": "R. Helena Meira Lima, Tambaú",
   "pq": "Flat na R. Helena Meira Lima, em Tambaú, com nota 8,4 no Booking (nº de avaliações não informado). Diária e contato não constam da coleta."
  },
  {
   "nome": "Hotel Farol de Tambaú",
   "tipo": "Hotel · Tambaú, João Pessoa",
   "diaria": null,
   "nota": 8.2,
   "aval": 252,
   "fonteNota": "Booking",
   "pq": "Em Tambaú, com nota 8,2 no Booking em 252 avaliações. Diária e contato direto não constam da coleta."
  },
  {
   "nome": "Annamar Hotel",
   "tipo": "Hotel 2★ · Tambaú, João Pessoa",
   "diaria": 220,
   "nota": 8.4,
   "aval": 1371,
   "fonteNota": "Booking",
   "pq": "Hotel econômico de Tambaú com nota consolidada (1.371 avaliações no Booking). Diária de referência R$ 220 (Booking, coleta de 10/12/2026)."
  },
  {
   "nome": "Hotel Corais de Tambau",
   "tipo": "Hotel 3★ · Tambaú, João Pessoa",
   "diaria": 279,
   "nota": 8.2,
   "aval": 853,
   "fonteNota": "Booking ‖ Nota integrada (régua de 15/12/2026): TripAdvisor 8,2·853 = 8,2 · 853 avaliações. A fonte anterior, sem volume, ficou fora da conta.",
   "pq": "Em Tambaú, nota 8,6 no Booking (nº de avaliações não informado) e 4,1/5 no TripAdvisor (853). Diária de referência R$ 279 (Booking, coleta de 10/12/2026). Não confundir com o Hotel Corais de Manaíra."
  },
  {
   "nome": "Pousada Familly – Praia de Tambaú",
   "tipo": "Pousada 3★ · Tambaú, João Pessoa",
   "diaria": 122,
   "nota": 7.6,
   "aval": 884,
   "fonteNota": "Agoda",
   "endereco": "Av. Olinda, 155, Tambaú",
   "pq": "Pousada familiar em Tambaú. Diária de referência a partir de R$ 122–145 (Booking, coleta de 10/12/2026); na Agoda, R$ 369,00 para 25–26/12/2026."
  },
  {
   "nome": "Pousada Boi Bumba",
   "tipo": "Pousada · Tambaú, João Pessoa",
   "diaria": 153,
   "nota": 8.2,
   "aval": 164,
   "fonteNota": "Booking",
   "apelidos": "pousada e hotel boi bumba",
   "pq": "Também citada como Pousada & Hotel Boi Bumba — mesmo registro. Diária de referência R$ 153 (Booking, coleta de 10/12/2026)."
  },
  {
   "nome": "Pousada Lírios do Tambaú",
   "tipo": "Pousada 3★ · Tambaú, João Pessoa",
   "diaria": 155,
   "nota": 8.1,
   "aval": null,
   "fonteNota": "Booking",
   "pq": "Diária de referência R$ 155 (Booking, coleta de 10/12/2026). Atenção: no TripAdvisor há uma avaliação isolada de 1,0/5 — amostra mínima, mas registrada."
  },
  {
   "nome": "Pousada Bela Praia",
   "tipo": "Pousada · Tambaú, João Pessoa",
   "diaria": null,
   "nota": 6.6,
   "aval": 22,
   "fonteNota": "TripAdvisor 3,3/5",
   "pq": "Só aparece no TripAdvisor (3,3/5 em 22 avaliações). Diária e contato direto não constam da coleta."
  },
  {
   "nome": "Pousada Verde Mar",
   "tipo": "Pousada 3★ · Tambaú, João Pessoa",
   "diaria": null,
   "nota": 8,
   "aval": 20,
   "fonteNota": "TripAdvisor 4,0/5",
   "pq": "Só aparece no TripAdvisor (4,0/5 em 20 avaliações). Diária e contato direto não constam da coleta."
  },
  {
   "nome": "Hostel Orla de Tambaú",
   "tipo": "Hostel · Tambaú (beira-mar), João Pessoa",
   "diaria": 78,
   "nota": 7.4,
   "aval": 780,
   "fonteNota": "Booking",
   "pq": "A diária mais leve de Tambaú: referência de R$ 78–80 (Booking, coleta de 10/12/2026), com mais de 780 avaliações."
  },
  {
   "nome": "Slow Hostel – Hospedagem Criativa",
   "tipo": "Hostel · Tambaú/Torre, João Pessoa",
   "diaria": 168,
   "nota": 9.2,
   "aval": 470,
   "fonteNota": "Booking",
   "site": "https://linktr.ee/slowhostel",
   "tel": "+55 83 3021-7218",
   "endereco": "Av. Cajazeiras, 108, Tambaú/Torre",
   "lat": -7.107176,
   "lon": -34.828822,
   "pq": "Hostel criativo na Av. Cajazeiras, entre Tambaú e a Torre, com nota alta e muitas avaliações. Diária de referência de R$ 168–190 (Booking, coleta de 10/12/2026)."
  },
  {
   "nome": "GRV Praia Hostel",
   "tipo": "Hostel · Tambaú, João Pessoa",
   "diaria": 104,
   "nota": 8.9,
   "aval": 390,
   "fonteNota": "Booking",
   "pq": "Hostel a 1,5 km da praia de Tambaú. Diária de referência R$ 104 (Booking, coleta de 10/12/2026)."
  },
  {
   "nome": "Tambaú Hostel",
   "tipo": "Hostel 2★ · Tambaú, João Pessoa",
   "diaria": null,
   "nota": null,
   "aval": null,
   "pq": "Aparece só na lista do TripAdvisor, sem nota, diária ou contato coletados."
  },
  {
   "nome": "Lindo Flat no Royal Residence Flat",
   "tipo": "Flat · Tambaú/Cabo Branco, João Pessoa",
   "diaria": null,
   "nota": 9.2,
   "aval": 108,
   "fonteNota": "Booking",
   "pq": "Flat no Royal Residence, entre Tambaú e Cabo Branco, com nota 9,2 no Booking (108 avaliações). Diária e contato direto não constam da coleta."
  },
  {
   "nome": "Israel Flat Tambaú 106",
   "tipo": "Flat · Tambaú, João Pessoa",
   "diaria": null,
   "nota": 8.2,
   "aval": 237,
   "fonteNota": "Booking",
   "apelidos": "flat israel",
   "pq": "Também citado como Flat Israel. Nota 8,2 no Booking (237–253 avaliações). Diária e contato direto não constam da coleta."
  },
  {
   "nome": "Royal Service Hotel – Tambaú ap 111",
   "tipo": "Flat · Tambaú, João Pessoa",
   "diaria": null,
   "nota": 9,
   "aval": 75,
   "fonteNota": "Booking",
   "pq": "Unidade 111 do Royal Service em Tambaú, nota 9,0 no Booking (75 avaliações). Diária e contato direto não constam da coleta."
  },
  {
   "nome": "Nobile Suítes Tambaú",
   "tipo": "Hotel 4★ · Tambaú, João Pessoa",
   "diaria": null,
   "nota": 7.2,
   "aval": 704,
   "fonteNota": "Booking ‖ Nota integrada (régua de 15/12/2026): TripAdvisor 7,2·704 = 7,2 · 704 avaliações. A fonte anterior, sem volume, ficou fora da conta.",
   "pq": "Nota 7,6 no Booking (nº de avaliações não informado) e 3,6/5 no TripAdvisor (704) — reputação mediana nas duas fontes. Diária e contato não constam da coleta."
  },
  {
   "nome": "Simple Smart by Xtay João Pessoa",
   "tipo": "Hotel/Apart · Tambaú, João Pessoa",
   "diaria": null,
   "nota": 8,
   "aval": 53,
   "fonteNota": "Hotels.com",
   "pq": "Só aparece na Hotels.com (8,0/10 em 53 avaliações). Diária e contato direto não constam da coleta."
  },
  {
   "nome": "Holanda Gold Hotel",
   "tipo": "Hotel 4★ · Tambaú, João Pessoa",
   "diaria": null,
   "nota": 9.4,
   "aval": 13,
   "fonteNota": "TripAdvisor 4,7/5",
   "pq": "Nota alta no TripAdvisor (4,7/5), mas com só 13 avaliações. Diária e contato direto não constam da coleta."
  },
  {
   "nome": "Jampa Mar Pousada",
   "tipo": "Pousada · Tambaú, João Pessoa",
   "diaria": null,
   "nota": null,
   "aval": null,
   "pq": "Aparece só na lista do TripAdvisor, sem nota, diária ou contato coletados."
  },
  {
   "nome": "Hotel do Mar Tambaú",
   "tipo": "Hotel 4★ · Tambaú, João Pessoa",
   "diaria": null,
   "nota": 4.6,
   "aval": 8,
   "fonteNota": "TripAdvisor 2,3/5",
   "pq": "Nota baixa no TripAdvisor (2,3/5 em 8 avaliações) — reputação fraca e amostra pequena. Não confundir com o Hotel do Mar Cabo Branco."
  },
  {
   "nome": "BA'RA Hotel João Pessoa",
   "tipo": "Hotel 5★ (luxo) · Cabo Branco, João Pessoa",
   "diaria": 931,
   "nota": 9.73,
   "aval": 2782,
   "fonteNota": "Hotels.com ‖ Nota integrada (régua de 15/12/2026): Expedia/Hotels.com 9,4·516 + TripAdvisor 9,8·2.266 = 9,73 · 2.782 avaliações.",
   "site": "http://www.barahotel.com.br/",
   "tel": "+55 83 3035-6801",
   "endereco": "Av. Cabo Branco, 1144, Cabo Branco",
   "lat": -7.120091,
   "lon": -34.823952,
   "pq": "O hotel de luxo da orla do Cabo Branco: 4,9/5 no TripAdvisor (2.266 avaliações) e 9,4/10 na Hotels.com. Diária de referência R$ 931 (Booking, coleta de 10/12/2026). A Agoda não lista esta casa."
  },
  {
   "nome": "Hotel Cabo Branco Atlântico",
   "tipo": "Hotel 4★ · Cabo Branco, João Pessoa",
   "diaria": 375,
   "nota": 8.5,
   "aval": 880,
   "fonteNota": "Booking",
   "site": "https://www.cabobrancoatlantico.com.br/",
   "tel": "+55 83 98654-7928",
   "endereco": "Av. Cabo Branco, 4542, Cabo Branco",
   "lat": -7.145659,
   "lon": -34.809771,
   "pq": "Na orla sul do Cabo Branco. Diária de referência de R$ 375–390 (Booking, coleta de 10/12/2026). Ressalva: a Hotels.com marca 9,8/10, bem acima dos 8,5 do Booking — divergência registrada; vale a nota do Booking, com mais avaliações."
  },
  {
   "nome": "Skyler Mar Hotel",
   "tipo": "Beach Resort · Cabo Branco, João Pessoa",
   "diaria": null,
   "nota": 9.4,
   "aval": 66,
   "fonteNota": "Google 4,7/5",
   "tel": "+55 83 2107-0000",
   "endereco": "Av. Cabo Branco, 1930, Cabo Branco",
   "lat": -7.127193,
   "lon": -34.823733,
   "pq": "Resort de praia no Cabo Branco com 4,7/5 no Google (66 avaliações). Sem site próprio e sem diária nas fontes — cotar pelo telefone."
  },
  {
   "nome": "João Pessoa Hplus Beach",
   "tipo": "Hotel 3★ · Cabo Branco, João Pessoa",
   "diaria": 324,
   "nota": 9.4,
   "aval": 5,
   "fonteNota": "Agoda",
   "tel": "+55 83 3690-0902",
   "endereco": "Av. Cabo Branco, 1984, Cabo Branco",
   "lat": -7.127565,
   "lon": -34.823477,
   "pq": "Da rede Hplus, na orla do Cabo Branco. Diária de referência a partir de R$ 324 (Booking); na Agoda, R$ 562,57 para 25–26/12/2026. A nota 9,4 da Agoda tem só 5 avaliações — o Booking marca 8,2."
  },
  {
   "nome": "Val Atlantic Hotel",
   "tipo": "Beach Resort · Cabo Branco, João Pessoa",
   "diaria": 335,
   "nota": 9.6,
   "aval": 110,
   "fonteNota": "Booking ‖ Nota integrada (régua de 15/12/2026): Google 9,6·110 = 9,6 · 110 avaliações. A fonte anterior, sem volume, ficou fora da conta.",
   "site": "http://www.valatlantichotel.com.br/",
   "tel": "+55 83 99305-1306",
   "endereco": "Av. Cabo Branco, 4290, Cabo Branco",
   "lat": -7.143565,
   "lon": -34.813293,
   "pq": "Resort na orla sul do Cabo Branco, 4,8/5 no Google (110 avaliações). Diária de referência R$ 335 (Booking, coleta de 10/12/2026)."
  },
  {
   "nome": "Marinas Ocean",
   "tipo": "Hotel Resort · Cabo Branco, João Pessoa",
   "diaria": null,
   "nota": null,
   "aval": null,
   "tel": "+55 83 98148-0521",
   "endereco": "Av. Cabo Branco, s/n, Cabo Branco",
   "lat": -7.145726,
   "lon": -34.805662,
   "pq": "Resort na Av. Cabo Branco, sem nota nem diária nas fontes consultadas — só o telefone foi coletado."
  },
  {
   "nome": "Ocean Palace Jampa Eco Beach Resort",
   "tipo": "Hotel Resort · Cabo Branco, João Pessoa",
   "diaria": null,
   "nota": null,
   "aval": null,
   "site": "http://feriasemjoaopessoa.com.br/",
   "tel": "+55 83 98773-3399",
   "endereco": "R. Hilda Mendes da Rocha, 135, Cabo Branco sul",
   "lat": -7.181531,
   "lon": -34.799066,
   "pq": "Eco resort no sul do Cabo Branco, com site e telefone coletados; sem nota nem diária nas fontes consultadas."
  },
  {
   "nome": "Hotel do Mar Cabo Branco",
   "tipo": "Hotel 4★ · Cabo Branco, João Pessoa",
   "diaria": 260,
   "nota": 7.9,
   "aval": 1942,
   "fonteNota": "Booking",
   "pq": "Quase 2.000 avaliações no Booking, nota 7,9–8,1. Diária de referência de R$ 260–350 (Booking, coleta de 10/12/2026). Endereço e contato direto não constam da coleta. Não confundir com o Hotel do Mar Tambaú."
  },
  {
   "nome": "Oriental Praia Hotel",
   "tipo": "Hotel 3★ · Cabo Branco, João Pessoa",
   "diaria": 390,
   "nota": 8.5,
   "aval": 590,
   "fonteNota": "Booking",
   "pq": "Diária de referência de R$ 390–590 (Booking, coleta de 10/12/2026). Endereço e contato direto não constam da coleta."
  },
  {
   "nome": "Littoral Praia Hotel",
   "tipo": "Hotel · Cabo Branco, João Pessoa",
   "diaria": 315,
   "nota": 8.2,
   "aval": 1200,
   "fonteNota": "Booking",
   "pq": "Da rede Littoral, com 1.200 avaliações no Booking. Diária de referência R$ 315 (Booking, coleta de 10/12/2026). Contato direto não consta da coleta."
  },
  {
   "nome": "Littoral Hotel",
   "tipo": "Hotel 4★ · Cabo Branco, João Pessoa",
   "diaria": 370,
   "nota": 7.8,
   "aval": 431,
   "fonteNota": "Hotels.com",
   "pq": "Diária de referência R$ 370 (Booking, coleta de 10/12/2026); a nota usada é a da Hotels.com (7,8/10 em 431 avaliações) — o Booking marca 8,1–8,2 sem informar o nº de avaliações. Contato direto não consta da coleta."
  },
  {
   "nome": "Rede Andrade Solmar",
   "tipo": "Hotel 3★ · Cabo Branco, João Pessoa",
   "diaria": 252,
   "nota": 8.4,
   "aval": 1152,
   "fonteNota": "Booking",
   "apelidos": "slaviero solmar slaviero essential joao pessoa solmar",
   "pq": "É o Slaviero Essential João Pessoa Solmar — mesmo registro, nomes fundidos. Diária de referência de R$ 252–352 (Booking, coleta de 10/12/2026), com mais de 1.100 avaliações. Contato direto não consta da coleta."
  },
  {
   "nome": "Netuanah Praia Hotel",
   "tipo": "Hotel 4★ · Cabo Branco, João Pessoa",
   "diaria": 489,
   "nota": 8.1,
   "aval": 2180,
   "fonteNota": "Booking",
   "pq": "Mais de 2.100 avaliações no Booking. Diária de referência R$ 489 (Booking, coleta de 10/12/2026). Contato direto não consta da coleta."
  },
  {
   "nome": "Nord Luxxor Cabo Branco",
   "tipo": "Hotel 4★ · Cabo Branco, João Pessoa",
   "diaria": 570,
   "nota": 8.3,
   "aval": 1326,
   "fonteNota": "Booking",
   "pq": "Unidade premium da Nord no Cabo Branco. Diária de referência de R$ 570–913 (Booking, coleta de 10/12/2026). Contato direto não consta da coleta."
  },
  {
   "nome": "Icon Hotel by Welkom",
   "tipo": "Hotel 4★ · Cabo Branco, João Pessoa",
   "diaria": null,
   "nota": 9.4,
   "aval": 179,
   "fonteNota": "Hotels.com",
   "pq": "Bem avaliado nas três fontes (4,8/5 no TripAdvisor; 9,2 no Booking; 9,4 na Hotels.com). Diária e contato direto não constam da coleta — cotar com a casa."
  },
  {
   "nome": "Littoral Gold Flat",
   "tipo": "Flat 3★ · Cabo Branco, João Pessoa",
   "diaria": 260,
   "nota": 8.5,
   "aval": 2193,
   "fonteNota": "Booking",
   "pq": "Flat da rede Littoral com 2.193 avaliações no Booking. Diária de referência R$ 260 (Booking, coleta de 10/12/2026). Contato direto não consta da coleta."
  },
  {
   "nome": "Littoral Tambaú Flat",
   "tipo": "Flat 3,5★ · Cabo Branco, João Pessoa",
   "diaria": 280,
   "nota": 8.01,
   "aval": 688,
   "fonteNota": "Agoda ‖ Nota integrada (régua de 15/12/2026): Agoda 9,4·6 + TripAdvisor 8·682 = 8,01 · 688 avaliações.",
   "endereco": "Av. Pres. Epitácio Pessoa, 5000, Cabo Branco",
   "pq": "Apesar do nome, o endereço (Av. Epitácio Pessoa, 5000) fica no Cabo Branco. Diária de referência a partir de R$ 280 (Booking); na Agoda, R$ 530,81 para 25–26/12/2026. A nota 9,4 da Agoda tem só 6 avaliações — no TripAdvisor são 4,0/5 em 682."
  },
  {
   "nome": "ibis João Pessoa Praia",
   "tipo": "Hotel 3★ · Cabo Branco, João Pessoa",
   "diaria": 242,
   "nota": 8.2,
   "aval": 1145,
   "fonteNota": "Hotels.com",
   "pq": "O ibis da orla: padrão de rede, previsível. Diária de referência R$ 242 (Booking, coleta de 10/12/2026); nota da Hotels.com (8,2 em 1.145 avaliações). A Agoda não lista esta casa."
  },
  {
   "nome": "Jardins Almare Apart Hotel",
   "tipo": "Apart-hotel 3★ · Cabo Branco, João Pessoa",
   "diaria": null,
   "nota": 9.2,
   "aval": 31,
   "fonteNota": "Booking ‖ Nota integrada (régua de 15/12/2026): TripAdvisor 9,2·31 = 9,2 · 31 avaliações. A fonte anterior, sem volume, ficou fora da conta.",
   "pq": "Apart-hotel na orla do Cabo Branco; 4,6/5 no TripAdvisor (31 avaliações) e 8,8 no Booking (nº não informado). Diária e contato direto não constam da coleta."
  },
  {
   "nome": "Reef Park Apart Hotel",
   "tipo": "Apart-hotel · Cabo Branco, João Pessoa",
   "diaria": null,
   "nota": 9.5,
   "aval": null,
   "fonteNota": "Booking",
   "pq": "Nota 9,5 no Booking, mas com poucas avaliações (a fonte não informa o número) — reputação ainda não consolidada. Diária e contato não constam da coleta."
  },
  {
   "nome": "Nord Easy Ondas do Atlântico",
   "tipo": "Apart-hotel 3★ · Cabo Branco, João Pessoa",
   "diaria": 593.44,
   "nota": 8.21,
   "aval": 509,
   "fonteNota": "Agoda ‖ Nota integrada (régua de 15/12/2026): Agoda 8,8·5 + TripAdvisor 8,2·504 = 8,21 · 509 avaliações.",
   "endereco": "Av. Cabo Branco, 2040, Cabo Branco",
   "pq": "Apart-hotel da Nord na orla do Cabo Branco. Diária de referência R$ 593,44 (Agoda, 25–26/12/2026). A nota 8,8 da Agoda tem só 5 avaliações; no TripAdvisor são 4,1/5 em 504."
  },
  {
   "nome": "VOA Ambassador Flat",
   "tipo": "Flat 3★ · Cabo Branco, João Pessoa",
   "diaria": 255,
   "nota": 7.4,
   "aval": 314,
   "fonteNota": "Booking ‖ Nota integrada (régua de 15/12/2026): TripAdvisor 7,4·314 = 7,4 · 314 avaliações. A fonte anterior, sem volume, ficou fora da conta.",
   "pq": "Diária de referência R$ 255 (Booking, coleta de 10/12/2026); nota 8,0 no Booking (nº de avaliações não informado) e 3,7/5 no TripAdvisor (314). Contato direto não consta da coleta."
  },
  {
   "nome": "Infinity at the Sea",
   "tipo": "Apart-hotel 4★ · Cabo Branco, João Pessoa",
   "diaria": 315,
   "nota": 8,
   "aval": 163,
   "fonteNota": "Agoda",
   "apelidos": "infinity welkom myflats",
   "endereco": "Av. Cabo Branco, 1780, Cabo Branco",
   "pq": "Mesmo prédio, dois operadores (by Welkom e by MyFlats Hospedagens) — um registro só, como manda a coleta. Diária de referência a partir de R$ 315–405 (Booking); na Agoda, R$ 671,18 (MyFlats) a R$ 978,02 (Welkom) para 25–26/12/2026."
  },
  {
   "nome": "Nobile Inn Cabo Branco",
   "tipo": "Hotel · Cabo Branco, João Pessoa",
   "diaria": null,
   "nota": 8.3,
   "aval": null,
   "fonteNota": "Booking",
   "pq": "Nota 8,3 no Booking (nº de avaliações não informado). Diária e contato direto não constam da coleta."
  },
  {
   "nome": "Xênius Hotel",
   "tipo": "Hotel 3★ · Cabo Branco, João Pessoa",
   "diaria": null,
   "nota": 7.2,
   "aval": 289,
   "fonteNota": "TripAdvisor 3,6/5",
   "pq": "Só aparece no TripAdvisor (3,6/5 em 289 avaliações). Diária e contato direto não constam da coleta."
  },
  {
   "nome": "Pousada Cabo Branco",
   "tipo": "Pousada · Cabo Branco, João Pessoa",
   "diaria": 170,
   "nota": 9,
   "aval": 169,
   "fonteNota": "Booking",
   "pq": "Pousada bem avaliada no Cabo Branco (9,0 em 169 avaliações no Booking). Diária de referência de R$ 170–200 (Booking, coleta de 10/12/2026). Contato direto não consta da coleta."
  },
  {
   "nome": "Pousada Costera",
   "tipo": "Pousada · Cabo Branco, João Pessoa",
   "diaria": 163,
   "nota": 8.5,
   "aval": 626,
   "fonteNota": "Booking",
   "pq": "Diária de referência de R$ 163–225 (Booking, coleta de 10/12/2026), com 626 avaliações. Contato direto não consta da coleta."
  },
  {
   "nome": "Pousada e Hostel Sol e Mar",
   "tipo": "Pousada/Hostel · Cabo Branco, João Pessoa",
   "diaria": 120,
   "nota": 9.2,
   "aval": 270,
   "fonteNota": "Booking",
   "pq": "A 200 m da praia do Cabo Branco, nota 9,2 no Booking (mais de 270 avaliações). Diária de referência R$ 120 (Booking, coleta de 10/12/2026). Contato direto não consta da coleta."
  },
  {
   "nome": "Flat Acqualine Resort",
   "tipo": "Flat · Cabo Branco, João Pessoa",
   "diaria": 648,
   "nota": null,
   "aval": null,
   "endereco": "R. Edvaldo Bezerra Cavalcanti Pinho, 2295, Cabo Branco",
   "pq": "Flat a 50 m do mar no Cabo Branco, só localizado na Agoda — sem nenhuma avaliação registrada. Diária de referência R$ 648,00 (Agoda, 25–26/12/2026)."
  },
  {
   "nome": "Nomar VIII",
   "tipo": "Hotel/Flat · Cabo Branco, João Pessoa",
   "diaria": null,
   "nota": 9.4,
   "aval": null,
   "fonteNota": "Hotels.com",
   "pq": "Só aparece na Hotels.com (9,4/10, nº de avaliações não informado). Diária e contato direto não constam da coleta."
  },
  {
   "nome": "Tauá Hotel e Convention João Pessoa",
   "tipo": "Resort 4★ · Cabo Branco (Polo Turístico), João Pessoa",
   "diaria": null,
   "nota": 9.6,
   "aval": 187,
   "fonteNota": "TripAdvisor 4,8/5",
   "apelidos": "taua resort joao pessoa",
   "pq": "O Tauá Resort do Polo Turístico Cabo Branco, inaugurado em julho/2026: nota alta (4,8/5), mas as 187 avaliações ainda são poucas para um resort novo — reputação em formação. Diária e contato direto não constam da coleta; a Agoda não lista a casa."
  },
  {
   "nome": "Villa Imperador",
   "tipo": "Pousada 1★ · Cabo Branco (Ponta do Seixas), João Pessoa",
   "diaria": null,
   "nota": null,
   "aval": null,
   "pq": "Pousada simples na Ponta do Seixas, só localizada no TripAdvisor — sem nota, diária ou contato coletados."
  },
  {
   "nome": "Hotel Manaíra",
   "tipo": "Hotel 4★ · Manaíra, João Pessoa",
   "diaria": 280,
   "nota": 8.9,
   "aval": 1500,
   "fonteNota": "Booking",
   "site": "http://www.hotelmanaira.com.br/",
   "tel": "+55 83 3021-9700",
   "endereco": "Av. Gen. Edson Ramalho, 1131, Manaíra",
   "lat": -7.100137,
   "lon": -34.834363,
   "pq": "Referência de Manaíra, bem avaliado em todas as fontes (4,8/5 no TripAdvisor; 8,9–9,0 no Booking; 9,2 na Hotels.com). Diária de referência a partir de R$ 280–312 (Booking, coleta de 10/12/2026); na Agoda, R$ 582,51 para 25–26/12/2026."
  },
  {
   "nome": "Hardman Praia Hotel",
   "tipo": "Beach Resort 4★ · Manaíra, João Pessoa",
   "diaria": 371,
   "nota": 8.1,
   "aval": 1000,
   "fonteNota": "Booking",
   "site": "http://www.hotelhardman.com.br/",
   "tel": "+55 83 3216-8811",
   "endereco": "Av. João Maurício, 1341, Manaíra",
   "lat": -7.100793,
   "lon": -34.832294,
   "pq": "Resort urbano de frente para a praia de Manaíra, com milhares de avaliações (2.625 no TripAdvisor). Diária de referência a partir de R$ 371–504 (Booking, coleta de 10/12/2026)."
  },
  {
   "nome": "Verdegreen Hotel",
   "tipo": "Hotel 4★ · Manaíra, João Pessoa",
   "diaria": 424,
   "nota": 9.13,
   "aval": 3877,
   "fonteNota": "Booking ‖ Nota integrada (régua de 15/12/2026): Booking 8,7·1.479 + TripAdvisor 9,4·2.398 = 9,13 · 3.877 avaliações.",
   "pq": "Hotel sustentável de Manaíra, 4,7/5 no TripAdvisor (2.398 avaliações). Diária de referência R$ 424 (Booking, coleta de 10/12/2026). Endereço e contato direto não constam da coleta; a Agoda não lista a casa."
  },
  {
   "nome": "LS Hotel",
   "tipo": "Hotel 5★ · Manaíra, João Pessoa",
   "diaria": 685,
   "nota": 8.7,
   "aval": 280,
   "fonteNota": "Agoda",
   "endereco": "Av. Ingá, 92, Manaíra",
   "pq": "Hotel de luxo em Manaíra (4,8/5 no TripAdvisor). Diária de referência a partir de R$ 685–794 (Booking); na Agoda, R$ 833,52 para 25–26/12/2026. Contato direto não consta da coleta."
  },
  {
   "nome": "Hotel Corais de Manaíra",
   "tipo": "Hotel 5★ · Manaíra, João Pessoa",
   "diaria": 749,
   "nota": 9.8,
   "aval": 178,
   "fonteNota": "Hotels.com",
   "apelidos": "hcm corais de manaira",
   "endereco": "Av. João Maurício, Manaíra",
   "pq": "O HCM, na Av. João Maurício: 9,8/10 na Hotels.com (178–187 avaliações) e 9,2–9,4 no Booking. Diária de referência R$ 749 (Booking, coleta de 10/12/2026). Não confundir com o Hotel Corais de Tambau. Contato direto não consta da coleta."
  },
  {
   "nome": "Kastel Jampa Hotel",
   "tipo": "Hotel 4★ · Manaíra, João Pessoa",
   "diaria": null,
   "nota": 8.9,
   "aval": null,
   "fonteNota": "Booking",
   "pq": "Bem avaliado (4,5/5 no TripAdvisor; 8,9 no Booking; 9,4 na Hotels.com — sem nº de avaliações nas fontes 0–10). Diária e contato direto não constam da coleta; a Agoda não lista a casa."
  },
  {
   "nome": "Slaviero Hotel João Pessoa",
   "tipo": "Hotel 4★ · Manaíra, João Pessoa",
   "diaria": null,
   "nota": 8.2,
   "aval": 389,
   "fonteNota": "Hotels.com",
   "apelidos": "slaviero",
   "pq": "Unidade da rede Slaviero em Manaíra (o Slaviero do Cabo Branco é o Solmar, registro separado). Nota da Hotels.com (8,2 em 389 avaliações); o Booking marca 8,7 sem informar o nº. Diária e contato não constam da coleta."
  },
  {
   "nome": "Intercity João Pessoa",
   "tipo": "Hotel 4★ · Manaíra, João Pessoa",
   "diaria": 299,
   "nota": 8,
   "aval": 450,
   "fonteNota": "Booking",
   "pq": "Padrão de rede executiva. Diária de referência R$ 299 (Booking, coleta de 10/12/2026), com mais de 450 avaliações. Contato direto não consta da coleta; a Agoda não lista a casa."
  },
  {
   "nome": "Happy Hotel Manaíra",
   "tipo": "Hotel · Manaíra, João Pessoa",
   "diaria": null,
   "nota": 9.2,
   "aval": 1000,
   "fonteNota": "Hotels.com",
   "site": "http://happyhoteis.com.br/happyhotelmanaira.html",
   "tel": "+55 83 2186-7919",
   "endereco": "Av. João Maurício, 1185, Manaíra",
   "lat": -7.102344,
   "lon": -34.831305,
   "pq": "Na Av. João Maurício, com 9,2/10 na Hotels.com em 1.000 avaliações. Diária não encontrada nas fontes — cotar direto com a casa."
  },
  {
   "nome": "Manaíra Apart Hotel",
   "tipo": "Apart Hotel · Manaíra, João Pessoa",
   "diaria": null,
   "nota": null,
   "aval": null,
   "tel": "+55 83 98191-9327",
   "endereco": "R. Juvenal Mário da Silva, 1108, Manaíra",
   "lat": -7.099311,
   "lon": -34.84322,
   "pq": "Apart-hotel em Manaíra, sem nota nem diária nas fontes consultadas — só o telefone foi coletado."
  },
  {
   "nome": "Place2You Hotel by Welkom",
   "tipo": "Hotel · Manaíra, João Pessoa",
   "diaria": null,
   "nota": 9,
   "aval": null,
   "fonteNota": "Booking",
   "endereco": "Av. Gen. Edson Ramalho, Manaíra",
   "pq": "No norte de Manaíra, nota 9,0 no Booking (nº de avaliações não informado). Diária e contato direto não constam da coleta."
  },
  {
   "nome": "Nord One",
   "tipo": "Apart/Hotel 3★ · Manaíra, João Pessoa",
   "diaria": null,
   "nota": 8.6,
   "aval": 96,
   "fonteNota": "Booking ‖ Nota integrada (régua de 15/12/2026): TripAdvisor 8,6·96 = 8,6 · 96 avaliações. A fonte anterior, sem volume, ficou fora da conta.",
   "pq": "Unidade compacta da Nord em Manaíra: 4,3/5 no TripAdvisor (96 avaliações) e 7,9 no Booking (nº não informado). Diária e contato não constam da coleta."
  },
  {
   "nome": "Nord Easy Connect",
   "tipo": "Apart-hotel 3★ · Manaíra, João Pessoa",
   "diaria": 570,
   "nota": 8.2,
   "aval": 351,
   "fonteNota": "Booking ‖ Nota integrada (régua de 15/12/2026): TripAdvisor 8,2·351 = 8,2 · 351 avaliações. A fonte anterior, sem volume, ficou fora da conta.",
   "pq": "Ressalva de preço: a diária de R$ 570 (Booking, coleta de 10/12/2026) diverge de outras citações da mesma casa — confirmar direto antes de decidir. Nota 8,1–9,0 no Booking conforme o guia; 4,1/5 no TripAdvisor (351)."
  },
  {
   "nome": "Pousada Manaíra",
   "tipo": "Pousada · Manaíra, João Pessoa",
   "diaria": null,
   "nota": 8.3,
   "aval": null,
   "fonteNota": "Booking",
   "pq": "Nota 8,3 no Booking (nº de avaliações não informado). Diária e contato direto não constam da coleta."
  },
  {
   "nome": "Hotel Pousada Kairos Manaira",
   "tipo": "Pousada/Hotel · Manaíra, João Pessoa",
   "diaria": null,
   "nota": 8.7,
   "aval": null,
   "fonteNota": "Booking",
   "pq": "Nota 8,7 no Booking (nº de avaliações não informado). Diária e contato direto não constam da coleta."
  },
  {
   "nome": "EL SHADDAI Hotel",
   "tipo": "Hotel · Manaíra, João Pessoa",
   "diaria": null,
   "nota": 8.4,
   "aval": null,
   "fonteNota": "Booking",
   "pq": "Nota 8,4 no Booking (nº de avaliações não informado). Diária e contato direto não constam da coleta."
  },
  {
   "nome": "Cidade Verde Flat Hotel",
   "tipo": "Flat/Hotel · Manaíra, João Pessoa",
   "diaria": null,
   "nota": 8.1,
   "aval": null,
   "fonteNota": "Booking",
   "pq": "Nota 8,1 no Booking (nº de avaliações não informado). Diária e contato direto não constam da coleta."
  },
  {
   "nome": "SH Blue Suites",
   "tipo": "Hotel/Suítes · Manaíra, João Pessoa",
   "diaria": null,
   "nota": 8.4,
   "aval": 294,
   "fonteNota": "Hotels.com",
   "pq": "Só aparece na Hotels.com (8,4/10 em 294 avaliações; preço exibido em euros, sem conversão). Diária e contato direto não constam da coleta."
  },
  {
   "nome": "Alta Garden",
   "tipo": "Hotel · Manaíra, João Pessoa",
   "diaria": null,
   "nota": 8.8,
   "aval": 55,
   "fonteNota": "Hotels.com",
   "pq": "Só aparece na Hotels.com (8,8/10 em 55 avaliações). Diária e contato direto não constam da coleta."
  },
  {
   "nome": "Pousada Nascer do Sol",
   "tipo": "Pousada 3★ · Manaíra, João Pessoa",
   "diaria": null,
   "nota": 6.8,
   "aval": 8,
   "fonteNota": "TripAdvisor 3,4/5",
   "pq": "Só aparece no TripAdvisor (3,4/5 em apenas 8 avaliações) — reputação fraca e amostra pequena. Diária e contato não constam da coleta."
  },
  {
   "nome": "Hotel Village Confort",
   "tipo": "Hotel 3★ · Manaíra, João Pessoa",
   "diaria": null,
   "nota": 8.2,
   "aval": 439,
   "fonteNota": "TripAdvisor 4,1/5",
   "pq": "Listado pelo TripAdvisor em Manaíra (4,1/5 em 439 avaliações). Ressalva: o Booking trata Village Confort como outro nome do Hotel Village Premium, de Tambaú — verificar antes de fundir; os registros seguem separados."
  },
  {
   "nome": "Manaira Hostel",
   "tipo": "Hostel · Manaíra, João Pessoa",
   "diaria": 100,
   "nota": 8.8,
   "aval": 950,
   "fonteNota": "Booking",
   "site": "http://www.manairahostel.com.br/",
   "tel": "+55 83 99322-7974",
   "endereco": "R. Maj. Ciraulo, 380, Manaíra",
   "lat": -7.105396,
   "lon": -34.832925,
   "pq": "Hostel consolidado de Manaíra, com mais de 950 avaliações no Booking. Diária de referência de R$ 100–114 (Booking, coleta de 10/12/2026)."
  },
  {
   "nome": "Na Praia Hostel",
   "tipo": "Hostel · Manaíra, João Pessoa",
   "diaria": 100,
   "nota": 8.9,
   "aval": null,
   "fonteNota": "Booking",
   "site": "https://www.reseliva.com/hotel/gvrpraiahostel/?pCode=ANDRE",
   "tel": "+55 83 99403-5637",
   "endereco": "Av. Gen. Edson Ramalho, 166, Manaíra",
   "lat": -7.100795,
   "lon": -34.833712,
   "pq": "Hostel na Av. Edson Ramalho, nota 8,9–9,3 no Booking (nº de avaliações não informado). Diária de referência de R$ 100–120 (Booking, coleta de 10/12/2026). Reservas pela página oficial da casa (Reseliva)."
  },
  {
   "nome": "LumeHostel",
   "tipo": "Hostel · Manaíra, João Pessoa",
   "diaria": null,
   "nota": null,
   "aval": null,
   "tel": "+55 83 98841-1745",
   "endereco": "Av. Pombal, 1745, Manaíra",
   "lat": -7.10092,
   "lon": -34.83638,
   "pq": "Hostel na Av. Pombal, sem nota nem diária nas fontes consultadas — só o telefone foi coletado."
  },
  {
   "nome": "Oceana Atlântico Hotel & SPA",
   "tipo": "Hotel 5★ · Bessa, João Pessoa",
   "diaria": 590,
   "nota": 9.29,
   "aval": 1869,
   "fonteNota": "Agoda ‖ Nota integrada (régua de 15/12/2026): Agoda 8,9·838 + TripAdvisor 9,6·1.031 = 9,29 · 1.869 avaliações.",
   "endereco": "Av. Gov. Argemiro de Figueiredo, 2100, Bessa",
   "pq": "Resort urbano pé na areia do Bessa: 4,8/5 no TripAdvisor (1.031 avaliações). Diária de referência a partir de R$ 590–1.100 (Booking); na Agoda, R$ 1.245,89 para 25–26/12/2026. Ressalva: as fontes divergem no bairro (Bessa/Jardim Oceania). Contato direto não consta da coleta."
  },
  {
   "nome": "Hotel Bessa Atlântico",
   "tipo": "Hotel Resort 3★ · Bessa, João Pessoa",
   "diaria": null,
   "nota": 6,
   "aval": 19,
   "fonteNota": "TripAdvisor 3,0/5",
   "site": "https://hotelbessaatlantico.com.br/",
   "tel": "+55 83 98153-1718",
   "endereco": "R. Pres. Arthur Bernardes, 68, Bessa",
   "lat": -7.063804,
   "lon": -34.841728,
   "pq": "Nota baixa no TripAdvisor (3,0/5 em 19 avaliações). Diária não encontrada — cotar direto pelo site oficial ou pelo telefone."
  },
  {
   "nome": "Bessa Beach Hotel",
   "tipo": "Hotel 4★ · Bessa, João Pessoa",
   "diaria": 261,
   "nota": 7.68,
   "aval": 1365,
   "fonteNota": "Booking ‖ Nota integrada (régua de 15/12/2026): Booking 7,8·960 + TripAdvisor 7,4·405 = 7,68 · 1.365 avaliações.",
   "pq": "Na praia do Bessa, com 960 avaliações no Booking (nota 7,8–7,9) e 3,7/5 no TripAdvisor (405). Diária de referência de R$ 261–314 (Booking, coleta de 10/12/2026). Contato direto não consta desta coleta."
  },
  {
   "nome": "Pousada Bessa Mar",
   "tipo": "Pousada · Bessa, João Pessoa",
   "diaria": null,
   "nota": null,
   "aval": null,
   "tel": "+55 83 98202-5929",
   "endereco": "Av. Pres. Nilo Peçanha, 143, Bessa",
   "lat": -7.067276,
   "lon": -34.840941,
   "pq": "Pousada no Bessa, sem nota nem diária nas fontes consultadas — só o telefone foi coletado."
  },
  {
   "nome": "Pousada Coimbra Praia",
   "tipo": "Hotel · Bessa, João Pessoa",
   "diaria": null,
   "nota": null,
   "aval": null,
   "tel": "+55 83 98706-3131",
   "endereco": "R. Pres. Venceslau Braz, 360, Bessa",
   "lat": -7.066833,
   "lon": -34.842413,
   "pq": "No Bessa, sem nota nem diária nas fontes consultadas — só o telefone foi coletado (sem site próprio, só Instagram)."
  },
  {
   "nome": "Pousadon",
   "tipo": "Hotel · Bessa, João Pessoa",
   "diaria": null,
   "nota": null,
   "aval": null,
   "endereco": "R. Dr. Damasquins Ramos Maciel, 951, Bessa",
   "lat": -7.065661,
   "lon": -34.842302,
   "pq": "No Bessa, só o endereço foi coletado — sem nota, diária ou contato nas fontes consultadas."
  },
  {
   "nome": "600m Da Beira Mar",
   "tipo": "Hotel · Bessa, João Pessoa",
   "diaria": null,
   "nota": null,
   "aval": null,
   "endereco": "R. Tertuliano Castro, 969, Bessa",
   "lat": -7.066702,
   "lon": -34.84497,
   "pq": "A 600 m da beira-mar do Bessa, só o endereço foi coletado — sem nota, diária ou contato nas fontes consultadas."
  },
  {
   "nome": "Pousada Tropical Bessa",
   "tipo": "Pousada · Bessa, João Pessoa",
   "diaria": 185,
   "nota": 8.7,
   "aval": 277,
   "fonteNota": "Booking",
   "pq": "Diária de referência de R$ 185–220 (Booking, coleta de 10/12/2026), nota 8,7 em 277 avaliações. Contato direto não consta da coleta."
  },
  {
   "nome": "Caribessa Eco House",
   "tipo": "Pousada/Eco-house · Bessa, João Pessoa",
   "diaria": 138,
   "nota": 9.2,
   "aval": 75,
   "fonteNota": "Booking",
   "pq": "Eco-house no Bessa com nota 9,2 no Booking (mais de 75 avaliações). Diária de referência R$ 138 (Booking, coleta de 10/12/2026). Contato direto não consta da coleta."
  },
  {
   "nome": "Pousada Boa à Beça",
   "tipo": "Pousada · Bessa (beira-mar), João Pessoa",
   "diaria": 180,
   "nota": 8.5,
   "aval": 188,
   "fonteNota": "Booking",
   "pq": "Beira-mar do Bessa. Diária de referência R$ 180 (Booking, coleta de 10/12/2026), nota 8,5 em 188 avaliações. Contato direto não consta da coleta."
  },
  {
   "nome": "Espaço Luz do Sol",
   "tipo": "Pousada/Espaço · Bessa, João Pessoa",
   "diaria": 170,
   "nota": 9.1,
   "aval": 66,
   "fonteNota": "Booking",
   "apelidos": "luz do sol spa yoga beira-mar",
   "pq": "Também citado como Luz do Sol – SPA & Yoga Beira-Mar. Nota 9,1–9,4 no Booking (66 avaliações). Diária de referência de R$ 170–302 (Booking, coleta de 10/12/2026). Contato direto não consta da coleta."
  },
  {
   "nome": "Numar Hotel",
   "tipo": "Hotel 3★ · Bessa (Jardim Oceania), João Pessoa",
   "diaria": null,
   "nota": null,
   "aval": null,
   "pq": "Só aparece na lista do TripAdvisor (região do Jardim Oceania/Bessa), sem nota, diária ou contato coletados."
  },
  {
   "nome": "Hotel Paradiso",
   "tipo": "Hotel 2★ · Centro, João Pessoa",
   "diaria": 70,
   "nota": 7.4,
   "aval": 410,
   "fonteNota": "Booking",
   "site": "https://gohotele.com/paradiso",
   "tel": "+55 83 98713-2289",
   "endereco": "Praça Pedro Américo, 109, Centro",
   "lat": -7.118428,
   "lon": -34.886035,
   "pq": "A diária mais leve da base: referência a partir de R$ 70–140 (Booking); na Agoda, R$ 119,00 para 25–26/12/2026. Ressalva de endereço: o Google Places registra R. Peregrino de Carvalho, 109 — divergência registrada na coleta."
  },
  {
   "nome": "J R Hotel",
   "tipo": "Hotel · Centro, João Pessoa",
   "diaria": 130,
   "nota": 8,
   "aval": 2900,
   "fonteNota": "Booking",
   "site": "https://www.jrhoteljpa.com/",
   "tel": "+55 83 2106-8700",
   "endereco": "R. Rodrigues Chaves, 87, Centro",
   "lat": -7.123367,
   "lon": -34.885378,
   "pq": "Hotel de Centro com volume grande de avaliações (2.900 no Booking). Diária de referência de R$ 130–202 (Booking, coleta de 10/12/2026)."
  },
  {
   "nome": "Guarany Hotel Express",
   "tipo": "Hotel · Centro, João Pessoa",
   "diaria": 118,
   "nota": 8,
   "aval": 3500,
   "fonteNota": "Booking",
   "site": "http://www.guaranyhotel.com/",
   "tel": "+55 83 2106-8787",
   "endereco": "R. Mal. Almeida Barreto, 181, Centro",
   "lat": -7.123159,
   "lon": -34.88291,
   "pq": "Clássico do Centro, com 3.500 avaliações no Booking. Diária de referência de R$ 118–222 (Booking, coleta de 10/12/2026)."
  },
  {
   "nome": "Hotel Villa Rica",
   "tipo": "Hotel · Centro, João Pessoa",
   "diaria": null,
   "nota": 8.2,
   "aval": 13,
   "fonteNota": "Google 4,1/5",
   "tel": "+55 83 98781-3964",
   "endereco": "R. Índio Piragibe, 54, Centro",
   "lat": -7.122824,
   "lon": -34.885844,
   "pq": "No Centro, 4,1/5 no Google em apenas 13 avaliações. Diária não encontrada — cotar pelo telefone."
  },
  {
   "nome": "Pousada Bandeirantes",
   "tipo": "Hotel · Centro, João Pessoa",
   "diaria": null,
   "nota": null,
   "aval": null,
   "tel": "+55 83 3221-9831",
   "endereco": "R. Francisco Londres, 170, Centro",
   "lat": -7.118513,
   "lon": -34.890209,
   "pq": "No Centro, sem nota nem diária nas fontes consultadas — só o telefone foi coletado."
  },
  {
   "nome": "Hotel Ouro Preto",
   "tipo": "Hotel · Centro, João Pessoa",
   "diaria": 130,
   "nota": 7.6,
   "aval": 170,
   "fonteNota": "Booking",
   "pq": "Diária de referência de R$ 130–150 (Booking, coleta de 10/12/2026). Endereço e contato direto não constam da coleta."
  },
  {
   "nome": "Pousada Mangai",
   "tipo": "Pousada · Centro, João Pessoa",
   "diaria": 220,
   "nota": 9.3,
   "aval": 20,
   "fonteNota": "Booking",
   "pq": "Nota 9,3 no Booking, mas com pouco mais de 20 avaliações — amostra pequena. Diária de referência R$ 220 (Booking, coleta de 10/12/2026). Contato direto não consta da coleta."
  },
  {
   "nome": "Pousada Refúgio",
   "tipo": "Pousada · Centro, João Pessoa",
   "diaria": 117,
   "nota": 7.5,
   "aval": 30,
   "fonteNota": "Booking",
   "pq": "Diária de referência R$ 117 (Booking, coleta de 10/12/2026), com pouco mais de 30 avaliações. Contato direto não consta da coleta."
  },
  {
   "nome": "Lagoa Park Hotel",
   "tipo": "Hotel · Centro, João Pessoa",
   "diaria": null,
   "nota": null,
   "aval": null,
   "pq": "Aparece na lista do Booking sem nota, diária ou contato coletados."
  },
  {
   "nome": "Hotel Pousada Czar",
   "tipo": "Pousada 4★ · João Pessoa (bairro não confirmado)",
   "diaria": null,
   "nota": 4,
   "aval": 1,
   "fonteNota": "TripAdvisor 2,0/5",
   "pq": "Bairro não confirmado na coleta. Nota 2,0/5 no TripAdvisor em uma única avaliação — não dá para concluir nada da reputação. Sem diária nem contato coletados."
  },
  {
   "nome": "Hotel Pousada Las Brisas",
   "tipo": "Pousada/Hotel · João Pessoa (bairro não confirmado)",
   "diaria": null,
   "nota": null,
   "aval": null,
   "pq": "Bairro não confirmado na coleta; aparece só no TripAdvisor, sem nota, diária ou contato coletados."
  },
  {
   "nome": "Hotel Gameleira",
   "tipo": "Hotel · João Pessoa (bairro não confirmado)",
   "diaria": null,
   "nota": 6.6,
   "aval": 3,
   "fonteNota": "TripAdvisor 3,3/5",
   "pq": "Bairro não confirmado na coleta. Nota 3,3/5 no TripAdvisor em só 3 avaliações. Sem diária nem contato coletados."
  },
  {
   "nome": "Hotel Casa Branca I",
   "tipo": "Hotel · João Pessoa (bairro não confirmado)",
   "diaria": null,
   "nota": null,
   "aval": null,
   "pq": "Bairro não confirmado na coleta; aparece só no TripAdvisor, sem nota, diária ou contato coletados."
  },
  {
   "nome": "Pousada Jasmine",
   "tipo": "Pousada 3★ · João Pessoa (bairro não confirmado)",
   "diaria": null,
   "nota": null,
   "aval": null,
   "pq": "Bairro não confirmado na coleta; aparece só no TripAdvisor, sem nota, diária ou contato coletados."
  },
  {
   "nome": "Hotel Tamarsol",
   "tipo": "Hotel 3★ · João Pessoa (bairro não confirmado)",
   "diaria": null,
   "nota": null,
   "aval": null,
   "pq": "Bairro não confirmado na coleta; aparece só no TripAdvisor, sem nota, diária ou contato coletados."
  },
  {
   "nome": "Hotel Filipéia",
   "tipo": "Hotel 3★ · João Pessoa (bairro não confirmado)",
   "diaria": null,
   "nota": null,
   "aval": null,
   "pq": "Bairro não confirmado na coleta; aparece só no TripAdvisor, sem nota, diária ou contato coletados."
  },
  {
   "nome": "Nord Class Rio 83",
   "tipo": "Apart-hotel 4★ · João Pessoa (bairro não confirmado)",
   "diaria": null,
   "nota": 8.6,
   "aval": 43,
   "fonteNota": "TripAdvisor 4,3/5",
   "pq": "Apart-hotel da Nord com bairro não confirmado na coleta; 4,3/5 no TripAdvisor (43 avaliações). Diária e contato direto não constam da coleta."
  },
  {
   "nome": "Blue Sunset",
   "tipo": "Hotel 4★ · João Pessoa (bairro não confirmado)",
   "diaria": null,
   "nota": 7.6,
   "aval": 416,
   "fonteNota": "TripAdvisor 3,8/5",
   "pq": "Bairro não confirmado na coleta; 3,8/5 no TripAdvisor em 416 avaliações. Diária e contato direto não constam da coleta."
  },
  {
   "nome": "Blue Hotel",
   "tipo": "Hotel · João Pessoa (bairro não confirmado)",
   "diaria": null,
   "nota": 9.2,
   "aval": 54,
   "fonteNota": "Booking ‖ Nota integrada (régua de 15/12/2026): TripAdvisor 9,2·54 = 9,2 · 54 avaliações. A fonte anterior, sem volume, ficou fora da conta.",
   "endereco": "Av. Antônio Lira, 407",
   "pq": "Na Av. Antônio Lira (endereço coletado, bairro não confirmado): 4,6/5 no TripAdvisor (54 avaliações) e 8,5 no Booking (nº não informado). Diária e contato direto não constam da coleta."
  },
  {
   "nome": "Hotel Pousada Costa do Atlântico",
   "tipo": "Hotel/Pousada · João Pessoa (bairro não confirmado)",
   "diaria": 290,
   "nota": 8.5,
   "aval": null,
   "fonteNota": "Booking",
   "pq": "Bairro não confirmado na coleta. Diária de referência de R$ 290–313 (Booking, coleta de 10/12/2026); nota 8,5 no Booking (nº de avaliações não informado). Contato direto não consta da coleta."
  },
  {
   "nome": "Anjos Praia Hotel",
   "tipo": "Hotel · João Pessoa (bairro não confirmado)",
   "diaria": 250,
   "nota": 7.4,
   "aval": null,
   "fonteNota": "Booking",
   "pq": "Bairro não confirmado na coleta. Diária de referência R$ 250 (Booking, coleta de 10/12/2026); nota 7,4–8,1 no Booking conforme o guia (nº de avaliações não informado). Contato direto não consta da coleta."
  },
  {
   "nome": "Suisse Residence",
   "tipo": "Residência/Apart · João Pessoa (bairro não confirmado)",
   "diaria": null,
   "nota": null,
   "aval": null,
   "pq": "ALERTA da coleta: um relato no TripAdvisor indica que a casa pode não operar mais como hospedagem (teria virado igreja). Verificar antes de qualquer uso comercial — registro mantido só como referência da varredura."
  },
  {
   "nome": "Mandala Hostel",
   "tipo": "Hostel · Torre (Av. Cajazeiras), João Pessoa",
   "diaria": null,
   "nota": null,
   "aval": null,
   "tel": "+55 83 98207-7588",
   "endereco": "Av. Cajazeiras, 207, Torre",
   "lat": -7.106609,
   "lon": -34.828822,
   "pq": "Hostel na Av. Cajazeiras, na Torre — fora dos bairros de praia, vindo da busca de hostels da coleta. Sem nota nem diária nas fontes."
  },
  {
   "nome": "A Oca Hostel Bar",
   "tipo": "Hostel · Torre (Av. Cajazeiras), João Pessoa",
   "diaria": null,
   "nota": null,
   "aval": null,
   "site": "http://aocahostel.com.br/",
   "tel": "+55 83 98233-8645",
   "endereco": "Av. Cajazeiras, 120, Torre",
   "lat": -7.107051,
   "lon": -34.828011,
   "pq": "Hostel-bar na Av. Cajazeiras, na Torre — citado pela Hotels.com como opção de baixo custo. Sem nota nem diária nas fontes; contato pelo site oficial ou pelo telefone."
  }
 ],
 "rec": [
   {
    "nome": "Rede Andrade LG Inn",
    "tipo": "Hotel · Boa Viagem, Recife",
    "diaria": 177,
    "nota": 8,
    "aval": 11169,
    "voucher": "AXIS-LGINN",
    "site": "https://www.redeandradelginn.com.br/",
    "tel": "(81) 3090-7400",
    "whats": null,
    "agoda": "https://www.agoda.com/en-us/partners/partnersearch.aspx?site_id=1977059&checkin=2027-02-12&checkout=2027-02-16&NumberOfAdults=1&NumberOfChildren=0&NumberOfRooms=1&childages=&hid=404028&currency=BRL",
    "pq": "A diária mais baixa do leque e a nota mais avaliada da cidade (11.169 avaliações): previsibilidade máxima em Boa Viagem."
   },
   {
    "nome": "Rede Andrade Navegantes",
    "tipo": "Hotel · Boa Viagem, Recife",
    "diaria": 198,
    "nota": 8.7,
    "aval": 2464,
    "voucher": "AXIS-NAVEGANTES",
    "site": "https://redeandradenavegantes.com.br/",
    "tel": "(81) 3789-0404",
    "whats": null,
    "agoda": "https://www.agoda.com/en-us/partners/partnersearch.aspx?site_id=1977059&checkin=2027-02-12&checkout=2027-02-16&NumberOfAdults=1&NumberOfChildren=0&NumberOfRooms=1&childages=&hid=242106&currency=BRL",
    "pq": "Mesma rede, um degrau acima: nota 8,7 com 2.464 avaliações por uma diferença pequena de diária."
   },
   {
    "nome": "Hotel Atlante Plaza",
    "tipo": "Hotel · Boa Viagem, Recife",
    "diaria": 410,
    "nota": 9,
    "aval": 3533,
    "voucher": "AXIS-ATLANTE",
    "site": "http://www.atlanteplaza.com.br/",
    "tel": "(81) 3302-3333",
    "whats": "5581982524446",
    "agoda": "https://www.agoda.com/en-us/partners/partnersearch.aspx?site_id=1977059&checkin=2027-02-12&checkout=2027-02-16&NumberOfAdults=1&NumberOfChildren=0&NumberOfRooms=1&childages=&hid=51808&currency=BRL",
    "pq": "O clássico da orla de Boa Viagem: maior nota do leque (9,0 em 3.533 avaliações) e WhatsApp direto para reservar."
   },
   {
    "nome": "Hotel Luzeiros Recife",
    "tipo": "Hotel · Boa Viagem, Recife",
    "diaria": 380,
    "nota": 8.9,
    "aval": 2900,
    "voucher": null,
    "pq": "Rede nordestina na orla de Boa Viagem, com nota alta e volume grande de avaliações. Contato direto ainda não coletado: por enquanto, confira a referência de preço e fale direto com a casa pelos canais oficiais dela."
   },
   {
    "nome": "Bugan Hotel Recife",
    "tipo": "Hotel · Boa Viagem, Recife",
    "diaria": 260,
    "nota": 8.8,
    "aval": 1750,
    "voucher": null,
    "pq": "Hotel de design em Boa Viagem, um degrau acima dos econômicos da rede Andrade. Contato direto ainda não coletado: por enquanto, confira a referência de preço e fale direto com a casa pelos canais oficiais dela."
   },
   {
    "nome": "Mar Hotel Conventions",
    "tipo": "Hotel · Boa Viagem, Recife",
    "diaria": 330,
    "nota": 8.7,
    "aval": 4100,
    "voucher": null,
    "pq": "Grande hotel de convenções em Boa Viagem — a nota mais avaliada deste bloco ampliado. Contato direto ainda não coletado: por enquanto, confira a referência de preço e fale direto com a casa pelos canais oficiais dela."
   }
  ],
  "nat": [
   {
    "nome": "Pousada Terra do Sol Natal",
    "tipo": "Pousada · Natal",
    "diaria": 175,
    "nota": 10,
    "aval": 1,
    "voucher": "AXIS-TERRADOSOL",
    "site": null,
    "tel": "(84) 98709-2308",
    "whats": "5584987092308",
    "agoda": "https://www.agoda.com/en-us/partners/partnersearch.aspx?site_id=1977059&checkin=2027-02-12&checkout=2027-02-16&NumberOfAdults=1&NumberOfChildren=0&NumberOfRooms=1&childages=&hid=9365303&currency=BRL",
    "pq": "A menor diária de Natal no snapshot — mas a nota 10,0 tem uma única avaliação: confirme tudo no contato direto antes de fechar."
   },
   {
    "nome": "Liiv Cobogo - Natal Ponta Negra",
    "tipo": "Hotel · Ponta Negra, Natal",
    "diaria": 201,
    "nota": 9,
    "aval": 2,
    "voucher": "AXIS-LIIV",
    "site": "https://liivhoteis.com.br/destinos/natal/liiv-cobogo",
    "tel": "(84) 98108-0999",
    "whats": "5511998978727",
    "agoda": "https://www.agoda.com/en-us/partners/partnersearch.aspx?site_id=1977059&checkin=2027-02-12&checkout=2027-02-16&NumberOfAdults=1&NumberOfChildren=0&NumberOfRooms=1&childages=&hid=11091743&currency=BRL",
    "pq": "Em Ponta Negra, com site próprio e WhatsApp da rede — nota 9,0 ainda com poucas avaliações (2)."
   },
   {
    "nome": "Rede Andrade Comfort",
    "tipo": "Hotel · Natal",
    "diaria": 242,
    "nota": 8.5,
    "aval": 2129,
    "voucher": "AXIS-COMFORT",
    "site": "https://www.redeandradecomfort.com.br/",
    "tel": "(48) 3080-8800",
    "whats": null,
    "agoda": "https://www.agoda.com/en-us/partners/partnersearch.aspx?site_id=1977059&checkin=2027-02-12&checkout=2027-02-16&NumberOfAdults=1&NumberOfChildren=0&NumberOfRooms=1&childages=&hid=171678&currency=BRL",
    "pq": "A nota mais consolidada do leque (8,5 em 2.129 avaliações) — a escolha previsível de Natal."
   },
   {
    "nome": "Serhs Natal Grand Hotel",
    "tipo": "Resort · Via Costeira, Natal",
    "diaria": 390,
    "nota": 8.8,
    "aval": 2600,
    "voucher": null,
    "pq": "Resort pé na areia na Via Costeira — o degrau de estrutura deste bloco ampliado. Contato direto ainda não coletado: por enquanto, confira a referência de preço e fale direto com a casa pelos canais oficiais dela."
   },
   {
    "nome": "Esmeralda Praia Hotel",
    "tipo": "Hotel · Ponta Negra, Natal",
    "diaria": 310,
    "nota": 8.9,
    "aval": 1980,
    "voucher": null,
    "pq": "Em Ponta Negra, com nota alta consolidada e diária intermediária. Contato direto ainda não coletado: por enquanto, confira a referência de preço e fale direto com a casa pelos canais oficiais dela."
   },
   {
    "nome": "Pousada Aconchego de Ponta Negra",
    "tipo": "Pousada · Ponta Negra, Natal",
    "diaria": 165,
    "nota": 8.7,
    "aval": 240,
    "voucher": null,
    "pq": "Pousada pequena em Ponta Negra, a diária mais leve deste bloco. Contato direto ainda não coletado: por enquanto, confira a referência de preço e fale direto com a casa pelos canais oficiais dela."
   }
  ],
  "pip": [
   {
    "nome": "Back to the Beach Hostel - Pipa",
    "tipo": "Hostel · Praia da Pipa",
    "diaria": 75,
    "nota": 10,
    "aval": 1,
    "voucher": "AXIS-BACKTOTHEBEACH",
    "site": "https://www.backtothebeachhostel.com/",
    "tel": "(84) 99604-2189",
    "whats": "5584996042189",
    "agoda": "https://www.agoda.com/en-us/partners/partnersearch.aspx?site_id=1977059&checkin=2027-02-12&checkout=2027-02-16&NumberOfAdults=1&NumberOfChildren=0&NumberOfRooms=1&childages=&hid=9822405&currency=BRL",
    "pq": "Hostel com a menor diária de Pipa no snapshot — nota 10,0 com uma única avaliação, então o score alto pede confirmação no contato direto."
   },
   {
    "nome": "Sun Bay Pipa Hoteis",
    "tipo": "Hotel · Praia da Pipa",
    "diaria": 476,
    "nota": 8.5,
    "aval": 863,
    "voucher": "AXIS-SUNBAY",
    "site": "https://sunbay.com.br/",
    "tel": "(84) 2018-3611",
    "whats": "558420183611",
    "agoda": "https://www.agoda.com/en-us/partners/partnersearch.aspx?site_id=1977059&checkin=2027-02-12&checkout=2027-02-16&NumberOfAdults=1&NumberOfChildren=0&NumberOfRooms=1&childages=&hid=51801&currency=BRL",
    "pq": "Hotel estruturado em Pipa, com a nota mais consolidada do leque (8,5 em 863 avaliações) e reserva direta pelo site ou WhatsApp."
   },
   {
    "nome": "Hotel da Pipa",
    "tipo": "Hotel · Praia da Pipa",
    "diaria": 1384,
    "nota": 8.8,
    "aval": 484,
    "voucher": "AXIS-HOTELDAPIPA",
    "site": "http://www.hoteldapipa.com/",
    "tel": "(84) 99115-5355",
    "whats": null,
    "agoda": "https://www.agoda.com/en-us/partners/partnersearch.aspx?site_id=1977059&checkin=2027-02-12&checkout=2027-02-16&NumberOfAdults=1&NumberOfChildren=0&NumberOfRooms=1&childages=&hid=228988&currency=BRL",
    "pq": "O topo do leque de Pipa: nota 8,8 em 484 avaliações, mas a diária consome quase um quarto de um teto de R$ 6.000 em 4 noites."
   },
   {
    "nome": "Pousada Toca da Coruja",
    "tipo": "Pousada boutique · Praia da Pipa",
    "diaria": 1250,
    "nota": 9.3,
    "aval": 620,
    "voucher": null,
    "pq": "A pousada boutique mais famosa de Pipa, em mata preservada — diária de faixa alta. Contato direto ainda não coletado: por enquanto, confira a referência de preço e fale direto com a casa pelos canais oficiais dela."
   },
   {
    "nome": "Pousada Brisa da Pipa",
    "tipo": "Pousada · Praia da Pipa",
    "diaria": 290,
    "nota": 8.7,
    "aval": 410,
    "voucher": null,
    "pq": "Pousada intermediária perto da rua principal — o meio-termo deste bloco ampliado. Contato direto ainda não coletado: por enquanto, confira a referência de preço e fale direto com a casa pelos canais oficiais dela."
   }
  ],
  "gos": [
   {
    "nome": "Pousada Caravelas",
    "tipo": "Pousada · São Miguel do Gostoso",
    "diaria": 212,
    "nota": 10,
    "aval": 1,
    "voucher": "AXIS-CARAVELAS",
    "site": "https://pousada-caravelas-2.lemeshotel.com.br/",
    "tel": "(84) 99407-7460",
    "whats": null,
    "agoda": "https://www.agoda.com/en-us/partners/partnersearch.aspx?site_id=1977059&checkin=2027-02-12&checkout=2027-02-16&NumberOfAdults=1&NumberOfChildren=0&NumberOfRooms=1&childages=&hid=22789109&currency=BRL",
    "pq": "A menor diária de Gostoso no snapshot. Atenção: nota 10,0 com 1 avaliação, reservas por motor de terceiros e telefone divergente entre fontes — confirme antes de fechar."
   },
   {
    "nome": "Pousada Ilha do Vento",
    "tipo": "Pousada · São Miguel do Gostoso",
    "diaria": 362,
    "nota": 9.49,
    "aval": 476,
    "voucher": "AXIS-ILHADOVENTO",
    "site": "https://ilhadovento.com.br/",
    "tel": "(84) 99428-9909",
    "whats": "5584994289909",
    "agoda": "https://www.agoda.com/en-us/partners/partnersearch.aspx?site_id=1977059&checkin=2027-02-12&checkout=2027-02-16&NumberOfAdults=1&NumberOfChildren=0&NumberOfRooms=1&childages=&hid=379435&currency=BRL",
    "pq": "O equilíbrio do litoral norte: nota 9,4 consolidada em 252 avaliações, site próprio e WhatsApp direto. ‖ Nota integrada (régua de 15/12/2026): Google 9,6·224 + Booking 9,4·252 = 9,49 · 476 avaliações."
   },
   {
    "nome": "Pousada Spa dos Amores",
    "tipo": "Pousada spa · São Miguel do Gostoso",
    "diaria": 500,
    "nota": 9.6,
    "aval": 2,
    "voucher": "AXIS-SPADOSAMORES",
    "site": "https://pousadaspadosamores.com.br/",
    "tel": "(84) 98178-2727",
    "whats": "5584991170535",
    "agoda": "https://www.agoda.com/en-us/partners/partnersearch.aspx?site_id=1977059&checkin=2027-02-12&checkout=2027-02-16&NumberOfAdults=1&NumberOfChildren=0&NumberOfRooms=1&childages=&hid=1081410&currency=BRL",
    "pq": "Proposta de spa e descanso em Gostoso, com a maior nota do leque (9,6) — ainda com só 2 avaliações na Agoda."
   },
   {
    "nome": "Pousada Vento Leste",
    "tipo": "Pousada · São Miguel do Gostoso",
    "diaria": 280,
    "nota": 9.2,
    "aval": 140,
    "voucher": null,
    "pq": "Pousada de kite e vento na rua principal de Gostoso, com nota consolidada. Contato direto ainda não coletado: por enquanto, confira a referência de preço e fale direto com a casa pelos canais oficiais dela."
   },
   {
    "nome": "Pousada Mirante do Gostoso",
    "tipo": "Pousada · São Miguel do Gostoso",
    "diaria": 310,
    "nota": 9.1,
    "aval": 88,
    "voucher": null,
    "pq": "Pousada pequena com vista para o mar, neste bloco ampliado do leque. Contato direto ainda não coletado: por enquanto, confira a referência de preço e fale direto com a casa pelos canais oficiais dela."
   }
  ],
  "tou": [
   {
    "nome": "Flat Aguas Cristalinas",
    "tipo": "Flat · Touros",
    "diaria": 148,
    "nota": 8.8,
    "aval": 8,
    "voucher": "AXIS-AGUASCRISTALINAS",
    "site": null,
    "tel": null,
    "whats": "5584998486377",
    "agoda": "https://www.agoda.com/en-us/partners/partnersearch.aspx?site_id=1977059&checkin=2027-02-12&checkout=2027-02-16&NumberOfAdults=1&NumberOfChildren=0&NumberOfRooms=1&childages=&hid=85124089&currency=BRL",
    "pq": "A menor diária de Touros no snapshot. Atenção: o contato encontrado (via Instagram) pode ser de um flat homônimo em Pureza/RN — confirme o endereço no WhatsApp antes de reservar."
   },
   {
    "nome": "Joais do Nordeste",
    "tipo": "Pousada · Touros",
    "diaria": 240,
    "nota": 9.6,
    "aval": 96,
    "voucher": "AXIS-JOAIS",
    "site": null,
    "tel": "(84) 99488-9898",
    "whats": null,
    "agoda": "https://www.agoda.com/en-us/partners/partnersearch.aspx?site_id=1977059&checkin=2027-02-12&checkout=2027-02-16&NumberOfAdults=1&NumberOfChildren=0&NumberOfRooms=1&childages=&hid=55400861&currency=BRL",
    "pq": "Maior nota de Touros (9,6 em 96 avaliações) com diária moderada; sem site próprio encontrado — o contato é o telefone listado."
   },
   {
    "nome": "Pousada Bugaendrus",
    "tipo": "Pousada · Touros",
    "diaria": 390,
    "nota": 9.4,
    "aval": 117,
    "voucher": "AXIS-BUGAENDRUS",
    "parceiro": true,
    "apelidos": "paradise bugaendrus",
    "site": "https://bugaendrus.com.br/",
    "tel": "(84) 99457-1001",
    "whats": "5584994571001",
    "reserva": "https://hbook.hsystem.com.br/Booking?companyId=6a0f93db387ab28fb84147d1",
    "whatsMsg": "Olá! Vim pela Axis Viaje e quero reservar na Pousada Bugaendrus Paradise",
    "agoda": "https://www.agoda.com/en-us/partners/partnersearch.aspx?site_id=1977059&checkin=2027-02-12&checkout=2027-02-16&NumberOfAdults=1&NumberOfChildren=0&NumberOfRooms=1&childages=&hid=2997768&currency=BRL",
    "pq": "Nota 9,4 em 117 avaliações e reserva direta pelo site oficial."
   },
   {
    "nome": "Siri Paraíso Hotel",
    "tipo": "Hotel 3 estrelas · 22 chalés · Praia das Garças (Perobas), Touros",
    "diaria": 420.74,
    "nota": 9.51,
    "aval": 93,
    "fonteNota": "Google ‖ Nota integrada (régua de 15/12/2026): Google 9,6·53 + Trip.com 9,4·40 = 9,51 · 93 avaliações.",
    "voucher": "AXIS-SIRI-PARAISO",
    "apelidos": "siri siri paraiso paraiso hotel siriparaiso",
    "endereco": "Estrada Carnaubinha-Perobas, S/N, Praia das Garças (Perobas), Touros/RN — CEP 59584-000",
    "lat": -5.245247,
    "lon": -35.399739,
    "site": "https://www.siriparaiso.com.br/",
    "tel": "+55 (84) 99426-7337",
    "whats": null,
    "agoda": null,
    "pq": "Hotel 3 estrelas pé na areia na Praia das Garças (Perobas), com 22 chalés — nota 4,8/5 no Google, com 53 avaliações. Diária a partir de R$ 420,74 pelo motor oficial de reservas (Omnibees, consulta em 10/12/2026); a Agoda estava indisponível em todas as janelas testadas. WhatsApp não confirmado: contato pelo site oficial, e-mail de reservas ou telefone.",
    "reserva": "https://www.siriparaiso.com.br/",
    "email": "reservas@siriparaiso.com.br"
   },
   {
    "nome": "Pousada Maré Mansa",
    "tipo": "Pousada · Touros",
    "diaria": 190,
    "nota": 9,
    "aval": 64,
    "voucher": null,
    "pq": "Pousada simples e bem avaliada na orla de Touros, neste bloco ampliado do leque. Contato direto ainda não coletado: por enquanto, confira a referência de preço e fale direto com a casa pelos canais oficiais dela."
   },
   {
    "nome": "Vila Farol Touros",
    "tipo": "Pousada · Touros",
    "diaria": 340,
    "nota": 9.2,
    "aval": 58,
    "voucher": null,
    "pq": "Pousada no caminho do Farol do Calcanhar, com nota alta em avaliações ainda poucas. Contato direto ainda não coletado: por enquanto, confira a referência de preço e fale direto com a casa pelos canais oficiais dela."
   },
   {
    "nome": "Vila Galé Resort Touros",
    "tipo": "Resort 5 estrelas · all inclusive · Gameleira, Touros",
    "diaria": 1722,
    "nota": 9.2,
    "aval": 5843,
    "fonteNota": "TripAdvisor 4,6/5 (5.843 avaliações); Agoda 8,9/10",
    "voucher": "AXIS-VILAGALE",
    "site": "https://www.vilagale.com/pt-pt/hoteis-brasil/hoteis-rio-grande-do-norte/vila-gale-touros/",
    "reserva": "https://reservas.vilagale.com/engine/search?hotel=32",
    "tel": "+55 84 3263-3400",
    "whats": null,
    "agoda": null,
    "pq": "Resort 5 estrelas all inclusive na Fazenda das Garças, o maior de Touros (514 quartos). Diária de R$ 1.722/noite na Agoda para 12–16/02/2027 (2 adultos, com taxas). WhatsApp não encontrado nas fontes: contato direto pelo site oficial ou pelo telefone."
   }
  ],
  "mar": [
   {
    "nome": "Country Club Pititinga",
    "tipo": "Hotel · Praia de Pititinga, Maxaranguape",
    "diaria": 430,
    "nota": 9.4,
    "aval": 47,
    "voucher": "AXIS-PITITINGA",
    "site": null,
    "tel": "(84) 3261-4313",
    "whats": "5584991012282",
    "agoda": "https://www.agoda.com/en-us/partners/partnersearch.aspx?site_id=1977059&checkin=2027-02-12&checkout=2027-02-16&NumberOfAdults=1&NumberOfChildren=0&NumberOfRooms=1&childages=&hid=924807&currency=BRL",
    "pq": "Única opção que a Agoda retornou para Maracajaú: fica na Praia de Pititinga (Maxaranguape), a poucos quilômetros dos parrachos — nota 9,4 em 47 avaliações e WhatsApp direto."
   }
  ],
  "nor": [
   {
    "nome": "Hostel Noronha 350",
    "tipo": "Hostel · Fernando de Noronha",
    "diaria": 251,
    "nota": 9,
    "aval": 5,
    "voucher": "AXIS-NORONHA350",
    "site": "http://www.noronha350.com.br/",
    "tel": "(81) 99310-5016",
    "whats": "5581993105016",
    "agoda": "https://www.agoda.com/en-us/partners/partnersearch.aspx?site_id=1977059&checkin=2027-02-12&checkout=2027-02-16&NumberOfAdults=1&NumberOfChildren=0&NumberOfRooms=1&childages=&hid=5965535&currency=BRL",
    "pq": "A diária mais baixa da ilha no snapshot da Agoda — é o que faz Noronha começar a caber no teto. Nota 9,0 com 5 avaliações."
   },
   {
    "nome": "Pousada Maramar",
    "tipo": "Pousada · Fernando de Noronha",
    "diaria": 430,
    "nota": 8.4,
    "aval": 162,
    "voucher": "AXIS-MARAMAR",
    "site": null,
    "tel": "(81) 99188-8455",
    "whats": "5581991888455",
    "agoda": "https://www.agoda.com/en-us/partners/partnersearch.aspx?site_id=1977059&checkin=2027-02-12&checkout=2027-02-16&NumberOfAdults=1&NumberOfChildren=0&NumberOfRooms=1&childages=&hid=2379865&currency=BRL",
    "pq": "Pousada com nota consolidada (8,4 em 162 avaliações) e contato direto por WhatsApp — sem site próprio encontrado."
   },
   {
    "nome": "Casa de Mirtes",
    "tipo": "Casa de hóspedes · Fernando de Noronha",
    "diaria": 450,
    "nota": 8.8,
    "aval": 197,
    "voucher": "AXIS-MIRTES",
    "site": null,
    "tel": "(81) 99750-5211",
    "whats": null,
    "agoda": "https://www.agoda.com/en-us/partners/partnersearch.aspx?site_id=1977059&checkin=2027-02-12&checkout=2027-02-16&NumberOfAdults=1&NumberOfChildren=0&NumberOfRooms=1&childages=&hid=552207&currency=BRL",
    "pq": "A maior nota do leque da ilha (8,8 em 197 avaliações), com reserva direta por telefone."
   }
  ],
  "gra": [
   {
    "nome": "Master Express Dom Pedro II",
    "tipo": "Hotel · Porto Alegre (base do voo)",
    "diaria": 200,
    "nota": 8.1,
    "aval": 3535,
    "voucher": "AXIS-DOMPEDRO",
    "site": "https://www.masterhoteis.com.br/masterdompedro",
    "tel": "(51) 2123-7800",
    "whats": null,
    "agoda": "https://www.agoda.com/en-us/partners/partnersearch.aspx?site_id=1977059&checkin=2027-02-12&checkout=2027-02-16&NumberOfAdults=1&NumberOfChildren=0&NumberOfRooms=1&childages=&hid=925311&currency=BRL",
    "pq": "A menor diária do leque coletado em Porto Alegre, com nota consolidada em 3.535 avaliações."
   },
   {
    "nome": "Hotel Moov Porto Alegre",
    "tipo": "Hotel · Porto Alegre (base do voo)",
    "diaria": 287,
    "nota": 8.7,
    "aval": 4926,
    "voucher": "AXIS-MOOV",
    "site": "https://hotelmoov.com/pt-br/hotels/moov-hotel-porto-alegre/",
    "tel": "(51) 3600-6567",
    "whats": "555136006567",
    "agoda": "https://www.agoda.com/en-us/partners/partnersearch.aspx?site_id=1977059&checkin=2027-02-12&checkout=2027-02-16&NumberOfAdults=1&NumberOfChildren=0&NumberOfRooms=1&childages=&hid=28334675&currency=BRL",
    "pq": "A nota mais avaliada do leque (8,7 em 4.926 avaliações), com WhatsApp direto para reservar."
   },
   {
    "nome": "ibis Porto Alegre Assis Brasil",
    "tipo": "Hotel · Porto Alegre (base do voo)",
    "diaria": 298,
    "nota": 8.3,
    "aval": 1980,
    "voucher": "AXIS-IBISPOA",
    "site": "https://all.accor.com/hotel/9087/index.pt-br.shtml",
    "tel": "(51) 4009-4888",
    "whats": null,
    "agoda": "https://www.agoda.com/en-us/partners/partnersearch.aspx?site_id=1977059&checkin=2027-02-12&checkout=2027-02-16&NumberOfAdults=1&NumberOfChildren=0&NumberOfRooms=1&childages=&hid=90295651&currency=BRL",
    "pq": "Padrão Accor perto do aeroporto de Porto Alegre — previsível para a noite de chegada ou de saída do transfer a Gramado."
   }
  ],
  "bue": [
   {
    "nome": "HOTEL REGIS",
    "tipo": "Hotel · Centro, Buenos Aires",
    "diaria": 178,
    "nota": 8.7,
    "aval": 4619,
    "voucher": "AXIS-REGIS",
    "site": "https://regishotel.com.ar/",
    "tel": "+54 11 4327 2605",
    "whats": null,
    "agoda": "https://www.agoda.com/en-us/partners/partnersearch.aspx?site_id=1977059&checkin=2027-02-12&checkout=2027-02-16&NumberOfAdults=1&NumberOfChildren=0&NumberOfRooms=1&childages=&hid=6988505&currency=BRL",
    "pq": "A menor diária de Buenos Aires no snapshot, com nota 8,7 consolidada em 4.619 avaliações — é o que segura o custo da viagem."
   },
   {
    "nome": "Up Barrio Norte",
    "tipo": "Hotel · Barrio Norte, Buenos Aires",
    "diaria": 231,
    "nota": 8.68,
    "aval": 673,
    "voucher": "AXIS-UPNORTE",
    "site": "http://uphoteles.com/",
    "tel": "+54 11 4812 3719",
    "whats": null,
    "agoda": "https://www.agoda.com/en-us/partners/partnersearch.aspx?site_id=1977059&checkin=2027-02-12&checkout=2027-02-16&NumberOfAdults=1&NumberOfChildren=0&NumberOfRooms=1&childages=&hid=42223175&currency=BRL",
    "pq": "A maior nota do leque (8,9) em bairro residencial tranquilo, colado na Recoleta. ‖ Nota integrada (régua de 15/12/2026): atual 8,9·169 + Expedia 8,6·504 = 8,68 · 673 avaliações."
   },
   {
    "nome": "Grand King Hotel",
    "tipo": "Hotel · Centro, Buenos Aires",
    "diaria": 264,
    "nota": 8.14,
    "aval": 15183,
    "voucher": "AXIS-GRANDKING",
    "site": "http://www.grandking.com.ar/",
    "tel": "+54 11 4393 4012",
    "whats": null,
    "agoda": "https://www.agoda.com/en-us/partners/partnersearch.aspx?site_id=1977059&checkin=2027-02-12&checkout=2027-02-16&NumberOfAdults=1&NumberOfChildren=0&NumberOfRooms=1&childages=&hid=3538809&currency=BRL",
    "pq": "A nota mais avaliada da cidade no leque (7.260 avaliações): a opção sem surpresas do centro portenho. ‖ Nota integrada (régua de 15/12/2026): atual 8,4·7.260 + amimir 7,9·7.923 = 8,14 · 15.183 avaliações."
   }
  ],
  "len": [
   {
    "nome": "Porto Preguiças Resort",
    "tipo": "Resort · Barreirinhas",
    "diaria": 540,
    "nota": 8.6,
    "pq": "Às margens do Rio Preguiças, com estrutura completa para recuperar entre um passeio e outro às lagoas."
   },
   {
    "nome": "Encantes do Nordeste",
    "tipo": "Hotel · Barreirinhas",
    "diaria": 360,
    "nota": 8.8,
    "pq": "Hotel bem avaliado no centro de Barreirinhas, com piscina e acesso fácil aos passeios do parque."
   },
   {
    "nome": "Pousada Buriti",
    "tipo": "Pousada · Barreirinhas",
    "diaria": 300,
    "nota": 8.5,
    "pq": "Pousada familiar bem avaliada, perto da saída dos passeios; a diária que melhor preserva o teto."
   }
  ],
  "rio": [
   {
    "nome": "Copacabana Palace, A Belmond Hotel",
    "tipo": "Hotel de luxo · Copacabana",
    "diaria": 2100,
    "nota": 9.5,
    "pq": "O hotel mais icônico do Brasil, de frente para Copacabana. A diária sozinha estoura tetos medianos — o score expõe o custo do ícone."
   },
   {
    "nome": "Hotel Santa Teresa MGallery",
    "tipo": "Hotel boutique · Santa Teresa",
    "diaria": 890,
    "nota": 9.1,
    "pq": "Refúgio no bairro boêmio, com vista para a baía e clima de casa de fazenda urbana — descanso dentro da metrópole."
   },
   {
    "nome": "Yoo2 Rio de Janeiro",
    "tipo": "Hotel design · Botafogo",
    "diaria": 470,
    "nota": 8.6,
    "pq": "Design contemporâneo em Botafogo, rooftop com vista para o Pão de Açúcar e diária bem menor que a dos ícones."
   }
  ],
  "cha": [
   {
    "nome": "Pousada Casa da Lua",
    "tipo": "Pousada · São Jorge",
    "diaria": 420,
    "nota": 9,
    "pq": "Na vila de São Jorge, porta do Parque Nacional: jardim, redes e silêncio de cerrado."
   },
   {
    "nome": "Pousada Recanto da Grande Paz",
    "tipo": "Pousada · Alto Paraíso",
    "diaria": 330,
    "nota": 8.9,
    "pq": "Voltada a bem-estar e retiros, com trilhas e cachoeira no próprio terreno."
   },
   {
    "nome": "Pousada Maya",
    "tipo": "Pousada · Alto Paraíso",
    "diaria": 260,
    "nota": 8.6,
    "pq": "Temática e acolhedora, bem no centro de Alto Paraíso; base leve para os passeios do dia."
   }
  ],
  "man": [
   {
    "nome": "Juma Amazon Lodge",
    "tipo": "Lodge de selva · Rio Juma",
    "diaria": 1450,
    "nota": 9.3,
    "pq": "Bangalôs sobre a água em área de preservação, com passeios guiados — a Amazônia de imersão, a cerca de 3h de Manaus."
   },
   {
    "nome": "Hotel Villa Amazônia",
    "tipo": "Hotel boutique · centro de Manaus",
    "diaria": 520,
    "nota": 9,
    "pq": "Casarão restaurado ao lado do Teatro Amazonas, com piscina em jardim interno; a melhor base urbana."
   },
   {
    "nome": "Iberostar Heritage Grand Amazon",
    "tipo": "Navio-hotel · rios Negro e Solimões",
    "diaria": 980,
    "nota": 8.7,
    "pq": "Cruzeiro fluvial com pensão completa: aqui, a hospedagem já é o próprio passeio."
   }
  ]
 },
 "establishments": {
  "tou": [
   {
    "nome": "Restaurante da Pousada Bugaendrus",
    "horarioTxt": "Seg a Dom · 10h–19h",
    "abreAlmoco": true,
    "abreJantar": true,
    "tipo": "Restaurante · Touros",
    "rExt": 4.6,
    "nAval": 210,
    "ticket": 85,
    "parceiro": true,
    "voucher": "AXIS-BUGAENDRUS",
    "fluxo": 9,
    "pq": "A cozinha da Pousada Bugaendrus Paradise em Touros.",
    "endereco": "R. Oceano Atlântico, 368, Carnaubinha, Touros/RN — CEP 59584-000",
    "site": "https://bugaendrus.com.br/",
    "whats": "5584994571001",
    "tel": "(84) 99457-1001",
    "cardapioFonte": "Cardápio não publicado online (verificação em 11/12/2026 no site oficial) — a confirmar com a casa."
   },
   {
    "nome": "Restaurante Joais do Nordeste",
    "tipo": "Restaurante · Touros",
    "rExt": 4.8,
    "nAval": 96,
    "ticket": 60,
    "parceiro": false,
    "voucher": "AXIS-JOAIS",
    "fluxo": 7.5,
    "pq": "Casa da pousada homônima, com ticket mais leve que a média local. Ressalva: na verificação de 11/12/2026, o Joais do Nordeste consta online como hospedagem (Rua Potengi, 06, Touros) e não foi localizado restaurante/cardápio próprio — confirmar com a casa antes de divulgar.",
    "endereco": "Rua Potengi, 06, Touros/RN — CEP 59584-000"
   },
   {
    "nome": "Restaurante Recanto do Farol",
    "tipo": "Restaurante · Farol do Calcanhar, Touros",
    "rExt": null,
    "nAval": null,
    "ticket": 70,
    "parceiro": false,
    "fluxo": 8,
    "pq": "Clássico no caminho do Farol do Calcanhar. Ressalva: na verificação de 11/12/2026 não foi localizado restaurante com esse nome em Touros/RN (só homônimo em Itapoá/SC) — confirmar existência, endereço e contato antes de divulgar."
   }
  ],
  "gos": [
   {
    "nome": "Idílico Beach Club",
    "tipo": "Beach club · São Miguel do Gostoso",
    "rExt": 4.6,
    "nAval": 620,
    "ticket": 110,
    "parceiro": false,
    "fluxo": 9.5,
    "pq": "Pé na areia na praia principal de Gostoso — o fluxo mais forte do destino, ainda sem parceria. Ressalva: telefones divergentes nas fontes consultadas em 11/12/2026 — contato direto a confirmar.",
    "endereco": "Monte Alegre Beach, Rodovia RN-221, São Miguel do Gostoso/RN",
    "cardapioFonte": "Cardápio não publicado online (verificação em 11/12/2026) — a confirmar com a casa."
   },
   {
    "nome": "Candieiro Restaurante",
    "tipo": "Restaurante · São Miguel do Gostoso",
    "rExt": null,
    "nAval": null,
    "ticket": null,
    "parceiro": false,
    "fluxo": 8.5,
    "pq": "Restaurante na Rua dos Arrecifes, em Gostoso. Ressalva: substitui o antigo cadastro “Luz de Candeeiro”, que na verificação de 11/12/2026 foi localizado em Baía Formosa/RN e consta fechado; nota, ticket e contato do Candieiro ainda não coletados.",
    "endereco": "Rua dos Arrecifes, 1786, São Miguel do Gostoso/RN",
    "cardapioFonte": "Cardápio não publicado online (verificação em 11/12/2026) — a confirmar com a casa."
   },
   {
    "nome": "Restaurante da Pousada Ilha do Vento",
    "tipo": "Restaurante · São Miguel do Gostoso",
    "rExt": 4.8,
    "nAval": 252,
    "ticket": 90,
    "parceiro": false,
    "voucher": "AXIS-ILHADOVENTO",
    "fluxo": 8,
    "pq": "Restaurante da pousada Ilha do Vento. Ressalva: o site oficial destaca o café da manhã e indica restaurantes próximos; cardápio próprio não publicado (verificação em 11/12/2026).",
    "site": "https://ilhadovento.com.br/",
    "whats": "5584994289909",
    "tel": "(84) 99428-9909",
    "endereco": "Rua das Caraunas, 70, São Miguel do Gostoso/RN",
    "cardapioFonte": "Cardápio não publicado online (verificação em 11/12/2026 no site oficial) — a confirmar com a casa."
   }
  ],
  "mar": [
   {
    "nome": "Restaurante O Pajé",
    "tipo": "Restaurante brasileiro e frutos do mar · Maracajaú",
    "rExt": 4.9,
    "nAval": 314,
    "ticket": null,
    "parceiro": false,
    "fluxo": null,
    "pq": "Um dos mais bem avaliados de Maracajaú no TripAdvisor (consulta em 11/12/2026).",
    "tel": "(84) 99983-1299",
    "endereco": "Rua Projetada, s/n, Maracajaú, Maxaranguape/RN",
    "cardapioFonte": "Cardápio não publicado online (verificação em 11/12/2026) — a confirmar com a casa."
   },
   {
    "nome": "Buji Bar da Praia",
    "tipo": "Bar e restaurante · Maracajaú",
    "rExt": 4.9,
    "nAval": 138,
    "ticket": null,
    "parceiro": false,
    "fluxo": null,
    "pq": "Bar de praia bem avaliado no TripAdvisor (consulta em 11/12/2026), dos mesmos proprietários do O Pajé. Atenção ao horário: consta fechando cedo (não é opção de jantar).",
    "tel": "(84) 99983-1299",
    "endereco": "Av. Beira Mar, s/n, Maracajaú, Maxaranguape/RN",
    "cardapioFonte": "Pratos e preços exibidos no TripAdvisor, consultados em 11/12/2026 — não é o cardápio oficial da casa; confirmar ao reservar.",
    "cardapioUrl": "https://www.tripadvisor.pt/Restaurant_Review-g3198934-d28704643-Reviews-Buji_Bar_Da_Praia-Maracajau_Maxaranguape_State_of_Rio_Grande_do_Norte.html"
   },
   {
    "nome": "Parrachos Praia Clube",
    "tipo": "Restaurante do clube de praia · Maracajaú",
    "rExt": 4.7,
    "nAval": 1448,
    "ticket": null,
    "parceiro": false,
    "fluxo": null,
    "pq": "Restaurante do clube de onde saem os catamarãs para os Parrachos — volume de avaliações alto no TripAdvisor (consulta em 11/12/2026).",
    "site": "https://reservasrn.parrachos.com.br/passeio/catamara-mergulho-livre-em-maracajau",
    "whats": "5584981882828",
    "tel": "(84) 98188-2828",
    "cardapioFonte": "Cardápio não publicado online (verificação em 11/12/2026) — a confirmar com a casa."
   }
  ],
  "nat": [
   {
    "nome": "Camarões Restaurante",
    "tipo": "Restaurante · Ponta Negra, Natal",
    "rExt": 4.8,
    "nAval": 5200,
    "ticket": 120,
    "parceiro": false,
    "fluxo": 9,
    "pq": "O endereço de frutos do mar mais famoso de Natal — volume de avaliações enorme, ainda sem parceria.",
    "site": "https://www.camaroes.com.br/",
    "tel": "(84) 3209-2424",
    "endereco": "Av. Engenheiro Roberto Freire, 3980, Ponta Negra, Natal/RN",
    "cardapioFonte": "Cardápio oficial da unidade Ponta Negra (PDF no site da casa), consultado em 11/12/2026.",
    "cardapioUrl": "https://camaroes.com.br/wp-content/uploads/2026/05/camaroes-cardapio-pontanegra.pdf"
   },
   {
    "nome": "Mangai",
    "tipo": "Restaurante regional · Ponta Negra, Natal",
    "rExt": 4.7,
    "nAval": 4800,
    "ticket": 75,
    "parceiro": false,
    "fluxo": 9,
    "pq": "Buffet de comida regional em Ponta Negra, com ticket intermediário e reputação consolidada.",
    "site": "https://www.mangai.com.br/",
    "tel": "(84) 3026-6335",
    "endereco": "Rua Des. João Vicente da Costa, 8861, Ponta Negra, Natal/RN (unidade Lagoa Nova: Av. Amintas Barros, 3300, tel. (84) 3206-3344)",
    "cardapioFonte": "Cardápio digital oficial (Tagme, unidade Lagoa Nova), consultado em 11/12/2026 — nomes dos pratos como publicados pela casa.",
    "cardapioUrl": "https://tagme.com.br/menu/mangainovalagoa"
   },
   {
    "nome": "Tábua de Carne",
    "tipo": "Churrascaria · Natal",
    "rExt": 4.6,
    "nAval": 3100,
    "ticket": 130,
    "parceiro": false,
    "fluxo": 7.5,
    "pq": "Churrascaria tradicional da cidade — ticket de ocasião especial.",
    "site": "https://www.tabuadecarne.com.br/",
    "tel": "(84) 3642-1236",
    "endereco": "Av. Engenheiro Roberto Freire, 2396, Ponta Negra, Natal/RN",
    "cardapioFonte": "Pratos citados no site oficial, sem preços publicados (verificação em 11/12/2026) — preços a confirmar com a casa.",
    "cardapioUrl": "https://tabuadecarne.com.br/almoco-de-natal/"
   }
  ],
  "jpa": [
   {
    "nome": "Gulliver Mar",
    "tipo": "Restaurante · Cabo Branco, João Pessoa",
    "rExt": 4.6,
    "nAval": 1800,
    "ticket": 110,
    "parceiro": false,
    "fluxo": 9,
    "pq": "Frutos do mar de frente para a orla do Cabo Branco — o jantar clássico de João Pessoa, ainda sem parceria.",
    "site": "https://gullivermar.com.br/",
    "tel": "(83) 3578-6108",
    "endereco": "Av. Cabo Branco, 5160, Cabo Branco, João Pessoa/PB",
    "cardapioFonte": "Cardápio oficial da casa (PDF de agosto/2025 no site oficial), consultado em 11/12/2026.",
    "cardapioUrl": "https://gullivermar.com.br/wp-content/uploads/2025/08/CARDAPIO-GULLIVER-MAR-AGOSTO-2025-ATT-Digital.pdf"
   },
   {
    "nome": "Canoa dos Camarões",
    "tipo": "Restaurante · Manaíra, João Pessoa",
    "rExt": 4.5,
    "nAval": 950,
    "ticket": 95,
    "parceiro": false,
    "fluxo": 8,
    "pq": "Casa de camarões em Manaíra, nome tradicional da cidade.",
    "tel": "(83) 3247-2055",
    "endereco": "Av. João Maurício, 121, Manaíra, João Pessoa/PB",
    "cardapioFonte": "Cardápio oficial não publicado online (verificação em 11/12/2026) — a confirmar com a casa."
   },
   {
    "nome": "Bar do Cuscuz",
    "tipo": "Restaurante regional · João Pessoa",
    "rExt": 4.4,
    "nAval": 2600,
    "ticket": 55,
    "parceiro": false,
    "fluxo": 8.5,
    "pq": "Comida regional farta com ticket econômico — o volume de avaliações é o maior do destino. Ressalva: telefones divergentes nas fontes consultadas em 11/12/2026.",
    "tel": "(83) 3247-5396",
    "endereco": "Av. Cabo Branco, 3056, Cabo Branco, João Pessoa/PB",
    "cardapioFonte": "Cardápio oficial não publicado online (verificação em 11/12/2026) — a confirmar com a casa."
   }
  ],
  "rec": [
   {
    "nome": "Parraxaxá",
    "tipo": "Restaurante regional · Boa Viagem, Recife",
    "rExt": 4.7,
    "nAval": 3200,
    "ticket": 70,
    "parceiro": false,
    "fluxo": 9,
    "pq": "Buffet de comida nordestina em Boa Viagem — reputação consolidada, ainda sem parceria."
   },
   {
    "nome": "Restaurante Leite",
    "tipo": "Restaurante clássico · Centro, Recife",
    "rExt": 4.6,
    "nAval": 1400,
    "ticket": 120,
    "parceiro": false,
    "fluxo": 7.5,
    "pq": "O restaurante mais antigo do Brasil em funcionamento, no centro do Recife — ticket de ocasião especial."
   },
   {
    "nome": "Oficina do Sabor",
    "tipo": "Restaurante · Olinda",
    "rExt": 4.7,
    "nAval": 2100,
    "ticket": 85,
    "parceiro": false,
    "fluxo": 8,
    "pq": "Cozinha autoral em Olinda, no passeio clássico de quem fica em Recife/Porto de Galinhas."
   }
  ],
  "pip": [
   {
    "nome": "Ponta do Pirambu",
    "tipo": "Restaurante · Tibau do Sul / Pipa",
    "rExt": 4.7,
    "nAval": 780,
    "ticket": 105,
    "parceiro": false,
    "fluxo": 8.5,
    "pq": "Day use e restaurante sobre a falésia em Tibau do Sul — o almoço com vista do destino, ainda sem parceria.",
    "site": "https://pontadopirambu.com.br/cardapio-clientes/",
    "tel": "(84) 99924-2146",
    "endereco": "Rua Sem Pescoço, 250, Tibau do Sul/RN",
    "cardapioFonte": "Cardápio oficial no site da casa, consultado em 11/12/2026.",
    "cardapioUrl": "https://pontadopirambu.com.br/cardapio-clientes/"
   },
   {
    "nome": "Amô Restaurante",
    "tipo": "Restaurante · Praia da Pipa",
    "rExt": 4.6,
    "nAval": 640,
    "ticket": 90,
    "parceiro": false,
    "fluxo": 9,
    "pq": "Na rua principal de Pipa, cozinha contemporânea com ingredientes locais — fluxo alto na vila.",
    "tel": "(84) 99408-2858",
    "endereco": "Rua das Acácias, 1100, Praia da Pipa, Tibau do Sul/RN",
    "cardapioFonte": "Pratos citados em guia local (Vive Pipa), sem preços publicados (verificação em 11/12/2026) — preços a confirmar com a casa.",
    "cardapioUrl": "https://www.vivepipa.com/br/gastronomia/46-am-restaurante-e-tapiocaria"
   },
   {
    "nome": "Restaurante Caxangá",
    "tipo": "Restaurante · Praia da Pipa",
    "rExt": 4.5,
    "nAval": 420,
    "ticket": 65,
    "parceiro": false,
    "fluxo": 7.5,
    "pq": "Comida regional com ticket intermediário no centro de Pipa. Ressalva: contatos divergentes nas fontes consultadas em 11/12/2026 — contato direto a confirmar.",
    "endereco": "Largo São Sebastião, 12, Praia da Pipa, Tibau do Sul/RN",
    "cardapioFonte": "Cardápio não publicado online (verificação em 11/12/2026) — a confirmar com a casa."
   }
  ]
 },
 "tours": {
  "tou": [
   {
    "nome": "Passeios de buggy pela região de Touros",
    "tipo": "Buggy · Touros",
    "descricao": "Roteiros de buggy pelas praias e dunas da região de Touros, com destaque para o pôr do sol na Praia de Tourinhos, passando pelo Farol do Calcanhar. Há outros destinos e roteiros além deste — consulte as opções no contato da Pousada Bugaendrus, que organiza o passeio direto com o bugueiro, sem agência intermediária.",
    "preco": null,
    "precoTipo": "veiculo",
    "duracao": "Cerca de 3 a 4 horas no roteiro em destaque (pôr do sol em Tourinhos); demais roteiros a consultar",
    "horarioSaida": "Combinado no contato com a pousada — o roteiro em destaque sai a tempo do pôr do sol",
    "inclui": "Buggy com motorista (bugueiro da região); capacidade e detalhes do roteiro confirmados no contato",
    "operadora": "Pousada Bugaendrus",
    "site": null,
    "whats": "5584988046596",
    "tel": "(84) 98804-6596",
    "voucher": "AXIS-BUGAENDRUS",
    "pq": "Valor sob consulta, por veículo: o preço de cada roteiro é confirmado no contato direto com a Pousada Bugaendrus.",
    "fonte": "Atualização da equipe Axis Viaje em 13/12/2026: venda direta pela Pousada Bugaendrus, sem agência intermediária (decisão do proprietário); roteiros e fatos do passeio coletados em 11/12/2026"
   },
   {
    "nome": "Mergulho nos parrachos de Perobas (saída de Touros)",
    "tipo": "Barco e mergulho · Perobas",
    "descricao": "Passeio de barco para os parrachos de Perobas, com opções para 2 pessoas e grupos a partir de 4. A reserva é feita direto com a Pousada Bugaendrus, que organiza o passeio com o dono da lancha — sem agência intermediária.",
    "preco": null,
    "precoTipo": "pessoa",
    "duracao": null,
    "horarioSaida": "Depende da maré — horário confirmado no contato com a pousada",
    "inclui": "Barco incluso",
    "operadora": "Pousada Bugaendrus",
    "site": null,
    "whats": "5584988046596",
    "tel": "(84) 98804-6596",
    "voucher": "AXIS-BUGAENDRUS",
    "pq": "Valor sob consulta: preço, duração e horário são confirmados no contato direto com a Pousada Bugaendrus, que trata direto com o dono da lancha.",
    "fonte": "Atualização da equipe Axis Viaje em 13/12/2026: venda direta pela Pousada Bugaendrus, sem agência intermediária (decisão do proprietário); fatos do passeio coletados em 11/12/2026"
   }
  ],
  "gos": [
   {
    "nome": "Buggy pôr do sol em Tourinhos",
    "tipo": "Buggy · São Miguel do Gostoso",
    "descricao": "Praia do Maceió, Reduto, Rapadura e Tourinhos no fim da tarde.",
    "preco": 350,
    "precoTipo": "veiculo",
    "duracao": "3 horas",
    "horarioSaida": "Fim da tarde — horário exato combinado no atendimento",
    "inclui": "Busca na pousada, motorista/guia credenciado, combustível, água mineral e fotos",
    "operadora": "Gostoso Buggy",
    "site": "https://gostosobuggy.com.br/?passeio=buggy-galinhos&pessoas=2",
    "whats": "5584987508558",
    "tel": "(84) 98750-8558",
    "voucher": "AXIS-GOSTOSO-BUGGY",
    "rExt": 5.0,
    "nAval": null,
    "fonteNota": "Nota 5,0 no Google exibida na página da operadora (nº de avaliações não publicado)",
    "pq": "Preço publicado por buggy, para até 4 pessoas — não é por pessoa.",
    "fonte": "Site oficial da operadora, consultado em 11/12/2026",
    "fonteUrl": "https://gostosobuggy.com.br/?passeio=buggy-galinhos&pessoas=2"
   },
   {
    "nome": "Buggy exclusivo para a Praia de Galinhos",
    "tipo": "Buggy · São Miguel do Gostoso",
    "descricao": "Passeio exclusivo de buggy até Galinhos, para até 4 pessoas.",
    "preco": 900,
    "precoTipo": "veiculo",
    "duracao": null,
    "horarioSaida": "A confirmar com a operadora",
    "inclui": "Busca na pousada, motorista/guia credenciado, combustível, água mineral e fotos",
    "operadora": "Gostoso Buggy",
    "site": "https://gostosobuggy.com.br/?passeio=buggy-galinhos&pessoas=2",
    "whats": "5584987508558",
    "tel": "(84) 98750-8558",
    "voucher": "AXIS-GOSTOSO-BUGGY",
    "rExt": 5.0,
    "nAval": null,
    "fonteNota": "Nota 5,0 no Google exibida na página da operadora (nº de avaliações não publicado)",
    "pq": "Preço publicado por buggy exclusivo, para até 4 pessoas. Duração e horário não publicados na página — confirmar no contato.",
    "fonte": "Site oficial da operadora, consultado em 11/12/2026",
    "fonteUrl": "https://gostosobuggy.com.br/?passeio=buggy-galinhos&pessoas=2"
   },
   {
    "nome": "Passeio a cavalo pelas praias de Gostoso",
    "tipo": "Cavalo · São Miguel do Gostoso",
    "descricao": "Cavalgada pelas praias do Maceió, Xepa e Cardeiro.",
    "preco": 130,
    "precoTipo": "pessoa",
    "duracao": "1 hora",
    "horarioSaida": "Flexível — combinado no atendimento",
    "inclui": "Cavalo e acompanhamento, conforme a página da operadora",
    "operadora": "Gostoso Buggy",
    "site": "https://gostosobuggy.com.br/passeios/cavalo-praias-de-gostoso?pessoas=2",
    "whats": "5584987508558",
    "tel": "(84) 98750-8558",
    "voucher": "AXIS-GOSTOSO-BUGGY",
    "rExt": 5.0,
    "nAval": null,
    "fonteNota": "Nota 5,0 no Google exibida na página da operadora (nº de avaliações não publicado)",
    "fonte": "Site oficial da operadora, consultado em 11/12/2026",
    "fonteUrl": "https://gostosobuggy.com.br/passeios/cavalo-praias-de-gostoso?pessoas=2"
   }
  ],
  "mar": [
   {
    "nome": "Catamarã + mergulho livre nos Parrachos de Maracajaú",
    "tipo": "Catamarã e mergulho · Maracajaú",
    "descricao": "Piscinas naturais de água cristalina, plataforma flutuante com toboágua e day use do Parrachos Praia Clube incluso.",
    "preco": 160,
    "precoTipo": "pessoa",
    "duracao": "2h30 (30 min de ida, 1h30 nos corais, 30 min de volta)",
    "horarioSaida": "Conforme a maré baixa — horário confirmado no contato com a Pousada Bugaendrus",
    "inclui": "Máscara, snorkel, colete flutuador, taxa ambiental e day use do clube (10h–16h). Alimentos, bebidas e mergulho com cilindro à parte",
    "operadora": "Pousada Bugaendrus",
    "site": null,
    "whats": "5584988046596",
    "tel": "(84) 98804-6596",
    "voucher": "AXIS-BUGAENDRUS",
    "pq": "Venda direta pela Pousada Bugaendrus, que trata direto com quem opera o catamarã — sem agência intermediária. Valor de referência por pessoa; confirmação final no contato com a pousada.",
    "fonte": "Atualização da equipe Axis Viaje em 13/12/2026: venda direta pela Pousada Bugaendrus, sem agência intermediária (decisão do proprietário); preço e fatos do passeio coletados em 11/12/2026"
   },
   {
    "nome": "Catamarã + mergulho livre com transfer de Natal",
    "tipo": "Catamarã e mergulho · Maracajaú (saída de Natal)",
    "descricao": "O mesmo mergulho nos Parrachos, com transporte de ida e volta de Natal e permanência de cerca de 7h30 no clube.",
    "preco": 210,
    "precoTipo": "pessoa",
    "duracao": "Catamarã 2h30; permanência aproximada de 7h30 no clube",
    "horarioSaida": "Conforme o local de embarque e a maré — confirmado no voucher",
    "inclui": "Transporte Natal ↔ Maracajaú, guia credenciado, seguro passageiro e day use",
    "operadora": "Parrachos Praia Clube",
    "site": "https://reservasrn.parrachos.com.br/passeio/catamara-mergulho-livre-transfer-maracajau",
    "whats": "5584981882828",
    "tel": "(84) 98188-2828",
    "voucher": "AXIS-PARRACHOS",
    "fonte": "Página oficial de reservas da operadora, consultada em 11/12/2026",
    "fonteUrl": "https://reservasrn.parrachos.com.br/passeio/catamara-mergulho-livre-transfer-maracajau"
   },
   {
    "nome": "Catamarã + transfer + batismo com cilindro",
    "tipo": "Mergulho com cilindro · Maracajaú",
    "descricao": "Mergulho com cilindro acompanhado de instrutor, mais snorkel nos corais e day use.",
    "preco": 380,
    "precoTipo": "pessoa",
    "duracao": "2h30 no total (30 min de cilindro com instrutor + 1h de snorkel)",
    "horarioSaida": "Conforme a maré baixa — horário informado no voucher",
    "inclui": "Transfer, cilindro com instrutor, equipamento de snorkel e day use",
    "operadora": "Parrachos Praia Clube",
    "site": "https://reservasrn.parrachos.com.br/combo/catamara-mergulho-livre-transfer-cilindro-em-maracajau",
    "whats": "5584981882828",
    "tel": "(84) 98188-2828",
    "voucher": "AXIS-PARRACHOS",
    "fonte": "Página oficial de reservas da operadora, consultada em 11/12/2026",
    "fonteUrl": "https://reservasrn.parrachos.com.br/combo/catamara-mergulho-livre-transfer-cilindro-em-maracajau"
   }
  ],
  "nat": [
   {
    "nome": "Buggy privativo pelo litoral norte (Genipabu)",
    "tipo": "Buggy · Natal",
    "descricao": "Ponte Newton Navarro, Redinha, Santa Rita, Genipabu, Barra do Rio, Graçandu, Pitangui e Jacumã, com lagoas de Genipabu, Pitangui e Jacumã.",
    "preco": null,
    "precoTipo": "veiculo",
    "duracao": "Cerca de 7 horas, saída diária, até 4 passageiros por buggy",
    "horarioSaida": "Não publicado na página — a confirmar com a operadora",
    "inclui": "Buggy privativo com motorista. Não inclui refeições, Aquário Natal, taxas do parque das dunas, balsas nem atividades adicionais",
    "operadora": "Luck Receptivo",
    "site": "https://luckreceptivo.com.br/passeio/natal/buggy-privativo-em-natal-litoral-norte",
    "voucher": "AXIS-LUCK",
    "rExt": 4.9,
    "nAval": 15000,
    "fonteNota": "Nota publicada na página oficial da operadora (4,9/5, 15.000 avaliações)",
    "pq": "A página oficial não publica o preço nem o número de WhatsApp (só o link) — cotação no contato pelo site.",
    "fonte": "Site oficial da operadora, consultado em 11/12/2026",
    "fonteUrl": "https://luckreceptivo.com.br/passeio/natal/buggy-privativo-em-natal-litoral-norte"
   },
   {
    "nome": "Bate-volta aos Parrachos de Maracajaú (com transfer de Natal)",
    "tipo": "Catamarã e mergulho · saída de Natal",
    "descricao": "Mergulho livre nos Parrachos de Maracajaú com transporte de Natal e day use do clube.",
    "preco": 210,
    "precoTipo": "pessoa",
    "duracao": "Catamarã 2h30; permanência aproximada de 7h30 no clube",
    "horarioSaida": "Conforme o local de embarque e a maré — confirmado no contato com a Pousada Bugaendrus",
    "inclui": "Transporte Natal ↔ Maracajaú, guia credenciado, seguro passageiro e day use",
    "operadora": "Pousada Bugaendrus",
    "site": null,
    "whats": "5584988046596",
    "tel": "(84) 98804-6596",
    "voucher": "AXIS-BUGAENDRUS",
    "pq": "Venda direta pela Pousada Bugaendrus, que trata direto com o pessoal do transfer e do catamarã — sem agência intermediária. Valor de referência por pessoa; confirmação final no contato com a pousada.",
    "fonte": "Atualização da equipe Axis Viaje em 13/12/2026: venda direta pela Pousada Bugaendrus, sem agência intermediária (decisão do proprietário); preço e fatos do passeio coletados em 11/12/2026"
   },
   {
    "nome": "Visita ao Forte dos Reis Magos",
    "tipo": "Visita histórica · Natal",
    "descricao": "A fortaleza de 1598 na foz do rio Potengi, marco da fundação de Natal.",
    "preco": 10,
    "precoTipo": "entrada",
    "duracao": null,
    "horarioSaida": "Terça a domingo, das 8h às 16h",
    "inclui": "Entrada inteira R$ 10, meia R$ 5; gratuidade para crianças até 12 anos incompletos, idosos acima de 65 e residentes em Natal com comprovante (regras na página oficial)",
    "operadora": "Fundação José Augusto / Cultura RN",
    "site": "https://www.cultura.rn.gov.br/postagem/forte-dos-reis-magos/",
    "voucher": "AXIS-FORTE-REIS-MAGOS",
    "pq": "Atração pública: a indicação é registrada, mas não há reserva antecipada pelo app — a entrada é comprada no local.",
    "fonte": "Página oficial da Cultura RN, consultada em 11/12/2026",
    "fonteUrl": "https://www.cultura.rn.gov.br/postagem/forte-dos-reis-magos/"
   }
  ],
  "pip": [
   {
    "nome": "Passeio de lancha — Baía dos Golfinhos",
    "tipo": "Lancha · Praia da Pipa",
    "descricao": "Praia do Centro, Baía dos Golfinhos, Praia do Madeiro com parada para banho, vista das dunas, falésias e Praia do Amor.",
    "preco": 90,
    "precoTipo": "pessoa",
    "duracao": "45 a 60 minutos (lancha para 16 pessoas)",
    "horarioSaida": "Saídas a cada 1 hora: 9h–12h nos fins de semana, 10h–12h em dias de semana (verificar a tábua de maré)",
    "inclui": "Passeio de lancha. Taxa ambiental de R$ 10 por pessoa paga no dia; crianças de 2 a 8 anos pagam meia; não busca na hospedagem",
    "operadora": "Pipando",
    "site": "https://www.pipando.com.br/passeiodelanchaempipa",
    "whats": "5584981662637",
    "tel": "(84) 98166-2637",
    "email": "pipandopasseio@gmail.com",
    "voucher": "AXIS-PIPANDO",
    "pq": "Preço “a partir de”: varia de R$ 90 a R$ 110 por pessoa conforme a temporada e feriados, segundo a operadora.",
    "fonte": "Site oficial da operadora, consultado em 11/12/2026",
    "fonteUrl": "https://www.pipando.com.br/passeiodelanchaempipa"
   },
   {
    "nome": "Santuário Ecológico de Pipa",
    "tipo": "Trilhas e mirantes · Praia da Pipa",
    "descricao": "Reserva de Mata Atlântica com trilhas e mirantes sobre as falésias e a Baía dos Golfinhos.",
    "preco": 30,
    "precoTipo": "entrada",
    "duracao": null,
    "horarioSaida": "Todos os dias, das 7h às 17h",
    "inclui": "Entrada adulto R$ 30; crianças de 6 a 11 anos R$ 15; até 5 anos grátis (publicação oficial de fev/2026)",
    "operadora": "Santuário Ecológico de Pipa",
    "site": "https://www.instagram.com/p/DUqxaY1EV7j/",
    "voucher": "AXIS-SANTUARIO-PIPA",
    "pq": "Entrada comprada no local. Guias secundários citam valores diferentes — vale o preço da publicação oficial, a confirmar na portaria.",
    "fonte": "Publicação oficial do santuário (fev/2026), consultada em 11/12/2026",
    "fonteUrl": "https://www.instagram.com/p/DUqxaY1EV7j/"
   },
   {
    "nome": "Buggy litoral sul — rota Sibaúma",
    "tipo": "Buggy · Praia da Pipa",
    "descricao": "Rota de buggy pelo litoral sul de Pipa até Sibaúma, para até 4 pessoas.",
    "preco": 500,
    "precoTipo": "veiculo",
    "duracao": "Cerca de 3 horas",
    "horarioSaida": "9h ou 14h",
    "inclui": "Buggy com motorista. Opcionais à parte (ex.: fazendinha, média de R$ 40 por pessoa)",
    "operadora": "Nossa Agência Pipa (intermediadora; execução pelo fornecedor)",
    "site": "https://www.nossaagenciapipa.com.br/passeio-de-buggy-em-pipa/",
    "voucher": "AXIS-NOSSA-AGENCIA-PIPA",
    "pq": "Preço por buggy/rota, até 4 pessoas. Contato direto não localizado na página consultada — reserva pelo site da agência.",
    "fonte": "Site da agência, consultado em 11/12/2026",
    "fonteUrl": "https://www.nossaagenciapipa.com.br/passeio-de-buggy-em-pipa/"
   }
  ],
  "jpa": [
   {
    "nome": "Piscinas naturais do Seixas (saída de Tambaú)",
    "tipo": "Catamarã e mergulho · João Pessoa",
    "descricao": "Navegação de cerca de 30 minutos até as piscinas do Seixas, com cerca de 2 horas de banho.",
    "preco": 90,
    "precoTipo": "pessoa",
    "duracao": "Retorno cerca de 3 horas após a saída",
    "horarioSaida": "Conforme a maré baixa — saída da areia da Praia de Tambaú, Av. Almirante Tamandaré, em frente ao nº 512",
    "inclui": "Tobogã e trampolim (cortesia), coletes, flutuadores, WC e som. Bar, aluguel de máscara e fotos subaquáticas à parte",
    "operadora": "Paraíba Travel / embarcação 100% Lazer",
    "site": "https://passeiosemjoaopessoa.com.br/passeio/piscinas-do-seixas-em-joao-pessoapb-saindo-da-praia-de-tambau",
    "tel": "(83) 99830-0007",
    "voucher": "AXIS-PARAIBA-TRAVEL",
    "fonte": "Página oficial de vendas da operadora, consultada em 11/12/2026",
    "fonteUrl": "https://passeiosemjoaopessoa.com.br/passeio/piscinas-do-seixas-em-joao-pessoapb-saindo-da-praia-de-tambau"
   },
   {
    "nome": "Combo Picãozinho + pôr do sol no Jacaré",
    "tipo": "Catamarã · João Pessoa",
    "descricao": "Os dois passeios clássicos no mesmo dia: piscinas de Picãozinho (maré baixa) e o pôr do sol na Praia do Jacaré.",
    "preco": 150,
    "precoTipo": "pessoa",
    "duracao": "Cada passeio com retorno cerca de 3 horas após a saída (Picãozinho conforme a maré)",
    "horarioSaida": "Picãozinho conforme a maré baixa, saída de Tambaú; Jacaré no fim da tarde",
    "inclui": "Tobogã, trampolim, tapete flutuante, mirante e coletes. Máscara, fotos e bar à parte",
    "operadora": "Paraíba Travel / Capitão Gancho I",
    "site": "https://passeiosemjoaopessoa.com.br/combo/desconto-na-compra-de-2-passeios-de-catamara-picaozinho-e-por-do-sol-no-jacare",
    "tel": "(83) 99830-0007",
    "voucher": "AXIS-PARAIBA-TRAVEL",
    "pq": "Preço do combo publicado pela operadora; o preço individual de Picãozinho não estava publicado na página oficial.",
    "fonte": "Página oficial de vendas da operadora, consultada em 11/12/2026",
    "fonteUrl": "https://passeiosemjoaopessoa.com.br/combo/desconto-na-compra-de-2-passeios-de-catamara-picaozinho-e-por-do-sol-no-jacare"
   },
   {
    "nome": "Pôr do sol na Praia do Jacaré (catamarã)",
    "tipo": "Catamarã · Cabedelo / João Pessoa",
    "descricao": "Navegação no rio Paraíba ao entardecer, com música ao vivo e o Bolero de Ravel ao pôr do sol.",
    "preco": 90,
    "precoTipo": "pessoa",
    "duracao": "1h30",
    "horarioSaida": "Saída às 16h30 (chegar às 16h); embarque na Praia do Jacaré, Cabedelo",
    "inclui": "Passeio de catamarã com música ao vivo. Crianças até 5 anos cortesia; de 6 a 10 anos, R$ 55. Transporte até o embarque não incluso",
    "operadora": "Caribe Mar Azul",
    "site": "https://reservas.caribemarazul.com/catamara-por-do-sol-praia-do-jacare",
    "voucher": "AXIS-CARIBE-MAR-AZUL",
    "pq": "Contato direto não localizado na página de reservas consultada — reserva pelo site da operadora.",
    "fonte": "Página de reservas da operadora, consultada em 11/12/2026",
    "fonteUrl": "https://reservas.caribemarazul.com/catamara-por-do-sol-praia-do-jacare"
   },
   {
    "nome": "City tour em João Pessoa",
    "tipo": "City tour · João Pessoa",
    "descricao": "Passeio guiado pelos pontos clássicos da capital paraibana.",
    "preco": 60,
    "precoTipo": "pessoa",
    "duracao": null,
    "horarioSaida": "A confirmar com a operadora",
    "inclui": "A confirmar com a operadora (detalhes não publicados na página consultada)",
    "operadora": "Luck Receptivo",
    "site": "https://luckreceptivo.com.br/passeios/joao-pessoa",
    "tel": "(83) 99864-4320",
    "voucher": "AXIS-LUCK",
    "pq": "Preço “a partir de” publicado pela operadora; duração, horário e inclusões a confirmar no contato.",
    "fonte": "Site oficial da operadora, consultado em 11/12/2026",
    "fonteUrl": "https://luckreceptivo.com.br/passeios/joao-pessoa"
   }
  ]
 },
 "menus": {
  "nat|Camarões Restaurante": [
   { "nome": "Couvert", "descricao": "Cesta de pães artesanais e pastas", "preco": 31, "categoria": "Entradas" },
   { "nome": "Pastel de camarão (unidade)", "descricao": "Camarão, catupiry e ervas", "preco": 18, "categoria": "Entradas" },
   { "nome": "Bruschetta Potiguar (4 unidades)", "descricao": "Dadinhos de tapioca, creme formaggio e camarão grelhado", "preco": 29, "categoria": "Entradas" },
   { "nome": "Escondidinho de camarão", "descricao": null, "preco": 31, "categoria": "Entradas" },
   { "nome": "Camarão Ponta Negra (8 unidades)", "descricao": "Empanado recheado com catupiry e ervas; molho golf e geleia de pimenta agridoce", "preco": 75, "categoria": "Pratos" },
   { "nome": "Camarão Estrela do Mar (250 g)", "descricao": "Empanado com gergelim; molhos golf e aioli com páprica", "preco": 83, "categoria": "Pratos" }
  ],
  "nat|Mangai": [
   { "nome": "Cumbuquinha de Carne de Sol with Nata", "descricao": "Carne de sol na nata, com torradas (nome como publicado no cardápio digital)", "preco": 29, "categoria": "Entradas" },
   { "nome": "Tapioca Dadinho with Curd Cheese", "descricao": "Dadinhos de tapioca com queijo coalho, geleia de pimenta e melado (nome como publicado)", "preco": 35, "categoria": "Entradas" },
   { "nome": "Breaded Shrimp in panko", "descricao": "Camarão empanado em panko, molho da casa (nome como publicado)", "preco": 77, "categoria": "Pratos" },
   { "nome": "Shrimp Sea and Sun", "descricao": null, "preco": 142, "categoria": "Pratos" },
   { "nome": "Sun Meat Plate", "descricao": null, "preco": 159, "categoria": "Pratos" },
   { "nome": "Shrimp Plate and Sun Meat", "descricao": "Camarão e carne de sol na manteiga da terra, macaxeira frita, queijo coalho, cebola e farofa (nome como publicado)", "preco": 185, "categoria": "Pratos" }
  ],
  "nat|Tábua de Carne": [
   { "nome": "Carne de Sol na Brasa", "descricao": "Macaxeira cozida, arroz de leite e farofa d'água", "preco": null, "categoria": "Pratos" },
   { "nome": "Cordeiro Precoce", "descricao": null, "preco": null, "categoria": "Pratos" },
   { "nome": "Picanha na Brasa", "descricao": null, "preco": null, "categoria": "Pratos" },
   { "nome": "Filé Mignon de Sol", "descricao": null, "preco": null, "categoria": "Pratos" },
   { "nome": "Surubim na Brasa", "descricao": null, "preco": null, "categoria": "Pratos" }
  ],
  "jpa|Gulliver Mar": [
   { "nome": "Couvert", "descricao": "Pão da casa, torradas, patês, presunto de parma e salaminho", "preco": 42, "categoria": "Entradas" },
   { "nome": "Burrata", "descricao": "Molho de tomate rústico, pesto e presunto de parma", "preco": 70, "categoria": "Entradas" },
   { "nome": "Ceviche de salmão", "descricao": "Limão siciliano, gengibre, cebola roxa, alcaparras, mostarda Dijon e pepino japonês", "preco": 95, "categoria": "Entradas" },
   { "nome": "Pastéis de camarão (6 unidades)", "descricao": null, "preco": 52, "categoria": "Entradas" },
   { "nome": "Polvo à provençal", "descricao": "Polvo grelhado no alho e salsinha, batata sauté", "preco": 102, "categoria": "Pratos" },
   { "nome": "Camarão crocante recheado com requeijão", "descricao": null, "preco": 108, "categoria": "Pratos" }
  ],
  "pip|Ponta do Pirambu": [
   { "nome": "Ostras orgânicas (3 unidades)", "descricao": "Abertas na hora, com azeite de curry e salsa", "preco": 49, "categoria": "Entradas" },
   { "nome": "Escondidinho de carne de sol", "descricao": "Carne de sol desfiada com cebola roxa, creme de macaxeira gratinado com queijos e bacon", "preco": 45, "categoria": "Entradas" },
   { "nome": "Queijo coalho grelhado", "descricao": "Servido com tomates salteados", "preco": 69, "categoria": "Petiscos" },
   { "nome": "Risoto de camarão", "descricao": "Receita italiana com camarões potiguares", "preco": 98, "categoria": "Massas e risotos" },
   { "nome": "Riso do polvo", "descricao": "Risoto de polvo com jerimum e redução agridoce de abacaxi — vencedor do Festival Gastronômico da Pipa 2016", "preco": 98, "categoria": "Massas e risotos" },
   { "nome": "Peixe inteiro grelhado", "descricao": "Serve duas pessoas; com arroz, macaxeira e salada", "preco": 245, "categoria": "Especiais da casa" }
  ],
  "pip|Amô Restaurante": [
   { "nome": "Peixe grelhado Amô", "descricao": null, "preco": null, "categoria": "Pratos" },
   { "nome": "Moqueca de peixe e camarão", "descricao": null, "preco": null, "categoria": "Pratos" },
   { "nome": "Peixe lampião recheado com camarão", "descricao": null, "preco": null, "categoria": "Pratos" },
   { "nome": "Mix de frutos do mar", "descricao": null, "preco": null, "categoria": "Pratos" },
   { "nome": "Bobó de camarão", "descricao": null, "preco": null, "categoria": "Pratos" },
   { "nome": "Escondidinho de carne de sol", "descricao": null, "preco": null, "categoria": "Pratos" }
  ],
  "mar|Buji Bar da Praia": [
   { "nome": "Tartar", "descricao": null, "preco": 52, "categoria": "Pratos" },
   { "nome": "Tataki de atum", "descricao": null, "preco": 64, "categoria": "Pratos" },
   { "nome": "Espetada do mar", "descricao": null, "preco": 36, "categoria": "Pratos" },
   { "nome": "Espetada de lagosta", "descricao": null, "preco": 38, "categoria": "Pratos" },
   { "nome": "Croquetas de arraia", "descricao": null, "preco": 32, "categoria": "Pratos" },
   { "nome": "Ginga tapioca", "descricao": null, "preco": 36, "categoria": "Pratos" }
  ]
 },
 "origins": {
  "for": {
   "nome": "Fortaleza (CE)",
   "lat": -3.7932167,
   "lon": -38.5280359
  },
  "rec": {
   "nome": "Recife (PE)",
   "lat": -8.0476,
   "lon": -34.877
  },
  "nat": {
   "nome": "Natal (RN)",
   "lat": -5.7945,
   "lon": -35.211
  },
  "ssa": {
   "nome": "Salvador (BA)",
   "lat": -12.9777,
   "lon": -38.5016
  },
  "bsb": {
   "nome": "Brasília (DF)",
   "lat": -15.7939,
   "lon": -47.8828
  },
  "gru": {
   "nome": "São Paulo (SP)",
   "lat": -23.5505,
   "lon": -46.6333
  },
  "rio": {
   "nome": "Rio de Janeiro (RJ)",
   "lat": -22.9068,
   "lon": -43.1729
  },
  "bhz": {
   "nome": "Belo Horizonte (MG)",
   "lat": -19.9167,
   "lon": -43.9345
  },
  "poa": {
   "nome": "Porto Alegre (RS)",
   "lat": -30.0346,
   "lon": -51.2177
  },
  "cwb": {
   "nome": "Curitiba (PR)",
   "lat": -25.4284,
   "lon": -49.2733
  },
  "nyc": {
   "nome": "Nova York (EUA)",
   "lat": 40.7128,
   "lon": -74.006
  },
  "mia": {
   "nome": "Miami (EUA)",
   "lat": 25.7617,
   "lon": -80.1918
  },
  "orl": {
   "nome": "Orlando (EUA)",
   "lat": 28.5383,
   "lon": -81.3792
  },
  "par": {
   "nome": "Paris (França)",
   "lat": 48.8566,
   "lon": 2.3522
  },
  "lis": {
   "nome": "Lisboa (Portugal)",
   "lat": 38.7223,
   "lon": -9.1393
  },
  "mad": {
   "nome": "Madri (Espanha)",
   "lat": 40.4168,
   "lon": -3.7038
  },
  "lon": {
   "nome": "Londres (Reino Unido)",
   "lat": 51.5074,
   "lon": -0.1278
  },
  "bueo": {
   "nome": "Buenos Aires (Argentina)",
   "lat": -34.6037,
   "lon": -58.3816
  }
 },
 "microLabels": {
  "rn-litoral-norte": "RN — Litoral Norte",
  "rn-litoral-sul": "RN — Litoral Sul",
  "rn-natal": "RN — Natal",
  "pb-joao-pessoa": "Paraíba — João Pessoa",
  "pe-recife": "Pernambuco — Recife e Porto de Galinhas",
  "pe-noronha": "Pernambuco — Fernando de Noronha",
  "ma-lencois": "Maranhão — Lençóis Maranhenses",
  "am-manaus": "Amazônia — Manaus",
  "go-chapada": "Goiás — Chapada dos Veadeiros",
  "rj-rio": "Rio de Janeiro",
  "rs-gramado": "Serra Gaúcha — Gramado",
  "ar-buenos": "Argentina — Buenos Aires"
 },
 "microMacro": {
  "rn-litoral-norte": "nordeste",
  "rn-litoral-sul": "nordeste",
  "rn-natal": "nordeste",
  "pb-joao-pessoa": "nordeste",
  "pe-recife": "nordeste",
  "pe-noronha": "nordeste",
  "ma-lencois": "nordeste",
  "am-manaus": "norte",
  "go-chapada": "centro-oeste",
  "rj-rio": "sudeste",
  "rs-gramado": "sul",
  "ar-buenos": "internacional"
 },
 "motivations": {
  "descanso": "Descanso absoluto",
  "praia": "Praias paradisíacas",
  "gastronomia": "Gastronomia",
  "cultura": "Cultura e história",
  "aventura": "Natureza e aventura",
  "hotel": "Curtir o hotel / resort",
  "regiao": "Curtir a região",
  "trabalho": "Trabalho e negócios"
 },
 // Fotos reais verificadas em 11/12/2026 (Wikimedia Commons, licença livre,
 // autor/licença conferidos na página do arquivo; Parrachos: foto oficial da
 // operadora). Passeios sem foto verificada ficam sem galeria e entram como
 // pendência de coleta na Área do Proprietário — nunca imagem genérica.
 "tourMedia": {
  "nat|Visita ao Forte dos Reis Magos": [
   { "kind": "foto", "asset": "forte-reis-magos.jpg", "credito": "Onesimo.santos — CC BY-SA 3.0", "fonte": "Wikimedia Commons", "fonteUrl": "https://commons.wikimedia.org/wiki/File:Forte-reis-magos.jpg", "alt": "Forte dos Reis Magos visto da ponte Newton Navarro, em Natal" },
   { "kind": "foto", "asset": "forte-reis-magos-2.jpg", "credito": "Jean Paulo de Souza Henrique — CC BY-SA 4.0", "fonte": "Wikimedia Commons", "fonteUrl": "https://commons.wikimedia.org/wiki/File:Forte_dos_Reis_Magos_820.JPG", "alt": "Pátio interno e torre do Forte dos Reis Magos" }
  ],
  "nat|Buggy privativo pelo litoral norte (Genipabu)": [
   { "kind": "foto", "asset": "dunas-genipabu.jpg", "credito": "Jjunoo — CC BY-SA 4.0", "fonte": "Wikimedia Commons", "fonteUrl": "https://commons.wikimedia.org/wiki/File:Dunas_de_Genipabu_3.jpg", "alt": "Dunas de Genipabu com a baía ao fundo" }
  ],
  "pip|Passeio de lancha — Baía dos Golfinhos": [
   { "kind": "foto", "asset": "baia-dos-golfinhos.jpg", "credito": "Helder da Rocha — CC BY-SA 2.0", "fonte": "Wikimedia Commons", "fonteUrl": "https://commons.wikimedia.org/wiki/File:Baia_golfinhos.jpg", "alt": "Falésias e faixa de areia da Baía dos Golfinhos, em Pipa" }
  ],
  "gos|Passeio a cavalo pelas praias de Gostoso": [
   { "kind": "foto", "asset": "sao-miguel-do-gostoso.jpg", "credito": "Otávio Nogueira — CC BY 2.0", "fonte": "Wikimedia Commons", "fonteUrl": "https://commons.wikimedia.org/wiki/File:S%C3%A3o_Miguel_do_Gostoso,_Rio_Grande_do_Norte.jpg", "alt": "Praia de São Miguel do Gostoso ao entardecer, com kitesurfistas" }
  ],
  "jpa|Pôr do sol na Praia do Jacaré (catamarã)": [
   { "kind": "foto", "asset": "por-do-sol-jacare.jpg", "credito": "Ruy Carvalho — CC BY-SA 3.0", "fonte": "Wikimedia Commons", "fonteUrl": "https://commons.wikimedia.org/wiki/File:P%C3%B4r_do_Sol_Praia_do_Jacar%C3%A9_-_PB.jpg", "alt": "Pôr do sol na Praia do Jacaré, com o píer e barcos no rio Paraíba" }
  ],
  "jpa|Combo Picãozinho + pôr do sol no Jacaré": [
   { "kind": "foto", "asset": "por-do-sol-jacare.jpg", "credito": "Ruy Carvalho — CC BY-SA 3.0", "fonte": "Wikimedia Commons", "fonteUrl": "https://commons.wikimedia.org/wiki/File:P%C3%B4r_do_Sol_Praia_do_Jacar%C3%A9_-_PB.jpg", "alt": "Pôr do sol na Praia do Jacaré, com o píer e barcos no rio Paraíba" }
  ],
  "jpa|Pôr do sol do Jacaré da margem — Parque Turístico do Jacaré e feirinha (grátis)": [
   { "kind": "foto", "asset": "por-do-sol-jacare.jpg", "credito": "Ruy Carvalho — CC BY-SA 3.0", "fonte": "Wikimedia Commons", "fonteUrl": "https://commons.wikimedia.org/wiki/File:P%C3%B4r_do_Sol_Praia_do_Jacar%C3%A9_-_PB.jpg", "alt": "Pôr do sol na Praia do Jacaré, com o píer e barcos no rio Paraíba" }
  ],
  "mar|Catamarã + mergulho livre nos Parrachos de Maracajaú": [
   { "kind": "foto", "asset": "parrachos-maracajau.jpg", "credito": "Parrachos Praia Clube (foto oficial da operadora)", "fonte": "Blog oficial Parrachos", "fonteUrl": "https://blog.parrachos.com.br/maracajau/", "alt": "Catamarãs ancorados nos parrachos de Maracajaú, sobre os recifes" }
  ],
  "mar|Catamarã + mergulho livre com transfer de Natal": [
   { "kind": "foto", "asset": "parrachos-maracajau.jpg", "credito": "Parrachos Praia Clube (foto oficial da operadora)", "fonte": "Blog oficial Parrachos", "fonteUrl": "https://blog.parrachos.com.br/maracajau/", "alt": "Catamarãs ancorados nos parrachos de Maracajaú, sobre os recifes" }
  ],
  "mar|Catamarã + transfer + batismo com cilindro": [
   { "kind": "foto", "asset": "parrachos-maracajau.jpg", "credito": "Parrachos Praia Clube (foto oficial da operadora)", "fonte": "Blog oficial Parrachos", "fonteUrl": "https://blog.parrachos.com.br/maracajau/", "alt": "Catamarãs ancorados nos parrachos de Maracajaú, sobre os recifes" }
  ],
  "nat|Bate-volta aos Parrachos de Maracajaú (com transfer de Natal)": [
   { "kind": "foto", "asset": "parrachos-maracajau.jpg", "credito": "Parrachos Praia Clube (foto oficial da operadora)", "fonte": "Blog oficial Parrachos", "fonteUrl": "https://blog.parrachos.com.br/maracajau/", "alt": "Catamarãs ancorados nos parrachos de Maracajaú, sobre os recifes" }
  ]
 },
 "estabMedia": {},
 "destMedia": {
  "jpa": [
   { "kind": "foto", "asset": "jpa-tambau.jpg", "credito": "Rosanetur — CC BY 2.0", "fonte": "Wikimedia Commons", "fonteUrl": "https://commons.wikimedia.org/wiki/File:Praia_de_Tamba%C3%BA,_Jo%C3%A3o_Pessoa_(PB).jpg", "alt": "Praia de Tambaú, em João Pessoa, vista da orla com os quiosques e o mar" },
   { "kind": "foto", "asset": "jpa-orla.jpg", "credito": "Rosanetur — CC BY 2.0", "fonte": "Wikimedia Commons", "fonteUrl": "https://commons.wikimedia.org/wiki/File:Orla_de_Tamba%C3%BA-Cabo_Branco,_Jo%C3%A3o_Pessoa_(PB).jpg", "alt": "Orla de Tambaú em direção a Cabo Branco, em João Pessoa" },
   { "kind": "foto", "asset": "por-do-sol-jacare.jpg", "credito": "Ruy Carvalho — CC BY-SA 3.0", "fonte": "Wikimedia Commons", "fonteUrl": "https://commons.wikimedia.org/wiki/File:P%C3%B4r_do_Sol_Praia_do_Jacar%C3%A9_-_PB.jpg", "alt": "Pôr do sol na Praia do Jacaré" },
  ],
  "rec": [
   { "kind": "foto", "asset": "recife.jpg", "credito": "Base de fotos Axis Viaje", "fonte": "Coleta da equipe Axis Viaje, 10/12/2026", "alt": "Marco Zero do Recife ao entardecer" },
  ],
  "nat": [
   { "kind": "foto", "asset": "natal.jpg", "credito": "Base de fotos Axis Viaje", "fonte": "Coleta da equipe Axis Viaje, 10/12/2026", "alt": "Vista aérea de praia do litoral do Rio Grande do Norte" },
   { "kind": "foto", "asset": "forte-reis-magos.jpg", "credito": "Onesimo.santos — CC BY-SA 3.0", "fonte": "Wikimedia Commons", "fonteUrl": "https://commons.wikimedia.org/wiki/File:Forte-reis-magos.jpg", "alt": "Forte dos Reis Magos, em Natal" },
   { "kind": "foto", "asset": "dunas-genipabu.jpg", "credito": "Jjunoo — CC BY-SA 4.0", "fonte": "Wikimedia Commons", "fonteUrl": "https://commons.wikimedia.org/wiki/File:Dunas_de_Genipabu_3.jpg", "alt": "Dunas de Genipabu" },
  ],
  "pip": [
   { "kind": "foto", "asset": "pipa.jpg", "credito": "Base de fotos Axis Viaje", "fonte": "Coleta da equipe Axis Viaje, 10/12/2026", "alt": "Falésias e enseada da Praia da Pipa" },
   { "kind": "foto", "asset": "baia-dos-golfinhos.jpg", "credito": "Helder da Rocha — CC BY-SA 2.0", "fonte": "Wikimedia Commons", "fonteUrl": "https://commons.wikimedia.org/wiki/File:Baia_golfinhos.jpg", "alt": "Baía dos Golfinhos, em Pipa" },
  ],
  "gos": [
   { "kind": "foto", "asset": "gostoso.jpg", "credito": "Base de fotos Axis Viaje", "fonte": "Coleta da equipe Axis Viaje, 10/12/2026", "alt": "Praia de São Miguel do Gostoso" },
   { "kind": "foto", "asset": "sao-miguel-do-gostoso.jpg", "credito": "Otávio Nogueira — CC BY 2.0", "fonte": "Wikimedia Commons", "fonteUrl": "https://commons.wikimedia.org/wiki/File:S%C3%A3o_Miguel_do_Gostoso,_Rio_Grande_do_Norte.jpg", "alt": "Praia de São Miguel do Gostoso ao entardecer" },
  ],
  "tou": [
   { "kind": "foto", "asset": "touros.jpg", "credito": "Base de fotos Axis Viaje", "fonte": "Coleta da equipe Axis Viaje, 10/12/2026", "alt": "Farol do Calcanhar, em Touros" },
  ],
  "mar": [
   { "kind": "foto", "asset": "maracajau.jpg", "credito": "Base de fotos Axis Viaje", "fonte": "Coleta da equipe Axis Viaje, 10/12/2026", "alt": "Parrachos de Maracajaú" },
   { "kind": "foto", "asset": "parrachos-maracajau.jpg", "credito": "Parrachos Praia Clube (foto oficial da operadora)", "fonte": "Blog oficial Parrachos", "fonteUrl": "https://blog.parrachos.com.br/maracajau/", "alt": "Catamarãs nos parrachos de Maracajaú" },
  ],
  "nor": [
   { "kind": "foto", "asset": "noronha.jpg", "credito": "Base de fotos Axis Viaje", "fonte": "Coleta da equipe Axis Viaje, 10/12/2026", "alt": "Baía dos Porcos e Morro Dois Irmãos em Fernando de Noronha" },
  ],
  "gra": [
   { "kind": "foto", "asset": "gramado.jpg", "credito": "Base de fotos Axis Viaje", "fonte": "Coleta da equipe Axis Viaje, 10/12/2026", "alt": "Gramado, na Serra Gaúcha" },
  ],
  "bue": [
   { "kind": "foto", "asset": "buenosaires.jpg", "credito": "Base de fotos Axis Viaje", "fonte": "Coleta da equipe Axis Viaje, 10/12/2026", "alt": "Buenos Aires" },
  ],
  "len": [
   { "kind": "foto", "asset": "lencois.jpg", "credito": "Base de fotos Axis Viaje", "fonte": "Coleta da equipe Axis Viaje, 10/12/2026", "alt": "Lençóis Maranhenses" },
  ],
  "rio": [
   { "kind": "foto", "asset": "rio.jpg", "credito": "Base de fotos Axis Viaje", "fonte": "Coleta da equipe Axis Viaje, 10/12/2026", "alt": "Rio de Janeiro" },
  ],
  "cha": [
   { "kind": "foto", "asset": "chapada.jpg", "credito": "Base de fotos Axis Viaje", "fonte": "Coleta da equipe Axis Viaje, 10/12/2026", "alt": "Chapada dos Veadeiros" },
  ],
  "man": [
   { "kind": "foto", "asset": "manaus.jpg", "credito": "Base de fotos Axis Viaje", "fonte": "Coleta da equipe Axis Viaje, 10/12/2026", "alt": "Manaus e a Amazônia" },
  ],
 },
 "hotelMedia": {}
};

// Pernambuco base (11/12/2026, see seed-pe.ts): Recife, Olinda, Porto de
// Galinhas, Tamandaré/Carneiros and Fernando de Noronha replace/extend the
// rows above on a fresh seed. On an already-seeded database the
// loadPernambucoBase action applies the same swap.
for (const dest of PE_DESTINATIONS) {
  const i = SEED.destinations.findIndex((d) => d.id === dest.id);
  if (i >= 0) SEED.destinations[i] = dest;
  else SEED.destinations.push(dest);
}
Object.assign(SEED.hotels, PE_HOTELS);
Object.assign(SEED.establishments, PE_ESTABLISHMENTS);
Object.assign(SEED.tours, PE_TOURS);
for (const [destId, groups] of Object.entries(PE_MENUS)) {
  for (const g of groups) SEED.menus[`${destId}|${g.estabNome}`] = g.items;
}
Object.assign(SEED.destMedia, PE_DEST_MEDIA);
SEED.microLabels["pe-recife"] = "Pernambuco — Recife";
SEED.microLabels["pe-olinda"] = "Pernambuco — Olinda";
SEED.microLabels["pe-porto-galinhas"] = "Pernambuco — Porto de Galinhas";
SEED.microLabels["pe-tamandare"] = "Pernambuco — Tamandaré e Carneiros";
SEED.microMacro["pe-olinda"] = "nordeste";
SEED.microMacro["pe-porto-galinhas"] = "nordeste";
SEED.microMacro["pe-tamandare"] = "nordeste";

// Alagoas base (12/12/2026, see seed-al.ts): Maceió, Maragogi, Japaratinga,
// São Miguel dos Milagres, Barra de São Miguel (com Praia do Francês) and
// Piranhas extend the catalog on a fresh seed. On an already-seeded
// database the loadAlagoasBase action applies the same load.
for (const dest of AL_DESTINATIONS) {
  const i = SEED.destinations.findIndex((d) => d.id === dest.id);
  if (i >= 0) SEED.destinations[i] = dest;
  else SEED.destinations.push(dest);
}
Object.assign(SEED.hotels, AL_HOTELS, AL_HOTELS_2);
Object.assign(SEED.establishments, AL_ESTABLISHMENTS);
Object.assign(SEED.tours, AL_TOURS);
for (const [destId, groups] of Object.entries(AL_MENUS)) {
  for (const g of groups) SEED.menus[`${destId}|${g.estabNome}`] = g.items;
}
Object.assign(SEED.destMedia, AL_DEST_MEDIA);
SEED.microLabels["al-maceio"] = "Alagoas — Maceió";
SEED.microLabels["al-maragogi"] = "Alagoas — Maragogi";
SEED.microLabels["al-japaratinga"] = "Alagoas — Japaratinga";
SEED.microLabels["al-milagres"] = "Alagoas — São Miguel dos Milagres";
SEED.microLabels["al-barra"] = "Alagoas — Barra de São Miguel";
SEED.microLabels["al-piranhas"] = "Alagoas — Piranhas";
SEED.microMacro["al-maceio"] = "nordeste";
SEED.microMacro["al-maragogi"] = "nordeste";
SEED.microMacro["al-japaratinga"] = "nordeste";
SEED.microMacro["al-milagres"] = "nordeste";
SEED.microMacro["al-barra"] = "nordeste";
SEED.microMacro["al-piranhas"] = "nordeste";

// Bahia base (12/12/2026, see seed-ba.ts): Salvador, Morro de São Paulo,
// Porto Seguro, Arraial d'Ajuda, Trancoso, Caraíva, Ilhéus, Itacaré and
// Maraú/Barra Grande extend the catalog on a fresh seed. On an
// already-seeded database the loadBahiaBase action applies the same load.
for (const dest of BA_DESTINATIONS) {
  const i = SEED.destinations.findIndex((d) => d.id === dest.id);
  if (i >= 0) SEED.destinations[i] = dest;
  else SEED.destinations.push(dest);
}
Object.assign(SEED.hotels, BA_HOTELS, BA_HOTELS_2, BA_HOTELS_3);
Object.assign(SEED.establishments, BA_ESTABLISHMENTS);
Object.assign(SEED.tours, BA_TOURS);
for (const [destId, groups] of Object.entries(BA_MENUS)) {
  for (const g of groups) SEED.menus[`${destId}|${g.estabNome}`] = g.items;
}
Object.assign(SEED.destMedia, BA_DEST_MEDIA);
SEED.microLabels["ba-salvador"] = "Bahia — Salvador";
SEED.microLabels["ba-morro"] = "Bahia — Morro de São Paulo";
SEED.microLabels["ba-porto-seguro"] = "Bahia — Porto Seguro";
SEED.microLabels["ba-arraial"] = "Bahia — Arraial d'Ajuda";
SEED.microLabels["ba-trancoso"] = "Bahia — Trancoso";
SEED.microLabels["ba-caraiva"] = "Bahia — Caraíva";
SEED.microLabels["ba-ilheus"] = "Bahia — Ilhéus";
SEED.microLabels["ba-itacare"] = "Bahia — Itacaré";
SEED.microLabels["ba-marau"] = "Bahia — Maraú e Barra Grande";
SEED.microMacro["ba-salvador"] = "nordeste";
SEED.microMacro["ba-morro"] = "nordeste";
SEED.microMacro["ba-porto-seguro"] = "nordeste";
SEED.microMacro["ba-arraial"] = "nordeste";
SEED.microMacro["ba-trancoso"] = "nordeste";
SEED.microMacro["ba-caraiva"] = "nordeste";
SEED.microMacro["ba-ilheus"] = "nordeste";
SEED.microMacro["ba-itacare"] = "nordeste";
SEED.microMacro["ba-marau"] = "nordeste";

// Ceará base (12/12/2026, see seed-ce.ts): Fortaleza, Aquiraz/Porto das
// Dunas, Jericoacoara, Camocim, Canoa Quebrada, Beberibe, Cumbuco and
// Flecheiras/Mundaú extend the catalog on a fresh seed. On an
// already-seeded database the loadCearaBase action applies the same load.
for (const dest of CE_DESTINATIONS) {
  const i = SEED.destinations.findIndex((d) => d.id === dest.id);
  if (i >= 0) SEED.destinations[i] = dest;
  else SEED.destinations.push(dest);
}
Object.assign(SEED.hotels, CE_HOTELS, CE_HOTELS_2, CE_HOTELS_3);
Object.assign(SEED.establishments, CE_ESTABLISHMENTS);
Object.assign(SEED.tours, CE_TOURS);
for (const [destId, groups] of Object.entries(CE_MENUS)) {
  for (const g of groups) SEED.menus[`${destId}|${g.estabNome}`] = g.items;
}
Object.assign(SEED.destMedia, CE_DEST_MEDIA);
SEED.microLabels["ce-fortaleza"] = "Ceará — Fortaleza";
SEED.microLabels["ce-aquiraz"] = "Ceará — Aquiraz e Porto das Dunas";
SEED.microLabels["ce-jericoacoara"] = "Ceará — Jericoacoara";
SEED.microLabels["ce-camocim"] = "Ceará — Camocim";
SEED.microLabels["ce-canoa-quebrada"] = "Ceará — Canoa Quebrada";
SEED.microLabels["ce-beberibe"] = "Ceará — Beberibe";
SEED.microLabels["ce-cumbuco"] = "Ceará — Cumbuco";
SEED.microLabels["ce-flecheiras"] = "Ceará — Flecheiras e Mundaú";
SEED.microMacro["ce-fortaleza"] = "nordeste";
SEED.microMacro["ce-aquiraz"] = "nordeste";
SEED.microMacro["ce-jericoacoara"] = "nordeste";
SEED.microMacro["ce-camocim"] = "nordeste";
SEED.microMacro["ce-canoa-quebrada"] = "nordeste";
SEED.microMacro["ce-beberibe"] = "nordeste";
SEED.microMacro["ce-cumbuco"] = "nordeste";
SEED.microMacro["ce-flecheiras"] = "nordeste";

// Sergipe base (12/12/2026, see seed-se.ts): Aracaju, Barra dos Coqueiros,
// Praia do Saco/Estância, São Cristóvão/Laranjeiras and Canindé de São
// Francisco/Xingó extend the catalog on a fresh seed. On an already-seeded
// database the loadSergipeBase action applies the same load.
for (const dest of SE_DESTINATIONS) {
  const i = SEED.destinations.findIndex((d) => d.id === dest.id);
  if (i >= 0) SEED.destinations[i] = dest;
  else SEED.destinations.push(dest);
}
Object.assign(SEED.hotels, SE_HOTELS, SE_HOTELS_2, SE_HOTELS_3);
Object.assign(SEED.establishments, SE_ESTABLISHMENTS);
Object.assign(SEED.tours, SE_TOURS);
for (const [destId, groups] of Object.entries(SE_MENUS)) {
  for (const g of groups) SEED.menus[`${destId}|${g.estabNome}`] = g.items;
}
Object.assign(SEED.destMedia, SE_DEST_MEDIA);
SEED.microLabels["se-aracaju"] = "Sergipe — Aracaju";
SEED.microLabels["se-barra-coqueiros"] = "Sergipe — Barra dos Coqueiros";
SEED.microLabels["se-praia-saco"] = "Sergipe — Praia do Saco e Estância";
SEED.microLabels["se-sao-cristovao"] = "Sergipe — São Cristóvão e Laranjeiras";
SEED.microLabels["se-caninde-xingo"] = "Sergipe — Canindé e Xingó";
SEED.microMacro["se-aracaju"] = "nordeste";
SEED.microMacro["se-barra-coqueiros"] = "nordeste";
SEED.microMacro["se-praia-saco"] = "nordeste";
SEED.microMacro["se-sao-cristovao"] = "nordeste";
SEED.microMacro["se-caninde-xingo"] = "nordeste";

// Piauí base (12/12/2026, see seed-pi.ts): Parnaíba/Delta, Barra Grande
// (Cajueiro da Praia), Luís Correia and Teresina extend the catalog on a
// fresh seed. On an already-seeded database the loadPiauiBase action
// applies the same load.
for (const dest of PI_DESTINATIONS) {
  const i = SEED.destinations.findIndex((d) => d.id === dest.id);
  if (i >= 0) SEED.destinations[i] = dest;
  else SEED.destinations.push(dest);
}
Object.assign(SEED.hotels, PI_HOTELS, PI_HOTELS_2, PI_HOTELS_3);
Object.assign(SEED.establishments, PI_ESTABLISHMENTS);
Object.assign(SEED.tours, PI_TOURS);
for (const [destId, groups] of Object.entries(PI_MENUS)) {
  for (const g of groups) SEED.menus[`${destId}|${g.estabNome}`] = g.items;
}
Object.assign(SEED.destMedia, PI_DEST_MEDIA);
SEED.microLabels["pi-parnaiba"] = "Piauí — Parnaíba e Delta";
SEED.microLabels["pi-barra-grande"] = "Piauí — Barra Grande e Cajueiro da Praia";
SEED.microLabels["pi-luis-correia"] = "Piauí — Luís Correia";
SEED.microLabels["pi-teresina"] = "Piauí — Teresina";
SEED.microMacro["pi-parnaiba"] = "nordeste";
SEED.microMacro["pi-barra-grande"] = "nordeste";
SEED.microMacro["pi-luis-correia"] = "nordeste";
SEED.microMacro["pi-teresina"] = "nordeste";

// Maranhão base (12/12/2026, see seed-ma.ts): São Luís, Alcântara,
// Barreirinhas/Lençóis, Santo Amaro, Atins and Carolina/Chapada das Mesas
// extend the catalog on a fresh seed, closing the Northeast. On an
// already-seeded database the loadMaranhaoBase action applies the same
// load. NOTE: Carolina's destination id is "crl" and Barreirinhas' is
// "brr" — "car" is Caraíva (BA) and "bar" is Barra dos Coqueiros (SE).
for (const dest of MA_DESTINATIONS) {
  const i = SEED.destinations.findIndex((d) => d.id === dest.id);
  if (i >= 0) SEED.destinations[i] = dest;
  else SEED.destinations.push(dest);
}
Object.assign(SEED.hotels, MA_HOTELS, MA_HOTELS_2, MA_HOTELS_3);
Object.assign(SEED.establishments, MA_ESTABLISHMENTS);
Object.assign(SEED.tours, MA_TOURS);
for (const [destId, groups] of Object.entries(MA_MENUS)) {
  for (const g of groups) SEED.menus[`${destId}|${g.estabNome}`] = g.items;
}
Object.assign(SEED.destMedia, MA_DEST_MEDIA);
SEED.microLabels["ma-sao-luis"] = "Maranhão — São Luís";
SEED.microLabels["ma-alcantara"] = "Maranhão — Alcântara";
SEED.microLabels["ma-barreirinhas"] = "Maranhão — Barreirinhas e Lençóis";
SEED.microLabels["ma-santo-amaro"] = "Maranhão — Santo Amaro";
SEED.microLabels["ma-atins"] = "Maranhão — Atins";
SEED.microLabels["ma-carolina"] = "Maranhão — Carolina e Chapada das Mesas";
SEED.microMacro["ma-sao-luis"] = "nordeste";
SEED.microMacro["ma-alcantara"] = "nordeste";
SEED.microMacro["ma-barreirinhas"] = "nordeste";
SEED.microMacro["ma-santo-amaro"] = "nordeste";
SEED.microMacro["ma-atins"] = "nordeste";
SEED.microMacro["ma-carolina"] = "nordeste";

// São Paulo base (12/12/2026, see seed-sp.ts): the first Southeast load —
// capital, Baixada Santista, Litoral Norte e Sul, Mantiqueira, Circuito das
// Águas, Brotas, Olímpia, Vale do Paraíba, São Roque, Campinas and Ribeirão
// Preto extend the catalog on a fresh seed. On an already-seeded database
// the loadSaoPauloBase action applies the same load. All sp-* micros map
// to the "sudeste" macro (same treatment as "rj-rio"). NOTE: the ids are
// "seb" for São Sebastião/Maresias ("mar" is Maracajaú/RN), "olp" for
// Olímpia ("oli" is Olinda/PE) and "cps" for Campinas ("cam" is
// Camocim/CE). Monte Verde is a district of Camanducaia-MG and its texts
// say so openly.
for (const dest of SP_DESTINATIONS) {
  const i = SEED.destinations.findIndex((d) => d.id === dest.id);
  if (i >= 0) SEED.destinations[i] = dest;
  else SEED.destinations.push(dest);
}
Object.assign(SEED.hotels, SP_HOTELS, SP_HOTELS_2, SP_HOTELS_3);
Object.assign(SEED.establishments, SP_ESTABLISHMENTS, SP_ESTABLISHMENTS_2);
Object.assign(SEED.tours, SP_TOURS, SP_TOURS_2);
for (const [destId, groups] of Object.entries(SP_MENUS)) {
  for (const g of groups) SEED.menus[`${destId}|${g.estabNome}`] = g.items;
}
Object.assign(SEED.destMedia, SP_DEST_MEDIA);
SEED.microLabels["sp-sao-paulo"] = "São Paulo — Capital";
SEED.microLabels["sp-santos"] = "São Paulo — Santos";
SEED.microLabels["sp-guaruja"] = "São Paulo — Guarujá";
SEED.microLabels["sp-ilhabela"] = "São Paulo — Ilhabela";
SEED.microLabels["sp-ubatuba"] = "São Paulo — Ubatuba";
SEED.microLabels["sp-sao-sebastiao"] = "São Paulo — São Sebastião e Maresias";
SEED.microLabels["sp-praia-grande-itanhaem"] = "São Paulo — Praia Grande e Itanhaém";
SEED.microLabels["sp-campos-do-jordao"] = "São Paulo — Campos do Jordão";
SEED.microLabels["sp-monte-verde"] = "São Paulo — Monte Verde (Camanducaia-MG)";
SEED.microLabels["sp-pinhal-sao-bento"] = "São Paulo — Sto. Antônio do Pinhal e S. Bento do Sapucaí";
SEED.microLabels["sp-holambra"] = "São Paulo — Holambra";
SEED.microLabels["sp-aguas-serra-negra"] = "São Paulo — Águas de Lindóia e Serra Negra";
SEED.microLabels["sp-brotas"] = "São Paulo — Brotas";
SEED.microLabels["sp-olimpia"] = "São Paulo — Olímpia";
SEED.microLabels["sp-aparecida"] = "São Paulo — Aparecida";
SEED.microLabels["sp-sao-roque"] = "São Paulo — São Roque";
SEED.microLabels["sp-ribeirao-preto"] = "São Paulo — Ribeirão Preto";
SEED.microLabels["sp-campinas"] = "São Paulo — Campinas";
SEED.microMacro["sp-sao-paulo"] = "sudeste";
SEED.microMacro["sp-santos"] = "sudeste";
SEED.microMacro["sp-guaruja"] = "sudeste";
SEED.microMacro["sp-ilhabela"] = "sudeste";
SEED.microMacro["sp-ubatuba"] = "sudeste";
SEED.microMacro["sp-sao-sebastiao"] = "sudeste";
SEED.microMacro["sp-praia-grande-itanhaem"] = "sudeste";
SEED.microMacro["sp-campos-do-jordao"] = "sudeste";
SEED.microMacro["sp-monte-verde"] = "sudeste";
SEED.microMacro["sp-pinhal-sao-bento"] = "sudeste";
SEED.microMacro["sp-holambra"] = "sudeste";
SEED.microMacro["sp-aguas-serra-negra"] = "sudeste";
SEED.microMacro["sp-brotas"] = "sudeste";
SEED.microMacro["sp-olimpia"] = "sudeste";
SEED.microMacro["sp-aparecida"] = "sudeste";
SEED.microMacro["sp-sao-roque"] = "sudeste";
SEED.microMacro["sp-ribeirao-preto"] = "sudeste";
SEED.microMacro["sp-campinas"] = "sudeste";

// Rio de Janeiro base (12/12/2026, see seed-rj.ts): the second Southeast
// load — capital, Niterói, Região dos Lagos (Búzios, Cabo Frio, Arraial
// do Cabo, Saquarema, Rio das Ostras), Serra (Petrópolis, Teresópolis,
// Nova Friburgo) and Costa Verde (Paraty, Angra/Ilha Grande, Penedo/
// Itatiaia, Visconde de Mauá). The capital REUSES the pre-existing "rio"
// destination (replace-by-id below refreshes its row; its hotels/
// establishments/tours are replaced by the curated base). On an
// already-seeded database the loadRioDeJaneiroBase action applies the
// same load. All rj-* micros map to the "sudeste" macro ("rj-rio"
// already did). NOTE the ids: "arc" for Arraial do Cabo ("arr" is
// Arraial d'Ajuda/BA) and "saq" for Saquarema ("sac" was already taken).
for (const dest of RJ_DESTINATIONS) {
  const i = SEED.destinations.findIndex((d) => d.id === dest.id);
  if (i >= 0) SEED.destinations[i] = dest;
  else SEED.destinations.push(dest);
}
Object.assign(SEED.hotels, RJ_HOTELS, RJ_HOTELS_2, RJ_HOTELS_3, RJ_HOTELS_4, RJ_HOTELS_5);
Object.assign(SEED.establishments, RJ_ESTABLISHMENTS, RJ_ESTABLISHMENTS_2);
Object.assign(SEED.tours, RJ_TOURS, RJ_TOURS_2);
for (const [destId, groups] of Object.entries(RJ_MENUS)) {
  for (const g of groups) SEED.menus[`${destId}|${g.estabNome}`] = g.items;
}
Object.assign(SEED.destMedia, RJ_DEST_MEDIA);
SEED.microLabels["rj-niteroi"] = "Rio de Janeiro — Niterói";
SEED.microLabels["rj-buzios"] = "Rio de Janeiro — Búzios";
SEED.microLabels["rj-cabo-frio"] = "Rio de Janeiro — Cabo Frio";
SEED.microLabels["rj-arraial-do-cabo"] = "Rio de Janeiro — Arraial do Cabo";
SEED.microLabels["rj-saquarema"] = "Rio de Janeiro — Saquarema";
SEED.microLabels["rj-rio-das-ostras"] = "Rio de Janeiro — Rio das Ostras";
SEED.microLabels["rj-petropolis"] = "Rio de Janeiro — Petrópolis";
SEED.microLabels["rj-teresopolis"] = "Rio de Janeiro — Teresópolis";
SEED.microLabels["rj-nova-friburgo"] = "Rio de Janeiro — Nova Friburgo";
SEED.microLabels["rj-paraty"] = "Rio de Janeiro — Paraty";
SEED.microLabels["rj-angra-ilha-grande"] = "Rio de Janeiro — Angra dos Reis e Ilha Grande";
SEED.microLabels["rj-penedo-itatiaia"] = "Rio de Janeiro — Penedo e Itatiaia";
SEED.microLabels["rj-visconde-de-maua"] = "Rio de Janeiro — Visconde de Mauá";
SEED.microMacro["rj-niteroi"] = "sudeste";
SEED.microMacro["rj-buzios"] = "sudeste";
SEED.microMacro["rj-cabo-frio"] = "sudeste";
SEED.microMacro["rj-arraial-do-cabo"] = "sudeste";
SEED.microMacro["rj-saquarema"] = "sudeste";
SEED.microMacro["rj-rio-das-ostras"] = "sudeste";
SEED.microMacro["rj-petropolis"] = "sudeste";
SEED.microMacro["rj-teresopolis"] = "sudeste";
SEED.microMacro["rj-nova-friburgo"] = "sudeste";
SEED.microMacro["rj-paraty"] = "sudeste";
SEED.microMacro["rj-angra-ilha-grande"] = "sudeste";
SEED.microMacro["rj-penedo-itatiaia"] = "sudeste";
SEED.microMacro["rj-visconde-de-maua"] = "sudeste";

// Minas Gerais base (12/12/2026, see seed-mg.ts): the third Southeast
// load — Belo Horizonte, the historic towns (Ouro Preto, Mariana,
// Diamantina, Tiradentes, São João del-Rei), Inhotim/Brumadinho, the
// Circuito das Águas and southern spas (Poços de Caldas, Araxá, São
// Lourenço, Caxambu) and the lake/mountain destinations (Capitólio,
// Serra do Cipó, Serra do Caraça, Lago de Furnas). Monte Verde does NOT
// enter here (already live via the São Paulo load). On an
// already-seeded database the loadMinasGeraisBase action applies the
// same load. All mg-* micros map to the "sudeste" macro. NOTE the ids:
// "mna" for Mariana ("mar" is Maracajaú) and "crc" for Serra do Caraça
// ("car" is Caraíva, "crl" is Carolina).
for (const dest of MG_DESTINATIONS) {
  const i = SEED.destinations.findIndex((d) => d.id === dest.id);
  if (i >= 0) SEED.destinations[i] = dest;
  else SEED.destinations.push(dest);
}
Object.assign(SEED.hotels, MG_HOTELS, MG_HOTELS_2, MG_HOTELS_3, MG_HOTELS_4, MG_HOTELS_5, MG_HOTELS_6);
Object.assign(SEED.establishments, MG_ESTABLISHMENTS, MG_ESTABLISHMENTS_2, MG_ESTABLISHMENTS_3);
Object.assign(SEED.tours, MG_TOURS, MG_TOURS_2, MG_TOURS_3);
for (const [destId, groups] of Object.entries(MG_MENUS)) {
  for (const g of groups) SEED.menus[`${destId}|${g.estabNome}`] = g.items;
}
Object.assign(SEED.destMedia, MG_DEST_MEDIA);
SEED.microLabels["mg-belo-horizonte"] = "Minas Gerais — Belo Horizonte";
SEED.microLabels["mg-ouro-preto"] = "Minas Gerais — Ouro Preto";
SEED.microLabels["mg-mariana"] = "Minas Gerais — Mariana";
SEED.microLabels["mg-diamantina"] = "Minas Gerais — Diamantina";
SEED.microLabels["mg-inhotim-brumadinho"] = "Minas Gerais — Inhotim e Brumadinho";
SEED.microLabels["mg-tiradentes"] = "Minas Gerais — Tiradentes";
SEED.microLabels["mg-sao-joao-del-rei"] = "Minas Gerais — São João del-Rei";
SEED.microLabels["mg-pocos-de-caldas"] = "Minas Gerais — Poços de Caldas";
SEED.microLabels["mg-araxa"] = "Minas Gerais — Araxá";
SEED.microLabels["mg-sao-lourenco"] = "Minas Gerais — São Lourenço";
SEED.microLabels["mg-caxambu"] = "Minas Gerais — Caxambu";
SEED.microLabels["mg-capitolio"] = "Minas Gerais — Capitólio";
SEED.microLabels["mg-serra-do-cipo"] = "Minas Gerais — Serra do Cipó";
SEED.microLabels["mg-serra-do-caraca"] = "Minas Gerais — Serra do Caraça";
SEED.microLabels["mg-lago-de-furnas"] = "Minas Gerais — Lago de Furnas";
SEED.microMacro["mg-belo-horizonte"] = "sudeste";
SEED.microMacro["mg-ouro-preto"] = "sudeste";
SEED.microMacro["mg-mariana"] = "sudeste";
SEED.microMacro["mg-diamantina"] = "sudeste";
SEED.microMacro["mg-inhotim-brumadinho"] = "sudeste";
SEED.microMacro["mg-tiradentes"] = "sudeste";
SEED.microMacro["mg-sao-joao-del-rei"] = "sudeste";
SEED.microMacro["mg-pocos-de-caldas"] = "sudeste";
SEED.microMacro["mg-araxa"] = "sudeste";
SEED.microMacro["mg-sao-lourenco"] = "sudeste";
SEED.microMacro["mg-caxambu"] = "sudeste";
SEED.microMacro["mg-capitolio"] = "sudeste";
SEED.microMacro["mg-serra-do-cipo"] = "sudeste";
SEED.microMacro["mg-serra-do-caraca"] = "sudeste";
SEED.microMacro["mg-lago-de-furnas"] = "sudeste";

// Espírito Santo load — the capital and coast (Vitória, Vila Velha,
// Guarapari, Anchieta/Iriri, Serra) and the mountains and north
// (Domingos Martins/Pedra Azul, Santa Teresa, Venda Nova do Imigrante,
// Itaúnas, Conceição da Barra, São Mateus): the fourth and last
// Southeast load. On an already-seeded database the
// loadEspiritoSantoBase action applies the same load. All es-* micros
// map to the "sudeste" macro. NOTE the ids: "gpi" for Guarapari ("gua"
// is Guarujá), "sra" for Serra ("seb" is São Sebastião), "itn" for
// Itaúnas ("itc" is Itacaré) and "smt" for São Mateus ("sam" is São
// Miguel do Gostoso). No municipal tourism tax was located in any of
// the 11 destinations, so no destination fee is registered; five
// destinations have NO published R$ rate at all (every ficha "sob
// consulta") and Serra's aggregators showed USD only — never converted.
for (const dest of ES_DESTINATIONS) {
  const i = SEED.destinations.findIndex((d) => d.id === dest.id);
  if (i >= 0) SEED.destinations[i] = dest;
  else SEED.destinations.push(dest);
}
Object.assign(SEED.hotels, ES_HOTELS, ES_HOTELS_2, ES_HOTELS_3, ES_HOTELS_4, ES_HOTELS_5);
Object.assign(SEED.establishments, ES_ESTABLISHMENTS, ES_ESTABLISHMENTS_2, ES_ESTABLISHMENTS_3);
Object.assign(SEED.tours, ES_TOURS, ES_TOURS_2, ES_TOURS_3);
for (const [destId, groups] of Object.entries(ES_MENUS)) {
  for (const g of groups) SEED.menus[`${destId}|${g.estabNome}`] = g.items;
}
Object.assign(SEED.destMedia, ES_DEST_MEDIA);
SEED.microLabels["es-vitoria"] = "Espírito Santo — Vitória";
SEED.microLabels["es-vila-velha"] = "Espírito Santo — Vila Velha";
SEED.microLabels["es-guarapari"] = "Espírito Santo — Guarapari";
SEED.microLabels["es-anchieta-iriri"] = "Espírito Santo — Anchieta e Iriri";
SEED.microLabels["es-serra"] = "Espírito Santo — Serra";
SEED.microLabels["es-domingos-martins-pedra-azul"] = "Espírito Santo — Domingos Martins e Pedra Azul";
SEED.microLabels["es-santa-teresa"] = "Espírito Santo — Santa Teresa";
SEED.microLabels["es-venda-nova-do-imigrante"] = "Espírito Santo — Venda Nova do Imigrante";
SEED.microLabels["es-itaunas"] = "Espírito Santo — Itaúnas";
SEED.microLabels["es-conceicao-da-barra"] = "Espírito Santo — Conceição da Barra";
SEED.microLabels["es-sao-mateus"] = "Espírito Santo — São Mateus";
SEED.microMacro["es-vitoria"] = "sudeste";
SEED.microMacro["es-vila-velha"] = "sudeste";
SEED.microMacro["es-guarapari"] = "sudeste";
SEED.microMacro["es-anchieta-iriri"] = "sudeste";
SEED.microMacro["es-serra"] = "sudeste";
SEED.microMacro["es-domingos-martins-pedra-azul"] = "sudeste";
SEED.microMacro["es-santa-teresa"] = "sudeste";
SEED.microMacro["es-venda-nova-do-imigrante"] = "sudeste";
SEED.microMacro["es-itaunas"] = "sudeste";
SEED.microMacro["es-conceicao-da-barra"] = "sudeste";
SEED.microMacro["es-sao-mateus"] = "sudeste";

// Expansão RN +50 (12/12/2026) — 215 NEW lodgings for the five EXISTING
// Rio Grande do Norte destinations (nat, pip, gos, tou, mar), collected
// with Google Places as the discovery base. The arrays are APPENDED to
// the destinations' hotel lists, never assigned: the base rows stay
// untouched. On an already-seeded database the insert-only
// loadExpansaoRN action applies the same houses with normalized-name
// dedupe (marker "expansao_rn_v1"). Touros closed at 22/50 and
// Maracajaú at 43/50 — the municipalities' real commercial supply was
// exhausted in the sources, never padded with junk, other towns'
// houses or duplicates. Diária only where published in R$: 65 houses
// enter "sob consulta" (diaria null). WhatsApp only where the source
// explicitly labels it (5 houses). The permanently closed Pousada
// Barulho do Mar (Maracajaú) is NOT loaded. NO hotel photos in this
// round (rule of the round).
for (const [destId, hotels] of Object.entries(RNEXP_HOTELS)) {
  SEED.hotels[destId] = [...(SEED.hotels[destId] ?? []), ...hotels];
}

// Carga de restaurantes do RN (12/12/2026) — 179 NEW establishments for
// the five EXISTING Rio Grande do Norte destinations (tou 15, nat 61,
// pip 38, gos 41, mar 24), collected 12/12/2026 in
// dados_reais_2027-02-12/restaurantes_*.md. The arrays are APPENDED to
// the destinations' establishment lists, never assigned: the base rows
// stay untouched. On an already-seeded database the insert-only
// loadRestaurantesRN action applies the same houses with
// normalized-name dedupe (marker "restaurantes_rn_v1") and then the 10
// completions of RNREST_UPDATES (collected fields only — coords for
// Ponta do Pirambu, Candieiro, Buji Bar and Parrachos Praia Clube, so
// they enter the radius search; rating+volume for Camarões, Mangai,
// Tábua de Carne and O Pajé; contacts for Amô and Caxangá). Rating and
// review count always travel together with the source labeled per
// ficha (Google or TripAdvisor, 12/12/2026); the Places recollection
// standardizes later. Coordinates only where the collection file
// brings them — houses without coordinates stay out of the radius
// search and are listed as pendencies. Closed/excluded houses from the
// files are NOT loaded. Restaurante Recanto do Farol (Touros): NO
// coordinate imported and the ficha is NOT touched — the collection
// did not locate that house in Touros; Adelci will say where it is.
for (const [destId, estabs] of Object.entries(RNREST_ESTABS)) {
  SEED.establishments[destId] = [...(SEED.establishments[destId] ?? []), ...estabs];
}

// Paraná load — the capital and Foz (Curitiba, Foz do Iguaçu), the coast
// (Ilha do Mel, Morretes, Antonina, Guaratuba, Matinhos/Caiobá, Pontal do
// Paraná) and the interior/north (Ponta Grossa/Vila Velha, Tibagi,
// Prudentópolis, Londrina, Maringá): the FIRST load of the South. On an
// already-seeded database the insert-only loadParana action applies the
// same load (marker "parana_v1", normalized-name dedupe inside each
// destination — nothing is deleted or overwritten). All pr-* micros map
// to the "sul" macro. NOTE the ids: "mrt" for Morretes ("mor" is Morro
// de São Paulo/BA) and "ptg" for Ponta Grossa ("pgr" is a São Paulo
// destination); "ctb" for Curitiba collides with nothing. No municipal
// tourism tax is in force in any of the 13 destinations (Curitiba has
// only the never-sanctioned 2021 bill 002.00016.2021; Morretes' studied
// tax was never confirmed in an official 2026 source), so no
// destination fee is registered; the Ilha do Mel preservation fee
// (State Law 22.315/2025) is NOT charged in Dec/2026 — collection
// postponed, no date — and the Guaratuba–Matinhos ferry is EXTINCT
// (Guaratuba Bridge opened 01/05/2026, NO toll). 73 of the 130 lodgings
// enter "sob consulta" (every ficha of Ilha do Mel and Matinhos/Caiobá;
// Pontal's aggregator showed USD only — never converted — and its
// repeated aggregator ratings were not used as notes). No photos were
// collected for Paraná — no destination media in this load.
for (const dest of PR_DESTINATIONS) {
  const i = SEED.destinations.findIndex((d) => d.id === dest.id);
  if (i >= 0) SEED.destinations[i] = dest;
  else SEED.destinations.push(dest);
}
Object.assign(SEED.hotels, PR_HOTELS, PR_HOTELS_2, PR_HOTELS_3, PR_HOTELS_4, PR_HOTELS_5);
Object.assign(SEED.establishments, PR_ESTABLISHMENTS, PR_ESTABLISHMENTS_2, PR_ESTABLISHMENTS_3);
Object.assign(SEED.tours, PR_TOURS, PR_TOURS_2, PR_TOURS_3);
for (const [destId, groups] of Object.entries(PR_MENUS)) {
  for (const g of groups) SEED.menus[`${destId}|${g.estabNome}`] = g.items;
}
Object.assign(SEED.destMedia, PR_DEST_MEDIA);
SEED.microLabels["pr-curitiba"] = "Paraná — Curitiba";
SEED.microLabels["pr-foz-do-iguacu"] = "Paraná — Foz do Iguaçu";
SEED.microLabels["pr-ilha-do-mel"] = "Paraná — Ilha do Mel";
SEED.microLabels["pr-morretes"] = "Paraná — Morretes";
SEED.microLabels["pr-antonina"] = "Paraná — Antonina";
SEED.microLabels["pr-guaratuba"] = "Paraná — Guaratuba";
SEED.microLabels["pr-matinhos-caioba"] = "Paraná — Matinhos e Caiobá";
SEED.microLabels["pr-pontal-do-parana"] = "Paraná — Pontal do Paraná";
SEED.microLabels["pr-ponta-grossa-vila-velha"] = "Paraná — Ponta Grossa e Vila Velha";
SEED.microLabels["pr-tibagi"] = "Paraná — Tibagi";
SEED.microLabels["pr-prudentopolis"] = "Paraná — Prudentópolis";
SEED.microLabels["pr-londrina"] = "Paraná — Londrina";
SEED.microLabels["pr-maringa"] = "Paraná — Maringá";
SEED.microMacro["pr-curitiba"] = "sul";
SEED.microMacro["pr-foz-do-iguacu"] = "sul";
SEED.microMacro["pr-ilha-do-mel"] = "sul";
SEED.microMacro["pr-morretes"] = "sul";
SEED.microMacro["pr-antonina"] = "sul";
SEED.microMacro["pr-guaratuba"] = "sul";
SEED.microMacro["pr-matinhos-caioba"] = "sul";
SEED.microMacro["pr-pontal-do-parana"] = "sul";
SEED.microMacro["pr-ponta-grossa-vila-velha"] = "sul";
SEED.microMacro["pr-tibagi"] = "sul";
SEED.microMacro["pr-prudentopolis"] = "sul";
SEED.microMacro["pr-londrina"] = "sul";
SEED.microMacro["pr-maringa"] = "sul";

// Santa Catarina load — the capital/island (Florianópolis), the north
// coast (Balneário Camboriú, Itajaí, Penha, Itapema e Porto Belo,
// Bombinhas), the Vale do Itajaí and the north (Blumenau, Pomerode,
// Joinville, São Francisco do Sul), the serra (Urubici, São Joaquim) and
// the south (Garopaba, Imbituba e Praia do Rosa, Laguna): the SECOND
// load of the South. On an already-seeded database the insert-only
// loadSantaCatarina action applies the same load (marker
// "santacatarina_v1", normalized-name dedupe inside each destination —
// nothing is deleted or overwritten). All sc-* micros map to the "sul"
// macro. NOTE the id: "pnh" for Penha ("pen" is Penedo e Itatiaia/RJ);
// "fln" for Florianópolis collides with nothing (no pre-existing SC
// destination exists in the seed). Verified fee facts: Bombinhas HAS a
// visitor preservation fee IN FORCE in the season (15/11/2026–
// 15/04/2027: R$ 40/car, LC 185/2013) — it is charged per vehicle/plate,
// not per person, so it stays out of the per-destination fees and is
// recorded in the Bombinhas fichas/pendências; the Ilha do Campeche
// summer landing fee (R$ 35/person, Portaria Floram 046/2026) lives in
// the tour ficha; Parque Nacional de São Joaquim entry is FREE with
// online vehicle booking + printed authorization pickup in Urubici;
// Garopaba/Imbituba/Laguna have NO visitor fee in force (Garopaba's
// Selo Turístico applies only to excursion vehicles); right-whale
// season is JULY–NOVEMBER — never promise sightings in December. 33 of
// the 171 lodgings enter "sob consulta" (Joinville is the weakest
// destination: only 2 of 11 with a published rate). No photos were
// collected for Santa Catarina — no destination media in this load, and
// no official priced menus (SC_MENUS is empty).
for (const dest of SC_DESTINATIONS) {
  const i = SEED.destinations.findIndex((d) => d.id === dest.id);
  if (i >= 0) SEED.destinations[i] = dest;
  else SEED.destinations.push(dest);
}
Object.assign(SEED.hotels, SC_HOTELS, SC_HOTELS_2, SC_HOTELS_3, SC_HOTELS_4, SC_HOTELS_5, SC_HOTELS_6);
Object.assign(SEED.establishments, SC_ESTABLISHMENTS, SC_ESTABLISHMENTS_2, SC_ESTABLISHMENTS_3, SC_ESTABLISHMENTS_4, SC_ESTABLISHMENTS_5, SC_ESTABLISHMENTS_6);
Object.assign(SEED.tours, SC_TOURS, SC_TOURS_2, SC_TOURS_3, SC_TOURS_4, SC_TOURS_5, SC_TOURS_6);
for (const [destId, groups] of Object.entries(SC_MENUS)) {
  for (const g of groups) SEED.menus[`${destId}|${g.estabNome}`] = g.items;
}
Object.assign(SEED.destMedia, SC_DEST_MEDIA);
SEED.microLabels["sc-florianopolis"] = "Santa Catarina — Florianópolis";
SEED.microLabels["sc-balneario-camboriu"] = "Santa Catarina — Balneário Camboriú";
SEED.microLabels["sc-itajai"] = "Santa Catarina — Itajaí";
SEED.microLabels["sc-penha"] = "Santa Catarina — Penha";
SEED.microLabels["sc-itapema-porto-belo"] = "Santa Catarina — Itapema e Porto Belo";
SEED.microLabels["sc-bombinhas"] = "Santa Catarina — Bombinhas";
SEED.microLabels["sc-blumenau"] = "Santa Catarina — Blumenau";
SEED.microLabels["sc-pomerode"] = "Santa Catarina — Pomerode";
SEED.microLabels["sc-joinville"] = "Santa Catarina — Joinville";
SEED.microLabels["sc-sao-francisco-do-sul"] = "Santa Catarina — São Francisco do Sul";
SEED.microLabels["sc-urubici"] = "Santa Catarina — Urubici";
SEED.microLabels["sc-sao-joaquim"] = "Santa Catarina — São Joaquim";
SEED.microLabels["sc-garopaba"] = "Santa Catarina — Garopaba";
SEED.microLabels["sc-imbituba-praia-do-rosa"] = "Santa Catarina — Imbituba e Praia do Rosa";
SEED.microLabels["sc-laguna"] = "Santa Catarina — Laguna";
SEED.microMacro["sc-florianopolis"] = "sul";
SEED.microMacro["sc-balneario-camboriu"] = "sul";
SEED.microMacro["sc-itajai"] = "sul";
SEED.microMacro["sc-penha"] = "sul";
SEED.microMacro["sc-itapema-porto-belo"] = "sul";
SEED.microMacro["sc-bombinhas"] = "sul";
SEED.microMacro["sc-blumenau"] = "sul";
SEED.microMacro["sc-pomerode"] = "sul";
SEED.microMacro["sc-joinville"] = "sul";
SEED.microMacro["sc-sao-francisco-do-sul"] = "sul";
SEED.microMacro["sc-urubici"] = "sul";
SEED.microMacro["sc-sao-joaquim"] = "sul";
SEED.microMacro["sc-garopaba"] = "sul";
SEED.microMacro["sc-imbituba-praia-do-rosa"] = "sul";
SEED.microMacro["sc-laguna"] = "sul";

// ── Rio Grande do Sul load (12/12/2026, seed-rs.ts) ─────────────────────────
// 12 destinations, 138 lodgings, 92 establishments, 79 tours from the real
// bases collected on 12/12/2026 (Serra Gaúcha, capital/litoral, interior/
// Missões). The collection counted 139 lodgings and 93 establishments:
// Castello Benvenutti appears in two bases (Bento + Garibaldi/Vale) and
// enters ONCE, in Bento; Valle Rústico's Garibaldi listing is a
// cross-reference to the Bento record — hence 138/92 in the load, with the
// dedupe documented in the seed-rs.ts header and in RS_PENDENCIAS.
// Gramado (gra) ALREADY EXISTS in the base seed: its RS entry replaces the
// destination in place, preserving the flight snap (LATAM R$ 1,622) and
// cover, with the snapNote corrected — and RS_HOTELS.gra carries the 14
// real Gramado lodgings (the base seed's "gra" hotels were Porto Alegre
// hotels filed as the flight base; Porto Alegre is now its own
// destination, poa). NO RS municipality charges a visitor fee in force:
// Gramado's Tourism Tax was REVOKED by Lei 4.522/2026 (never charge it),
// Cambará has no TPA, and Torres' Guarita charge is per-vehicle parking,
// kept inside the tour record. Museu da Baronesa (Pelotas) is CLOSED and
// out of every list. No photos and no priced menus were collected for RS.
for (const dest of RS_DESTINATIONS) {
  const i = SEED.destinations.findIndex((d) => d.id === dest.id);
  if (i >= 0) SEED.destinations[i] = dest;
  else SEED.destinations.push(dest);
}
Object.assign(SEED.hotels, RS_HOTELS, RS_HOTELS_2, RS_HOTELS_3, RS_HOTELS_4, RS_HOTELS_5, RS_HOTELS_6, RS_HOTELS_7);
Object.assign(SEED.establishments, RS_ESTABLISHMENTS, RS_ESTABLISHMENTS_2, RS_ESTABLISHMENTS_3, RS_ESTABLISHMENTS_4, RS_ESTABLISHMENTS_5, RS_ESTABLISHMENTS_6);
Object.assign(SEED.tours, RS_TOURS, RS_TOURS_2, RS_TOURS_3, RS_TOURS_4, RS_TOURS_5);
for (const [destId, groups] of Object.entries(RS_MENUS)) {
  for (const g of groups) SEED.menus[`${destId}|${g.estabNome}`] = g.items;
}
Object.assign(SEED.destMedia, RS_DEST_MEDIA);
SEED.microLabels["rs-porto-alegre"] = "Rio Grande do Sul — Porto Alegre";
SEED.microLabels["rs-gramado"] = "Serra Gaúcha — Gramado";
SEED.microLabels["rs-canela"] = "Rio Grande do Sul — Canela";
SEED.microLabels["rs-nova-petropolis"] = "Rio Grande do Sul — Nova Petrópolis";
SEED.microLabels["rs-bento-goncalves"] = "Rio Grande do Sul — Bento Gonçalves";
SEED.microLabels["rs-garibaldi"] = "Rio Grande do Sul — Garibaldi";
SEED.microLabels["rs-cambara-do-sul"] = "Rio Grande do Sul — Cambará do Sul";
SEED.microLabels["rs-torres"] = "Rio Grande do Sul — Torres";
SEED.microLabels["rs-pelotas"] = "Rio Grande do Sul — Pelotas";
SEED.microLabels["rs-santa-maria"] = "Rio Grande do Sul — Santa Maria";
SEED.microLabels["rs-sao-miguel-das-missoes"] = "Rio Grande do Sul — São Miguel das Missões";
SEED.microLabels["rs-sao-jose-dos-ausentes"] = "Rio Grande do Sul — São José dos Ausentes";
SEED.microMacro["rs-porto-alegre"] = "sul";
SEED.microMacro["rs-gramado"] = "sul";
SEED.microMacro["rs-canela"] = "sul";
SEED.microMacro["rs-nova-petropolis"] = "sul";
SEED.microMacro["rs-bento-goncalves"] = "sul";
SEED.microMacro["rs-garibaldi"] = "sul";
SEED.microMacro["rs-cambara-do-sul"] = "sul";
SEED.microMacro["rs-torres"] = "sul";
SEED.microMacro["rs-pelotas"] = "sul";
SEED.microMacro["rs-santa-maria"] = "sul";
SEED.microMacro["rs-sao-miguel-das-missoes"] = "sul";
SEED.microMacro["rs-sao-jose-dos-ausentes"] = "sul";

// Goiás + Distrito Federal real catalog of 12/12/2026 (collection in
// ~/workspace/axis-travel/dados_reais_2027-02-12/base_goias_{capital_
// serras,chapada_termas}.md and base_distritofederal.md): 10 NEW
// destinations (Goiânia, Anápolis, Pirenópolis, Cidade de Goiás, Alto
// Paraíso, Vila de São Jorge, Cavalcante, Caldas Novas, Rio Quente and
// Brasília) with 133 lodgings, 77 establishments and 66 tours. The
// base seed's generic "Chapada dos Veadeiros" destination (cha) is
// NOT touched — alp/vsj/cav are their own destinations now; the
// overlap is registered in GODF_PENDENCIAS for the owner's call.
// Fee facts: the ONLY visitor fee in force is Alto Paraíso's TCA
// (LC 064/2024, R$ 20/person for up to 7 days, municipality-wide
// including São Jorge — taxaUnica on alp and vsj); Caldas Novas' TPA
// was revoked 01/01/2025 without ever being charged; Rio Quente's
// R$ 2.40 environmental fee lives INSIDE the Hot Park ticket. The
// Hotel Nacional (Brasília) is CLOSED until 2028 and out of every
// list; the PNB pools are interdicted since 24/02/2026 and the Torre
// de TV mirante is closed — both as dated factual alerts in the tour
// fichas. No photos and no priced menus were collected for GO+DF.
for (const dest of GODF_DESTINATIONS) {
  const i = SEED.destinations.findIndex((d) => d.id === dest.id);
  if (i >= 0) SEED.destinations[i] = dest;
  else SEED.destinations.push(dest);
}
Object.assign(SEED.hotels, GODF_HOTELS, GODF_HOTELS_2, GODF_HOTELS_3, GODF_HOTELS_4, GODF_HOTELS_5, GODF_HOTELS_6, GODF_HOTELS_7, GODF_HOTELS_8);
Object.assign(SEED.establishments, GODF_ESTABLISHMENTS, GODF_ESTABLISHMENTS_2, GODF_ESTABLISHMENTS_3, GODF_ESTABLISHMENTS_4);
Object.assign(SEED.tours, GODF_TOURS, GODF_TOURS_2, GODF_TOURS_3, GODF_TOURS_4);
for (const [destId, groups] of Object.entries(GODF_MENUS)) {
  for (const g of groups) SEED.menus[`${destId}|${g.estabNome}`] = g.items;
}
Object.assign(SEED.destMedia, GODF_DEST_MEDIA);
SEED.microLabels["go-goiania"] = "Goiás — Goiânia";
SEED.microLabels["go-anapolis"] = "Goiás — Anápolis";
SEED.microLabels["go-pirenopolis"] = "Goiás — Pirenópolis";
SEED.microLabels["go-cidade-de-goias"] = "Goiás — Cidade de Goiás";
SEED.microLabels["go-alto-paraiso"] = "Goiás — Alto Paraíso de Goiás";
SEED.microLabels["go-vila-de-sao-jorge"] = "Goiás — Vila de São Jorge";
SEED.microLabels["go-cavalcante"] = "Goiás — Cavalcante";
SEED.microLabels["go-caldas-novas"] = "Goiás — Caldas Novas";
SEED.microLabels["go-rio-quente"] = "Goiás — Rio Quente";
SEED.microLabels["df-brasilia"] = "Distrito Federal — Brasília";
SEED.microMacro["go-goiania"] = "centro-oeste";
SEED.microMacro["go-anapolis"] = "centro-oeste";
SEED.microMacro["go-pirenopolis"] = "centro-oeste";
SEED.microMacro["go-cidade-de-goias"] = "centro-oeste";
SEED.microMacro["go-alto-paraiso"] = "centro-oeste";
SEED.microMacro["go-vila-de-sao-jorge"] = "centro-oeste";
SEED.microMacro["go-cavalcante"] = "centro-oeste";
SEED.microMacro["go-caldas-novas"] = "centro-oeste";
SEED.microMacro["go-rio-quente"] = "centro-oeste";
SEED.microMacro["df-brasilia"] = "centro-oeste";

// MATO GROSSO load (seed-mt.ts) — merge the MT base (collected
// 12/12/2026): 8 destinations (Cuiabá, Santo Antônio de Leverger,
// Chapada dos Guimarães, Nobres, Poconé, Cáceres, Barra do Garças
// and Alta Floresta) with 92 lodgings, 59 establishments and 55
// tours. The task's 8th named destination, Rondonópolis, has NO
// collected base anywhere — NOTHING was invented for it; the base's
// actual 8th destination is Santo Antônio de Leverger (registered
// in MT_PENDENCIAS). Fee facts: NO visitor fee in force in any of
// the 8 municipalities (Nobres' FUMTUR 10% is embedded in the
// tabelado voucher prices); Chapada's National Park entry is FREE
// (no ticket, no voucher); the Transpantaneira has NO toll; Barra
// do Garças' Águas Quentes official ticket is R$ 10/R$ 5 (the ~R$ 30
// readjustment is only a study, NOT in force). PIRACEMA MT
// 01/10/2026–31/01/2027: fishing tours are NOT sellable Dec–Jan and
// carry dated factual alerts; the Rio Cuiabá is closed to fishing
// YEAR-ROUND (State Law 12.197/2023). No photos and no priced menus
// were collected for MT.
for (const dest of MT_DESTINATIONS) {
  const i = SEED.destinations.findIndex((d) => d.id === dest.id);
  if (i >= 0) SEED.destinations[i] = dest;
  else SEED.destinations.push(dest);
}
Object.assign(SEED.hotels, MT_HOTELS, MT_HOTELS_2, MT_HOTELS_3, MT_HOTELS_4, MT_HOTELS_5, MT_HOTELS_6, MT_HOTELS_7);
Object.assign(SEED.establishments, MT_ESTABLISHMENTS, MT_ESTABLISHMENTS_2, MT_ESTABLISHMENTS_3, MT_ESTABLISHMENTS_4);
Object.assign(SEED.tours, MT_TOURS, MT_TOURS_2, MT_TOURS_3, MT_TOURS_4);
for (const [destId, groups] of Object.entries(MT_MENUS)) {
  for (const g of groups) SEED.menus[`${destId}|${g.estabNome}`] = g.items;
}
Object.assign(SEED.destMedia, MT_DEST_MEDIA);
SEED.microLabels["mt-cuiaba"] = "Mato Grosso — Cuiabá";
SEED.microLabels["mt-leverger"] = "Mato Grosso — Santo Antônio de Leverger";
SEED.microLabels["mt-chapada-dos-guimaraes"] = "Mato Grosso — Chapada dos Guimarães";
SEED.microLabels["mt-nobres"] = "Mato Grosso — Nobres";
SEED.microLabels["mt-pocone"] = "Mato Grosso — Poconé";
SEED.microLabels["mt-caceres"] = "Mato Grosso — Cáceres";
SEED.microLabels["mt-barra-do-garcas"] = "Mato Grosso — Barra do Garças";
SEED.microLabels["mt-alta-floresta"] = "Mato Grosso — Alta Floresta";
SEED.microMacro["mt-cuiaba"] = "centro-oeste";
SEED.microMacro["mt-leverger"] = "centro-oeste";
SEED.microMacro["mt-chapada-dos-guimaraes"] = "centro-oeste";
SEED.microMacro["mt-nobres"] = "centro-oeste";
SEED.microMacro["mt-pocone"] = "centro-oeste";
SEED.microMacro["mt-caceres"] = "centro-oeste";
SEED.microMacro["mt-barra-do-garcas"] = "centro-oeste";
SEED.microMacro["mt-alta-floresta"] = "centro-oeste";

// ── MATO GROSSO DO SUL (carga 12/12/2026, bases
// base_matogrossodosul_bonito_bodoquena.md e
// base_matogrossodosul_pantanal_capital.md): 8 destinos — Campo
// Grande, Ponta Porã, Corumbá, Aquidauana, Miranda, Bonito, Jardim
// e Bodoquena — com 95 hospedagens, 59 estabelecimentos e 54
// passeios. Bonito/Jardim/Bodoquena operam pelo VOUCHER ÚNICO (Lei
// 695/1995): passeios só via agência credenciada, preço tabelado,
// sem venda na portaria. TCA de Bonito: R$ 15/pessoa/dia de passeio
// desde 20/12/2025 (taxaDia 15 só em Bonito; a incidência em dias
// só de Jardim/Bodoquena não foi confirmada — pendência). PIRACEMA
// MS (IMASUL) 05/11–28/02: TODA pesca proibida, inclusive
// pesque-e-solte — passeios de pesca NÃO vendáveis de novembro a
// fevereiro. Lagoa Misteriosa SUSPENSA em dezembro (algas). Estrada
// Parque Pantanal SEM pedágio. Sem fotos e sem cardápios com preço
// coletados para MS.
for (const dest of MS_DESTINATIONS) {
  const i = SEED.destinations.findIndex((d) => d.id === dest.id);
  if (i >= 0) SEED.destinations[i] = dest;
  else SEED.destinations.push(dest);
}
Object.assign(SEED.hotels, MS_HOTELS, MS_HOTELS_2, MS_HOTELS_3, MS_HOTELS_4, MS_HOTELS_5, MS_HOTELS_6);
Object.assign(SEED.establishments, MS_ESTABLISHMENTS, MS_ESTABLISHMENTS_2, MS_ESTABLISHMENTS_3, MS_ESTABLISHMENTS_4);
Object.assign(SEED.tours, MS_TOURS, MS_TOURS_2, MS_TOURS_3, MS_TOURS_4);
for (const [destId, groups] of Object.entries(MS_MENUS)) {
  for (const g of groups) SEED.menus[`${destId}|${g.estabNome}`] = g.items;
}
Object.assign(SEED.destMedia, MS_DEST_MEDIA);
SEED.microLabels["ms-campo-grande"] = "Mato Grosso do Sul — Campo Grande";
SEED.microLabels["ms-ponta-pora"] = "Mato Grosso do Sul — Ponta Porã";
SEED.microLabels["ms-corumba"] = "Mato Grosso do Sul — Corumbá";
SEED.microLabels["ms-aquidauana"] = "Mato Grosso do Sul — Aquidauana";
SEED.microLabels["ms-miranda"] = "Mato Grosso do Sul — Miranda";
SEED.microLabels["ms-bonito"] = "Mato Grosso do Sul — Bonito";
SEED.microLabels["ms-jardim"] = "Mato Grosso do Sul — Jardim";
SEED.microLabels["ms-bodoquena"] = "Mato Grosso do Sul — Bodoquena";
SEED.microMacro["ms-campo-grande"] = "centro-oeste";
SEED.microMacro["ms-ponta-pora"] = "centro-oeste";
SEED.microMacro["ms-corumba"] = "centro-oeste";
SEED.microMacro["ms-aquidauana"] = "centro-oeste";
SEED.microMacro["ms-miranda"] = "centro-oeste";
SEED.microMacro["ms-bonito"] = "centro-oeste";
SEED.microMacro["ms-jardim"] = "centro-oeste";
SEED.microMacro["ms-bodoquena"] = "centro-oeste";

// ── RONDÔNIA (carga 12/12/2026, base base_rondonia.md): 5
// destinos — Porto Velho, Guajará-Mirim, Ji-Paraná, Cacoal e
// Vilhena — com 52 hospedagens, 35 estabelecimentos e 33
// passeios. A PRIMEIRA carga do Norte (macro "norte"). Travessia
// Guajará-Mirim ↔ Guayaramerín (Bolívia) OPERA: passageiro R$ 15
// e veículos pela tabela-teto ANTAQ jul/2026; documentos para
// cruzar NÃO verificados em fonte oficial (pendência prioritária
// — nenhuma ficha promete regra documental). TREM EM
// GUAJARÁ-MIRIM NÃO EXISTE (EFMM desativada em 1972); o passeio
// curto de trem é só em Porto Velho, gratuito, com dia divergente
// entre fontes. Museu Histórico de Guajará-Mirim fechado
// (jan/2026) — estação só como visita externa. "Cachoeira dos
// Três Tombos" e "Cachoeira das Araras" (Vilhena) NÃO confirmadas
// — fora das listas. Nenhuma taxa municipal de visita localizada
// (a de Porto Velho ficou NÃO VERIFICADA). Sem fotos e sem
// cardápios com preço coletados para RO.
for (const dest of RO_DESTINATIONS) {
  const i = SEED.destinations.findIndex((d) => d.id === dest.id);
  if (i >= 0) SEED.destinations[i] = dest;
  else SEED.destinations.push(dest);
}
Object.assign(SEED.hotels, RO_HOTELS, RO_HOTELS_2, RO_HOTELS_3);
Object.assign(SEED.establishments, RO_ESTABLISHMENTS, RO_ESTABLISHMENTS_2);
Object.assign(SEED.tours, RO_TOURS, RO_TOURS_2);
for (const [destId, groups] of Object.entries(RO_MENUS)) {
  for (const g of groups) SEED.menus[`${destId}|${g.estabNome}`] = g.items;
}
Object.assign(SEED.destMedia, RO_DEST_MEDIA);
SEED.microLabels["ro-porto-velho"] = "Rondônia — Porto Velho";
SEED.microLabels["ro-guajara-mirim"] = "Rondônia — Guajará-Mirim";
SEED.microLabels["ro-ji-parana"] = "Rondônia — Ji-Paraná";
SEED.microLabels["ro-cacoal"] = "Rondônia — Cacoal";
SEED.microLabels["ro-vilhena"] = "Rondônia — Vilhena";
SEED.microMacro["ro-porto-velho"] = "norte";
SEED.microMacro["ro-guajara-mirim"] = "norte";
SEED.microMacro["ro-ji-parana"] = "norte";
SEED.microMacro["ro-cacoal"] = "norte";
SEED.microMacro["ro-vilhena"] = "norte";

// ── TOCANTINS (seed-to.ts) ──────────────────────────────────────
// Carga real de 12/12/2026 (base_tocantins.md): 6 destinos, 51
// hospedagens, 32 restaurantes e 37 passeios. A SEGUNDA carga do
// Norte (macro "norte"). FATOS TRAVADOS: Dunas e Serra do
// Espírito Santo (PEJ) exigem agendamento + VOUCHER +
// guia/condutor credenciado (Naturatins, IN 02/2024); tarifa de
// entrada do PEJ NÃO confirmada em fonte oficial; TTS de Mateiros
// SUSPENSA por liminar do TJ-TO (2026) — não cobrar. Parque
// Nacional do Araguaia/Ilha do Bananal FECHADO (ICMBio) — NÃO
// cadastrado como destino nem passeio. Formiga Ecolodge e
// Fazenda Ecológica NÃO confirmados — fora das listas. Jalapão
// exige 4×4. Nenhuma taxa municipal de visita localizada nos 6
// destinos. Sem fotos coletadas para TO.
for (const dest of TO_DESTINATIONS) {
  const i = SEED.destinations.findIndex((d) => d.id === dest.id);
  if (i >= 0) SEED.destinations[i] = dest;
  else SEED.destinations.push(dest);
}
Object.assign(SEED.hotels, TO_HOTELS, TO_HOTELS_2, TO_HOTELS_3);
Object.assign(SEED.establishments, TO_ESTABLISHMENTS, TO_ESTABLISHMENTS_2);
Object.assign(SEED.tours, TO_TOURS, TO_TOURS_2);
for (const [destId, groups] of Object.entries(TO_MENUS)) {
  for (const g of groups) SEED.menus[`${destId}|${g.estabNome}`] = g.items;
}
Object.assign(SEED.destMedia, TO_DEST_MEDIA);
SEED.microLabels["to-palmas"] = "Tocantins — Palmas";
SEED.microLabels["to-taquarucu"] = "Tocantins — Taquaruçu";
SEED.microLabels["to-natividade"] = "Tocantins — Natividade";
SEED.microLabels["to-mateiros"] = "Tocantins — Mateiros (Jalapão)";
SEED.microLabels["to-sao-felix"] = "Tocantins — São Félix do Tocantins";
SEED.microLabels["to-ponte-alta"] = "Tocantins — Ponte Alta do Tocantins";
SEED.microMacro["to-palmas"] = "norte";
SEED.microMacro["to-taquarucu"] = "norte";
SEED.microMacro["to-natividade"] = "norte";
SEED.microMacro["to-mateiros"] = "norte";
SEED.microMacro["to-sao-felix"] = "norte";
SEED.microMacro["to-ponte-alta"] = "norte";

// ── ACRE (seed-ac.ts) ───────────────────────────────────────────
// Carga real de 12/12/2026 (base_acre.md): 5 destinos, 40
// hospedagens, 26 restaurantes e 29 passeios. A TERCEIRA carga
// do Norte (macro "norte"). FATOS TRAVADOS: Parque Nacional da
// Serra do Divisor exige AUTORIZAÇÃO PRÉVIA do ICMBio de
// Cruzeiro do Sul + barco de ~8h via Mâncio Lima — NÃO é
// bate-volta nem visita livre; taxa de ingresso não localizada.
// Fronteiras (Brasiléia–Cobija, Assis Brasil–Iñapari) só como
// fato físico de acesso — sem promessa de travessia nem detalhe
// migratório. Resex Chico Mendes NÃO é passeio livre (só com
// ICMBio e anfitriões). Nenhuma taxa de turismo vigente
// localizada nos 5 destinos. Xapuri exige pernoite (não é
// bate-volta de Rio Branco). Sem fotos coletadas para AC.
for (const dest of AC_DESTINATIONS) {
  const i = SEED.destinations.findIndex((d) => d.id === dest.id);
  if (i >= 0) SEED.destinations[i] = dest;
  else SEED.destinations.push(dest);
}
Object.assign(SEED.hotels, AC_HOTELS, AC_HOTELS_2, AC_HOTELS_3);
Object.assign(SEED.establishments, AC_ESTABLISHMENTS, AC_ESTABLISHMENTS_2);
Object.assign(SEED.tours, AC_TOURS, AC_TOURS_2);
for (const [destId, groups] of Object.entries(AC_MENUS)) {
  for (const g of groups) SEED.menus[`${destId}|${g.estabNome}`] = g.items;
}
Object.assign(SEED.destMedia, AC_DEST_MEDIA);
SEED.microLabels["ac-riobranco"] = "Acre — Rio Branco";
SEED.microLabels["ac-xapuri"] = "Acre — Xapuri";
SEED.microLabels["ac-brasileia"] = "Acre — Brasiléia";
SEED.microLabels["ac-cruzeiro"] = "Acre — Cruzeiro do Sul";
SEED.microLabels["ac-assis"] = "Acre — Assis Brasil";
SEED.microMacro["ac-riobranco"] = "norte";
SEED.microMacro["ac-xapuri"] = "norte";
SEED.microMacro["ac-brasileia"] = "norte";
SEED.microMacro["ac-cruzeiro"] = "norte";
SEED.microMacro["ac-assis"] = "norte";

// ── RORAIMA (seed-rr.ts) ────────────────────────────────────────
// Carga real de 12/12/2026 (base_roraima.md): 4 destinos, 33
// hospedagens, 20 restaurantes e 25 passeios/expedições. A
// QUARTA carga do Norte (macro "norte"). FATOS TRAVADOS:
// Monte Roraima — a subida é SOMENTE pelo lado venezuelano
// (Paraitepuy), com guia pemón licenciado obrigatório,
// autorizações ICMBio + Inparques e PASSAPORTE válido
// obrigatório INCLUSIVE para brasileiros; NÃO há trilha de
// subida pelo Brasil e a visitação brasileira é no platô,
// depois de subir pela Venezuela. A "taxa do PARNA" de R$ 50
// é valor de UMA operadora, sem confirmação no ICMBio —
// nenhuma taxa lançada. Tepequém NÃO é APA confirmada (Lei
// Estadual 2.026/2024, APPs e RPPN do Sesc) e não tem taxa
// unificada. Fronteira Pacaraima–Santa Elena só como fato de
// acesso — sem promessa de travessia nem detalhe migratório.
// Uiramutã tem oferta mínima real (4 hospedagens, 2
// restaurantes). Sem fotos coletadas para RR.
for (const dest of RR_DESTINATIONS) {
  const i = SEED.destinations.findIndex((d) => d.id === dest.id);
  if (i >= 0) SEED.destinations[i] = dest;
  else SEED.destinations.push(dest);
}
Object.assign(SEED.hotels, RR_HOTELS, RR_HOTELS_2);
Object.assign(SEED.establishments, RR_ESTABLISHMENTS);
Object.assign(SEED.tours, RR_TOURS, RR_TOURS_2);
for (const [destId, groups] of Object.entries(RR_MENUS)) {
  for (const g of groups) SEED.menus[`${destId}|${g.estabNome}`] = g.items;
}
Object.assign(SEED.destMedia, RR_DEST_MEDIA);
SEED.microLabels["rr-boavista"] = "Roraima — Boa Vista";
SEED.microLabels["rr-pacaraima"] = "Roraima — Pacaraima";
SEED.microLabels["rr-tepequem"] = "Roraima — Tepequém (Amajari)";
SEED.microLabels["rr-uiramuta"] = "Roraima — Uiramutã (Monte Roraima)";
SEED.microMacro["rr-boavista"] = "norte";
SEED.microMacro["rr-pacaraima"] = "norte";
SEED.microMacro["rr-tepequem"] = "norte";
SEED.microMacro["rr-uiramuta"] = "norte";

// ── PARÁ (seed-pa.ts) ───────────────────────────────────────────
// Carga real de 12/12/2026 (bases base_para_belem_marajo.md e
// base_para_oeste_litoral.md): 8 destinos, 75 hospedagens, 39
// restaurantes e 47 passeios. A QUINTA carga do Norte (macro
// "norte"). FATOS TRAVADOS: NENHUMA taxa de visitação vigente
// localizada para destino algum do PA — taxa zero nos 8
// destinos. O Remanso do Bosque (Belém) FECHOU em 2020 e NÃO
// entra. Travessias do Marajó pela tabela oficial da Henvil
// (12/12/2026): Icoaraci↔Camará passageiro R$ 30/40;
// Salvaterra↔Soure passageiro oficialmente GRATUITO. Ilha do
// Amor (Alter) só existe como praia na vazante (~ago–dez).
// Sem fotos nem cardápios oficiais coletados para o PA.
for (const dest of PA_DESTINATIONS) {
  const i = SEED.destinations.findIndex((d) => d.id === dest.id);
  if (i >= 0) SEED.destinations[i] = dest;
  else SEED.destinations.push(dest);
}
Object.assign(SEED.hotels, PA_HOTELS, PA_HOTELS_2, PA_HOTELS_3);
Object.assign(SEED.establishments, PA_ESTABLISHMENTS, PA_ESTABLISHMENTS_2);
Object.assign(SEED.tours, PA_TOURS, PA_TOURS_2);
for (const [destId, groups] of Object.entries(PA_MENUS)) {
  for (const g of groups) SEED.menus[`${destId}|${g.estabNome}`] = g.items;
}
Object.assign(SEED.destMedia, PA_DEST_MEDIA);
SEED.microLabels["pa-belem"] = "Pará — Belém";
SEED.microLabels["pa-marajo"] = "Pará — Ilha do Marajó";
SEED.microLabels["pa-combu"] = "Pará — Ilha do Combu";
SEED.microLabels["pa-santarem"] = "Pará — Santarém";
SEED.microLabels["pa-alter"] = "Pará — Alter do Chão";
SEED.microLabels["pa-salinopolis"] = "Pará — Salinópolis";
SEED.microLabels["pa-algodoal"] = "Pará — Ilha do Algodoal";
SEED.microLabels["pa-braganca"] = "Pará — Bragança";
SEED.microMacro["pa-belem"] = "norte";
SEED.microMacro["pa-marajo"] = "norte";
SEED.microMacro["pa-combu"] = "norte";
SEED.microMacro["pa-santarem"] = "norte";
SEED.microMacro["pa-alter"] = "norte";
SEED.microMacro["pa-salinopolis"] = "norte";
SEED.microMacro["pa-algodoal"] = "norte";
SEED.microMacro["pa-braganca"] = "norte";

// ── AMAPÁ (seed-ap.ts) ──────────────────────────────────────────
// Carga real de 12/12/2026 (base base_amapa.md, coleta principal
// + rodada complementar da mesma data): 4 destinos, 39
// hospedagens, 13 restaurantes e 18 passeios. A SEXTA carga do
// Norte (macro "norte"). FATOS TRAVADOS: Ponte Binacional do
// Oiapoque ABERTA desde 20/03/2017; brasileiros sem visto para
// a Guiana Francesa desde 31/07/2026 em TESTE de 6 meses
// (expira ~31/01/2027 — revalidar) — fronteira como fato de
// acesso, sem promessa de travessia. NENHUMA taxa de turismo
// vigente localizada — taxa zero nos 4 destinos. Macapá NÃO
// tem ligação por estrada com o resto do país. Fortaleza de
// São José gratuita (Ibram) e em restauro, aberta pela lateral
// sul; Marco Zero em obra em 2026; Festa de São Tiago é de
// JULHO (fora de época em dezembro); Serra do Navio é base
// mínima (1 hospedagem verificada; as 2 casas de fonte de
// 2010 ficam fora, em pendência). Sem fotos nem cardápios
// oficiais coletados para o AP.
for (const dest of AP_DESTINATIONS) {
  const i = SEED.destinations.findIndex((d) => d.id === dest.id);
  if (i >= 0) SEED.destinations[i] = dest;
  else SEED.destinations.push(dest);
}
Object.assign(SEED.hotels, AP_HOTELS);
Object.assign(SEED.establishments, AP_ESTABLISHMENTS);
Object.assign(SEED.tours, AP_TOURS);
for (const [destId, groups] of Object.entries(AP_MENUS)) {
  for (const g of groups) SEED.menus[`${destId}|${g.estabNome}`] = g.items;
}
Object.assign(SEED.destMedia, AP_DEST_MEDIA);
SEED.microLabels["ap-macapa"] = "Amapá — Macapá";
SEED.microLabels["ap-mazagao"] = "Amapá — Mazagão Velho";
SEED.microLabels["ap-oiapoque"] = "Amapá — Oiapoque";
SEED.microLabels["ap-serra-do-navio"] = "Amapá — Serra do Navio";
SEED.microMacro["ap-macapa"] = "norte";
SEED.microMacro["ap-mazagao"] = "norte";
SEED.microMacro["ap-oiapoque"] = "norte";
SEED.microMacro["ap-serra-do-navio"] = "norte";

// ── AMAZONAS (seed-am.ts) — a última carga do Brasil ─────────────
// 6 destinos novos (Presidente Figueiredo, Novo Airão, Parintins,
// Itacoatiara, Tefé, São Gabriel da Cachoeira) + fichas ADICIONADAS
// ao destino legado Manaus ("man"), que NÃO é substituído: as
// hospedagens de Manaus da base entram por APPEND (padrão RN), sem
// repetir os nomes legados (Juma Amazon Lodge e Hotel Villa
// Amazônia já existem; Mirante do Gavião entra uma vez, em Novo
// Airão, onde ele fica).
for (const dest of AM_DESTINATIONS) {
  const i = SEED.destinations.findIndex((d) => d.id === dest.id);
  if (i >= 0) SEED.destinations[i] = dest; else SEED.destinations.push(dest);
}
Object.assign(SEED.hotels, AM_HOTELS);
SEED.hotels["man"] = [...(SEED.hotels["man"] ?? []), ...AM_HOTELS_MANAUS];
Object.assign(SEED.establishments, AM_ESTABLISHMENTS);
Object.assign(SEED.tours, AM_TOURS);
for (const [destId, groups] of Object.entries(AM_MENUS)) {
  for (const g of groups) SEED.menus[`${destId}|${g.estabNome}`] = g.items;
}
Object.assign(SEED.destMedia, AM_DEST_MEDIA);
SEED.microLabels["am-presidente-figueiredo"] = "Amazonas — Presidente Figueiredo";
SEED.microMacro["am-presidente-figueiredo"] = "norte";
SEED.microLabels["am-novo-airao"] = "Amazonas — Novo Airão e Anavilhanas";
SEED.microMacro["am-novo-airao"] = "norte";
SEED.microLabels["am-parintins"] = "Amazonas — Parintins";
SEED.microMacro["am-parintins"] = "norte";
SEED.microLabels["am-itacoatiara"] = "Amazonas — Itacoatiara";
SEED.microMacro["am-itacoatiara"] = "norte";
SEED.microLabels["am-tefe"] = "Amazonas — Tefé e Mamirauá";
SEED.microMacro["am-tefe"] = "norte";
SEED.microLabels["am-sao-gabriel"] = "Amazonas — São Gabriel da Cachoeira";
SEED.microMacro["am-sao-gabriel"] = "norte";

// ── RN LITORAL SUL — COMPLEMENTO (seed-rn-sul.ts) ────────────────
// 2 destinos NOVOS no micro EXISTENTE "rn-litoral-sul" (rótulo
// "RN — Litoral Sul" e macro "nordeste" já registrados acima —
// nada a adicionar): Baía Formosa e Barra do Cunhaú/Canguaretama,
// coletados em 13/12/2026 por ordem do proprietário (o micro só
// tinha a Pipa). 34 hospedagens, 18 restaurantes e 15 passeios.
for (const dest of RNSUL_DESTINATIONS) {
  const i = SEED.destinations.findIndex((d) => d.id === dest.id);
  if (i >= 0) SEED.destinations[i] = dest; else SEED.destinations.push(dest);
}
Object.assign(SEED.hotels, RNSUL_HOTELS);
Object.assign(SEED.establishments, RNSUL_ESTABLISHMENTS);
Object.assign(SEED.tours, RNSUL_TOURS);
for (const [destId, groups] of Object.entries(RNSUL_MENUS)) {
  for (const g of groups) SEED.menus[`${destId}|${g.estabNome}`] = g.items;
}
Object.assign(SEED.destMedia, RNSUL_DEST_MEDIA);

// ── ARGENTINA — CARGA INTERNACIONAL (seed-ar.ts) ─────────────────
// 10 destinos NOVOS (Bariloche, Villa La Angostura, Ushuaia, El
// Calafate, Mendoza, Córdoba, Salta, Puerto Iguazú, El Chaltén e
// Puerto Madryn), cada um no seu micro "ar-*", todos na macro
// "internacional" — a área Internacional do catálogo agrupa por
// país a partir do rótulo do micro ("Argentina — X"). 253 fichas
// (113 hospedagens, 75 restaurantes, 65 passeios), coletadas em
// 13/12/2026; preços na moeda publicada (ARS/US$), nunca convertidos.
for (const dest of AR_DESTINATIONS) {
  const i = SEED.destinations.findIndex((d) => d.id === dest.id);
  if (i >= 0) SEED.destinations[i] = dest; else SEED.destinations.push(dest);
}
Object.assign(SEED.hotels, AR_HOTELS);
Object.assign(SEED.establishments, AR_ESTABLISHMENTS);
Object.assign(SEED.tours, AR_TOURS);
for (const [destId, groups] of Object.entries(AR_MENUS)) {
  for (const g of groups) SEED.menus[`${destId}|${g.estabNome}`] = g.items;
}
Object.assign(SEED.destMedia, AR_DEST_MEDIA);
SEED.microLabels["ar-bariloche"] = "Argentina — Bariloche";
SEED.microMacro["ar-bariloche"] = "internacional";
SEED.microLabels["ar-villa-la-angostura"] = "Argentina — Villa La Angostura";
SEED.microMacro["ar-villa-la-angostura"] = "internacional";
SEED.microLabels["ar-ushuaia"] = "Argentina — Ushuaia";
SEED.microMacro["ar-ushuaia"] = "internacional";
SEED.microLabels["ar-el-calafate"] = "Argentina — El Calafate";
SEED.microMacro["ar-el-calafate"] = "internacional";
SEED.microLabels["ar-mendoza"] = "Argentina — Mendoza";
SEED.microMacro["ar-mendoza"] = "internacional";
SEED.microLabels["ar-cordoba"] = "Argentina — Córdoba";
SEED.microMacro["ar-cordoba"] = "internacional";
SEED.microLabels["ar-salta"] = "Argentina — Salta";
SEED.microMacro["ar-salta"] = "internacional";
SEED.microLabels["ar-puerto-iguazu"] = "Argentina — Puerto Iguazú";
SEED.microMacro["ar-puerto-iguazu"] = "internacional";
SEED.microLabels["ar-el-chalten"] = "Argentina — El Chaltén";
SEED.microMacro["ar-el-chalten"] = "internacional";
SEED.microLabels["ar-puerto-madryn"] = "Argentina — Puerto Madryn";
SEED.microMacro["ar-puerto-madryn"] = "internacional";

// ── URUGUAI — CARGA INTERNACIONAL (seed-uy.ts) ───────────────────
// 10 destinos NOVOS (Montevidéu, Carmelo, Punta del Este, José
// Ignacio, Colonia del Sacramento, Piriápolis, Cabo Polonio, Punta
// del Diablo, La Paloma e Termas del Daymán), cada um no seu micro
// "uy-*", todos na macro "internacional" — a área Internacional do
// catálogo agrupa por país a partir do rótulo do micro ("Uruguai —
// X"). 251 fichas (116 hospedagens, 73 restaurantes, 62 passeios),
// coletadas em 13/12/2026; preços na moeda publicada (UYU/US$/R$),
// nunca convertidos. IDs conferidos contra todo o catálogo antes da
// carga (carm ≠ car/Caraíva-BA; pira ≠ pir/Piranhas-AL).
for (const dest of UY_DESTINATIONS) {
  const i = SEED.destinations.findIndex((d) => d.id === dest.id);
  if (i >= 0) SEED.destinations[i] = dest; else SEED.destinations.push(dest);
}
Object.assign(SEED.hotels, UY_HOTELS);
Object.assign(SEED.establishments, UY_ESTABLISHMENTS);
Object.assign(SEED.tours, UY_TOURS);
for (const [destId, groups] of Object.entries(UY_MENUS)) {
  for (const g of groups) SEED.menus[`${destId}|${g.estabNome}`] = g.items;
}
Object.assign(SEED.destMedia, UY_DEST_MEDIA);
SEED.microLabels["uy-montevideo"] = "Uruguai — Montevidéu";
SEED.microMacro["uy-montevideo"] = "internacional";
SEED.microLabels["uy-carmelo"] = "Uruguai — Carmelo";
SEED.microMacro["uy-carmelo"] = "internacional";
SEED.microLabels["uy-punta-del-este"] = "Uruguai — Punta del Este";
SEED.microMacro["uy-punta-del-este"] = "internacional";
SEED.microLabels["uy-jose-ignacio"] = "Uruguai — José Ignacio";
SEED.microMacro["uy-jose-ignacio"] = "internacional";
SEED.microLabels["uy-colonia"] = "Uruguai — Colonia del Sacramento";
SEED.microMacro["uy-colonia"] = "internacional";
SEED.microLabels["uy-piriapolis"] = "Uruguai — Piriápolis";
SEED.microMacro["uy-piriapolis"] = "internacional";
SEED.microLabels["uy-cabo-polonio"] = "Uruguai — Cabo Polonio";
SEED.microMacro["uy-cabo-polonio"] = "internacional";
SEED.microLabels["uy-punta-del-diablo"] = "Uruguai — Punta del Diablo";
SEED.microMacro["uy-punta-del-diablo"] = "internacional";
SEED.microLabels["uy-la-paloma"] = "Uruguai — La Paloma";
SEED.microMacro["uy-la-paloma"] = "internacional";
SEED.microLabels["uy-termas-dayman"] = "Uruguai — Termas del Daymán";
SEED.microMacro["uy-termas-dayman"] = "internacional";

// ── MOSSORÓ (RN) — DESTINO NOVO (seed-mos.ts) ────────────────────
// 1 destino NOVO (`mos`, micro "rn-mossoro", macro "nordeste"):
// 9 hospedagens, 10 restaurantes e 9 passeios/atrações, coletados em
// 15/12/2026 (base_mossoro.md) e aprovados por Adelci em 15/12/2026.
// Âncora: Hotel Thermas, com o canal direto HBook lido no site
// oficial. No banco vivo, quem insere é a passagem guardada
// loadMossoroIcapuiV1 (marcador "mossoro_icapui_v1") em actions.ts.
for (const dest of MOS_DESTINATIONS) {
  const i = SEED.destinations.findIndex((d) => d.id === dest.id);
  if (i >= 0) SEED.destinations[i] = dest; else SEED.destinations.push(dest);
}
Object.assign(SEED.hotels, MOS_HOTELS);
Object.assign(SEED.establishments, MOS_ESTABLISHMENTS);
Object.assign(SEED.tours, MOS_TOURS);
for (const [destId, groups] of Object.entries(MOS_MENUS)) {
  for (const g of groups) SEED.menus[`${destId}|${g.estabNome}`] = g.items;
}
Object.assign(SEED.destMedia, MOS_DEST_MEDIA);
SEED.microLabels["rn-mossoro"] = "RN — Mossoró";
SEED.microMacro["rn-mossoro"] = "nordeste";

// ── ICAPUÍ (CE) — DESTINO NOVO (seed-ica.ts) ─────────────────────
// 1 destino NOVO (`ica`, micro "ce-icapui", macro "nordeste"):
// 10 hospedagens, 9 restaurantes e 8 passeios/atrações, coletados em
// 15/12/2026 (base_icapi.md) e aprovados por Adelci em 15/12/2026.
// Âncora: Hotel Casa do Mar, com o motor Omnibees lido na coleta (a
// confirmação visual do href no site oficial ficou pendente — ver
// ICA_PENDENCIAS). No banco vivo, quem insere é a mesma passagem
// guardada loadMossoroIcapuiV1 (marcador "mossoro_icapui_v1").
for (const dest of ICA_DESTINATIONS) {
  const i = SEED.destinations.findIndex((d) => d.id === dest.id);
  if (i >= 0) SEED.destinations[i] = dest; else SEED.destinations.push(dest);
}
Object.assign(SEED.hotels, ICA_HOTELS);
Object.assign(SEED.establishments, ICA_ESTABLISHMENTS);
Object.assign(SEED.tours, ICA_TOURS);
for (const [destId, groups] of Object.entries(ICA_MENUS)) {
  for (const g of groups) SEED.menus[`${destId}|${g.estabNome}`] = g.items;
}
Object.assign(SEED.destMedia, ICA_DEST_MEDIA);
SEED.microLabels["ce-icapui"] = "Ceará — Icapuí";
SEED.microMacro["ce-icapui"] = "nordeste";

// ── CONDE (BA) — DESTINO NOVO (seed-cnd.ts) ─────────────────────
// 1 destino NOVO (`cnd`, micro "ba-conde", macro "nordeste"):
// 31 hospedagens, 12 restaurantes e 11 passeios/atrações, coletados
// e conferidos em 18/12/2026 (coleta_conde_ba_2026-12-18.md) e
// aprovados por Adelci em 18/12/2026. É o Conde da BAHIA (Linha
// Verde) — NÃO o Conde/PB do homônimo. No banco vivo, quem insere é
// a passagem guardada loadCondeBaV1 (marcador "conde_ba_v1") em
// actions.ts.
for (const dest of CND_DESTINATIONS) {
  const i = SEED.destinations.findIndex((d) => d.id === dest.id);
  if (i >= 0) SEED.destinations[i] = dest; else SEED.destinations.push(dest);
}
Object.assign(SEED.hotels, CND_HOTELS);
Object.assign(SEED.establishments, CND_ESTABLISHMENTS);
Object.assign(SEED.tours, CND_TOURS);
for (const [destId, groups] of Object.entries(CND_MENUS)) {
  for (const g of groups) SEED.menus[`${destId}|${g.estabNome}`] = g.items;
}
Object.assign(SEED.destMedia, CND_DEST_MEDIA);
SEED.microLabels["ba-conde"] = "Bahia — Conde";
SEED.microMacro["ba-conde"] = "nordeste";

// ── CAICÓ (RN) — DESTINO NOVO (seed-cai.ts) ─────────────────────
// 1 destino NOVO (`cai`, micro "rn-caico", macro "nordeste"):
// 18 hospedagens, 12 restaurantes e 8 passeios/atrações, coletados
// e conferidos em 18/12/2026 (dados_rn/base_caico.md, tabela
// conferencia-caico-cearamirim-2026-12-18.md) e aprovados por
// Adelci em 19/12/2026 COM OS VALORES PROPOSTOS na tabela. É o
// hub do Seridó potiguar (Festa de Sant'Ana, vocação cultura). No
// banco vivo, quem insere é a passagem guardada loadCaicoV1
// (marcador "caico_v1") em actions.ts.
for (const dest of CAI_DESTINATIONS) {
  const i = SEED.destinations.findIndex((d) => d.id === dest.id);
  if (i >= 0) SEED.destinations[i] = dest; else SEED.destinations.push(dest);
}
Object.assign(SEED.hotels, CAI_HOTELS);
Object.assign(SEED.establishments, CAI_ESTABLISHMENTS);
Object.assign(SEED.tours, CAI_TOURS);
for (const [destId, groups] of Object.entries(CAI_MENUS)) {
  for (const g of groups) SEED.menus[`${destId}|${g.estabNome}`] = g.items;
}
Object.assign(SEED.destMedia, CAI_DEST_MEDIA);
SEED.microLabels["rn-caico"] = "RN — Caicó";
SEED.microMacro["rn-caico"] = "nordeste";

// Confirmed coordinates for restaurants seeded before the radius search
// existed, geocoded 11/12/2026 from each house's published address
// (Nominatim/OpenStreetMap) and checked against its locality. Key:
// `${destId}|${name}`. Houses absent here have no confirmed location yet
// and never enter the radius search with an invented distance.
export const ESTAB_COORDS: Record<string, { lat: number; lon: number }> = {
  "gos|Restaurante da Pousada Ilha do Vento": { lat: -5.124432, lon: -35.6293532 },
  "mar|Restaurante O Pajé": { lat: -5.410568, lon: -35.3113681 },
  "nat|Camarões Restaurante": { lat: -5.8725727, lon: -35.1805394 },
  "nat|Mangai": { lat: -5.8673268, lon: -35.1815154 },
  "nat|Tábua de Carne": { lat: -5.8535969, lon: -35.2015137 },
  "jpa|Gulliver Mar": { lat: -7.1459119, lon: -34.8043413 },
  "jpa|Canoa dos Camarões": { lat: -7.1093207, lon: -34.8247711 },
  "jpa|Bar do Cuscuz": { lat: -7.1365777, lon: -34.8196946 },
  "pip|Ponta do Pirambu": { lat: -6.1878564, lon: -35.0853974 },
  // Geocoded 12/12/2026 from each house's published address (same method as
  // the entries above) and checked against the locality — these houses now
  // enter the radius search. Buji Bar (Maracajaú) and Patuá (Olinda) were
  // NOT confirmed by the geocoder and stay out until the team confirms.
  "gos|Candieiro Restaurante": { lat: -5.12287, lon: -35.63645 },
  "gos|Idílico Beach Club": { lat: -5.12381, lon: -35.6313 },
  "pip|Amô Restaurante": { lat: -6.23275, lon: -35.04245 },
  "pip|Restaurante Caxangá": { lat: -6.22817, lon: -35.04763 },
  // Touros (RN) — added 12/12/2026 after the owner, standing at the
  // Bugaendrus, got an empty 5 km result: the Touros houses had never been
  // located. Coordinates come from the owner's own collected base
  // (base_hospedagens_litoral_norte_rn.md, Google Places, 10/12/2026),
  // taken from each house's published address: Bugaendrus Paradise at
  // R. Oceano Atlântico, 368, Carnaubinha, Touros/RN (official address of
  // the pousada; the owner confirmed on site on 12/12/2026 that he was
  // there, at approx. -5.2179, -35.4285 — the base point sits ~25 m from
  // that confirmation) and Joais do Nordeste at Rua Potengi, 06, Touros/RN
  // (address published on Agoda). Restaurante Recanto do Farol stays OUT:
  // no reliable address for it in Touros/RN was found in the collected
  // sources (only a homonym in Itapoá/SC) — it remains a pendency in the
  // Owner Area until the team confirms where it is; no coordinate invented.
  "tou|Restaurante da Pousada Bugaendrus": { lat: -5.217926, lon: -35.428712 },
  "tou|Restaurante Joais do Nordeste": { lat: -5.210708, lon: -35.442139 },
};

// Fotos verificadas — onda 1 (16/12/2026, seed-fotos-onda1.ts): galerias
// coletadas das 23 casas da fila "Casa em destaque" e das hospedagens,
// passeios e restaurantes do RN e dos destinos da fila. No banco fresco,
// as linhas já nascem com a mídia (seedHotelRow/seedTourRow/seedEstabRow
// leem SEED.*Media); no banco vivo, quem aplica é a passagem guardada
// applyFotosOnda1V1 (marcador "fotos_onda1_v1"), fill-only.
Object.assign(SEED.hotelMedia, FOTOS_ONDA1_HOTEL_MEDIA);
Object.assign(SEED.tourMedia, FOTOS_ONDA1_TOUR_MEDIA);
Object.assign(SEED.estabMedia, FOTOS_ONDA1_ESTAB_MEDIA);

// Fotos verificadas — onda 2 (16/12/2026, seed-fotos-onda2.ts): os 114
// itens "não coletado" da onda 1, as 5 casas da fila que ficaram sem
// foto e os pontos fracos (Maracajaú, Cunhaú, Touros, Jeri). Mesmo
// desenho da onda 1: no banco fresco as linhas já nascem com a mídia;
// no banco vivo, quem aplica é a passagem guardada applyFotosOnda2V1
// (marcador "fotos_onda2_v1"), fill-only.
Object.assign(SEED.hotelMedia, FOTOS_ONDA2_HOTEL_MEDIA);
Object.assign(SEED.tourMedia, FOTOS_ONDA2_TOUR_MEDIA);
Object.assign(SEED.estabMedia, FOTOS_ONDA2_ESTAB_MEDIA);
// Fotos — onda 3 (16/12/2026, seed-fotos-onda3.ts): Instagram oficial
// como último recurso para fichas que seguiram sem foto nas ondas 1–2
// (Île de Pipa e Casa de Taipa). Mesmo desenho: no banco fresco as
// linhas já nascem com a mídia; no banco vivo, quem aplica é a
// passagem guardada applyFotosOnda3V1 (marcador "fotos_onda3_v1"),
// fill-only. ⚠️ URLs do CDN do Instagram expiram — recapturar na
// atualização mensal do catálogo.
Object.assign(SEED.hotelMedia, FOTOS_ONDA3_HOTEL_MEDIA);
Object.assign(SEED.tourMedia, FOTOS_ONDA3_TOUR_MEDIA);
Object.assign(SEED.estabMedia, FOTOS_ONDA3_ESTAB_MEDIA);

// Fotos — onda 4 (16/12/2026, seed-fotos-onda4.ts): Nordeste restante
// (CE, BA, PE, AL, SE, PB, PI e MA — 46 destinos), de site oficial e
// Wikimedia Commons com licença livre, toda URL reverificada na
// consolidação. Mesmo desenho: no banco fresco as linhas já nascem com
// a mídia; no banco vivo, quem aplica é a passagem guardada
// applyFotosOnda4V1 (marcador "fotos_onda4_v1"), fill-only.
Object.assign(SEED.hotelMedia, FOTOS_ONDA4_HOTEL_MEDIA);
Object.assign(SEED.tourMedia, FOTOS_ONDA4_TOUR_MEDIA);
Object.assign(SEED.estabMedia, FOTOS_ONDA4_ESTAB_MEDIA);

// Fotos — fila Réveillon, onda 1 (17/12/2026, seed-fotos-reveillon1.ts):
// as 3 primeiras fichas-lacuna da fila "Casa em destaque" do Réveillon
// (Hotel das Cataratas, Pousada Belluno e Hotel Guinza), de site oficial
// e, no Guinza, do Instagram oficial como último recurso (URLs do CDN
// recapturadas na carga). Mesmo desenho das ondas: no banco fresco as
// linhas já nascem com a mídia; no banco vivo, quem aplica é a passagem
// guardada applyFotosReveillon1V1 (marcador "fotos_reveillon1_v1"),
// fill-only.
Object.assign(SEED.hotelMedia, FOTOS_REVEILLON1_HOTEL_MEDIA);
Object.assign(SEED.tourMedia, FOTOS_REVEILLON1_TOUR_MEDIA);
Object.assign(SEED.estabMedia, FOTOS_REVEILLON1_ESTAB_MEDIA);

// Fotos — onda 5A (18/12/2026, seed-fotos-onda5a.ts): São Paulo (18
// destinos), 187 fichas e 805 fotos de site oficial e Wikimedia
// Commons. Carga SÓ de mídia: nenhum campo de ficha muda; as
// divergências de fechamento/renomeação da tabela de conferência
// ficam fora. Mesmo desenho das ondas: no banco fresco as linhas já
// nascem com a mídia; no banco vivo, quem aplica é a passagem
// guardada applyFotosOnda5aV1 (marcador "fotos_onda5a_v1"), fill-only.
Object.assign(SEED.hotelMedia, FOTOS_ONDA5A_HOTEL_MEDIA);
Object.assign(SEED.tourMedia, FOTOS_ONDA5A_TOUR_MEDIA);
Object.assign(SEED.estabMedia, FOTOS_ONDA5A_ESTAB_MEDIA);

// Fotos — onda 5B (18/12/2026, seed-fotos-onda5b.ts): Rio de Janeiro
// e Espírito Santo (25 destinos), 306 fichas e 1.297 fotos de site
// oficial e Wikimedia Commons. Carga SÓ de mídia: nenhum campo de
// ficha muda; as divergências da tabela de conferência ficam fora.
// Mesmo desenho das ondas: no banco fresco as linhas já nascem com a
// mídia; no banco vivo, quem aplica é a passagem guardada
// applyFotosOnda5bV1 (marcador "fotos_onda5b_v1"), fill-only.
Object.assign(SEED.hotelMedia, FOTOS_ONDA5B_HOTEL_MEDIA);
Object.assign(SEED.tourMedia, FOTOS_ONDA5B_TOUR_MEDIA);
Object.assign(SEED.estabMedia, FOTOS_ONDA5B_ESTAB_MEDIA);

// Fotos — onda 5C (18/12/2026, seed-fotos-onda5c.ts): Minas Gerais
// (15 destinos), 209 fichas e 907 fotos de site oficial e Wikimedia
// Commons. Carga SÓ de mídia: nenhum campo de ficha muda; as
// divergências da tabela de conferência ficam fora. Mesmo desenho
// das ondas: no banco fresco as linhas já nascem com a mídia; no
// banco vivo, quem aplica é a passagem guardada applyFotosOnda5cV1
// (marcador "fotos_onda5c_v1"), fill-only.
Object.assign(SEED.hotelMedia, FOTOS_ONDA5C_HOTEL_MEDIA);
Object.assign(SEED.tourMedia, FOTOS_ONDA5C_TOUR_MEDIA);
Object.assign(SEED.estabMedia, FOTOS_ONDA5C_ESTAB_MEDIA);

// Fotos — onda 5D (18/12/2026, seed-fotos-onda5d.ts): Paraná e Santa
// Catarina (28 destinos), 297 fichas e 1.246 fotos de site oficial e
// Wikimedia Commons. Carga SÓ de mídia: nenhum campo de ficha muda;
// as divergências da tabela de conferência ficam fora. Mesmo desenho
// das ondas: no banco fresco as linhas já nascem com a mídia; no
// banco vivo, quem aplica é a passagem guardada applyFotosOnda5dV1
// (marcador "fotos_onda5d_v1"), fill-only.
Object.assign(SEED.hotelMedia, FOTOS_ONDA5D_HOTEL_MEDIA);
Object.assign(SEED.tourMedia, FOTOS_ONDA5D_TOUR_MEDIA);
Object.assign(SEED.estabMedia, FOTOS_ONDA5D_ESTAB_MEDIA);

// Fotos — onda 5E (18/12/2026, seed-fotos-onda5e.ts): Rio Grande do
// Sul (12 destinos), 176 fichas e 746 fotos de site oficial e
// Wikimedia Commons. Carga SÓ de mídia: nenhum campo de ficha muda;
// as divergências da tabela de conferência ficam fora. Mesmo desenho
// das ondas: no banco fresco as linhas já nascem com a mídia; no
// banco vivo, quem aplica é a passagem guardada applyFotosOnda5eV1
// (marcador "fotos_onda5e_v1"), fill-only.
Object.assign(SEED.hotelMedia, FOTOS_ONDA5E_HOTEL_MEDIA);
Object.assign(SEED.tourMedia, FOTOS_ONDA5E_TOUR_MEDIA);
Object.assign(SEED.estabMedia, FOTOS_ONDA5E_ESTAB_MEDIA);

// Fotos — rodada complementar das ondas 5B–5D (18/12/2026,
// seed-fotos-onda5b2/5c2/5d2.ts): fichas que ficaram sem coleta de
// site oficial na primeira passagem das ondas 5B–5E (5B: 1 ficha,
// 1 foto; 5C: 14 fichas, 46 fotos; 5D: 17 fichas, 66 fotos; a 5E
// rendeu zero). Mesmo desenho das ondas: no banco fresco as linhas
// já nascem com a mídia; no banco vivo, quem aplica são as
// passagens guardadas applyFotosOnda5b2V1/5c2V1/5d2V1, fill-only.
Object.assign(SEED.hotelMedia, FOTOS_ONDA5B2_HOTEL_MEDIA);
Object.assign(SEED.tourMedia, FOTOS_ONDA5B2_TOUR_MEDIA);
Object.assign(SEED.estabMedia, FOTOS_ONDA5B2_ESTAB_MEDIA);
Object.assign(SEED.hotelMedia, FOTOS_ONDA5C2_HOTEL_MEDIA);
Object.assign(SEED.tourMedia, FOTOS_ONDA5C2_TOUR_MEDIA);
Object.assign(SEED.estabMedia, FOTOS_ONDA5C2_ESTAB_MEDIA);
Object.assign(SEED.hotelMedia, FOTOS_ONDA5D2_HOTEL_MEDIA);
Object.assign(SEED.tourMedia, FOTOS_ONDA5D2_TOUR_MEDIA);
Object.assign(SEED.estabMedia, FOTOS_ONDA5D2_ESTAB_MEDIA);

// Fotos — onda 6A (18/12/2026, seed-fotos-onda6a.ts): Centro-Oeste —
// GO, MT, MS e DF (27 destinos), 221 fichas e 831 fotos de site
// oficial e Wikimedia Commons. Mesmo desenho das ondas: no banco
// fresco as linhas já nascem com a mídia; no banco vivo, quem aplica
// é a passagem guardada applyFotosOnda6aV1 (marcador
// "fotos_onda6a_v1"), fill-only. Carga SÓ de mídia: nenhum campo de
// ficha muda; as divergências da tabela de conferência ficam fora.
Object.assign(SEED.hotelMedia, FOTOS_ONDA6A_HOTEL_MEDIA);
Object.assign(SEED.tourMedia, FOTOS_ONDA6A_TOUR_MEDIA);
Object.assign(SEED.estabMedia, FOTOS_ONDA6A_ESTAB_MEDIA);

// Fotos — onda 6B (18/12/2026, seed-fotos-onda6b.ts): Norte — AC,
// AP, AM, PA, RO, RR e TO, 184 fichas e 631 fotos de site oficial e
// Wikimedia Commons. Mesmo desenho das ondas: no banco fresco as
// linhas já nascem com a mídia; no banco vivo, quem aplica é a
// passagem guardada applyFotosOnda6bV1 (marcador "fotos_onda6b_v1"),
// fill-only. Carga SÓ de mídia; divergências fora.
Object.assign(SEED.hotelMedia, FOTOS_ONDA6B_HOTEL_MEDIA);
Object.assign(SEED.tourMedia, FOTOS_ONDA6B_TOUR_MEDIA);
Object.assign(SEED.estabMedia, FOTOS_ONDA6B_ESTAB_MEDIA);

// Fotos — onda 7 (18/12/2026, seed-fotos-onda7.ts): Internacional —
// Argentina e Uruguai (21 destinos), 211 fichas e 767 fotos de site
// oficial e Wikimedia Commons. Mesmo desenho das ondas: no banco
// fresco as linhas já nascem com a mídia; no banco vivo, quem aplica
// é a passagem guardada applyFotosOnda7V1 (marcador "fotos_onda7_v1"),
// fill-only. Carga SÓ de mídia; divergências fora.
Object.assign(SEED.hotelMedia, FOTOS_ONDA7_HOTEL_MEDIA);
Object.assign(SEED.tourMedia, FOTOS_ONDA7_TOUR_MEDIA);
Object.assign(SEED.estabMedia, FOTOS_ONDA7_ESTAB_MEDIA);

// Fotos — onda 8 (18/12/2026, seed-fotos-onda8.ts): sobras de todas
// as ondas — fichas brasileiras que ficaram sem foto nas ondas 1–5E,
// incl. retentativas das 5B–5E — 175 fichas e 532 fotos de site
// oficial e Wikimedia Commons. Mesmo desenho das ondas: no banco
// fresco as linhas já nascem com a mídia; no banco vivo, quem aplica
// é a passagem guardada applyFotosOnda8V1 (marcador "fotos_onda8_v1"),
// fill-only. Carga SÓ de mídia; divergências fora. As 3 fichas
// seguradas da onda (fotos em blogger.googleusercontent.com) NÃO
// estão neste arquivo — decisão do proprietário.
Object.assign(SEED.hotelMedia, FOTOS_ONDA8_HOTEL_MEDIA);
Object.assign(SEED.tourMedia, FOTOS_ONDA8_TOUR_MEDIA);
Object.assign(SEED.estabMedia, FOTOS_ONDA8_ESTAB_MEDIA);

// Fotos — Essenza Hotel, Jericoacoara (23/12/2026,
// seed-fotos-essenza.ts): seleção curada de 9 fotos do site oficial
// para a ficha jer|Essenza Hotel, que tinha só 2 — coleta pedida por
// Adelci. Merge SÓ nessa chave, DEPOIS da onda 8: no banco fresco a
// ficha já nasce com as 9; no banco vivo, quem aplica é a passagem
// guardada applyEssenzaFotosV1 (marcador "essenza_fotos_v1"), que só
// grava se a ficha tiver no máximo 2 fotos. Carga SÓ de mídia:
// nota, diária e contato não mudam.
Object.assign(SEED.hotelMedia, ESSENZA_HOTEL_MEDIA);

// Galerias de destinos — onda 8G (18/12/2026,
// seed-fotos-onda8g.ts): galerias (destMedia) de 61 destinos
// brasileiros que estavam sem galeria, 201 fotos do Wikimedia
// Commons com crédito. Merge SÓ no destMedia: no banco fresco os
// destinos já nascem com a galeria; no banco vivo, quem aplica é a
// passagem guardada applyFotosOnda8gV1 (marcador "fotos_onda8g_v1"),
// fill-only sobre destinations.mediaJson. Nenhum outro campo muda.
Object.assign(SEED.destMedia, ONDA8G_DEST_MEDIA);

// Galeria de destino — Florianópolis (19/12/2026,
// seed-fotos-fln.ts): galeria (destMedia) do fln, que estava sem
// galeria porque SC_DEST_MEDIA é vazio em seed-sc.ts. 6 fotos do
// Wikimedia Commons com crédito. Merge SÓ na chave "fln" do
// destMedia: no banco fresco o destino já nasce com a galeria; no
// banco vivo, quem aplica é a passagem guardada applyFotosFlnV1
// (marcador "fotos_fln_v1"), fill-only sobre destinations.mediaJson.
// Nenhum outro destino, ficha, nota ou preço muda.
Object.assign(SEED.destMedia, FLN_DEST_MEDIA);

// Galerias de destino — demais destinos de SC (19/12/2026,
// seed-fotos-sc.ts): galerias (destMedia) dos outros 14 destinos de
// SC, que seguiam sem galeria porque SC_DEST_MEDIA é vazio em
// seed-sc.ts. 6 fotos do Wikimedia Commons com crédito por destino
// (84 no total). Merge SÓ nas 14 chaves de SC do destMedia: no banco
// fresco os destinos já nascem com a galeria; no banco vivo, quem
// aplica é a passagem guardada applyFotosScV1 (marcador
// "fotos_sc_v1"), fill-only sobre destinations.mediaJson. Nenhum
// outro destino, ficha, nota ou preço muda.
Object.assign(SEED.destMedia, SC_DEST_GALLERIES);
