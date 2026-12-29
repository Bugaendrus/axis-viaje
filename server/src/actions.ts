// Axis Viaje — server actions.
//
// Everything the client sees comes from here; everything the owner tracks is
// written here: client accounts (scrypt-hashed passwords, server sessions),
// searches and direct-booking records. API keys live in the settings table
// and are only ever read inside these handlers — never returned to the page.

import {
defineAction,
finishBackgroundRefresh,
refreshStatus,
refreshStatusSchema,
startBackgroundRefresh,
z,
type ActionsModule,
type Ctx,
} from "./runtime";
import { and, asc, desc, eq } from "drizzle-orm";
import { crossRadars, type RadarHit } from "./radars";
import * as schema from "./schema";
import { ESTAB_COORDS, SEED, type SeedDest, type SeedEstab, type SeedHotel, type SeedTour } from "./seed";
import { PE_PENDENCIAS } from "./seed-pe";
import { AL_PENDENCIAS } from "./seed-al";
import { BA_PENDENCIAS } from "./seed-ba";
import { CE_PENDENCIAS } from "./seed-ce";
import { SE_PENDENCIAS } from "./seed-se";
import { PI_PENDENCIAS } from "./seed-pi";
import { MA_PENDENCIAS } from "./seed-ma";
import { SP_PENDENCIAS } from "./seed-sp";
import { RJ_PENDENCIAS } from "./seed-rj";
import { MG_PENDENCIAS } from "./seed-mg";
import { ES_PENDENCIAS } from "./seed-es";
import { RNEXP_DEST_IDS, RNEXP_HOTELS, RNEXP_PENDENCIAS } from "./seed-rn-exp";
import { RNREST_DEST_IDS, RNREST_ESTABS, RNREST_PENDENCIAS, RNREST_UPDATES } from "./seed-rn-rest";
import { PR_PENDENCIAS } from "./seed-pr";
import { SC_PENDENCIAS } from "./seed-sc";
import { RS_PENDENCIAS } from "./seed-rs";
import { GODF_PENDENCIAS } from "./seed-godf";
import { MT_PENDENCIAS } from "./seed-mt";
import { MS_PENDENCIAS } from "./seed-ms";
import { RO_PENDENCIAS } from "./seed-ro";
import { TO_PENDENCIAS } from "./seed-to";
import { AC_PENDENCIAS } from "./seed-ac";
import { RR_PENDENCIAS } from "./seed-rr";
import { PA_PENDENCIAS } from "./seed-pa";
import { AP_PENDENCIAS } from "./seed-ap";
import { AM_PENDENCIAS } from "./seed-am";
import { RNSUL_PENDENCIAS } from "./seed-rn-sul";
import { AR_PENDENCIAS } from "./seed-ar";
import { UY_PENDENCIAS } from "./seed-uy";
import { BUE_ESTABLISHMENTS, BUE_HOTELS, BUE_MENUS, BUE_PENDENCIAS, BUE_TOURS } from "./seed-bue";
import { NAT_PASSEIOS_TOURS } from "./seed-nat-passeios";
import { JPA_JACARE_MARGEM_TOURS } from "./seed-jpa-jacare-margem";
import {
  FLAT_BUGAENDRUS_PN_DEST_ID,
  FLAT_BUGAENDRUS_PN_HOTEL,
  FLAT_BUGAENDRUS_PN_MEDIA,
} from "./seed-flat-bugaendrus-pn";
import { NAT_CEARAMIRIM_TOURS } from "./seed-nat-cearamirim";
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
import { FOTOS_ONDA5FIX_MEDIA } from "./seed-fotos-onda5fix";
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
import { SC_ESTAB_COORDS, SC_HOTEL_COORDS } from "./seed-coords-sc";
import { maybePruneWhatsappInbox } from "./whatsapp-retention";

const PRICE_REFRESH = "prices";
const COMMISSION_PCT = 9;

// ---------------------------------------------------------------------------
// Small pure helpers (the AXIS math lives server-side; clients see results,
// owners see the formulas in the Owner Area).

function clamp01(x: number): number {
  return Math.max(0, Math.min(1, x));
}

// Non-finite guard for values read back from the database into validated
// responses. The SC incident of 12/12/2026: a text note stored in the
// flight-snapshot field made the evaluation produce iamx = NaN; the search
// row was saved with best_score = NaN and, from then on, ownerData's zod
// response rejected the whole payload (NaN is not a valid z.number()) —
// the owner login "silently" bounced back to the empty form. A NaN or
// infinite number is not panel data: nullable fields read it as null and
// sums read it as zero.
function finiteOrNull(x: number | null | undefined): number | null {
  return x !== null && x !== undefined && Number.isFinite(x) ? x : null;
}

function finiteOrZero(x: number | null | undefined): number {
  return x !== null && x !== undefined && Number.isFinite(x) ? x : 0;
}

function havKm(a: { lat: number; lon: number }, b: { lat: number; lon: number }): number {
  const R = 6371;
  const la1 = (a.lat * Math.PI) / 180;
  const la2 = (b.lat * Math.PI) / 180;
  const dla = la2 - la1;
  const dlo = ((b.lon - a.lon) * Math.PI) / 180;
  const h = Math.sin(dla / 2) ** 2 + Math.cos(la1) * Math.cos(la2) * Math.sin(dlo / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

function norm(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9 ]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// ---------------------------------------------------------------------------
// One destination box, two modes (owner's rule): the client types in a single
// free-text box either (1) only the state/region they have in mind — "Rio
// Grande do Norte" — and gets every option of that state ranked by the Nota
// AXIS with the verdict of the most viable one, or (2) the destination they
// already chose — "Pipa" — or the hotel/pousada they already have in mind,
// and the app goes straight there, with that destination/house presented
// first. Matching is typo-tolerant and accent-insensitive; a typed
// state/destination/house always wins over the macroregion select, which is
// only the fallback for an empty or unrecognized box.

/**
 * "Onde eu estou" / "minha localização" / "aqui" as an origin means the
 * client's current GPS position. The client resolves it to coordinates; if
 * an expression reaches the server without coordinates, the answer explains
 * in plain language instead of geocoding the phrase as an address.
 */
function isHereExpression(text: string): boolean {
  return /^(de |da |do |sair )?(onde (eu )?(estou|to)|minha (localizacao|posicao)( atual)?|(localizacao|posicao) atual|aqui( mesmo)?|daqui|estou aqui|eu estou aqui|meu local|local onde (eu )?estou|gps)$/.test(
    norm(text),
  );
}

const QUERY_STOPWORDS = new Set([
  "de", "da", "do", "das", "dos", "e", "em", "no", "na", "nos", "nas", "ao", "a", "o",
  "para", "pra", "quero", "ir", "viajar", "viagem", "conhecer", "visitar",
]);

// Abreviaturas como a pessoa fala (24/12/2026, caso "doutor wind
// gostoso" no aparelho): "doutor" tem de casar com o "Dr." da ficha,
// "santa/santo" com "Sta./Sto." — aplicado dos dois lados (digitado e
// nome), então a forma cheia e a abreviada viram o mesmo token.
const TOKEN_ABBREV: Record<string, string> = {
  doutor: "dr", doutora: "dr", santa: "sta", santo: "sto",
  avenida: "av", senhor: "sr", senhora: "sra",
};

function queryTokens(s: string): string[] {
  return norm(s)
    .split(" ")
    .filter((t) => t.length > 0 && !QUERY_STOPWORDS.has(t))
    .map((t) => TOKEN_ABBREV[t] ?? t);
}

function editDistance(a: string, b: string): number {
  const rows = a.length + 1;
  const cols = b.length + 1;
  const dist: number[][] = Array.from({ length: rows }, (_, i) =>
    Array.from({ length: cols }, (_, j) => (i === 0 ? j : j === 0 ? i : 0)),
  );
  for (let i = 1; i < rows; i++) {
    for (let j = 1; j < cols; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      const row = dist[i] ?? [];
      row[j] = Math.min(
        (dist[i - 1]?.[j] ?? 0) + 1,
        (row[j - 1] ?? 0) + 1,
        (dist[i - 1]?.[j - 1] ?? 0) + cost,
      );
      dist[i] = row;
    }
  }
  return dist[a.length]?.[b.length] ?? Math.max(a.length, b.length);
}

/** Typo-tolerant token equality: exact, shared 4+ letter prefix, or small edit distance. */
function tokenMatches(typed: string, known: string): boolean {
  if (typed === known) return true;
  if (typed.length < 4 || known.length < 4) return false;
  if (typed.startsWith(known) || known.startsWith(typed)) return true;
  const allowed = typed.length >= 8 || known.length >= 8 ? 2 : 1;
  return Math.abs(typed.length - known.length) <= allowed && editDistance(typed, known) <= allowed;
}

/** True when every token of `alias` is present (typo-tolerant) in the typed tokens. */
function aliasPresent(alias: string, typed: string[]): boolean {
  const aliasTokens = queryTokens(alias);
  return aliasTokens.length > 0 && aliasTokens.every((at) => typed.some((t) => tokenMatches(t, at)));
}

interface RegionScope {
  label: string;
  micros: string[];
  aliases: string[];
}

// States/regions the curated base covers, mapped to their microregions.
// Sub-regions (Litoral Norte/Sul do RN) are narrower scopes of the same state.
// Since 13/12/2026 this hand-maintained list serves ONLY the "other
// options" grouping of a chosen destination (regionLabelForMicro /
// regionMicrosForMicro below), whose semantics are unchanged. The
// destination box resolves state/region names against SEARCH_SCOPES
// (derived state + macroregion scopes + the manual non-state scopes),
// built right after this list — the hand list had stopped at the
// first-loaded states and bare state names typed later fell through
// to the lodging search.
const REGION_SCOPES: RegionScope[] = [
  {
    label: "Rio Grande do Norte",
    micros: ["rn-litoral-norte", "rn-litoral-sul", "rn-natal"],
    aliases: ["rio grande do norte", "rn"],
  },
  {
    label: "Litoral Norte do Rio Grande do Norte",
    micros: ["rn-litoral-norte"],
    aliases: ["litoral norte do rio grande do norte", "litoral norte do rn", "litoral norte"],
  },
  {
    label: "Litoral Sul do Rio Grande do Norte",
    micros: ["rn-litoral-sul"],
    aliases: ["litoral sul do rio grande do norte", "litoral sul do rn", "litoral sul"],
  },
  { label: "Paraíba", micros: ["pb-joao-pessoa"], aliases: ["paraiba", "pb"] },
  {
    label: "Pernambuco",
    micros: ["pe-recife", "pe-olinda", "pe-porto-galinhas", "pe-tamandare", "pe-noronha"],
    aliases: ["pernambuco", "pe"],
  },
  { label: "Maranhão", micros: ["ma-lencois"], aliases: ["maranhao", "ma"] },
  { label: "Amazonas", micros: ["am-manaus"], aliases: ["amazonas", "am"] },
  { label: "Goiás", micros: ["go-chapada"], aliases: ["goias", "go"] },
  { label: "Rio Grande do Sul", micros: ["rs-gramado"], aliases: ["rio grande do sul", "rs", "serra gaucha"] },
  {
    label: "Argentina",
    micros: [
      "ar-buenos", "ar-bariloche", "ar-villa-la-angostura", "ar-ushuaia",
      "ar-el-calafate", "ar-mendoza", "ar-cordoba", "ar-salta",
      "ar-puerto-iguazu", "ar-el-chalten", "ar-puerto-madryn",
    ],
    aliases: ["argentina"],
  },
];

// ---------------------------------------------------------------------------
// Derived search scopes (13/12/2026). REGION_SCOPES above stopped at the
// first-loaded states (RN, PB, PE, MA, AM, GO, RS, Argentina), so a bare
// state/region name typed for any later-loaded state — "Bahia",
// "Ceará", "Tocantins", "Amapá" — and the macroregion names — "Norte",
// "Nordeste" — matched NO scope, fell through to the lodging search and
// some establishment whose name or address contains the word won as the
// "known place" ("Norte" -> a hotel in Barrio Norte, Buenos Aires;
// "Tocantins" -> a pousada in Palmas; "Amapá" -> an address in
// Barreirinhas; "Mato Grosso" -> the Hotel Pantanal Mato Grosso). The
// scopes below are DERIVED from the catalog itself, so every future
// state load extends them automatically:
//   - one STATE scope per UF, grouping the microregions registered in
//     SEED.microLabels by their UF prefix ("ba-*" -> Bahia). The
//     grouping is what microLabels provides — the label heads cannot
//     name the scope ("RN — Litoral Norte" is headed by the
//     abbreviation, "Serra Gaúcha — Gramado" and "Amazônia — Manaus"
//     by nicknames), so the display name and the query terms (state
//     name + UF abbreviation) come from the canonical UF table;
//   - one MACROREGION scope per SEED.microMacro value ("norte",
//     "nordeste", "sudeste", "sul", "centro-oeste", "internacional"),
//     grouping the same microregions the macroregion select groups.
// The manual scopes that are NOT states stay hand-kept below (the RN
// coastal sub-regions, the Serra Gaúcha and Argentina), and the search
// box resolves against SEARCH_SCOPES = derived states + manual
// non-state scopes + macroregions. Selection inside the search is by
// alias specificity, so a narrower scope still beats a broader one
// that merely contains the typed words ("litoral norte" resolves to
// the RN coast, never to the Norte macroregion).
const UF_NAMES: Record<string, string> = {
  ac: "Acre", al: "Alagoas", am: "Amazonas", ap: "Amapá", ba: "Bahia",
  ce: "Ceará", df: "Distrito Federal", es: "Espírito Santo", go: "Goiás",
  ma: "Maranhão", mg: "Minas Gerais", ms: "Mato Grosso do Sul",
  mt: "Mato Grosso", pa: "Pará", pb: "Paraíba", pe: "Pernambuco",
  pi: "Piauí", pr: "Paraná", rj: "Rio de Janeiro", rn: "Rio Grande do Norte",
  ro: "Rondônia", rr: "Roraima", rs: "Rio Grande do Sul",
  sc: "Santa Catarina", se: "Sergipe", sp: "São Paulo", to: "Tocantins",
};

function deriveStateScopes(): RegionScope[] {
  const byUf = new Map<string, string[]>();
  for (const micro of Object.keys(SEED.microLabels)) {
    const uf = micro.split("-")[0] ?? "";
    if (!(uf in UF_NAMES)) continue;
    const micros = byUf.get(uf) ?? [];
    micros.push(micro);
    byUf.set(uf, micros);
  }
  return [...byUf.entries()].map(([uf, micros]) => ({
    label: UF_NAMES[uf]!,
    micros,
    aliases: [UF_NAMES[uf]!, uf],
  }));
}

const MACRO_LABELS: Record<string, string> = {
  norte: "Norte",
  nordeste: "Nordeste",
  sudeste: "Sudeste",
  sul: "Sul",
  "centro-oeste": "Centro-Oeste",
  internacional: "Internacional",
};

// UF → macrorregião (o MESMO mapa do cliente): desde 13/12/2026 a caixa
// "Macrorregião" não existe mais no formulário — quando a caixa de
// destino fica vazia, o fallback de escopo da busca é a macrorregião da
// ORIGEM do viajante. O cliente deriva da UF quando a origem é da lista;
// quando a origem é GPS/texto ele manda o sentinela macro: "origem" e o
// searchTrip deriva aqui, das coordenadas já resolvidas.
const UF_MACRO: Record<string, string> = {
  RN: "nordeste", PB: "nordeste", PE: "nordeste", MA: "nordeste", PI: "nordeste",
  CE: "nordeste", AL: "nordeste", SE: "nordeste", BA: "nordeste",
  AC: "norte", AM: "norte", AP: "norte", PA: "norte", RO: "norte", RR: "norte", TO: "norte",
  DF: "centro-oeste", GO: "centro-oeste", MT: "centro-oeste", MS: "centro-oeste",
  ES: "sudeste", MG: "sudeste", RJ: "sudeste", SP: "sudeste",
  PR: "sul", RS: "sul", SC: "sul",
};

function macroFromOriginName(nome: string): string | null {
  const uf = nome.match(/\(([A-Z]{2})\)\s*$/)?.[1];
  return uf ? (UF_MACRO[uf] ?? null) : null;
}

function deriveMacroregionScopes(): RegionScope[] {
  const byMacro = new Map<string, string[]>();
  for (const micro of Object.keys(SEED.microLabels)) {
    // Same default as the rest of the code: a microregion without an
    // explicit macro counts as Nordeste.
    const macro = SEED.microMacro[micro] ?? "nordeste";
    const micros = byMacro.get(macro) ?? [];
    micros.push(micro);
    byMacro.set(macro, micros);
  }
  return [...byMacro.entries()].map(([macro, micros]) => ({
    label: MACRO_LABELS[macro] ?? macro,
    micros,
    aliases: [macro],
  }));
}

// Manual scopes that are NOT states, kept by hand for the search box:
// the RN coastal sub-regions, the Serra Gaúcha (Gramado + Canela — the
// old hand list folded "serra gaucha" into the RS entry covering only
// the Gramado microregion, written before Canela had its own) and
// Argentina.
const MANUAL_QUERY_SCOPES: RegionScope[] = [
  {
    label: "Litoral Norte do Rio Grande do Norte",
    micros: ["rn-litoral-norte"],
    aliases: ["litoral norte do rio grande do norte", "litoral norte do rn", "litoral norte"],
  },
  {
    label: "Litoral Sul do Rio Grande do Norte",
    micros: ["rn-litoral-sul"],
    aliases: ["litoral sul do rio grande do norte", "litoral sul do rn", "litoral sul"],
  },
  { label: "Serra Gaúcha", micros: ["rs-gramado", "rs-canela"], aliases: ["serra gaucha"] },
  {
    label: "Argentina",
    micros: [
      "ar-buenos", "ar-bariloche", "ar-villa-la-angostura", "ar-ushuaia",
      "ar-el-calafate", "ar-mendoza", "ar-cordoba", "ar-salta",
      "ar-puerto-iguazu", "ar-el-chalten", "ar-puerto-madryn",
    ],
    aliases: ["argentina"],
  },
];

const DERIVED_STATE_SCOPES: RegionScope[] = deriveStateScopes();
const MACROREGION_SCOPES: RegionScope[] = deriveMacroregionScopes();

/** What the destination box resolves state/region names against. */
const SEARCH_SCOPES: RegionScope[] = [
  ...DERIVED_STATE_SCOPES,
  ...MANUAL_QUERY_SCOPES,
  ...MACROREGION_SCOPES,
];

// How clients name each destination (beyond the catalog name/search term).
const DEST_ALIASES: Record<string, string[]> = {
  jpa: ["joao pessoa", "jampa"],
  rec: ["recife", "boa viagem"],
  oli: ["olinda"],
  pga: ["porto de galinhas", "maracaipe", "muro alto"],
  tam: ["tamandare", "praia dos carneiros", "carneiros"],
  nat: ["natal"],
  pip: ["pipa", "praia da pipa", "tibau do sul", "tibau"],
  gos: ["sao miguel do gostoso", "gostoso"],
  tou: ["touros"],
  mar: ["maracajau"],
  nor: ["fernando de noronha", "noronha"],
  gra: ["gramado"],
  can: ["caninde", "xingo", "caninde de sao francisco", "canions do xingo"],
  cnl: ["canela"],
  bue: ["buenos aires"],
  brc: ["bariloche", "san carlos de bariloche"],
  vla: ["villa la angostura", "angostura"],
  ush: ["ushuaia"],
  ecf: ["el calafate", "calafate", "perito moreno"],
  mdz: ["mendoza"],
  cba: ["cordoba"],
  sla: ["salta"],
  igr: ["puerto iguazu", "iguazu argentina", "cataratas do iguazu"],
  elc: ["el chalten", "chalten", "fitz roy"],
  pmy: ["puerto madryn", "madryn", "peninsula valdes", "valdes"],
  len: ["lencois maranhenses", "lencois", "barreirinhas"],
  rio: ["rio de janeiro", "rio"],
  cha: ["chapada dos veadeiros", "chapada", "alto paraiso de goias", "alto paraiso"],
  man: ["manaus", "amazonia"],
};

export interface DestTextMatch {
  destId: string;
  aliasTokens: string[];
  specificity: number;
  exact: boolean;
  tier: number;
}

/**
 * Resolves the destination box text to at most one catalog destination.
 * Candidates are ranked by match tier first and only then by specificity
 * (alias length), so an exact name can never be stolen by a longer name
 * that merely resembles it:
 *  tier 3 — explicit pick: the client clicked a suggestion whose label is
 *    exactly this destination's name/search term (and the box still shows
 *    that label). Resolved by identity, never by the fuzzy matcher.
 *  tier 2 — the box is exactly the alias (every typed token is an alias
 *    token, all verbatim): "aracaju" names Aracaju.
 *  tier 1 — the alias appears verbatim inside a longer box ("pipa rn").
 *  tier 0 — typo-tolerant only: some alias token matched via edit
 *    distance/prefix. "aracaju" is ALSO a tier-0 near-miss of "maracajau"
 *    (edit distance 2) — the tier gap is what keeps it from winning.
 * Within a tier the most specific (longest) alias wins, as before
 * ("praia da pipa" beats "pipa"; "sao miguel dos milagres" resolves to
 * Milagres, never to a partial "sao miguel" reading of Gostoso).
 */
export function matchDestination(
  text: string,
  dests: { id: string; nome: string }[],
  pickedText?: string | null,
): DestTextMatch | null {
  const typed = queryTokens(text);
  if (typed.length === 0) return null;
  // A pick is only authoritative while the box still shows the picked label.
  const pickedNorm = pickedText && norm(pickedText) === norm(text) ? norm(pickedText) : null;
  let best: DestTextMatch | null = null;
  for (const d of dests) {
    const seedDest = SEED.destinations.find((s) => s.id === d.id);
    const aliases = [
      ...(DEST_ALIASES[d.id] ?? []),
      ...(seedDest?.busca ? [seedDest.busca] : []),
      d.nome.replace(/\s*\([^)]*\)\s*/g, " "),
    ];
    for (const alias of aliases) {
      const aliasTokens = queryTokens(alias);
      if (aliasTokens.length === 0) continue;
      let tier: number;
      let exact: boolean;
      if (pickedNorm !== null && norm(alias) === pickedNorm) {
        tier = 3;
        exact = true;
      } else {
        if (!aliasPresent(alias, typed)) continue;
        exact = aliasTokens.every((at) => typed.includes(at));
        const covers = exact && typed.every((t) => aliasTokens.includes(t));
        tier = covers ? 2 : exact ? 1 : 0;
      }
      const specificity = aliasTokens.join(" ").length;
      if (!best || tier > best.tier || (tier === best.tier && specificity > best.specificity)) {
        best = { destId: d.id, aliasTokens, specificity, exact, tier };
      }
    }
  }
  return best;
}

/**
 * Every origin the search can offer: the curated city list (SEED.origins)
 * PLUS every catalog destination (16/12/2026, owner's report: "digitei
 * Touros na origem e ele não está indexado, não mostra pra escolher
 * Touros (RN)"). SEED.origins is a hand-kept set of 18 hub cities, so a
 * catalog destination that is not also a hub — Touros, São Miguel do
 * Gostoso, Jericoacoara, most of the 239 — could never be picked as an
 * origin, even though the catalog sells trips TO it and the traveler's
 * home is very often one of those places. Destinations enter with their
 * own name/coordinates; a destination whose city the curated list
 * already covers — under the same id ("nat"), another id ("gru" for
 * São Paulo, "bueo" for Buenos Aires) or a slightly different label —
 * is skipped, so the curated entry stays the origin of record. The one
 * exception is an id COLLISION with a DIFFERENT city: in SEED.origins
 * "par" is Paris and "lon" is Londres, while in the catalog "par" is
 * Paraty (RJ) and "lon" is Londrina (PR) — those destinations enter
 * with a "dest-" prefixed origin id and resolve by their own
 * coordinates (see the origin resolution in searchTrip), never as the
 * other city.
 */
function catalogOrigins(
  dests: { id: string; nome: string; lat: number; lon: number }[],
): { id: string; nome: string; lat: number; lon: number }[] {
  const baseOf = (nome: string): string => norm(nome.replace(/\s*\([^)]*\)\s*/g, " "));
  const curated = Object.entries(SEED.origins).map(([id, o]) => ({ id, nome: o.nome, lat: o.lat, lon: o.lon }));
  const out = [...curated];
  const nomes = new Set(curated.map((o) => norm(o.nome)));
  const curatedBases = new Set(curated.map((o) => baseOf(o.nome)));
  for (const d of dests) {
    const nomeN = norm(d.nome);
    if (nomes.has(nomeN)) continue;
    const curatedSameId = SEED.origins[d.id];
    if (curatedSameId) {
      if (baseOf(curatedSameId.nome) === baseOf(d.nome)) continue;
      out.push({ id: `dest-${d.id}`, nome: d.nome, lat: d.lat, lon: d.lon });
      nomes.add(nomeN);
      continue;
    }
    if (curatedBases.has(baseOf(d.nome))) continue;
    out.push({ id: d.id, nome: d.nome, lat: d.lat, lon: d.lon });
    nomes.add(nomeN);
  }
  return out;
}

/** Destination id behind an origin id (plain, or "dest-"-prefixed on an id collision). */
function destIdOfOriginId(originId: string): string {
  return originId.startsWith("dest-") ? originId.slice("dest-".length) : originId;
}

/** State/region label that contains a microregion (for "other options" scope). */
function regionLabelForMicro(micro: string): string {
  const scope = REGION_SCOPES.find((r) => r.micros.includes(micro) && r.micros.length > 1);
  return scope?.label ?? SEED.microLabels[micro] ?? micro;
}

/** Microregions of the state/region that contains `micro` (all its options). */
function regionMicrosForMicro(micro: string): string[] {
  const scope = REGION_SCOPES.find((r) => r.micros.includes(micro) && r.micros.length > 1);
  return scope?.micros ?? [micro];
}

const GENERIC_LODGING_WORDS = new Set([
  "hotel", "hoteis", "pousada", "pousadas", "resort", "hostel", "flat", "flats", "suite", "suites",
  "hospedagem", "casa", "chale", "chales", "apart", "spa",
]);

// Kind words of restaurants/bars and of tours, for the strict ficha-name
// match in the destination box (18/12/2026): like the lodging words above,
// they name the KIND of the ficha, never the ficha itself — "Cobo
// Restaurante & Wine Bar" is named by "cobo"/"wine", not by "restaurante".
const GENERIC_ESTAB_WORDS = new Set([
  "restaurante", "restaurantes", "bar", "bares", "lanchonete", "pizzaria", "churrascaria",
  "hamburgueria", "cafeteria", "cafe", "bistro", "cantina", "choperia", "sorveteria",
  "doceria", "padaria", "gastrobar", "boteco", "casa",
  // Descritores de formato que abrem o nome sem nomear a ficha
  // (24/12/2026, caso Dr. Wind): "Restaurante e Day Use Dr. Wind" é
  // nomeado por "dr wind" — sem "day"/"use" aqui, a palavra-chefe da
  // ficha virava "day" e a busca pelo nome real não encontrava nada.
  "day", "use", "beach", "club", "spa",
]);
const GENERIC_TOUR_WORDS = new Set([
  "passeio", "passeios", "tour", "tours", "excursao", "excursoes", "trilha", "trilhas",
  "visita", "visitas", "roteiro", "roteiros", "city", "day", "use",
]);

type HotelRow = typeof schema.hotels.$inferSelect;

/** Fuzzy hotel-name score (typos tolerated), shared by searchHotels and the destination box. */
function hotelNameScore(h: HotelRow, q: string, qTokens: string[]): number {
  const hay = norm(`${h.name} ${h.apelidos ?? ""} ${h.tipo ?? ""}`);
  let score = 0;
  if (q.length >= 3 && hay.includes(q)) score += 10;
  for (const t of qTokens) if (hay.includes(t)) score += 3;
  for (const t of qTokens) {
    for (const w of hay.split(" ")) {
      if (w.length >= 4 && t.length >= 4 && (w.startsWith(t.slice(0, 4)) || t.startsWith(w.slice(0, 4)))) score += 1;
    }
  }
  return score;
}

// Password hashing with Web Crypto PBKDF2 (no host modules in action code).
const PBKDF2_ITERATIONS = 120_000;

function toHex(bytes: Uint8Array): string {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

function fromHex(hex: string): Uint8Array {
  const out = new Uint8Array(hex.length / 2);
  for (let i = 0; i < out.length; i++) out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  return out;
}

async function pbkdf2(password: string, salt: Uint8Array, iterations: number): Promise<Uint8Array> {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", salt: salt as unknown as ArrayBuffer, iterations, hash: "SHA-256" },
    key,
    512,
  );
  return new Uint8Array(bits);
}

async function hashPassword(password: string): Promise<string> {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const hash = await pbkdf2(password, salt, PBKDF2_ITERATIONS);
  return `pbkdf2:${PBKDF2_ITERATIONS}:${toHex(salt)}:${toHex(hash)}`;
}

async function verifyPassword(password: string, stored: string): Promise<boolean> {
  const parts = stored.split(":");
  if (parts.length !== 4 || parts[0] !== "pbkdf2") return false;
  const iterations = Number(parts[1]);
  const salt = fromHex(parts[2] ?? "");
  const expected = fromHex(parts[3] ?? "");
  if (!iterations || salt.length === 0 || expected.length === 0) return false;
  const actual = await pbkdf2(password, salt, iterations);
  if (actual.length !== expected.length) return false;
  let diff = 0;
  for (let i = 0; i < actual.length; i++) diff |= (actual[i] ?? 0) ^ (expected[i] ?? 0);
  return diff === 0;
}

function newToken(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

// Owner-login brute-force guard: after this many wrong passwords in a row,
// ownerLogin refuses every new attempt for the block window.
const OWNER_LOGIN_MAX_FAILS = 5;
const OWNER_LOGIN_BLOCK_MS = 15 * 60 * 1000;

type Db = ReturnType<Ctx["db"]>;

async function getSetting(db: Db, key: string): Promise<string | null> {
  const rows = await db.select().from(schema.settings).where(eq(schema.settings.key, key));
  return rows[0]?.value ?? null;
}

async function setSetting(db: Db, key: string, value: string): Promise<void> {
  await db
    .insert(schema.settings)
    .values({ key, value })
    .onConflictDoUpdate({ target: schema.settings.key, set: { value } });
}

type ClientRow = typeof schema.clients.$inferSelect;

function publicClient(row: ClientRow) {
  return {
    id: row.id,
    code: row.code,
    name: row.name,
    email: row.email,
    whatsapp: row.whatsapp,
    homeCity: row.homeCity,
    motivation: row.motivation,
    profile: row.profile,
    createdAt: row.createdAt.toISOString(),
  };
}

const clientSchema = z.object({
  id: z.number(),
  code: z.string(),
  name: z.string(),
  email: z.string(),
  whatsapp: z.string(),
  homeCity: z.string(),
  motivation: z.string(),
  profile: z.string(),
  createdAt: z.string(),
});

// ---------------------------------------------------------------------------
// Persistent login (owner requirement, 11/12/2026): after signing up or
// signing in, the client STAYS signed in on that device — no e-mail/password
// on every visit. The session token (never the password) is what the client
// stores; on the server each session lasts 30 days and is renewed on use
// (sliding expiry: once half the validity has passed, a validated use pushes
// the expiry back to a full 30 days). An expired session is deleted on
// validation. The client ends a session with "Sair" (logoutClient deletes
// the server row); the owner can revoke every session of a client from the
// Owner Area (ownerRevokeClientSessions). The Owner Area only ever sees
// technical facts about sessions (counts, last use, expiry) — never tokens.

const SESSION_TTL_MS = 30 * 24 * 3600_000;
const SESSION_RENEW_AFTER_MS = SESSION_TTL_MS / 2;
const SESSION_TOUCH_MS = 3600_000;

type SessionRow = typeof schema.sessions.$inferSelect;

/** Creates a fresh 30-day persistent session for a client and returns its token. */
async function createClientSession(db: Db, clientId: number): Promise<string> {
  const token = newToken();
  const now = new Date();
  await db.insert(schema.sessions).values({
    token,
    clientId,
    createdAt: now,
    lastSeenAt: now,
    expiresAt: new Date(now.getTime() + SESSION_TTL_MS),
  });
  return token;
}

/**
 * Validates a session token: returns the live session row, or null when the
 * token is unknown or expired (expired rows are deleted here). On a valid
 * use it stamps lastSeenAt (throttled to one write per hour) and renews the
 * 30-day expiry once half of it has elapsed. Legacy rows (expiresAt null,
 * created before the persistent-login rule) receive their first 30-day
 * expiry instead of being cut off.
 */
async function validSession(ctx: Ctx, token: string | null | undefined): Promise<SessionRow | null> {
  if (!token) return null;
  const db = ctx.db<typeof schema>();
  const rows = await db.select().from(schema.sessions).where(eq(schema.sessions.token, token));
  const session = rows[0];
  if (!session) return null;
  const now = Date.now();
  if (session.expiresAt && session.expiresAt.getTime() <= now) {
    await db.delete(schema.sessions).where(eq(schema.sessions.token, token));
    return null;
  }
  const patch: Partial<{ lastSeenAt: Date; expiresAt: Date }> = {};
  if (!session.lastSeenAt || now - session.lastSeenAt.getTime() >= SESSION_TOUCH_MS) {
    patch.lastSeenAt = new Date(now);
  }
  if (!session.expiresAt || session.expiresAt.getTime() - now <= SESSION_RENEW_AFTER_MS) {
    patch.expiresAt = new Date(now + SESSION_TTL_MS);
  }
  if (patch.lastSeenAt || patch.expiresAt) {
    await db.update(schema.sessions).set(patch).where(eq(schema.sessions.token, token));
    return { ...session, ...patch };
  }
  return session;
}

async function clientFromToken(ctx: Ctx, token: string | null | undefined): Promise<ClientRow | null> {
  const session = await validSession(ctx, token);
  if (!session) return null;
  const db = ctx.db<typeof schema>();
  const rows = await db.select().from(schema.clients).where(eq(schema.clients.id, session.clientId));
  return rows[0] ?? null;
}

// Who made a contact, for the internal referral record (owner rule,
// 12/12/2026: every contact registers, with or without an account). A
// logged-in client is identified by the account itself (name + registered
// WhatsApp). A visitor is identified only by the light identification they
// chose to leave at that moment (name + WhatsApp, asked — never forced);
// with neither, the record stays anonymous ("visitante").
function guestIdentification(
  client: ClientRow | null,
  guestName: string | null | undefined,
  guestWhats: string | null | undefined,
): { name: string | null; whats: string | null } {
  if (client) return { name: client.name, whats: client.whatsapp };
  const name = guestName?.trim() ? guestName.trim() : null;
  const whats = guestWhats?.trim() ? guestWhats.trim() : null;
  return { name, whats };
}

// Linha de cadastro na mensagem de contato (decisão do Adelci, 20/12/2026):
// a casa precisa saber, pela própria mensagem que recebe, se quem escreve é
// cliente cadastrado ou visitante — sem isso, a Flávia não diferenciava os
// dois (o desconto de Cliente da Casa é só de quem tem cadastro). A linha
// entra logo depois da mensagem-base (que já traz o voucher) e ANTES da
// frase de datas, que continua sendo a última da mensagem. A ligação
// respeita a pontuação da base, como já faz a frase de datas: base sem
// pontuação final ganha ". " antes da linha.
function comLinhaCadastro(base: string, client: ClientRow | null): string {
  const linha = client
    ? `Sou cadastrado na Axis Viaje: ${client.name} (cadastro ${client.code}).`
    : "Ainda não tenho cadastro na Axis Viaje.";
  const b = base.trimEnd();
  return /[.!?…]$/.test(b) ? `${b} ${linha}` : `${b}. ${linha}`;
}

async function isOwner(ctx: Ctx, token: string | null | undefined): Promise<boolean> {
  if (!token) return false;
  const db = ctx.db<typeof schema>();
  const active = await getSetting(db, "owner_token");
  return active !== null && active === token;
}

// ---------------------------------------------------------------------------
// Trip math: automatic displacement/cost estimate per destination, then the
// IAM-X score. Mirrors the owner's regulation (axis_viagens.py), with the
// package approved by the owner on 13/12/2026: the budget factor (V2) left
// the score aggregation — the note now measures only the experience
// (6 factors, k = 6, anchors V1·V5) and the budget became a separate,
// always-visible signal next to the seal (see budgetSignal in searchTrip).
// Later the same day (21h) the owner approved the MODEL RECIPE on top:
// per-destination motivation adequation + vocation, environment read by
// motivation, trip time by the displacement÷stay ratio, and the seal born
// from the Destination Note at the evaluated motivation (see the RECEITA
// block above v3Ambiente and seloDoDestino).

interface DestData {
  id: string;
  nome: string;
  micro: string;
  lat: number;
  lon: number;
  hotelDia: number | null;
  // Referência dupla (19/12/2026): diária de alta temporada + fonte/data,
  // direto da linha do destino (ver schema.ts). Display-only.
  hotelDiaAlta: number | null;
  hotelDiaAltaNote: string | null;
  alimDia: number | null;
  taxaFixa: number;
  taxaDia: number;
  taxaUnica: number;
  vooBase: number | null;
  vooKm: number | null;
  road: Record<string, { km: number; h: number }>;
  pop: number | null;
  desloc: number | null;
  nota: number | null;
  fit: Record<string, number>;
  snap: { preco: number; cia: string; esc: number; dur: number; idaTxt: string; voltaTxt: string } | null;
  snapFr: number | null;
  snapHrec: number | null;
  snapNote: string | null;
  transferH: number;
  img: string | null;
  alt: string | null;
  mediaJson: string | null;
}

function destFromRow(row: typeof schema.destinations.$inferSelect): DestData {
  return {
    id: row.id,
    nome: row.name,
    micro: row.micro,
    lat: row.lat,
    lon: row.lon,
    hotelDia: row.hotelDia,
    hotelDiaAlta: row.hotelDiaAlta,
    hotelDiaAltaNote: row.hotelDiaAltaNote,
    alimDia: row.alimDia,
    taxaFixa: row.taxaFixa,
    taxaDia: row.taxaDia,
    taxaUnica: row.taxaUnica,
    vooBase: row.vooBase,
    vooKm: row.vooKm,
    road: row.roadJson ? (JSON.parse(row.roadJson) as Record<string, { km: number; h: number }>) : {},
    pop: row.pop,
    desloc: row.desloc,
    nota: row.nota,
    fit: row.fitJson ? (JSON.parse(row.fitJson) as Record<string, number>) : {},
    snap: (() => {
      // Defesa (correção 12/12/2026): snapJson legado pode conter uma string
      // (cargas SC/RS gravaram texto no campo do snapshot de voo). Só vale
      // como snap se for objeto; qualquer outro tipo é tratado como null.
      if (!row.snapJson) return null;
      const parsed: unknown = JSON.parse(row.snapJson);
      return parsed !== null && typeof parsed === "object"
        ? (parsed as DestData["snap"])
        : null;
    })(),
    snapFr: row.snapFr,
    snapHrec: row.snapHrec,
    snapNote: row.snapNote,
    transferH: row.transferH,
    img: row.img,
    alt: row.alt,
    mediaJson: row.mediaJson,
  };
}

// ---------------------------------------------------------------------------
// "Monte sua viagem" (pacote aprovado pelo proprietário em 13/12/2026): o
// viajante monta o que entra na conta — passeios sim/não e alimentação em
// restaurantes ou em lanches/padaria. Estes parâmetros mudam SÓ O CUSTO,
// nunca a nota: a nota mede a experiência e o orçamento virou sinal à parte.

// Parâmetro declarado: alimentação em lanches/padaria estimada em 40% do
// custo de alimentação em restaurantes (o ticket médio real do destino).
const FOOD_SNACK_RATIO = 0.4;

// MODELO DEFINITIVO DE TOTAIS (proprietário, 13/12/2026 — substitui a
// média de passeios e a hospedagem por hotelDia/quartos escalonados):
// o motor calcula o TOTAL DO GRUPO e deriva o por-pessoa (grupo ÷
// pessoas). Total do grupo = DESLOCAMENTO TERRESTRE (o veículo inteiro,
// UMA vez; o VOO NÃO entra — decisão do proprietário em 24/12/2026: nenhum
// preço de voo fora do bloco oficial Duffel, nem snapshot nem estimativa)
// + HOSPEDAGEM (diária ×
// diárias × 1 quarto, sempre na base de 2 pessoas, sem escalar pelo
// grupo) + ALIMENTAÇÃO (valor por pessoa × pessoas) + UM PASSEIO apenas
// (o passeio-destaque do destino com preço publicado; preço por veículo
// entra uma vez, por pessoa entra × pessoas) + taxas do destino (na
// incidência de hoje). Sem preço publicado, a parcela fica "sob
// consulta" e FORA do total — nunca se inventa um preço.

interface CostOptions {
  includeTours: boolean;
  foodMode: "restaurantes" | "lanches";
  // Diária-base da hospedagem: a MEDIANA das diárias PUBLICADAS das
  // fichas de hospedagem do destino DENTRO da categoria escolhida pelo
  // viajante (Econômico ≤ 250 · Intermediário 250–600 · Premium > 600 —
  // as faixas de priceBand), calculada na busca (searchTrip). NÃO é o
  // hotelDia gravado (que segue existindo para exibições fora do custo).
  // null = nenhuma casa com diária publicada na categoria: a parcela de
  // hospedagem fica fora do total, sinalizada — nunca se inventa valor
  // nem se cai no antigo default de 300.
  diariaCategoria: number | null;
  // O passeio-destaque do destino: o PRIMEIRO passeio da ordem curada
  // da base (ordem de carga) com preço publicado. null = nenhum passeio
  // com preço publicado (parcela fora do total, "sob consulta").
  tourDestaque: { nome: string; preco: number; precoTipo: string } | null;
  // Quantas pessoas viajam (1–8, padrão 2). Afeta SÓ custos e o sinal de
  // orçamento (o teto do modo orçamento é o total do grupo). NENHUMA
  // nota lê este campo.
  people: number;
}

interface AutoResult {
  mode: "voo" | "carro" | "carro-eletrico";
  carImpossible: boolean;
  tempo: number;
  // Parcelas POR PESSOA (cada uma = parcela do grupo ÷ pessoas) — é o
  // que a discriminação do cartão exibe, ao lado do total do grupo.
  transp: number;
  hosp: number;
  alim: number;
  passeios: number;
  // Como a linha de passeios entrou no total: incluídos na estimativa,
  // desligados pelo viajante, ou sob consulta (sem preço publicado).
  passeiosInfo: "incluidos" | "nao-incluidos" | "sob-consulta";
  // Nome do passeio-destaque que entrou na conta (quando incluído) —
  // a discriminação NOMEIA o passeio para o viajante ver qual foi.
  passeiosNome: string | null;
  // Como a hospedagem entrou no total: incluída (mediana da categoria)
  // ou sob consulta (nenhuma casa com diária publicada na categoria —
  // fora do total, sinalizada, sem valor inventado).
  hospInfo: "incluida" | "sob-consulta";
  // Aviso da hospedagem em grupo (3+ pessoas): a hospedagem foi
  // calculada na base de 2 pessoas (1 quarto) e o viajante deve
  // confirmar o valor do grupo todo com o hotel — quartos
  // triplos/quádruplos podem sair mais baratos que dois duplos.
  hospGrupoAviso: boolean;
  taxas: number;
  // Custo POR PESSOA (= custoGrupo ÷ pessoas) e TOTAL DO GRUPO — o
  // motor calcula o grupo e deriva o por-pessoa (modelo definitivo).
  custo: number;
  custoGrupo: number;
  // Parcelas DO GRUPO (correção de 13/12/2026, relato do Adelci): a
  // discriminação do cartão exibe ESTAS — o que o grupo de fato paga.
  // As fatias por pessoa acima continuam existindo para o total por
  // pessoa, mas exibi-las como "o custo" escondia metade do quarto:
  // Maceió 5 noites Intermediário mostrava "Hospedagem R$ 845" (a
  // metade por pessoa) quando o quarto custa R$ 1.690.
  transpGrupo: number;
  hospGrupo: number;
  alimGrupo: number;
  passeiosGrupo: number;
  taxasGrupo: number;
  fr: number;
  hrec: number;
  airKm: number;
  roadKm: number | null;
  stops: number | null;
}

export function autoCalc(
  d: DestData,
  origin: { id: string | null; lat: number; lon: number },
  diarias: number,
  transport: string,
  evRange: number,
  evConsumption: number,
  opts: CostOptions = { includeTours: true, foodMode: "restaurantes", diariaCategoria: null, tourDestaque: null, people: 2 },
): AutoResult {
  const airKm = havKm(origin, d);
  const useSnap = d.snap !== null && origin.id === "for";
  // O snapshot de voo (origem Fortaleza) segue alimentando só TEMPO,
  // escalas, FR e recuperação — nunca preço: o preço oficial do voo vive
  // apenas no bloco Voos (Duffel). Sem snapshot, o tempo é a fórmula
  // genérica de duração; nenhum valor em R$ nasce daqui.
  let vooTempo: number;
  let cx = 0;
  if (useSnap && d.snap) {
    vooTempo = 2.2 + d.snap.dur + d.transferH;
    cx = d.snap.esc;
  } else {
    const horasVoo = airKm / 750;
    const conexao = airKm > 2500 ? 1.5 : airKm > 800 ? 0.8 : 0;
    vooTempo = 2.2 + horasVoo + conexao + d.transferH;
    cx = airKm > 2500 ? 1 : 0;
  }

  // Island destination: no road exists, whatever the straight-line distance
  // says — Fernando de Noronha is reached by plane only.
  const island = d.id === "nor";
  const roadEntry = island ? undefined : origin.id ? d.road[origin.id] : undefined;
  let roadKm: number | null = null;
  let roadH: number | null = null;
  if (roadEntry) {
    roadKm = roadEntry.km;
    roadH = roadEntry.h;
  } else if (!island && airKm <= 1300) {
    roadKm = Math.round(airKm * 1.28);
    roadH = roadKm / 68;
  }

  let terraTempo: number | null = null;
  let terraTransp: number | null = null;
  let stops: number | null = null;
  if (roadKm !== null && roadH !== null) {
    if (transport === "eletrico") {
      const usable = evRange * 0.8;
      stops = Math.max(0, Math.ceil((roadKm * 2) / usable) - 1);
      const kwh = roadKm * 2 * (evConsumption / 100);
      terraTempo = roadH + 0.3 + stops * 0.75;
      terraTransp = Math.round(kwh * 2.2);
    } else {
      terraTempo = roadH + 0.3;
      terraTransp = Math.round(((roadKm * 2) / 12) * 6.19 + roadKm * 2 * 0.045);
    }
  }

  const recommendedTerra = terraTempo !== null && terraTempo < vooTempo;
  // Short-hop guard (automatic branch only): the generic flight formula
  // (2.2h + airKm/750) presumes a DIRECT flight exists. Below ~300 km
  // that presumption fails on most Brazilian routes — there is no direct
  // Natal→João Pessoa flight, yet the formula priced the real 185 km /
  // 2.6h road from the ficha as a 2.4h "flight" and beat the road on
  // paper. With no real snapshot in use for this origin and a road route
  // available, the road is the honest hypothesis. An explicit "voo"
  // choice by the user is still respected above, and Noronha (no road)
  // keeps falling into the terraTempo === null branch and stays "voo".
  const shortHopRoad = !useSnap && airKm < 300 && terraTempo !== null;
  const wantsCar = transport === "carro" || transport === "eletrico";
  const carImpossible = wantsCar && terraTempo === null;
  let mode: AutoResult["mode"];
  if (terraTempo === null) mode = "voo";
  else if (transport === "voo") mode = "voo";
  else if (wantsCar) mode = transport === "eletrico" ? "carro-eletrico" : "carro";
  else mode = recommendedTerra || shortHopRoad ? "carro" : "voo";

  const tempo = mode === "voo" ? vooTempo : (terraTempo ?? vooTempo);
  const people = Math.max(1, opts.people);
  // ── MODELO DEFINITIVO DE TOTAIS (13/12/2026): calcula-se o TOTAL DO
  // GRUPO e deriva-se o por-pessoa (grupo ÷ pessoas). ──
  // DESLOCAMENTO: de carro (combustão ou elétrico) é custo do VEÍCULO —
  // entra UMA vez no grupo (a auditoria de Baía Formosa, 13/12/2026,
  // pegou o custo do carro cobrado cheio de cada pessoa: um casal pagava
  // o combustível duas vezes). De AVIÃO a parcela é ZERO no total
  // (24/12/2026): preço de voo só no bloco oficial Duffel — o cartão
  // mostra a linha honesta "voo: preço oficial no bloco Voos", sem valor.
  const transpGrupo = mode === "voo" ? 0 : (terraTransp ?? 0);
  const transp = Math.round(transpGrupo / people);
  // HOSPEDAGEM: diária × diárias × 1 QUARTO, sempre — a base é a de 2
  // pessoas e NÃO escala pelo tamanho do grupo (nada de 2 quartos para
  // 3–4 pessoas). A diária é a mediana da categoria escolhida
  // (opts.diariaCategoria); sem casa com diária publicada na categoria,
  // a parcela fica FORA do total, sinalizada — sem valor inventado e sem
  // o antigo default silencioso de 300.
  let hospGrupo = 0;
  let hospInfo: AutoResult["hospInfo"];
  if (opts.diariaCategoria === null) {
    hospInfo = "sob-consulta";
  } else {
    hospGrupo = Math.round(opts.diariaCategoria * diarias);
    hospInfo = "incluida";
  }
  const hosp = Math.round(hospGrupo / people);
  // Aviso para grupos de 3+: a hospedagem foi calculada para 2 pessoas;
  // o valor do grupo todo é confirmado com o hotel (triplos/quádruplos
  // podem sair mais baratos que dois quartos duplos).
  const hospGrupoAviso = people >= 3 && hospInfo === "incluida";
  // ALIMENTAÇÃO: valor por pessoa × pessoas (o modo lanches segue com o
  // parâmetro de 40% sobre a base de restaurantes).
  const alimBase = (d.alimDia ?? 180) * diarias;
  const alim =
    opts.foodMode === "lanches" ? Math.round(alimBase * FOOD_SNACK_RATIO) : alimBase;
  const alimGrupo = alim * people;
  // UM PASSEIO APENAS: o passeio-destaque do destino com preço publicado
  // (nada de média de passeios). O preço entra pela natureza da ficha:
  // por veículo = uma vez no grupo; por pessoa (ou entrada) = × pessoas.
  // Sem preço publicado: sob consulta, fora do total.
  let passeiosGrupo = 0;
  let passeiosInfo: AutoResult["passeiosInfo"];
  let passeiosNome: string | null = null;
  if (!opts.includeTours) {
    passeiosInfo = "nao-incluidos";
  } else if (opts.tourDestaque === null) {
    passeiosInfo = "sob-consulta";
  } else {
    passeiosInfo = "incluidos";
    passeiosNome = opts.tourDestaque.nome;
    passeiosGrupo =
      opts.tourDestaque.precoTipo === "veiculo"
        ? opts.tourDestaque.preco
        : opts.tourDestaque.preco * people;
  }
  const passeios = Math.round(passeiosGrupo / people);
  // TAXAS do destino: incidência de sempre (por pessoa — ex.: a TCA de
  // Bonito é por pessoa/dia; a de Noronha, por pessoa/permanência).
  const taxas = d.taxaFixa + d.taxaDia * diarias + d.taxaUnica;
  const custoGrupo = Math.round(transpGrupo + hospGrupo + alimGrupo + passeiosGrupo + taxas * people);
  const custo = Math.round(custoGrupo / people);

  let fr: number;
  if (useSnap && mode === "voo" && d.snapFr !== null) fr = d.snapFr;
  else if (mode !== "voo") fr = (roadKm ?? 0) <= 800 ? 1 : 2;
  else {
    fr = cx === 0 ? 2 : 3;
    if (tempo >= 7) fr = Math.min(5, fr + 1);
  }
  let hrec: number;
  if (useSnap && mode === "voo" && d.snapHrec !== null) hrec = d.snapHrec;
  else hrec = Math.max(1, Math.min(12, Math.round(tempo * 0.85)));

  return {
    mode,
    carImpossible,
    tempo: Math.round(tempo * 10) / 10,
    transp,
    hosp,
    hospInfo,
    hospGrupoAviso,
    alim,
    passeios,
    passeiosInfo,
    passeiosNome,
    taxas: Math.round(taxas),
    custo,
    custoGrupo,
    transpGrupo,
    hospGrupo,
    alimGrupo,
    passeiosGrupo,
    taxasGrupo: Math.round(taxas * people),
    fr,
    hrec,
    airKm: Math.round(airKm),
    roadKm,
    stops,
  };
}

interface ScoreResult {
  v: number[];
  fn: number;
  pd: number;
  cr: number;
  iamx: number;
  // O SELO da avaliação (receita aprovada pelo proprietário em
  // 13/12/2026, 21h): nasce da Nota do Destino NA MOTIVAÇÃO AVALIADA
  // (régua 7,2/5,0), com rebaixamento de um degrau quando a razão
  // deslocamento÷permanência passa de 0,20 e piso em RESERVA para
  // destino ≥ 5,0 — NÃO nasce mais da Nota da Viagem. Null quando a Nota
  // do Destino está em coleta (insumo faltando): sem nota, sem selo.
  status: "APROVADO" | "ALERTA" | "REJEITADO" | null;
  // Nota do Destino na motivação avaliada (0–10), a razão r desta rota e
  // a recomendação de permanência — devolvidos para a pesquisa montar o
  // cartão sem recalcular nada.
  destNote: number | null;
  ratio: number;
  rebaixado: boolean;
  recDias: { min: number; ideal: number } | null;
  ip: number;
  reasons: { kind: "positivo" | "negativo" | "neutro"; text: string }[];
}

function fmtBRL(v: number): string {
  return v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
}

// ---------------------------------------------------------------------------
// V3 — tranquilidade do destino (densidade urbana percebida), FORMA SUAVE
// adotada pelo proprietário em 12/12/2026, valendo para as DUAS notas
// (calcScore e calcDestNote chamam esta mesma função — nunca divergem).
//
// A forma original era linear: durb = 0,5·(pop/3) + 0,5·(desloc/4), com pop
// em milhões. Ela saturava: qualquer destino com pop/desloc empurrando o
// durb a 1+ tinha V3 = 0 — e, na Nota do Destino, o zero zerava o pilar CR
// inteiro, colando as grandes capitais em 3,1–3,3 (Recife = Salvador =
// Fortaleza = 3,1) e lendo "lugar ruim" onde o modelo queria dizer "lugar
// agitado". A auditoria das constantes (analise_constantes_v3_2026-12-12.md)
// testou divisor maior (÷5 + piso), escalonamento por faixas de população
// (rejeitado: criava inversões nas fronteiras — Salvador, 3,9 mi, ficava
// com V3 0,01 e Recife, 4,0 mi, com 0,13) e a curva suave abaixo.
//
// Forma suave (retornos decrescentes): o peso da população é
// pop/(pop + 3) — o 3 (milhões) deixa de ser o ponto de saturação total e
// vira o ponto de MEIA-saturação: com 3 mi o termo populacional chega à
// metade do seu máximo; cada habitante a mais pesa menos que o anterior
// (a diferença entre 50 mil e 500 mil é enorme; entre 5 e 10 milhões, é
// pequena — como a tranquilidade se comporta no mundo real). O termo de
// deslocamento interno mantém o ÷4, agora com teto 1: a ficha de São
// Paulo usa desloc 5, fora da escala 0–4 que o divisor pressupunha, e o
// teto impede o termo de passar de 1. Resultado: nenhum destino zera
// (o mínimo do catálogo é São Paulo, V3 ≈ 0,10) e o piso que chegou a ser
// desenhado para a forma linear foi descartado — a curva resolve sozinha.
function v3Tranquilidade(pop: number, desloc: number): number {
  const durb = 0.5 * (pop / (pop + 3)) + 0.5 * Math.min(1, desloc / 4);
  return 1 - Math.min(1, durb);
}

// ---------------------------------------------------------------------------
// RECEITA DO MODELO — pacote aprovado pelo proprietário em 13/12/2026
// (21h), simulado antes sobre réplica validada das fórmulas
// (simulacao_final_receita_2026-12-13.md; âncoras com erro 0,000). São
// QUATRO decisões, nesta ordem de aplicação:
//
// 1. ADEQUAÇÃO (abaixo): cada destino tem motivações ADEQUADAS (fit ≥
//    0,60, mínimo as 2 maiores) e uma VOCAÇÃO (a maior fit; empatadas, a
//    de maior Nota do Destino já com esta equação) — tudo derivado dos
//    fits da ficha, sem editar seed nenhum.
// 2. O AMBIENTE (V3) lê a motivação avaliada: tranquilidade para
//    Descanso/Praia/Hotel/Aventura, OFERTA para Cultura/Gastronomia,
//    meio-termo para Curtir a Região — nas DUAS notas. E o cansaço
//    (V5/V6) pesa metade em Cultura/Gastronomia/Região.
// 3. A VIAGEM entra pela RAZÃO deslocamento ÷ permanência (V1′ e CR′ em
//    calcScore) e o SELO nasce da Nota do Destino na motivação avaliada,
//    com rebaixamento estreito pela razão e recomendação de dias nos
//    motivos (seloDoDestino/recDiasDe, abaixo).
// 4. FORA DA VOCAÇÃO não há selo: a pesquisa (searchTrip) devolve o
//    bloco de redirecionamento com a nota da vocação, em vez de um
//    veredito para um combo que o destino não é.

const MOTIVATION_ORDER = Object.keys(SEED.motivations);

function motivationLabel(id: string): string {
  return SEED.motivations[id] ?? id;
}

// Nome curto da motivação para as frases de redirecionamento ("não é
// destino de praia"): os rótulos do catálogo são títulos de campo e não
// servem dentro da frase.
const MOTIVATION_SHORT: Record<string, string> = {
  descanso: "descanso",
  praia: "praia",
  gastronomia: "gastronomia",
  cultura: "cultura e história",
  aventura: "natureza e aventura",
  hotel: "curtir o hotel",
  regiao: "curtir a região",
  trabalho: "trabalho",
};

function motivationShort(id: string): string {
  return MOTIVATION_SHORT[id] ?? motivationLabel(id).toLowerCase();
}

// OFERTA — o outro sinal do ambiente: onde a tranquilidade lê população
// como agito, a oferta lê população como programa (museus, restaurantes,
// vida na rua). Mesma curva suave e mesma meia-saturação da
// tranquilidade (pop/(pop+3)), com o sinal trocado.
function v3Oferta(pop: number): number {
  return pop / (pop + 3);
}

// OFERTA POR FAIXAS-ÂNCORA DE POPULAÇÃO (decisão do proprietário,
// 15/12/2026; simulada antes em
// simulacao_v3_cultura_faixas_populacao_2026-12-15.md, calibragem
// MODERADA): em Cultura/Gastronomia a curva acima condenava a classe
// inteira fora das metrópoles — com k fixo 3, uma cidade de 265 mil
// habitantes lia V3 = 0,08 e a oferta cultural real dela (teatro,
// museus, festas) não entrava em lugar nenhum; dos 61 destinos de
// vocação Cultura, 37 nasciam REJEITADO na própria vocação. A correção
// mantém a forma pop/(pop+k), mas o k — a população em que a oferta
// chega à metade — desliza por FAIXAS-ÂNCORA de população: cidade
// pequena satura cedo (a oferta dela não precisa de milhões de
// moradores para existir) e, de 8 milhões para cima, k = 3 e a curva é
// EXATAMENTE a anterior (metrópole intocada). Entre uma âncora e outra
// o k desliza por interpolação em potência (k = k₀·(pop/pop₀)^β, β < 1
// em todos os trechos; abaixo da primeira âncora, extrapola pelo
// primeiro trecho) — faixa dura, sem transição, inverteria em toda
// borda (a cidade logo acima pontuaria MENOS que a logo abaixo). A
// curva resultante é monotônica e o V3 novo é ≥ o anterior em qualquer
// população: nenhuma nota de Cultura/Gastronomia cai, em nenhum
// destino (conferido na réplica da simulação e na conferência da
// carga). ESCOPO: esta curva vale SÓ no regime "oferta"
// (Cultura/Gastronomia); o meio-termo de Curtir a Região continua com a
// v3Oferta original dentro da sua média — Região fica para decisão
// separada do proprietário.
const V3_OFERTA_ANCHORS: ReadonlyArray<readonly [number, number]> = [
  [0.005, 0.011], // 5 mil
  [0.01, 0.016], // 10 mil
  [0.02, 0.028], // 20 mil
  [0.05, 0.062], // 50 mil
  [0.1, 0.115], // 100 mil
  [0.3, 0.33], // 300 mil
  [1, 1.05], // 1 milhão
  [2, 1.95], // 2 milhões
  [4, 2.75], // 4 milhões
  [8, 3], // 8 milhões ou mais: k = 3, a curva anterior
];

function kOfertaFaixas(pop: number): number {
  if (pop >= 8) return 3;
  const first: readonly [number, number] = V3_OFERTA_ANCHORS[0] ?? [0.005, 0.011];
  let i = 0;
  if (pop >= first[0]) {
    while (i < V3_OFERTA_ANCHORS.length - 2) {
      const next = V3_OFERTA_ANCHORS[i + 1];
      if (!next || pop < next[0]) break;
      i++;
    }
  }
  const [p0, k0] = V3_OFERTA_ANCHORS[i] ?? first;
  const [p1, k1] = V3_OFERTA_ANCHORS[i + 1] ?? [p0, k0];
  const beta = Math.log(k1 / k0) / Math.log(p1 / p0);
  return k0 * Math.pow(pop / p0, beta);
}

function v3OfertaFaixas(pop: number): number {
  if (!(pop > 0)) return 0;
  return pop / (pop + kOfertaFaixas(pop));
}

// OFERTA ECONÔMICA — o ambiente da motivação TRABALHO (decisão do
// proprietário, 15/12/2026; desenhada e simulada em
// simulacao_motivacao_trabalho_2026-12-15.md, §2.2): em trabalho,
// população também é oferta (hotelaria executiva, serviços, hospital,
// aeroporto existem porque há massa econômica) — mas a infraestrutura
// de trabalho satura na escala do POLO REGIONAL, não da metrópole: uma
// cidade de 300–500 mil habitantes já tem tudo o que o viajante a
// trabalho usa. Por isso a meia-saturação é 0,5 milhão, e não os 3
// milhões da oferta cultural: reusar a curva de cultura repetiria em
// trabalho o defeito que a auditoria de Mossoró diagnosticou nela (o
// polo regional leria "quase sem oferta" — Mossoró leria V3 = 0,08 e a
// nota de trabalho cairia para 5,0; com 0,5, lê 0,35 e a nota é 6,5).
function v3OfertaEconomica(pop: number): number {
  return pop / (pop + 0.5);
}

// Regime do ambiente por motivação avaliada.
function ambienteRegime(motivation: string): "tranquilidade" | "oferta" | "meio" | "economica" {
  if (motivation === "cultura" || motivation === "gastronomia") return "oferta";
  if (motivation === "regiao") return "meio";
  if (motivation === "trabalho") return "economica";
  return "tranquilidade";
}

// V3 PELA MOTIVAÇÃO: a mesma cidade é agito para descansar e programa
// para cultura — o fator muda de leitura, não de destino. A curva
// "faixas" (15/12/2026) vale no regime "oferta"; a curva "legado" é a
// equação anterior inteira, preservada como referência da trava
// anti-virada da vocação (vocacaoDe, abaixo). O meio-termo de Região
// usa a v3Oferta original nas DUAS curvas — a recalibragem não toca
// Região.
function v3AmbienteCurva(
  pop: number,
  desloc: number,
  motivation: string,
  curva: "faixas" | "legado",
): number {
  const regime = ambienteRegime(motivation);
  // Trabalho tem curva própria (oferta econômica) e nenhuma "equação
  // anterior": a curva é a mesma nos dois modos — o modo "legado" só
  // existe como referência da trava anti-virada das motivações de
  // lazer, e trabalho nunca é a incumbente de um empate de lazer.
  if (regime === "economica") return v3OfertaEconomica(pop);
  if (regime === "oferta") return curva === "faixas" ? v3OfertaFaixas(pop) : v3Oferta(pop);
  const tranq = v3Tranquilidade(pop, desloc);
  if (regime === "meio") return (tranq + v3Oferta(pop)) / 2;
  return tranq;
}

export function v3Ambiente(pop: number, desloc: number, motivation: string): number {
  return v3AmbienteCurva(pop, desloc, motivation, "faixas");
}

// Cansaço pesa pouco em Cultura/Gastronomia/Região: a fricção do retorno
// (V5) e a recuperação (V6) são puxados metade do caminho ao ideal — o
// cansaço de ir a uma cidade não pesa como o de voltar de uma trilha.
function cansacoPuxado(motivation: string): boolean {
  return motivation === "cultura" || motivation === "gastronomia" || motivation === "regiao";
}

// Motivações ADEQUADAS de um destino (tabela de adequação aprovada em
// 13/12/2026, adequacao_motivacoes_237_2026-12-13.md): fit ≥ 0,60,
// garantindo no mínimo as 2 maiores fits do destino. Devolvidas na ordem
// canônica das motivações.
export function adequadasDe(d: DestData): string[] {
  const present = MOTIVATION_ORDER.filter(
    (m) => typeof d.fit[m] === "number" && Number.isFinite(d.fit[m]),
  );
  const ok = new Set(present.filter((m) => (d.fit[m] as number) >= 0.6));
  const byFit = [...present].sort(
    (a, b) =>
      (d.fit[b] as number) - (d.fit[a] as number) ||
      MOTIVATION_ORDER.indexOf(a) - MOTIVATION_ORDER.indexOf(b),
  );
  for (const m of byFit.slice(0, 2)) ok.add(m);
  return MOTIVATION_ORDER.filter((m) => ok.has(m));
}

// VOCAÇÃO do destino (decisão 4): a maior fit; empatadas no topo, vence
// a de MAIOR Nota do Destino (já com a equação nova — calcDestNote);
// persistindo o empate, a primeira na ordem canônica. `empatadas` lista
// todas as que dividiram o topo, para a conferência do proprietário.
//
// TRAVA ANTI-VIRADA (15/12/2026, junto da recalibragem do V3): a
// correção da curva de oferta levanta a nota de Gastronomia/Cultura sem
// o destino mudar em nada — e, no desempate por nota, isso trocaria a
// IDENTIDADE de destinos empatados por oscilação pequena (Maceió, de
// praias paradisíacas, viraria "gastronomia" por 7,3 × 7,2). Então: a
// INCUMBENTE é quem vencia o desempate pela equação ANTERIOR à
// recalibragem (curva "legado" — a vocação que o destino tem hoje), e a
// desafiante só toma a vocação se a Nota do Destino dela vencer a da
// incumbente, já na equação nova, por margem MAIOR que 0,5 ponto na
// escala exibida (1 casa decimal): vantagem de exatos 0,5 não vira
// (Campinas: gastronomia 6,8 × hotel 6,3 — fica hotel; Porto Alegre:
// 7,7 × 7,7 — fica hotel; Maceió: 7,3 × 7,2 — fica praia). Virada de
// verdade, com vantagem maior que 0,5, continua possível.
function escolheVocacao(
  d: DestData,
  present: string[],
): { id: string; label: string; empatadas: string[] } | null {
  if (present.length === 0) return null;
  const maxFit = Math.max(...present.map((m) => d.fit[m] as number));
  const tied = present.filter((m) => (d.fit[m] as number) === maxFit);
  let chosen = tied[0] as string;
  if (tied.length > 1) {
    // Incumbente: o desempate pela equação anterior (curva "legado"),
    // com a mesma regra de hoje (maior nota; persistindo, a primeira
    // na ordem canônica).
    let incumbent = tied[0] as string;
    {
      let bestNote = Number.NEGATIVE_INFINITY;
      for (const m of tied) {
        const n = calcDestNoteCurva(d, m, "legado");
        const v = n === null ? Number.NEGATIVE_INFINITY : n;
        if (v > bestNote + 1e-9) {
          bestNote = v;
          incumbent = m;
        }
      }
    }
    // A melhor pela equação nova — e a nota nova da incumbente, para a
    // margem da trava.
    let best = tied[0] as string;
    let bestNote = Number.NEGATIVE_INFINITY;
    const newNotes = new Map<string, number | null>();
    for (const m of tied) {
      const n = calcDestNote(d, m);
      newNotes.set(m, n);
      const v = n === null ? Number.NEGATIVE_INFINITY : n;
      if (v > bestNote + 1e-9) {
        bestNote = v;
        best = m;
      }
    }
    chosen = incumbent;
    if (best !== incumbent) {
      const incNote = newNotes.get(incumbent) ?? null;
      const lead =
        incNote === null || bestNote === Number.NEGATIVE_INFINITY
          ? Number.POSITIVE_INFINITY
          : Math.round((bestNote - incNote) * 10) / 10;
      if (lead > 0.5) chosen = best;
    }
  }
  return { id: chosen, label: motivationLabel(chosen), empatadas: tied };
}

// REGRA DAS CAPITAIS para o TRABALHO (decisão escrita do proprietário,
// 15/12/2026; proxy_economico_trabalho_2026-12-15.md, §6 e §9): capital
// de estado e o DF NÃO assumem "Trabalho e negócios" como vocação
// PRINCIPAL — a face pública de uma capital multifuncional é a cidade
// (lazer, cultura, gastronomia), e o trabalho entra nela como motivação
// adequada forte e, pela regra genérica da dupla, como CO-VOCAÇÃO
// quando os fits estão colados (é o caso de São Paulo). Nenhuma régua
// quantitativa deriva esta regra: pelo fit puro do proxy, Belo
// Horizonte (0,94), Curitiba (0,93), Porto Alegre (0,93) e Fortaleza
// (0,92) tomariam a principal das suas motivações de lazer — a regra é
// de PRODUTO e vale qualquer que seja o método do fit. EXCEÇÃO
// registrada: GOIÂNIA — a vocação anterior dela (gastronomia, nota 6,8)
// é fraca e a cidade é economia de serviços/agronegócio; lá o trabalho
// É a face, nos dois métodos (juízo e proxy). Mossoró não é capital: a
// dupla trabalho + cultura dela nasce da regra genérica, sem exceção.
const CAPITAIS_SEM_TRABALHO_PRINCIPAL: ReadonlySet<string> = new Set([
  "sao", // São Paulo (SP)
  "rio", // Rio de Janeiro (RJ)
  "bhz", // Belo Horizonte (MG)
  "ctb", // Curitiba (PR)
  "poa", // Porto Alegre (RS)
  "ssa", // Salvador (BA)
  "rec", // Recife (PE)
  "for", // Fortaleza (CE)
  "man", // Manaus (AM)
  "bel", // Belém (PA)
  "fln", // Florianópolis (SC)
  "vix", // Vitória (ES)
  "cgb", // Cuiabá (MT)
  "nat", // Natal (RN)
  "cgr", // Campo Grande (MS)
  "jpa", // João Pessoa (PB)
  "slz", // São Luís (MA)
  "the", // Teresina (PI)
  "mco", // Maceió (AL)
  "aju", // Aracaju (SE)
  "pvh", // Porto Velho (RO)
  "pmw", // Palmas (TO)
  "rbr", // Rio Branco (AC)
  "mcp", // Macapá (AP)
  "bvb", // Boa Vista (RR)
  "bsb", // Brasília (DF)
]);

export function vocacaoDe(d: DestData): { id: string; label: string; empatadas: string[] } | null {
  const present = MOTIVATION_ORDER.filter(
    (m) => typeof d.fit[m] === "number" && Number.isFinite(d.fit[m]),
  );
  if (present.length === 0) return null;
  const chosen = escolheVocacao(d, present);
  if (chosen !== null && chosen.id === "trabalho" && CAPITAIS_SEM_TRABALHO_PRINCIPAL.has(d.id)) {
    // A regra das capitais: a principal é recalculada SEM o trabalho
    // no páreo (mesma mecânica, mesmo desempate e mesma trava); o
    // trabalho segue adequado e pode voltar como co-vocação em
    // coVocacaoDe, que recebe a principal já corrigida.
    const semTrabalho = present.filter((m) => m !== "trabalho");
    if (semTrabalho.length > 0) return escolheVocacao(d, semTrabalho);
  }
  return chosen;
}

// CO-VOCAÇÃO — a VOCAÇÃO DUPLA (decisão do proprietário, 15/12/2026;
// simulada antes em simulacao_vocacao_dupla_2026-12-15.md): há lugares
// cuja identidade é composta — dois fits no topo, colados — e forçar um
// vencedor único por desempate fingia uma precisão que os fits não têm
// (90 dos 239 destinos têm empate EXATO no topo; o Δ mediano do catálogo
// é 0,05). Nesses casos o destino tem DUAS vocações: a PRINCIPAL (a de
// vocacaoDe, com a trava — a trava vira a regra de ORDEM da dupla, e a
// principal de ninguém muda) e a CO-VOCAÇÃO (a seguinte no ranking por
// fit, nota e ordem canônica). A regra é estrita, para a palavra
// "vocação" não diluir: a candidata precisa estar a Δ ≤ 0,05 do fit da
// principal E ter fit ≥ 0,85 (identidade forte, não presença
// secundária) — Δ de 0,10 dualizaria 86% do catálogo. E o destino
// precisa de lastro coletado: com menos de 8 itens na ficha
// (hospedagens + estabelecimentos + passeios), a dupla fica suspensa
// até a coleta fechar (guarda de evidência; hoje segura Barra dos
// Coqueiros, 1 item, e Praia do Saco, 5 — os dois já na fila de
// coleta). No máximo DUAS vocações, mesmo em empate triplo (São Paulo e
// Buenos Aires têm três fits a 1,00): a terceira força continua
// adequada e pesquisável — fica fora do título, não da busca.
//
// SEMÂNTICA B (a aprovada): o SELO continua nascendo SÓ da Nota do
// Destino na vocação principal — a co-vocação é exibida com a nota
// dela, SEM selo próprio. Inflação de selo: zero, por construção
// (conferido na simulação e na conferência desta carga: o selo padrão
// dos 239 destinos é idêntico ao de hoje). As motivações adequadas
// também não mudam: a co-vocação é sempre o 2º maior fit, e o top-2 já
// é adequado pela regra vigente.
//
// A regra é mecânica sobre os fits vigentes da ficha, qualquer que seja
// a motivação: quando uma motivação nova entrar nos fits (o Trabalho e
// negócios, em frente separada), os pares nascem da mesma regra, sem
// código novo — é assim que Mossoró vira trabalho + cultura quando o
// fit de trabalho dele for gravado (0,90 × cultura 0,85, Δ = 0,05).
export function coVocacaoDe(
  d: DestData,
  principalId: string,
  totalItens: number,
): { id: string; label: string; nota: number | null } | null {
  if (totalItens < 8) return null;
  const fitPrincipal = d.fit[principalId];
  if (typeof fitPrincipal !== "number" || !Number.isFinite(fitPrincipal)) return null;
  const present = MOTIVATION_ORDER.filter(
    (m) => typeof d.fit[m] === "number" && Number.isFinite(d.fit[m]),
  );
  // O ranking da candidata é o espírito do desempate do modelo: fit
  // maior primeiro; empatado o fit, a maior Nota do Destino; persistindo
  // o empate, a primeira na ordem canônica. Nota em coleta (null) lê −1
  // e vai para o fim do seu grupo de fit, como na réplica da simulação.
  const ranked = [...present].sort((a, b) => {
    const df = (d.fit[b] as number) - (d.fit[a] as number);
    if (df !== 0) return df;
    const na = calcDestNote(d, a) ?? -1;
    const nb = calcDestNote(d, b) ?? -1;
    if (nb !== na) return nb - na;
    return MOTIVATION_ORDER.indexOf(a) - MOTIVATION_ORDER.indexOf(b);
  });
  const cand = ranked.find((m) => m !== principalId);
  if (cand === undefined) return null;
  const fitCand = d.fit[cand] as number;
  // Δ na grade dos fits (múltiplos de 0,05): arredonda a 4 casas para o
  // erro de ponto flutuante não barrar o empate de grade (0,90 − 0,85
  // em binário passa de 0,05 por um fio).
  const delta = Math.round((fitPrincipal - fitCand) * 10000) / 10000;
  if (delta > 0.05 || fitCand < 0.85) return null;
  return { id: cand, label: motivationLabel(cand), nota: calcDestNote(d, cand) };
}

// Lastro coletado por destino (hospedagens + estabelecimentos +
// passeios gravados): é o denominador da guarda de evidência da
// vocação dupla (coVocacaoDe). Conta TODAS as linhas das três tabelas,
// como a simulação contou das listas do catálogo.
async function itemCountsByDest(db: Db): Promise<Map<string, number>> {
  const counts = new Map<string, number>();
  const bump = (destId: string) => counts.set(destId, (counts.get(destId) ?? 0) + 1);
  const [hotelRows, estabRows, tourRows] = await Promise.all([
    db.select({ destId: schema.hotels.destId }).from(schema.hotels),
    db.select({ destId: schema.establishments.destId }).from(schema.establishments),
    db.select({ destId: schema.tours.destId }).from(schema.tours),
  ]);
  for (const r of hotelRows) bump(r.destId);
  for (const r of estabRows) bump(r.destId);
  for (const r of tourRows) bump(r.destId);
  return counts;
}

// Razão deslocamento ÷ permanência desta rota: quanto da viagem o
// caminho consome, ida e volta somadas, contra o tempo de permanência.
export function tripRatio(auto: AutoResult, diarias: number): number {
  return (2 * auto.tempo) / (Math.max(1, diarias) * 24);
}

// Recomendação de permanência (adendo aprovado em 13/12/2026): só
// existe quando a proporção aperta (r > 0,10). Mínimo = menor nº de
// diárias com r ≤ 0,20 (sai da zona de rebaixamento); ideal = menor nº
// com r ≤ 0,10 (a proporção em que o V1′ volta a ≈ 0,71 — a viagem em
// sua plenitude). Das fórmulas: mínimo = ⌈tempo/2,4⌉, ideal = ⌈tempo/1,2⌉.
export function recDiasDe(auto: AutoResult, diarias: number): { min: number; ideal: number } | null {
  if (tripRatio(auto, diarias) <= 0.1) return null;
  return {
    min: Math.ceil(auto.tempo / 2.4 - 1e-9),
    ideal: Math.ceil(auto.tempo / 1.2 - 1e-9),
  };
}

type SeloStatus = "APROVADO" | "ALERTA" | "REJEITADO";

// O SELO (decisão 3 da receita): nasce da Nota do Destino na motivação
// avaliada, régua 7,2/5,0 lida sobre a nota exibida (1 casa decimal). A
// viagem interfere por um canal estreito só: razão ≥ 0,20 rebaixa UM
// degrau — e o piso segura em RESERVA (ALERTA) todo destino com nota
// ≥ 5,0: destino bom naquilo que ele é nunca vira REJEITADO só pela
// proporção da viagem.
export function seloDoDestino(
  destNote: number | null,
  r: number,
): { status: SeloStatus; rebaixado: boolean; piso: boolean } | null {
  if (destNote === null) return null;
  let status: SeloStatus = destNote >= 7.2 ? "APROVADO" : destNote >= 5 ? "ALERTA" : "REJEITADO";
  let rebaixado = false;
  let piso = false;
  if (r >= 0.2) {
    if (status === "APROVADO") {
      status = "ALERTA";
      rebaixado = true;
    } else if (status === "ALERTA") {
      // Sem o piso, o rebaixamento levaria a REJEITADO: a nota do
      // destino é quem segura a reserva.
      piso = true;
    }
  }
  return { status, rebaixado, piso };
}

// Tempo de deslocamento por trecho no formato das frases ("10h30").
function fmtTempoTrecho(t: number): string {
  const h = Math.floor(t);
  const m = Math.round((t - h) * 60);
  if (m === 0) return `${h}h`;
  if (m === 60) return `${h + 1}h`;
  return `${h}h${String(m).padStart(2, "0")}`;
}

function fmtNota1(v: number): string {
  return v.toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
}

// ---------------------------------------------------------------------------
// Nota da Viagem (IAM-X) — estrutura de pilares da avaliação de
// 13/12/2026 (o orçamento/V2 fora da agregação; k = 6), com a RECEITA
// aprovada pelo proprietário em 13/12/2026 (21h) por cima:
//   V1′ = clamp01(1 − r/0,35), r = (2 × tempo) ÷ (diárias × 24) — o
//         tempo absoluto (1 − (tempo−1)/7) saiu: o que pesa é a fatia da
//         permanência que o deslocamento consome. É por isso que esta
//         função agora recebe as diárias.
//   V3  = o ambiente PELA MOTIVAÇÃO avaliada (v3Ambiente).
//   V5′/V6′ = fricção e recuperação, puxados metade do caminho ao ideal
//         em Cultura/Gastronomia/Região (cansacoPuxado).
//   FN = média de V1′, V3, V4, V5′, V6′, V7
//   PD = max(0, 1 − Dreal/√6), Dreal = distância euclidiana ao ideal
//   CR′ = √(V1′·V5′) — caminho e retorno, os dois já na receita
//   IAM-X = 0,40·FN + 0,30·PD + 0,30·CR′
// O V2 continua CALCULADO e devolvido (ip/v em ScoreResult): alimenta o
// sinal de orçamento ao lado do selo (searchTrip) e a Área do
// Proprietário — nunca a nota. E o SELO não nasce mais desta nota: nasce
// da Nota do Destino na mesma motivação (seloDoDestino), com a Nota da
// Viagem como informação ao lado — o defeito que a receita corrige era a
// viagem longa condenar o lugar (Paris a 12 diárias "reprovada").
// Âncoras de regressão da Nota da Viagem (4 diárias, motivação Descanso —
// a das âncoras históricas), modelo anterior × esta equação:
//   Recife → Noronha     0,805 × 0,832 · Natal → Noronha    0,813 × 0,835
//   Fortaleza → Palmas   0,586 × 0,674 · Fortaleza → Gramado 0,373 × 0,473
// (o selo dessas rotas, agora pelo destino: APROVADO, APROVADO, RESERVA
// pela nota 6,1 de Palmas e RESERVA de Gramado — destino 8,1 rebaixado
// pela razão 0,302; antes, REJEITADO pela viagem.)
export function calcScore(
  d: DestData,
  auto: AutoResult,
  teto: number,
  motivation: string,
  diarias: number,
): ScoreResult {
  const r = tripRatio(auto, diarias);
  const v1 = clamp01(1 - r / 0.35);
  const ip = teto > 0 ? auto.custo / teto : 99;
  const v2 = ip <= 1 ? 1 - 0.5 * ip : ip <= 2 ? Math.max(0, 0.5 * (2 - ip)) : 0;
  const v3 = v3Ambiente(d.pop ?? 0, d.desloc ?? 0, motivation);
  const v4 = clamp01((d.nota ?? 0) / 10);
  const pull = cansacoPuxado(motivation);
  const v5cru = clamp01(1 - (auto.fr - 1) / 4);
  const v6cru = Math.max(0, 1 - auto.hrec / 12);
  const v5 = pull ? (v5cru + 1) / 2 : v5cru;
  const v6 = pull ? (v6cru + 1) / 2 : v6cru;
  const v7 = clamp01(d.fit[motivation] ?? 0.6);
  const v = [v1, v2, v3, v4, v5, v6, v7];
  // Agregação SEM o V2: o vetor da nota tem os outros seis fatores.
  const w = [v1, v3, v4, v5, v6, v7];
  const fn = w.reduce((a, b) => a + b, 0) / 6;
  const dreal = Math.sqrt(w.reduce((a, x) => a + (1 - x) ** 2, 0));
  const pd = Math.max(0, 1 - dreal / Math.sqrt(6));
  const cr = Math.sqrt(Math.max(0, v1 * v5));
  const iamx = 0.4 * fn + 0.3 * pd + 0.3 * cr;
  // O selo nasce da Nota do Destino NESTA motivação (a mesma que rege o
  // V3/V7 acima), com o canal estreito da razão — ver seloDoDestino.
  const destNote = calcDestNote(d, motivation);
  // REGRA P1 do TRABALHO (decisão do proprietário, 15/12/2026;
  // simulacao_motivacao_trabalho_2026-12-15.md, §2.4): em trabalho, a
  // permanência curta é o PADRÃO da viagem, não um defeito dela — a
  // razão NÃO rebaixa o selo (seloDoDestino chamado com r = 0) e NÃO
  // gera recomendação de dias. Sem a P1, a rota executiva mais comum
  // do país (Fortaleza → São Paulo, 1 diária, Destino 9,3) cairia para
  // RESERVA "rebaixado pela viagem" com conselho de ficar 3–6 dias. A
  // Nota da Viagem segue calculada igual (V1′ com ÷0,35): o
  // deslocamento continua visível como INFORMAÇÃO, sem virar veredito.
  const selo = motivation === "trabalho" ? seloDoDestino(destNote, 0) : seloDoDestino(destNote, r);
  const status = selo?.status ?? null;
  const recDias = motivation === "trabalho" ? null : recDiasDe(auto, diarias);

  // Plain-language explanation — the market never sees the equations, only
  // what weighed for or against IN THE EXPERIENCE. Since 13/12/2026 the
  // budget is NOT one of the note's motives: it never approves nor sinks a
  // trip here — it lives in the budget signal chip beside the seal
  // ("cabe com folga / no limite / acima do teto em R$ X"). A chosen
  // destination is never just "rejected": every reservation carries its
  // concrete motive (hours of driving, return friction, recovery).
  const reasons: ScoreResult["reasons"] = [];
  const tempoTxt = auto.tempo.toLocaleString("pt-BR", { maximumFractionDigits: 1 });
  if (auto.mode !== "voo" && auto.tempo >= 3.5) {
    reasons.push({
      kind: "negativo",
      text: `A viagem de carro dura cerca de ${tempoTxt}h porta a porta${auto.roadKm ? ` (${Math.round(auto.roadKm).toLocaleString("pt-BR")} km de estrada)` : ""} — vai causar cansaço, principalmente na volta.`,
    });
  }
  // Recomendação de permanência (receita, 13/12/2026): quando a
  // proporção aperta, o motivo NÃO é "o deslocamento é longo" — é
  // "longo PARA POUCOS DIAS", com o mínimo e o ideal calculados desta
  // rota. Três variantes, conforme o efeito no selo: caiu um degrau
  // (rebaixado), o piso segurou a reserva, ou é só o aviso.
  if (recDias) {
    const trecho = fmtTempoTrecho(auto.tempo);
    const diasTxt = (n: number) => `${n} ${n === 1 ? "dia" : "dias"}`;
    if (selo?.rebaixado && destNote !== null) {
      reasons.push({
        kind: "negativo",
        text: `Viagem longa para poucos dias: são cerca de ${trecho} de deslocamento por trecho. Para este destino, o mínimo recomendado é ${diasTxt(recDias.min)} e o ideal, ${recDias.ideal} — com ${diasTxt(diarias)}, boa parte da viagem fica no caminho. É só por isso que o selo cai um degrau: a nota do destino continua ${fmtNota1(destNote)}.`,
      });
    } else if (selo?.piso && destNote !== null) {
      reasons.push({
        kind: "negativo",
        text: `Viagem longa para poucos dias: são cerca de ${trecho} de deslocamento por trecho. Para este destino, o mínimo recomendado é ${diasTxt(recDias.min)} e o ideal, ${recDias.ideal} — com ${diasTxt(diarias)}, boa parte da viagem fica no caminho. O selo não cai mais um degrau porque a nota do destino (${fmtNota1(destNote)}) segura a reserva.`,
      });
    } else if (selo?.status === "APROVADO") {
      // Sem rebaixamento nesta permanência (r < 0,20): a frase NÃO pode
      // dizer "o selo não muda" a seco — foi o que Adelci flagrou em
      // 13/12/2026 (Bariloche 4d reserva → 5d aprovado, com a frase
      // parecendo negar a virada). A frase certa é direcional: o selo
      // fica APROVADO e só desceria um nível abaixo do mínimo.
      reasons.push({
        kind: "negativo",
        text: `Dá para ir, mas a viagem rende mais com mais tempo: são cerca de ${trecho} de deslocamento por trecho, e o ideal para este destino é ficar pelo menos ${diasTxt(recDias.ideal)} (mínimo ${recDias.min}). Com ${diasTxt(diarias)} o selo fica APROVADO — ele só desceria um nível com menos de ${diasTxt(recDias.min)}.`,
      });
    } else if (destNote !== null) {
      // Selo definido pela NOTA do destino (reserva ou rejeitado pela
      // régua 7,2/5,0), sem rebaixamento nem piso: aqui sim "não muda"
      // é verdade completa — mais dias melhoram a viagem, não o selo.
      const seloTxt = destNote >= 5 ? "APROVADO COM RESERVA" : "REJEITADO";
      reasons.push({
        kind: "negativo",
        text: `Dá para ir, mas a viagem rende mais com mais tempo: são cerca de ${trecho} de deslocamento por trecho, e o ideal para este destino é ficar pelo menos ${diasTxt(recDias.ideal)} (mínimo ${recDias.min}). O selo de ${seloTxt} vem da nota do destino (${fmtNota1(destNote)}) — mais dias melhoram a viagem, mas não mudam o selo.`,
      });
    } else {
      reasons.push({
        kind: "negativo",
        text: `Dá para ir, mas a viagem rende mais com mais tempo: são cerca de ${trecho} de deslocamento por trecho, e o ideal para este destino é ficar pelo menos ${diasTxt(recDias.ideal)} (mínimo ${recDias.min}). Com ${diasTxt(diarias)} o selo não muda — fica o aviso para você decidir.`,
      });
    }
  }
  if (auto.hrec >= 5) {
    reasons.push({
      kind: "negativo",
      text: `A recuperação depois da volta é curta para o esforço: pede cerca de ${auto.hrec.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}h de descanso — quem volta para trabalhar no dia seguinte sente esse peso.`,
    });
  }
  if (v5cru <= 0.25 && auto.mode === "voo") {
    reasons.push({
      kind: "negativo",
      text: "O retorno é o maior peso contra: a volta tem fricção alta (escalas longas ou pernoite no caminho), e isso derruba o conjunto mesmo com o resto em ordem.",
    });
  }
  if (v3 < 0.45) {
    // O motivo do ambiente segue o regime da motivação avaliada: na
    // tranquilidade, o peso é o agito; na oferta, é a oferta enxuta.
    if (ambienteRegime(motivation) === "oferta") {
      reasons.push({
        kind: "negativo",
        text: "A oferta local para esta motivação é enxuta: é um destino menor, com menos opções de programas e serviços naquilo que você procura.",
      });
    } else if (ambienteRegime(motivation) === "economica") {
      reasons.push({
        kind: "negativo",
        text: "A estrutura econômica local é enxuta para trabalhar: é um destino menor, com menos serviços, hotelaria executiva e movimento de negócios.",
      });
    } else if (ambienteRegime(motivation) === "tranquilidade") {
      reasons.push({
        kind: "negativo",
        text: "É um destino urbano e movimentado: mais deslocamentos por dia e menos sensação de descanso.",
      });
    }
  }
  if (v7 < 0.5) {
    reasons.push({
      kind: "negativo",
      text: "O destino entrega pouco justamente no que você marcou como motivação desta viagem.",
    });
  }
  if (v4 >= 0.85) {
    reasons.push({
      kind: "positivo",
      text: "A hospedagem da região é muito bem avaliada por quem já foi.",
    });
  }
  if (d.id === "nor") {
    reasons.push({
      kind: "neutro",
      text: "Taxas obrigatórias de Noronha já entram na conta: ingresso do Parque Nacional Marinho de R$ 196,50 por brasileiro (R$ 393,00 para estrangeiro), válido por 10 dias, mais a Taxa de Preservação Ambiental (TPA) por dia de permanência — a tabela de 2026 começa em R$ 105,79 por 1 dia e está pendente de confirmação oficial. Noronha só se chega de avião.",
    });
  } else if (d.taxaDia > 0 || d.taxaUnica > 0) {
    reasons.push({
      kind: "neutro",
      text: `Taxas do destino já entram na conta (${fmtBRL(auto.taxas)} no total estimado).`,
    });
  }
  // Never a bare verdict: when the status is not APROVADO there is always at
  // least one concrete motive against, in plain language with its number.
  if (status !== "APROVADO" && !reasons.some((r) => r.kind === "negativo")) {
    const parts: [number, string][] = [
      [v1, `o deslocamento porta a porta de cerca de ${tempoTxt}h pesa para uma viagem deste tamanho`],
      [
        v3,
        ambienteRegime(motivation) === "oferta" || ambienteRegime(motivation) === "economica"
          ? "a oferta local para esta motivação é limitada"
          : "o destino é movimentado e pede deslocamentos todos os dias",
      ],
      [v4, "a hospedagem da região tem avaliação mediana de quem já foi"],
      [v5, "o retorno é o trecho mais cansativo do roteiro"],
      [v6, `a recuperação depois da volta pede cerca de ${auto.hrec.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}h`],
      [v7, "o destino entrega só parte do que você marcou como motivação"],
    ];
    parts.sort((a, b) => a[0] - b[0]);
    const worst = parts[0];
    if (worst) reasons.push({ kind: "negativo", text: `O que mais pesa contra: ${worst[1]}.` });
  }
  if (status === "APROVADO") {
    reasons.unshift({
      kind: "positivo",
      text: "No conjunto, deslocamento, hospedagem e retorno se equilibram bem para o seu perfil nesta viagem.",
    });
  }
  return { v, fn, pd, cr, iamx, status, destNote, ratio: r, rebaixado: selo?.rebaixado ?? false, recDias, ip, reasons };
}

// ---------------------------------------------------------------------------
// Nota do Destino — apresentação em notas (decisão do proprietário,
// 12/12/2026; método validado na peça Lençóis × Maldivas, apêndices de
// avaliacao-lencois-maldivas.md: Lençóis V3 0,74 · V4 0,94 · V7 0,85 → 8,4).
// Desde 12/12/2026 a página do destino publica TRÊS notas rotuladas: a
// Nota do Mercado (a ficha `nota` — reputação média das hospedagens), esta
// Nota do Destino e a Nota da Viagem, com a explicação em linguagem simples
// de por que as nossas são menores (descontam o agito e o cansaço).
//
// A Nota da Viagem (calcScore, acima) mede a viagem inteira a partir de uma
// origem — e penaliza destino distante a ponto de "reprovar" lugares
// excelentes. A Nota do Destino mede só O LUGAR, sem o efeito do caminho:
// entram apenas os fatores que são do próprio destino, com as MESMAS
// derivações que o calcScore usa hoje —
//   V3 (ambiente):   v3Ambiente(pop, desloc, motivação) — desde a
//                    receita de 13/12/2026 (21h), a leitura depende da
//                    motivação avaliada: tranquilidade (a forma SUAVE,
//                    pop/(pop+3) + desloc/4 com teto) para
//                    Descanso/Praia/Hotel/Aventura, OFERTA para
//                    Cultura/Gastronomia — desde 15/12/2026 pela curva
//                    de faixas-âncora de população (v3OfertaFaixas; era
//                    pop/(pop+3), que reprovava a classe inteira fora
//                    das metrópoles) — e a média das duas para Curtir a
//                    Região (a média segue com a curva original:
//                    Região não entrou na recalibragem). Desde
//                    15/12/2026, a 8ª motivação (Trabalho e negócios)
//                    lê a OFERTA ECONÔMICA, pop/(pop+0,5) — regime
//                    próprio, ver v3OfertaEconomica. Antes era
//                    sempre a tranquilidade —
//                    e era assim que a metrópole boa de cultura tirava
//                    3–4 "de destino" na própria vocação;
//   V4 (hospedagem): nota/10, da ficha;
//   V7 (motivação):  fit da motivação da pesquisa; quando a ficha não tem
//                    fit para ela (ou não há pesquisa), o melhor fit do
//                    destino — a nota é do lugar, não de uma origem.
// Ficam fora V1/V5/V6 (deslocamento, retorno e recuperação: são o caminho,
// não o lugar) e V2 (orçamento: é da viagem e do bolso, não do lugar).
//
// Estrutura de pilares idêntica, sobre o conjunto reduzido (k = 3):
// FN = média, PD = 1 − dispersão/√3, CR = ∛(V3·V4·V7) — as âncoras são as
// variáveis do próprio conjunto, porque as âncoras do modelo completo
// (V1·V5, desde 13/12/2026) são todas fatores da viagem. Pesos 0,40/0,30/0,30.
// A Nota do Destino NÃO mudou no pacote de 13/12/2026: ela nunca teve V2.
//
// A nota NÃO depende da origem. Insumo faltando (pop, desloc, nota ou
// nenhum fit gravado) → null: o cliente vê "em coleta" e NENHUM insumo é
// inventado. Escala 0–10 com uma casa decimal — a mesma escala das Notas
// AXIS de hospedagem e de estabelecimento já exibidas no app.
export function calcDestNote(d: DestData, motivation: string | null): number | null {
  return calcDestNoteCurva(d, motivation, "faixas");
}

// A mesma nota pela equação ANTERIOR à recalibragem do V3 (curva
// "legado") — referência da trava anti-virada em vocacaoDe.
function calcDestNoteCurva(
  d: DestData,
  motivation: string | null,
  curva: "faixas" | "legado",
): number | null {
  if (d.pop === null || d.desloc === null || d.nota === null) return null;
  const fitVals = Object.values(d.fit).filter((x) => typeof x === "number" && Number.isFinite(x));
  if (fitVals.length === 0) return null;
  // A motivação que rege o V7 rege TAMBÉM o ambiente (receita de
  // 13/12/2026): a pedida; sem pedida (ou pedida sem fit na ficha), a do
  // melhor fit do destino — a vocação por fit, como sempre foi fora da
  // busca. O V3 sai de v3Ambiente: tranquilidade, oferta ou meio-termo
  // conforme essa motivação, a MESMA leitura do calcScore.
  const motAval =
    motivation !== null && d.fit[motivation] !== undefined
      ? motivation
      : MOTIVATION_ORDER.find((m) => d.fit[m] === Math.max(...fitVals)) ?? null;
  const v3 = v3AmbienteCurva(d.pop, d.desloc, motAval ?? "", curva);
  const v4 = clamp01(d.nota / 10);
  const v7 = clamp01(
    motAval !== null && d.fit[motAval] !== undefined ? d.fit[motAval] : Math.max(...fitVals),
  );
  const v = [v3, v4, v7];
  const fn = v.reduce((a, b) => a + b, 0) / 3;
  const dreal = Math.sqrt(v.reduce((a, x) => a + (1 - x) ** 2, 0));
  const pd = 1 - dreal / Math.sqrt(3);
  const cr = Math.cbrt(Math.max(0, v3 * v4 * v7));
  const iam = 0.4 * fn + 0.3 * pd + 0.3 * cr;
  if (!Number.isFinite(iam)) return null;
  return Math.round(iam * 100) / 10;
}

// ---------------------------------------------------------------------------
// Hotel / establishment scores (owner's formulas, computed server-side).

const PROFILES = ["economica", "intermediaria", "premium"] as const;

function profileIndex(profile: string): number {
  const i = (PROFILES as readonly string[]).indexOf(profile);
  return i >= 0 ? i : 1;
}

function priceBand(diaria: number | null): number | null {
  if (diaria === null) return null;
  return diaria <= 250 ? 0 : diaria <= 600 ? 1 : 2;
}

interface HotelScore {
  notaAxis: number | null;
  band: number | null;
  ressalvas: string[];
}

// ---------------------------------------------------------------------------
// Nota AXIS de hospedagem — fórmula do documento do proprietário
// (score_hoteis_restaurantes.md, 10/12/2026), com a MESMA correção de
// tratamento de dado ausente aplicada aos estabelecimentos em 12/12/2026
// (auditoria das notas, achado da seção de hotéis):
//
//   Nota_Hotel = (50·S_ext + 15·parceria + 20·F_tarifa + 15·L_acesso) / 100
//   S_ext,10 = (N_ajustada / 5) · 10
//   N_ajustada = 3,5 · (1 − C) + R_ext · C,   C = min(1, N_aval / 200)
//
// A estrutura e os pesos do documento NÃO mudaram (50/15/20/15; N_ref de
// hospedagem = 200; N_base = 3,5). O que estava errado era o tratamento do
// dado ausente: o código antigo fazia `aval ?? 0`, e 499 fichas (27,2% da
// base) têm nota mas NÃO têm o volume transcrito — o S_ext dessas casas
// colapsava para 7,0 fixo, IGNORANDO a nota real (Booking 8,1/8,7/8,9
// exibidos como casa 7,0), e a ressalva imprimia "Poucas avaliações
// externas (0)", factualmente errado.
//
// ESCALA da ficha: `hotels.nota` é gravada SEMPRE em 0–10, qualquer que
// seja a fonte (a fonte e a escala de origem ficam em `fonteNota` — ex.:
// Booking 8,1 já é 0–10; "Google 3,3/5" foi transcrito como 6,6). Por
// isso R_ext = nota / 2 devolve a escala 0–5 que a fórmula espera. A
// recoleta do Google Places grava nota = rating(0–5) × 2, mantendo esta
// convenção — nunca se mistura 0–5 com 0–10 no mesmo campo.
//
// Regras de aplicação (as mesmas dos estabelecimentos):
// R2 — S_ext exige nota E volume. Sem um dos dois, não há Nota AXIS
//      pública: notaAxis = null, o cliente vê "em coleta" e a casa vai
//      para o fim das listas ordenadas por nota. Os demais componentes
//      sem dado saem da conta e os pesos presentes RENORMALIZAM.
// R3 — fase 1, sem programa de parceiros: a parceria fica FORA da conta
//      (o peso de 15 renormaliza). O código antigo somava parceria = 0
//      para toda casa sem voucher, punindo silenciosamente quem não é
//      parceiro. Quando o programa existir, entra aqui como componente:
//      parceiro = 10, não-parceiro = 5 — bônus, nunca punição.
// F_tarifa — adequação da faixa da diária à faixa do cliente, com a
//      operacionalização que o app já usava (faixa igual 10, diferença
//      de uma faixa 5, de duas faixas 2). Sem diária publicada, o
//      componente SAI da conta — o código antigo usava um "neutro" 5
//      silencioso.
// L_acesso — segue na operacionalização atual (8 fixo): ainda não há
//      dado de acesso coletado por casa, e o documento deixa a definição
//      operacional para o app. Componente sempre presente.
// R7 — ressalvas honestas: nunca "(0 avaliações)" quando o volume só não
//      foi coletado; distinguir "avaliações ainda não coletadas" de
//      volume real baixo (confiança cheia a partir de 200).
//
// DECISÃO DO PROPRIETÁRIO (12/12/2026, após o exercício com os números
// reais): a Nota AXIS pública de hospedagem passa a ser SÓ a reputação
// (S_ext). F_tarifa e L_acesso SAEM do número: a faixa da diária vira
// RESSALVA visível quando difere do perfil do cliente ("a nota é só a
// reputação da casa e não muda por isso") — a diferença de faixa é
// circunstância de quem procura, não defeito da casa — e o L_acesso era
// uma constante 8 sem dado por casa (constante não é avaliação). Medido
// antes da decisão: hotel premium de reputação 9,2 exibia 8,0 para o
// perfil intermediário. A fórmula ponderada acima fica registrada como
// o desenho original do documento; no ar, nota = S_ext.
function notaHotel(
  h: { nota: number | null; aval: number | null; diaria: number | null; voucher: string | null; parceiro?: number | null; site: string | null; whats: string | null; tel: string | null },
  profile: string,
): HotelScore {
  const band = priceBand(h.diaria);
  const ressalvas: string[] = [];
  const rExt = h.nota === null ? null : h.nota / 2;
  const sExt = sExt10(rExt, h.aval, 200);
  if (sExt === null) {
    // R2/R7: no public note until rating AND volume are collected — and
    // the ressalva says WHICH of the two is missing, never "(0)".
    if (h.nota === null)
      ressalvas.push("Nota e avaliações ainda não coletadas — a Nota AXIS desta hospedagem aparece como 'em coleta' até a reputação ser levantada.");
    else
      ressalvas.push("Avaliações externas ainda não coletadas — a Nota AXIS desta hospedagem aparece quando o volume de avaliações for levantado.");
    if (h.diaria === null) ressalvas.push("Diária não encontrada nas fontes consultadas — o preço é cotado direto com a casa.");
    if (!h.site && !h.whats && !h.tel) ressalvas.push("Contato direto ainda não coletado para esta hospedagem.");
    return { notaAxis: null, band, ressalvas };
  }
  // A nota pública é a reputação (S_ext, confiança suave B50) vezes o
  // fator de parceria (decisões do proprietário de 12/12/2026 e
  // 14/12/2026): ×1,05 só para a casa marcada parceira (hoje, só a
  // Pousada Bugaendrus — o voucher, que toda casa tem, NÃO é
  // parceria). A faixa da diária NÃO entra no número — quando difere
  // do perfil do cliente, vira a ressalva abaixo, para a pessoa saber
  // que a diferença é circunstância dela, não defeito da casa.
  const notaAxis = Math.round(Math.min(10, sExt * (h.parceiro === 1 ? FATOR_PARCEIRO : 1)) * 100) / 100;
  if (band !== null) {
    const wanted = profileIndex(profile);
    if (band > wanted)
      ressalvas.push("Diária em faixa acima do seu perfil de hospedagem — a faixa é circunstância de quem procura e não entra na Nota AXIS, que parte da reputação de quem já foi, ponderada pelo volume de avaliações.");
    else if (band < wanted)
      ressalvas.push("Diária em faixa abaixo do seu perfil de hospedagem — a faixa é circunstância de quem procura e não entra na Nota AXIS, que parte da reputação de quem já foi, ponderada pelo volume de avaliações.");
  }
  if (h.aval !== null && h.aval < 200)
    ressalvas.push(
      `Nota baseada em ${h.aval.toLocaleString("pt-BR")} ${h.aval === 1 ? "avaliação" : "avaliações"} — a Nota AXIS pondera a reputação pelo volume de avaliações, sem ponto de corte.`,
    );
  if (h.diaria === null) ressalvas.push("Diária não encontrada nas fontes consultadas — o preço é cotado direto com a casa.");
  if (!h.site && !h.whats && !h.tel) ressalvas.push("Contato direto ainda não coletado para esta hospedagem.");
  return { notaAxis, band, ressalvas };
}

// ---------------------------------------------------------------------------
// Nota AXIS de estabelecimentos e passeios — fórmula do documento do
// proprietário (score_hoteis_restaurantes.md, 10/12/2026), RESTAURADA em
// 12/12/2026 após a auditoria das notas de restaurantes. A "recalibração de
// 11/12/2026" (55·Reputação + 20·Desejo + 15·Custo-benefício +
// 10·Confiabilidade, com conversão esticada e volume cobrado duas vezes) foi
// REMOVIDA do cálculo público: ela não era o modelo do proprietário e
// derrubava casas de reputação alta (D.O.M. com 3,25) abaixo de casas sem
// nenhum dado coletado (6,10 "neutro").
//
//   S_ext,10 = (N_ajustada / 5) · 10
//   N_ajustada = 3,5 · (1 − C) + R_ext · C,   C = min(1, N_aval / 150)
//   Nota = (45·S_ext + 15·parceria + 20·O_perfil + 20·R_fluxo) / 100
//
// Conversão LINEAR da nota 0–5 (×2 depois do ajuste) — sem a "esticada"
// (x−2,5)/2,5, que comprimia o topo da escala (4,6 virava 8,4 em vez de 9,2).
//
// Regras de aplicação (correção aprovada pelo proprietário em 12/12/2026):
// R1 — fonte única da reputação: Google Places (nota + volume + priceLevel),
//      recolhidos pela ação ownerRefreshPlacesRatings.
// R2 — componente sem dado SAI da conta e os pesos presentes RENORMALIZAM
//      (divide-se pela soma dos pesos presentes). Nada de zero, piso ou
//      neutro silencioso. Sem S_ext — nota externa OU volume não coletados —
//      a casa NÃO tem Nota AXIS pública: notaAxis = null, o cliente vê "em
//      coleta" e ela vai para o fim das listas ordenadas por nota.
// R3 — fase 1, sem programa de parceiros: a parceria fica FORA da conta (o
//      peso de 15 renormaliza junto). Quando o programa existir, entra aqui
//      como componente: parceiro = 10, não-parceiro = 5 — bônus, nunca
//      punição (decisão do proprietário).
// R4 — O_perfil: faixa do ticket médio publicado; sem ticket, a faixa do
//      priceLevel do Google Places (mapeamento em priceLevelBand); sem
//      nenhum dos dois, o componente sai da conta.
// R5 — R_fluxo: só existe na consulta por raio, calculado da distância real
//      (rFluxo10). Na lista da cidade e no roteiro, sai da conta. O campo
//      estático `fluxo` gravado em fichas antigas NÃO é lido (sem critério
//      definido pelo proprietário, ele não entra na nota).
// R6 — a antiga "Confiabilidade" (completude do contato que NÓS coletamos)
//      NÃO compõe a nota pública: virou indicador interno da Área do
//      Proprietário (fichaContato, exibido só no ownerData).
// R7 — ressalvas honestas: nunca afirmar "0 avaliações" quando o volume só
//      não foi coletado; distinguir "avaliações ainda não coletadas".
//
// DECISÃO DO PROPRIETÁRIO (12/12/2026, após o exercício com os números
// reais): a Nota AXIS pública de estabelecimentos e passeios passa a ser
// SÓ a reputação (S_ext). O_perfil e R_fluxo SAEM do número: o perfil de
// gasto vira o aviso visível `avisoPerfil` no card (faixa acima/abaixo da
// selecionada — "a nota é só a reputação da casa e não muda por isso") e,
// na busca por raio, a distância aparece ao lado da nota com a linha fixa
// da seção ("o deslocamento é por sua conta e não diminui a nota").
// Medido antes da decisão: D.O.M. com reputação 9,0 exibia 8,1; uma casa
// de reputação 9,0 a 5 km no raio exibia 7,35 — a nota punia a casa por
// circunstância de quem procura. As funções oPerfil10/rFluxo10 foram
// removidas junto; a fórmula ponderada acima fica registrada como o
// desenho original do documento, e as regras R4/R5 passam a descrever
// apenas de onde sai o SINAL (faixa da casa e distância), não mais a nota.

/** S_ext,10: reputação externa (0–5) ajustada pelo volume.
 * Exige nota E volume coletados — sem um dos dois não há S_ext (R2).
 *
 * DECISÃO DO PROPRIETÁRIO (14/12/2026, modelo "B50" após a simulação
 * sobre o catálogo): a confiança deixou de ser o corte seco
 * min(1, N/N_ref) — com N_ref 200 (hospedagem) / 150 (demais), acima do
 * limite a Nota AXIS virava cópia exata da nota externa. A confiança
 * agora é SUAVE e ÚNICA para hospedagem, restaurante e passeio:
 *   C = N / (N + 50)
 * que se aproxima de 1 sem nunca chegar — a nota tende à reputação real
 * conforme o volume cresce, sem copiá-la. O parâmetro nRef permanece na
 * assinatura por compatibilidade dos chamadores e é IGNORADO. */
function sExt10(rExt: number | null, nAval: number | null, nRef = 150): number | null {
  if (rExt === null || nAval === null) return null;
  void nRef;
  const c = nAval / (nAval + 50);
  const nAjustada = 3.5 * (1 - c) + rExt * c;
  return (nAjustada / 5) * 10;
}

/** Faixa de gasto (0 econômica · 1 intermediária · 2 premium) do ticket. */
function ticketBandOf(ticket: number | null): number | null {
  if (ticket === null) return null;
  return ticket <= 60 ? 0 : ticket <= 120 ? 1 : 2;
}

/** Faixa de gasto a partir do priceLevel do Google Places (R4).
 * Mapeamento: PRICE_LEVEL_FREE (0) e INEXPENSIVE (1) → faixa 0 (econômica);
 * MODERATE (2) → faixa 1 (intermediária); EXPENSIVE (3) e VERY_EXPENSIVE
 * (4) → faixa 2 (premium). */
function priceLevelBand(priceLevel: number | null): number | null {
  if (priceLevel === null) return null;
  if (priceLevel <= 1) return 0;
  if (priceLevel === 2) return 1;
  return 2;
}

/** Aviso de perfil (decisão do proprietário, 12/12/2026): quando a faixa
 * de gasto da casa (ticket publicado; sem ticket, o priceLevel do Google
 * Places) difere da faixa escolhida por quem procura, o card ganha este
 * aviso curto — a diferença de faixa é circunstância de quem procura,
 * não defeito da casa, e NUNCA entra na Nota AXIS. Faixa igual ou
 * desconhecida → nenhum aviso. */
function avisoPerfilEstab(
  e: { ticket: number | null; priceLevel?: number | null },
  wantedBand: number,
): string | null {
  const band = ticketBandOf(e.ticket) ?? priceLevelBand(e.priceLevel ?? null);
  if (band === null || band === wantedBand) return null;
  return band > wantedBand
    ? "Faixa de gasto acima da que você selecionou — a faixa é circunstância de quem procura e não entra na Nota AXIS, que parte da reputação de quem já foi, ponderada pelo volume de avaliações."
    : "Faixa de gasto abaixo da que você selecionou — a faixa é circunstância de quem procura e não entra na Nota AXIS, que parte da reputação de quem já foi, ponderada pelo volume de avaliações.";
}

/** Fator de parceria da Nota AXIS (decisão do proprietário,
 * 14/12/2026): casa marcada `parceiro` ganha ×1,05 sobre a reputação
 * ajustada (teto 10); as demais, ×1,00 — bônus puro, ninguém perde.
 * Parceiro de verdade hoje é SÓ a Bugaendrus (pousada + restaurante):
 * o voucher existe para TODAS as casas (estatística de reservas) e
 * NÃO é parceria. */
const FATOR_PARCEIRO = 1.05;

/** Nota AXIS (0–10) de estabelecimentos e passeios: a reputação externa
 * ajustada pelo volume (S_ext, confiança suave B50) — perfil de gasto
 * e distância viraram ressalva/sinal visível (avisoPerfilEstab no card
 * e a linha fixa da busca por raio), nunca punição no número — vezes o
 * fator de parceria (×1,05 só para a casa marcada parceira). Retorna
 * null quando não há S_ext: a casa fica "em coleta" e não exibe nota
 * pública. */
function notaAxisScore(args: { rExt: number | null; nAval: number | null; parceiro?: boolean }): number | null {
  const sExt = sExt10(args.rExt, args.nAval);
  if (sExt === null) return null;
  const f = args.parceiro ? FATOR_PARCEIRO : 1;
  return Math.round(Math.min(10, sExt * f) * 100) / 100;
}

/** Indicador INTERNO de completude da ficha (R6): quanto do contato direto
 * a equipe já coletou (WhatsApp 10; site+telefone 9; site ou telefone 8;
 * só e-mail 5; nada coletado 3). Mede a NOSSA coleta, não a casa — por isso
 * saiu da nota pública e só aparece na Área do Proprietário. */
function fichaContato(c: {
  site: string | null;
  whats: string | null;
  tel: string | null;
  email?: string | null;
}): number {
  if (c.whats) return 10;
  if (c.site && c.tel) return 9;
  if (c.site || c.tel) return 8;
  if (c.email) return 5;
  return 3;
}

function notaEstab(e: { rExt: number | null; nAval: number | null; parceiro?: number | boolean | null }): number | null {
  return notaAxisScore({ rExt: e.rExt, nAval: e.nAval, parceiro: e.parceiro === 1 || e.parceiro === true });
}

// Tours use the same rule as establishments: since the owner decision of
// 12/12/2026 the public note is reputation only (the old tourPriceBand
// fed the retired O_perfil component and was removed with it).
type TourRow = typeof schema.tours.$inferSelect;

function notaTour(t: TourRow): { notaAxis: number | null; ressalvas: string[] } {
  const notaAxis = notaAxisScore({ rExt: t.rExt, nAval: t.nAval, parceiro: t.parceiro === 1 });
  const ressalvas: string[] = [];
  // R7: never print "(0 avaliações)" when the volume was simply not
  // collected — the two absences (rating, volume) are told apart.
  if (t.rExt === null)
    ressalvas.push("Nota e avaliações ainda não coletadas — a Nota AXIS deste passeio aparece como 'em coleta' até a reputação ser levantada.");
  else if (t.nAval === null)
    ressalvas.push("Avaliações externas ainda não coletadas — a Nota AXIS deste passeio aparece quando o volume de avaliações for levantado.");
  else if (t.rExt < 4 && t.nAval >= 50)
    ressalvas.push(
      `Quem já foi avaliou com ${t.rExt.toLocaleString("pt-BR")}/5 em ${t.nAval.toLocaleString("pt-BR")} avaliações — é isso que segura a nota.`,
    );
  else if (t.nAval < 150)
    ressalvas.push(
      `Nota baseada em ${t.nAval.toLocaleString("pt-BR")} avaliações — a Nota AXIS pondera a reputação pelo volume de avaliações, sem ponto de corte.`,
    );
  if (t.preco === null) ressalvas.push("Preço não publicado pela operadora — cotação no contato direto.");
  if (t.precoTipo === "veiculo") ressalvas.push("Preço publicado por veículo, não por pessoa.");
  if (!t.site && !t.whats && !t.tel) ressalvas.push("Contato direto ainda não coletado para esta operadora.");
  return { notaAxis, ressalvas };
}

function tourVoucher(t: { name: string; voucher: string | null }): string {
  return (
    t.voucher ??
    `AXIS-${norm(t.name).split(" ").filter((w) => w.length > 2).slice(0, 2).join("-").toUpperCase()}`
  );
}

// The house's own stored WhatsApp text (whatsMsg) is kept as written, but the
// voucher code must travel INSIDE the prefilled message (owner rule,
// 12/12/2026): the guest will not retype a code that only appears on the card
// strip. If the text already carries the code, it is left untouched; if it
// mentions the brand, the code goes right after the mention; otherwise the
// reference is appended at the end. No code, no injection — never invented.
function withVoucherRef(text: string, voucherCode: string): string {
  if (!voucherCode || text.includes(voucherCode)) return text;
  const mention = text.match(/axis\s+(?:viaje|travel)/i);
  if (mention && mention.index !== undefined) {
    const at = mention.index + mention[0].length;
    return `${text.slice(0, at)} (código ${voucherCode})${text.slice(at)}`;
  }
  return `${text.trimEnd()} Vim pela Axis Viaje (código ${voucherCode}).`;
}

// Formata "2027-01-15" como "15/01/2027" (fatia da própria string, sem fuso).
function dataBR(iso: string): string {
  const [y, m, d] = iso.split("-");
  return d && m && y ? `${d}/${m}/${y}` : iso;
}

// Frase de datas do contato de hospedagem (modelo ditado por Adelci,
// 16/12/2026): as datas informadas no cartão VIAJAM no texto pré-preenchido,
// com a intenção declarada de verificar valores e disponibilidade. O número
// de pessoas só entra quando o fluxo o conhece — nunca inventado.
function fraseDatas(checkin: string, checkout: string, nights: number, people: number | null): string {
  const pessoas = people !== null && people > 0 ? `, para ${people} ${people === 1 ? "pessoa" : "pessoas"}` : "";
  return `Quero verificar valores e disponibilidade para check-in em ${dataBR(checkin)} e check-out em ${dataBR(checkout)}${pessoas} (${nights} ${nights === 1 ? "diária" : "diárias"}).`;
}

// ---------------------------------------------------------------------------
// Geocoding / routing through Nominatim + OSRM (no key required; the server
// calls them so the page never depends on the client's connection to them).

const NOMINATIM_HEADERS = { "User-Agent": "AXIS-Travel/2.0 (contato: adelci@yahoo.com)" };

// Rota para ficha do catálogo (25/12/2026): destino (ou origem) que é
// uma casa da nossa base roteia pela COORDENADA da ficha — a gravada, a
// de ESTAB_COORDS, a do mapa de fallback ou a da ficha-irmã da mesma
// casa (a pousada pelo restaurante dela) — sem geocodificar o texto do
// endereço, que pode trazer nota interna de coleta e quebrar no
// Nominatim (caso Mi Secreto). Casa pelo nome da ficha no começo do
// texto do cartão ("Pousada Mi Secreto, Ponta do Santo Cristo…"), pelo
// nome exato ou pelo nome digitado contido no nome da ficha
// ("Bugaendrus", "Mi Secreto"), incluindo apelidos. Empate ambíguo
// entre casas distantes não resolve: cai para a geocodificação.
async function resolveCatalogPlace(
  db: Db,
  text: string,
): Promise<{ lat: number; lon: number; label: string; approx?: boolean } | null> {
  const q = norm(text);
  if (q.length < 5) return null;
  const generic = new Set(["hotel", "pousada", "restaurante", "resort", "praia", "centro"]);
  if (q.split(" ").every((w) => generic.has(w))) return null;
  const [hotelRows, estabRows, destRows] = await Promise.all([
    db.select().from(schema.hotels),
    db.select().from(schema.establishments),
    db.select().from(schema.destinations),
  ]);
  const estabCoords = (destId: string, name: string, lat: number | null, lon: number | null) =>
    lat != null && lon != null ? { lat, lon } : (ESTAB_COORDS[`${destId}|${name}`] ?? null);
  const estabs = estabRows
    .map((e) => ({ row: e, coords: estabCoords(e.destId, e.name, e.lat, e.lon) }))
    .filter(
      (x): x is { row: (typeof estabRows)[number]; coords: { lat: number; lon: number } } =>
        x.coords !== null,
    );
  type Cand = { name: string; coords: { lat: number; lon: number }; score: number; approx: boolean };
  const destCenter = new Map(destRows.filter((d) => d.lat != null && d.lon != null).map((d) => [d.id, { lat: d.lat!, lon: d.lon! }]));
  const cands: Cand[] = [];
  const consider = (
    name: string,
    aliases: string | null,
    coords: { lat: number; lon: number } | null,
    destId?: string,
  ) => {
    // Ficha sem coordenada própria: o centro do destino entra como
    // ponto aproximado (approx) — a rota tenta geocodificar o texto
    // limpo antes e só usa o aproximado se a geocodificação falhar,
    // para a ficha sem coordenada nunca quebrar a rota.
    const approx = !coords;
    if (!coords && destId) coords = destCenter.get(destId) ?? null;
    if (!coords) return;
    const n = norm(name);
    let score = -1;
    if (n === q) score = 100;
    else if (q.startsWith(`${n} `)) score = 90 + n.length / 100;
    else if (n.includes(q)) score = 50 + q.length / 100;
    else if (aliases && norm(aliases).split(" ").includes(q)) score = 40;
    if (score >= 0) cands.push({ name, coords, score: approx ? score - 30 : score, approx });
  };
  for (const h of hotelRows) {
    let coords: { lat: number; lon: number } | null =
      h.lat != null && h.lon != null
        ? { lat: h.lat, lon: h.lon }
        : (HOTEL_COORDS_FALLBACK[`${h.destId}|${h.name}`] ?? null);
    if (!coords) {
      const sibling = estabs.find(
        (x) => x.row.destId === h.destId && placesNameMatch(h.name, x.row.name),
      );
      if (sibling) coords = sibling.coords;
    }
    consider(h.name, h.apelidos, coords, h.destId);
  }
  for (const { row: e, coords } of estabs) consider(e.name, null, coords, e.destId);
  for (const e of estabRows) if (!estabCoords(e.destId, e.name, e.lat, e.lon)) consider(e.name, null, null, e.destId);
  for (const d of destRows) {
    if (d.lat == null || d.lon == null) continue;
    const base = d.name.replace(/\s*\([^()]*\)\s*$/, "");
    consider(base, null, { lat: d.lat, lon: d.lon });
  }
  if (cands.length === 0) return null;
  cands.sort((a, b) => b.score - a.score);
  const top = cands[0]!;
  const rival = cands.find((c) => c.score >= top.score - 1 && haversineKm(top.coords, c.coords) > 50);
  if (rival) return null;
  return { lat: top.coords.lat, lon: top.coords.lon, label: top.name, approx: top.approx };
}

async function nominatimSearch(
  query: string,
  near?: { lat: number; lon: number },
): Promise<{ lat: number; lon: number; label: string } | null> {
  // Optional proximity bias (15/12/2026, "Rua Rio Solimões" case): a bare
  // street name exists in dozens of Brazilian cities and the global first
  // result sent a Natal address to São Paulo. A NON-bounded viewbox around
  // the reference point makes Nominatim prefer the nearby homonym while an
  // explicitly named city still wins ("Avenida Paulista, São Paulo" keeps
  // resolving to São Paulo from anywhere) — preference, never a lock.
  const bias = near ? `&viewbox=${near.lon - 1},${near.lat + 1},${near.lon + 1},${near.lat - 1}` : "";
  const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&accept-language=pt-BR${bias}&q=${encodeURIComponent(query)}`;
  const res = await fetch(url, { headers: NOMINATIM_HEADERS, signal: AbortSignal.timeout(12000) });
  if (!res.ok) return null;
  const data = (await res.json()) as { lat: string; lon: string; display_name: string }[];
  const first = data[0];
  if (!first) return null;
  return { lat: Number(first.lat), lon: Number(first.lon), label: first.display_name };
}

async function nominatimReverse(lat: number, lon: number): Promise<string | null> {
  const url = `https://nominatim.openstreetmap.org/reverse?format=json&zoom=18&accept-language=pt-BR&lat=${lat}&lon=${lon}`;
  const res = await fetch(url, { headers: NOMINATIM_HEADERS, signal: AbortSignal.timeout(12000) });
  if (!res.ok) return null;
  const data = (await res.json()) as {
    display_name?: string;
    address?: Record<string, string>;
  };
  const addr = data.address ?? {};
  const road = addr["road"];
  const suburb = addr["suburb"] ?? addr["neighbourhood"] ?? addr["quarter"];
  const city = addr["city"] ?? addr["town"] ?? addr["municipality"] ?? addr["village"];
  const state = addr["state"];
  const parts = [road, suburb, city && state ? `${city}/${state}` : city].filter(Boolean);
  return parts.length > 0 ? parts.join(", ") : (data.display_name ?? null);
}

function maneuverText(maneuver: { type: string; modifier?: string }, name: string): string {
  const rua = name ? ` ${name}` : "";
  const dir: Record<string, string> = {
    left: "à esquerda",
    right: "à direita",
    "sharp left": "à esquerda, em curva fechada",
    "sharp right": "à direita, em curva fechada",
    "slight left": "à esquerda, levemente",
    "slight right": "à direita, levemente",
    straight: "em frente",
    uturn: "e faça o retorno",
  };
  switch (maneuver.type) {
    case "depart":
      return `Saia em direção a${rua || "o destino"}`;
    case "arrive":
      return "Você chegou ao destino";
    case "turn":
      return `Vire ${dir[maneuver.modifier ?? "straight"] ?? "em frente"} em${rua}`;
    case "new name":
      return `Continue por${rua}`;
    case "continue":
      return `Continue em frente por${rua}`;
    case "merge":
      return `Entre na via${rua}`;
    case "on ramp":
      return `Pegue a rampa de acesso para${rua}`;
    case "off ramp":
      return `Pegue a saída para${rua}`;
    case "fork":
      return `Na bifurcação, mantenha-se ${dir[maneuver.modifier ?? "straight"] ?? "em frente"}${rua ? ` para${rua}` : ""}`;
    case "end of road":
      return `No fim da via, vire ${dir[maneuver.modifier ?? "straight"] ?? "em frente"}${rua ? ` para${rua}` : ""}`;
    case "roundabout":
    case "rotary":
      return `Na rotatória, siga para${rua || " a saída indicada"}`;
    default:
      return `Siga por${rua || " a via"}`;
  }
}

// ---------------------------------------------------------------------------
// Actions

const authResponse = z.object({
  ok: z.boolean(),
  error: z.string().nullable(),
  token: z.string().nullable(),
  client: clientSchema.nullable(),
});

const okResponse = z.object({ ok: z.boolean(), error: z.string().nullable() });

const mediaSchema = z.array(
  z.object({
    kind: z.enum(["foto", "video"]),
    asset: z.string().nullable(),
    url: z.string().nullable(),
    credito: z.string(),
    fonte: z.string(),
    fonteUrl: z.string().nullable(),
    alt: z.string().nullable(),
  }),
);

const tripResultSchema = z.object({
  destId: z.string(),
  name: z.string(),
  micro: z.string(),
  microLabel: z.string(),
  img: z.string().nullable(),
  alt: z.string().nullable(),
  media: mediaSchema,
  lat: z.number(),
  lon: z.number(),
  inScope: z.boolean(),
  mode: z.string(),
  carImpossible: z.boolean(),
  tempo: z.number(),
  custo: z.number(),
  // Grupo (13/12/2026): quantas pessoas a pesquisa considerou e o TOTAL
  // DO GRUPO. Pelo modelo definitivo de totais, o motor calcula o grupo
  // (deslocamento de carro uma vez, hospedagem em 1 quarto, alimentação
  // e voo por pessoa, um passeio pela sua natureza) e deriva o custo por
  // pessoa: custo = custoGrupo ÷ pessoas. O teto do modo orçamento é o
  // total do grupo; o sinal compara grupo × grupo. As NOTAS não dependem
  // de `people` — só custos e sinal mudam.
  people: z.number(),
  custoGrupo: z.number(),
  transp: z.number(),
  hosp: z.number(),
  // Parcelas DO GRUPO (13/12/2026): a discriminação do cartão exibe o
  // total do grupo em cada linha — ver AutoResult.
  transpGrupo: z.number(),
  hospGrupo: z.number(),
  alimGrupo: z.number(),
  passeiosGrupo: z.number(),
  taxasGrupo: z.number(),
  // Hospedagem (modelo definitivo): "incluida" = mediana das diárias
  // publicadas da categoria escolhida × diárias × 1 quarto (base de 2
  // pessoas, sem escalar); "sob-consulta" = nenhuma casa com diária
  // publicada na categoria — parcela fora do total, sinalizada.
  hospInfo: z.enum(["incluida", "sob-consulta"]),
  // True quando a busca é para 3+ pessoas e a hospedagem entrou: o
  // cartão avisa que a hospedagem foi calculada para 2 pessoas e que o
  // valor do grupo todo deve ser confirmado com o hotel (quartos
  // triplos/quádruplos podem sair mais baratos que dois duplos).
  hospGrupoAviso: z.boolean(),
  alim: z.number(),
  // Linha de passeios do "monte sua viagem": UM passeio apenas — o
  // passeio-destaque do destino com preço publicado (o primeiro da ordem
  // curada da base), nomeado em passeiosNome; o valor é a fatia por
  // pessoa dele (veículo entra uma vez no grupo; por pessoa, × pessoas).
  // Desligados pelo viajante, ou sob consulta (destino sem preço de
  // passeio publicado: fora do total).
  passeios: z.number(),
  passeiosInfo: z.enum(["incluidos", "nao-incluidos", "sob-consulta"]),
  passeiosNome: z.string().nullable(),
  taxas: z.number(),
  // Sinal de orçamento (13/12/2026): inseparável do selo no modo
  // orçamento — "folga" (custo ≤ 90% do teto), "limite" (90% < custo ≤
  // teto) ou "acima" (custo > teto, com budgetOverBy em R$). Null no modo
  // destino (sem teto, quem manda é o total discriminado) ou sem teto
  // informado. O orçamento NÃO entra na nota desde o mesmo pacote.
  budgetSignal: z.enum(["folga", "limite", "acima"]).nullable(),
  budgetOverBy: z.number().nullable(),
  roadKm: z.number().nullable(),
  stops: z.number().nullable(),
  // Referência dupla (decisão do proprietário, 19/12/2026): a diária de
  // ALTA TEMPORADA do destino, capturada pela atualização mensal só
  // quando a fonte oficial publica as duas tabelas — nunca derivada por
  // multiplicador. Display-only: NÃO entra em nenhum total nem em nota;
  // o cliente mostra UMA linha informativa sob os totais ("o total acima
  // é a referência de dias comuns"). Null = destino sem referência de
  // alta coletada (todos os atuais). A nota é fonte + data da captura.
  hotelNightAlta: z.number().nullable(),
  hotelNightAltaNote: z.string().nullable(),
  iamx: z.number(),
  // Nota do Mercado (0–10): a ficha `nota` do destino — a reputação média
  // das hospedagens dele na base coletada, ou seja, a avaliação de quem já
  // foi (comparável às notas de Booking/TripAdvisor). Publicada ao lado
  // das nossas duas notas desde 12/12/2026, para o viajante decidir com
  // os três números rotulados. Null = reputação ainda em coleta.
  notaMercado: z.number().nullable(),
  // Nota do Destino (0–10): a nota do lugar, sem o efeito da viagem e sem
  // depender da origem (calcDestNote), calculada NA MOTIVAÇÃO AVALIADA
  // deste resultado (motivacaoAvaliada). Null = insumo ainda em coleta.
  notaDestino: z.number().nullable(),
  // VOCAÇÃO do destino (receita de 13/12/2026): a motivação em que ele é
  // mais forte, com o desempate pela maior nota — derivada dos fits da
  // ficha no servidor. Null = ficha sem nenhum fit gravado.
  vocacao: z.object({ id: z.string(), label: z.string() }).nullable(),
  // CO-VOCAÇÃO (vocação dupla, 15/12/2026): a segunda identidade do
  // destino, quando os dois maiores fits estão colados (Δ ≤ 0,05), o
  // segundo é forte (≥ 0,85) e a ficha tem lastro (≥ 8 itens). Vem com
  // a Nota do Destino DELA — mas SEM selo: o selo é só da principal
  // (semântica B; inflação zero). Null = destino de vocação simples.
  coVocacao: z.object({ id: z.string(), label: z.string(), nota: z.number().nullable() }).nullable(),
  // Motivações ADEQUADAS deste destino (fit ≥ 0,60, mínimo as 2
  // maiores): o leque que o cliente oferece no modo destino.
  motivacoesAdequadas: z.array(z.string()),
  // A motivação em que ESTE resultado foi de fato avaliado (a nota do
  // destino, a nota da viagem e o selo são todos dela): a vocação, nos
  // extras e nas alternativas do modo destino; a intenção de quem busca,
  // na exploração; a escolhida (adequada) ou a vocação (no
  // redirecionamento), no destino em foco.
  motivacaoAvaliada: z.string(),
  // Rótulo "avaliado para {motivação}" do cartão: presente quando a
  // motivação avaliada NÃO é a que a pessoa pediu nesta busca (vocação
  // automática) — a transparência de em que régua o destino foi julgado.
  avaliadoLabel: z.string().nullable(),
  // Fora da vocação (só no destino em foco, quando a pessoa pede uma
  // motivação inadequada para ele): NÃO há selo (status null) — há este
  // bloco de redirecionamento, com o texto pronto e a nota da vocação.
  redirect: z
    .object({ text: z.string(), notaVocacao: z.number().nullable(), vocacaoLabel: z.string() })
    .nullable(),
  // Recomendação de permanência desta rota (mínimo/ideal em diárias)
  // quando a razão deslocamento÷permanência aperta (r > 0,10).
  recDias: z.object({ min: z.number(), ideal: z.number() }).nullable(),
  // O SELO (APROVADO / ALERTA = aprovado com reserva / REJEITADO): nasce
  // da Nota do Destino na motivação avaliada (seloDoDestino). Null no
  // redirecionamento fora-da-vocação e quando a nota está em coleta.
  status: z.string().nullable(),
  reasons: z.array(z.object({ kind: z.string(), text: z.string() })),
});

const hotelSchema = z.object({
  id: z.number(),
  destId: z.string(),
  name: z.string(),
  tipo: z.string().nullable(),
  diaria: z.number().nullable(),
  // Published rate in a foreign currency, exactly as published
  // (international catalog). Display-only; diaria stays null then.
  diariaExt: z.string().nullable(),
  nota: z.number().nullable(),
  aval: z.number().nullable(),
  fonteNota: z.string().nullable(),
  site: z.string().nullable(),
  reserva: z.string().nullable(),
  tel: z.string().nullable(),
  whats: z.string().nullable(),
  whatsMsg: z.string().nullable(),
  email: z.string().nullable(),
  agoda: z.string().nullable(),
  endereco: z.string().nullable(),
  lat: z.number().nullable(),
  lon: z.number().nullable(),
  pq: z.string().nullable(),
  media: mediaSchema,
  // Null while the house is "em coleta": no public Nota AXIS until the
  // external rating AND its volume are collected (correction R2 applied
  // to lodging, 12/12/2026).
  notaAxis: z.number().nullable(),
  band: z.number().nullable(),
  ressalvas: z.array(z.string()),
});

const tourSchema = z.object({
  id: z.number(),
  destId: z.string(),
  name: z.string(),
  tipo: z.string().nullable(),
  descricao: z.string().nullable(),
  preco: z.number().nullable(),
  // Published price in a foreign currency, exactly as published
  // (international catalog). Display-only; preco stays null then.
  precoExt: z.string().nullable(),
  precoTipo: z.string(),
  duracao: z.string().nullable(),
  horarioSaida: z.string().nullable(),
  inclui: z.string().nullable(),
  operadora: z.string().nullable(),
  site: z.string().nullable(),
  whats: z.string().nullable(),
  tel: z.string().nullable(),
  email: z.string().nullable(),
  rExt: z.number().nullable(),
  nAval: z.number().nullable(),
  fonteNota: z.string().nullable(),
  pq: z.string().nullable(),
  fonte: z.string().nullable(),
  fonteUrl: z.string().nullable(),
  media: mediaSchema,
  // Null while the house is "em coleta": no public Nota AXIS until the
  // external rating AND its volume are collected (correction R2, 12/12/2026).
  notaAxis: z.number().nullable(),
  ressalvas: z.array(z.string()),
});

const menuItemSchema = z.object({
  id: z.number(),
  nome: z.string(),
  descricao: z.string().nullable(),
  preco: z.number().nullable(),
  // Published price in a foreign currency, exactly as published
  // (international catalog). Display-only; preco stays null then.
  precoExt: z.string().nullable(),
  categoria: z.string().nullable(),
});

const establishmentSchema = z.object({
  id: z.number(),
  destId: z.string(),
  name: z.string(),
  tipo: z.string().nullable(),
  rExt: z.number().nullable(),
  nAval: z.number().nullable(),
  fonteNota: z.string().nullable(),
  ticket: z.number().nullable(),
  // Published average ticket in a foreign currency, exactly as published
  // (international catalog). Display-only; ticket stays null then.
  ticketExt: z.string().nullable(),
  site: z.string().nullable(),
  whats: z.string().nullable(),
  tel: z.string().nullable(),
  email: z.string().nullable(),
  endereco: z.string().nullable(),
  lat: z.number().nullable(),
  lon: z.number().nullable(),
  cardapioFonte: z.string().nullable(),
  cardapioUrl: z.string().nullable(),
  // Opening hours (owner decision, 14/12/2026): horarioTxt is the short
  // display text; abreAlmoco/abreJantar are the per-slot flags (true =
  // opens in the slot, false = does NOT open, null = hours not confirmed
  // yet). All null until the hours collection fills them.
  horarioTxt: z.string().nullable(),
  abreAlmoco: z.boolean().nullable(),
  abreJantar: z.boolean().nullable(),
  // Null while the house is "em coleta": no public Nota AXIS until the
  // external rating AND its volume are collected (correction R2, 12/12/2026).
  notaAxis: z.number().nullable(),
  // Visible profile-fit signal (owner decision, 12/12/2026): a short text
  // when the house's spending band differs from the one the client
  // picked — information only, never part of the note. Null when the
  // band matches or is unknown.
  avisoPerfil: z.string().nullable(),
  pq: z.string().nullable(),
  ressalvas: z.array(z.string()),
  media: mediaSchema,
  menu: z.array(menuItemSchema),
});

// A restaurant found by the "perto de você" radius search: the public
// establishment payload plus how far it is from the person and which
// destination/locality it belongs to.
const nearbyEstablishmentSchema = establishmentSchema.extend({
  distanceKm: z.number(),
  destName: z.string(),
});

// Verified media (real photos/short videos of the place, with credit and
// source) stored as JSON on tours/establishments. Parsing is defensive:
// entries without credit/source or without an asset/URL never reach clients.
interface MediaItem {
  kind: "foto" | "video";
  asset: string | null;
  url: string | null;
  credito: string;
  fonte: string;
  fonteUrl: string | null;
  alt: string | null;
}

function parseMedia(mediaJson: string | null): MediaItem[] {
  if (!mediaJson) return [];
  try {
    const raw = JSON.parse(mediaJson) as unknown;
    if (!Array.isArray(raw)) return [];
    const out: MediaItem[] = [];
    for (const item of raw) {
      if (typeof item !== "object" || item === null) continue;
      const m = item as Record<string, unknown>;
      const kind = m["kind"] === "video" ? "video" : "foto";
      const asset = typeof m["asset"] === "string" && m["asset"] ? m["asset"] : null;
      const url = typeof m["url"] === "string" && /^https:\/\//.test(m["url"]) ? m["url"] : null;
      const credito = typeof m["credito"] === "string" ? m["credito"].trim() : "";
      const fonte = typeof m["fonte"] === "string" ? m["fonte"].trim() : "";
      if ((!asset && !url) || !credito || !fonte) continue;
      out.push({
        kind,
        asset,
        url,
        credito,
        fonte,
        fonteUrl: typeof m["fonteUrl"] === "string" && /^https:\/\//.test(m["fonteUrl"]) ? m["fonteUrl"] : null,
        alt: typeof m["alt"] === "string" && m["alt"] ? m["alt"] : null,
      });
    }
    return out;
  } catch {
    return [];
  }
}

/** Owner form format, one item per line: foto|video | URL ou arquivo | crédito | fonte | URL da fonte (opcional) | texto alternativo (opcional). */
function parseMediaText(text: string): { media: MediaItem[]; error: string | null } {
  const media: MediaItem[] = [];
  for (const line of text.split("\n").map((l) => l.trim()).filter(Boolean)) {
    const parts = line.split("|").map((x) => x.trim());
    const [kindRaw, locator, credito, fonte, fonteUrl, alt] = parts;
    const kind = kindRaw?.toLowerCase();
    if (kind !== "foto" && kind !== "video") {
      return { media: [], error: `Linha de mídia inválida: "${line}". Comece com "foto" ou "video".` };
    }
    if (!locator || !credito || !fonte) {
      return {
        media: [],
        error: `Mídia sem crédito/fonte: "${line}". Use: foto | URL ou arquivo | crédito (autor/licença) | fonte. Só foto/vídeo real do lugar, oficial ou da equipe.`,
      };
    }
    const isUrl = /^https:\/\//.test(locator);
    if (!isUrl && !/^[a-z0-9._-]+\.(jpg|jpeg|png|webp|mp4|webm)$/i.test(locator)) {
      return { media: [], error: `Mídia inválida: "${locator}". Informe uma URL https ou o nome do arquivo da galeria.` };
    }
    media.push({
      kind,
      asset: isUrl ? null : locator,
      url: isUrl ? locator : null,
      credito,
      fonte,
      fonteUrl: fonteUrl && /^https:\/\//.test(fonteUrl) ? fonteUrl : null,
      alt: alt || null,
    });
  }
  return { media, error: null };
}

function mediaToText(mediaJson: string | null): string {
  return parseMedia(mediaJson)
    .map((m) => [m.kind, m.url ?? m.asset ?? "", m.credito, m.fonte, m.fonteUrl ?? "", m.alt ?? ""].join(" | "))
    .join("\n");
}

// One-time application of the verified seed media to an already-seeded
// database: fills only rows that have no media yet, guarded by a marker so
// owner edits (including clearing a gallery) are never overwritten.
async function applySeedMedia(db: Db): Promise<void> {
  const marker = await getSetting(db, "media_seed_v1");
  if (marker) return;
  const tourRows = await db.select().from(schema.tours);
  for (const t of tourRows) {
    const seedMedia = SEED.tourMedia[`${t.destId}|${t.name}`];
    if (seedMedia && seedMedia.length > 0 && parseMedia(t.mediaJson).length === 0) {
      await db.update(schema.tours).set({ mediaJson: JSON.stringify(seedMedia) }).where(eq(schema.tours.id, t.id));
    }
  }
  const estabRows = await db.select().from(schema.establishments);
  for (const e of estabRows) {
    const seedMedia = SEED.estabMedia[`${e.destId}|${e.name}`];
    if (seedMedia && seedMedia.length > 0 && parseMedia(e.mediaJson).length === 0) {
      await db.update(schema.establishments).set({ mediaJson: JSON.stringify(seedMedia) }).where(eq(schema.establishments.id, e.id));
    }
  }
  const destRows = await db.select().from(schema.destinations);
  for (const d of destRows) {
    const seedMedia = SEED.destMedia[d.id];
    if (seedMedia && seedMedia.length > 0 && parseMedia(d.mediaJson).length === 0) {
      await db.update(schema.destinations).set({ mediaJson: JSON.stringify(seedMedia) }).where(eq(schema.destinations.id, d.id));
    }
  }
  const hotelRows = await db.select().from(schema.hotels);
  for (const h of hotelRows) {
    const seedMedia = SEED.hotelMedia[`${h.destId}|${h.name}`];
    if (seedMedia && seedMedia.length > 0 && parseMedia(h.mediaJson).length === 0) {
      await db.update(schema.hotels).set({ mediaJson: JSON.stringify(seedMedia) }).where(eq(schema.hotels.id, h.id));
    }
  }
  await setSetting(db, "media_seed_v1", new Date().toISOString());
}

// ---------------------------------------------------------------------------
// Fotos verificadas — onda 1 (16/12/2026): aplica as galerias coletadas
// (seed-fotos-onda1.ts: 23 casas da fila "Casa em destaque" + hospedagens,
// passeios e restaurantes do RN e dos destinos da fila) nas fichas que
// ainda estão sem mídia. Fill-only, como o applySeedMedia: edição do
// proprietário (inclusive limpar uma galeria) nunca é sobrescrita.
// Guardada pelo marcador "fotos_onda1_v1". Os registros são lidos do
// módulo da onda, NÃO do SEED.*Media, de propósito: o marcador
// media_seed_v1 já rodou em produção, então uma onda nova de mídia
// precisa da própria passagem — no banco fresco, o merge do seed.ts já
// leva as mesmas fotos nas linhas recém-inseridas e esta passagem
// encontra a mídia no lugar, só registrando o marcador.
// ---------------------------------------------------------------------------
async function applyFotosOnda1V1(db: Db): Promise<void> {
  const marker = await getSetting(db, "fotos_onda1_v1");
  if (marker) return;
  const hotelRows = await db.select().from(schema.hotels);
  for (const h of hotelRows) {
    const media = FOTOS_ONDA1_HOTEL_MEDIA[`${h.destId}|${h.name}`];
    if (media && media.length > 0 && parseMedia(h.mediaJson).length === 0) {
      await db.update(schema.hotels).set({ mediaJson: JSON.stringify(media) }).where(eq(schema.hotels.id, h.id));
    }
  }
  const tourRows = await db.select().from(schema.tours);
  for (const t of tourRows) {
    const media = FOTOS_ONDA1_TOUR_MEDIA[`${t.destId}|${t.name}`];
    if (media && media.length > 0 && parseMedia(t.mediaJson).length === 0) {
      await db.update(schema.tours).set({ mediaJson: JSON.stringify(media) }).where(eq(schema.tours.id, t.id));
    }
  }
  const estabRows = await db.select().from(schema.establishments);
  for (const e of estabRows) {
    const media = FOTOS_ONDA1_ESTAB_MEDIA[`${e.destId}|${e.name}`];
    if (media && media.length > 0 && parseMedia(e.mediaJson).length === 0) {
      await db.update(schema.establishments).set({ mediaJson: JSON.stringify(media) }).where(eq(schema.establishments.id, e.id));
    }
  }
  await setSetting(db, "fotos_onda1_v1", new Date().toISOString());
}

// ---------------------------------------------------------------------------
// Fotos verificadas — onda 2 (16/12/2026): continuação da onda 1 com os
// 114 itens que ficaram "não coletado", nova tentativa nas 5 casas da
// fila sem foto e retentativa nos pontos fracos (hotéis de Maracajaú,
// restaurantes de Barra do Cunhaú, Touros e Jericoacoara) — registros em
// seed-fotos-onda2.ts. Fill-only, como a onda 1: só grava mediaJson onde
// a ficha está sem mídia; edição do proprietário nunca é sobrescrita.
// Guardada pelo marcador "fotos_onda2_v1". Como na onda 1, os registros
// são lidos do módulo da onda, NÃO do SEED.*Media: no banco fresco o
// merge do seed.ts já leva as fotos nas linhas recém-inseridas e esta
// passagem encontra a mídia no lugar, só registrando o marcador.
// ---------------------------------------------------------------------------
async function applyFotosOnda2V1(db: Db): Promise<void> {
  const marker = await getSetting(db, "fotos_onda2_v1");
  if (marker) return;
  const hotelRows = await db.select().from(schema.hotels);
  for (const h of hotelRows) {
    const media = FOTOS_ONDA2_HOTEL_MEDIA[`${h.destId}|${h.name}`];
    if (media && media.length > 0 && parseMedia(h.mediaJson).length === 0) {
      await db.update(schema.hotels).set({ mediaJson: JSON.stringify(media) }).where(eq(schema.hotels.id, h.id));
    }
  }
  const tourRows = await db.select().from(schema.tours);
  for (const t of tourRows) {
    const media = FOTOS_ONDA2_TOUR_MEDIA[`${t.destId}|${t.name}`];
    if (media && media.length > 0 && parseMedia(t.mediaJson).length === 0) {
      await db.update(schema.tours).set({ mediaJson: JSON.stringify(media) }).where(eq(schema.tours.id, t.id));
    }
  }
  const estabRows = await db.select().from(schema.establishments);
  for (const e of estabRows) {
    const media = FOTOS_ONDA2_ESTAB_MEDIA[`${e.destId}|${e.name}`];
    if (media && media.length > 0 && parseMedia(e.mediaJson).length === 0) {
      await db.update(schema.establishments).set({ mediaJson: JSON.stringify(media) }).where(eq(schema.establishments.id, e.id));
    }
  }
  await setSetting(db, "fotos_onda2_v1", new Date().toISOString());
}

// ---------------------------------------------------------------------------
// Fotos — onda 3 (16/12/2026): Instagram oficial como fonte de ÚLTIMO
// RECURSO (direção do Adelci), só para fichas que seguiram sem foto nas
// ondas 1–2 por não terem fonte gravável melhor — registros em
// seed-fotos-onda3.ts (Île de Pipa e Casa de Taipa; a coleta dos demais
// grupos foi interrompida por 429 do conector e fica para a continuação
// desta onda). Fill-only, como as ondas 1–2. Guardada pelo marcador
// "fotos_onda3_v1". ⚠️ As URLs são do CDN do Instagram e EXPIRAM: a
// atualização mensal do catálogo precisa recapturá-las (a galeria do
// cliente pula foto que falha ao carregar, sem mostrar imagem quebrada).
// ---------------------------------------------------------------------------
async function applyFotosOnda3V1(db: Db): Promise<void> {
  const marker = await getSetting(db, "fotos_onda3_v1");
  if (marker) return;
  const hotelRows = await db.select().from(schema.hotels);
  for (const h of hotelRows) {
    const media = FOTOS_ONDA3_HOTEL_MEDIA[`${h.destId}|${h.name}`];
    if (media && media.length > 0 && parseMedia(h.mediaJson).length === 0) {
      await db.update(schema.hotels).set({ mediaJson: JSON.stringify(media) }).where(eq(schema.hotels.id, h.id));
    }
  }
  const tourRows = await db.select().from(schema.tours);
  for (const t of tourRows) {
    const media = FOTOS_ONDA3_TOUR_MEDIA[`${t.destId}|${t.name}`];
    if (media && media.length > 0 && parseMedia(t.mediaJson).length === 0) {
      await db.update(schema.tours).set({ mediaJson: JSON.stringify(media) }).where(eq(schema.tours.id, t.id));
    }
  }
  const estabRows = await db.select().from(schema.establishments);
  for (const e of estabRows) {
    const media = FOTOS_ONDA3_ESTAB_MEDIA[`${e.destId}|${e.name}`];
    if (media && media.length > 0 && parseMedia(e.mediaJson).length === 0) {
      await db.update(schema.establishments).set({ mediaJson: JSON.stringify(media) }).where(eq(schema.establishments.id, e.id));
    }
  }
  await setSetting(db, "fotos_onda3_v1", new Date().toISOString());
}

// ---------------------------------------------------------------------------
// Fotos — onda 4 (16/12/2026): Nordeste restante (CE, BA, PE, AL, SE, PB,
// PI e MA — 46 destinos), registros em seed-fotos-onda4.ts. Fontes: site
// oficial do estabelecimento/operador e Wikimedia Commons com licença
// livre; toda URL reverificada na consolidação (URLs http:// promovidas
// a https:// só quando a versão segura respondeu com a imagem). Fill-only,
// como as ondas 1–3. Guardada pelo marcador "fotos_onda4_v1".
// ---------------------------------------------------------------------------
async function applyFotosOnda4V1(db: Db): Promise<void> {
  const marker = await getSetting(db, "fotos_onda4_v1");
  if (marker) return;
  const hotelRows = await db.select().from(schema.hotels);
  for (const h of hotelRows) {
    const media = FOTOS_ONDA4_HOTEL_MEDIA[`${h.destId}|${h.name}`];
    if (media && media.length > 0 && parseMedia(h.mediaJson).length === 0) {
      await db.update(schema.hotels).set({ mediaJson: JSON.stringify(media) }).where(eq(schema.hotels.id, h.id));
    }
  }
  const tourRows = await db.select().from(schema.tours);
  for (const t of tourRows) {
    const media = FOTOS_ONDA4_TOUR_MEDIA[`${t.destId}|${t.name}`];
    if (media && media.length > 0 && parseMedia(t.mediaJson).length === 0) {
      await db.update(schema.tours).set({ mediaJson: JSON.stringify(media) }).where(eq(schema.tours.id, t.id));
    }
  }
  const estabRows = await db.select().from(schema.establishments);
  for (const e of estabRows) {
    const media = FOTOS_ONDA4_ESTAB_MEDIA[`${e.destId}|${e.name}`];
    if (media && media.length > 0 && parseMedia(e.mediaJson).length === 0) {
      await db.update(schema.establishments).set({ mediaJson: JSON.stringify(media) }).where(eq(schema.establishments.id, e.id));
    }
  }
  await setSetting(db, "fotos_onda4_v1", new Date().toISOString());
}

// ---------------------------------------------------------------------------
// Fotos — fila Réveillon, onda 1 (17/12/2026): as 3 primeiras fichas-lacuna
// da fila "Casa em destaque" do Réveillon — Hotel das Cataratas (Foz do
// Iguaçu, 5 fotos do site oficial Belmond), Pousada Belluno (Gramado, 5
// fotos do site oficial) e Hotel Guinza (Balneário Camboriú, 4 fotos do
// Instagram oficial @hotelguinza como último recurso: sem site próprio,
// motor oficial 403 e Wikimedia vazio) — registros em
// seed-fotos-reveillon1.ts. Fill-only, como as ondas 1–4. Guardada pelo
// marcador "fotos_reveillon1_v1". ⚠️ As URLs do Guinza são do CDN do
// Instagram e EXPIRAM (recapturadas na carga a partir dos permalinks): a
// atualização mensal do catálogo precisa recapturá-las.
// ---------------------------------------------------------------------------
async function applyFotosReveillon1V1(db: Db): Promise<void> {
  const marker = await getSetting(db, "fotos_reveillon1_v1");
  if (marker) return;
  const hotelRows = await db.select().from(schema.hotels);
  for (const h of hotelRows) {
    const media = FOTOS_REVEILLON1_HOTEL_MEDIA[`${h.destId}|${h.name}`];
    if (media && media.length > 0 && parseMedia(h.mediaJson).length === 0) {
      await db.update(schema.hotels).set({ mediaJson: JSON.stringify(media) }).where(eq(schema.hotels.id, h.id));
    }
  }
  const tourRows = await db.select().from(schema.tours);
  for (const t of tourRows) {
    const media = FOTOS_REVEILLON1_TOUR_MEDIA[`${t.destId}|${t.name}`];
    if (media && media.length > 0 && parseMedia(t.mediaJson).length === 0) {
      await db.update(schema.tours).set({ mediaJson: JSON.stringify(media) }).where(eq(schema.tours.id, t.id));
    }
  }
  const estabRows = await db.select().from(schema.establishments);
  for (const e of estabRows) {
    const media = FOTOS_REVEILLON1_ESTAB_MEDIA[`${e.destId}|${e.name}`];
    if (media && media.length > 0 && parseMedia(e.mediaJson).length === 0) {
      await db.update(schema.establishments).set({ mediaJson: JSON.stringify(media) }).where(eq(schema.establishments.id, e.id));
    }
  }
  await setSetting(db, "fotos_reveillon1_v1", new Date().toISOString());
}

// ---------------------------------------------------------------------------
// Fotos — onda 5A (18/12/2026): São Paulo (18 destinos), 187 fichas
// (96 hospedagens, 38 passeios, 53 estabelecimentos) e 805 fotos de
// site oficial (679) e Wikimedia Commons (126) — registros em
// seed-fotos-onda5a.ts. Fill-only, como as ondas 1–4 e a fila
// Réveillon. Guardada pelo marcador "fotos_onda5a_v1". Carga SÓ de
// mídia: nenhum outro campo é tocado, e as divergências de
// fechamento/renomeação da tabela de conferência ficam fora.
// ---------------------------------------------------------------------------
async function applyFotosOnda5aV1(db: Db): Promise<void> {
  const marker = await getSetting(db, "fotos_onda5a_v1");
  if (marker) return;
  const hotelRows = await db.select().from(schema.hotels);
  for (const h of hotelRows) {
    const media = FOTOS_ONDA5A_HOTEL_MEDIA[`${h.destId}|${h.name}`];
    if (media && media.length > 0 && parseMedia(h.mediaJson).length === 0) {
      await db.update(schema.hotels).set({ mediaJson: JSON.stringify(media) }).where(eq(schema.hotels.id, h.id));
    }
  }
  const tourRows = await db.select().from(schema.tours);
  for (const t of tourRows) {
    const media = FOTOS_ONDA5A_TOUR_MEDIA[`${t.destId}|${t.name}`];
    if (media && media.length > 0 && parseMedia(t.mediaJson).length === 0) {
      await db.update(schema.tours).set({ mediaJson: JSON.stringify(media) }).where(eq(schema.tours.id, t.id));
    }
  }
  const estabRows = await db.select().from(schema.establishments);
  for (const e of estabRows) {
    const media = FOTOS_ONDA5A_ESTAB_MEDIA[`${e.destId}|${e.name}`];
    if (media && media.length > 0 && parseMedia(e.mediaJson).length === 0) {
      await db.update(schema.establishments).set({ mediaJson: JSON.stringify(media) }).where(eq(schema.establishments.id, e.id));
    }
  }
  await setSetting(db, "fotos_onda5a_v1", new Date().toISOString());
}
// ---------------------------------------------------------------------------
// Fotos — onda 5B (18/12/2026): Rio de Janeiro e Espírito Santo (25 destinos), 306 fichas
// (157 hospedagens, 105 passeios, 44 estabelecimentos) e 1.297 fotos
// de site oficial (975) e Wikimedia Commons (322) — registros em
// seed-fotos-onda5b.ts. Fill-only, como as ondas 1–4, a fila
// Réveillon e a onda 5A. Guardada pelo marcador "fotos_onda5b_v1". Carga SÓ
// de mídia: nenhum outro campo é tocado, e as divergências da tabela
// de conferência ficam fora.
// ---------------------------------------------------------------------------
async function applyFotosOnda5bV1(db: Db): Promise<void> {
  const marker = await getSetting(db, "fotos_onda5b_v1");
  if (marker) return;
  const hotelRows = await db.select().from(schema.hotels);
  for (const h of hotelRows) {
    const media = FOTOS_ONDA5B_HOTEL_MEDIA[`${h.destId}|${h.name}`];
    if (media && media.length > 0 && parseMedia(h.mediaJson).length === 0) {
      await db.update(schema.hotels).set({ mediaJson: JSON.stringify(media) }).where(eq(schema.hotels.id, h.id));
    }
  }
  const tourRows = await db.select().from(schema.tours);
  for (const t of tourRows) {
    const media = FOTOS_ONDA5B_TOUR_MEDIA[`${t.destId}|${t.name}`];
    if (media && media.length > 0 && parseMedia(t.mediaJson).length === 0) {
      await db.update(schema.tours).set({ mediaJson: JSON.stringify(media) }).where(eq(schema.tours.id, t.id));
    }
  }
  const estabRows = await db.select().from(schema.establishments);
  for (const e of estabRows) {
    const media = FOTOS_ONDA5B_ESTAB_MEDIA[`${e.destId}|${e.name}`];
    if (media && media.length > 0 && parseMedia(e.mediaJson).length === 0) {
      await db.update(schema.establishments).set({ mediaJson: JSON.stringify(media) }).where(eq(schema.establishments.id, e.id));
    }
  }
  await setSetting(db, "fotos_onda5b_v1", new Date().toISOString());
}
// ---------------------------------------------------------------------------
// Fotos — onda 5C (18/12/2026): Minas Gerais (15 destinos), 209 fichas
// (87 hospedagens, 102 passeios, 20 estabelecimentos) e 907 fotos de
// site oficial (599) e Wikimedia Commons (308) — registros em
// seed-fotos-onda5c.ts. Fill-only, como as ondas 1–4, a fila
// Réveillon e a onda 5A. Guardada pelo marcador "fotos_onda5c_v1". Carga SÓ
// de mídia: nenhum outro campo é tocado, e as divergências da tabela
// de conferência ficam fora.
// ---------------------------------------------------------------------------
async function applyFotosOnda5cV1(db: Db): Promise<void> {
  const marker = await getSetting(db, "fotos_onda5c_v1");
  if (marker) return;
  const hotelRows = await db.select().from(schema.hotels);
  for (const h of hotelRows) {
    const media = FOTOS_ONDA5C_HOTEL_MEDIA[`${h.destId}|${h.name}`];
    if (media && media.length > 0 && parseMedia(h.mediaJson).length === 0) {
      await db.update(schema.hotels).set({ mediaJson: JSON.stringify(media) }).where(eq(schema.hotels.id, h.id));
    }
  }
  const tourRows = await db.select().from(schema.tours);
  for (const t of tourRows) {
    const media = FOTOS_ONDA5C_TOUR_MEDIA[`${t.destId}|${t.name}`];
    if (media && media.length > 0 && parseMedia(t.mediaJson).length === 0) {
      await db.update(schema.tours).set({ mediaJson: JSON.stringify(media) }).where(eq(schema.tours.id, t.id));
    }
  }
  const estabRows = await db.select().from(schema.establishments);
  for (const e of estabRows) {
    const media = FOTOS_ONDA5C_ESTAB_MEDIA[`${e.destId}|${e.name}`];
    if (media && media.length > 0 && parseMedia(e.mediaJson).length === 0) {
      await db.update(schema.establishments).set({ mediaJson: JSON.stringify(media) }).where(eq(schema.establishments.id, e.id));
    }
  }
  await setSetting(db, "fotos_onda5c_v1", new Date().toISOString());
}
// ---------------------------------------------------------------------------
// Fotos — onda 5D (18/12/2026): Paraná e Santa Catarina (28 destinos), 297 fichas
// (113 hospedagens, 135 passeios, 49 estabelecimentos) e 1.246 fotos
// de site oficial (848) e Wikimedia Commons (398) — registros em
// seed-fotos-onda5d.ts. Fill-only, como as ondas 1–4, a fila
// Réveillon e a onda 5A. Guardada pelo marcador "fotos_onda5d_v1". Carga SÓ
// de mídia: nenhum outro campo é tocado, e as divergências da tabela
// de conferência ficam fora.
// ---------------------------------------------------------------------------
async function applyFotosOnda5dV1(db: Db): Promise<void> {
  const marker = await getSetting(db, "fotos_onda5d_v1");
  if (marker) return;
  const hotelRows = await db.select().from(schema.hotels);
  for (const h of hotelRows) {
    const media = FOTOS_ONDA5D_HOTEL_MEDIA[`${h.destId}|${h.name}`];
    if (media && media.length > 0 && parseMedia(h.mediaJson).length === 0) {
      await db.update(schema.hotels).set({ mediaJson: JSON.stringify(media) }).where(eq(schema.hotels.id, h.id));
    }
  }
  const tourRows = await db.select().from(schema.tours);
  for (const t of tourRows) {
    const media = FOTOS_ONDA5D_TOUR_MEDIA[`${t.destId}|${t.name}`];
    if (media && media.length > 0 && parseMedia(t.mediaJson).length === 0) {
      await db.update(schema.tours).set({ mediaJson: JSON.stringify(media) }).where(eq(schema.tours.id, t.id));
    }
  }
  const estabRows = await db.select().from(schema.establishments);
  for (const e of estabRows) {
    const media = FOTOS_ONDA5D_ESTAB_MEDIA[`${e.destId}|${e.name}`];
    if (media && media.length > 0 && parseMedia(e.mediaJson).length === 0) {
      await db.update(schema.establishments).set({ mediaJson: JSON.stringify(media) }).where(eq(schema.establishments.id, e.id));
    }
  }
  await setSetting(db, "fotos_onda5d_v1", new Date().toISOString());
}
// ---------------------------------------------------------------------------
// Fotos — onda 5E (18/12/2026): Rio Grande do Sul (12 destinos), 176 fichas
// (75 hospedagens, 63 passeios, 38 estabelecimentos) e 746 fotos de
// site oficial (571) e Wikimedia Commons (175) — registros em
// seed-fotos-onda5e.ts. Fill-only, como as ondas 1–4, a fila
// Réveillon e a onda 5A. Guardada pelo marcador "fotos_onda5e_v1". Carga SÓ
// de mídia: nenhum outro campo é tocado, e as divergências da tabela
// de conferência ficam fora.
// ---------------------------------------------------------------------------
async function applyFotosOnda5eV1(db: Db): Promise<void> {
  const marker = await getSetting(db, "fotos_onda5e_v1");
  if (marker) return;
  const hotelRows = await db.select().from(schema.hotels);
  for (const h of hotelRows) {
    const media = FOTOS_ONDA5E_HOTEL_MEDIA[`${h.destId}|${h.name}`];
    if (media && media.length > 0 && parseMedia(h.mediaJson).length === 0) {
      await db.update(schema.hotels).set({ mediaJson: JSON.stringify(media) }).where(eq(schema.hotels.id, h.id));
    }
  }
  const tourRows = await db.select().from(schema.tours);
  for (const t of tourRows) {
    const media = FOTOS_ONDA5E_TOUR_MEDIA[`${t.destId}|${t.name}`];
    if (media && media.length > 0 && parseMedia(t.mediaJson).length === 0) {
      await db.update(schema.tours).set({ mediaJson: JSON.stringify(media) }).where(eq(schema.tours.id, t.id));
    }
  }
  const estabRows = await db.select().from(schema.establishments);
  for (const e of estabRows) {
    const media = FOTOS_ONDA5E_ESTAB_MEDIA[`${e.destId}|${e.name}`];
    if (media && media.length > 0 && parseMedia(e.mediaJson).length === 0) {
      await db.update(schema.establishments).set({ mediaJson: JSON.stringify(media) }).where(eq(schema.establishments.id, e.id));
    }
  }
  await setSetting(db, "fotos_onda5e_v1", new Date().toISOString());
}
// ---------------------------------------------------------------------------
// Correção das fotos — ondas 5B–5E (18/12/2026): registros em
// seed-fotos-onda5fix.ts (40 chaves). DIFERENTE das ondas (fill-only):
// esta passagem é CORRETIVA e restrita à lista — para cada chave do
// mapa ela SOBRESCREVE o mediaJson com o conjunto corrigido, inclusive
// com conjunto vazio nas 10 fichas em que toda a "foto" era gráfico de
// site (avatar de robô, banner de portal, peça promocional), que ficam
// sem foto. Inclui a Pousada Barlavento (anc), cuja mídia pré-existente
// de carga antiga (foto do Santuário de Anchieta, que não é da pousada)
// a fill-only da 5B não corrigia. Guardada pelo marcador
// "fotos_onda5_fix_v1". Carga SÓ de mídia: nenhum outro campo é tocado.
// ---------------------------------------------------------------------------
async function applyFotosOnda5FixV1(db: Db): Promise<void> {
  const marker = await getSetting(db, "fotos_onda5_fix_v1");
  if (marker) return;
  const hotelRows = await db.select().from(schema.hotels);
  for (const h of hotelRows) {
    const media = FOTOS_ONDA5FIX_MEDIA[`${h.destId}|hotel|${h.name}`];
    if (media) {
      await db.update(schema.hotels).set({ mediaJson: JSON.stringify(media) }).where(eq(schema.hotels.id, h.id));
    }
  }
  const tourRows = await db.select().from(schema.tours);
  for (const t of tourRows) {
    const media = FOTOS_ONDA5FIX_MEDIA[`${t.destId}|tour|${t.name}`];
    if (media) {
      await db.update(schema.tours).set({ mediaJson: JSON.stringify(media) }).where(eq(schema.tours.id, t.id));
    }
  }
  const estabRows = await db.select().from(schema.establishments);
  for (const e of estabRows) {
    const media = FOTOS_ONDA5FIX_MEDIA[`${e.destId}|estab|${e.name}`];
    if (media) {
      await db.update(schema.establishments).set({ mediaJson: JSON.stringify(media) }).where(eq(schema.establishments.id, e.id));
    }
  }
  await setSetting(db, "fotos_onda5_fix_v1", new Date().toISOString());
}
// ---------------------------------------------------------------------------
// Fotos — rodada complementar da onda 5B (18/12/2026): fichas que ficaram
// sem coleta de site oficial na primeira passagem (1 ficha, 1 foto) — registros em
// seed-fotos-onda5b2.ts. Fill-only, como as demais ondas. Guardada pelo
// marcador "fotos_onda5b2_v1". Carga SÓ de mídia: nenhum outro campo é
// tocado, e as divergências da tabela de conferência ficam fora.
// ---------------------------------------------------------------------------
async function applyFotosOnda5b2V1(db: Db): Promise<void> {
  const marker = await getSetting(db, "fotos_onda5b2_v1");
  if (marker) return;
  const hotelRows = await db.select().from(schema.hotels);
  for (const h of hotelRows) {
    const media = FOTOS_ONDA5B2_HOTEL_MEDIA[`${h.destId}|${h.name}`];
    if (media && media.length > 0 && parseMedia(h.mediaJson).length === 0) {
      await db.update(schema.hotels).set({ mediaJson: JSON.stringify(media) }).where(eq(schema.hotels.id, h.id));
    }
  }
  const tourRows = await db.select().from(schema.tours);
  for (const t of tourRows) {
    const media = FOTOS_ONDA5B2_TOUR_MEDIA[`${t.destId}|${t.name}`];
    if (media && media.length > 0 && parseMedia(t.mediaJson).length === 0) {
      await db.update(schema.tours).set({ mediaJson: JSON.stringify(media) }).where(eq(schema.tours.id, t.id));
    }
  }
  const estabRows = await db.select().from(schema.establishments);
  for (const e of estabRows) {
    const media = FOTOS_ONDA5B2_ESTAB_MEDIA[`${e.destId}|${e.name}`];
    if (media && media.length > 0 && parseMedia(e.mediaJson).length === 0) {
      await db.update(schema.establishments).set({ mediaJson: JSON.stringify(media) }).where(eq(schema.establishments.id, e.id));
    }
  }
  await setSetting(db, "fotos_onda5b2_v1", new Date().toISOString());
}
// ---------------------------------------------------------------------------
// Fotos — rodada complementar da onda 5C (18/12/2026): fichas que ficaram
// sem coleta de site oficial na primeira passagem (14 fichas, 46 fotos) — registros em
// seed-fotos-onda5c2.ts. Fill-only, como as demais ondas. Guardada pelo
// marcador "fotos_onda5c2_v1". Carga SÓ de mídia: nenhum outro campo é
// tocado, e as divergências da tabela de conferência ficam fora.
// ---------------------------------------------------------------------------
async function applyFotosOnda5c2V1(db: Db): Promise<void> {
  const marker = await getSetting(db, "fotos_onda5c2_v1");
  if (marker) return;
  const hotelRows = await db.select().from(schema.hotels);
  for (const h of hotelRows) {
    const media = FOTOS_ONDA5C2_HOTEL_MEDIA[`${h.destId}|${h.name}`];
    if (media && media.length > 0 && parseMedia(h.mediaJson).length === 0) {
      await db.update(schema.hotels).set({ mediaJson: JSON.stringify(media) }).where(eq(schema.hotels.id, h.id));
    }
  }
  const tourRows = await db.select().from(schema.tours);
  for (const t of tourRows) {
    const media = FOTOS_ONDA5C2_TOUR_MEDIA[`${t.destId}|${t.name}`];
    if (media && media.length > 0 && parseMedia(t.mediaJson).length === 0) {
      await db.update(schema.tours).set({ mediaJson: JSON.stringify(media) }).where(eq(schema.tours.id, t.id));
    }
  }
  const estabRows = await db.select().from(schema.establishments);
  for (const e of estabRows) {
    const media = FOTOS_ONDA5C2_ESTAB_MEDIA[`${e.destId}|${e.name}`];
    if (media && media.length > 0 && parseMedia(e.mediaJson).length === 0) {
      await db.update(schema.establishments).set({ mediaJson: JSON.stringify(media) }).where(eq(schema.establishments.id, e.id));
    }
  }
  await setSetting(db, "fotos_onda5c2_v1", new Date().toISOString());
}
// ---------------------------------------------------------------------------
// Fotos — rodada complementar da onda 5D (18/12/2026): fichas que ficaram
// sem coleta de site oficial na primeira passagem (17 fichas, 66 fotos) — registros em
// seed-fotos-onda5d2.ts. Fill-only, como as demais ondas. Guardada pelo
// marcador "fotos_onda5d2_v1". Carga SÓ de mídia: nenhum outro campo é
// tocado, e as divergências da tabela de conferência ficam fora.
// ---------------------------------------------------------------------------
async function applyFotosOnda5d2V1(db: Db): Promise<void> {
  const marker = await getSetting(db, "fotos_onda5d2_v1");
  if (marker) return;
  const hotelRows = await db.select().from(schema.hotels);
  for (const h of hotelRows) {
    const media = FOTOS_ONDA5D2_HOTEL_MEDIA[`${h.destId}|${h.name}`];
    if (media && media.length > 0 && parseMedia(h.mediaJson).length === 0) {
      await db.update(schema.hotels).set({ mediaJson: JSON.stringify(media) }).where(eq(schema.hotels.id, h.id));
    }
  }
  const tourRows = await db.select().from(schema.tours);
  for (const t of tourRows) {
    const media = FOTOS_ONDA5D2_TOUR_MEDIA[`${t.destId}|${t.name}`];
    if (media && media.length > 0 && parseMedia(t.mediaJson).length === 0) {
      await db.update(schema.tours).set({ mediaJson: JSON.stringify(media) }).where(eq(schema.tours.id, t.id));
    }
  }
  const estabRows = await db.select().from(schema.establishments);
  for (const e of estabRows) {
    const media = FOTOS_ONDA5D2_ESTAB_MEDIA[`${e.destId}|${e.name}`];
    if (media && media.length > 0 && parseMedia(e.mediaJson).length === 0) {
      await db.update(schema.establishments).set({ mediaJson: JSON.stringify(media) }).where(eq(schema.establishments.id, e.id));
    }
  }
  await setSetting(db, "fotos_onda5d2_v1", new Date().toISOString());
}
// ---------------------------------------------------------------------------
// Fotos — onda 6A (18/12/2026): Centro-Oeste — GO, MT, MS e DF
// (27 destinos), 221 fichas, 831 fotos — registros em
// seed-fotos-onda6a.ts. Fill-only, como as demais ondas. Guardada pelo
// marcador "fotos_onda6a_v1". Carga SÓ de mídia: nenhum outro campo é
// tocado, e as divergências da tabela de conferência ficam fora.
// ---------------------------------------------------------------------------
async function applyFotosOnda6aV1(db: Db): Promise<void> {
  const marker = await getSetting(db, "fotos_onda6a_v1");
  if (marker) return;
  const hotelRows = await db.select().from(schema.hotels);
  for (const h of hotelRows) {
    const media = FOTOS_ONDA6A_HOTEL_MEDIA[`${h.destId}|${h.name}`];
    if (media && media.length > 0 && parseMedia(h.mediaJson).length === 0) {
      await db.update(schema.hotels).set({ mediaJson: JSON.stringify(media) }).where(eq(schema.hotels.id, h.id));
    }
  }
  const tourRows = await db.select().from(schema.tours);
  for (const t of tourRows) {
    const media = FOTOS_ONDA6A_TOUR_MEDIA[`${t.destId}|${t.name}`];
    if (media && media.length > 0 && parseMedia(t.mediaJson).length === 0) {
      await db.update(schema.tours).set({ mediaJson: JSON.stringify(media) }).where(eq(schema.tours.id, t.id));
    }
  }
  const estabRows = await db.select().from(schema.establishments);
  for (const e of estabRows) {
    const media = FOTOS_ONDA6A_ESTAB_MEDIA[`${e.destId}|${e.name}`];
    if (media && media.length > 0 && parseMedia(e.mediaJson).length === 0) {
      await db.update(schema.establishments).set({ mediaJson: JSON.stringify(media) }).where(eq(schema.establishments.id, e.id));
    }
  }
  await setSetting(db, "fotos_onda6a_v1", new Date().toISOString());
}
// ---------------------------------------------------------------------------
// Fotos — onda 6B (18/12/2026): Norte — AC, AP, AM, PA, RO, RR e TO,
// 184 fichas, 631 fotos — registros em seed-fotos-onda6b.ts.
// Fill-only, como as demais ondas. Guardada pelo marcador
// "fotos_onda6b_v1". Carga SÓ de mídia: nenhum outro campo é tocado, e
// as divergências da tabela de conferência ficam fora.
// ---------------------------------------------------------------------------
async function applyFotosOnda6bV1(db: Db): Promise<void> {
  const marker = await getSetting(db, "fotos_onda6b_v1");
  if (marker) return;
  const hotelRows = await db.select().from(schema.hotels);
  for (const h of hotelRows) {
    const media = FOTOS_ONDA6B_HOTEL_MEDIA[`${h.destId}|${h.name}`];
    if (media && media.length > 0 && parseMedia(h.mediaJson).length === 0) {
      await db.update(schema.hotels).set({ mediaJson: JSON.stringify(media) }).where(eq(schema.hotels.id, h.id));
    }
  }
  const tourRows = await db.select().from(schema.tours);
  for (const t of tourRows) {
    const media = FOTOS_ONDA6B_TOUR_MEDIA[`${t.destId}|${t.name}`];
    if (media && media.length > 0 && parseMedia(t.mediaJson).length === 0) {
      await db.update(schema.tours).set({ mediaJson: JSON.stringify(media) }).where(eq(schema.tours.id, t.id));
    }
  }
  const estabRows = await db.select().from(schema.establishments);
  for (const e of estabRows) {
    const media = FOTOS_ONDA6B_ESTAB_MEDIA[`${e.destId}|${e.name}`];
    if (media && media.length > 0 && parseMedia(e.mediaJson).length === 0) {
      await db.update(schema.establishments).set({ mediaJson: JSON.stringify(media) }).where(eq(schema.establishments.id, e.id));
    }
  }
  await setSetting(db, "fotos_onda6b_v1", new Date().toISOString());
}
// ---------------------------------------------------------------------------
// Fotos — onda 7 (18/12/2026): Internacional — Argentina e Uruguai
// (21 destinos), 211 fichas, 767 fotos — registros em
// seed-fotos-onda7.ts. Fill-only, como as demais ondas. Guardada pelo
// marcador "fotos_onda7_v1". Carga SÓ de mídia: nenhum outro campo é
// tocado, e as divergências da tabela de conferência ficam fora.
// ---------------------------------------------------------------------------
async function applyFotosOnda7V1(db: Db): Promise<void> {
  const marker = await getSetting(db, "fotos_onda7_v1");
  if (marker) return;
  const hotelRows = await db.select().from(schema.hotels);
  for (const h of hotelRows) {
    const media = FOTOS_ONDA7_HOTEL_MEDIA[`${h.destId}|${h.name}`];
    if (media && media.length > 0 && parseMedia(h.mediaJson).length === 0) {
      await db.update(schema.hotels).set({ mediaJson: JSON.stringify(media) }).where(eq(schema.hotels.id, h.id));
    }
  }
  const tourRows = await db.select().from(schema.tours);
  for (const t of tourRows) {
    const media = FOTOS_ONDA7_TOUR_MEDIA[`${t.destId}|${t.name}`];
    if (media && media.length > 0 && parseMedia(t.mediaJson).length === 0) {
      await db.update(schema.tours).set({ mediaJson: JSON.stringify(media) }).where(eq(schema.tours.id, t.id));
    }
  }
  const estabRows = await db.select().from(schema.establishments);
  for (const e of estabRows) {
    const media = FOTOS_ONDA7_ESTAB_MEDIA[`${e.destId}|${e.name}`];
    if (media && media.length > 0 && parseMedia(e.mediaJson).length === 0) {
      await db.update(schema.establishments).set({ mediaJson: JSON.stringify(media) }).where(eq(schema.establishments.id, e.id));
    }
  }
  await setSetting(db, "fotos_onda7_v1", new Date().toISOString());
}
// ---------------------------------------------------------------------------
// Fotos — onda 8 (18/12/2026): sobras de todas as ondas — fichas
// brasileiras que ficaram sem foto nas ondas 1–5E, incl. retentativas
// das 5B–5E — 175 fichas, 532 fotos — registros em
// seed-fotos-onda8.ts. Fill-only, como as demais ondas. Guardada pelo
// marcador "fotos_onda8_v1". Carga SÓ de mídia: nenhum outro campo é
// tocado, e as divergências da tabela de conferência ficam fora. As 3
// fichas seguradas da onda (fotos em blogger.googleusercontent.com)
// NÃO estão no arquivo — decisão do proprietário.
// ---------------------------------------------------------------------------
async function applyFotosOnda8V1(db: Db): Promise<void> {
  const marker = await getSetting(db, "fotos_onda8_v1");
  if (marker) return;
  const hotelRows = await db.select().from(schema.hotels);
  for (const h of hotelRows) {
    const media = FOTOS_ONDA8_HOTEL_MEDIA[`${h.destId}|${h.name}`];
    if (media && media.length > 0 && parseMedia(h.mediaJson).length === 0) {
      await db.update(schema.hotels).set({ mediaJson: JSON.stringify(media) }).where(eq(schema.hotels.id, h.id));
    }
  }
  const tourRows = await db.select().from(schema.tours);
  for (const t of tourRows) {
    const media = FOTOS_ONDA8_TOUR_MEDIA[`${t.destId}|${t.name}`];
    if (media && media.length > 0 && parseMedia(t.mediaJson).length === 0) {
      await db.update(schema.tours).set({ mediaJson: JSON.stringify(media) }).where(eq(schema.tours.id, t.id));
    }
  }
  const estabRows = await db.select().from(schema.establishments);
  for (const e of estabRows) {
    const media = FOTOS_ONDA8_ESTAB_MEDIA[`${e.destId}|${e.name}`];
    if (media && media.length > 0 && parseMedia(e.mediaJson).length === 0) {
      await db.update(schema.establishments).set({ mediaJson: JSON.stringify(media) }).where(eq(schema.establishments.id, e.id));
    }
  }
  await setSetting(db, "fotos_onda8_v1", new Date().toISOString());
}
// ---------------------------------------------------------------------------
// Fotos — Essenza Hotel, Jericoacoara (23/12/2026): seleção curada de
// 9 fotos do site oficial (seed-fotos-essenza.ts), coleta pedida por
// Adelci — a ficha jer|Essenza Hotel tinha só 2 fotos. Diferente das
// ondas fill-only (que só preenchem ficha sem mídia), esta passagem
// SUBSTITUI a lista da ficha pela seleção curada, mas SOMENTE se ela
// tiver no máximo 2 fotos: galeria maior (edição manual do
// proprietário, carga futura) nunca é atropelada. Guardada pelo
// marcador "essenza_fotos_v1". Carga SÓ de mídia: nota, diária e
// contato não mudam. Fail-soft como o reparo do Jacaré: erro retorna
// SEM gravar o marcador (tenta de novo na próxima subida), sem nunca
// quebrar o seedCatalog.
// ---------------------------------------------------------------------------
async function applyEssenzaFotosV1(db: Db): Promise<{ done: boolean; filled: number }> {
  try {
    const marker = await getSetting(db, "essenza_fotos_v1");
    if (marker) return { done: false, filled: 0 };
    const media = ESSENZA_HOTEL_MEDIA["jer|Essenza Hotel"];
    let filled = 0;
    if (media && media.length > 0) {
      const rows = await db
        .select()
        .from(schema.hotels)
        .where(and(eq(schema.hotels.destId, "jer"), eq(schema.hotels.name, "Essenza Hotel")));
      for (const row of rows) {
        if (parseMedia(row.mediaJson).length <= 2) {
          await db.update(schema.hotels).set({ mediaJson: JSON.stringify(media) }).where(eq(schema.hotels.id, row.id));
          filled += 1;
        }
      }
    }
    await setSetting(db, "essenza_fotos_v1", `${new Date().toISOString()}|f:${filled}`);
    return { done: true, filled };
  } catch (err) {
    console.error("Falha na carga de fotos do Essenza Hotel:", err);
    return { done: false, filled: 0 };
  }
}
// ---------------------------------------------------------------------------
// Galerias de destinos — onda 8G (18/12/2026): galerias (destMedia)
// de 61 destinos brasileiros que estavam sem galeria, 201 fotos do
// Wikimedia Commons — registros em seed-fotos-onda8g.ts. Fill-only
// sobre destinations.mediaJson, no mesmo desenho da perna de
// destinos do applySeedMedia: preenche SÓ o destino cuja galeria
// está vazia, sem nunca sobrescrever edição do proprietário.
// Guardada pelo marcador "fotos_onda8g_v1". Carga SÓ de mídia de
// destino: nenhum outro campo é tocado.
// ---------------------------------------------------------------------------
async function applyFotosOnda8gV1(db: Db): Promise<void> {
  const marker = await getSetting(db, "fotos_onda8g_v1");
  if (marker) return;
  const destRows = await db.select().from(schema.destinations);
  for (const d of destRows) {
    const media = ONDA8G_DEST_MEDIA[d.id];
    if (media && media.length > 0 && parseMedia(d.mediaJson).length === 0) {
      await db.update(schema.destinations).set({ mediaJson: JSON.stringify(media) }).where(eq(schema.destinations.id, d.id));
    }
  }
  await setSetting(db, "fotos_onda8g_v1", new Date().toISOString());
}

// ---------------------------------------------------------------------------
// Galeria de destino — Florianópolis (19/12/2026): galeria (destMedia)
// do fln, que estava sem galeria porque SC_DEST_MEDIA é vazio em
// seed-sc.ts — 6 fotos do Wikimedia Commons, registros em
// seed-fotos-fln.ts. Fill-only sobre destinations.mediaJson, no mesmo
// desenho da onda 8G: preenche SÓ o destino cuja galeria está vazia,
// sem nunca sobrescrever edição do proprietário. Guardada pelo
// marcador "fotos_fln_v1". Carga SÓ de mídia do fln: nenhum outro
// destino ou campo é tocado.
// ---------------------------------------------------------------------------
async function applyFotosFlnV1(db: Db): Promise<void> {
  const marker = await getSetting(db, "fotos_fln_v1");
  if (marker) return;
  const destRows = await db.select().from(schema.destinations);
  for (const d of destRows) {
    const media = FLN_DEST_MEDIA[d.id];
    if (media && media.length > 0 && parseMedia(d.mediaJson).length === 0) {
      await db.update(schema.destinations).set({ mediaJson: JSON.stringify(media) }).where(eq(schema.destinations.id, d.id));
    }
  }
  await setSetting(db, "fotos_fln_v1", new Date().toISOString());
}

// ---------------------------------------------------------------------------
// Galerias de destino — demais destinos de SC (19/12/2026): galerias
// (destMedia) dos outros 14 destinos de SC, que seguiam sem galeria
// porque SC_DEST_MEDIA é vazio em seed-sc.ts — 6 fotos do Wikimedia
// Commons por destino (84 no total), registros em seed-fotos-sc.ts.
// Fill-only sobre destinations.mediaJson, no mesmo desenho da onda 8G
// e da passagem do fln: preenche SÓ o destino cuja galeria está vazia,
// sem nunca sobrescrever edição do proprietário. Guardada pelo
// marcador "fotos_sc_v1". Carga SÓ de mídia de destino: nenhum outro
// campo é tocado.
// ---------------------------------------------------------------------------
async function applyFotosScV1(db: Db): Promise<void> {
  const marker = await getSetting(db, "fotos_sc_v1");
  if (marker) return;
  const destRows = await db.select().from(schema.destinations);
  for (const d of destRows) {
    const media = SC_DEST_GALLERIES[d.id];
    if (media && media.length > 0 && parseMedia(d.mediaJson).length === 0) {
      await db.update(schema.destinations).set({ mediaJson: JSON.stringify(media) }).where(eq(schema.destinations.id, d.id));
    }
  }
  await setSetting(db, "fotos_sc_v1", new Date().toISOString());
}

// ---------------------------------------------------------------------------
// Coordenadas recoletadas — Santa Catarina (19/12/2026): 78 fichas de
// SC (65 hospedagens + 13 estabelecimentos) que entraram sem lat/lng
// na carga de 12/12/2026 e não apareciam na busca por raio ganham a
// coordenada real recoletada ficha a ficha (busca de lugares, nome e
// cidade conferidos — registros em seed-coords-sc.ts). Fill-only, no
// mesmo desenho do applyEstabCoords: só preenche a linha cuja lat/lon
// está nula; coordenada digitada pelo proprietário nunca é
// sobrescrita. Guardada pelo marcador "coords_sc_v1". Nenhum outro
// campo é tocado. (Rodada parcial: o provedor de busca impôs rate
// limit no meio da coleta — as fichas não verificadas seguem sem
// coordenada até a rodada complementar.)
// ---------------------------------------------------------------------------
async function applyCoordsScV1(db: Db): Promise<void> {
  const marker = await getSetting(db, "coords_sc_v1");
  if (marker) return;
  for (const h of await db.select().from(schema.hotels)) {
    if (h.lat !== null && h.lon !== null) continue;
    const coords = SC_HOTEL_COORDS[`${h.destId}|${h.name}`];
    if (!coords) continue;
    await db
      .update(schema.hotels)
      .set({ lat: coords.lat, lon: coords.lon })
      .where(eq(schema.hotels.id, h.id));
  }
  for (const e of await db.select().from(schema.establishments)) {
    if (e.lat !== null && e.lon !== null) continue;
    const coords = SC_ESTAB_COORDS[`${e.destId}|${e.name}`];
    if (!coords) continue;
    await db
      .update(schema.establishments)
      .set({ lat: coords.lat, lon: coords.lon })
      .where(eq(schema.establishments.id, e.id));
  }
  await setSetting(db, "coords_sc_v1", new Date().toISOString());
}

// ---------------------------------------------------------------------------
// Sincronização ÚNICA dos insumos do modelo nos destinos (decisão do
// proprietário, 12/12/2026). Os carregadores estaduais são insert-only
// (ON CONFLICT DO NOTHING): uma ficha corrigida no SEED nunca atualizava a
// linha já gravada no banco. Foi assim que a produção ficou com a linha
// legada de Gramado (insumos antigos, Nota do Destino 7,8 no ar contra 8,0
// da ficha) e com o pop errado de Maceió (4,0 gravado; a auditoria IBGE de
// 12/12/2026 mediu a RM real em ~1,35 mi e a ficha foi corrigida para 1,3).
//
// Esta etapa roda UMA vez, guardada pelo marcador "dest_inputs_sync_v2"
// em settings: na primeira subida sem o marcador, ela atualiza SOMENTE as
// colunas de insumo do modelo (pop, desloc, nota, fit_json) das linhas de
// destinations que já existem, a partir das fichas do SEED, grava o
// marcador e nunca repete. Nenhuma outra tabela e nenhum outro campo são
// tocados — nome, coordenadas, preços-base, estrada, snapshot e mídia das
// linhas ficam exatamente como estão. Destinos do SEED que ainda não
// estão no banco NÃO são inseridos aqui (inserção é papel dos
// carregadores); linhas do banco sem ficha no SEED são ignoradas.
//
// Marcador v2 (12/12/2026): a v1 pode ter sido consumida por um deploy
// intermediário que subiu o código da sincronização ANTES das fichas
// corrigidas (pop) — nesse caso a passagem única rodou com os insumos
// antigos e gravou a v1. A v2 garante uma nova passagem única, já com as
// fichas corrigidas, e depois nunca repete.
const DEST_INPUTS_SYNC_KEY = "dest_inputs_sync_v2";

export async function syncDestInputs(db: Db): Promise<{ synced: boolean; updated: number }> {
  const done = await getSetting(db, DEST_INPUTS_SYNC_KEY);
  if (done) return { synced: false, updated: 0 };
  const existing = await db.select({ id: schema.destinations.id }).from(schema.destinations);
  const existingIds = new Set(existing.map((r) => r.id));
  let updated = 0;
  for (const d of SEED.destinations) {
    if (!existingIds.has(d.id)) continue;
    await db
      .update(schema.destinations)
      .set({
        pop: d.pop ?? null,
        desloc: d.desloc ?? null,
        nota: d.nota ?? null,
        fitJson: d.fit ? JSON.stringify(d.fit) : null,
      })
      .where(eq(schema.destinations.id, d.id));
    updated += 1;
  }
  await setSetting(db, DEST_INPUTS_SYNC_KEY, new Date().toISOString());
  return { synced: true, updated };
}

// ---------------------------------------------------------------------------
// Correção ÚNICA de dado — Restaurante Recanto do Farol (Touros) "em
// coleta" (decisão do proprietário, 13/12/2026). A recoleta de notas do
// Places de 12/12/2026 casou essa ficha com o homônimo de Itapoá/SC e
// gravou na linha dela a reputação DE OUTRA CASA: rExt 4,7/5, 1.304
// avaliações, a fonte do Places e o placesId catarinense — e foi esse
// placesId que fez o piloto de fotos exibir a foto da casa errada. A
// casa NÃO foi localizada em Touros no Google (a própria ficha já trazia
// a ressalva desde 11/12/2026) e o proprietário decidiu MANTER a ficha,
// mas SEM nota e SEM foto, até ele indicar onde ela fica.
//
// Guardada pelo marcador "recanto_farol_coleta_v1" em settings: roda uma
// vez, localiza a linha pela chave natural (destId + nome — o padrão de
// todas as correções pontuais deste arquivo; o id serial de produção
// não é derivável do seed), limpa TODO o pacote gravado pela recoleta
// (rExt, nAval, fonteNota, placesId e o priceLevel, que veio do mesmo
// casamento errado e alimenta o sinal de perfil) e grava o marcador com
// o id numérico resolvido, para rastreabilidade. Com rExt nulo, a nota
// pública da casa passa a ser "em coleta" — o comportamento já
// existente para casa sem reputação — e ela sai do topo da lista de
// Touros. A ficha e os demais dados NÃO são tocados; o seed também foi
// limpo (rExt/nAval nulos na ficha) para um banco novo já nascer certo.
// O bloqueio de foto é permanente e vive em PHOTO_BLOCKED_ESTAB_KEYS
// (ver resolvePlacePhoto): sem ele, a busca textual por nome poderia
// recasar o homônimo de Itapoá e a foto errada voltaria.
const RECANTO_FAROL_COLETA_KEY = "recanto_farol_coleta_v1";

async function fixRecantoFarolColeta(db: Db): Promise<{ fixed: boolean; ids: number[] }> {
  const done = await getSetting(db, RECANTO_FAROL_COLETA_KEY);
  if (done) return { fixed: false, ids: [] };
  const rows = await db
    .select()
    .from(schema.establishments)
    .where(
      and(
        eq(schema.establishments.destId, "tou"),
        eq(schema.establishments.name, "Restaurante Recanto do Farol"),
      ),
    );
  for (const row of rows) {
    await db
      .update(schema.establishments)
      .set({ rExt: null, nAval: null, fonteNota: null, placesId: null, priceLevel: null })
      .where(eq(schema.establishments.id, row.id));
  }
  const ids = rows.map((r) => r.id);
  await setSetting(db, RECANTO_FAROL_COLETA_KEY, `${new Date().toISOString()}|ids:${ids.join(",")}`);
  return { fixed: ids.length > 0, ids };
}

// ---------------------------------------------------------------------------
// Correção ÚNICA de dado — passeios da região de Touros vendidos direto
// pela Pousada Bugaendrus (decisão do proprietário, 13/12/2026). As quatro
// fichas abaixo apontavam para AGÊNCIAS intermediárias como canal de
// venda: o buggy e o mergulho de Perobas para a Touros Transfer (Júlio
// César) e os dois passeios de Maracajaú para o Parrachos Praia Clube.
// O proprietário decidiu que quem vende é a POUSADA BUGAENDRUS — ficha,
// voucher (AXIS-BUGAENDRUS) e contato (WhatsApp (84) 98804-6596) no nome
// dela; nos bastidores, a pousada trata direto com quem opera (bugueiro,
// dono da lancha, pessoal do transfer), sem agência no meio.
//
// Guardada pelo marcador "buga_tours_contact_v1" em settings: roda uma
// vez, localiza cada linha pela chave natural (destId + nome ATUAL no
// banco) e copia da ficha do SEED já corrigida todos os campos de venda
// e de texto (nome, tipo, descrição, preço, duração, saída, inclui,
// operadora, site, whats, tel, voucher, pq, fonte/fonteUrl) — os fatos
// do passeio e a mídia da linha NÃO são tocados. A ficha do buggy muda
// também de nome: sai o roteiro único da agência e entra a oferta
// genérica "Passeios de buggy pela região de Touros" (destaque para o
// pôr do sol em Tourinhos; outros roteiros a consultar; preço sob
// consulta). O seed já nasce com as fichas novas, então num banco fresco
// a passagem só registra o marcador (o nome antigo do buggy nem existe
// para casar, e as demais fichas recebem os mesmos valores que já têm).
const BUGA_TOURS_CONTACT_KEY = "buga_tours_contact_v1";

const BUGA_TOURS_FIXES: { destId: string; matchName: string; seedName: string }[] = [
  {
    destId: "tou",
    matchName: "Passeio de buggy pelo litoral norte (Farol do Calcanhar a Tourinhos)",
    seedName: "Passeios de buggy pela região de Touros",
  },
  {
    destId: "tou",
    matchName: "Mergulho nos parrachos de Perobas (saída de Touros)",
    seedName: "Mergulho nos parrachos de Perobas (saída de Touros)",
  },
  {
    destId: "mar",
    matchName: "Catamarã + mergulho livre nos Parrachos de Maracajaú",
    seedName: "Catamarã + mergulho livre nos Parrachos de Maracajaú",
  },
  {
    destId: "nat",
    matchName: "Bate-volta aos Parrachos de Maracajaú (com transfer de Natal)",
    seedName: "Bate-volta aos Parrachos de Maracajaú (com transfer de Natal)",
  },
];

async function fixBugaendrusToursContact(db: Db): Promise<{ fixed: boolean; ids: number[] }> {
  const done = await getSetting(db, BUGA_TOURS_CONTACT_KEY);
  if (done) return { fixed: false, ids: [] };
  const ids: number[] = [];
  for (const fix of BUGA_TOURS_FIXES) {
    const seedTour = (SEED.tours[fix.destId] ?? []).find((t) => t.nome === fix.seedName);
    if (!seedTour) continue;
    const rows = await db
      .select()
      .from(schema.tours)
      .where(and(eq(schema.tours.destId, fix.destId), eq(schema.tours.name, fix.matchName)));
    const patch = seedTourRow(fix.destId, seedTour);
    for (const row of rows) {
      await db
        .update(schema.tours)
        .set({
          name: patch.name,
          tipo: patch.tipo,
          descricao: patch.descricao,
          preco: patch.preco,
          precoTipo: patch.precoTipo,
          duracao: patch.duracao,
          horarioSaida: patch.horarioSaida,
          inclui: patch.inclui,
          operadora: patch.operadora,
          site: patch.site,
          whats: patch.whats,
          tel: patch.tel,
          voucher: patch.voucher,
          pq: patch.pq,
          fonte: patch.fonte,
          fonteUrl: patch.fonteUrl,
        })
        .where(eq(schema.tours.id, row.id));
      ids.push(row.id);
    }
  }
  await setSetting(db, BUGA_TOURS_CONTACT_KEY, `${new Date().toISOString()}|ids:${ids.join(",")}`);
  return { fixed: ids.length > 0, ids };
}

// ---------------------------------------------------------------------------
// Correção ÚNICA de dado — remoção das menções a PARCELAMENTO dos textos
// das fichas (correção do proprietário, 13/12/2026). A Axis Viaje não
// vende nem financia nada: cada parte da viagem é paga direto a cada
// estabelecimento, nas condições dele. Os textos de coleta de algumas
// fichas citavam as condições de parcelamento PUBLICADAS pelas
// operadoras ("ou 6× R$ 25", "10x de R$ 877,09 no cartão",
// "parcelamento em até 6×") — verdade da fonte, mas lidos no cartão do
// app viram promessa de pagamento da Axis. As cláusulas saem; os preços
// à vista (PIX/dinheiro) ficam, intactos. Os seeds já nascem corrigidos;
// esta passagem limpa as linhas que a produção já tinha (os loaders são
// INSERT-only e nunca reescrevem texto de ficha existente).
// Guardada pelo marcador "installment_texts_v1" em settings.
const INSTALLMENT_TEXTS_KEY = "installment_texts_v1";

const INSTALLMENT_FIXES: {
  table: "tours" | "hotels";
  name: string;
  field: "fonte" | "inclui" | "pq";
  from: string;
  to: string;
}[] = [
  {
    table: "tours",
    name: "Circuito Canárias (lancha rápida privativa)",
    field: "fonte",
    from: "5 pessoas R$ 715 à vista (ou 6× R$ 137)",
    to: "5 pessoas R$ 715 à vista",
  },
  {
    table: "tours",
    name: "Passeio dos Cavalos-Marinhos (charrete + canoa pelo mangue)",
    field: "fonte",
    from: "Compartilhado R$ 129/pessoa (ou 6× R$ 25); privativo R$ 200/veículo (ou 6× R$ 39)",
    to: "Compartilhado R$ 129/pessoa; privativo R$ 200/veículo",
  },
  {
    table: "tours",
    name: "Revoada dos Guarás saindo de Barra Grande (com transfer ao Porto dos Tatus)",
    field: "fonte",
    from: "R$ 365/pessoa (ou 6× R$ 70)",
    to: "R$ 365/pessoa",
  },
  {
    table: "tours",
    name: "Passeio Litoral Leste — Portinho, Atalaia, Coqueiro, Árvore Penteada, Maramar e Macapá",
    field: "fonte",
    from: "Compartilhado R$ 140/pessoa (ou 6× R$ 27)",
    to: "Compartilhado R$ 140/pessoa",
  },
  {
    table: "tours",
    name: "Expedição Monte Roraima — 10 dias (formato padrão)",
    field: "inclui",
    from: "a partir de R$ 7.450 no PIX (10x de R$ 877,09 no cartão = R$ 8.770,90) — a ficha usa este primeiro valor",
    to: "a partir de R$ 7.450 no PIX — a ficha usa este primeiro valor",
  },
  {
    table: "tours",
    name: "Expedição Monte Roraima — 12 dias (formato longo, Lago Gladys)",
    field: "inclui",
    from: "a partir de R$ 8.300 no PIX (10x de R$ 977,17 no cartão) — a ficha usa este primeiro valor",
    to: "a partir de R$ 8.300 no PIX — a ficha usa este primeiro valor",
  },
  {
    table: "hotels",
    name: "Hotel Pantanal Mato Grosso",
    field: "pq",
    from: "(barco/cavalo/safári fotográfico sob consulta), com parcelamento em até 6× — PACOTE, não diária seca.",
    to: "(barco/cavalo/safári fotográfico sob consulta) — PACOTE, não diária seca.",
  },
];

async function fixInstallmentTexts(db: Db): Promise<{ fixed: boolean; ids: number[] }> {
  const done = await getSetting(db, INSTALLMENT_TEXTS_KEY);
  if (done) return { fixed: false, ids: [] };
  const ids: number[] = [];
  for (const fix of INSTALLMENT_FIXES) {
    if (fix.table === "tours") {
      const rows = await db.select().from(schema.tours).where(eq(schema.tours.name, fix.name));
      for (const row of rows) {
        const current = fix.field === "fonte" ? row.fonte : row.inclui;
        if (!current || !current.includes(fix.from)) continue;
        const next = current.replace(fix.from, fix.to);
        await db
          .update(schema.tours)
          .set(fix.field === "fonte" ? { fonte: next } : { inclui: next })
          .where(eq(schema.tours.id, row.id));
        ids.push(row.id);
      }
    } else {
      const rows = await db.select().from(schema.hotels).where(eq(schema.hotels.name, fix.name));
      for (const row of rows) {
        if (!row.pq || !row.pq.includes(fix.from)) continue;
        await db
          .update(schema.hotels)
          .set({ pq: row.pq.replace(fix.from, fix.to) })
          .where(eq(schema.hotels.id, row.id));
        ids.push(row.id);
      }
    }
  }
  await setSetting(db, INSTALLMENT_TEXTS_KEY, `${new Date().toISOString()}|ids:${ids.join(",")}`);
  return { fixed: ids.length > 0, ids };
}

// ---------------------------------------------------------------------------
// Correção ÚNICA de dado — a régua de PARCERIA da Nota AXIS (decisão do
// proprietário, 14/12/2026): parceiro de verdade é SÓ a Bugaendrus —
// Pousada Bugaendrus (hospedagem) e Restaurante da Pousada Bugaendrus.
// "Não existe mais parceiro": o Restaurante Joais do Nordeste e o
// Restaurante da Pousada Ilha do Vento, que estavam marcados
// parceiro: true nas fichas, voltam a 0. O voucher NÃO muda: ele entra
// para TODOS os estabelecimentos (estatística de reservas), sem virar
// parceria. Os seeds já nascem corrigidos; esta passagem acerta as
// linhas que a produção já tem (os loaders são INSERT-only). A coluna
// hotels.parceiro é criada pelo ensureTables (db.ts) antes desta
// passagem rodar. Guardada pelo marcador "parceiro_bugaendrus_v1".
const PARCEIRO_BUGAENDRUS_KEY = "parceiro_bugaendrus_v1";

async function fixParceiroBugaendrus(db: Db): Promise<{ fixed: boolean; ids: number[] }> {
  const done = await getSetting(db, PARCEIRO_BUGAENDRUS_KEY);
  if (done) return { fixed: false, ids: [] };
  const ids: number[] = [];
  const hotelRows = await db
    .select()
    .from(schema.hotels)
    .where(eq(schema.hotels.name, "Pousada Bugaendrus"));
  for (const row of hotelRows) {
    if (row.parceiro === 1) continue;
    await db.update(schema.hotels).set({ parceiro: 1 }).where(eq(schema.hotels.id, row.id));
    ids.push(row.id);
  }
  const restRows = await db
    .select()
    .from(schema.establishments)
    .where(eq(schema.establishments.name, "Restaurante da Pousada Bugaendrus"));
  for (const row of restRows) {
    if (row.parceiro === 1) continue;
    await db.update(schema.establishments).set({ parceiro: 1 }).where(eq(schema.establishments.id, row.id));
    ids.push(row.id);
  }
  for (const name of ["Restaurante Joais do Nordeste", "Restaurante da Pousada Ilha do Vento"]) {
    const rows = await db
      .select()
      .from(schema.establishments)
      .where(eq(schema.establishments.name, name));
    for (const row of rows) {
      if (row.parceiro === 0) continue;
      await db.update(schema.establishments).set({ parceiro: 0 }).where(eq(schema.establishments.id, row.id));
      ids.push(row.id);
    }
  }
  await setSetting(db, PARCEIRO_BUGAENDRUS_KEY, `${new Date().toISOString()}|ids:${ids.join(",")}`);
  return { fixed: ids.length > 0, ids };
}

// ---------------------------------------------------------------------------
// Correção ÚNICA de dado — a diária "a partir de" da Pousada Bugaendrus
// (decisão do proprietário, 17/12/2026). A ficha exibia R$ 582, valor que
// NÃO corresponde a nenhuma tarifa vigente da casa: o piso real publicado
// no motor oficial de reservas (HBook, hbook.hsystem.com.br — o mesmo
// canal do campo `reserva` da ficha; coleta de 17/12/2026) é R$ 390 —
// Duplo Comum, dia de semana (dom–ter, jan/2027), tarifa Não
// Reembolsável. Levantamento completo das 10 categorias × 3 períodos em
// ~/workspace/bugaendrus/tarifas-motor-hbook-2026-12-17.md. O seed já
// nasce corrigido (diaria: 390); esta passagem acerta a linha que a
// produção já tem (os loaders são INSERT-only). Só mexe na linha cuja
// diária ainda é o valor errado (582): qualquer outro valor é tratado
// como edição posterior do proprietário e NÃO é tocado. Escopo medido
// antes de subir: a faixa (priceBand) não muda — 582 e 390 são
// Intermediário (250–600) —, a mediana da faixa Intermediário de Touros
// continua R$ 340 (Vila Farol) com ou sem a correção e a mediana geral
// do destino continua R$ 325; logo Nota AXIS/Mercado e os totais de
// pesquisa NÃO mudam — só a exibição do "a partir de" da ficha.
// Guardada pelo marcador "bugaendrus_diaria_v1" em settings.
const BUGAENDRUS_DIARIA_KEY = "bugaendrus_diaria_v1";

async function fixBugaendrusDiariaV1(db: Db): Promise<{ fixed: boolean; ids: number[] }> {
  const done = await getSetting(db, BUGAENDRUS_DIARIA_KEY);
  if (done) return { fixed: false, ids: [] };
  const ids: number[] = [];
  const rows = await db
    .select()
    .from(schema.hotels)
    .where(and(eq(schema.hotels.destId, "tou"), eq(schema.hotels.name, "Pousada Bugaendrus")));
  for (const row of rows) {
    if (row.diaria !== 582) continue;
    await db.update(schema.hotels).set({ diaria: 390 }).where(eq(schema.hotels.id, row.id));
    ids.push(row.id);
  }
  await setSetting(db, BUGAENDRUS_DIARIA_KEY, `${new Date().toISOString()}|ids:${ids.join(",")}`);
  return { fixed: ids.length > 0, ids };
}

// ---------------------------------------------------------------------------
// Correção ÚNICA de dado — a diária "a partir de" da Pousada Belluno
// (Gramado/RS), na mesma rodada da foto da ficha (fila Réveillon, onda 1,
// 17/12/2026). A ficha exibia R$ 308, valor de GUIA (Melhores Destinos),
// não do canal oficial: o piso real do calendário publicado no motor
// oficial de reservas da casa (Bukly, linkado no site oficial
// pousadabelluno.com.br; leitura de 17/12/2026) é R$ 364 — menor diária
// do calendário 28/12/2026–03/09/2027, em 01/02/2027 (na semana do
// Réveillon, 28/12/2026 sai a R$ 945; pico de R$ 1.330 em 01/01/2027).
// O seed já nasce corrigido (diaria: 364 e pq novo em seed-rs.ts); esta
// passagem acerta a linha que a produção já tem (os loaders são
// INSERT-only). Só mexe na linha cuja diária ainda é o valor errado
// (308): qualquer outro valor é tratado como edição posterior do
// proprietário e NÃO é tocado. Escopo medido antes de subir: a faixa
// (priceBand) não muda — 308 e 364 são Intermediário (250–600) —, mas a
// mediana da faixa Intermediário de Gramado se move de R$ 340 para
// R$ 353,50 (a Belluno é uma das 8 diárias publicadas da faixa), então
// os totais de pesquisa de Gramado nessa faixa sobem ~4% — consequência
// direta e assumida de trocar o valor de guia pelo piso oficial. Nota
// AXIS/Mercado e Nota do Destino NÃO mudam (não dependem da diária).
// Guardada pelo marcador "belluno_diaria_v1" em settings.
const BELLUNO_DIARIA_KEY = "belluno_diaria_v1";
const BELLUNO_PQ =
  "Diária 'a partir de' R$ 364 — piso do calendário publicado no motor oficial de reservas (Bukly, linkado no site oficial; leitura de 17/12/2026: menor diária do calendário 28/12/2026–03/09/2027, em 01/02/2027). O valor anterior (R$ 308) era 'a partir de' de guia (Melhores Destinos). Dezembro/Natal Luz é pico: 28/12/2026 sai a R$ 945 no motor. Contatos e coordenadas não capturados (rodada Places pendente).";

async function fixBellunoDiariaV1(db: Db): Promise<{ fixed: boolean; ids: number[] }> {
  const done = await getSetting(db, BELLUNO_DIARIA_KEY);
  if (done) return { fixed: false, ids: [] };
  const ids: number[] = [];
  const rows = await db
    .select()
    .from(schema.hotels)
    .where(and(eq(schema.hotels.destId, "gra"), eq(schema.hotels.name, "Pousada Belluno")));
  for (const row of rows) {
    if (row.diaria !== 308) continue;
    await db.update(schema.hotels).set({ diaria: 364, pq: BELLUNO_PQ }).where(eq(schema.hotels.id, row.id));
    ids.push(row.id);
  }
  await setSetting(db, BELLUNO_DIARIA_KEY, `${new Date().toISOString()}|ids:${ids.join(",")}`);
  return { fixed: ids.length > 0, ids };
}

// Correção ÚNICA de dado — diária e WhatsApp do Nanii Hotel (São Miguel
// do Gostoso/RN), aprovada por Adelci em 21/12/2026. A ficha exibia
// R$ 659, "a partir de" do Trivago sem data fixa; o piso real do motor
// oficial da casa (Omnibees, linkado em naniihotel.com.br; leitura de
// 21/12/2026) é R$ 1.120,36 — Suíte KAI Vista Jardim, não reembolsável,
// 2 hóspedes, impostos não inclusos. O WhatsApp (84) 98150-5459 está
// confirmado no site oficial (a divergência sem o 9 era só da exibição
// do motor), então o canal direto entra ativo. O seed já nasce corrigido
// (seed-rn-exp.ts); esta passagem acerta a linha que a produção já tem
// (loaders INSERT-only). Só mexe na linha cuja diária ainda é 659.
// Escopo medido nas seeds antes de subir: a faixa não muda (659 e 1.120
// são Premium, acima de R$ 600); a mediana Premium de Gostoso se move de
// R$ 776 para R$ 862 (6 diárias publicadas na faixa), então os totais de
// pesquisa Premium do destino sobem ~11% — consequência direta de trocar
// o valor de agregador pelo piso oficial. Notas não dependem da diária.
// Guardada pelo marcador "nanii_diaria_whats_v1" em settings.
const NANII_DIARIA_KEY = "nanii_diaria_whats_v1";
const NANII_PQ =
  "Diária 'a partir de' R$ 1.120 — piso do motor oficial de reservas da casa (Omnibees, linkado no site oficial; leitura de 21/12/2026: Suíte KAI Vista Jardim, tarifa não reembolsável R$ 1.120,36/noite para 2 hóspedes, impostos e taxas não inclusos). O valor anterior (R$ 659) era 'a partir de' do Trivago, sem data fixa. WhatsApp (84) 98150-5459 confirmado no site oficial (21/12/2026) — a divergência sem o 9 era só da exibição do motor.";

async function fixNaniiDiariaWhatsV1(db: Db): Promise<{ fixed: boolean; ids: number[] }> {
  const done = await getSetting(db, NANII_DIARIA_KEY);
  if (done) return { fixed: false, ids: [] };
  const ids: number[] = [];
  const rows = await db
    .select()
    .from(schema.hotels)
    .where(and(eq(schema.hotels.destId, "gos"), eq(schema.hotels.name, "Nanii Hotel")));
  for (const row of rows) {
    if (row.diaria !== 659) continue;
    await db
      .update(schema.hotels)
      .set({ diaria: 1120, whats: "5584981505459", pq: NANII_PQ })
      .where(eq(schema.hotels.id, row.id));
    ids.push(row.id);
  }
  await setSetting(db, NANII_DIARIA_KEY, `${new Date().toISOString()}|ids:${ids.join(",")}`);
  return { fixed: ids.length > 0, ids };
}

// Correção ÚNICA de dado — IDs da carga da Argentina (13/12/2026). A
// carga original (argentina_v1) usou os ids "bar" (Bariloche), "cor"
// (Córdoba) e "sal" (Salta), que JÁ eram Barra dos Coqueiros/SE,
// Corumbá/MS e Salinópolis/PA. Como os loaders são INSERT-only, os três
// destinos argentinos nunca foram criados e as fichas deles foram
// inseridas DENTRO dos destinos brasileiros. Os seeds já nascem com os
// ids corrigidos ("brc", "cba", "sla"); esta passagem, guardada pelo
// marcador "argentina_ids_fix_v1":
//   (a) APAGA, de cada destino brasileiro poluído, só as fichas cujos
//       nomes batem EXATAMENTE (pela identidade de nome do catálogo, a
//       normalização dos loaders) com as fichas que seed-ar.ts atribui
//       ao destino argentino correspondente — as listas de nomes são
//       DERIVADAS dos dados do seed em tempo de execução, nunca
//       digitadas à mão; as fichas próprias dos destinos brasileiros
//       não são tocadas (não há nenhuma sobreposição de nomes entre os
//       dois conjuntos — conferido na construção da correção);
//   (b) cria os três destinos argentinos sob os ids novos, com o
//       conjunto completo de fichas, pelo mesmo caminho de inserção da
//       carga (insertArgentinaDestinations).
// Idempotente: numa base já corrigida (ou fresca, sem poluição) nada é
// apagado e a inserção é integralmente pulada pelo dedupe.
// Canais de reserva direta verificados (frente 1 do mapa × fila,
// aprovado por Adelci em 14/12/2026): cada URL foi copiada do botão de
// reserva do SITE OFICIAL da casa — nunca montada. A passagem só
// preenche `reserva` onde a ficha está SEM canal (nunca sobrescreve um
// canal existente) e é guardada por marcador próprio, um por lote.
// Lote RN-1 (Touros, verificado em 14/12/2026): Vila Galé (motor
// próprio da rede). As demais casas do lote não têm motor (Urca do
// Tubarão e Paraíso do Brasil vendem por WhatsApp/telefone) ou não
// abriram para verificar (Atlântica, Costa Prestige, Do Vozinho).
const BOOKING_CHANNELS_RN1_KEY = "booking_channels_rn1_v1";

const BOOKING_CHANNEL_FIXES_RN1: { destId: string; name: string; reserva: string }[] = [
  {
    destId: "tou",
    name: "Vila Galé Resort Touros",
    reserva: "https://reservas.vilagale.com/engine/search?hotel=32",
  },
];

async function fixBookingChannelsRn1(db: Db): Promise<{ fixed: boolean; ids: number[] }> {
  const done = await getSetting(db, BOOKING_CHANNELS_RN1_KEY);
  if (done) return { fixed: false, ids: [] };
  const ids: number[] = [];
  for (const fix of BOOKING_CHANNEL_FIXES_RN1) {
    const rows = await db
      .select()
      .from(schema.hotels)
      .where(and(eq(schema.hotels.destId, fix.destId), eq(schema.hotels.name, fix.name)));
    for (const row of rows) {
      if (row.reserva) continue;
      await db.update(schema.hotels).set({ reserva: fix.reserva }).where(eq(schema.hotels.id, row.id));
      ids.push(row.id);
    }
  }
  await setSetting(db, BOOKING_CHANNELS_RN1_KEY, `${new Date().toISOString()}|ids:${ids.join(",")}`);
  return { fixed: ids.length > 0, ids };
}

// Contatos do mesmo lote RN-1 (pedido do Adelci, 14/12/2026): casa sem
// motor de reservas entra com o contato que o SITE OFICIAL dela rotula
// — WhatsApp só onde o site diz que é WhatsApp. A passagem só preenche
// `whats` onde está vazio e troca a frase "WhatsApp NÃO confirmado" da
// ficha pela confirmação com data, REGISTRANDO a divergência com o
// telefone de coleta anterior em vez de apagá-lo.
const BOOKING_CONTACTS_RN1_KEY = "booking_contacts_rn1_v1";

const BOOKING_CONTACT_FIXES_RN1: { destId: string; name: string; whats: string; pqFrom: string; pqTo: string }[] = [
  {
    destId: "tou",
    name: "Pousada Urca do Tubarão",
    whats: "5584991129432",
    pqFrom: "WhatsApp NÃO confirmado.",
    pqTo: "WhatsApp (84) 99112-9432 confirmado no site oficial (14/12/2026); o telefone (84) 99408-1216 é de coleta anterior e diverge do número publicado no site — confirmar qual vale.",
  },
  {
    destId: "tou",
    name: "Pousada Paraíso do Brasil RN",
    whats: "5584994137629",
    pqFrom: "WhatsApp NÃO confirmado.",
    pqTo: "WhatsApp (84) 99413-7629 confirmado no site oficial (14/12/2026), onde consta como 'tel. e whatsapp'; o telefone (84) 99108-4699 é de coleta anterior e diverge — confirmar qual vale.",
  },
];

async function fixBookingContactsRn1(db: Db): Promise<{ fixed: boolean; ids: number[] }> {
  const done = await getSetting(db, BOOKING_CONTACTS_RN1_KEY);
  if (done) return { fixed: false, ids: [] };
  const ids: number[] = [];
  for (const fix of BOOKING_CONTACT_FIXES_RN1) {
    const rows = await db
      .select()
      .from(schema.hotels)
      .where(and(eq(schema.hotels.destId, fix.destId), eq(schema.hotels.name, fix.name)));
    for (const row of rows) {
      const patch: { whats?: string; pq?: string } = {};
      if (!row.whats) patch.whats = fix.whats;
      if (row.pq && row.pq.includes(fix.pqFrom)) patch.pq = row.pq.replace(fix.pqFrom, fix.pqTo);
      if (Object.keys(patch).length === 0) continue;
      await db.update(schema.hotels).set(patch).where(eq(schema.hotels.id, row.id));
      ids.push(row.id);
    }
  }
  await setSetting(db, BOOKING_CONTACTS_RN1_KEY, `${new Date().toISOString()}|ids:${ids.join(",")}`);
  return { fixed: ids.length > 0, ids };
}

// Backfill de Buenos Aires (14/12/2026): o destino `bue` estava no ar
// só com as 3 hospedagens da carga original e ZERO passeios/restaurantes
// (a coleta da Argentina de 13/12/2026 cobriu os 10 destinos novos e
// pulou Buenos Aires por "já estar no ar"). A coleta de fechamento
// (base_buenos_aires.md, 14/12/2026) traz 8 hospedagens novas, 11
// restaurantes e 14 passeios, em seed-bue.ts. INSERT-only com dedupe por
// (destino, nome normalizado) — o mesmo critério das cargas: só entra a
// ficha cujo nome ainda não existe em `bue`; as 3 casas atuais e tudo o
// que já está no ar NÃO é tocado nem sobrescrito. Preços sempre na moeda
// publicada (ARS/US$/€) nos campos texto (diariaExt/ticketExt/precoExt),
// numéricos em R$ null — nada é convertido. Guardado pelo marcador
// "bue_backfill_v1". Roda DEPOIS de seedToursMenus nos dois ramos de
// init, pelo mesmo motivo da correção fixArgentinaIds: a passagem
// insere passeios, e seedToursMenus só semeia o catálogo quando a
// tabela de passeios está vazia.
const BUE_BACKFILL_KEY = "bue_backfill_v1";

async function backfillBuenosAiresV1(db: Db): Promise<{
  done: boolean;
  hotels: number;
  establishments: number;
  tours: number;
  menuItems: number;
}> {
  const empty = { done: false, hotels: 0, establishments: 0, tours: 0, menuItems: 0 };
  const marker = await getSetting(db, BUE_BACKFILL_KEY);
  if (marker) return empty;
  const destId = "bue";
  const normalizeName = (s: string): string =>
    s
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, " ")
      .trim();

  const existingHotels = await db.select().from(schema.hotels).where(eq(schema.hotels.destId, destId));
  const seenHotels = new Set(existingHotels.map((h) => normalizeName(h.name)));
  const hotelRows: ReturnType<typeof seedHotelRow>[] = [];
  for (const h of BUE_HOTELS) {
    const key = normalizeName(h.nome);
    if (seenHotels.has(key)) continue;
    seenHotels.add(key);
    hotelRows.push(seedHotelRow(destId, h));
  }
  if (hotelRows.length > 0) await db.insert(schema.hotels).values(hotelRows);

  const existingEstabs = await db.select().from(schema.establishments).where(eq(schema.establishments.destId, destId));
  const seenEstabs = new Set(existingEstabs.map((e) => normalizeName(e.name)));
  let establishments = 0;
  let menuItems = 0;
  for (const e of BUE_ESTABLISHMENTS) {
    const key = normalizeName(e.nome);
    if (seenEstabs.has(key)) continue;
    seenEstabs.add(key);
    const [inserted] = await db.insert(schema.establishments).values(seedEstabRow(destId, e)).returning();
    establishments += 1;
    const menuSeed = BUE_MENUS.find((g) => g.estabNome === e.nome)?.items ?? [];
    if (inserted && menuSeed.length > 0) {
      await db.insert(schema.menuItems).values(
        menuSeed.map((m, i) => ({
          establishmentId: inserted.id,
          nome: m.nome,
          descricao: m.descricao ?? null,
          preco: m.preco ?? null,
          precoExt: m.precoExt ?? null,
          categoria: m.categoria ?? null,
          ordem: i,
        })),
      );
      menuItems += menuSeed.length;
    }
  }

  const existingTours = await db.select().from(schema.tours).where(eq(schema.tours.destId, destId));
  const seenTours = new Set(existingTours.map((t) => normalizeName(t.name)));
  const tourRows: ReturnType<typeof seedTourRow>[] = [];
  for (const t of BUE_TOURS) {
    const key = normalizeName(t.nome);
    if (seenTours.has(key)) continue;
    seenTours.add(key);
    tourRows.push(seedTourRow(destId, t));
  }
  if (tourRows.length > 0) await db.insert(schema.tours).values(tourRows);

  await setSetting(
    db,
    BUE_BACKFILL_KEY,
    `${new Date().toISOString()}|h:${hotelRows.length},e:${establishments},t:${tourRows.length},m:${menuItems}`,
  );
  return { done: true, hotels: hotelRows.length, establishments, tours: tourRows.length, menuItems };
}

// Passeios novos de Natal (coleta de 15/12/2026, decisões de Adelci):
// o buggy compartilhado da Marazul Receptivo (SOB CONSULTA — decisão do
// proprietário: não publicar o "a partir de R$ 150" do site da operadora
// nem a referência de guia) e o Auto do Potengi (R$ 90/pessoa, preço de
// fonte secundária rotulada na ficha, aprovado por Adelci). As fichas
// estão em seed-nat-passeios.ts. INSERT-only com dedupe por (destino,
// nome normalizado) — o mesmo critério das cargas: só entra a ficha cujo
// nome ainda não existe em `nat`; os 3 passeios atuais NÃO são tocados.
// Jacaré (João Pessoa) fica fora desta carga por decisão expressa.
// Guardado pelo marcador "natal_passeios_v1". Roda DEPOIS de
// seedToursMenus nos dois ramos de init, pelo mesmo motivo do backfill
// de Buenos Aires: a passagem insere passeios, e seedToursMenus só
// semeia o catálogo quando a tabela de passeios está vazia.
const NATAL_PASSEIOS_KEY = "natal_passeios_v1";

async function backfillNatalPasseiosV1(db: Db): Promise<{ done: boolean; tours: number }> {
  const marker = await getSetting(db, NATAL_PASSEIOS_KEY);
  if (marker) return { done: false, tours: 0 };
  const destId = "nat";
  const normalizeName = (s: string): string =>
    s
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, " ")
      .trim();

  const existingTours = await db.select().from(schema.tours).where(eq(schema.tours.destId, destId));
  const seenTours = new Set(existingTours.map((t) => normalizeName(t.name)));
  const tourRows: ReturnType<typeof seedTourRow>[] = [];
  for (const t of NAT_PASSEIOS_TOURS) {
    const key = normalizeName(t.nome);
    if (seenTours.has(key)) continue;
    seenTours.add(key);
    tourRows.push(seedTourRow(destId, t));
  }
  if (tourRows.length > 0) await db.insert(schema.tours).values(tourRows);

  await setSetting(db, NATAL_PASSEIOS_KEY, `${new Date().toISOString()}|t:${tourRows.length}`);
  return { done: true, tours: tourRows.length };
}

// NATAL — PASSEIOS DE CEARÁ-MIRIM (19/12/2026): insere as 2 fichas de
// Ceará-Mirim (Trem com Engenho Ceará-Mirim e Rota dos Engenhos de
// Ceará-Mirim) no destino JÁ EXISTENTE `nat`, INSERT-only com dedupe
// por (destino, nome normalizado) — o mesmo padrão do
// backfillNatalPasseiosV1 e da ficha da margem do Jacaré. Nasceu do
// PED-AXIS-0014 (visitante digitou "Trem Ceará-Mirim", 17/12/2026) e
// da conferência conferencia-caico-cearamirim-2026-12-18.md: Adelci
// aprovou em 19/12/2026 as DUAS fichas como passeios de Natal, com a
// Rota dos Engenhos como ficha PRÓPRIA "sob consulta" (decisão:
// manter ficha própria, não fundir na ficha do Trem). Guardado pelo
// marcador "natal_cearamirim_v1". Roda DEPOIS de seedToursMenus nos
// dois ramos de init, pelo mesmo motivo do backfill de Natal: a
// passagem insere passeios, e seedToursMenus só semeia o catálogo
// quando a tabela de passeios está vazia.
const NATAL_CEARAMIRIM_KEY = "natal_cearamirim_v1";

async function backfillNatalCearaMirimV1(db: Db): Promise<{ done: boolean; tours: number }> {
  const marker = await getSetting(db, NATAL_CEARAMIRIM_KEY);
  if (marker) return { done: false, tours: 0 };
  const destId = "nat";
  const normalizeName = (s: string): string =>
    s
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, " ")
      .trim();

  const existingTours = await db.select().from(schema.tours).where(eq(schema.tours.destId, destId));
  const seenTours = new Set(existingTours.map((t) => normalizeName(t.name)));
  const tourRows: ReturnType<typeof seedTourRow>[] = [];
  for (const t of NAT_CEARAMIRIM_TOURS) {
    const key = normalizeName(t.nome);
    if (seenTours.has(key)) continue;
    seenTours.add(key);
    tourRows.push(seedTourRow(destId, t));
  }
  if (tourRows.length > 0) await db.insert(schema.tours).values(tourRows);

  await setSetting(db, NATAL_CEARAMIRIM_KEY, `${new Date().toISOString()}|t:${tourRows.length}`);
  return { done: true, tours: tourRows.length };
}

// Patch da ficha da Marazul (decisão REVISTA de Adelci, 15/12/2026):
// a primeira versão da ficha subiu SEM preço (preco null, "sob
// consulta") pela passagem natal_passeios_v1, que é INSERT-only — sem
// este patch, o banco no ar ficaria com a ficha sem preço para sempre.
// Adelci decidiu publicar o valor do site oficial da operadora ("a
// partir de R$ 150/pessoa") e os dois contatos (WhatsApp/central
// (84) 99608-8000 e e-mail reservas@marazulreceptivo.com.br).
// UPDATE-only e idempotente: localiza a ficha da Marazul JÁ EXISTENTE
// em `nat` por nome normalizado (o mesmo critério das deduplicações)
// e grava preco/whats/email/pq/fonte copiados da ficha corrigida em
// seed-nat-passeios.ts — banco e seed idênticos. Se a ficha não
// existir, NÃO cria nada (quem cria é a passagem natal_passeios_v1);
// se já estiver com os valores da ficha corrigida, nada muda.
// Guardado pelo marcador "natal_marazul_preco_v1". Roda DEPOIS de
// backfillNatalPasseiosV1 nos dois ramos de init.
const NATAL_MARAZUL_PRECO_KEY = "natal_marazul_preco_v1";

async function patchNatalMarazulPrecoV1(db: Db): Promise<{ done: boolean; updated: number }> {
  const marker = await getSetting(db, NATAL_MARAZUL_PRECO_KEY);
  if (marker) return { done: false, updated: 0 };
  const destId = "nat";
  const normalizeName = (s: string): string =>
    s
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, " ")
      .trim();

  const seed = NAT_PASSEIOS_TOURS.find(
    (t) => normalizeName(t.nome) === normalizeName("Buggy compartilhado pelo litoral norte (Genipabu) — Marazul"),
  );
  let updated = 0;
  if (seed) {
    const key = normalizeName(seed.nome);
    const existingTours = await db.select().from(schema.tours).where(eq(schema.tours.destId, destId));
    const row = existingTours.find((t) => normalizeName(t.name) === key);
    if (row) {
      const patch: Partial<typeof schema.tours.$inferInsert> = {};
      if (row.preco !== (seed.preco ?? null)) patch.preco = seed.preco ?? null;
      if (row.whats !== (seed.whats ?? null)) patch.whats = seed.whats ?? null;
      if (row.email !== (seed.email ?? null)) patch.email = seed.email ?? null;
      if (row.pq !== (seed.pq ?? null)) patch.pq = seed.pq ?? null;
      if (row.fonte !== (seed.fonte ?? null)) patch.fonte = seed.fonte ?? null;
      if (Object.keys(patch).length > 0) {
        await db.update(schema.tours).set(patch).where(eq(schema.tours.id, row.id));
        updated = 1;
      }
    }
  }

  await setSetting(db, NATAL_MARAZUL_PRECO_KEY, `${new Date().toISOString()}|u:${updated}`);
  return { done: true, updated };
}

// Ficha gratuita da margem do Jacaré (João Pessoa): o pôr do sol no
// Parque Turístico do Jacaré + feirinha, SEM embarcar — preco 0
// (grátis), a opção que faltava ao lado dos catamarãs pagos (Caribe
// Mar Azul e combo Paraíba Travel, que NÃO são tocados por esta
// passagem). Coleta de 15/12/2026 (FICHA NOVA 3), aprovada por Adelci
// em 15/12/2026. A ficha está em seed-jpa-jacare-margem.ts.
// INSERT-only com dedupe por (destino, nome normalizado) — o mesmo
// critério das cargas: só entra a ficha cujo nome ainda não existe
// em `jpa`. Guardado pelo marcador "jacare_margem_v1". Roda DEPOIS
// de seedToursMenus nos dois ramos de init, pelo mesmo motivo dos
// backfills de Buenos Aires e de Natal: a passagem insere passeio,
// e seedToursMenus só semeia o catálogo quando a tabela de passeios
// está vazia.
const JACARE_MARGEM_KEY = "jacare_margem_v1";

async function backfillJacareMargemV1(db: Db): Promise<{ done: boolean; tours: number }> {
  const marker = await getSetting(db, JACARE_MARGEM_KEY);
  if (marker) return { done: false, tours: 0 };
  const destId = "jpa";
  const normalizeName = (s: string): string =>
    s
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, " ")
      .trim();

  const existingTours = await db.select().from(schema.tours).where(eq(schema.tours.destId, destId));
  const seenTours = new Set(existingTours.map((t) => normalizeName(t.name)));
  const tourRows: ReturnType<typeof seedTourRow>[] = [];
  for (const t of JPA_JACARE_MARGEM_TOURS) {
    const key = normalizeName(t.nome);
    if (seenTours.has(key)) continue;
    seenTours.add(key);
    tourRows.push(seedTourRow(destId, t));
  }
  if (tourRows.length > 0) await db.insert(schema.tours).values(tourRows);

  await setSetting(db, JACARE_MARGEM_KEY, `${new Date().toISOString()}|t:${tourRows.length}`);
  return { done: true, tours: tourRows.length };
}

// Reparo da foto da ficha da margem do Jacaré (15/12/2026): a ficha
// entrou no ar SEM foto por causa da ordem dos uploads — cada arquivo
// sobe num commit próprio e o Railway faz deploy a cada commit, então
// a passagem backfillJacareMargemV1 rodou num deploy intermediário em
// que o actions.ts já tinha a passagem, mas o seed.ts AINDA NÃO tinha
// a entrada de mídia da ficha (SEED.tourMedia, chave "jpa|<nome>"): o
// seedTourRow gravou mediaJson nulo, e o marcador jacare_margem_v1
// impede a reinserção da ficha. O applySeedMedia também não resolve —
// é guardado pelo marcador antigo media_seed_v1, já consumido.
// Esta passagem grava a foto do SEED na ficha SOMENTE se ela existir
// em `jpa` com o nome exato da ficha E estiver sem nenhuma foto — a
// mesma ética do applySeedMedia: mídia já presente (inclusive editada
// ou esvaziada pelo proprietário) nunca é sobrescrita. Guardado pelo
// marcador "jacare_margem_media_v1". Roda DEPOIS de
// backfillJacareMargemV1 nos dois ramos de init. Fail-soft: qualquer
// erro é registrado e a passagem retorna SEM gravar o marcador (tenta
// de novo na próxima subida), sem nunca quebrar o seedCatalog.
const JACARE_MARGEM_MEDIA_KEY = "jacare_margem_media_v1";

async function applyJacareMargemMediaV1(db: Db): Promise<{ done: boolean; filled: number }> {
  try {
    const marker = await getSetting(db, JACARE_MARGEM_MEDIA_KEY);
    if (marker) return { done: false, filled: 0 };
    const destId = "jpa";
    const nome = JPA_JACARE_MARGEM_TOURS[0]?.nome;
    const seedMedia = nome ? SEED.tourMedia[`${destId}|${nome}`] : undefined;
    let filled = 0;
    if (nome && seedMedia && seedMedia.length > 0) {
      const existingTours = await db.select().from(schema.tours).where(eq(schema.tours.destId, destId));
      const row = existingTours.find((t) => t.name === nome);
      if (row && parseMedia(row.mediaJson).length === 0) {
        await db.update(schema.tours).set({ mediaJson: JSON.stringify(seedMedia) }).where(eq(schema.tours.id, row.id));
        filled = 1;
      }
    }
    await setSetting(db, JACARE_MARGEM_MEDIA_KEY, `${new Date().toISOString()}|f:${filled}`);
    return { done: true, filled };
  } catch (err) {
    console.error("Falha no reparo da foto da ficha da margem do Jacaré:", err);
    return { done: false, filled: 0 };
  }
}

// Ficha do Flat Bugaendrus Ponta Negra (Natal/RN), aprovada por Adelci
// em 28/12/2026: apartamento de 60 m², 2 quartos, centro de Ponta
// Negra, perfil @bugaendruspn, WhatsApp (84) 99457-1001 (o mesmo da
// Bugaendrus Paradise) e preço sob consulta — nenhum número
// inventado. A ficha e as fotos reais dele estão em
// seed-flat-bugaendrus-pn.ts (+ assets do cliente). INSERT-only com
// dedupe por (destino, nome normalizado); guardado pelo marcador
// "flat_bugaendrus_pn_v1". Roda nos dois ramos de init, depois do
// seedCatalog, para a ficha entrar também no banco vivo.
const FLAT_BUGAENDRUS_PN_KEY = "flat_bugaendrus_pn_v1";

async function backfillFlatBugaendrusPnV1(db: Db): Promise<{ done: boolean; hotels: number }> {
  const marker = await getSetting(db, FLAT_BUGAENDRUS_PN_KEY);
  if (marker) return { done: false, hotels: 0 };
  const destId = FLAT_BUGAENDRUS_PN_DEST_ID;
  const normalizeName = (s: string): string =>
    s
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, " ")
      .trim();
  const existing = await db.select().from(schema.hotels).where(eq(schema.hotels.destId, destId));
  const seen = new Set(existing.map((h) => normalizeName(h.name)));
  let inserted = 0;
  if (!seen.has(normalizeName(FLAT_BUGAENDRUS_PN_HOTEL.nome))) {
    await db.insert(schema.hotels).values({
      ...seedHotelRow(destId, FLAT_BUGAENDRUS_PN_HOTEL),
      parceiro: 1,
      mediaJson: JSON.stringify(FLAT_BUGAENDRUS_PN_MEDIA),
    });
    inserted = 1;
  }
  await setSetting(db, FLAT_BUGAENDRUS_PN_KEY, `${new Date().toISOString()}|h:${inserted}`);
  return { done: true, hotels: inserted };
}

// Nota AXIS do Flat Bugaendrus Ponta Negra (28/12/2026): Adelci
// confirmou que o flat é a unidade 402 e aprovou publicar a Nota
// AXIS 8,1 — Booking 9,5/10 em 21 avaliações (via espelho do anúncio
// Bugaendrus Suites Ponta Negra), suave-50 e fator de parceria 1,05
// = 8,13, exibida 8,1. A ficha já existe no banco vivo com nota em
// coleta e o backfill acima é INSERT-only, então esta passagem
// UPDATE-only grava nota/aval/fonteNota na linha existente, sem
// tocar em fotos, contato ou qualquer outro campo. Guardada pelo
// marcador "flat_bugaendrus_pn_nota_v1"; roda nos dois ramos de init,
// logo depois do backfill da ficha.
const FLAT_BUGAENDRUS_PN_NOTA_KEY = "flat_bugaendrus_pn_nota_v1";

async function applyFlatBugaendrusPnNotaV1(db: Db): Promise<{ done: boolean; updated: number }> {
  const marker = await getSetting(db, FLAT_BUGAENDRUS_PN_NOTA_KEY);
  if (marker) return { done: false, updated: 0 };
  const destId = FLAT_BUGAENDRUS_PN_DEST_ID;
  const rows = await db
    .select()
    .from(schema.hotels)
    .where(and(eq(schema.hotels.destId, destId), eq(schema.hotels.name, FLAT_BUGAENDRUS_PN_HOTEL.nome)));
  let updated = 0;
  for (const row of rows) {
    await db
      .update(schema.hotels)
      .set({
        nota: FLAT_BUGAENDRUS_PN_HOTEL.nota,
        aval: FLAT_BUGAENDRUS_PN_HOTEL.aval,
        fonteNota: FLAT_BUGAENDRUS_PN_HOTEL.fonteNota,
      })
      .where(eq(schema.hotels.id, row.id));
    updated += 1;
  }
  await setSetting(db, FLAT_BUGAENDRUS_PN_NOTA_KEY, `${new Date().toISOString()}|u:${updated}`);
  return { done: true, updated };
}

// Reparo v2 da ficha do Flat Bugaendrus Ponta Negra (28/12/2026): a
// ficha subiu e a busca "Ponta Negra" já põe o flat primeiro/em foco,
// mas a ficha pública seguiu "Em coleta", sem Nota do Mercado, sem
// @bugaendruspn visível, e a busca "Bugaendrus" só mostrava Touros.
// Causa compatível com a ordem dos uploads (Railway faz deploy a cada
// commit): a passagem v1 acima lê nota/aval/fonteNota do seed
// importado — num deploy intermediário em que o actions.ts já tinha a
// v1 mas o seed-flat-bugaendrus-pn.ts ainda era a versão "nota em
// coleta", ela gravou null e consumiu o marcador; o seed corrigido
// que subiu depois não roda de novo (boot ignora seed com catálogo
// presente e os loaders são INSERT-only). Os nomes de campo estão
// certos no schema (hotels.nota/aval/fonte_nota — não existe
// notaMercado/avaliacoesMercado na tabela; esses são nomes da
// resposta pública). Esta v2, guardada pelo marcador
// "flat_bugaendrus_pn_nota_v2", grava os valores LITERAIS aprovados
// por Adelci na linha existente, sem depender do seed: Booking
// 9,5/10 em 21 avaliações (Nota do Mercado 9,5; Nota AXIS 8,1 pela
// suave-50 × fator de parceria 1,05), parceiro=1 (sem a flag a casa
// some das sugestões de parceiras e perde o fator), apelidos, site
// do Instagram @bugaendruspn, WhatsApp/telefone da Bugaendrus
// Paradise, texto público com o @ visível e diária sob consulta
// (diaria/diariaExt null — convenção da base; o cartão mostra "a
// confirmar com a casa" e o pq diz "Diária sob consulta"). Também
// reafirma parceiro=1 na Pousada Bugaendrus (Touros), para a busca
// "Bugaendrus" sugerir as DUAS casas. Se a linha do flat não existir
// (banco refeito sem a ficha), insere a ficha completa com a mídia.
// Roda nos dois ramos de init, logo depois da v1.
const FLAT_BUGAENDRUS_PN_NOTA_V2_KEY = "flat_bugaendrus_pn_nota_v2";

async function applyFlatBugaendrusPnNotaV2(db: Db): Promise<{ done: boolean; updated: number }> {
  const marker = await getSetting(db, FLAT_BUGAENDRUS_PN_NOTA_V2_KEY);
  if (marker) return { done: false, updated: 0 };
  const destId = FLAT_BUGAENDRUS_PN_DEST_ID;
  const patch = {
    tipo: "Flat de temporada · 60 m² · 2 quartos · centro de Ponta Negra, Natal",
    diaria: null,
    diariaExt: null,
    nota: 9.5,
    aval: 21,
    fonteNota:
      "Booking 9,5/10 em 21 avaliações (via espelho do anúncio Bugaendrus Suites Ponta Negra, consulta em 28/12/2026).",
    voucher: "AXIS-BUGAENDRUS-PN",
    parceiro: 1,
    apelidos: "bugaendrus ponta negra flat bugaendruspn",
    site: "https://instagram.com/bugaendruspn",
    tel: "(84) 99457-1001",
    whats: "5584994571001",
    whatsMsg: "Olá! Vim pela Axis Viaje e quero reservar o Flat Bugaendrus Ponta Negra",
    endereco: "Centro de Ponta Negra, Natal/RN",
    pq: "Apartamento de temporada de 60 m² com 2 quartos no centro de Ponta Negra, vista para o Morro do Careca e para o mar, a poucos passos da praia. Reserva direta pelo WhatsApp (84) 99457-1001 ou pelo Instagram @bugaendruspn. Diária sob consulta.",
  };
  const rows = await db
    .select()
    .from(schema.hotels)
    .where(and(eq(schema.hotels.destId, destId), eq(schema.hotels.name, "Flat Bugaendrus Ponta Negra")));
  let updated = 0;
  if (rows.length === 0) {
    await db.insert(schema.hotels).values({
      destId,
      name: "Flat Bugaendrus Ponta Negra",
      ...patch,
      mediaJson: JSON.stringify(FLAT_BUGAENDRUS_PN_MEDIA),
    });
    updated = 1;
  } else {
    for (const row of rows) {
      await db.update(schema.hotels).set(patch).where(eq(schema.hotels.id, row.id));
      updated += 1;
    }
  }
  // As duas casas na busca "Bugaendrus": a sugestão de parceiras exige
  // parceiro=1 nas duas linhas.
  const pousadaRows = await db
    .select()
    .from(schema.hotels)
    .where(eq(schema.hotels.name, "Pousada Bugaendrus"));
  for (const row of pousadaRows) {
    if (row.parceiro !== 1) {
      await db.update(schema.hotels).set({ parceiro: 1 }).where(eq(schema.hotels.id, row.id));
    }
  }
  await setSetting(db, FLAT_BUGAENDRUS_PN_NOTA_V2_KEY, `${new Date().toISOString()}|u:${updated}`);
  return { done: true, updated };
}

// Backfill de horários de funcionamento (coleta de 14/12/2026, aprovada
// por Adelci): as fichas de Touros (seed.ts + seed-rn-rest.ts) e de
// Buenos Aires (seed-bue.ts) ganharam horarioTxt/abreAlmoco/abreJantar,
// mas os loaders são INSERT-only e a sincronização fill-only do
// seedToursMenus está atrás do marcador tours_menus_v1, já gravado no
// banco vivo — sem esta passagem, o banco no ar ficaria sem os
// horários. FILL-ONLY estrito, no mesmo critério da sincronização do
// seedToursMenus: preenche cada campo só onde a linha está NULL e a
// ficha tem valor; horário já confirmado NUNCA é sobrescrito. Casas
// sem horário na ficha (ex.: as 4 de Touros não localizadas) ficam
// NULL e seguem com o aviso "confirmar o horário de funcionamento" no
// roteiro. Guardado pelo marcador "horarios_v1"; roda DEPOIS de
// backfillBuenosAiresV1 nos dois ramos de init, para as linhas de
// Buenos Aires já existirem quando a passagem rodar num banco antigo.
const HORARIOS_KEY = "horarios_v1";

async function backfillHorariosV1(db: Db): Promise<{ done: boolean; filled: number }> {
  const marker = await getSetting(db, HORARIOS_KEY);
  if (marker) return { done: false, filled: 0 };
  const sources: { destId: string; e: SeedEstab }[] = [];
  for (const [destId, list] of Object.entries(SEED.establishments)) {
    for (const e of list) sources.push({ destId, e });
  }
  for (const e of BUE_ESTABLISHMENTS) sources.push({ destId: "bue", e });
  let filled = 0;
  for (const { destId, e } of sources) {
    if (e.horarioTxt == null && e.abreAlmoco == null && e.abreJantar == null) continue;
    const rows = await db
      .select()
      .from(schema.establishments)
      .where(and(eq(schema.establishments.destId, destId), eq(schema.establishments.name, e.nome)));
    for (const row of rows) {
      const patch: Partial<typeof schema.establishments.$inferInsert> = {};
      if (!row.horarioTxt && e.horarioTxt) patch.horarioTxt = e.horarioTxt;
      if (row.abreAlmoco === null && e.abreAlmoco != null) patch.abreAlmoco = e.abreAlmoco ? 1 : 0;
      if (row.abreJantar === null && e.abreJantar != null) patch.abreJantar = e.abreJantar ? 1 : 0;
      if (Object.keys(patch).length === 0) continue;
      await db.update(schema.establishments).set(patch).where(eq(schema.establishments.id, row.id));
      filled += 1;
    }
  }
  await setSetting(db, HORARIOS_KEY, `${new Date().toISOString()}|filled:${filled}`);
  return { done: true, filled };
}

const ARGENTINA_IDS_FIX_KEY = "argentina_ids_fix_v1";

const ARGENTINA_ID_REMAP: { polluted: string; fresh: string }[] = [
  { polluted: "bar", fresh: "brc" }, // Barra dos Coqueiros/SE × Bariloche
  { polluted: "cor", fresh: "cba" }, // Corumbá/MS × Córdoba
  { polluted: "sal", fresh: "sla" }, // Salinópolis/PA × Salta
];

async function fixArgentinaIds(db: Db): Promise<{
  fixed: boolean;
  deletedHotels: number;
  deletedEstablishments: number;
  deletedTours: number;
  deletedMenuItems: number;
  inserted: { hotels: number; establishments: number; tours: number; menuItems: number };
}> {
  const empty = {
    fixed: false,
    deletedHotels: 0,
    deletedEstablishments: 0,
    deletedTours: 0,
    deletedMenuItems: 0,
    inserted: { hotels: 0, establishments: 0, tours: 0, menuItems: 0 },
  };
  const done = await getSetting(db, ARGENTINA_IDS_FIX_KEY);
  if (done) return empty;
  const normalizeName = (s: string): string =>
    s
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, " ")
      .trim();
  let deletedHotels = 0;
  let deletedEstablishments = 0;
  let deletedTours = 0;
  let deletedMenuItems = 0;
  for (const { polluted, fresh } of ARGENTINA_ID_REMAP) {
    const hotelNames = new Set((SEED.hotels[fresh] ?? []).map((h) => normalizeName(h.nome)));
    const estabNames = new Set((SEED.establishments[fresh] ?? []).map((e) => normalizeName(e.nome)));
    const tourNames = new Set((SEED.tours[fresh] ?? []).map((t) => normalizeName(t.nome)));
    // Estabelecimentos primeiro: os itens de cardápio pendem deles
    // (os 28 itens de Córdoba estão sob os estabelecimentos poluídos).
    const estabRows = await db
      .select()
      .from(schema.establishments)
      .where(eq(schema.establishments.destId, polluted));
    for (const row of estabRows) {
      if (!estabNames.has(normalizeName(row.name))) continue;
      const removedItems = await db
        .delete(schema.menuItems)
        .where(eq(schema.menuItems.establishmentId, row.id))
        .returning();
      deletedMenuItems += removedItems.length;
      await db.delete(schema.establishments).where(eq(schema.establishments.id, row.id));
      deletedEstablishments += 1;
    }
    const hotelRows = await db.select().from(schema.hotels).where(eq(schema.hotels.destId, polluted));
    for (const row of hotelRows) {
      if (!hotelNames.has(normalizeName(row.name))) continue;
      await db.delete(schema.hotels).where(eq(schema.hotels.id, row.id));
      deletedHotels += 1;
    }
    const tourRows = await db.select().from(schema.tours).where(eq(schema.tours.destId, polluted));
    for (const row of tourRows) {
      if (!tourNames.has(normalizeName(row.name))) continue;
      await db.delete(schema.tours).where(eq(schema.tours.id, row.id));
      deletedTours += 1;
    }
  }
  const inserted = await insertArgentinaDestinations(
    db,
    ARGENTINA_ID_REMAP.map((r) => r.fresh),
  );
  await setSetting(
    db,
    ARGENTINA_IDS_FIX_KEY,
    `${new Date().toISOString()}|del:${deletedHotels}/${deletedEstablishments}/${deletedTours}/${deletedMenuItems}` +
      `|ins:${inserted.hotels}/${inserted.establishments}/${inserted.tours}/${inserted.menuItems}`,
  );
  return {
    fixed: deletedHotels + deletedEstablishments + deletedTours + deletedMenuItems > 0,
    deletedHotels,
    deletedEstablishments,
    deletedTours,
    deletedMenuItems,
    inserted,
  };
}

// Correção ÚNICA de dado — ID duplicado "can" (13/12/2026). A carga do
// Rio Grande do Sul (riograndedosul_v1) usou o id "can" para CANELA,
// que JÁ era de Canindé de São Francisco/Xingó (SE, carga sergipe_v1,
// anterior). Como os loaders são INSERT-only, o destino Canela nunca
// foi criado e as 27 fichas dele (12 hospedagens, 8 restaurantes,
// 7 passeios de seed-rs.ts) foram inseridas DENTRO de Canindé — a
// página de Canindé/Xingó passou a exibir 23/17/14 fichas, sendo
// 11/9/7 as suas próprias. O seed já nasce com o id corrigido ("cnl",
// conferido livre em todos os seeds e no cliente); esta passagem,
// guardada pelo marcador "canela_ids_fix_v1":
//   (a) APAGA, de Canindé ("can"), só as fichas cujos nomes batem
//       EXATAMENTE (pela normalização dos loaders) com as fichas que
//       seed-rs.ts atribui a Canela ("cnl") — as listas de nomes são
//       DERIVADAS dos dados do seed em tempo de execução, nunca
//       digitadas à mão; as fichas próprias de Canindé não são
//       tocadas (não há nenhuma sobreposição de nomes entre os dois
//       conjuntos — conferido na construção da correção);
//   (b) cria Canela sob "cnl", com o conjunto completo de fichas,
//       pelo mesmo caminho de inserção da carga RS
//       (insertRsDestinations).
// Idempotente: numa base já corrigida (ou fresca, sem poluição) nada é
// apagado e a inserção é integralmente pulada pelo dedupe.
const CANELA_IDS_FIX_KEY = "canela_ids_fix_v1";

async function fixCanelaIds(db: Db): Promise<{
  fixed: boolean;
  deletedHotels: number;
  deletedEstablishments: number;
  deletedTours: number;
  deletedMenuItems: number;
  inserted: { hotels: number; establishments: number; tours: number; menuItems: number };
}> {
  const empty = {
    fixed: false,
    deletedHotels: 0,
    deletedEstablishments: 0,
    deletedTours: 0,
    deletedMenuItems: 0,
    inserted: { hotels: 0, establishments: 0, tours: 0, menuItems: 0 },
  };
  const done = await getSetting(db, CANELA_IDS_FIX_KEY);
  if (done) return empty;
  const normalizeName = (s: string): string =>
    s
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, " ")
      .trim();
  let deletedHotels = 0;
  let deletedEstablishments = 0;
  let deletedTours = 0;
  let deletedMenuItems = 0;
  const hotelNames = new Set((SEED.hotels["cnl"] ?? []).map((h) => normalizeName(h.nome)));
  const estabNames = new Set((SEED.establishments["cnl"] ?? []).map((e) => normalizeName(e.nome)));
  const tourNames = new Set((SEED.tours["cnl"] ?? []).map((t) => normalizeName(t.nome)));
  // Estabelecimentos primeiro: os itens de cardápio pendem deles.
  const estabRows = await db
    .select()
    .from(schema.establishments)
    .where(eq(schema.establishments.destId, "can"));
  for (const row of estabRows) {
    if (!estabNames.has(normalizeName(row.name))) continue;
    const removedItems = await db
      .delete(schema.menuItems)
      .where(eq(schema.menuItems.establishmentId, row.id))
      .returning();
    deletedMenuItems += removedItems.length;
    await db.delete(schema.establishments).where(eq(schema.establishments.id, row.id));
    deletedEstablishments += 1;
  }
  const hotelRows = await db.select().from(schema.hotels).where(eq(schema.hotels.destId, "can"));
  for (const row of hotelRows) {
    if (!hotelNames.has(normalizeName(row.name))) continue;
    await db.delete(schema.hotels).where(eq(schema.hotels.id, row.id));
    deletedHotels += 1;
  }
  const tourRows = await db.select().from(schema.tours).where(eq(schema.tours.destId, "can"));
  for (const row of tourRows) {
    if (!tourNames.has(normalizeName(row.name))) continue;
    await db.delete(schema.tours).where(eq(schema.tours.id, row.id));
    deletedTours += 1;
  }
  const inserted = await insertRsDestinations(db, ["cnl"]);
  await setSetting(
    db,
    CANELA_IDS_FIX_KEY,
    `${new Date().toISOString()}|del:${deletedHotels}/${deletedEstablishments}/${deletedTours}/${deletedMenuItems}` +
      `|ins:${inserted.hotels}/${inserted.establishments}/${inserted.tours}/${inserted.menuItems}`,
  );
  return {
    fixed: deletedHotels + deletedEstablishments + deletedTours + deletedMenuItems > 0,
    deletedHotels,
    deletedEstablishments,
    deletedTours,
    deletedMenuItems,
    inserted,
  };
}

// Cover repair (11/12/2026): the cover img/alt of a destination are
// seed-owned fields — the owner edits galleries through media, never the
// cover — so a cover recorded wrong by an older seed is repaired to the
// seed cover on every catalog load. This is what fixes the João Pessoa
// card that showed the street of Gramado. A destination gallery that
// carries ANOTHER destination's cover photo (and that photo is not part
// of this destination's own seed gallery) is likewise wrong data, not an
// owner edit, and is rebuilt from the seed gallery.
async function fixDestinationCovers(db: Db): Promise<void> {
  const rows = await db.select().from(schema.destinations);
  const seedById = new Map(SEED.destinations.map((d) => [d.id, d]));
  for (const row of rows) {
    const seedDest = seedById.get(row.id);
    if (!seedDest) continue;
    if (seedDest.img && (row.img !== seedDest.img || row.alt !== (seedDest.alt ?? null))) {
      await db
        .update(schema.destinations)
        .set({ img: seedDest.img, alt: seedDest.alt ?? null })
        .where(eq(schema.destinations.id, row.id));
    }
    const seedGallery = SEED.destMedia[row.id] ?? [];
    const seedAssets = new Set(seedGallery.map((m) => m.asset).filter(Boolean));
    const media = parseMedia(row.mediaJson);
    const hasForeignCover = media.some(
      (m) =>
        m.asset !== null &&
        !seedAssets.has(m.asset) &&
        SEED.destinations.some((d) => d.id !== row.id && d.img === m.asset),
    );
    if (hasForeignCover && seedGallery.length > 0) {
      await db
        .update(schema.destinations)
        .set({ mediaJson: JSON.stringify(seedGallery) })
        .where(eq(schema.destinations.id, row.id));
      continue;
    }
    // João Pessoa's old gallery opened with "hero.jpg", the disputed
    // panorama that was also its old cover — not a verified photo of the
    // city. When it is still there, the gallery is rebuilt from the seed
    // gallery (verified Tambaú/orla/Jacaré photos, credited).
    if (
      row.id === "jpa" &&
      seedGallery.length > 0 &&
      media.some((m) => m.asset === "hero.jpg")
    ) {
      await db
        .update(schema.destinations)
        .set({ mediaJson: JSON.stringify(seedGallery) })
        .where(eq(schema.destinations.id, row.id));
    }
  }
}

function publicTour(t: TourRow) {
  const s = notaTour(t);
  return {
    id: t.id,
    destId: t.destId,
    name: t.name,
    tipo: cleanPublicText(t.tipo),
    descricao: cleanPublicText(t.descricao),
    preco: t.preco,
    precoExt: t.precoExt,
    precoTipo: t.precoTipo,
    duracao: t.duracao,
    horarioSaida: t.horarioSaida,
    inclui: t.inclui,
    operadora: t.operadora,
    site: t.site,
    whats: t.whats,
    tel: t.tel,
    email: t.email,
    rExt: t.rExt,
    nAval: t.nAval,
    fonteNota: cleanPublicText(t.fonteNota),
    pq: cleanPublicText(t.pq),
    fonte: t.fonte,
    fonteUrl: t.fonteUrl,
    media: parseMedia(t.mediaJson),
    notaAxis: s.notaAxis,
    ressalvas: s.ressalvas,
  };
}

type EstabRow = typeof schema.establishments.$inferSelect;
type MenuRow = typeof schema.menuItems.$inferSelect;

// Stored integer flag (1/0) -> public boolean, keeping NULL as NULL
// (hours not confirmed yet — see the establishments schema comment).
const flagOuNull = (v: number | null): boolean | null => (v === null ? null : v === 1);

// Public restaurant payload, shared by the destination list and the
// "perto de você" radius search. Ressalvas are client-facing reasons only —
// partnership/commission never appear here (owner rule, 11/12/2026).
// The note is reputation only (owner decision, 12/12/2026); the spending
// band reaches the client as the avisoPerfil signal, and the radius
// distance is attached by the radius caller itself, next to the note.
function publicEstab(e: EstabRow, ticketBand: number, menuRows: MenuRow[]) {
  const menu = menuRows.map((m) => ({
    id: m.id,
    nome: m.nome,
    descricao: m.descricao,
    preco: m.preco,
    precoExt: m.precoExt,
    categoria: m.categoria,
  }));
  const ressalvas: string[] = [];
  // R7: never print "(0 avaliações)" when the volume was simply not
  // collected — the two absences (rating, volume) are told apart.
  if (e.rExt === null)
    ressalvas.push("Nota e avaliações ainda não coletadas — a Nota AXIS desta casa aparece como 'em coleta' até a reputação ser levantada.");
  else if (e.nAval === null)
    ressalvas.push("Avaliações externas ainda não coletadas — a Nota AXIS desta casa aparece quando o volume de avaliações for levantado.");
  else if (e.rExt < 4 && e.nAval >= 50)
    ressalvas.push(
      `Quem já foi avaliou com ${e.rExt.toLocaleString("pt-BR")}/5 em ${e.nAval.toLocaleString("pt-BR")} avaliações — é isso que segura a nota.`,
    );
  else if (e.nAval < 150)
    ressalvas.push(
      `Nota baseada em ${e.nAval.toLocaleString("pt-BR")} avaliações — a Nota AXIS pondera a reputação pelo volume de avaliações, sem ponto de corte.`,
    );
  if (menu.length === 0) ressalvas.push("Cardápio a confirmar com a casa — nenhum prato/preço publicado foi coletado para esta casa.");
  else if (menu.every((m) => m.preco === null && !m.precoExt)) ressalvas.push("Pratos publicados sem preços — valores sob consulta com a casa.");
  if (!e.site && !e.whats && !e.tel) ressalvas.push("Contato direto ainda não coletado para esta casa.");
  return {
    id: e.id,
    destId: e.destId,
    name: e.name,
    tipo: cleanPublicText(e.tipo),
    rExt: e.rExt,
    nAval: e.nAval,
    fonteNota: cleanPublicText(e.fonteNota),
    ticket: e.ticket,
    ticketExt: e.ticketExt,
    site: e.site,
    whats: e.whats,
    tel: e.tel,
    email: e.email,
    endereco: cleanPublicEndereco(e.endereco),
    lat: e.lat,
    lon: e.lon,
    cardapioFonte: e.cardapioFonte,
    cardapioUrl: e.cardapioUrl,
    horarioTxt: e.horarioTxt,
    abreAlmoco: flagOuNull(e.abreAlmoco),
    abreJantar: flagOuNull(e.abreJantar),
    notaAxis: notaEstab(e),
    avisoPerfil: avisoPerfilEstab(e, ticketBand),
    pq: cleanPublicText(e.pq),
    ressalvas,
    media: parseMedia(e.mediaJson),
    menu,
  };
}

// Straight-line distance between two GPS points, in km. The radius search
// says "a X km de você" in a straight line — the route itself (with streets)
// is the Ir agora / Google Maps / Waze buttons on the card.
function haversineKm(a: { lat: number; lon: number }, b: { lat: number; lon: number }): number {
  const R = 6371;
  const dla = ((b.lat - a.lat) * Math.PI) / 180;
  const dlo = ((b.lon - a.lon) * Math.PI) / 180;
  const h =
    Math.sin(dla / 2) ** 2 +
    Math.cos((a.lat * Math.PI) / 180) * Math.cos((b.lat * Math.PI) / 180) * Math.sin(dlo / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

// Fill only the missing restaurant coordinates from the seed (geocoded from
// each house's published address, 11/12/2026). Runs on every seedCatalog so
// an already-seeded database gains locations without overwriting owner
// edits; a house the team located by hand keeps its coordinates.
async function applyEstabCoords(db: Db): Promise<number> {
  let filled = 0;
  for (const e of await db.select().from(schema.establishments)) {
    const seed = (SEED.establishments[e.destId] ?? []).find((s) => s.nome === e.name);
    // A published address the seed carries also backfills a row that has
    // none yet (same fill-only-empty rule; an owner-typed address stays).
    if (e.endereco === null && seed?.endereco) {
      await db
        .update(schema.establishments)
        .set({ endereco: seed.endereco })
        .where(eq(schema.establishments.id, e.id));
    }
    if (e.lat !== null && e.lon !== null) continue;
    const coords =
      seed?.lat != null && seed?.lon != null ? { lat: seed.lat, lon: seed.lon } : ESTAB_COORDS[`${e.destId}|${e.name}`];
    if (!coords) continue;
    await db
      .update(schema.establishments)
      .set({ lat: coords.lat, lon: coords.lon })
      .where(eq(schema.establishments.id, e.id));
    filled += 1;
  }
  return filled;
}

// One-time load of the tours/menus dataset (collected 11/12/2026) into a
// database that may already hold the catalog: inserts tours and menu items,
// fills only empty contact/menu fields of existing establishments, adds the
// Maracajaú restaurants and corrects the three cadastro alerts found in the
// verification (Luz de Candeeiro, Joais, Recanto do Farol). Guarded by a
// settings marker so owner edits/deletions are never overwritten on boot.
async function seedToursMenus(db: Db): Promise<{ tours: number; menuItems: number; establishmentsAdded: number }> {
  const marker = await getSetting(db, "tours_menus_v1");
  if (marker) {
    const tours = await db.select().from(schema.tours);
    const menu = await db.select().from(schema.menuItems);
    return { tours: tours.length, menuItems: menu.length, establishmentsAdded: 0 };
  }

  // Establishments: insert missing ones (Maracajaú), fill empty fields.
  let establishmentsAdded = 0;
  const existingEstabs = await db.select().from(schema.establishments);
  const byKey = new Map(existingEstabs.map((e) => [`${e.destId}|${e.name}`, e]));
  // Correct the misregistered Gostoso restaurant found on 11/12/2026.
  const luz = byKey.get("gos|Restaurante Luz de Candeeiro");
  if (luz && byKey.has("gos|Candieiro Restaurante")) {
    // Both rows exist (e.g. catalog seeded after the correction): the Luz
    // de Candeeiro row is the misregistered one — remove it, keep Candieiro.
    await db.delete(schema.menuItems).where(eq(schema.menuItems.establishmentId, luz.id));
    await db.delete(schema.establishments).where(eq(schema.establishments.id, luz.id));
    byKey.delete("gos|Restaurante Luz de Candeeiro");
  } else if (luz) {
    const seedCandieiro = (SEED.establishments["gos"] ?? []).find((e) => e.nome === "Candieiro Restaurante");
    if (seedCandieiro) {
      await db
        .update(schema.establishments)
        .set({
          name: seedCandieiro.nome,
          tipo: seedCandieiro.tipo ?? null,
          rExt: null,
          nAval: null,
          ticket: null,
          pq: seedCandieiro.pq ?? null,
          endereco: seedCandieiro.endereco ?? null,
          cardapioFonte: seedCandieiro.cardapioFonte ?? null,
        })
        .where(eq(schema.establishments.id, luz.id));
      byKey.delete("gos|Restaurante Luz de Candeeiro");
      byKey.set("gos|Candieiro Restaurante", { ...luz, name: "Candieiro Restaurante" });
    }
  }
  for (const [destId, list] of Object.entries(SEED.establishments)) {
    for (const e of list) {
      const row = byKey.get(`${destId}|${e.nome}`);
      if (!row) {
        const [inserted] = await db
          .insert(schema.establishments)
          .values({
            destId,
            name: e.nome,
            tipo: e.tipo ?? null,
            rExt: e.rExt ?? null,
            nAval: e.nAval ?? null,
            fonteNota: e.fonteNota ?? null,
            ticket: e.ticket ?? null,
            ticketExt: e.ticketExt ?? null,
            parceiro: e.parceiro ? 1 : 0,
            voucher: e.voucher ?? null,
            fluxo: e.fluxo ?? null,
            pq: e.pq ?? null,
            site: e.site ?? null,
            whats: e.whats ?? null,
            tel: e.tel ?? null,
            email: e.email ?? null,
            endereco: e.endereco ?? null,
            lat: e.lat ?? ESTAB_COORDS[`${destId}|${e.nome}`]?.lat ?? null,
            lon: e.lon ?? ESTAB_COORDS[`${destId}|${e.nome}`]?.lon ?? null,
            cardapioFonte: e.cardapioFonte ?? null,
            cardapioUrl: e.cardapioUrl ?? null,
            horarioTxt: e.horarioTxt ?? null,
            abreAlmoco: e.abreAlmoco == null ? null : e.abreAlmoco ? 1 : 0,
            abreJantar: e.abreJantar == null ? null : e.abreJantar ? 1 : 0,
          })
          .returning();
        if (inserted) {
          byKey.set(`${destId}|${e.nome}`, inserted);
          establishmentsAdded += 1;
        }
        continue;
      }
      const patch: Partial<typeof schema.establishments.$inferInsert> = {};
      if (!row.site && e.site) patch.site = e.site;
      if (!row.whats && e.whats) patch.whats = e.whats;
      if (!row.tel && e.tel) patch.tel = e.tel;
      if (!row.email && e.email) patch.email = e.email;
      if (!row.endereco && e.endereco) patch.endereco = e.endereco;
      if (!row.cardapioFonte && e.cardapioFonte) patch.cardapioFonte = e.cardapioFonte;
      if (!row.cardapioUrl && e.cardapioUrl) patch.cardapioUrl = e.cardapioUrl;
      // Opening hours (14/12/2026): fill-only, like the contact fields
      // above — when the hours collection lands in the seed, a house
      // whose stored hours are still unconfirmed receives them here;
      // confirmed hours are never overwritten by this sync.
      if (!row.horarioTxt && e.horarioTxt) patch.horarioTxt = e.horarioTxt;
      if (row.abreAlmoco === null && e.abreAlmoco != null) patch.abreAlmoco = e.abreAlmoco ? 1 : 0;
      if (row.abreJantar === null && e.abreJantar != null) patch.abreJantar = e.abreJantar ? 1 : 0;
      // Append the 11/12/2026 verification caveat where the seed carries one
      // and the stored text does not mention it yet.
      if (e.pq && e.pq.includes("11/12/2026") && !(row.pq ?? "").includes("11/12/2026")) {
        patch.pq = e.pq;
      }
      if (Object.keys(patch).length > 0) {
        await db.update(schema.establishments).set(patch).where(eq(schema.establishments.id, row.id));
      }
    }
  }

  // Tours: insert the collected catalog when the table is still empty.
  const existingTours = await db.select().from(schema.tours);
  if (existingTours.length === 0) {
    const rows = Object.entries(SEED.tours).flatMap(([destId, list]) =>
      list.map((t) => ({
        destId,
        name: t.nome,
        tipo: t.tipo ?? null,
        descricao: t.descricao ?? null,
        preco: t.preco ?? null,
        precoExt: t.precoExt ?? null,
        precoTipo: t.precoTipo ?? ("pessoa" as const),
        duracao: t.duracao ?? null,
        horarioSaida: t.horarioSaida ?? null,
        inclui: t.inclui ?? null,
        operadora: t.operadora ?? null,
        site: t.site ?? null,
        whats: t.whats ?? null,
        tel: t.tel ?? null,
        email: t.email ?? null,
        voucher: t.voucher ?? null,
        parceiro: t.parceiro ? 1 : 0,
        rExt: t.rExt ?? null,
        nAval: t.nAval ?? null,
        fonteNota: t.fonteNota ?? null,
        fluxo: t.fluxo ?? null,
        pq: t.pq ?? null,
        fonte: t.fonte ?? null,
        fonteUrl: t.fonteUrl ?? null,
        mediaJson: SEED.tourMedia[`${destId}|${t.nome}`]
          ? JSON.stringify(SEED.tourMedia[`${destId}|${t.nome}`])
          : null,
        ativo: 1,
      })),
    );
    if (rows.length > 0) await db.insert(schema.tours).values(rows);
  }

  // Menus: insert per establishment only where it has no items yet.
  const allEstabs = await db.select().from(schema.establishments);
  const estabByKey = new Map(allEstabs.map((e) => [`${e.destId}|${e.name}`, e]));
  const existingMenu = await db.select().from(schema.menuItems);
  const withMenu = new Set(existingMenu.map((m) => m.establishmentId));
  let menuInserted = 0;
  for (const [key, items] of Object.entries(SEED.menus)) {
    const estab = estabByKey.get(key);
    if (!estab || withMenu.has(estab.id)) continue;
    await db.insert(schema.menuItems).values(
      items.map((m, i) => ({
        establishmentId: estab.id,
        nome: m.nome,
        descricao: m.descricao ?? null,
        preco: m.preco ?? null,
        precoExt: m.precoExt ?? null,
        categoria: m.categoria ?? null,
        ordem: i,
      })),
    );
    menuInserted += items.length;
  }

  await setSetting(db, "tours_menus_v1", new Date().toISOString());
  const tours = await db.select().from(schema.tours);
  const menu = await db.select().from(schema.menuItems);
  void menuInserted;
  return { tours: tours.length, menuItems: menu.length, establishmentsAdded };
}

// Brand rename (11/12/2026): the app's brand is "Axis Viaje" — "AXIS Travel"
// already had an owner. Stored catalog texts written before the rename
// (destination notes, hotel/restaurant/tour descriptions, prefilled WhatsApp
// messages) are rewritten in place. The AXIS method name (Nota AXIS, Score
// AXIS) and the internal record codes (AXIS-*, REG-AXIS, CLI-AXIS, PED-AXIS,
// ROT-AXIS) are identifiers, not the brand, and stay untouched. Idempotent:
// runs on every seedCatalog call (i.e. every standalone boot) and is a no-op
// once no stored text mentions the old brand.
const BRAND_REPLACEMENTS: Array<[string, string]> = [
  ["AXIS Travel", "Axis Viaje"],
  ["base curada da AXIS", "base curada da Axis Viaje"],
  ["a AXIS registra", "a Axis Viaje registra"],
  ["equipe AXIS cadastra", "equipe Axis Viaje cadastra"],
  ["registrado na AXIS", "registrado na Axis Viaje"],
  ["parceiro AXIS", "parceiro Axis Viaje"],
  ["Parceiro AXIS", "Parceiro Axis Viaje"],
  ["pousada-piloto da AXIS", "pousada-piloto da Axis Viaje"],
  ["casa parceira da AXIS", "casa parceira da Axis Viaje"],
  ["parceira da AXIS,", "parceira da Axis Viaje,"],
];

// Commercial-confidentiality rule (owner, 11/12/2026): partnership and
// commission are internal business information and never appear to clients —
// not in lodging/restaurant/tour cards, not in ressalvas/alerts. Public
// ressalvas carry only client-facing reasons (few reviews, price outside the
// chosen profile, unverified rating, no direct contact, distance).
// Partnership/commission live only in the Owner Area and internal records.
// cleanPublicText strips any such mention from catalog texts (seeded or
// owner-edited) before they reach a client; rebrandText applies it to stored
// texts on every seedCatalog run as well.
const COMMERCIAL_REPLACEMENTS: Array<[string, string]> = [
  [" — ainda não parceiro.", "."],
  [" — ainda não parceira.", "."],
  [", ainda não parceiro.", "."],
  [", ainda não parceira.", "."],
  [" — casa parceira da Axis Viaje.", "."],
  [", parceira da Axis Viaje,", ","],
  [", parceiro da Axis Viaje,", ","],
  ["pousada parceira ", "pousada "],
  ["da pousada-piloto da Axis Viaje", "da Pousada Bugaendrus Paradise"],
  ["A pousada do projeto — caso-piloto da Axis Viaje: nota", "Nota"],
  ["a Pousada Bugaendrus, o destino-piloto da Axis Viaje", "a Pousada Bugaendrus Paradise"],
];


// Endereço público (25/12/2026): as fichas guardam no campo endereco a
// nota interna de coleta entre parênteses ("(nº do endereço não
// encontrado nesta coleta)", "(ficha Places)", "(Guia de Cidades)") e,
// às vezes, o endereço divergente depois de "×". Isso é registro interno
// da coleta: vazava no texto público da ficha e quebrava a
// geocodificação da rota. Na leitura pública, o endereço sai limpo; o
// banco e a Área do Proprietário mantêm o texto original.
function cleanPublicEndereco(endereco: string | null): string | null {
  if (!endereco) return endereco;
  let out = endereco.split(" × ")[0] ?? endereco;
  out = out.replace(/\([^()]*\)/g, " ");
  out = out.replace(/\s*[—-]\s*diverg[êe]ncia.*$/i, "");
  out = out.replace(/\s+/g, " ").replace(/\s+,/g, ",").replace(/,{2,}/g, ",");
  out = out.replace(/[\s,—-]+$/g, "").trim();
  return out === "" ? null : out;
}

// Coordenada de hospedagem sem ponto próprio (25/12/2026): a ficha da
// Pousada Mi Secreto (gos) entrou sem lat/lon; o ponto verificado da
// mesma propriedade é o do restaurante dela, Mar y Brasa (R. Ponta do
// Santo Cristo, 51). Sem isto, o cartão mandava a rota geocodificar o
// texto do endereço — com a nota interna de coleta dentro.
const HOTEL_COORDS_FALLBACK: Record<string, { lat: number; lon: number }> = {
  "gos|Pousada Mi Secreto": { lat: -5.119353, lon: -35.620702 },
};

function hotelCoords(
  destId: string,
  name: string,
  lat: number | null,
  lon: number | null,
): { lat: number | null; lon: number | null } {
  if (lat != null && lon != null) return { lat, lon };
  const fb = HOTEL_COORDS_FALLBACK[`${destId}|${name}`];
  return fb ? { lat: fb.lat, lon: fb.lon } : { lat, lon };
}

function cleanPublicText(text: string | null): string | null {
  if (!text) return text;
  let out = text;
  for (const [from, to] of COMMERCIAL_REPLACEMENTS) out = out.split(from).join(to);
  // Backstop: drop any remaining sentence that mentions partnership,
  // commission or the internal pilot program.
  const sentences = out.split(/(?<=\.)\s+/);
  const kept = sentences.filter((sentence) => !/parceir|comiss|caso-piloto|destino-piloto|pousada-piloto/i.test(sentence));
  out = kept.join(" ").trim();
  // Nota interna de coleta (25/12/2026, auditoria da classe Mi
  // Secreto/Dr. Wind): trechos de pq/fonteNota/tipo que falam da nossa
  // coleta — "nesta coleta", "pendência", "sem coordenada",
  // "revalidar", "contato direto ainda não coletado" — são registro
  // interno, não texto para o viajante. Remove só o trecho (frase ou
  // cláusula separada por ";" ou "—") que carrega a nota; o resto da
  // informação pública fica. Banco e Área do Proprietário intactos.
  const INTERNAL_NOTE =
    /nesta coleta|nesta rodada|rodada complementar|pend[êe]ncia|sem coordenada|coordenadas? (n[ãa]o|pendente)|revalidar|n[ãa]o coletad|contato direto (ainda )?n[ãa]o|antes de (qualquer )?(contato|venda|uso)|uso comercial|equipe confirmar|n[ãa]o atribuir|n[ãa]o registrad|pendente de ficha|confirmar antes|^confirmar\.?$|coordenada aproximada|geocodificad/i;
  out = out
    .split(/(?<=\.)\s+/)
    .map((sentence) =>
      sentence
        .split(/\s*[;—]\s*/)
        .filter((clause) => !INTERNAL_NOTE.test(clause))
        .join("; ")
        .trim(),
    )
    .filter((sentence) => sentence.replace(/[.;—\s]/g, "") !== "")
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
  return out === "" ? null : out;
}

function rebrandText(text: string | null): string | null {
  if (!text) return text;
  let out = text;
  for (const [from, to] of BRAND_REPLACEMENTS) out = out.split(from).join(to);
  return cleanPublicText(out);
}

async function applyBrandRename(db: Db): Promise<number> {
  let updated = 0;
  for (const d of await db.select().from(schema.destinations)) {
    const snapNote = rebrandText(d.snapNote);
    if (snapNote !== d.snapNote) {
      await db.update(schema.destinations).set({ snapNote }).where(eq(schema.destinations.id, d.id));
      updated += 1;
    }
  }
  for (const h of await db.select().from(schema.hotels)) {
    const pq = rebrandText(h.pq);
    const whatsMsg = rebrandText(h.whatsMsg);
    if (pq !== h.pq || whatsMsg !== h.whatsMsg) {
      await db.update(schema.hotels).set({ pq, whatsMsg }).where(eq(schema.hotels.id, h.id));
      updated += 1;
    }
  }
  for (const e of await db.select().from(schema.establishments)) {
    const pq = rebrandText(e.pq);
    if (pq !== e.pq) {
      await db.update(schema.establishments).set({ pq }).where(eq(schema.establishments.id, e.id));
      updated += 1;
    }
  }
  for (const t of await db.select().from(schema.tours)) {
    const pq = rebrandText(t.pq);
    const descricao = rebrandText(t.descricao);
    if (pq !== t.pq || descricao !== t.descricao) {
      await db.update(schema.tours).set({ pq, descricao }).where(eq(schema.tours.id, t.id));
      updated += 1;
    }
  }
  return updated;
}


// ---------------------------------------------------------------------------
// Pernambuco base load (three collections of 11/12/2026: Recife/Olinda,
// Porto de Galinhas/Tamandaré-Carneiros, Fernando de Noronha — see
// seed-pe.ts). On an already-seeded database it upserts the five PE
// destinations and swaps their hotels/restaurants/tours/menus for the
// collected base. Guarded by a settings marker: runs once, so later owner
// edits in the Owner Area are never overwritten on boot. Reservation records
// keep their name snapshots, so swapping catalog rows loses no tracking.

const PE_DEST_IDS = ["rec", "oli", "pga", "tam", "nor"] as const;
const AL_DEST_IDS = ["mco", "mrg", "jap", "mil", "bsm", "pir"] as const;
const BA_DEST_IDS = ["ssa", "mor", "bps", "arr", "tra", "car", "ios", "itc", "mru"] as const;
const CE_DEST_IDS = ["for", "aqz", "jer", "cam", "cnq", "beb", "cum", "fle"] as const;
const SE_DEST_IDS = ["aju", "bar", "sac", "scr", "can"] as const;
const PI_DEST_IDS = ["phb", "bgr", "lco", "the"] as const;
const MA_DEST_IDS = ["slz", "alc", "brr", "sam", "ati", "crl"] as const;
const SP_DEST_IDS = ["sao", "san", "gua", "ilh", "uba", "seb", "pgr", "cjo", "mve", "sap", "hol", "lin", "bro", "olp", "apa", "srq", "rib", "cps"] as const;
const RJ_DEST_IDS = ["rio", "nit", "buz", "cfr", "arc", "saq", "rdo", "pet", "ter", "nfr", "par", "ang", "pen", "mau"] as const;
const MG_DEST_IDS = ["bhz", "oup", "mna", "dia", "inh", "tir", "sjd", "poc", "arx", "slo", "cxb", "cap", "cip", "crc", "fur"] as const;
const ES_DEST_IDS = ["vix", "vve", "gpi", "anc", "sra", "dma", "ste", "vni", "itn", "cdb", "smt"] as const;
const PR_DEST_IDS = ["ctb", "foz", "mel", "mrt", "ant", "gtb", "mat", "ppr", "ptg", "tib", "pru", "lon", "mga"] as const;
const SC_DEST_IDS = ["fln", "bcb", "itj", "pnh", "ipb", "bom", "blu", "pom", "joi", "sfs", "uru", "sjo", "gar", "imb", "lag"] as const;
const RS_DEST_IDS = ["poa", "gra", "cnl", "npt", "ben", "gba", "cbs", "tor", "pel", "sma", "smm", "sja"] as const;
const GODF_DEST_IDS = ["gyn", "anp", "pre", "cgo", "alp", "vsj", "cav", "cnv", "rqt", "bsb"] as const;
const MT_DEST_IDS = ["cgb", "lev", "cdg", "nob", "pcn", "cac", "bdg", "afl"] as const;
const MS_DEST_IDS = ["cgr", "ptp", "cor", "aqd", "mir", "bon", "jar", "bod"] as const;
const RO_DEST_IDS = ["pvh", "gmi", "jip", "cco", "vha"] as const;
const TO_DEST_IDS = ["pmw", "taq", "ntv", "mtr", "sfx", "pta"] as const;
const AC_DEST_IDS = ["rbr", "xap", "brl", "czs", "asb"] as const;
const RR_DEST_IDS = ["bvb", "pac", "tpq", "uir"] as const;
const PA_DEST_IDS = ["bel", "mrj", "cmb", "stm", "alt", "sal", "alg", "bra"] as const;
const AP_DEST_IDS = ["mcp", "maz", "oia", "sdn"] as const;
const AM_DEST_IDS = ["man", "pfg", "nai", "pin", "ita", "tef", "sgc"] as const;
const RNSUL_DEST_IDS = ["baia-formosa", "barra-do-cunhau"] as const;
const AR_DEST_IDS = ["brc", "vla", "ush", "ecf", "mdz", "cba", "sla", "igr", "elc", "pmy"] as const;
const UY_DEST_IDS = ["mvd", "pdp", "jin", "col", "carm", "cpo", "pdd", "lpa", "pira", "day"] as const;
const MOS_ICA_DEST_IDS = ["mos", "ica"] as const;
const CND_DEST_IDS = ["cnd"] as const;
const CAI_DEST_IDS = ["cai"] as const;

// Câmbio do ROTEIRO — REGRA DA COTAÇÃO DO DIA (decisão expressa de
// Adelci, 14/12/2026): o custo do dia e o total do roteiro refletem os
// preços PUBLICADOS de passeios e restaurantes mesmo em moeda
// estrangeira, convertidos pela cotação DO DIA em que o roteiro é
// montado — nada de taxa congelada. getFxRates() resolve as taxas de
// cada montagem em cascata: (1) cache do dia em settings
// ("fx_cache_v1"); (2) busca fresca numa API pública sem chave, que
// alimenta o cache; (3) o cache mais recente, mesmo vencido; (4) a
// tabela estática abaixo, ÚLTIMO fallback (cotações comerciais de
// 14/12/2026), só para um banco que nunca buscou nem cacheou. Vale SÓ
// para o buildItinerary — a BUSCA (searchTrip) continua sem converter,
// e a ficha de cada item continua exibindo o preço oficial na moeda
// original.
const FX_BRL = { USD: 5.77, EUR: 6.26, ARS: 0.00353, UYU: 0.139 } as const;
const FX_DATE = "14/12/2026";

type FxRates = { USD: number; EUR: number; ARS: number; UYU: number };

// Faixas sãs de cada taxa (R$ por 1 unidade da moeda): uma cotação fora
// da faixa é tratada como inválida e a cascata de fallback assume —
// protege contra resposta corrompida da API ou cache adulterado.
const FX_SANE: Record<keyof FxRates, readonly [number, number]> = {
  USD: [3, 10],
  EUR: [3, 12],
  ARS: [0.001, 0.01],
  UYU: [0.05, 0.3],
};

export function fxRatesSane(r: unknown): r is FxRates {
  if (typeof r !== "object" || r === null) return false;
  const rec = r as Record<string, unknown>;
  return (Object.keys(FX_SANE) as (keyof FxRates)[]).every((k) => {
    const v = rec[k];
    const faixa = FX_SANE[k];
    return typeof v === "number" && Number.isFinite(v) && v >= faixa[0] && v <= faixa[1];
  });
}

// Converte a resposta de https://open.er-api.com/v6/latest/USD —
// { result: "success", rates: { BRL, EUR, ARS, UYU, ... } }, com as
// taxas POR 1 USD — para "R$ por 1 unidade de cada moeda": a taxa de X
// é rates.BRL / rates.X (e a do próprio USD é rates.BRL). Qualquer
// desvio de formato ou taxa fora da faixa sã devolve null.
export function fxRatesFromApiPayload(payload: unknown): FxRates | null {
  if (typeof payload !== "object" || payload === null) return null;
  const p = payload as { result?: unknown; rates?: unknown };
  if (p.result !== "success") return null;
  if (typeof p.rates !== "object" || p.rates === null) return null;
  const r = p.rates as Record<string, unknown>;
  const num = (v: unknown): number | null =>
    typeof v === "number" && Number.isFinite(v) && v > 0 ? v : null;
  const brl = num(r.BRL);
  const eur = num(r.EUR);
  const ars = num(r.ARS);
  const uyu = num(r.UYU);
  if (brl === null || eur === null || ars === null || uyu === null) return null;
  const rates: FxRates = { USD: brl, EUR: brl / eur, ARS: brl / ars, UYU: brl / uyu };
  return fxRatesSane(rates) ? rates : null;
}

// Data de hoje (AAAA-MM-DD) no fuso do usuário, America/Fortaleza — é
// ela que decide se o cache do câmbio ainda é "do dia".
export function fxTodayISO(now: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Fortaleza",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  return `${get("year")}-${get("month")}-${get("day")}`;
}

// "2026-12-14" → "14/12/2026" (rótulo da data exibido na nota do roteiro).
function fxDateLabelBR(iso: string): string {
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
}

function fmtFx(v: number, digits: number): string {
  return v.toLocaleString("pt-BR", { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

const FX_CACHE_KEY = "fx_cache_v1";

interface FxCache {
  date: string; // AAAA-MM-DD (America/Fortaleza)
  rates: FxRates;
}

function parseFxCache(raw: string | null): FxCache | null {
  if (!raw) return null;
  try {
    const j = JSON.parse(raw) as { date?: unknown; rates?: unknown };
    if (typeof j.date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(j.date)) return null;
    if (!fxRatesSane(j.rates)) return null;
    return { date: j.date, rates: j.rates };
  } catch {
    return null;
  }
}

// Taxas EFETIVAS de uma montagem de roteiro, com o rótulo da data a que
// elas pertencem (DD/MM/AAAA). Nunca lança: qualquer falha de rede,
// formato ou banco cai para o próximo degrau da cascata descrita no
// cabeçalho desta seção.
async function getFxRates(db: Db): Promise<{ rates: FxRates; dateLabel: string }> {
  const today = fxTodayISO();
  const cache = parseFxCache(await getSetting(db, FX_CACHE_KEY));
  if (cache && cache.date === today) {
    return { rates: cache.rates, dateLabel: fxDateLabelBR(cache.date) };
  }
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 3000);
    let payload: unknown;
    try {
      const res = await fetch("https://open.er-api.com/v6/latest/USD", { signal: ctrl.signal });
      if (!res.ok) throw new Error(`fx http ${res.status}`);
      payload = await res.json();
    } finally {
      clearTimeout(timer);
    }
    const rates = fxRatesFromApiPayload(payload);
    if (!rates) throw new Error("fx payload inválido");
    // Alimenta o cache do dia; se a gravação falhar, as taxas frescas
    // desta montagem continuam valendo.
    try {
      await setSetting(db, FX_CACHE_KEY, JSON.stringify({ date: today, rates } satisfies FxCache));
    } catch {
      // segue com as taxas frescas
    }
    return { rates, dateLabel: fxDateLabelBR(today) };
  } catch {
    if (cache) return { rates: cache.rates, dateLabel: fxDateLabelBR(cache.date) };
    return { rates: { ...FX_BRL }, dateLabel: FX_DATE };
  }
}

function seedDestRow(d: SeedDest) {
  return {
    id: d.id,
    name: d.nome,
    micro: d.micro,
    lat: d.lat,
    lon: d.lon,
    hotelDia: d.hotelDia ?? null,
    hotelDiaAlta: d.hotelDiaAlta ?? null,
    hotelDiaAltaNote: d.hotelDiaAltaNote ?? null,
    alimDia: d.alimDia ?? null,
    taxaFixa: d.taxaFixa ?? 0,
    taxaDia: d.taxaDia ?? 0,
    taxaUnica: d.taxaUnica ?? 0,
    vooBase: d.vooBase ?? null,
    vooKm: d.vooKm ?? null,
    roadJson: d.road ? JSON.stringify(d.road) : null,
    pop: d.pop ?? null,
    desloc: d.desloc ?? null,
    nota: d.nota ?? null,
    fitJson: d.fit ? JSON.stringify(d.fit) : null,
    snapJson: d.snap ? JSON.stringify(d.snap) : null,
    snapFr: d.snapFr ?? null,
    snapHrec: d.snapHrec ?? null,
    snapNote: d.snapNote ?? null,
    transferH: d.transferH ?? 0,
    busca: d.busca ?? null,
    img: d.img ?? null,
    alt: d.alt ?? null,
    mediaJson: SEED.destMedia[d.id] ? JSON.stringify(SEED.destMedia[d.id]) : null,
  };
}

function seedHotelRow(destId: string, h: SeedHotel) {
  return {
    destId,
    name: h.nome,
    tipo: h.tipo ?? null,
    diaria: h.diaria ?? null,
    diariaExt: h.diariaExt ?? null,
    nota: h.nota ?? null,
    aval: h.aval ?? null,
    fonteNota: h.fonteNota ?? null,
    voucher: h.voucher ?? null,
    apelidos: h.apelidos ?? null,
    site: h.site ?? null,
    reserva: h.reserva ?? null,
    tel: h.tel ?? null,
    whats: h.whats ?? null,
    whatsMsg: h.whatsMsg ?? null,
    email: h.email ?? null,
    agoda: h.agoda ?? null,
    endereco: h.endereco ?? null,
    lat: h.lat ?? null,
    lon: h.lon ?? null,
    pq: h.pq ?? null,
    mediaJson: SEED.hotelMedia[`${destId}|${h.nome}`]
      ? JSON.stringify(SEED.hotelMedia[`${destId}|${h.nome}`])
      : null,
  };
}

function seedEstabRow(destId: string, e: SeedEstab) {
  return {
    destId,
    name: e.nome,
    tipo: e.tipo ?? null,
    rExt: e.rExt ?? null,
    nAval: e.nAval ?? null,
    fonteNota: e.fonteNota ?? null,
    ticket: e.ticket ?? null,
    ticketExt: e.ticketExt ?? null,
    parceiro: e.parceiro ? 1 : 0,
    voucher: e.voucher ?? null,
    fluxo: e.fluxo ?? null,
    pq: e.pq ?? null,
    site: e.site ?? null,
    whats: e.whats ?? null,
    tel: e.tel ?? null,
    email: e.email ?? null,
    endereco: e.endereco ?? null,
    lat: e.lat ?? ESTAB_COORDS[`${destId}|${e.nome}`]?.lat ?? null,
    lon: e.lon ?? ESTAB_COORDS[`${destId}|${e.nome}`]?.lon ?? null,
    cardapioFonte: e.cardapioFonte ?? null,
    cardapioUrl: e.cardapioUrl ?? null,
    horarioTxt: e.horarioTxt ?? null,
    abreAlmoco: e.abreAlmoco == null ? null : e.abreAlmoco ? 1 : 0,
    abreJantar: e.abreJantar == null ? null : e.abreJantar ? 1 : 0,
    mediaJson: SEED.estabMedia[`${destId}|${e.nome}`]
      ? JSON.stringify(SEED.estabMedia[`${destId}|${e.nome}`])
      : null,
  };
}

function seedTourRow(destId: string, t: SeedTour) {
  return {
    destId,
    name: t.nome,
    tipo: t.tipo ?? null,
    descricao: t.descricao ?? null,
    preco: t.preco ?? null,
    precoExt: t.precoExt ?? null,
    precoTipo: t.precoTipo ?? ("pessoa" as const),
    duracao: t.duracao ?? null,
    horarioSaida: t.horarioSaida ?? null,
    inclui: t.inclui ?? null,
    operadora: t.operadora ?? null,
    site: t.site ?? null,
    whats: t.whats ?? null,
    tel: t.tel ?? null,
    email: t.email ?? null,
    voucher: t.voucher ?? null,
    parceiro: t.parceiro ? 1 : 0,
    rExt: t.rExt ?? null,
    nAval: t.nAval ?? null,
    fonteNota: t.fonteNota ?? null,
    fluxo: t.fluxo ?? null,
    pq: t.pq ?? null,
    fonte: t.fonte ?? null,
    fonteUrl: t.fonteUrl ?? null,
    mediaJson: SEED.tourMedia[`${destId}|${t.nome}`]
      ? JSON.stringify(SEED.tourMedia[`${destId}|${t.nome}`])
      : null,
    ativo: 1,
  };
}

async function loadPernambuco(db: Db): Promise<{
  loaded: boolean;
  destinations: number;
  hotels: number;
  establishments: number;
  tours: number;
  menuItems: number;
}> {
  const marker = await getSetting(db, "pernambuco_v1");
  if (marker) {
    return { loaded: false, destinations: 0, hotels: 0, establishments: 0, tours: 0, menuItems: 0 };
  }
  let hotels = 0;
  let establishments = 0;
  let tours = 0;
  let menuItems = 0;
  for (const destId of PE_DEST_IDS) {
    const seedDest = SEED.destinations.find((d) => d.id === destId);
    if (!seedDest) continue;
    const row = seedDestRow(seedDest);
    const existingDest = await db
      .select()
      .from(schema.destinations)
      .where(eq(schema.destinations.id, destId));
    if (existingDest.length > 0) {
      await db.update(schema.destinations).set(row).where(eq(schema.destinations.id, destId));
    } else {
      await db.insert(schema.destinations).values(row);
    }
    // Swap the catalog rows of this destination for the collected base.
    const oldEstabs = await db
      .select()
      .from(schema.establishments)
      .where(eq(schema.establishments.destId, destId));
    for (const e of oldEstabs) {
      await db.delete(schema.menuItems).where(eq(schema.menuItems.establishmentId, e.id));
    }
    await db.delete(schema.establishments).where(eq(schema.establishments.destId, destId));
    await db.delete(schema.hotels).where(eq(schema.hotels.destId, destId));
    await db.delete(schema.tours).where(eq(schema.tours.destId, destId));

    const hotelRows = (SEED.hotels[destId] ?? []).map((h) => seedHotelRow(destId, h));
    if (hotelRows.length > 0) await db.insert(schema.hotels).values(hotelRows);
    hotels += hotelRows.length;

    const estabRows = (SEED.establishments[destId] ?? []).map((e) => seedEstabRow(destId, e));
    const insertedEstabs =
      estabRows.length > 0 ? await db.insert(schema.establishments).values(estabRows).returning() : [];
    establishments += insertedEstabs.length;
    const estabByName = new Map(insertedEstabs.map((e) => [e.name, e]));
    for (const [key, items] of Object.entries(SEED.menus)) {
      const [menuDest, estabName] = key.split("|");
      if (menuDest !== destId || !estabName) continue;
      const estab = estabByName.get(estabName);
      if (!estab || items.length === 0) continue;
      await db.insert(schema.menuItems).values(
        items.map((m, i) => ({
          establishmentId: estab.id,
          nome: m.nome,
          descricao: m.descricao ?? null,
          preco: m.preco ?? null,
          categoria: m.categoria ?? null,
          ordem: i,
        })),
      );
      menuItems += items.length;
    }

    const tourRows = (SEED.tours[destId] ?? []).map((t) => seedTourRow(destId, t));
    if (tourRows.length > 0) await db.insert(schema.tours).values(tourRows);
    tours += tourRows.length;
  }
  await setSetting(db, "pernambuco_v1", new Date().toISOString());
  return { loaded: true, destinations: PE_DEST_IDS.length, hotels, establishments, tours, menuItems };
}

// One-time load of the Alagoas base collected on 12/12/2026 (see seed-al.ts):
// Maceió, Maragogi, Japaratinga, São Miguel dos Milagres, Barra de São
// Miguel (com Praia do Francês) and Piranhas. Same shape as loadPernambuco:
// upserts each destination and swaps its catalog rows for the collected
// base, guarded by the "alagoas_v1" settings marker so owner edits made
// after the load are never overwritten.
async function loadAlagoas(db: Db): Promise<{
  loaded: boolean;
  destinations: number;
  hotels: number;
  establishments: number;
  tours: number;
  menuItems: number;
}> {
  const marker = await getSetting(db, "alagoas_v1");
  if (marker) {
    return { loaded: false, destinations: 0, hotels: 0, establishments: 0, tours: 0, menuItems: 0 };
  }
  let hotels = 0;
  let establishments = 0;
  let tours = 0;
  let menuItems = 0;
  for (const destId of AL_DEST_IDS) {
    const seedDest = SEED.destinations.find((d) => d.id === destId);
    if (!seedDest) continue;
    const row = seedDestRow(seedDest);
    const existingDest = await db
      .select()
      .from(schema.destinations)
      .where(eq(schema.destinations.id, destId));
    if (existingDest.length > 0) {
      await db.update(schema.destinations).set(row).where(eq(schema.destinations.id, destId));
    } else {
      await db.insert(schema.destinations).values(row);
    }
    const oldEstabs = await db
      .select()
      .from(schema.establishments)
      .where(eq(schema.establishments.destId, destId));
    for (const e of oldEstabs) {
      await db.delete(schema.menuItems).where(eq(schema.menuItems.establishmentId, e.id));
    }
    await db.delete(schema.establishments).where(eq(schema.establishments.destId, destId));
    await db.delete(schema.hotels).where(eq(schema.hotels.destId, destId));
    await db.delete(schema.tours).where(eq(schema.tours.destId, destId));

    const hotelRows = (SEED.hotels[destId] ?? []).map((h) => seedHotelRow(destId, h));
    if (hotelRows.length > 0) await db.insert(schema.hotels).values(hotelRows);
    hotels += hotelRows.length;

    const estabRows = (SEED.establishments[destId] ?? []).map((e) => seedEstabRow(destId, e));
    const insertedEstabs =
      estabRows.length > 0 ? await db.insert(schema.establishments).values(estabRows).returning() : [];
    establishments += insertedEstabs.length;
    const estabByName = new Map(insertedEstabs.map((e) => [e.name, e]));
    for (const [key, items] of Object.entries(SEED.menus)) {
      const [menuDest, estabName] = key.split("|");
      if (menuDest !== destId || !estabName) continue;
      const estab = estabByName.get(estabName);
      if (!estab || items.length === 0) continue;
      await db.insert(schema.menuItems).values(
        items.map((m, i) => ({
          establishmentId: estab.id,
          nome: m.nome,
          descricao: m.descricao ?? null,
          preco: m.preco ?? null,
          categoria: m.categoria ?? null,
          ordem: i,
        })),
      );
      menuItems += items.length;
    }

    const tourRows = (SEED.tours[destId] ?? []).map((t) => seedTourRow(destId, t));
    if (tourRows.length > 0) await db.insert(schema.tours).values(tourRows);
    tours += tourRows.length;
  }
  await setSetting(db, "alagoas_v1", new Date().toISOString());
  return { loaded: true, destinations: AL_DEST_IDS.length, hotels, establishments, tours, menuItems };
}

// One-time load of the Bahia base collected on 12/12/2026 (see seed-ba.ts):
// Salvador, Morro de São Paulo, Porto Seguro, Arraial d'Ajuda, Trancoso,
// Caraíva, Ilhéus, Itacaré and Maraú/Barra Grande. Same shape as
// loadAlagoas: upserts each destination and swaps its catalog rows for the
// collected base, guarded by the "bahia_v1" settings marker so owner edits
// made after the load are never overwritten. Trancoso houses enter without
// a daily rate on purpose (their only rates come from a 2021 price survey).
async function loadBahia(db: Db): Promise<{
  loaded: boolean;
  destinations: number;
  hotels: number;
  establishments: number;
  tours: number;
  menuItems: number;
}> {
  const marker = await getSetting(db, "bahia_v1");
  if (marker) {
    return { loaded: false, destinations: 0, hotels: 0, establishments: 0, tours: 0, menuItems: 0 };
  }
  let hotels = 0;
  let establishments = 0;
  let tours = 0;
  let menuItems = 0;
  for (const destId of BA_DEST_IDS) {
    const seedDest = SEED.destinations.find((d) => d.id === destId);
    if (!seedDest) continue;
    const row = seedDestRow(seedDest);
    const existingDest = await db
      .select()
      .from(schema.destinations)
      .where(eq(schema.destinations.id, destId));
    if (existingDest.length > 0) {
      await db.update(schema.destinations).set(row).where(eq(schema.destinations.id, destId));
    } else {
      await db.insert(schema.destinations).values(row);
    }
    const oldEstabs = await db
      .select()
      .from(schema.establishments)
      .where(eq(schema.establishments.destId, destId));
    for (const e of oldEstabs) {
      await db.delete(schema.menuItems).where(eq(schema.menuItems.establishmentId, e.id));
    }
    await db.delete(schema.establishments).where(eq(schema.establishments.destId, destId));
    await db.delete(schema.hotels).where(eq(schema.hotels.destId, destId));
    await db.delete(schema.tours).where(eq(schema.tours.destId, destId));

    const hotelRows = (SEED.hotels[destId] ?? []).map((h) => seedHotelRow(destId, h));
    if (hotelRows.length > 0) await db.insert(schema.hotels).values(hotelRows);
    hotels += hotelRows.length;

    const estabRows = (SEED.establishments[destId] ?? []).map((e) => seedEstabRow(destId, e));
    const insertedEstabs =
      estabRows.length > 0 ? await db.insert(schema.establishments).values(estabRows).returning() : [];
    establishments += insertedEstabs.length;
    const estabByName = new Map(insertedEstabs.map((e) => [e.name, e]));
    for (const [key, items] of Object.entries(SEED.menus)) {
      const [menuDest, estabName] = key.split("|");
      if (menuDest !== destId || !estabName) continue;
      const estab = estabByName.get(estabName);
      if (!estab || items.length === 0) continue;
      await db.insert(schema.menuItems).values(
        items.map((m, i) => ({
          establishmentId: estab.id,
          nome: m.nome,
          descricao: m.descricao ?? null,
          preco: m.preco ?? null,
          categoria: m.categoria ?? null,
          ordem: i,
        })),
      );
      menuItems += items.length;
    }

    const tourRows = (SEED.tours[destId] ?? []).map((t) => seedTourRow(destId, t));
    if (tourRows.length > 0) await db.insert(schema.tours).values(tourRows);
    tours += tourRows.length;
  }
  await setSetting(db, "bahia_v1", new Date().toISOString());
  return { loaded: true, destinations: BA_DEST_IDS.length, hotels, establishments, tours, menuItems };
}

// One-time load of the Ceará base collected on 12/12/2026 (see seed-ce.ts):
// Fortaleza, Aquiraz/Porto das Dunas, Jericoacoara, Camocim, Canoa
// Quebrada, Beberibe, Cumbuco and Flecheiras/Mundaú. Same shape as
// loadBahia: upserts each destination and swaps its catalog rows for the
// collected base, guarded by the "ceara_v1" settings marker so owner edits
// made after the load are never overwritten. Jericoacoara's destination
// fee is the TTS of Jijoca (R$ 41.50/person/10 days); the National Park
// fee is suspended by court order and is deliberately not registered.
async function loadCeara(db: Db): Promise<{
  loaded: boolean;
  destinations: number;
  hotels: number;
  establishments: number;
  tours: number;
  menuItems: number;
}> {
  const marker = await getSetting(db, "ceara_v1");
  if (marker) {
    return { loaded: false, destinations: 0, hotels: 0, establishments: 0, tours: 0, menuItems: 0 };
  }
  let hotels = 0;
  let establishments = 0;
  let tours = 0;
  let menuItems = 0;
  for (const destId of CE_DEST_IDS) {
    const seedDest = SEED.destinations.find((d) => d.id === destId);
    if (!seedDest) continue;
    const row = seedDestRow(seedDest);
    const existingDest = await db
      .select()
      .from(schema.destinations)
      .where(eq(schema.destinations.id, destId));
    if (existingDest.length > 0) {
      await db.update(schema.destinations).set(row).where(eq(schema.destinations.id, destId));
    } else {
      await db.insert(schema.destinations).values(row);
    }
    const oldEstabs = await db
      .select()
      .from(schema.establishments)
      .where(eq(schema.establishments.destId, destId));
    for (const e of oldEstabs) {
      await db.delete(schema.menuItems).where(eq(schema.menuItems.establishmentId, e.id));
    }
    await db.delete(schema.establishments).where(eq(schema.establishments.destId, destId));
    await db.delete(schema.hotels).where(eq(schema.hotels.destId, destId));
    await db.delete(schema.tours).where(eq(schema.tours.destId, destId));

    const hotelRows = (SEED.hotels[destId] ?? []).map((h) => seedHotelRow(destId, h));
    if (hotelRows.length > 0) await db.insert(schema.hotels).values(hotelRows);
    hotels += hotelRows.length;

    const estabRows = (SEED.establishments[destId] ?? []).map((e) => seedEstabRow(destId, e));
    const insertedEstabs =
      estabRows.length > 0 ? await db.insert(schema.establishments).values(estabRows).returning() : [];
    establishments += insertedEstabs.length;
    const estabByName = new Map(insertedEstabs.map((e) => [e.name, e]));
    for (const [key, items] of Object.entries(SEED.menus)) {
      const [menuDest, estabName] = key.split("|");
      if (menuDest !== destId || !estabName) continue;
      const estab = estabByName.get(estabName);
      if (!estab || items.length === 0) continue;
      await db.insert(schema.menuItems).values(
        items.map((m, i) => ({
          establishmentId: estab.id,
          nome: m.nome,
          descricao: m.descricao ?? null,
          preco: m.preco ?? null,
          categoria: m.categoria ?? null,
          ordem: i,
        })),
      );
      menuItems += items.length;
    }

    const tourRows = (SEED.tours[destId] ?? []).map((t) => seedTourRow(destId, t));
    if (tourRows.length > 0) await db.insert(schema.tours).values(tourRows);
    tours += tourRows.length;
  }
  await setSetting(db, "ceara_v1", new Date().toISOString());
  return { loaded: true, destinations: CE_DEST_IDS.length, hotels, establishments, tours, menuItems };
}

// loadSergipe: upserts each destination and swaps its catalog rows for the
// collected base, guarded by the "sergipe_v1" settings marker so owner
// edits made after the load are never overwritten. The Vidam Hotel is the
// former Radisson (closed brand) — only the Vidam entry exists; the
// Oceanário ticket is the current R$ 44 / R$ 22 and the Crôa do Goré price
// is registered as the R$ 80–180 range with sources, never a single
// invented number.
async function loadSergipe(db: Db): Promise<{
  loaded: boolean;
  destinations: number;
  hotels: number;
  establishments: number;
  tours: number;
  menuItems: number;
}> {
  const marker = await getSetting(db, "sergipe_v1");
  if (marker) {
    return { loaded: false, destinations: 0, hotels: 0, establishments: 0, tours: 0, menuItems: 0 };
  }
  let hotels = 0;
  let establishments = 0;
  let tours = 0;
  let menuItems = 0;
  for (const destId of SE_DEST_IDS) {
    const seedDest = SEED.destinations.find((d) => d.id === destId);
    if (!seedDest) continue;
    const row = seedDestRow(seedDest);
    const existingDest = await db
      .select()
      .from(schema.destinations)
      .where(eq(schema.destinations.id, destId));
    if (existingDest.length > 0) {
      await db.update(schema.destinations).set(row).where(eq(schema.destinations.id, destId));
    } else {
      await db.insert(schema.destinations).values(row);
    }
    const oldEstabs = await db
      .select()
      .from(schema.establishments)
      .where(eq(schema.establishments.destId, destId));
    for (const e of oldEstabs) {
      await db.delete(schema.menuItems).where(eq(schema.menuItems.establishmentId, e.id));
    }
    await db.delete(schema.establishments).where(eq(schema.establishments.destId, destId));
    await db.delete(schema.hotels).where(eq(schema.hotels.destId, destId));
    await db.delete(schema.tours).where(eq(schema.tours.destId, destId));

    const hotelRows = (SEED.hotels[destId] ?? []).map((h) => seedHotelRow(destId, h));
    if (hotelRows.length > 0) await db.insert(schema.hotels).values(hotelRows);
    hotels += hotelRows.length;

    const estabRows = (SEED.establishments[destId] ?? []).map((e) => seedEstabRow(destId, e));
    const insertedEstabs =
      estabRows.length > 0 ? await db.insert(schema.establishments).values(estabRows).returning() : [];
    establishments += insertedEstabs.length;
    const estabByName = new Map(insertedEstabs.map((e) => [e.name, e]));
    for (const [key, items] of Object.entries(SEED.menus)) {
      const [menuDest, estabName] = key.split("|");
      if (menuDest !== destId || !estabName) continue;
      const estab = estabByName.get(estabName);
      if (!estab || items.length === 0) continue;
      await db.insert(schema.menuItems).values(
        items.map((m, i) => ({
          establishmentId: estab.id,
          nome: m.nome,
          descricao: m.descricao ?? null,
          preco: m.preco ?? null,
          categoria: m.categoria ?? null,
          ordem: i,
        })),
      );
      menuItems += items.length;
    }

    const tourRows = (SEED.tours[destId] ?? []).map((t) => seedTourRow(destId, t));
    if (tourRows.length > 0) await db.insert(schema.tours).values(tourRows);
    tours += tourRows.length;
  }
  await setSetting(db, "sergipe_v1", new Date().toISOString());
  return { loaded: true, destinations: SE_DEST_IDS.length, hotels, establishments, tours, menuItems };
}

// loadPiaui: upserts each destination and swaps its catalog rows for the
// collected base, guarded by the "piaui_v1" settings marker so owner
// edits made after the load are never overwritten. The Delta tours board
// at the Porto dos Tatus (Ilha Grande), never at the Porto das Barcas;
// Teresina's Premium band is empty on purpose and the Real Palace / OYO
// Real Palace rows are kept separate, never merged.
async function loadPiaui(db: Db): Promise<{
  loaded: boolean;
  destinations: number;
  hotels: number;
  establishments: number;
  tours: number;
  menuItems: number;
}> {
  const marker = await getSetting(db, "piaui_v1");
  if (marker) {
    return { loaded: false, destinations: 0, hotels: 0, establishments: 0, tours: 0, menuItems: 0 };
  }
  let hotels = 0;
  let establishments = 0;
  let tours = 0;
  let menuItems = 0;
  for (const destId of PI_DEST_IDS) {
    const seedDest = SEED.destinations.find((d) => d.id === destId);
    if (!seedDest) continue;
    const row = seedDestRow(seedDest);
    const existingDest = await db
      .select()
      .from(schema.destinations)
      .where(eq(schema.destinations.id, destId));
    if (existingDest.length > 0) {
      await db.update(schema.destinations).set(row).where(eq(schema.destinations.id, destId));
    } else {
      await db.insert(schema.destinations).values(row);
    }
    const oldEstabs = await db
      .select()
      .from(schema.establishments)
      .where(eq(schema.establishments.destId, destId));
    for (const e of oldEstabs) {
      await db.delete(schema.menuItems).where(eq(schema.menuItems.establishmentId, e.id));
    }
    await db.delete(schema.establishments).where(eq(schema.establishments.destId, destId));
    await db.delete(schema.hotels).where(eq(schema.hotels.destId, destId));
    await db.delete(schema.tours).where(eq(schema.tours.destId, destId));

    const hotelRows = (SEED.hotels[destId] ?? []).map((h) => seedHotelRow(destId, h));
    if (hotelRows.length > 0) await db.insert(schema.hotels).values(hotelRows);
    hotels += hotelRows.length;

    const estabRows = (SEED.establishments[destId] ?? []).map((e) => seedEstabRow(destId, e));
    const insertedEstabs =
      estabRows.length > 0 ? await db.insert(schema.establishments).values(estabRows).returning() : [];
    establishments += insertedEstabs.length;
    const estabByName = new Map(insertedEstabs.map((e) => [e.name, e]));
    for (const [key, items] of Object.entries(SEED.menus)) {
      const [menuDest, estabName] = key.split("|");
      if (menuDest !== destId || !estabName) continue;
      const estab = estabByName.get(estabName);
      if (!estab || items.length === 0) continue;
      await db.insert(schema.menuItems).values(
        items.map((m, i) => ({
          establishmentId: estab.id,
          nome: m.nome,
          descricao: m.descricao ?? null,
          preco: m.preco ?? null,
          categoria: m.categoria ?? null,
          ordem: i,
        })),
      );
      menuItems += items.length;
    }

    const tourRows = (SEED.tours[destId] ?? []).map((t) => seedTourRow(destId, t));
    if (tourRows.length > 0) await db.insert(schema.tours).values(tourRows);
    tours += tourRows.length;
  }
  await setSetting(db, "piaui_v1", new Date().toISOString());
  return { loaded: true, destinations: PI_DEST_IDS.length, hotels, establishments, tours, menuItems };
}

// loadMaranhao: upserts each destination and swaps its catalog rows for the
// collected base, guarded by the "maranhao_v1" settings marker so owner
// edits made after the load are never overwritten. The Lençóis park entry
// is R$ 0 (ICMBio) and the Barreirinhas TMTH is NOT being charged — neither
// appears as a current cost; Santo Amaro's TTS (R$ 10/person/3 days) is the
// destination's taxaUnica. Carolina's id is "crl" and Barreirinhas' "brr"
// ("car" is Caraíva/BA, "bar" is Barra dos Coqueiros/SE).
async function loadMaranhao(db: Db): Promise<{
  loaded: boolean;
  destinations: number;
  hotels: number;
  establishments: number;
  tours: number;
  menuItems: number;
}> {
  const marker = await getSetting(db, "maranhao_v1");
  if (marker) {
    return { loaded: false, destinations: 0, hotels: 0, establishments: 0, tours: 0, menuItems: 0 };
  }
  let hotels = 0;
  let establishments = 0;
  let tours = 0;
  let menuItems = 0;
  for (const destId of MA_DEST_IDS) {
    const seedDest = SEED.destinations.find((d) => d.id === destId);
    if (!seedDest) continue;
    const row = seedDestRow(seedDest);
    const existingDest = await db
      .select()
      .from(schema.destinations)
      .where(eq(schema.destinations.id, destId));
    if (existingDest.length > 0) {
      await db.update(schema.destinations).set(row).where(eq(schema.destinations.id, destId));
    } else {
      await db.insert(schema.destinations).values(row);
    }
    const oldEstabs = await db
      .select()
      .from(schema.establishments)
      .where(eq(schema.establishments.destId, destId));
    for (const e of oldEstabs) {
      await db.delete(schema.menuItems).where(eq(schema.menuItems.establishmentId, e.id));
    }
    await db.delete(schema.establishments).where(eq(schema.establishments.destId, destId));
    await db.delete(schema.hotels).where(eq(schema.hotels.destId, destId));
    await db.delete(schema.tours).where(eq(schema.tours.destId, destId));

    const hotelRows = (SEED.hotels[destId] ?? []).map((h) => seedHotelRow(destId, h));
    if (hotelRows.length > 0) await db.insert(schema.hotels).values(hotelRows);
    hotels += hotelRows.length;

    const estabRows = (SEED.establishments[destId] ?? []).map((e) => seedEstabRow(destId, e));
    const insertedEstabs =
      estabRows.length > 0 ? await db.insert(schema.establishments).values(estabRows).returning() : [];
    establishments += insertedEstabs.length;
    const estabByName = new Map(insertedEstabs.map((e) => [e.name, e]));
    for (const [key, items] of Object.entries(SEED.menus)) {
      const [menuDest, estabName] = key.split("|");
      if (menuDest !== destId || !estabName) continue;
      const estab = estabByName.get(estabName);
      if (!estab || items.length === 0) continue;
      await db.insert(schema.menuItems).values(
        items.map((m, i) => ({
          establishmentId: estab.id,
          nome: m.nome,
          descricao: m.descricao ?? null,
          preco: m.preco ?? null,
          categoria: m.categoria ?? null,
          ordem: i,
        })),
      );
      menuItems += items.length;
    }

    const tourRows = (SEED.tours[destId] ?? []).map((t) => seedTourRow(destId, t));
    if (tourRows.length > 0) await db.insert(schema.tours).values(tourRows);
    tours += tourRows.length;
  }
  await setSetting(db, "maranhao_v1", new Date().toISOString());
  return { loaded: true, destinations: MA_DEST_IDS.length, hotels, establishments, tours, menuItems };
}

// loadSaoPaulo: upserts each destination and swaps its catalog rows for
// the collected base, guarded by the "saopaulo_v1" settings marker so
// owner edits made after the load are never overwritten. Ilhabela's TPA
// (R$ 48/car per entry, in force since 31/03/2026) is the destination's
// taxaUnica and Ubatuba's TPA (R$ 13.86/day per car, in force since
// 08/02/2023) its taxaDia; Guarujá's TPA (created, not in force) and
// Campos do Jordão's TPAM (sanctioned, collection unconfirmed) are never
// costs. Ids avoid collisions: "seb" (São Sebastião/Maresias — "mar" is
// Maracajaú/RN), "olp" (Olímpia — "oli" is Olinda/PE), "cps" (Campinas
// — "cam" is Camocim/CE). Monte Verde is in Camanducaia-MG and says so.
async function loadSaoPaulo(db: Db): Promise<{
  loaded: boolean;
  destinations: number;
  hotels: number;
  establishments: number;
  tours: number;
  menuItems: number;
}> {
  const marker = await getSetting(db, "saopaulo_v1");
  if (marker) {
    return { loaded: false, destinations: 0, hotels: 0, establishments: 0, tours: 0, menuItems: 0 };
  }
  let hotels = 0;
  let establishments = 0;
  let tours = 0;
  let menuItems = 0;
  for (const destId of SP_DEST_IDS) {
    const seedDest = SEED.destinations.find((d) => d.id === destId);
    if (!seedDest) continue;
    const row = seedDestRow(seedDest);
    const existingDest = await db
      .select()
      .from(schema.destinations)
      .where(eq(schema.destinations.id, destId));
    if (existingDest.length > 0) {
      await db.update(schema.destinations).set(row).where(eq(schema.destinations.id, destId));
    } else {
      await db.insert(schema.destinations).values(row);
    }
    const oldEstabs = await db
      .select()
      .from(schema.establishments)
      .where(eq(schema.establishments.destId, destId));
    for (const e of oldEstabs) {
      await db.delete(schema.menuItems).where(eq(schema.menuItems.establishmentId, e.id));
    }
    await db.delete(schema.establishments).where(eq(schema.establishments.destId, destId));
    await db.delete(schema.hotels).where(eq(schema.hotels.destId, destId));
    await db.delete(schema.tours).where(eq(schema.tours.destId, destId));

    const hotelRows = (SEED.hotels[destId] ?? []).map((h) => seedHotelRow(destId, h));
    if (hotelRows.length > 0) await db.insert(schema.hotels).values(hotelRows);
    hotels += hotelRows.length;

    const estabRows = (SEED.establishments[destId] ?? []).map((e) => seedEstabRow(destId, e));
    const insertedEstabs =
      estabRows.length > 0 ? await db.insert(schema.establishments).values(estabRows).returning() : [];
    establishments += insertedEstabs.length;
    const estabByName = new Map(insertedEstabs.map((e) => [e.name, e]));
    for (const [key, items] of Object.entries(SEED.menus)) {
      const [menuDest, estabName] = key.split("|");
      if (menuDest !== destId || !estabName) continue;
      const estab = estabByName.get(estabName);
      if (!estab || items.length === 0) continue;
      await db.insert(schema.menuItems).values(
        items.map((m, i) => ({
          establishmentId: estab.id,
          nome: m.nome,
          descricao: m.descricao ?? null,
          preco: m.preco ?? null,
          categoria: m.categoria ?? null,
          ordem: i,
        })),
      );
      menuItems += items.length;
    }

    const tourRows = (SEED.tours[destId] ?? []).map((t) => seedTourRow(destId, t));
    if (tourRows.length > 0) await db.insert(schema.tours).values(tourRows);
    tours += tourRows.length;
  }
  await setSetting(db, "saopaulo_v1", new Date().toISOString());
  return { loaded: true, destinations: SP_DEST_IDS.length, hotels, establishments, tours, menuItems };
}

// loadRioDeJaneiro: upserts each destination and swaps its catalog rows
// for the collected base, guarded by the "riodejaneiro_v1" settings
// marker so owner edits made after the load are never overwritten. The
// capital REUSES the pre-existing "rio" destination — its row is
// refreshed and its hotels/establishments/tours are replaced by the
// curated base; no second Rio destination is ever created. Arraial do
// Cabo's marina tariff (R$ 15/use, Lei nº 2.700/2025, in force since
// 15/12/2025) is the destination's taxaUnica; the Ilha Grande TTS
// (suspended since 11/11/2026), Paraty's TPAM (a bill only) and the
// capital's Taxa VIA Sustentável (approved, unsanctioned) are NEVER
// costs — alerts/pendencies only. Ids avoid collisions: "arc" (Arraial
// do Cabo — "arr" is Arraial d'Ajuda/BA), "saq" (Saquarema — "sac" is
// taken in Sergipe).
async function loadRioDeJaneiro(db: Db): Promise<{
  loaded: boolean;
  destinations: number;
  hotels: number;
  establishments: number;
  tours: number;
  menuItems: number;
}> {
  const marker = await getSetting(db, "riodejaneiro_v1");
  if (marker) {
    return { loaded: false, destinations: 0, hotels: 0, establishments: 0, tours: 0, menuItems: 0 };
  }
  let hotels = 0;
  let establishments = 0;
  let tours = 0;
  let menuItems = 0;
  for (const destId of RJ_DEST_IDS) {
    const seedDest = SEED.destinations.find((d) => d.id === destId);
    if (!seedDest) continue;
    const row = seedDestRow(seedDest);
    const existingDest = await db
      .select()
      .from(schema.destinations)
      .where(eq(schema.destinations.id, destId));
    if (existingDest.length > 0) {
      await db.update(schema.destinations).set(row).where(eq(schema.destinations.id, destId));
    } else {
      await db.insert(schema.destinations).values(row);
    }
    const oldEstabs = await db
      .select()
      .from(schema.establishments)
      .where(eq(schema.establishments.destId, destId));
    for (const e of oldEstabs) {
      await db.delete(schema.menuItems).where(eq(schema.menuItems.establishmentId, e.id));
    }
    await db.delete(schema.establishments).where(eq(schema.establishments.destId, destId));
    await db.delete(schema.hotels).where(eq(schema.hotels.destId, destId));
    await db.delete(schema.tours).where(eq(schema.tours.destId, destId));

    const hotelRows = (SEED.hotels[destId] ?? []).map((h) => seedHotelRow(destId, h));
    if (hotelRows.length > 0) await db.insert(schema.hotels).values(hotelRows);
    hotels += hotelRows.length;

    const estabRows = (SEED.establishments[destId] ?? []).map((e) => seedEstabRow(destId, e));
    const insertedEstabs =
      estabRows.length > 0 ? await db.insert(schema.establishments).values(estabRows).returning() : [];
    establishments += insertedEstabs.length;
    const estabByName = new Map(insertedEstabs.map((e) => [e.name, e]));
    for (const [key, items] of Object.entries(SEED.menus)) {
      const [menuDest, estabName] = key.split("|");
      if (menuDest !== destId || !estabName) continue;
      const estab = estabByName.get(estabName);
      if (!estab || items.length === 0) continue;
      await db.insert(schema.menuItems).values(
        items.map((m, i) => ({
          establishmentId: estab.id,
          nome: m.nome,
          descricao: m.descricao ?? null,
          preco: m.preco ?? null,
          categoria: m.categoria ?? null,
          ordem: i,
        })),
      );
      menuItems += items.length;
    }

    const tourRows = (SEED.tours[destId] ?? []).map((t) => seedTourRow(destId, t));
    if (tourRows.length > 0) await db.insert(schema.tours).values(tourRows);
    tours += tourRows.length;
  }
  await setSetting(db, "riodejaneiro_v1", new Date().toISOString());
  return { loaded: true, destinations: RJ_DEST_IDS.length, hotels, establishments, tours, menuItems };
}

// loadMinasGerais: upserts each destination and swaps its catalog rows
// for the collected base, guarded by the "minasgerais_v1" settings
// marker so owner edits made after the load are never overwritten.
// Monte Verde does NOT enter here (already live via the São Paulo
// load). No municipal tourism tax exists in any of the 15 destinations
// (official sources, 12/12/2026), so no destination fee is registered.
// Inhotim's official ticket is R$ 65/32.50 (the institute's own FAQ
// still showed R$ 60 — divergence recorded on the ficha); Mina da
// Passagem is R$ 290 cash-only; the Caraça official table is R$ 35
// weekdays / R$ 45 weekends-holidays (the Catas Altas city-hall page
// still shows the superseded R$ 20/30 table); Serra do Cipó park entry
// is FREE (ICMBio collection suspended) and Biribiri entry is FREE —
// the Biribiri concession fee is only a bill, never a cost; the Maria
// Fumaça has NO PRICE (operator changed to ABPF on 01/10/2026, the
// only table found expired 30/10/2026); São Lourenço's Parque das
// Águas has NO official number (guides diverge); Poços de Caldas uses
// the Citur attraction table and the Codemge Thermas table (the R$ 52
// × R$ 55 official divergence is on the ficha); Caxambu's Parque das
// Águas is R$ 10/5 (Codemge 01/08/2025). The Ouro Preto–Mariana tourist
// train (suspended until end-2028), the closed Igreja São Gonçalo
// Garcia (SJDR) and the "Hotel Radium" (a ruin — tour only) are never
// loaded as sellable items. Ids avoid collisions: "mna" (Mariana —
// "mar" is Maracajaú), "crc" (Serra do Caraça — "car" is Caraíva,
// "crl" is Carolina).
async function loadMinasGerais(db: Db): Promise<{
  loaded: boolean;
  destinations: number;
  hotels: number;
  establishments: number;
  tours: number;
  menuItems: number;
}> {
  const marker = await getSetting(db, "minasgerais_v1");
  if (marker) {
    return { loaded: false, destinations: 0, hotels: 0, establishments: 0, tours: 0, menuItems: 0 };
  }
  let hotels = 0;
  let establishments = 0;
  let tours = 0;
  let menuItems = 0;
  for (const destId of MG_DEST_IDS) {
    const seedDest = SEED.destinations.find((d) => d.id === destId);
    if (!seedDest) continue;
    const row = seedDestRow(seedDest);
    const existingDest = await db
      .select()
      .from(schema.destinations)
      .where(eq(schema.destinations.id, destId));
    if (existingDest.length > 0) {
      await db.update(schema.destinations).set(row).where(eq(schema.destinations.id, destId));
    } else {
      await db.insert(schema.destinations).values(row);
    }
    const oldEstabs = await db
      .select()
      .from(schema.establishments)
      .where(eq(schema.establishments.destId, destId));
    for (const e of oldEstabs) {
      await db.delete(schema.menuItems).where(eq(schema.menuItems.establishmentId, e.id));
    }
    await db.delete(schema.establishments).where(eq(schema.establishments.destId, destId));
    await db.delete(schema.hotels).where(eq(schema.hotels.destId, destId));
    await db.delete(schema.tours).where(eq(schema.tours.destId, destId));

    const hotelRows = (SEED.hotels[destId] ?? []).map((h) => seedHotelRow(destId, h));
    if (hotelRows.length > 0) await db.insert(schema.hotels).values(hotelRows);
    hotels += hotelRows.length;

    const estabRows = (SEED.establishments[destId] ?? []).map((e) => seedEstabRow(destId, e));
    const insertedEstabs =
      estabRows.length > 0 ? await db.insert(schema.establishments).values(estabRows).returning() : [];
    establishments += insertedEstabs.length;
    const estabByName = new Map(insertedEstabs.map((e) => [e.name, e]));
    for (const [key, items] of Object.entries(SEED.menus)) {
      const [menuDest, estabName] = key.split("|");
      if (menuDest !== destId || !estabName) continue;
      const estab = estabByName.get(estabName);
      if (!estab || items.length === 0) continue;
      await db.insert(schema.menuItems).values(
        items.map((m, i) => ({
          establishmentId: estab.id,
          nome: m.nome,
          descricao: m.descricao ?? null,
          preco: m.preco ?? null,
          categoria: m.categoria ?? null,
          ordem: i,
        })),
      );
      menuItems += items.length;
    }

    const tourRows = (SEED.tours[destId] ?? []).map((t) => seedTourRow(destId, t));
    if (tourRows.length > 0) await db.insert(schema.tours).values(tourRows);
    tours += tourRows.length;
  }
  await setSetting(db, "minasgerais_v1", new Date().toISOString());
  return { loaded: true, destinations: MG_DEST_IDS.length, hotels, establishments, tours, menuItems };
}

// loadEspiritoSanto: upserts each destination and swaps its catalog
// rows for the collected base, guarded by the "espiritosanto_v1"
// settings marker so owner edits made after the load are never
// overwritten. NO municipal tourism tax was located in any of the 11
// destinations (official sources, 12/12/2026), so no destination fee
// is registered. Five destinations (Anchieta/Iriri, Serra, Santa
// Teresa, Venda Nova do Imigrante and Conceição da Barra town) have NO
// published R$ rate at all — every ficha enters "sob consulta"; Serra's
// aggregators showed USD only (US$ 47–75), never converted. Pedra Azul
// park entry is FREE with mandatory booking (150/day); Itaúnas and
// Paulo César Vinha parks are FREE; Convento da Penha is FREE (the van
// diverges R$ 5 × R$ 6 × R$ 7 across the Sanctuary's own sources —
// recorded side by side, never chosen); Morro da Pescaria is R$ 5 with
// a VIGÊNCIA divergence (2023 decree × reported 2024 suspension ×
// 2025–26 guides charging again — ficha carries the alert, never
// affirms); the Terceira Ponte toll ENDED on 22/12/2023 and
// Guarapari's parking rotativo has been SUSPENDED since Jul/2024 —
// neither is ever a cost. The closed Museu Vale, the interdicted
// Morro do Moreno, the suspended Garoto factory internal tour, the
// cancelled Festa da Polenta 2026 and the non-existent "Pousada Buraco
// do Tatu" are never loaded as sellable items. Ids avoid collisions:
// "gpi" (Guarapari — "gua" is Guarujá), "sra" (Serra — "seb" is São
// Sebastião), "itn" (Itaúnas — "itc" is Itacaré), "smt" (São Mateus —
// "sam" is São Miguel do Gostoso).
async function loadEspiritoSanto(db: Db): Promise<{
  loaded: boolean;
  destinations: number;
  hotels: number;
  establishments: number;
  tours: number;
  menuItems: number;
}> {
  const marker = await getSetting(db, "espiritosanto_v1");
  if (marker) {
    return { loaded: false, destinations: 0, hotels: 0, establishments: 0, tours: 0, menuItems: 0 };
  }
  let hotels = 0;
  let establishments = 0;
  let tours = 0;
  let menuItems = 0;
  for (const destId of ES_DEST_IDS) {
    const seedDest = SEED.destinations.find((d) => d.id === destId);
    if (!seedDest) continue;
    const row = seedDestRow(seedDest);
    const existingDest = await db
      .select()
      .from(schema.destinations)
      .where(eq(schema.destinations.id, destId));
    if (existingDest.length > 0) {
      await db.update(schema.destinations).set(row).where(eq(schema.destinations.id, destId));
    } else {
      await db.insert(schema.destinations).values(row);
    }
    const oldEstabs = await db
      .select()
      .from(schema.establishments)
      .where(eq(schema.establishments.destId, destId));
    for (const e of oldEstabs) {
      await db.delete(schema.menuItems).where(eq(schema.menuItems.establishmentId, e.id));
    }
    await db.delete(schema.establishments).where(eq(schema.establishments.destId, destId));
    await db.delete(schema.hotels).where(eq(schema.hotels.destId, destId));
    await db.delete(schema.tours).where(eq(schema.tours.destId, destId));

    const hotelRows = (SEED.hotels[destId] ?? []).map((h) => seedHotelRow(destId, h));
    if (hotelRows.length > 0) await db.insert(schema.hotels).values(hotelRows);
    hotels += hotelRows.length;

    const estabRows = (SEED.establishments[destId] ?? []).map((e) => seedEstabRow(destId, e));
    const insertedEstabs =
      estabRows.length > 0 ? await db.insert(schema.establishments).values(estabRows).returning() : [];
    establishments += insertedEstabs.length;
    const estabByName = new Map(insertedEstabs.map((e) => [e.name, e]));
    for (const [key, items] of Object.entries(SEED.menus)) {
      const [menuDest, estabName] = key.split("|");
      if (menuDest !== destId || !estabName) continue;
      const estab = estabByName.get(estabName);
      if (!estab || items.length === 0) continue;
      await db.insert(schema.menuItems).values(
        items.map((m, i) => ({
          establishmentId: estab.id,
          nome: m.nome,
          descricao: m.descricao ?? null,
          preco: m.preco ?? null,
          categoria: m.categoria ?? null,
          ordem: i,
        })),
      );
      menuItems += items.length;
    }

    const tourRows = (SEED.tours[destId] ?? []).map((t) => seedTourRow(destId, t));
    if (tourRows.length > 0) await db.insert(schema.tours).values(tourRows);
    tours += tourRows.length;
  }
  await setSetting(db, "espiritosanto_v1", new Date().toISOString());
  return { loaded: true, destinations: ES_DEST_IDS.length, hotels, establishments, tours, menuItems };
}

// loadExpansaoRN: PROGRAMA +50 expansion of the five EXISTING Rio
// Grande do Norte destinations (Natal "nat", Praia da Pipa/Tibau do
// Sul "pip", São Miguel do Gostoso "gos", Touros "tou", Maracajaú
// "mar"): 215 new lodgings collected on 12/12/2026 with Google Places
// as the discovery base. Diária only where published in R$ — 65
// houses enter "sob consulta"; divergences are recorded side by side
// on each ficha, never averaged; WhatsApp only where the source
// explicitly labels it (5 houses). Unlike the state loads this one is
// INSERT-ONLY: the destinations already exist with curated rows, so
// nothing is deleted or overwritten (owner edits are preserved) — a
// house is inserted only when its normalized name (lowercase, no
// diacritics, non-alphanumerics collapsed) is not already present in
// that destination; the dedupe also applies within the incoming list.
// Guarded by the "expansao_rn_v1" settings marker. Touros closed at
// 22/50 and Maracajaú at 43/50: the municipalities' real commercial
// supply was exhausted in the sources — never padded. The permanently
// closed Pousada Barulho do Mar (Maracajaú) is NOT loaded. No hotel
// photos in this round (rule of the round).
async function loadExpansaoRN(db: Db): Promise<{
  loaded: boolean;
  destinations: number;
  hotels: number;
}> {
  const marker = await getSetting(db, "expansao_rn_v1");
  if (marker) {
    return { loaded: false, destinations: 0, hotels: 0 };
  }
  const normalizeName = (s: string): string =>
    s
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, " ")
      .trim();
  let hotels = 0;
  for (const destId of RNEXP_DEST_IDS) {
    const existing = await db
      .select()
      .from(schema.hotels)
      .where(eq(schema.hotels.destId, destId));
    const seen = new Set(existing.map((h) => normalizeName(h.name)));
    const rows: ReturnType<typeof seedHotelRow>[] = [];
    for (const h of RNEXP_HOTELS[destId] ?? []) {
      const key = normalizeName(h.nome);
      if (seen.has(key)) continue;
      seen.add(key);
      rows.push(seedHotelRow(destId, h));
    }
    if (rows.length > 0) await db.insert(schema.hotels).values(rows);
    hotels += rows.length;
  }
  await setSetting(db, "expansao_rn_v1", new Date().toISOString());
  return { loaded: true, destinations: RNEXP_DEST_IDS.length, hotels };
}

// loadRestaurantesRN: restaurant load of the five EXISTING Rio Grande
// do Norte destinations (Natal "nat", Praia da Pipa/Tibau do Sul "pip",
// São Miguel do Gostoso "gos", Touros "tou", Maracajaú "mar"): 179 new
// establishments collected on 12/12/2026 in
// dados_reais_2027-02-12/restaurantes_*.md (tou 15, nat 61, pip 38,
// gos 41, mar 24). Like the +50 expansion this load is INSERT-ONLY:
// the destinations already exist with curated rows, so nothing is
// deleted or overwritten (owner edits are preserved) — a house is
// inserted only when its normalized name (lowercase, no diacritics,
// non-alphanumerics collapsed) is not already present in that
// destination; the dedupe also applies within the incoming list.
// Rating and review count always travel together with the source
// labeled per ficha (Google or TripAdvisor, 12/12/2026); the Places
// recollection standardizes later. Coordinates only where the
// collection brings them — houses without coordinates stay out of the
// radius search and are listed as pendencies in the Owner Area.
// After the inserts, the 10 COMPLETIONS of RNREST_UPDATES are applied
// to fichas that were already in the app (collected fields only, never
// overwriting an existing value with an empty one): rating+volume for
// Camarões, Mangai, Tábua de Carne and O Pajé; coordinates for Ponta
// do Pirambu, Candieiro, Buji Bar and Parrachos Praia Clube (they
// enter the radius search); site for Amô; phone for Caxangá.
// Restaurante Recanto do Farol (Touros) is deliberately NOT touched:
// the collection did not locate that house in Touros — pendency only.
// Guarded by the "restaurantes_rn_v1" settings marker; the number of
// applied completions is returned so the owner sees what changed.
async function loadRestaurantesRN(db: Db): Promise<{
  loaded: boolean;
  destinations: number;
  establishments: number;
  updates: number;
}> {
  const marker = await getSetting(db, "restaurantes_rn_v1");
  if (marker) {
    return { loaded: false, destinations: 0, establishments: 0, updates: 0 };
  }
  const normalizeName = (s: string): string =>
    s
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, " ")
      .trim();
  let establishments = 0;
  for (const destId of RNREST_DEST_IDS) {
    const existing = await db
      .select()
      .from(schema.establishments)
      .where(eq(schema.establishments.destId, destId));
    const seen = new Set(existing.map((e) => normalizeName(e.name)));
    const rows: ReturnType<typeof seedEstabRow>[] = [];
    for (const e of RNREST_ESTABS[destId] ?? []) {
      const key = normalizeName(e.nome);
      if (seen.has(key)) continue;
      seen.add(key);
      rows.push(seedEstabRow(destId, e));
    }
    if (rows.length > 0) await db.insert(schema.establishments).values(rows);
    establishments += rows.length;
  }
  let updates = 0;
  for (const u of RNREST_UPDATES) {
    const rows = await db
      .select()
      .from(schema.establishments)
      .where(eq(schema.establishments.destId, u.destId));
    const target = rows.find((r) => normalizeName(r.name) === normalizeName(u.nome));
    if (!target) continue;
    const patch: Partial<typeof schema.establishments.$inferInsert> = {};
    if (u.patch.rExt != null) patch.rExt = u.patch.rExt;
    if (u.patch.nAval != null) patch.nAval = u.patch.nAval;
    if (u.patch.fonteNota != null) patch.fonteNota = u.patch.fonteNota;
    if (u.patch.ticket != null) patch.ticket = u.patch.ticket;
    if (u.patch.site != null) patch.site = u.patch.site;
    if (u.patch.whats != null) patch.whats = u.patch.whats;
    if (u.patch.tel != null) patch.tel = u.patch.tel;
    if (u.patch.email != null) patch.email = u.patch.email;
    if (u.patch.endereco != null) patch.endereco = u.patch.endereco;
    if (u.patch.lat != null) patch.lat = u.patch.lat;
    if (u.patch.lon != null) patch.lon = u.patch.lon;
    if (Object.keys(patch).length === 0) continue;
    await db.update(schema.establishments).set(patch).where(eq(schema.establishments.id, target.id));
    updates += 1;
  }
  await setSetting(db, "restaurantes_rn_v1", new Date().toISOString());
  return { loaded: true, destinations: RNREST_DEST_IDS.length, establishments, updates };
}

/**
 * One-time load of the Paraná catalog (seed-pr.ts) into an
 * already-seeded database: 13 destinations — Curitiba, Foz do Iguaçu,
 * Ilha do Mel, Morretes, Antonina, Guaratuba, Matinhos/Caiobá, Pontal do
 * Paraná, Ponta Grossa/Vila Velha, Tibagi, Prudentópolis, Londrina and
 * Maringá — with 130 lodgings, 95 establishments and 83 tours, the
 * first load of the South. INSERT-ONLY (the RN expansion pattern): a
 * destination row is created only when absent; hotels, establishments
 * and tours are inserted only when no row with the same normalized
 * name exists in that destination — nothing is deleted or overwritten,
 * so owner-edited fichas survive. Guarded by the "parana_v1" setting;
 * on a fresh seed the catalog is already in the SEED (see seed.ts) and
 * the marker stays unset, exactly like the MG/ES state loads.
 */
async function loadParana(db: Db): Promise<{
  loaded: boolean;
  destinations: number;
  hotels: number;
  establishments: number;
  tours: number;
  menuItems: number;
}> {
  const marker = await getSetting(db, "parana_v1");
  if (marker) {
    return { loaded: false, destinations: 0, hotels: 0, establishments: 0, tours: 0, menuItems: 0 };
  }
  const normalizeName = (s: string): string =>
    s
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, " ")
      .trim();
  let hotels = 0;
  let establishments = 0;
  let tours = 0;
  let menuItems = 0;
  for (const destId of PR_DEST_IDS) {
    const seedDest = SEED.destinations.find((d) => d.id === destId);
    if (seedDest) {
      const destRows = await db.select().from(schema.destinations).where(eq(schema.destinations.id, destId));
      if (destRows.length === 0) {
        await db.insert(schema.destinations).values(seedDestRow(seedDest));
      }
    }
    const existingHotels = await db.select().from(schema.hotels).where(eq(schema.hotels.destId, destId));
    const seenHotels = new Set(existingHotels.map((h) => normalizeName(h.name)));
    const hotelRows: ReturnType<typeof seedHotelRow>[] = [];
    for (const h of SEED.hotels[destId] ?? []) {
      const key = normalizeName(h.nome);
      if (seenHotels.has(key)) continue;
      seenHotels.add(key);
      hotelRows.push(seedHotelRow(destId, h));
    }
    if (hotelRows.length > 0) await db.insert(schema.hotels).values(hotelRows);
    hotels += hotelRows.length;

    const existingEstabs = await db.select().from(schema.establishments).where(eq(schema.establishments.destId, destId));
    const seenEstabs = new Set(existingEstabs.map((e) => normalizeName(e.name)));
    for (const e of SEED.establishments[destId] ?? []) {
      const key = normalizeName(e.nome);
      if (seenEstabs.has(key)) continue;
      seenEstabs.add(key);
      const [inserted] = await db.insert(schema.establishments).values(seedEstabRow(destId, e)).returning();
      establishments += 1;
      const menuSeed = SEED.menus[`${destId}|${e.nome}`] ?? [];
      if (inserted && menuSeed.length > 0) {
        await db.insert(schema.menuItems).values(
          menuSeed.map((m, i) => ({
            establishmentId: inserted.id,
            nome: m.nome,
            descricao: m.descricao ?? null,
            preco: m.preco ?? null,
            categoria: m.categoria ?? null,
            ordem: i,
          })),
        );
        menuItems += menuSeed.length;
      }
    }

    const existingTours = await db.select().from(schema.tours).where(eq(schema.tours.destId, destId));
    const seenTours = new Set(existingTours.map((t) => normalizeName(t.name)));
    const tourRows: ReturnType<typeof seedTourRow>[] = [];
    for (const t of SEED.tours[destId] ?? []) {
      const key = normalizeName(t.nome);
      if (seenTours.has(key)) continue;
      seenTours.add(key);
      tourRows.push(seedTourRow(destId, t));
    }
    if (tourRows.length > 0) await db.insert(schema.tours).values(tourRows);
    tours += tourRows.length;
  }
  await setSetting(db, "parana_v1", new Date().toISOString());
  return { loaded: true, destinations: PR_DEST_IDS.length, hotels, establishments, tours, menuItems };
}

/**
 * One-time load of the SANTA CATARINA catalog (12/12/2026) into an
 * already-seeded database: 15 destinations — Florianópolis, Balneário
 * Camboriú, Itajaí, Penha, Itapema e Porto Belo, Bombinhas, Blumenau,
 * Pomerode, Joinville, São Francisco do Sul, Urubici, São Joaquim,
 * Garopaba, Imbituba e Praia do Rosa and Laguna — with 171 lodgings,
 * 121 establishments and 108 tours, the second load of the South.
 * INSERT-ONLY (the Paraná pattern): a destination row is created only
 * when absent; hotels, establishments and tours are inserted only when
 * no row with the same normalized name exists in that destination —
 * nothing is deleted or overwritten, so owner-edited fichas survive.
 * Guarded by the "santacatarina_v1" setting; on a fresh seed the
 * catalog is already in the SEED (see seed.ts) and the marker stays
 * unset, exactly like the PR state load.
 */
async function loadSantaCatarina(db: Db): Promise<{
  loaded: boolean;
  destinations: number;
  hotels: number;
  establishments: number;
  tours: number;
  menuItems: number;
}> {
  const marker = await getSetting(db, "santacatarina_v1");
  if (marker) {
    return { loaded: false, destinations: 0, hotels: 0, establishments: 0, tours: 0, menuItems: 0 };
  }
  const normalizeName = (s: string): string =>
    s
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, " ")
      .trim();
  let hotels = 0;
  let establishments = 0;
  let tours = 0;
  let menuItems = 0;
  for (const destId of SC_DEST_IDS) {
    const seedDest = SEED.destinations.find((d) => d.id === destId);
    if (seedDest) {
      const destRows = await db.select().from(schema.destinations).where(eq(schema.destinations.id, destId));
      if (destRows.length === 0) {
        await db.insert(schema.destinations).values(seedDestRow(seedDest));
      }
    }
    const existingHotels = await db.select().from(schema.hotels).where(eq(schema.hotels.destId, destId));
    const seenHotels = new Set(existingHotels.map((h) => normalizeName(h.name)));
    const hotelRows: ReturnType<typeof seedHotelRow>[] = [];
    for (const h of SEED.hotels[destId] ?? []) {
      const key = normalizeName(h.nome);
      if (seenHotels.has(key)) continue;
      seenHotels.add(key);
      hotelRows.push(seedHotelRow(destId, h));
    }
    if (hotelRows.length > 0) await db.insert(schema.hotels).values(hotelRows);
    hotels += hotelRows.length;

    const existingEstabs = await db.select().from(schema.establishments).where(eq(schema.establishments.destId, destId));
    const seenEstabs = new Set(existingEstabs.map((e) => normalizeName(e.name)));
    for (const e of SEED.establishments[destId] ?? []) {
      const key = normalizeName(e.nome);
      if (seenEstabs.has(key)) continue;
      seenEstabs.add(key);
      const [inserted] = await db.insert(schema.establishments).values(seedEstabRow(destId, e)).returning();
      establishments += 1;
      const menuSeed = SEED.menus[`${destId}|${e.nome}`] ?? [];
      if (inserted && menuSeed.length > 0) {
        await db.insert(schema.menuItems).values(
          menuSeed.map((m, i) => ({
            establishmentId: inserted.id,
            nome: m.nome,
            descricao: m.descricao ?? null,
            preco: m.preco ?? null,
            categoria: m.categoria ?? null,
            ordem: i,
          })),
        );
        menuItems += menuSeed.length;
      }
    }

    const existingTours = await db.select().from(schema.tours).where(eq(schema.tours.destId, destId));
    const seenTours = new Set(existingTours.map((t) => normalizeName(t.name)));
    const tourRows: ReturnType<typeof seedTourRow>[] = [];
    for (const t of SEED.tours[destId] ?? []) {
      const key = normalizeName(t.nome);
      if (seenTours.has(key)) continue;
      seenTours.add(key);
      tourRows.push(seedTourRow(destId, t));
    }
    if (tourRows.length > 0) await db.insert(schema.tours).values(tourRows);
    tours += tourRows.length;
  }
  await setSetting(db, "santacatarina_v1", new Date().toISOString());
  return { loaded: true, destinations: SC_DEST_IDS.length, hotels, establishments, tours, menuItems };
}

/**
 * One-time load of the RIO GRANDE DO SUL catalog (12/12/2026) into an
 * already-seeded database: 12 destinations — Porto Alegre, Gramado,
 * Canela, Nova Petrópolis, Bento Gonçalves, Garibaldi, Cambará do Sul,
 * Torres, Pelotas, Santa Maria, São Miguel das Missões and São José dos
 * Ausentes — with 138 lodgings, 92 establishments and 79 tours, the
 * third load of the South. The collection counted 139 lodgings and 93
 * establishments: Castello Benvenutti appears in two collection bases
 * (Bento + Garibaldi/Vale) and is loaded ONCE, in Bento; Valle Rústico's
 * Garibaldi listing is a cross-reference to the Bento record — hence
 * 138/92, documented in the fichas and in RS_PENDENCIAS. INSERT-ONLY
 * (the Paraná/SC pattern): a destination row is created only when
 * absent; hotels, establishments and tours are inserted only when no
 * row with the same normalized name exists in that destination —
 * nothing is deleted or overwritten, so owner-edited fichas survive.
 * GRAMADO (gra) already exists in the base seed: on an already-seeded
 * database its destination row is kept as-is and the 14 real Gramado
 * lodgings are added by name (the base seed's old "gra" hotel rows were
 * Porto Alegre hotels filed as the flight base — they are NOT removed
 * by this insert-only load; Porto Alegre is created as its own
 * destination, poa). Guarded by the "riograndedosul_v1" setting; on a
 * fresh seed the catalog is already in the SEED (see seed.ts) and the
 * marker stays unset, exactly like the PR/SC state loads.
 */
// Insere destinos do Rio Grande do Sul (a linha do destino, se
// ausente, + as fichas com dedupe por nome normalizado): é o caminho
// de inserção da carga RS, usado por loadRioGrandeDoSul (os 12
// destinos) e pela correção fixCanelaIds (Canela sob o id "cnl").
async function insertRsDestinations(
  db: Db,
  destIds: readonly string[],
): Promise<{ hotels: number; establishments: number; tours: number; menuItems: number }> {
  const normalizeName = (s: string): string =>
    s
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, " ")
      .trim();
  let hotels = 0;
  let establishments = 0;
  let tours = 0;
  let menuItems = 0;
  for (const destId of destIds) {
    const seedDest = SEED.destinations.find((d) => d.id === destId);
    if (seedDest) {
      const destRows = await db.select().from(schema.destinations).where(eq(schema.destinations.id, destId));
      if (destRows.length === 0) {
        await db.insert(schema.destinations).values(seedDestRow(seedDest));
      }
    }
    const existingHotels = await db.select().from(schema.hotels).where(eq(schema.hotels.destId, destId));
    const seenHotels = new Set(existingHotels.map((h) => normalizeName(h.name)));
    const hotelRows: ReturnType<typeof seedHotelRow>[] = [];
    for (const h of SEED.hotels[destId] ?? []) {
      const key = normalizeName(h.nome);
      if (seenHotels.has(key)) continue;
      seenHotels.add(key);
      hotelRows.push(seedHotelRow(destId, h));
    }
    if (hotelRows.length > 0) await db.insert(schema.hotels).values(hotelRows);
    hotels += hotelRows.length;

    const existingEstabs = await db.select().from(schema.establishments).where(eq(schema.establishments.destId, destId));
    const seenEstabs = new Set(existingEstabs.map((e) => normalizeName(e.name)));
    for (const e of SEED.establishments[destId] ?? []) {
      const key = normalizeName(e.nome);
      if (seenEstabs.has(key)) continue;
      seenEstabs.add(key);
      const [inserted] = await db.insert(schema.establishments).values(seedEstabRow(destId, e)).returning();
      establishments += 1;
      const menuSeed = SEED.menus[`${destId}|${e.nome}`] ?? [];
      if (inserted && menuSeed.length > 0) {
        await db.insert(schema.menuItems).values(
          menuSeed.map((m, i) => ({
            establishmentId: inserted.id,
            nome: m.nome,
            descricao: m.descricao ?? null,
            preco: m.preco ?? null,
            categoria: m.categoria ?? null,
            ordem: i,
          })),
        );
        menuItems += menuSeed.length;
      }
    }

    const existingTours = await db.select().from(schema.tours).where(eq(schema.tours.destId, destId));
    const seenTours = new Set(existingTours.map((t) => normalizeName(t.name)));
    const tourRows: ReturnType<typeof seedTourRow>[] = [];
    for (const t of SEED.tours[destId] ?? []) {
      const key = normalizeName(t.nome);
      if (seenTours.has(key)) continue;
      seenTours.add(key);
      tourRows.push(seedTourRow(destId, t));
    }
    if (tourRows.length > 0) await db.insert(schema.tours).values(tourRows);
    tours += tourRows.length;
  }
  return { hotels, establishments, tours, menuItems };
}

async function loadRioGrandeDoSul(db: Db): Promise<{
  loaded: boolean;
  destinations: number;
  hotels: number;
  establishments: number;
  tours: number;
  menuItems: number;
}> {
  const marker = await getSetting(db, "riograndedosul_v1");
  if (marker) {
    return { loaded: false, destinations: 0, hotels: 0, establishments: 0, tours: 0, menuItems: 0 };
  }
  const counts = await insertRsDestinations(db, RS_DEST_IDS);
  await setSetting(db, "riograndedosul_v1", new Date().toISOString());
  return { loaded: true, destinations: RS_DEST_IDS.length, ...counts };
}

/**
 * One-time load of the GOIÁS + DISTRITO FEDERAL catalog (12/12/2026)
 * into an already-seeded database: 10 destinations — Goiânia, Anápolis,
 * Pirenópolis, Cidade de Goiás, Alto Paraíso de Goiás, Vila de São
 * Jorge, Cavalcante, Caldas Novas, Rio Quente and Brasília — with 133
 * lodgings, 77 establishments and 66 tours, the first load of the
 * Centro-Oeste (macroregion "centro-oeste"). INSERT-ONLY (the Paraná/
 * SC/RS pattern): a destination row is created only when absent;
 * hotels, establishments and tours are inserted only when no row with
 * the same normalized name exists in that destination — nothing is
 * deleted or overwritten, so owner-edited fichas survive. ALL 10
 * destinations are NEW ids; the base seed's generic "Chapada dos
 * Veadeiros" destination (cha) is NOT touched — Alto Paraíso, São
 * Jorge and Cavalcante are their own destinations and the overlap is
 * registered in GODF_PENDENCIAS for the owner's call. Fee facts
 * respected: the only visitor fee in force is Alto Paraíso's TCA (LC
 * 064/2024, R$ 20/person for up to 7 days, municipality-wide including
 * São Jorge — taxaUnica on alp and vsj); Caldas Novas' TPA was revoked
 * 01/01/2025 without ever being charged; Rio Quente's R$ 2.40
 * environmental fee is inside the Hot Park ticket, not a destination
 * tax. Guarded by the "goiasdf_v1" setting; on a fresh seed the
 * catalog is already in the SEED (see seed.ts) and the marker stays
 * unset, exactly like the PR/SC/RS state loads.
 */
async function loadGoiasDf(db: Db): Promise<{
  loaded: boolean;
  destinations: number;
  hotels: number;
  establishments: number;
  tours: number;
  menuItems: number;
}> {
  const marker = await getSetting(db, "goiasdf_v1");
  if (marker) {
    return { loaded: false, destinations: 0, hotels: 0, establishments: 0, tours: 0, menuItems: 0 };
  }
  const normalizeName = (s: string): string =>
    s
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, " ")
      .trim();
  let hotels = 0;
  let establishments = 0;
  let tours = 0;
  let menuItems = 0;
  for (const destId of GODF_DEST_IDS) {
    const seedDest = SEED.destinations.find((d) => d.id === destId);
    if (seedDest) {
      const destRows = await db.select().from(schema.destinations).where(eq(schema.destinations.id, destId));
      if (destRows.length === 0) {
        await db.insert(schema.destinations).values(seedDestRow(seedDest));
      }
    }
    const existingHotels = await db.select().from(schema.hotels).where(eq(schema.hotels.destId, destId));
    const seenHotels = new Set(existingHotels.map((h) => normalizeName(h.name)));
    const hotelRows: ReturnType<typeof seedHotelRow>[] = [];
    for (const h of SEED.hotels[destId] ?? []) {
      const key = normalizeName(h.nome);
      if (seenHotels.has(key)) continue;
      seenHotels.add(key);
      hotelRows.push(seedHotelRow(destId, h));
    }
    if (hotelRows.length > 0) await db.insert(schema.hotels).values(hotelRows);
    hotels += hotelRows.length;

    const existingEstabs = await db.select().from(schema.establishments).where(eq(schema.establishments.destId, destId));
    const seenEstabs = new Set(existingEstabs.map((e) => normalizeName(e.name)));
    for (const e of SEED.establishments[destId] ?? []) {
      const key = normalizeName(e.nome);
      if (seenEstabs.has(key)) continue;
      seenEstabs.add(key);
      const [inserted] = await db.insert(schema.establishments).values(seedEstabRow(destId, e)).returning();
      establishments += 1;
      const menuSeed = SEED.menus[`${destId}|${e.nome}`] ?? [];
      if (inserted && menuSeed.length > 0) {
        await db.insert(schema.menuItems).values(
          menuSeed.map((m, i) => ({
            establishmentId: inserted.id,
            nome: m.nome,
            descricao: m.descricao ?? null,
            preco: m.preco ?? null,
            categoria: m.categoria ?? null,
            ordem: i,
          })),
        );
        menuItems += menuSeed.length;
      }
    }

    const existingTours = await db.select().from(schema.tours).where(eq(schema.tours.destId, destId));
    const seenTours = new Set(existingTours.map((t) => normalizeName(t.name)));
    const tourRows: ReturnType<typeof seedTourRow>[] = [];
    for (const t of SEED.tours[destId] ?? []) {
      const key = normalizeName(t.nome);
      if (seenTours.has(key)) continue;
      seenTours.add(key);
      tourRows.push(seedTourRow(destId, t));
    }
    if (tourRows.length > 0) await db.insert(schema.tours).values(tourRows);
    tours += tourRows.length;
  }
  await setSetting(db, "goiasdf_v1", new Date().toISOString());
  return { loaded: true, destinations: GODF_DEST_IDS.length, hotels, establishments, tours, menuItems };
}

/**
 * One-time load of the MATO GROSSO catalog (12/12/2026) into an
 * already-seeded database: 8 destinations — Cuiabá, Santo Antônio
 * de Leverger, Chapada dos Guimarães, Nobres, Poconé, Cáceres,
 * Barra do Garças and Alta Floresta — with 92 lodgings, 59
 * establishments and 55 tours (Centro-Oeste, macroregion
 * "centro-oeste"). INSERT-ONLY (the PR/SC/RS/GO+DF pattern): a
 * destination row is created only when absent; hotels,
 * establishments and tours are inserted only when no row with the
 * same normalized name exists in that destination — nothing is
 * deleted or overwritten, so owner-edited fichas survive. ALL 8
 * destinations are NEW ids; the task's 8th named destination,
 * Rondonópolis, has NO collected base anywhere — NOTHING was
 * invented for it and the base's actual 8th destination (Santo
 * Antônio de Leverger) is loaded instead; the gap is registered in
 * MT_PENDENCIAS. Fee facts respected: NO visitor fee is in force
 * in any of the 8 municipalities (Nobres' FUMTUR 10% is embedded
 * in the tabelado Voucher Único prices; Chapada's municipal
 * voucher law covers agency emission only, with no visitor value
 * located); Chapada dos Guimarães National Park entry is FREE (no
 * ticket, no voucher); the Transpantaneira has NO toll; Barra do
 * Garças' Águas Quentes official ticket is R$ 10/R$ 5 (the ~R$ 30
 * readjustment is only a study, NOT in force). DATED FACTUAL
 * ALERTS in the fichas: PIRACEMA MT 01/10/2026–31/01/2027 makes
 * fishing tours unsellable in Dec–Jan (the Rio Cuiabá is closed
 * to fishing YEAR-ROUND, State Law 12.197/2023); the PESA Serra
 * Azul status is divergent (Mirante do Cristo "confirm before
 * going", the Cachoeiras trail not sellable without SEMA-MT
 * confirmation); Araguaia beaches are seasonal (Jul–Sep) and are
 * NOT sold for December; Fazenda Descalvados' visitation is NOT
 * confirmed. Guarded by the "matogrosso_v1" setting; on a fresh
 * seed the catalog is already in the SEED (see seed.ts) and the
 * marker stays unset, exactly like the PR/SC/RS/GO+DF state loads.
 */
async function loadMatoGrosso(db: Db): Promise<{
  loaded: boolean;
  destinations: number;
  hotels: number;
  establishments: number;
  tours: number;
  menuItems: number;
}> {
  const marker = await getSetting(db, "matogrosso_v1");
  if (marker) {
    return { loaded: false, destinations: 0, hotels: 0, establishments: 0, tours: 0, menuItems: 0 };
  }
  const normalizeName = (s: string): string =>
    s
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, " ")
      .trim();
  let hotels = 0;
  let establishments = 0;
  let tours = 0;
  let menuItems = 0;
  for (const destId of MT_DEST_IDS) {
    const seedDest = SEED.destinations.find((d) => d.id === destId);
    if (seedDest) {
      const destRows = await db.select().from(schema.destinations).where(eq(schema.destinations.id, destId));
      if (destRows.length === 0) {
        await db.insert(schema.destinations).values(seedDestRow(seedDest));
      }
    }
    const existingHotels = await db.select().from(schema.hotels).where(eq(schema.hotels.destId, destId));
    const seenHotels = new Set(existingHotels.map((h) => normalizeName(h.name)));
    const hotelRows: ReturnType<typeof seedHotelRow>[] = [];
    for (const h of SEED.hotels[destId] ?? []) {
      const key = normalizeName(h.nome);
      if (seenHotels.has(key)) continue;
      seenHotels.add(key);
      hotelRows.push(seedHotelRow(destId, h));
    }
    if (hotelRows.length > 0) await db.insert(schema.hotels).values(hotelRows);
    hotels += hotelRows.length;

    const existingEstabs = await db.select().from(schema.establishments).where(eq(schema.establishments.destId, destId));
    const seenEstabs = new Set(existingEstabs.map((e) => normalizeName(e.name)));
    for (const e of SEED.establishments[destId] ?? []) {
      const key = normalizeName(e.nome);
      if (seenEstabs.has(key)) continue;
      seenEstabs.add(key);
      const [inserted] = await db.insert(schema.establishments).values(seedEstabRow(destId, e)).returning();
      establishments += 1;
      const menuSeed = SEED.menus[`${destId}|${e.nome}`] ?? [];
      if (inserted && menuSeed.length > 0) {
        await db.insert(schema.menuItems).values(
          menuSeed.map((m, i) => ({
            establishmentId: inserted.id,
            nome: m.nome,
            descricao: m.descricao ?? null,
            preco: m.preco ?? null,
            categoria: m.categoria ?? null,
            ordem: i,
          })),
        );
        menuItems += menuSeed.length;
      }
    }

    const existingTours = await db.select().from(schema.tours).where(eq(schema.tours.destId, destId));
    const seenTours = new Set(existingTours.map((t) => normalizeName(t.name)));
    const tourRows: ReturnType<typeof seedTourRow>[] = [];
    for (const t of SEED.tours[destId] ?? []) {
      const key = normalizeName(t.nome);
      if (seenTours.has(key)) continue;
      seenTours.add(key);
      tourRows.push(seedTourRow(destId, t));
    }
    if (tourRows.length > 0) await db.insert(schema.tours).values(tourRows);
    tours += tourRows.length;
  }
  await setSetting(db, "matogrosso_v1", new Date().toISOString());
  return { loaded: true, destinations: MT_DEST_IDS.length, hotels, establishments, tours, menuItems };
}

/**
 * One-time load of the Mato Grosso do Sul catalog collected with
 * source and date in
 * ~/workspace/axis-travel/dados_reais_2027-02-12/base_matogrossodosul_bonito_bodoquena.md
 * and base_matogrossodosul_pantanal_capital.md (12/12/2026).
 * Insert-only, like every state load before it: a destination row
 * is created only when absent; hotels, establishments and tours
 * are inserted only when no row with the same normalized name
 * exists in that destination — nothing is deleted or overwritten,
 * so owner-edited fichas survive. ALL 8 destinations are NEW ids
 * (Campo Grande, Ponta Porã, Corumbá, Aquidauana, Miranda, Bonito,
 * Jardim, Bodoquena — the cut the collected base actually made:
 * Ponta Porã and Miranda are their own destinations, and
 * Anastácio has NO fichas in the base). Fee facts respected:
 * Bonito/Jardim/Bodoquena tours run on the VOUCHER ÚNICO (Lei
 * 695/1995 — agency-only sale, tabelado prices, no door sale);
 * Bonito's TCA is R$ 15/person/day of tour since 20/12/2025
 * (LC 162/2021 + Decreto 412/2025) and is the ONLY visitor fee
 * launched (taxaDia 15 on Bonito only — its incidence on
 * Jardim/Bodoquena-only days is NOT officially confirmed and is
 * registered in MS_PENDENCIAS; NO municipal visitor fee was
 * located for the other 7 municipalities, which is an honest
 * "not located", never an invention); the Estrada Parque Pantanal
 * has NO toll (the Porto da Manga ferry is paid separately, value
 * not captured); the Caiman lodge's R$ 500/person "taxa ambiental"
 * is the LODGE's private fee, never a destination fee. DATED
 * FACTUAL ALERTS in the fichas: the MS PIRACEMA (IMASUL) runs
 * 05/11–28/02 and prohibits ALL fishing, catch-and-release
 * included — fishing is NOT sellable Nov–Feb and no fishing tour
 * enters the offer; Lagoa Misteriosa is SUSPENDED in December
 * (algae, mid-Oct to mid-Apr, per the attraction's own FAQ) and
 * its two fichas carry the dated alert; December is FLOOD season
 * in the Pantanal (no dry-season fauna promises; Onçafari
 * sightings are never guaranteed). One establishment was EXCLUDED
 * by the base itself: the Bonito restaurant "Zet's" has literally
 * no data anywhere — existence unconfirmed, registered in
 * MS_PENDENCIAS. Guarded by the "matogrossodosul_v1" setting; on a
 * fresh seed the catalog is already in the SEED (see seed.ts) and
 * the marker stays unset, exactly like the PR/SC/RS/GO+DF/MT
 * state loads.
 */
async function loadMatoGrossoSul(db: Db): Promise<{
  loaded: boolean;
  destinations: number;
  hotels: number;
  establishments: number;
  tours: number;
  menuItems: number;
}> {
  const marker = await getSetting(db, "matogrossodosul_v1");
  if (marker) {
    return { loaded: false, destinations: 0, hotels: 0, establishments: 0, tours: 0, menuItems: 0 };
  }
  const normalizeName = (s: string): string =>
    s
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, " ")
      .trim();
  let hotels = 0;
  let establishments = 0;
  let tours = 0;
  let menuItems = 0;
  for (const destId of MS_DEST_IDS) {
    const seedDest = SEED.destinations.find((d) => d.id === destId);
    if (seedDest) {
      const destRows = await db.select().from(schema.destinations).where(eq(schema.destinations.id, destId));
      if (destRows.length === 0) {
        await db.insert(schema.destinations).values(seedDestRow(seedDest));
      }
    }
    const existingHotels = await db.select().from(schema.hotels).where(eq(schema.hotels.destId, destId));
    const seenHotels = new Set(existingHotels.map((h) => normalizeName(h.name)));
    const hotelRows: ReturnType<typeof seedHotelRow>[] = [];
    for (const h of SEED.hotels[destId] ?? []) {
      const key = normalizeName(h.nome);
      if (seenHotels.has(key)) continue;
      seenHotels.add(key);
      hotelRows.push(seedHotelRow(destId, h));
    }
    if (hotelRows.length > 0) await db.insert(schema.hotels).values(hotelRows);
    hotels += hotelRows.length;

    const existingEstabs = await db.select().from(schema.establishments).where(eq(schema.establishments.destId, destId));
    const seenEstabs = new Set(existingEstabs.map((e) => normalizeName(e.name)));
    for (const e of SEED.establishments[destId] ?? []) {
      const key = normalizeName(e.nome);
      if (seenEstabs.has(key)) continue;
      seenEstabs.add(key);
      const [inserted] = await db.insert(schema.establishments).values(seedEstabRow(destId, e)).returning();
      establishments += 1;
      const menuSeed = SEED.menus[`${destId}|${e.nome}`] ?? [];
      if (inserted && menuSeed.length > 0) {
        await db.insert(schema.menuItems).values(
          menuSeed.map((m, i) => ({
            establishmentId: inserted.id,
            nome: m.nome,
            descricao: m.descricao ?? null,
            preco: m.preco ?? null,
            categoria: m.categoria ?? null,
            ordem: i,
          })),
        );
        menuItems += menuSeed.length;
      }
    }

    const existingTours = await db.select().from(schema.tours).where(eq(schema.tours.destId, destId));
    const seenTours = new Set(existingTours.map((t) => normalizeName(t.name)));
    const tourRows: ReturnType<typeof seedTourRow>[] = [];
    for (const t of SEED.tours[destId] ?? []) {
      const key = normalizeName(t.nome);
      if (seenTours.has(key)) continue;
      seenTours.add(key);
      tourRows.push(seedTourRow(destId, t));
    }
    if (tourRows.length > 0) await db.insert(schema.tours).values(tourRows);
    tours += tourRows.length;
  }
  await setSetting(db, "matogrossodosul_v1", new Date().toISOString());
  return { loaded: true, destinations: MS_DEST_IDS.length, hotels, establishments, tours, menuItems };
}

/**
 * One-time load of the Rondônia catalog collected with source and
 * date in ~/workspace/axis-travel/dados_reais_2027-02-12/base_rondonia.md
 * (12/12/2026). Insert-only, like every state load before it: a
 * destination row is created only when absent; hotels,
 * establishments and tours are inserted only when no row with the
 * same normalized name exists in that destination — nothing is
 * deleted or overwritten, so owner-edited fichas survive. ALL 5
 * destinations are NEW ids (Porto Velho, Guajará-Mirim, Ji-Paraná,
 * Cacoal, Vilhena — the cut the collected base actually made) and
 * this is the FIRST Norte load (macroregion "norte"). Fee facts
 * respected: NO municipal visitor fee was located for any of the
 * 5 municipalities — and Porto Velho's fee status is honestly
 * "NOT VERIFIED" (the specific search failed in this round),
 * which is different from nonexistent; all fee fields are zero,
 * never invented. Verified facts in the fichas: the
 * Guajará-Mirim ↔ Guayaramerín (Bolivia) crossing OPERATES on the
 * Mamoré river (foot passenger R$ 15, ticket recorded 14/10/2026;
 * vehicles under the ANTAQ ceiling table, Acórdão 415/2026 —
 * ceilings, not necessarily counter prices); the binational
 * bridge is NOT a current road access; the exact documents
 * required to cross to Bolivia were NOT verified in an official
 * source in this round, so NO ficha promises an RG/passport rule
 * (priority pendency). THERE IS NO TRAIN RIDE in Guajará-Mirim —
 * the Madeira-Mamoré railway was deactivated in 1972; the short
 * locomotive ride operates ONLY in Porto Velho's EFMM complex,
 * free, with a DIVERGENT operating day between sources (Saturdays
 * × alternate Sundays) recorded without arbitration. Guajará's
 * Historical Museum is reported CLOSED/abandoned since ~2020
 * (Jan/2026 report) — the 1912 station enters as an EXTERIOR
 * visit only. Excluded by the base itself: "Cachoeira dos Três
 * Tombos" and "Cachoeira das Araras" (Vilhena — unconfirmed in
 * every source consulted; a viral video with images from other
 * places was debunked by locals), Cachoeira do Protázio (Cacoal —
 * name only in one guide), and Vilhena's "Lagoa Azul" (it is in
 * Mato Grosso). The Paiter Cultural Space (Cacoal) sits INSIDE an
 * Indigenous Land — it enters as a cultural reference with the
 * authorization caveat, never as an open-door tour. The base
 * carries NO sellable fishing tour and NO Madeira/Mamoré fishing
 * rules in this round — nothing was invented. The collection hit
 * the search rate limit (HTTP 429) mid-round, so many fichas are
 * presence records to be completed by the complementary
 * Places/Booking round registered in RO_PENDENCIAS. Guarded by
 * the "rondonia_v1" setting; on a fresh seed the catalog is
 * already in the SEED (see seed.ts) and the marker stays unset,
 * exactly like the PR/SC/RS/GO+DF/MT/MS state loads.
 */
async function loadRondonia(db: Db): Promise<{
  loaded: boolean;
  destinations: number;
  hotels: number;
  establishments: number;
  tours: number;
  menuItems: number;
}> {
  const marker = await getSetting(db, "rondonia_v1");
  if (marker) {
    return { loaded: false, destinations: 0, hotels: 0, establishments: 0, tours: 0, menuItems: 0 };
  }
  const normalizeName = (s: string): string =>
    s
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, " ")
      .trim();
  let hotels = 0;
  let establishments = 0;
  let tours = 0;
  let menuItems = 0;
  for (const destId of RO_DEST_IDS) {
    const seedDest = SEED.destinations.find((d) => d.id === destId);
    if (seedDest) {
      const destRows = await db.select().from(schema.destinations).where(eq(schema.destinations.id, destId));
      if (destRows.length === 0) {
        await db.insert(schema.destinations).values(seedDestRow(seedDest));
      }
    }
    const existingHotels = await db.select().from(schema.hotels).where(eq(schema.hotels.destId, destId));
    const seenHotels = new Set(existingHotels.map((h) => normalizeName(h.name)));
    const hotelRows: ReturnType<typeof seedHotelRow>[] = [];
    for (const h of SEED.hotels[destId] ?? []) {
      const key = normalizeName(h.nome);
      if (seenHotels.has(key)) continue;
      seenHotels.add(key);
      hotelRows.push(seedHotelRow(destId, h));
    }
    if (hotelRows.length > 0) await db.insert(schema.hotels).values(hotelRows);
    hotels += hotelRows.length;

    const existingEstabs = await db.select().from(schema.establishments).where(eq(schema.establishments.destId, destId));
    const seenEstabs = new Set(existingEstabs.map((e) => normalizeName(e.name)));
    for (const e of SEED.establishments[destId] ?? []) {
      const key = normalizeName(e.nome);
      if (seenEstabs.has(key)) continue;
      seenEstabs.add(key);
      const [inserted] = await db.insert(schema.establishments).values(seedEstabRow(destId, e)).returning();
      establishments += 1;
      const menuSeed = SEED.menus[`${destId}|${e.nome}`] ?? [];
      if (inserted && menuSeed.length > 0) {
        await db.insert(schema.menuItems).values(
          menuSeed.map((m, i) => ({
            establishmentId: inserted.id,
            nome: m.nome,
            descricao: m.descricao ?? null,
            preco: m.preco ?? null,
            categoria: m.categoria ?? null,
            ordem: i,
          })),
        );
        menuItems += menuSeed.length;
      }
    }

    const existingTours = await db.select().from(schema.tours).where(eq(schema.tours.destId, destId));
    const seenTours = new Set(existingTours.map((t) => normalizeName(t.name)));
    const tourRows: ReturnType<typeof seedTourRow>[] = [];
    for (const t of SEED.tours[destId] ?? []) {
      const key = normalizeName(t.nome);
      if (seenTours.has(key)) continue;
      seenTours.add(key);
      tourRows.push(seedTourRow(destId, t));
    }
    if (tourRows.length > 0) await db.insert(schema.tours).values(tourRows);
    tours += tourRows.length;
  }
  await setSetting(db, "rondonia_v1", new Date().toISOString());
  return { loaded: true, destinations: RO_DEST_IDS.length, hotels, establishments, tours, menuItems };
}

/**
 * One-time INSERT-ONLY load of the Tocantins catalog collected
 * 12/12/2026 (base_tocantins.md): 6 NEW destinations (Palmas,
 * Taquaruçu, Natividade, Mateiros/Jalapão, São Félix do
 * Tocantins and Ponte Alta do Tocantins) with 51 lodgings, 32
 * establishments and 37 tours. The cut follows the collected
 * base exactly — the brief also expected Araguaína,
 * Dianópolis/Rio da Conceição and Pium/Lagoa do Japonês as
 * destinations, but the base carries NO collection for them
 * (Pium appears only in the Araguaia context; Lagoa do Japonês
 * is in Pindorama and enters as a tour of the Ponte Alta region,
 * as the base registers it); the divergence is recorded in
 * TO_PENDENCIAS. LOCKED FACTS from the base: the Jalapão Dunes
 * and Serra do Espírito Santo (Parque Estadual do Jalapão,
 * Naturatins IN 02/2024) require advance booking + a VOUCHER
 * (voucherturistico.com.br) + an accredited guide/local
 * conductor — including for independent travelers; the park
 * entry fee was NOT confirmed in an official source in this
 * round (the "no entry fee" claim is guide data), so no ficha
 * promises free entry and no fee is charged; Mateiros' TTS
 * (Taxa de Turismo Sustentável) is SUSPENDED by a TJ-TO court
 * order (2026) and is NOT charged. The Araguaia National Park /
 * Ilha do Bananal is CLOSED to visitation (ICMBio, updated
 * 27/10/2026 — overlap with Indigenous Lands) and is NOT
 * registered as a destination or a tour — never sold, never
 * promised. Fervedouros are private/community properties with
 * per-property rules, capacity and prices; the Jalapão requires
 * 4×4 in practice (sand roads; asphalt only up to Ponte Alta).
 * Formiga Ecolodge (Mateiros) and Fazenda Ecológica (Taquaruçu)
 * were NOT confirmed in any source consulted — excluded, no
 * ficha invented. Natividade's lodging base is structurally
 * small (the official 2026 municipal list has only 6 lodgings;
 * the load carries 7 with one from a guide, none with a
 * published rate). NO municipal visitor fee was located for any
 * of the 6 destinations — all fee fields are zero, never
 * invented. Lodging rates: only ONE official house-site rate in
 * the whole load (Bela Vista, São Félix: R$ 330–630 by room
 * type); everything else is a guide "a partir de" snapshot or
 * "sob consulta" (Taquaruçu 0/8 and Natividade 0/7 with any
 * rate). Foreign-currency values were discarded WITHOUT
 * conversion (Hotel Serra Geral's "from US$ 28"). Old 2018/2019
 * values were excluded from the rate fields and kept only as
 * flagged history in the ficha text. The collection hit the
 * search rate limit (HTTP 429) mid-round — the complementary
 * Places/Booking round registered in TO_PENDENCIAS is mandatory
 * before commercial use. Guarded by the "tocantins_v1" settings
 * marker; on a fresh seed the catalog is already in the SEED
 * (see seed.ts) and the marker stays unset, exactly like the
 * PR/SC/RS/GO+DF/MT/MS/RO state loads.
 */
async function loadTocantins(db: Db): Promise<{
  loaded: boolean;
  destinations: number;
  hotels: number;
  establishments: number;
  tours: number;
  menuItems: number;
}> {
  const marker = await getSetting(db, "tocantins_v1");
  if (marker) {
    return { loaded: false, destinations: 0, hotels: 0, establishments: 0, tours: 0, menuItems: 0 };
  }
  const normalizeName = (s: string): string =>
    s
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, " ")
      .trim();
  let hotels = 0;
  let establishments = 0;
  let tours = 0;
  let menuItems = 0;
  for (const destId of TO_DEST_IDS) {
    const seedDest = SEED.destinations.find((d) => d.id === destId);
    if (seedDest) {
      const destRows = await db.select().from(schema.destinations).where(eq(schema.destinations.id, destId));
      if (destRows.length === 0) {
        await db.insert(schema.destinations).values(seedDestRow(seedDest));
      }
    }
    const existingHotels = await db.select().from(schema.hotels).where(eq(schema.hotels.destId, destId));
    const seenHotels = new Set(existingHotels.map((h) => normalizeName(h.name)));
    const hotelRows: ReturnType<typeof seedHotelRow>[] = [];
    for (const h of SEED.hotels[destId] ?? []) {
      const key = normalizeName(h.nome);
      if (seenHotels.has(key)) continue;
      seenHotels.add(key);
      hotelRows.push(seedHotelRow(destId, h));
    }
    if (hotelRows.length > 0) await db.insert(schema.hotels).values(hotelRows);
    hotels += hotelRows.length;

    const existingEstabs = await db.select().from(schema.establishments).where(eq(schema.establishments.destId, destId));
    const seenEstabs = new Set(existingEstabs.map((e) => normalizeName(e.name)));
    for (const e of SEED.establishments[destId] ?? []) {
      const key = normalizeName(e.nome);
      if (seenEstabs.has(key)) continue;
      seenEstabs.add(key);
      const [inserted] = await db.insert(schema.establishments).values(seedEstabRow(destId, e)).returning();
      establishments += 1;
      const menuSeed = SEED.menus[`${destId}|${e.nome}`] ?? [];
      if (inserted && menuSeed.length > 0) {
        await db.insert(schema.menuItems).values(
          menuSeed.map((m, i) => ({
            establishmentId: inserted.id,
            nome: m.nome,
            descricao: m.descricao ?? null,
            preco: m.preco ?? null,
            categoria: m.categoria ?? null,
            ordem: i,
          })),
        );
        menuItems += menuSeed.length;
      }
    }

    const existingTours = await db.select().from(schema.tours).where(eq(schema.tours.destId, destId));
    const seenTours = new Set(existingTours.map((t) => normalizeName(t.name)));
    const tourRows: ReturnType<typeof seedTourRow>[] = [];
    for (const t of SEED.tours[destId] ?? []) {
      const key = normalizeName(t.nome);
      if (seenTours.has(key)) continue;
      seenTours.add(key);
      tourRows.push(seedTourRow(destId, t));
    }
    if (tourRows.length > 0) await db.insert(schema.tours).values(tourRows);
    tours += tourRows.length;
  }
  await setSetting(db, "tocantins_v1", new Date().toISOString());
  return { loaded: true, destinations: TO_DEST_IDS.length, hotels, establishments, tours, menuItems };
}

/**
 * One-time INSERT-ONLY load of the Acre catalog collected
 * 12/12/2026 (base_acre.md): 5 NEW destinations (Rio Branco,
 * Xapuri, Brasiléia, Cruzeiro do Sul and Assis Brasil) with 40
 * lodgings, 26 establishments and 29 tours. Two count
 * divergences against the base's summary table are recorded in
 * AC_PENDENCIAS: tours are 29, not 28, because the base itself
 * orders the Museu dos Povos Acreanos (Rio Branco) into the
 * load as a ready sellable ficha (it missed the count of 7 only
 * by the target limit); establishments are 26, not 27, because
 * Assis Brasil's 4th base ficha is the registry of houses in
 * Iñapari (Peru) and Bolpebra (Bolivia) that the base expressly
 * does NOT ficha (outside Brazil's perimeter; no crossing
 * promised) — it enters as a pendency, not an establishment.
 * LOCKED FACTS from the base: the Serra do Divisor National
 * Park visitation is CONDITIONED — access via Mâncio Lima plus
 * a ~8h boat ride on the Japiim/Moa rivers and PRIOR ICMBio
 * (Cruzeiro do Sul) AUTHORIZATION; it is NOT a day trip nor a
 * free visit, and the visitation runs through the packages of
 * the 3 community lodges inside the park; the park entry fee
 * was NOT found in this round, so no ficha states free entry or
 * a value. The borders (Brasiléia–Cobija and Assis
 * Brasil–Iñapari) are registered ONLY as physical access facts
 * (the bridges exist and link the cities) — NO ficha promises a
 * crossing or details migration/customs requirements, which
 * this base deliberately did not verify in an official source.
 * The Chico Mendes Extractive Reserve is NOT a free-access
 * tour: visits only pre-arranged with ICMBio management and the
 * local hosts (in Xapuri it enters only in the combined
 * Seringal Cachoeira form; in Assis Brasil as a surroundings
 * reference to validate, never a ready-to-sell tour). Xapuri is
 * NOT a bus day trip from Rio Branco (~180–187 km / ~3h; the
 * consulted bus arrived after museum hours) — the itinerary
 * requires an overnight stay. The Acre timezone is UTC−5, 2h
 * behind Brasília (Lei 12.876/2013). NO municipal/state visitor
 * fee was located as in force for any of the 5 destinations —
 * all fee fields are zero, never invented. Lodging rates: only
 * 11 price citations in 40 lodgings, each with its caveat —
 * Rio Branco 4 (3 Google Hotels snapshots of 18/11/2026 for
 * 01–04/12/2026 plus Inácio via Expedia from a past date),
 * Brasiléia 2 (Braz Hotel R$ 50 from the house's official
 * Instagram; Palace R$ 150 from an aggregator-guide), Cruzeiro
 * do Sul 5 (Swamy from a current aggregator search; Plinio, Spa
 * Paraíso and Sesc ONLY from a JAN/2022 guide — old guide
 * prices, NOT 2026 live rates, to revalidate), Xapuri 0 and
 * Assis Brasil 0. Foreign-currency values were discarded
 * WITHOUT conversion (the ibis Rio Branco € reference on
 * Top3Hotels; the TripAdvisor € bands in Brasiléia). External
 * ratings always carry their review count; 0–5 ratings with a
 * count are converted ×2 with the conversion declared in
 * fonteNota; 0–10 ratings published WITHOUT a count enter with
 * aval: null and the warning in fonteNota; restaurant ratings
 * whose VALUE the source did not display (Churrascaria do
 * Gaúcho, 44 reviews; Naturalíssima, 21) enter rExt: null with
 * the count recorded in fonteNota. WhatsApp is stored ONLY
 * where the source labels the number as WhatsApp — in this
 * whole load, only the Braz Hotel (Brasiléia), from the house's
 * official post; the Serra do Divisor lodge phones published by
 * Agência AC as contact/booking are NOT labeled WhatsApp and
 * are not stored as such. Two Rio Branco restaurant fichas rest
 * on a SINGLE WEAK SOURCE (AskLocals — Peixaria do Chef and
 * Restaurante Sabor da Amazônia, the latter with an internal
 * address divergence in the source itself) and enter as
 * presence-to-verify with the caveat printed in the ficha. No
 * establishment was confirmed CLOSED in this round (the
 * Tardezinha closure is a social-media report, registered in
 * AC_PENDENCIAS; Assis-SP results were discarded in block as a
 * different city). The collection hit the search rate limit
 * (HTTP 429) in the complementary rounds — the Places/Booking
 * round in a closed date is mandatory before commercial use and
 * is pendency nº 1. Guarded by the "acre_v1" settings marker;
 * on a fresh seed the catalog is already in the SEED (see
 * seed.ts) and the marker stays unset, exactly like the
 * PR/SC/RS/GO+DF/MT/MS/RO/TO state loads.
 */
async function loadAcre(db: Db): Promise<{
  loaded: boolean;
  destinations: number;
  hotels: number;
  establishments: number;
  tours: number;
  menuItems: number;
}> {
  const marker = await getSetting(db, "acre_v1");
  if (marker) {
    return { loaded: false, destinations: 0, hotels: 0, establishments: 0, tours: 0, menuItems: 0 };
  }
  const normalizeName = (s: string): string =>
    s
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, " ")
      .trim();
  let hotels = 0;
  let establishments = 0;
  let tours = 0;
  let menuItems = 0;
  for (const destId of AC_DEST_IDS) {
    const seedDest = SEED.destinations.find((d) => d.id === destId);
    if (seedDest) {
      const destRows = await db.select().from(schema.destinations).where(eq(schema.destinations.id, destId));
      if (destRows.length === 0) {
        await db.insert(schema.destinations).values(seedDestRow(seedDest));
      }
    }
    const existingHotels = await db.select().from(schema.hotels).where(eq(schema.hotels.destId, destId));
    const seenHotels = new Set(existingHotels.map((h) => normalizeName(h.name)));
    const hotelRows: ReturnType<typeof seedHotelRow>[] = [];
    for (const h of SEED.hotels[destId] ?? []) {
      const key = normalizeName(h.nome);
      if (seenHotels.has(key)) continue;
      seenHotels.add(key);
      hotelRows.push(seedHotelRow(destId, h));
    }
    if (hotelRows.length > 0) await db.insert(schema.hotels).values(hotelRows);
    hotels += hotelRows.length;

    const existingEstabs = await db.select().from(schema.establishments).where(eq(schema.establishments.destId, destId));
    const seenEstabs = new Set(existingEstabs.map((e) => normalizeName(e.name)));
    for (const e of SEED.establishments[destId] ?? []) {
      const key = normalizeName(e.nome);
      if (seenEstabs.has(key)) continue;
      seenEstabs.add(key);
      const [inserted] = await db.insert(schema.establishments).values(seedEstabRow(destId, e)).returning();
      establishments += 1;
      const menuSeed = SEED.menus[`${destId}|${e.nome}`] ?? [];
      if (inserted && menuSeed.length > 0) {
        await db.insert(schema.menuItems).values(
          menuSeed.map((m, i) => ({
            establishmentId: inserted.id,
            nome: m.nome,
            descricao: m.descricao ?? null,
            preco: m.preco ?? null,
            categoria: m.categoria ?? null,
            ordem: i,
          })),
        );
        menuItems += menuSeed.length;
      }
    }

    const existingTours = await db.select().from(schema.tours).where(eq(schema.tours.destId, destId));
    const seenTours = new Set(existingTours.map((t) => normalizeName(t.name)));
    const tourRows: ReturnType<typeof seedTourRow>[] = [];
    for (const t of SEED.tours[destId] ?? []) {
      const key = normalizeName(t.nome);
      if (seenTours.has(key)) continue;
      seenTours.add(key);
      tourRows.push(seedTourRow(destId, t));
    }
    if (tourRows.length > 0) await db.insert(schema.tours).values(tourRows);
    tours += tourRows.length;
  }
  await setSetting(db, "acre_v1", new Date().toISOString());
  return { loaded: true, destinations: AC_DEST_IDS.length, hotels, establishments, tours, menuItems };
}

/**
 * One-time INSERT-ONLY load of the Roraima catalog collected
 * 12/12/2026 (base_roraima.md): 4 NEW destinations (Boa Vista,
 * Pacaraima, Tepequém/Amajari and Uiramutã/Monte Roraima) with
 * 33 lodgings, 20 establishments and 25 tours/expeditions —
 * the counts match the base's summary table exactly, with no
 * count divergence in this load. LOCKED FACTS from the base:
 * the ascent of MONTE RORAIMA is ONLY from the Venezuelan side
 * (Paraitepuy), with a licensed Pemón guide MANDATORY
 * (Inparques), prior authorization from PARNA/ICMBio (Brazil)
 * and Inparques (Venezuela), and a VALID PASSPORT MANDATORY
 * EVEN FOR BRAZILIANS (minimum 6-month validity per the
 * operators) plus the international yellow-fever certificate;
 * there is NO ascent trail from Brazil — the Brazilian side
 * (5% of the massif per PlanetaEXO; under 10% per the ICMBio
 * Management Plan) lies inside the Monte Roraima National Park
 * + Raposa Serra do Sol Indigenous Land and would require
 * technical climbing with prior ICMBio authorization;
 * Brazilian visitation happens ON THE PLATEAU, AFTER ascending
 * via Venezuela (plateau trails signed by ICMBio in 2019:
 * Mirante do Nascer do Sol, Mirante do Cotingo). Every
 * commercial expedition leaves Boa Vista → Pacaraima → Santa
 * Elena de Uairén → 4×4 to Paraitepuy → trail; the standard
 * format is a 10-day package from Boa Vista (7 trekking days,
 * 3 nights on the plateau), with a 12-day long format (9
 * trekking days, 5 plateau nights, Lago Gladys and the
 * Brazilian side). Status Dec/2026: OPERATING, with published
 * 2027 departures — border and operation must be reconfirmed
 * with the operator and ICMBio at each sale. The R$ 50/person
 * "PARNA entry fee" appears at ONE operator only (Clube
 * Native), WITHOUT ICMBio confirmation — it is recorded in the
 * expedition ficha as an operator charge, NEVER as an official
 * fee; NO municipal visitor fee was located for Boa Vista or
 * Pacaraima and Tepequém has NO unified fee, so all fee fields
 * are zero, never invented. TEPEQUÉM: there is NO confirmed
 * "APA Tepequém" — no APA decree was located; what is official
 * is State Law 2.026/2024 (waterfalls, caves, water courses
 * and the Vila do Tepequém as material, historical and
 * cultural heritage of Roraima), the enforced APPs and the
 * Sesc RPPN; NO ficha claims an APA. Access is paved (BR-174 +
 * RR-203, ~210 km/~3h from Boa Vista) with no unified fee;
 * the local conductor is paid separately, with no published
 * price. "Lagoa Verde" was NOT located as an attraction — the
 * real names are Cachoeira da Laje Verde and Lagoa do Paraíso,
 * and no ficha uses the unconfirmed name. The PACARAIMA–SANTA
 * ELENA border was OPEN in the most recent located sources
 * (MigraSegura, field verification of 27/07/2026), the only
 * regular road crossing between Brazil and Venezuela (BR-174),
 * with a historical temporary closure on 03/01/2026 (3h–13h30,
 * reversed the same day); it is registered ONLY as an access
 * fact — NO ficha promises a crossing or details migration
 * requirements, and NO official source with the document
 * detail was captured in this round (pendency). UIRAMUTÃ has a
 * REAL MINIMUM supply: 4 lodgings and only 2 confirmed
 * restaurants — the 3–4 restaurant target was NOT filled
 * because no more houses are confirmed in the sources; the
 * expedition's logistics base is Boa Vista (agencies) and
 * Santa Elena, NOT Uiramutã. The Uiramutam Palace Hotel of
 * Uiramutã is a distinct ficha from the Boa Vista namesake,
 * with its operational existence to confirm (pendency).
 * Waterfalls Urinduk and Waronkarem are geotourism POTENTIAL
 * (visitor social-media records only) — never sold as a
 * structured tour. Indigenous communities (Kauwê, Raposa
 * Serra do Sol): visits ONLY with authorization and local
 * accompaniment — never a free tour. Published rates: only 11
 * of 33 lodgings (Boa Vista 10 of 11, all "a partir de" from
 * guides/aggregators with wide divergences recorded side by
 * side without arbitration — Aipana R$ 140 × 387 × 483–486;
 * Roka R$ 218 × 450 × 500; Pacaraima 0 of 8; Tepequém 1 of 10 —
 * Pousada Tepequém, official site, from R$ 360; Uiramutã 0 of
 * 4). Foreign-currency values were discarded WITHOUT
 * conversion (US$ from aggregators and Venezuelan operators;
 * the "££–£££"/"€€–€€€" portal bands are cadastral price
 * ranges, not prices). External ratings always carry their
 * review count; 0–5 ratings with a count are converted ×2
 * with the conversion declared in fonteNota; 0–10 ratings
 * published WITHOUT a count enter with aval: null and the
 * warning in fonteNota; restaurant ratings enter rExt on the
 * source's original 0–5 scale, and a rating without a count
 * is NOT posted (the Pousada do Sossego category notes in
 * Pacaraima are recorded in fonteNota only). WhatsApp is
 * stored ONLY where the source labels the number as WhatsApp
 * — in this whole load, only the Ferrari Palace Hotel (Boa
 * Vista, UERR event lodging page), the Estância Sesc
 * Tepequém reception (labeled in the disclosed contact list)
 * and the Hotel e Pousada Urucá (Uiramutã, WhatsApp icon on
 * the house's official posts). No establishment was confirmed
 * CLOSED in this round; exclusions are recorded in
 * RR_PENDENCIAS (Hotel Barruada of Buritis — possible
 * duplicate of the Centro Barrudada Palace; the Nobres/MT
 * Pousada Canto das Araras namesake; the old Sesc Tepequém
 * tariff; Pacaraima's Restaurante do Seu Antônio — traveler
 * video only; US$ packages from Santa Elena operators). The
 * collection hit the search rate limit (HTTP 429) in the
 * complementary rounds — the Places/Booking round in a closed
 * date is mandatory before commercial use and is pendency
 * nº 1. Guarded by the "roraima_v1" settings marker; on a
 * fresh seed the catalog is already in the SEED (see seed.ts)
 * and the marker stays unset, exactly like the
 * PR/SC/RS/GO+DF/MT/MS/RO/TO/AC state loads.
 */
async function loadRoraima(db: Db): Promise<{
  loaded: boolean;
  destinations: number;
  hotels: number;
  establishments: number;
  tours: number;
  menuItems: number;
}> {
  const marker = await getSetting(db, "roraima_v1");
  if (marker) {
    return { loaded: false, destinations: 0, hotels: 0, establishments: 0, tours: 0, menuItems: 0 };
  }
  const normalizeName = (s: string): string =>
    s
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, " ")
      .trim();
  let hotels = 0;
  let establishments = 0;
  let tours = 0;
  let menuItems = 0;
  for (const destId of RR_DEST_IDS) {
    const seedDest = SEED.destinations.find((d) => d.id === destId);
    if (seedDest) {
      const destRows = await db.select().from(schema.destinations).where(eq(schema.destinations.id, destId));
      if (destRows.length === 0) {
        await db.insert(schema.destinations).values(seedDestRow(seedDest));
      }
    }
    const existingHotels = await db.select().from(schema.hotels).where(eq(schema.hotels.destId, destId));
    const seenHotels = new Set(existingHotels.map((h) => normalizeName(h.name)));
    const hotelRows: ReturnType<typeof seedHotelRow>[] = [];
    for (const h of SEED.hotels[destId] ?? []) {
      const key = normalizeName(h.nome);
      if (seenHotels.has(key)) continue;
      seenHotels.add(key);
      hotelRows.push(seedHotelRow(destId, h));
    }
    if (hotelRows.length > 0) await db.insert(schema.hotels).values(hotelRows);
    hotels += hotelRows.length;

    const existingEstabs = await db.select().from(schema.establishments).where(eq(schema.establishments.destId, destId));
    const seenEstabs = new Set(existingEstabs.map((e) => normalizeName(e.name)));
    for (const e of SEED.establishments[destId] ?? []) {
      const key = normalizeName(e.nome);
      if (seenEstabs.has(key)) continue;
      seenEstabs.add(key);
      const [inserted] = await db.insert(schema.establishments).values(seedEstabRow(destId, e)).returning();
      establishments += 1;
      const menuSeed = SEED.menus[`${destId}|${e.nome}`] ?? [];
      if (inserted && menuSeed.length > 0) {
        await db.insert(schema.menuItems).values(
          menuSeed.map((m, i) => ({
            establishmentId: inserted.id,
            nome: m.nome,
            descricao: m.descricao ?? null,
            preco: m.preco ?? null,
            categoria: m.categoria ?? null,
            ordem: i,
          })),
        );
        menuItems += menuSeed.length;
      }
    }

    const existingTours = await db.select().from(schema.tours).where(eq(schema.tours.destId, destId));
    const seenTours = new Set(existingTours.map((t) => normalizeName(t.name)));
    const tourRows: ReturnType<typeof seedTourRow>[] = [];
    for (const t of SEED.tours[destId] ?? []) {
      const key = normalizeName(t.nome);
      if (seenTours.has(key)) continue;
      seenTours.add(key);
      tourRows.push(seedTourRow(destId, t));
    }
    if (tourRows.length > 0) await db.insert(schema.tours).values(tourRows);
    tours += tourRows.length;
  }
  await setSetting(db, "roraima_v1", new Date().toISOString());
  return { loaded: true, destinations: RR_DEST_IDS.length, hotels, establishments, tours, menuItems };
}

/**
 * One-time INSERT-ONLY load of the Pará catalog of 12/12/2026
 * (Norte, macroregion "norte" — the fifth Norte load): 8 NEW
 * destinations (Belém, Ilha do Marajó/Soure-Salvaterra, Ilha
 * do Combu, Santarém, Alter do Chão, Salinópolis, Ilha do
 * Algodoal and Bragança) with 75 lodgings, 39 establishments
 * and 47 tours collected with source and date in
 * ~/workspace/axis-travel/dados_reais_2027-02-12/
 * (base_para_belem_marajo.md + base_para_oeste_litoral.md).
 * Two count divergences against the bases' summary tables,
 * decided by the bases' own text: establishments are 39, not
 * 40 (Marajó's third "ficha" is expressly a market reference —
 * the PF de búfalo from R$ 33/person — not a house; it lives
 * in Marajó's snapNote and in PA_PENDENCIAS) and tours are 47,
 * not 49 (the Museu do Marajó and the Museu Dica Frazão are
 * marked by the bases themselves as OUTSIDE the sellable list
 * for unconfirmed operation — pendencies only). LOCKED FACTS
 * from the bases: NO visitor fee in force was located for ANY
 * of the 8 destinations (Belém's Lei 669/1949 is historical;
 * the IDEFLOR-Bio APA Algodoal-Maiandeua page mentions no fee;
 * the FLONA do Tapajós entry is free with a mandatory local
 * guide) — all fee fields are zero, never invented. The
 * Remanso do Bosque restaurant (Belém) has been CLOSED since
 * April/2020 and is NOT loaded (the Castanho family's current
 * houses are Puba and Remanso do Peixe). Crossings to Marajó
 * follow the Henvil official table (henvil.com.br/tarifas,
 * 12/12/2026): Icoaraci↔Camará passenger R$ 30 econ / R$ 40
 * exec, Salvaterra↔Soure passenger officially FREE "até
 * ulterior deliberação"; the superseded Solar Encanto values
 * and the Combu crossing divergences (R$ 12 × R$ 7 × R$ 24)
 * are recorded side by side in the fichas, never resolved by
 * fiat. Ilha do Amor (Alter do Chão) exists as a beach only in
 * the vazante (~Aug–Dec, peak Oct–Nov); December is the last
 * month of the window/transition. Ilha do Algodoal is a
 * no-car island (IDEFLOR-Bio). The Peixaria Rayana unit in
 * Alter is "Permanently Closed" on Places and is NOT loaded —
 * only the Santarém unit enters. Ratings: hotel ratings enter
 * on the 0–10 scale — a 0–5 rating WITH count is converted ×2
 * with the conversion declared in fonteNota; a 0–10 rating
 * WITHOUT count enters with aval: null; a "mais de X" count
 * enters as the floor X with the declaration; restaurant rExt
 * stays on the original 0–5 scale, only with a count (only 3
 * restaurants in the whole load have a usable rating).
 * WhatsApp ONLY where the source labels it — in this whole
 * load, only the Pousada Marajó For You (house flyer), the
 * Remanso do Peixe and the Quintal do Saulo restaurants (per
 * their own fichas) and the Fazenda São Jerônimo tour. Foreign
 * currency is NEVER converted (Pousada dos Guarás US$ 680
 * stays out of diaria; the Civitatis Combu tour US$ 87.33 is
 * cited unconverted). No photos (PA_DEST_MEDIA empty) and no
 * official priced menus (PA_MENUS empty) were collected; the
 * collection hit the HTTP 429 rate limit — the closed-date
 * Places/Booking round is pendency nº 1. Nothing is deleted
 * or overwritten: a destination row is created only when
 * absent and each ficha is inserted only when its normalized
 * name is not already present in the destination, so owner
 * edits survive. Guarded by the "para_v1" settings marker;
 * on a fresh seed the catalog is already in the SEED (see
 * seed.ts) and the marker stays unset, exactly like the
 * PR/SC/RS/GO+DF/MT/MS/RO/TO/AC/RR state loads.
 */
async function loadPara(db: Db): Promise<{
  loaded: boolean;
  destinations: number;
  hotels: number;
  establishments: number;
  tours: number;
  menuItems: number;
}> {
  const marker = await getSetting(db, "para_v1");
  if (marker) {
    return { loaded: false, destinations: 0, hotels: 0, establishments: 0, tours: 0, menuItems: 0 };
  }
  const normalizeName = (s: string): string =>
    s
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, " ")
      .trim();
  let hotels = 0;
  let establishments = 0;
  let tours = 0;
  let menuItems = 0;
  for (const destId of PA_DEST_IDS) {
    const seedDest = SEED.destinations.find((d) => d.id === destId);
    if (seedDest) {
      const destRows = await db.select().from(schema.destinations).where(eq(schema.destinations.id, destId));
      if (destRows.length === 0) {
        await db.insert(schema.destinations).values(seedDestRow(seedDest));
      }
    }
    const existingHotels = await db.select().from(schema.hotels).where(eq(schema.hotels.destId, destId));
    const seenHotels = new Set(existingHotels.map((h) => normalizeName(h.name)));
    const hotelRows: ReturnType<typeof seedHotelRow>[] = [];
    for (const h of SEED.hotels[destId] ?? []) {
      const key = normalizeName(h.nome);
      if (seenHotels.has(key)) continue;
      seenHotels.add(key);
      hotelRows.push(seedHotelRow(destId, h));
    }
    if (hotelRows.length > 0) await db.insert(schema.hotels).values(hotelRows);
    hotels += hotelRows.length;

    const existingEstabs = await db.select().from(schema.establishments).where(eq(schema.establishments.destId, destId));
    const seenEstabs = new Set(existingEstabs.map((e) => normalizeName(e.name)));
    for (const e of SEED.establishments[destId] ?? []) {
      const key = normalizeName(e.nome);
      if (seenEstabs.has(key)) continue;
      seenEstabs.add(key);
      const [inserted] = await db.insert(schema.establishments).values(seedEstabRow(destId, e)).returning();
      establishments += 1;
      const menuSeed = SEED.menus[`${destId}|${e.nome}`] ?? [];
      if (inserted && menuSeed.length > 0) {
        await db.insert(schema.menuItems).values(
          menuSeed.map((m, i) => ({
            establishmentId: inserted.id,
            nome: m.nome,
            descricao: m.descricao ?? null,
            preco: m.preco ?? null,
            categoria: m.categoria ?? null,
            ordem: i,
          })),
        );
        menuItems += menuSeed.length;
      }
    }

    const existingTours = await db.select().from(schema.tours).where(eq(schema.tours.destId, destId));
    const seenTours = new Set(existingTours.map((t) => normalizeName(t.name)));
    const tourRows: ReturnType<typeof seedTourRow>[] = [];
    for (const t of SEED.tours[destId] ?? []) {
      const key = normalizeName(t.nome);
      if (seenTours.has(key)) continue;
      seenTours.add(key);
      tourRows.push(seedTourRow(destId, t));
    }
    if (tourRows.length > 0) await db.insert(schema.tours).values(tourRows);
    tours += tourRows.length;
  }
  await setSetting(db, "para_v1", new Date().toISOString());
  return { loaded: true, destinations: PA_DEST_IDS.length, hotels, establishments, tours, menuItems };
}

/**
 * One-time INSERT-ONLY load of the Amapá catalog of 12/12/2026
 * (Norte, macroregion "norte" — the sixth Norte load): 4 NEW
 * destinations (Macapá, Mazagão/Mazagão Velho, Oiapoque and
 * Serra do Navio) with 39 lodgings, 13 establishments and 18
 * tours collected with source and date in
 * ~/workspace/axis-travel/dados_reais_2027-02-12/base_amapa.md
 * (main collection + complementary round of the same date —
 * the main collection was interrupted by the HTTP 429 rate
 * limit and the complementary round closed Oiapoque, Serra do
 * Navio and Macapá's rates). One count reading against the
 * base's summary table, decided by the base's own text:
 * lodgings are 39, the table's own sum (13 Macapá + 4 Mazagão
 * + 21 Oiapoque + 1 VERIFIED Serra do Navio) — the 2 Serra do
 * Navio houses recorded only in a 2010 source (Hotel Serra do
 * Navio and Pousada Borboleta, with January/2010 rates that
 * are NOT current) stay OUT of the load and live only in
 * AP_PENDENCIAS, the same precedent as the Pará load for what
 * the base marks as unconfirmed; if confirmed, they enter as
 * new lodgings and the total closes at 41. Establishments
 * (13) and tours (18) match the base's table exactly.
 * LOCKED FACTS from the base: the Oiapoque Binational Bridge
 * has been OPEN to traffic since 20/03/2017; per the French
 * Embassy in Brazil, since 31/07/2026 Brazilians do NOT need
 * a short-stay visa for French Guiana — a 6-MONTH TEST
 * suspension (expires ~31/01/2027; renewal unpublished as of
 * 28/11/2026; REVALIDATE before trips from Feb/2027 on), up
 * to 30 days per 6-month period, with a passport valid 3+
 * months beyond departure, travel insurance with ≥ €30,000
 * medical coverage, proof of lodging, proof of funds and the
 * international yellow-fever certificate (vaccine ≥ 10 days
 * before); the exemption does NOT cover work; French Guiana
 * is a French overseas department (DROM), NOT Schengen. The
 * border enters as an ACCESS FACT with that caveat and those
 * dates — no crossing is ever promised; pre-31/07/2026
 * guides still listing a mandatory consular visa are
 * OUTDATED. NO municipal/state tourism fee in force was
 * located for ANY of the 4 destinations — all fee fields are
 * zero, never invented; confirmed admissions: Fortaleza de
 * São José FREE (Ibram), Museu Kuahí FREE (Instituto Iepé),
 * Tumucumaque no entry fee but prior ICMBio authorization
 * and a mandatory authorized guide; Museu Sacaca's free
 * entry is affirmed by guides but NOT confirmed by Ibram, so
 * the ficha never promises it. Macapá has NO road link to
 * the rest of Brazil (arrival by air or river — the road
 * parameters are model parameters via the Belém corridor).
 * Fortaleza de São José is under staged restoration but OPEN
 * (entry only via the south side; hours diverge between
 * sources — 8h–17h30 × 8h–17h × 9h–17h — recorded, no
 * choice). The Marco Zero monument is under a 2026
 * restoration (access may be restricted) and the equinox
 * phenomenon does NOT happen in December. The Trapiche
 * Eliezer Levy REOPENED on 27/12/2024 after more than a
 * decade closed. The Festa de São Tiago (Mazagão Velho) runs
 * 16–28 JULY — out of season in December, never sold as
 * available. Mazagão's real offer is officially weak
 * (Fecomércio/Setur-AP diagnostic: only 6 lodging businesses
 * in the whole municipality); 3 of its 4 lodgings come from
 * a single old guide and enter flagged UNVERIFIED — the
 * destination works today as a Macapá day trip. Serra do
 * Navio is a MINIMUM base (1 verified hotel, 0 restaurants
 * collected — a niche destination); the Santana ↔ Serra do
 * Navio passenger train's 2026 operation is NOT confirmed
 * and is never cited as a current option. Ratings: hotel
 * ratings enter on the 0–10 scale — a 0–5 rating WITH count
 * is converted ×2 with the conversion declared in fonteNota;
 * a "mais de X" count enters as the floor X with the
 * declaration; the Hotel Verde Mares 8.0/10 WITHOUT a count
 * is NOT entered (the base expressly rules it unusable —
 * cited in fonteNota with nota: null); restaurant rExt
 * stays on the original 0–5 scale, only with a count (only
 * 1 restaurant in the whole load has a usable rating:
 * Rodeios, Oiapoque, 5.0 in just 4 evaluations — minimum
 * sample, with the base's express caution). WhatsApp ONLY
 * where the source labels it — in this whole load, only the
 * Hotel do Forte's +55 96 99148-0386, labeled "(Somente
 * Whatsapp)" in the house's own description; every other
 * phone enters as tel. The Restaurante Sabor Brasileiro
 * phone carries area code 68 (Acre) on an Amapá ficha (96):
 * recorded EXACTLY as in the source, with the alert in the
 * ficha. Foreign currency is NEVER converted (the Top3Hotels
 * EUR prices for Macapá were ignored by the base). No photos
 * (AP_DEST_MEDIA empty) and no priced menus (AP_MENUS empty)
 * were collected; the base stays partial where marked
 * (Oiapoque ratings/rates, Serra do Navio restaurants,
 * Macapá restaurant ratings/prices are pendencies, never
 * estimated). Nothing is deleted or overwritten: a
 * destination row is created only when absent and each ficha
 * is inserted only when its normalized name is not already
 * present in the destination, so owner edits survive.
 * Guarded by the "amapa_v1" settings marker; on a fresh seed
 * the catalog is already in the SEED (see seed.ts) and the
 * marker stays unset, exactly like the
 * PR/SC/RS/GO+DF/MT/MS/RO/TO/AC/RR/PA state loads.
 */
async function loadAmapa(db: Db): Promise<{
  loaded: boolean;
  destinations: number;
  hotels: number;
  establishments: number;
  tours: number;
  menuItems: number;
}> {
  const marker = await getSetting(db, "amapa_v1");
  if (marker) {
    return { loaded: false, destinations: 0, hotels: 0, establishments: 0, tours: 0, menuItems: 0 };
  }
  const normalizeName = (s: string): string =>
    s
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, " ")
      .trim();
  let hotels = 0;
  let establishments = 0;
  let tours = 0;
  let menuItems = 0;
  for (const destId of AP_DEST_IDS) {
    const seedDest = SEED.destinations.find((d) => d.id === destId);
    if (seedDest) {
      const destRows = await db.select().from(schema.destinations).where(eq(schema.destinations.id, destId));
      if (destRows.length === 0) {
        await db.insert(schema.destinations).values(seedDestRow(seedDest));
      }
    }
    const existingHotels = await db.select().from(schema.hotels).where(eq(schema.hotels.destId, destId));
    const seenHotels = new Set(existingHotels.map((h) => normalizeName(h.name)));
    const hotelRows: ReturnType<typeof seedHotelRow>[] = [];
    for (const h of SEED.hotels[destId] ?? []) {
      const key = normalizeName(h.nome);
      if (seenHotels.has(key)) continue;
      seenHotels.add(key);
      hotelRows.push(seedHotelRow(destId, h));
    }
    if (hotelRows.length > 0) await db.insert(schema.hotels).values(hotelRows);
    hotels += hotelRows.length;

    const existingEstabs = await db.select().from(schema.establishments).where(eq(schema.establishments.destId, destId));
    const seenEstabs = new Set(existingEstabs.map((e) => normalizeName(e.name)));
    for (const e of SEED.establishments[destId] ?? []) {
      const key = normalizeName(e.nome);
      if (seenEstabs.has(key)) continue;
      seenEstabs.add(key);
      const [inserted] = await db.insert(schema.establishments).values(seedEstabRow(destId, e)).returning();
      establishments += 1;
      const menuSeed = SEED.menus[`${destId}|${e.nome}`] ?? [];
      if (inserted && menuSeed.length > 0) {
        await db.insert(schema.menuItems).values(
          menuSeed.map((m, i) => ({
            establishmentId: inserted.id,
            nome: m.nome,
            descricao: m.descricao ?? null,
            preco: m.preco ?? null,
            categoria: m.categoria ?? null,
            ordem: i,
          })),
        );
        menuItems += menuSeed.length;
      }
    }

    const existingTours = await db.select().from(schema.tours).where(eq(schema.tours.destId, destId));
    const seenTours = new Set(existingTours.map((t) => normalizeName(t.name)));
    const tourRows: ReturnType<typeof seedTourRow>[] = [];
    for (const t of SEED.tours[destId] ?? []) {
      const key = normalizeName(t.nome);
      if (seenTours.has(key)) continue;
      seenTours.add(key);
      tourRows.push(seedTourRow(destId, t));
    }
    if (tourRows.length > 0) await db.insert(schema.tours).values(tourRows);
    tours += tourRows.length;
  }
  await setSetting(db, "amapa_v1", new Date().toISOString());
  return { loaded: true, destinations: AP_DEST_IDS.length, hotels, establishments, tours, menuItems };
}

// Amazonas (AM) — a última carga do Brasil (seed-am.ts). INSERT-ONLY com
// dedupe por nome normalizado, como as demais cargas. Manaus ("man") já
// existe como destino legado: a linha do destino NÃO é tocada (só entra
// se faltar) e as fichas da base são ADICIONADAS às dele — as 3
// hospedagens legadas são puladas pelo dedupe de nome.
async function loadAmazonas(db: Db): Promise<{
  loaded: boolean;
  destinations: number;
  hotels: number;
  establishments: number;
  tours: number;
  menuItems: number;
}> {
  const marker = await getSetting(db, "amazonas_v1");
  if (marker) {
    return { loaded: false, destinations: 0, hotels: 0, establishments: 0, tours: 0, menuItems: 0 };
  }
  const normalizeName = (s: string): string =>
    s
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, " ")
      .trim();
  let hotels = 0;
  let establishments = 0;
  let tours = 0;
  let menuItems = 0;
  for (const destId of AM_DEST_IDS) {
    const seedDest = SEED.destinations.find((d) => d.id === destId);
    if (seedDest) {
      const destRows = await db.select().from(schema.destinations).where(eq(schema.destinations.id, destId));
      if (destRows.length === 0) {
        await db.insert(schema.destinations).values(seedDestRow(seedDest));
      }
    }
    const existingHotels = await db.select().from(schema.hotels).where(eq(schema.hotels.destId, destId));
    const seenHotels = new Set(existingHotels.map((h) => normalizeName(h.name)));
    const hotelRows: ReturnType<typeof seedHotelRow>[] = [];
    for (const h of SEED.hotels[destId] ?? []) {
      const key = normalizeName(h.nome);
      if (seenHotels.has(key)) continue;
      seenHotels.add(key);
      hotelRows.push(seedHotelRow(destId, h));
    }
    if (hotelRows.length > 0) await db.insert(schema.hotels).values(hotelRows);
    hotels += hotelRows.length;

    const existingEstabs = await db.select().from(schema.establishments).where(eq(schema.establishments.destId, destId));
    const seenEstabs = new Set(existingEstabs.map((e) => normalizeName(e.name)));
    for (const e of SEED.establishments[destId] ?? []) {
      const key = normalizeName(e.nome);
      if (seenEstabs.has(key)) continue;
      seenEstabs.add(key);
      const [inserted] = await db.insert(schema.establishments).values(seedEstabRow(destId, e)).returning();
      establishments += 1;
      const menuSeed = SEED.menus[`${destId}|${e.nome}`] ?? [];
      if (inserted && menuSeed.length > 0) {
        await db.insert(schema.menuItems).values(
          menuSeed.map((m, i) => ({
            establishmentId: inserted.id,
            nome: m.nome,
            descricao: m.descricao ?? null,
            preco: m.preco ?? null,
            categoria: m.categoria ?? null,
            ordem: i,
          })),
        );
        menuItems += menuSeed.length;
      }
    }

    const existingTours = await db.select().from(schema.tours).where(eq(schema.tours.destId, destId));
    const seenTours = new Set(existingTours.map((t) => normalizeName(t.name)));
    const tourRows: ReturnType<typeof seedTourRow>[] = [];
    for (const t of SEED.tours[destId] ?? []) {
      const key = normalizeName(t.nome);
      if (seenTours.has(key)) continue;
      seenTours.add(key);
      tourRows.push(seedTourRow(destId, t));
    }
    if (tourRows.length > 0) await db.insert(schema.tours).values(tourRows);
    tours += tourRows.length;
  }
  await setSetting(db, "amazonas_v1", new Date().toISOString());
  return { loaded: true, destinations: AM_DEST_IDS.length, hotels, establishments, tours, menuItems };
}

// RN Litoral Sul — complemento (seed-rn-sul.ts): 2 destinos NOVOS
// (Baía Formosa e Barra do Cunhaú/Canguaretama) no micro existente
// "rn-litoral-sul", que só tinha a Pipa. INSERT-ONLY com dedupe por
// nome normalizado, como as demais cargas: a linha do destino só é
// criada se faltar e cada ficha só entra se o nome normalizado ainda
// não existir no destino — nada é apagado nem sobrescrito.
// Guarded by the "rn_litoral_sul_v1" settings marker.
async function loadRnLitoralSul(db: Db): Promise<{
  loaded: boolean;
  destinations: number;
  hotels: number;
  establishments: number;
  tours: number;
  menuItems: number;
}> {
  const marker = await getSetting(db, "rn_litoral_sul_v1");
  if (marker) {
    return { loaded: false, destinations: 0, hotels: 0, establishments: 0, tours: 0, menuItems: 0 };
  }
  const normalizeName = (s: string): string =>
    s
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, " ")
      .trim();
  let hotels = 0;
  let establishments = 0;
  let tours = 0;
  let menuItems = 0;
  for (const destId of RNSUL_DEST_IDS) {
    const seedDest = SEED.destinations.find((d) => d.id === destId);
    if (seedDest) {
      const destRows = await db.select().from(schema.destinations).where(eq(schema.destinations.id, destId));
      if (destRows.length === 0) {
        await db.insert(schema.destinations).values(seedDestRow(seedDest));
      }
    }
    const existingHotels = await db.select().from(schema.hotels).where(eq(schema.hotels.destId, destId));
    const seenHotels = new Set(existingHotels.map((h) => normalizeName(h.name)));
    const hotelRows: ReturnType<typeof seedHotelRow>[] = [];
    for (const h of SEED.hotels[destId] ?? []) {
      const key = normalizeName(h.nome);
      if (seenHotels.has(key)) continue;
      seenHotels.add(key);
      hotelRows.push(seedHotelRow(destId, h));
    }
    if (hotelRows.length > 0) await db.insert(schema.hotels).values(hotelRows);
    hotels += hotelRows.length;

    const existingEstabs = await db.select().from(schema.establishments).where(eq(schema.establishments.destId, destId));
    const seenEstabs = new Set(existingEstabs.map((e) => normalizeName(e.name)));
    for (const e of SEED.establishments[destId] ?? []) {
      const key = normalizeName(e.nome);
      if (seenEstabs.has(key)) continue;
      seenEstabs.add(key);
      const [inserted] = await db.insert(schema.establishments).values(seedEstabRow(destId, e)).returning();
      establishments += 1;
      const menuSeed = SEED.menus[`${destId}|${e.nome}`] ?? [];
      if (inserted && menuSeed.length > 0) {
        await db.insert(schema.menuItems).values(
          menuSeed.map((m, i) => ({
            establishmentId: inserted.id,
            nome: m.nome,
            descricao: m.descricao ?? null,
            preco: m.preco ?? null,
            categoria: m.categoria ?? null,
            ordem: i,
          })),
        );
        menuItems += menuSeed.length;
      }
    }

    const existingTours = await db.select().from(schema.tours).where(eq(schema.tours.destId, destId));
    const seenTours = new Set(existingTours.map((t) => normalizeName(t.name)));
    const tourRows: ReturnType<typeof seedTourRow>[] = [];
    for (const t of SEED.tours[destId] ?? []) {
      const key = normalizeName(t.nome);
      if (seenTours.has(key)) continue;
      seenTours.add(key);
      tourRows.push(seedTourRow(destId, t));
    }
    if (tourRows.length > 0) await db.insert(schema.tours).values(tourRows);
    tours += tourRows.length;
  }
  await setSetting(db, "rn_litoral_sul_v1", new Date().toISOString());
  return { loaded: true, destinations: RNSUL_DEST_IDS.length, hotels, establishments, tours, menuItems };
}

// Argentina — carga internacional (seed-ar.ts): 10 destinos NOVOS, cada
// um no seu micro "ar-*" (macro "internacional"), 253 fichas (113
// hospedagens, 75 restaurantes, 65 passeios) + 28 itens de cardápio de
// Córdoba. Preços SEMPRE na moeda publicada (ARS/US$) nos campos
// diariaExt/ticketExt/precoExt/precoExt dos itens — os campos numéricos
// em R$ ficam null e NADA é convertido; hotelDia/alimDia seguem o
// precedente de Buenos Aires (derivações no cabeçalho de seed-ar.ts).
// INSERT-ONLY com dedupe por nome normalizado, como as demais cargas.
// Guarded by the "argentina_v1" settings marker.
// Insere destinos argentinos (a linha do destino, se ausente, + as
// fichas com dedupe por nome normalizado): é o caminho de inserção da
// carga Argentina, usado por loadArgentina (os 10 destinos) e pela
// correção fixArgentinaIds (os 3 destinos renomeados brc/cba/sla).
async function insertArgentinaDestinations(
  db: Db,
  destIds: readonly string[],
): Promise<{ hotels: number; establishments: number; tours: number; menuItems: number }> {
  const normalizeName = (s: string): string =>
    s
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, " ")
      .trim();
  let hotels = 0;
  let establishments = 0;
  let tours = 0;
  let menuItems = 0;
  for (const destId of destIds) {
    const seedDest = SEED.destinations.find((d) => d.id === destId);
    if (seedDest) {
      const destRows = await db.select().from(schema.destinations).where(eq(schema.destinations.id, destId));
      if (destRows.length === 0) {
        await db.insert(schema.destinations).values(seedDestRow(seedDest));
      }
    }
    const existingHotels = await db.select().from(schema.hotels).where(eq(schema.hotels.destId, destId));
    const seenHotels = new Set(existingHotels.map((h) => normalizeName(h.name)));
    const hotelRows: ReturnType<typeof seedHotelRow>[] = [];
    for (const h of SEED.hotels[destId] ?? []) {
      const key = normalizeName(h.nome);
      if (seenHotels.has(key)) continue;
      seenHotels.add(key);
      hotelRows.push(seedHotelRow(destId, h));
    }
    if (hotelRows.length > 0) await db.insert(schema.hotels).values(hotelRows);
    hotels += hotelRows.length;

    const existingEstabs = await db.select().from(schema.establishments).where(eq(schema.establishments.destId, destId));
    const seenEstabs = new Set(existingEstabs.map((e) => normalizeName(e.name)));
    for (const e of SEED.establishments[destId] ?? []) {
      const key = normalizeName(e.nome);
      if (seenEstabs.has(key)) continue;
      seenEstabs.add(key);
      const [inserted] = await db.insert(schema.establishments).values(seedEstabRow(destId, e)).returning();
      establishments += 1;
      const menuSeed = SEED.menus[`${destId}|${e.nome}`] ?? [];
      if (inserted && menuSeed.length > 0) {
        await db.insert(schema.menuItems).values(
          menuSeed.map((m, i) => ({
            establishmentId: inserted.id,
            nome: m.nome,
            descricao: m.descricao ?? null,
            preco: m.preco ?? null,
            precoExt: m.precoExt ?? null,
            categoria: m.categoria ?? null,
            ordem: i,
          })),
        );
        menuItems += menuSeed.length;
      }
    }

    const existingTours = await db.select().from(schema.tours).where(eq(schema.tours.destId, destId));
    const seenTours = new Set(existingTours.map((t) => normalizeName(t.name)));
    const tourRows: ReturnType<typeof seedTourRow>[] = [];
    for (const t of SEED.tours[destId] ?? []) {
      const key = normalizeName(t.nome);
      if (seenTours.has(key)) continue;
      seenTours.add(key);
      tourRows.push(seedTourRow(destId, t));
    }
    if (tourRows.length > 0) await db.insert(schema.tours).values(tourRows);
    tours += tourRows.length;
  }
  return { hotels, establishments, tours, menuItems };
}

async function loadArgentina(db: Db): Promise<{
  loaded: boolean;
  destinations: number;
  hotels: number;
  establishments: number;
  tours: number;
  menuItems: number;
}> {
  const marker = await getSetting(db, "argentina_v1");
  if (marker) {
    return { loaded: false, destinations: 0, hotels: 0, establishments: 0, tours: 0, menuItems: 0 };
  }
  const counts = await insertArgentinaDestinations(db, AR_DEST_IDS);
  await setSetting(db, "argentina_v1", new Date().toISOString());
  return { loaded: true, destinations: AR_DEST_IDS.length, ...counts };
}

// Uruguay load (13/12/2026): same INSERT-ONLY mechanics as Argentina —
// insertArgentinaDestinations is generic over SEED (it reads the merged
// SEED.destinations/hotels/establishments/tours/menus by destination id),
// so the Uruguay loader reuses it with UY_DEST_IDS. Guarded by the
// "uruguay_v1" settings marker.
async function loadUruguay(db: Db): Promise<{
  loaded: boolean;
  destinations: number;
  hotels: number;
  establishments: number;
  tours: number;
  menuItems: number;
}> {
  const marker = await getSetting(db, "uruguay_v1");
  if (marker) {
    return { loaded: false, destinations: 0, hotels: 0, establishments: 0, tours: 0, menuItems: 0 };
  }
  const counts = await insertArgentinaDestinations(db, UY_DEST_IDS);
  await setSetting(db, "uruguay_v1", new Date().toISOString());
  return { loaded: true, destinations: UY_DEST_IDS.length, ...counts };
}

// Mossoró (RN) + Icapuí (CE) load (15/12/2026): two NEW destinations
// (mos/ica), collected in dados_rn/base_mossoro.md and
// dados_ce/base_icapi.md and approved by Adelci on 15/12/2026. Same
// INSERT-ONLY mechanics as Argentina/Uruguay — the generic inserter
// reads the merged SEED by destination id, creates the destination
// rows when absent and dedupes fichas by (destId, normalized name).
// Anchors: Hotel Thermas (direct HBook channel read on the official
// site) and Hotel Casa do Mar (Omnibees engine read in the
// collection; the visual confirmation of the "Reservar" href on the
// official site is still pending — see ICA_PENDENCIAS — and the
// recording was expressly authorized by Adelci on 15/12/2026). No
// house in this load carries the partnership factor (Bugaendrus
// only). Guarded by the "mossoro_icapui_v1" settings marker.
async function loadMossoroIcapuiV1(db: Db): Promise<{
  loaded: boolean;
  destinations: number;
  hotels: number;
  establishments: number;
  tours: number;
  menuItems: number;
}> {
  const marker = await getSetting(db, "mossoro_icapui_v1");
  if (marker) {
    return { loaded: false, destinations: 0, hotels: 0, establishments: 0, tours: 0, menuItems: 0 };
  }
  const counts = await insertArgentinaDestinations(db, MOS_ICA_DEST_IDS);
  await setSetting(db, "mossoro_icapui_v1", new Date().toISOString());
  return { loaded: true, destinations: MOS_ICA_DEST_IDS.length, ...counts };
}

// Conde (BA) load (18/12/2026): ONE new destination (cnd) — the
// Bahian Conde of the Linha Verde (Sítio do Conde, Siribinha, Poças,
// Barra do Itariri, Povoado do Cobó), NOT the Paraíba homonym.
// Collected and conferred in coleta_conde_ba_2026-12-18.md and
// approved by Adelci on 18/12/2026; it originates from a real visitor
// request (PED-AXIS-0020, "Cobó, Conde" searched from Fortaleza).
// Same INSERT-ONLY mechanics as Argentina/Uruguay/Mossoró — the
// generic inserter reads the merged SEED by destination id, creates
// the destination row when absent and dedupes fichas by (destId,
// normalized name). No house in this load carries the partnership
// factor (Bugaendrus only); no official daily/price was published by
// any house, so every ficha is "sob consulta" except the free-entry
// beaches/heritage (preco 0). Guarded by the "conde_ba_v1" settings
// marker.
async function loadCondeBaV1(db: Db): Promise<{
  loaded: boolean;
  destinations: number;
  hotels: number;
  establishments: number;
  tours: number;
  menuItems: number;
}> {
  const marker = await getSetting(db, "conde_ba_v1");
  if (marker) {
    return { loaded: false, destinations: 0, hotels: 0, establishments: 0, tours: 0, menuItems: 0 };
  }
  const counts = await insertArgentinaDestinations(db, CND_DEST_IDS);
  await setSetting(db, "conde_ba_v1", new Date().toISOString());
  return { loaded: true, destinations: CND_DEST_IDS.length, ...counts };
}

// CAICÓ (RN) — NEW destination load (seed-cai.ts; base
// dados_rn/base_caico.md, coleta 18/12/2026, conferida na tabela
// conferencia-caico-cearamirim-2026-12-18.md e aprovada por Adelci em
// 19/12/2026 COM OS VALORES PROPOSTOS): 1 destination (cai, micro
// rn-caico) + 18 hospedagens + 12 restaurantes + 8 passeios/atrações.
// Same INSERT-ONLY mechanics as Argentina/Uruguay/Mossoró/Conde —
// the generic inserter reads the merged SEED by destination id,
// creates the destination row when absent and dedupes fichas by
// (destId, normalized name). No house in this load carries the
// partnership factor (Bugaendrus only); no official daily/menu price
// was published by any house, so every hospedagem/restaurante ficha
// is "sob consulta" and the free-access attractions carry preco 0.
// Guarded by the "caico_v1" settings marker.
async function loadCaicoV1(db: Db): Promise<{
  loaded: boolean;
  destinations: number;
  hotels: number;
  establishments: number;
  tours: number;
  menuItems: number;
}> {
  const marker = await getSetting(db, "caico_v1");
  if (marker) {
    return { loaded: false, destinations: 0, hotels: 0, establishments: 0, tours: 0, menuItems: 0 };
  }
  const counts = await insertArgentinaDestinations(db, CAI_DEST_IDS);
  await setSetting(db, "caico_v1", new Date().toISOString());
  return { loaded: true, destinations: CAI_DEST_IDS.length, ...counts };
}

// ---------------------------------------------------------------------------
// Nota integrada — ONDA 1 (régua aprovada por Adelci em 15/12/2026, a partir
// da simulação em simulacao_regua_integrada_notas_2026-12-15.md). SOMENTE a
// Nota do Mercado (nota externa das casas): a nota da ficha passa a ser a
// média das fontes primárias registradas na própria ficha, ponderada pelo
// volume de cada uma, e o volume passa a ser o TOTAL somado — o suave-50
// vivo (C = N/(N+50)) opera sobre o total, sem mudar a fórmula. Nota do
// Destino e Nota da Viagem NÃO são tocadas. Fator de tempo: sem `desde`
// coletado em nenhuma ficha, fica neutro nesta onda. Higiene aplicada na
// estruturação: fonte sem volume não entra; agregador de agregador
// (trivago tRI, KAYAK e afins) não conta como fonte separada; plataforma
// não identificada não entra; snapshot da mesma plataforma da primária não
// duplica a base. 260 fichas (161 hospedagens, 98 restaurantes, 1 passeio):
// 219 integram 2+ fontes, 40 completam o volume da fonte (padrão Corais de
// Tambaú) e 1 ganha nota. Em Puerto Madryn (Cantina El Náutico e Náutico
// Bistró), o volume da primária vale o do texto da ficha (2.679/1.663
// opiniões no TripAdvisor; o campo trazia 2/1). O detalhamento por fonte
// vai anexado à fonteNota de cada ficha, para a auditoria continuar
// visível. Guardada pelo marcador "notas_integradas_v1".
// Para hotéis, `nota` é a integrada 0–10 e `vol` o total; para
// restaurantes/passeios, `nota` é o rExt 0–5 equivalente e `vol` o nAval.
const NOTAS_INTEGRADAS_V1: Array<{ t: "h" | "e" | "p"; d: string; n: string; nota: number; vol: number; det: string }> = [
  { t: "h", d: "jpa", n: "Nord Luxxor Sapucaia", nota: 9.2, vol: 1051, det: "Nota integrada (régua de 15/12/2026): TripAdvisor 9,2·1.051 = 9,2 · 1.051 avaliações. A fonte anterior, sem volume, ficou fora da conta." },
  { t: "h", d: "jpa", n: "Hotel Corais de Tambau", nota: 8.2, vol: 853, det: "Nota integrada (régua de 15/12/2026): TripAdvisor 8,2·853 = 8,2 · 853 avaliações. A fonte anterior, sem volume, ficou fora da conta." },
  { t: "h", d: "jpa", n: "Nobile Suítes Tambaú", nota: 7.2, vol: 704, det: "Nota integrada (régua de 15/12/2026): TripAdvisor 7,2·704 = 7,2 · 704 avaliações. A fonte anterior, sem volume, ficou fora da conta." },
  { t: "h", d: "jpa", n: "BA'RA Hotel João Pessoa", nota: 9.73, vol: 2782, det: "Nota integrada (régua de 15/12/2026): Expedia/Hotels.com 9,4·516 + TripAdvisor 9,8·2.266 = 9,73 · 2.782 avaliações." },
  { t: "h", d: "jpa", n: "Val Atlantic Hotel", nota: 9.6, vol: 110, det: "Nota integrada (régua de 15/12/2026): Google 9,6·110 = 9,6 · 110 avaliações. A fonte anterior, sem volume, ficou fora da conta." },
  { t: "h", d: "jpa", n: "Littoral Tambaú Flat", nota: 8.01, vol: 688, det: "Nota integrada (régua de 15/12/2026): Agoda 9,4·6 + TripAdvisor 8·682 = 8,01 · 688 avaliações." },
  { t: "h", d: "jpa", n: "Jardins Almare Apart Hotel", nota: 9.2, vol: 31, det: "Nota integrada (régua de 15/12/2026): TripAdvisor 9,2·31 = 9,2 · 31 avaliações. A fonte anterior, sem volume, ficou fora da conta." },
  { t: "h", d: "jpa", n: "Nord Easy Ondas do Atlântico", nota: 8.21, vol: 509, det: "Nota integrada (régua de 15/12/2026): Agoda 8,8·5 + TripAdvisor 8,2·504 = 8,21 · 509 avaliações." },
  { t: "h", d: "jpa", n: "VOA Ambassador Flat", nota: 7.4, vol: 314, det: "Nota integrada (régua de 15/12/2026): TripAdvisor 7,4·314 = 7,4 · 314 avaliações. A fonte anterior, sem volume, ficou fora da conta." },
  { t: "h", d: "jpa", n: "Verdegreen Hotel", nota: 9.13, vol: 3877, det: "Nota integrada (régua de 15/12/2026): Booking 8,7·1.479 + TripAdvisor 9,4·2.398 = 9,13 · 3.877 avaliações." },
  { t: "h", d: "jpa", n: "Nord One", nota: 8.6, vol: 96, det: "Nota integrada (régua de 15/12/2026): TripAdvisor 8,6·96 = 8,6 · 96 avaliações. A fonte anterior, sem volume, ficou fora da conta." },
  { t: "h", d: "jpa", n: "Nord Easy Connect", nota: 8.2, vol: 351, det: "Nota integrada (régua de 15/12/2026): TripAdvisor 8,2·351 = 8,2 · 351 avaliações. A fonte anterior, sem volume, ficou fora da conta." },
  { t: "h", d: "jpa", n: "Oceana Atlântico Hotel & SPA", nota: 9.29, vol: 1869, det: "Nota integrada (régua de 15/12/2026): Agoda 8,9·838 + TripAdvisor 9,6·1.031 = 9,29 · 1.869 avaliações." },
  { t: "h", d: "jpa", n: "Bessa Beach Hotel", nota: 7.68, vol: 1365, det: "Nota integrada (régua de 15/12/2026): Booking 7,8·960 + TripAdvisor 7,4·405 = 7,68 · 1.365 avaliações." },
  { t: "h", d: "jpa", n: "Blue Hotel", nota: 9.2, vol: 54, det: "Nota integrada (régua de 15/12/2026): TripAdvisor 9,2·54 = 9,2 · 54 avaliações. A fonte anterior, sem volume, ficou fora da conta." },
  { t: "h", d: "rec", n: "Hotel Atlante Plaza", nota: 9.28, vol: 11266, det: "Nota integrada (régua de 15/12/2026): Agoda 9·3.533 + TripAdvisor 9,4·7.733 = 9,28 · 11.266 avaliações." },
  { t: "h", d: "rec", n: "Mar Hotel Conventions", nota: 9.2, vol: 16196, det: "Nota integrada (régua de 15/12/2026): TripAdvisor 9,2·7.264 + Google 9,2·8.932 = 9,2 · 16.196 avaliações." },
  { t: "h", d: "rec", n: "Radisson Recife", nota: 8.6, vol: 3331, det: "Nota integrada (régua de 15/12/2026): TripAdvisor 8,6·3.331 = 8,6 · 3.331 avaliações. A fonte anterior, sem volume, ficou fora da conta." },
  { t: "h", d: "rec", n: "Beach Class Convention by MAI", nota: 8.2, vol: 1369, det: "Nota integrada (régua de 15/12/2026): TripAdvisor 8,2·1.369 = 8,2 · 1.369 avaliações. A fonte anterior, sem volume, ficou fora da conta." },
  { t: "h", d: "rec", n: "Novotel Recife Marina", nota: 9.34, vol: 4586, det: "Nota integrada (régua de 15/12/2026): TripAdvisor 9,6·1.580 + Accor 9,2·3.006 = 9,34 · 4.586 avaliações." },
  { t: "h", d: "nat", n: "Vogal Luxury Beach Hotel & SPA", nota: 8.86, vol: 408, det: "Nota integrada (régua de 15/12/2026): Agoda 9,2·65 + TripAdvisor 8,8·343 = 8,86 · 408 avaliações." },
  { t: "h", d: "nat", n: "Best Western Premier Majestic Ponta Negra Beach", nota: 9.26, vol: 7572, det: "Nota integrada (régua de 15/12/2026): Booking 9·2.616 + TripAdvisor 9,4·4.956 = 9,26 · 7.572 avaliações." },
  { t: "h", d: "nat", n: "Golden Tulip Natal Ponta Negra", nota: 9.29, vol: 4813, det: "Nota integrada (régua de 15/12/2026): Booking 8,9·2.135 + TripAdvisor 9,6·2.678 = 9,29 · 4.813 avaliações." },
  { t: "h", d: "nat", n: "Coral Plaza Apart Hotel", nota: 9.2, vol: 1520, det: "Nota integrada (régua de 15/12/2026): TripAdvisor 9,2·1.520 = 9,2 · 1.520 avaliações. A fonte anterior, sem volume, ficou fora da conta." },
  { t: "h", d: "nat", n: "Aquaria Natal Hotel", nota: 9.21, vol: 9160, det: "Nota integrada (régua de 15/12/2026): Booking 8,9·3.476 + TripAdvisor 9,4·5.684 = 9,21 · 9.160 avaliações." },
  { t: "h", d: "nat", n: "D Beach Resort", nota: 7.6, vol: 1838, det: "Nota integrada (régua de 15/12/2026): TripAdvisor 7,6·1.838 = 7,6 · 1.838 avaliações. A fonte anterior, sem volume, ficou fora da conta." },
  { t: "h", d: "nat", n: "Hotel Marsol Beach Resort", nota: 9, vol: 5256, det: "Nota integrada (régua de 15/12/2026): TripAdvisor 9·5.256 = 9 · 5.256 avaliações. A fonte anterior, sem volume, ficou fora da conta." },
  { t: "h", d: "pip", n: "Kilombo Villas", nota: 10, vol: 5, det: "Nota integrada (régua de 15/12/2026): TripAdvisor 10·5 = 10 · 5 avaliações. A fonte anterior, sem volume, ficou fora da conta." },
  { t: "h", d: "gos", n: "Pousada Ilha do Vento", nota: 9.49, vol: 476, det: "Nota integrada (régua de 15/12/2026): Google 9,6·224 + Booking 9,4·252 = 9,49 · 476 avaliações." },
  { t: "h", d: "gos", n: "Bangalô Kauli Seadi Eco-Resort", nota: 9.35, vol: 563, det: "Nota integrada (régua de 15/12/2026): Booking 9,6·331 + TripAdvisor 9·232 = 9,35 · 563 avaliações." },
  { t: "h", d: "tou", n: "Siri Paraíso Hotel", nota: 9.51, vol: 93, det: "Nota integrada (régua de 15/12/2026): Google 9,6·53 + Trip.com 9,4·40 = 9,51 · 93 avaliações." },
  { t: "h", d: "mar", n: "Hotel Enseada Maracajaú", nota: 9.42, vol: 362, det: "Nota integrada (régua de 15/12/2026): Booking 9,6·185 + Google 9,4·23 + TripAdvisor 9,2·154 = 9,42 · 362 avaliações." },
  { t: "h", d: "mar", n: "Pousada Corais de Maracajaú", nota: 8.72, vol: 262, det: "Nota integrada (régua de 15/12/2026): Google 9·189 + TripAdvisor 8·73 = 8,72 · 262 avaliações. A fonte anterior, sem volume, ficou fora da conta." },
  { t: "h", d: "mar", n: "Pousada Bikibu", nota: 8.8, vol: 145, det: "Nota integrada (régua de 15/12/2026): Agoda 8,8·145 = 8,8 · 145 avaliações. A fonte anterior, sem volume, ficou fora da conta." },
  { t: "h", d: "mar", n: "Aldeia Maracajaú – Camping & Chalés", nota: 8.8, vol: 55, det: "Nota integrada (régua de 15/12/2026): TripAdvisor 8,8·55 = 8,8 · 55 avaliações. A fonte anterior, sem volume, ficou fora da conta." },
  { t: "h", d: "bue", n: "Up Barrio Norte", nota: 8.68, vol: 673, det: "Nota integrada (régua de 15/12/2026): atual 8,9·169 + Expedia 8,6·504 = 8,68 · 673 avaliações." },
  { t: "h", d: "bue", n: "Grand King Hotel", nota: 8.14, vol: 15183, det: "Nota integrada (régua de 15/12/2026): atual 8,4·7.260 + amimir 7,9·7.923 = 8,14 · 15.183 avaliações." },
  { t: "h", d: "oli", n: "Hotel 7 Colinas", nota: 9.24, vol: 1503, det: "Nota integrada (régua de 15/12/2026): Booking 9,2·1.200 + Expedia/Hotels.com 9,4·303 = 9,24 · 1.503 avaliações." },
  { t: "h", d: "mco", n: "Meridiano Hotel", nota: 9.2, vol: 705, det: "Nota integrada (régua de 15/12/2026): Expedia/Hotels.com 9,2·705 = 9,2 · 705 avaliações. A fonte anterior, sem volume, ficou fora da conta." },
  { t: "h", d: "mrg", n: "Salinas Maragogi", nota: 9.2, vol: 20470, det: "Nota integrada (régua de 15/12/2026): Booking 9,2·649 + Google 9,2·19.821 = 9,2 · 20.470 avaliações." },
  { t: "h", d: "mru", n: "Pousada Barrabella", nota: 9.37, vol: 341, det: "Nota integrada (régua de 15/12/2026): Booking 9,5·195 + TripAdvisor 9,2·146 = 9,37 · 341 avaliações." },
  { t: "h", d: "cam", n: "Hotel Camocim", nota: 9.01, vol: 774, det: "Nota integrada (régua de 15/12/2026): TripAdvisor 9,4·12 + Google 9·762 = 9,01 · 774 avaliações." },
  { t: "h", d: "cam", n: "Pousada Chácara Lago Seco", nota: 8.73, vol: 215, det: "Nota integrada (régua de 15/12/2026): Booking 8,8·201 + TripAdvisor 7,8·14 = 8,73 · 215 avaliações." },
  { t: "h", d: "cam", n: "Pousada Kite Mar", nota: 8.16, vol: 147, det: "Nota integrada (régua de 15/12/2026): atual 8,2·146 + TripAdvisor 2·1 = 8,16 · 147 avaliações." },
  { t: "h", d: "cnq", n: "Pousada Solarium", nota: 9.2, vol: 1274, det: "Nota integrada (régua de 15/12/2026): Booking 9,2·1.271 + TripAdvisor 7,4·3 = 9,2 · 1.274 avaliações." },
  { t: "h", d: "cnq", n: "Pousada La Dolce Vita", nota: 8.97, vol: 733, det: "Nota integrada (régua de 15/12/2026): Booking 8,9·559 + Google 9,2·174 = 8,97 · 733 avaliações." },
  { t: "h", d: "cum", n: "Vila Galé Cumbuco — Resort All Inclusive", nota: 8.53, vol: 10945, det: "Nota integrada (régua de 15/12/2026): Booking 7,9·1.100 + TripAdvisor 8,6·9.845 = 8,53 · 10.945 avaliações." },
  { t: "h", d: "cum", n: "Hotel e Pousada Cumbuco Guesthouse", nota: 9.2, vol: 220, det: "Nota integrada (régua de 15/12/2026): TripAdvisor 9,2·220 = 9,2 · 220 avaliações. A fonte anterior, sem volume, ficou fora da conta." },
  { t: "h", d: "cum", n: "Kitecabana Pousada", nota: 8.95, vol: 854, det: "Nota integrada (régua de 15/12/2026): Booking 8,9·409 + Google 9·445 = 8,95 · 854 avaliações." },
  { t: "h", d: "fle", n: "Pousada do Paiva", nota: 9.03, vol: 862, det: "Nota integrada (régua de 15/12/2026): Expedia/Hotels.com 9·724 + Google 9,2·138 = 9,03 · 862 avaliações." },
  { t: "h", d: "fle", n: "Pousada Estrela de Mundaú", nota: 8.71, vol: 152, det: "Nota integrada (régua de 15/12/2026): Google 9,6·39 + TripAdvisor 8,4·113 = 8,71 · 152 avaliações." },
  { t: "h", d: "aju", n: "Celi Hotel Aracaju", nota: 8.44, vol: 1457, det: "Nota integrada (régua de 15/12/2026): Agoda 8,4·1.350 + Trip.com 8,9·107 = 8,44 · 1.457 avaliações." },
  { t: "h", d: "aju", n: "NB Hotéis", nota: 8.3, vol: 32, det: "Nota integrada (régua de 15/12/2026): Trip.com 8,3·32 = 8,3 · 32 avaliações. A fonte anterior, sem volume, ficou fora da conta." },
  { t: "h", d: "aju", n: "ibis Aracaju", nota: 9.38, vol: 1546, det: "Nota integrada (régua de 15/12/2026): Accor 9,4·1.443 + Trip.com 9,1·103 = 9,38 · 1.546 avaliações." },
  { t: "h", d: "aju", n: "Hotel Aracaju Suítes", nota: 9.34, vol: 3682, det: "Nota integrada (régua de 15/12/2026): Google 9,4·3.574 + Trip.com 7,2·108 = 9,34 · 3.682 avaliações." },
  { t: "h", d: "phb", n: "Pousada Vila do Carmo", nota: 6.8, vol: 39, det: "Nota integrada (régua de 15/12/2026): TripAdvisor 6,8·39 = 6,8 · 39 avaliações. A fonte anterior, sem volume, ficou fora da conta." },
  { t: "h", d: "phb", n: "Hotel Aveiro", nota: 9.2, vol: 8, det: "Nota integrada (régua de 15/12/2026): Trip.com 9,2·8 = 9,2 · 8 avaliações. A fonte anterior, sem volume, ficou fora da conta." },
  { t: "h", d: "bgr", n: "Pousada BGK (Barra Grande Kite Camp)", nota: 9.24, vol: 657, det: "Nota integrada (régua de 15/12/2026): Booking 9,3·271 + Google 9,2·386 = 9,24 · 657 avaliações." },
  { t: "h", d: "bgr", n: "Pousada / Hotel Manati (Manatí)", nota: 9.29, vol: 302, det: "Nota integrada (régua de 15/12/2026): Booking 9,3·293 + Google 8,8·9 = 9,29 · 302 avaliações." },
  { t: "h", d: "bgr", n: "La Cozinha Bungalow", nota: 8.95, vol: 406, det: "Nota integrada (régua de 15/12/2026): Booking 9·201 + Trip.com 8,9·205 = 8,95 · 406 avaliações." },
  { t: "h", d: "bgr", n: "Pousada Rota dos Ventos", nota: 8.97, vol: 628, det: "Nota integrada (régua de 15/12/2026): Booking 9·562 + Expedia/Hotels.com 8,6·35 + Google 8,8·31 = 8,97 · 628 avaliações." },
  { t: "h", d: "bgr", n: "Pousada Titas", nota: 9.8, vol: 31, det: "Nota integrada (régua de 15/12/2026): Google 9,8·31 = 9,8 · 31 avaliações. A fonte anterior, sem volume, ficou fora da conta." },
  { t: "h", d: "lco", n: "Aimberê Eco Resort Hotel", nota: 8.86, vol: 469, det: "Nota integrada (régua de 15/12/2026): Booking 9·139 + Google 8,8·330 = 8,86 · 469 avaliações." },
  { t: "h", d: "lco", n: "Pousada Vila Bella", nota: 9.6, vol: 48, det: "Nota integrada (régua de 15/12/2026): Google 9,6·48 = 9,6 · 48 avaliações. A fonte anterior, sem volume, ficou fora da conta." },
  { t: "h", d: "lco", n: "Pousada Sonho de Mar", nota: 9.31, vol: 261, det: "Nota integrada (régua de 15/12/2026): Booking 9,4·146 + Expedia/Hotels.com 9,2·115 = 9,31 · 261 avaliações." },
  { t: "h", d: "slz", n: "Blue Tree Premium São Luís (Blue Tree Towers)", nota: 8.7, vol: 1110, det: "Nota integrada (régua de 15/12/2026): Booking 8,7·1.078 + Agoda 8,8·32 = 8,7 · 1.110 avaliações." },
  { t: "h", d: "slz", n: "Calhau Praia Hotel", nota: 7.8, vol: 96, det: "Nota integrada (régua de 15/12/2026): Trip.com 7,8·96 = 7,8 · 96 avaliações. A fonte anterior, sem volume, ficou fora da conta." },
  { t: "h", d: "brr", n: "Porto Preguiças Resort", nota: 9.39, vol: 1949, det: "Nota integrada (régua de 15/12/2026): Booking 9,4·1.856 + Trip.com 9,2·93 = 9,39 · 1.949 avaliações." },
  { t: "h", d: "brr", n: "Pousada Encantes do Nordeste", nota: 8.94, vol: 527, det: "Nota integrada (régua de 15/12/2026): Booking 9·449 + Trip.com 8,6·78 = 8,94 · 527 avaliações." },
  { t: "h", d: "brr", n: "Pousada do Porto", nota: 9.4, vol: 767, det: "Nota integrada (régua de 15/12/2026): Booking 9,4·563 + TripAdvisor 9,4·204 = 9,4 · 767 avaliações." },
  { t: "h", d: "sam", n: "Pousada Água Doce", nota: 7.8, vol: 173, det: "Nota integrada (régua de 15/12/2026): TripAdvisor 7,8·173 = 7,8 · 173 avaliações. A fonte anterior, sem volume, ficou fora da conta." },
  { t: "h", d: "sam", n: "Pousada Rancho das Dunas", nota: 9.17, vol: 578, det: "Nota integrada (régua de 15/12/2026): Booking 9,4·247 + TripAdvisor 9·331 = 9,17 · 578 avaliações." },
  { t: "h", d: "sam", n: "Pousada Beira Rio", nota: 8.8, vol: 27, det: "Nota integrada (régua de 15/12/2026): TripAdvisor 8,8·27 = 8,8 · 27 avaliações. A fonte anterior, sem volume, ficou fora da conta." },
  { t: "h", d: "ati", n: "Pousada Rancho do Buna", nota: 8.37, vol: 59, det: "Nota integrada (régua de 15/12/2026): Trip.com 8,2·9 + Expedia/Hotels.com 8,4·50 = 8,37 · 59 avaliações." },
  { t: "h", d: "ati", n: "Maré de Atins Eco Lodge e Entretenimento", nota: 9.4, vol: 23, det: "Nota integrada (régua de 15/12/2026): TripAdvisor 9,4·23 = 9,4 · 23 avaliações. A fonte anterior, sem volume, ficou fora da conta." },
  { t: "h", d: "crl", n: "Pousada Familiar Encanto da Chapada", nota: 9.64, vol: 140, det: "Nota integrada (régua de 15/12/2026): Booking 9,6·114 + Google 9,8·26 = 9,64 · 140 avaliações." },
  { t: "h", d: "bro", n: "Hotel Boutique Frangipani", nota: 9.63, vol: 1343, det: "Nota integrada (régua de 15/12/2026): Booking 9,7·420 + TripAdvisor 9,6·923 = 9,63 · 1.343 avaliações." },
  { t: "h", d: "bro", n: "Recanto Alvorada Eco Resort", nota: 9.57, vol: 3942, det: "Nota integrada (régua de 15/12/2026): Booking 9·199 + TripAdvisor 9,6·3.743 = 9,57 · 3.942 avaliações." },
  { t: "h", d: "bro", n: "Cassorova Resort / Cassorova Hotel Boutique", nota: 9.8, vol: 273, det: "Nota integrada (régua de 15/12/2026): TripAdvisor 9,8·273 = 9,8 · 273 avaliações. A fonte anterior, sem volume, ficou fora da conta." },
  { t: "h", d: "rib", n: "Nobile Inn Executive Ribeirão Preto", nota: 8.55, vol: 4116, det: "Nota integrada (régua de 15/12/2026): Booking 8,4·3.100 + Expedia/Hotels.com 9·1.016 = 8,55 · 4.116 avaliações." },
  { t: "h", d: "bhz", n: "Dayrell Hotel & Centro de Convenções", nota: 8.2, vol: 693, det: "Nota integrada (régua de 15/12/2026): Google 8,2·693 = 8,2 · 693 avaliações. A fonte anterior, sem volume, ficou fora da conta." },
  { t: "h", d: "oup", n: "Hotel Pousada Casa Grande", nota: 8.6, vol: 61, det: "Nota integrada (régua de 15/12/2026): Google 8,6·61 = 8,6 · 61 avaliações. A fonte anterior, sem volume, ficou fora da conta." },
  { t: "h", d: "cap", n: "Lara's Hotel", nota: 7.64, vol: 91, det: "Nota integrada (régua de 15/12/2026): Google 8,4·22 + TripAdvisor 7,4·69 = 7,64 · 91 avaliações." },
  { t: "h", d: "vix", n: "Hotel Senac Ilha do Boi", nota: 9, vol: 1095, det: "Nota integrada (régua de 15/12/2026): Google 9·1.095 = 9 · 1.095 avaliações. A fonte anterior, sem volume, ficou fora da conta." },
  { t: "h", d: "vve", n: "Hotel Santorini", nota: 8.98, vol: 1356, det: "Nota integrada (régua de 15/12/2026): Booking 9·1.250 + Google 8,8·106 = 8,98 · 1.356 avaliações." },
  { t: "h", d: "vni", n: "Alpes Hotel", nota: 8, vol: 546, det: "Nota integrada (régua de 15/12/2026): Google 8·546 = 8 · 546 avaliações. A fonte anterior, sem volume, ficou fora da conta." },
  { t: "h", d: "ctb", n: "Mercure Curitiba Batel", nota: 8.5, vol: 1254, det: "Nota integrada (régua de 15/12/2026): Booking 8,5·1.254 = 8,5 · 1.254 avaliações. A fonte anterior, sem volume, ficou fora da conta." },
  { t: "h", d: "ctb", n: "Hostel Matilda", nota: 8.97, vol: 829, det: "Nota integrada (régua de 15/12/2026): Booking 8,8·690 + Google 9,8·139 = 8,97 · 829 avaliações." },
  { t: "h", d: "foz", n: "Sanma Hotel", nota: 9.35, vol: 707, det: "Nota integrada (régua de 15/12/2026): Google 9,2·182 + TripAdvisor 9,4·525 = 9,35 · 707 avaliações." },
  { t: "h", d: "foz", n: "Mabu Thermas Grand Resort", nota: 8.92, vol: 21648, det: "Nota integrada (régua de 15/12/2026): Google 9·13.220 + TripAdvisor 8,8·8.428 = 8,92 · 21.648 avaliações." },
  { t: "h", d: "foz", n: "Del Rey Quality Hotel", nota: 9.08, vol: 4734, det: "Nota integrada (régua de 15/12/2026): Google 9,2·2.830 + Booking 8,9·1.904 = 9,08 · 4.734 avaliações." },
  { t: "h", d: "foz", n: "Tarobá Hotel", nota: 9, vol: 24280, det: "Nota integrada (régua de 15/12/2026): Google 9·7.635 + TripAdvisor 9·16.645 = 9 · 24.280 avaliações." },
  { t: "h", d: "ant", n: "Pousada das Laranjeiras", nota: 9.11, vol: 186, det: "Nota integrada (régua de 15/12/2026): Google 9,4·51 + Booking 9·135 = 9,11 · 186 avaliações." },
  { t: "h", d: "mga", n: "Hotel Deville Prime Maringá", nota: 9.11, vol: 798, det: "Nota integrada (régua de 15/12/2026): Google 9·670 + Trip.com 9,7·128 = 9,11 · 798 avaliações." },
  { t: "h", d: "mga", n: "Hotel Metrópole Maringá", nota: 9.23, vol: 716, det: "Nota integrada (régua de 15/12/2026): Expedia/Hotels.com 9,2·593 + Trip.com 9,4·123 = 9,23 · 716 avaliações." },
  { t: "h", d: "fln", n: "LK Design Hotel", nota: 9.54, vol: 2256, det: "Nota integrada (régua de 15/12/2026): Booking 9,5·1.318 + Google 9,6·938 = 9,54 · 2.256 avaliações." },
  { t: "h", d: "fln", n: "Hotel Boutique Quinta das Videiras", nota: 9.34, vol: 236, det: "Nota integrada (régua de 15/12/2026): Booking 9,3·147 + Google 9,4·89 = 9,34 · 236 avaliações." },
  { t: "h", d: "pel", n: "Hotel Curi Executive", nota: 8.57, vol: 356, det: "Nota integrada (régua de 15/12/2026): Google 8,6·332 + Trip.com 8,1·24 = 8,57 · 356 avaliações." },
  { t: "h", d: "gyn", n: "Castro's Park Hotel", nota: 8.73, vol: 4396, det: "Nota integrada (régua de 15/12/2026): Booking 8,3·1.695 + Google 9·2.701 = 8,73 · 4.396 avaliações." },
  { t: "h", d: "anp", n: "Radisson Hotel Anápolis (Atlantica)", nota: 9.19, vol: 12151, det: "Nota integrada (régua de 15/12/2026): Booking 9,1·670 + Google 9,2·11.481 = 9,19 · 12.151 avaliações." },
  { t: "h", d: "anp", n: "Intercity Anápolis", nota: 8.81, vol: 690, det: "Nota integrada (régua de 15/12/2026): Booking 8,8·590 + Trip.com 8,9·100 = 8,81 · 690 avaliações." },
  { t: "h", d: "anp", n: "Denali Hotel", nota: 8.93, vol: 1208, det: "Nota integrada (régua de 15/12/2026): Booking 8,8·999 + Trip.com 8,9·15 + Google 9,6·194 = 8,93 · 1.208 avaliações." },
  { t: "h", d: "anp", n: "Nobile Inn London Anápolis", nota: 8.41, vol: 1277, det: "Nota integrada (régua de 15/12/2026): Booking 8,4·1.200 + Trip.com 8,6·77 = 8,41 · 1.277 avaliações." },
  { t: "h", d: "anp", n: "Itamaraty Hotel", nota: 8.1, vol: 748, det: "Nota integrada (régua de 15/12/2026): Booking 8,1·620 + Google 8,2·85 + Trip.com 7,9·43 = 8,1 · 748 avaliações." },
  { t: "h", d: "pre", n: "Casarão Villa do Império Hotel Boutique", nota: 9.52, vol: 2927, det: "Nota integrada (régua de 15/12/2026): Google 9,4·1.188 + TripAdvisor 9,6·1.739 = 9,52 · 2.927 avaliações." },
  { t: "h", d: "cgo", n: "Pousada do Ipê", nota: 8.22, vol: 343, det: "Nota integrada (régua de 15/12/2026): Booking 8·280 + Google 9,2·63 = 8,22 · 343 avaliações." },
  { t: "h", d: "alp", n: "Pousada Maya", nota: 9.09, vol: 189, det: "Nota integrada (régua de 15/12/2026): Booking 9,1·160 + Expedia/Hotels.com 9·29 = 9,09 · 189 avaliações." },
  { t: "h", d: "cav", n: "Pousada Aruana", nota: 9.47, vol: 304, det: "Nota integrada (régua de 15/12/2026): Booking 9,4·270 + Google 10·34 = 9,47 · 304 avaliações." },
  { t: "h", d: "cnv", n: "diRoma Exclusive (Grupo diRoma)", nota: 8.99, vol: 11019, det: "Nota integrada (régua de 15/12/2026): Booking 8,7·318 + Google 9·10.701 = 8,99 · 11.019 avaliações." },
  { t: "h", d: "bsb", n: "Royal Tulip Brasília Alvorada", nota: 9.1, vol: 4963, det: "Nota integrada (régua de 15/12/2026): Booking 9,1·4.945 + Google 9,6·18 = 9,1 · 4.963 avaliações." },
  { t: "h", d: "bsb", n: "B Hotel Brasília", nota: 9.3, vol: 2762, det: "Nota integrada (régua de 15/12/2026): Booking 9,3·2.748 + Google 9,8·14 = 9,3 · 2.762 avaliações." },
  { t: "h", d: "bsb", n: "Cullinan Hplus Premium", nota: 9.22, vol: 4293, det: "Nota integrada (régua de 15/12/2026): Booking 9,2·4.107 + Google 9,6·186 = 9,22 · 4.293 avaliações." },
  { t: "h", d: "bsb", n: "Manhattan Plaza", nota: 8.88, vol: 4677, det: "Nota integrada (régua de 15/12/2026): Booking 8,9·3.576 + Google 8,8·1.101 = 8,88 · 4.677 avaliações." },
  { t: "h", d: "bsb", n: "Lets Idea Brasília Hotel", nota: 8.9, vol: 3830, det: "Nota integrada (régua de 15/12/2026): Booking 8,9·3.800 + Google 8,4·30 = 8,9 · 3.830 avaliações." },
  { t: "h", d: "bsb", n: "Meliá Brasil 21", nota: 8.9, vol: 1815, det: "Nota integrada (régua de 15/12/2026): Booking 8,9·1.789 + Google 9·26 = 8,9 · 1.815 avaliações." },
  { t: "h", d: "bsb", n: "St Paul Plaza Hotel", nota: 8.68, vol: 6507, det: "Nota integrada (régua de 15/12/2026): Booking 8,8·5.528 + Google 8·979 = 8,68 · 6.507 avaliações." },
  { t: "h", d: "bsb", n: "Naoum Hotel", nota: 8.9, vol: 3500, det: "Nota integrada (régua de 15/12/2026): Booking 8,9·3.474 + Google 9,6·26 = 8,9 · 3.500 avaliações." },
  { t: "h", d: "cgb", n: "Hotel Gran Odara", nota: 9.16, vol: 1435, det: "Nota integrada (régua de 15/12/2026): Booking 9,1·497 + Google 9,2·938 = 9,16 · 1.435 avaliações." },
  { t: "h", d: "cdg", n: "Pousada Penhasco", nota: 8.96, vol: 1957, det: "Nota integrada (régua de 15/12/2026): Booking 8,7·232 + Google 9·1.725 = 8,96 · 1.957 avaliações." },
  { t: "h", d: "cdg", n: "Pousada das Orquídeas", nota: 9.8, vol: 23, det: "Nota integrada (régua de 15/12/2026): Google 9,8·23 = 9,8 · 23 avaliações. A fonte anterior, sem volume, ficou fora da conta." },
  { t: "h", d: "cdg", n: "Vento Sul Pousada e Turismo", nota: 9.6, vol: 26, det: "Nota integrada (régua de 15/12/2026): Google 9,6·26 = 9,6 · 26 avaliações. A fonte anterior, sem volume, ficou fora da conta." },
  { t: "h", d: "nob", n: "Pousada Bom Jardim", nota: 9.4, vol: 69, det: "Nota integrada (régua de 15/12/2026): Google 9,4·69 = 9,4 · 69 avaliações. A fonte anterior, sem volume, ficou fora da conta." },
  { t: "h", d: "cgr", n: "Deville Prime Campo Grande", nota: 9.44, vol: 2156, det: "Nota integrada (régua de 15/12/2026): Booking 9,3·1.144 + Expedia/Hotels.com 9,6·1.012 = 9,44 · 2.156 avaliações." },
  { t: "h", d: "cgr", n: "Novotel Campo Grande", nota: 7.73, vol: 1840, det: "Nota integrada (régua de 15/12/2026): Booking 7,4·835 + Expedia/Hotels.com 8·1.005 = 7,73 · 1.840 avaliações." },
  { t: "h", d: "cgr", n: "ibis Campo Grande", nota: 7.56, vol: 1060, det: "Nota integrada (régua de 15/12/2026): Trip.com 7,2·104 + TripAdvisor 7,6·956 = 7,56 · 1.060 avaliações." },
  { t: "h", d: "ptp", n: "Hotel Pousada do Bosque", nota: 9.33, vol: 987, det: "Nota integrada (régua de 15/12/2026): Booking 9,3·670 + Expedia/Hotels.com 9,4·317 = 9,33 · 987 avaliações." },
  { t: "h", d: "ptp", n: "ibis Styles Ponta Porã", nota: 8.53, vol: 1738, det: "Nota integrada (régua de 15/12/2026): Accor 8,6·514 + Booking 8,5·1.224 = 8,53 · 1.738 avaliações." },
  { t: "h", d: "cor", n: "Nacional Palace Hotel", nota: 8.61, vol: 395, det: "Nota integrada (régua de 15/12/2026): Google 8,6·384 + Trip.com 8,8·11 = 8,61 · 395 avaliações." },
  { t: "h", d: "cor", n: "Santa Monica Palace Hotel", nota: 7.53, vol: 151, det: "Nota integrada (régua de 15/12/2026): TripAdvisor 7,2·106 + Expedia/Hotels.com 8,4·29 + Trip.com 8,1·16 = 7,53 · 151 avaliações." },
  { t: "h", d: "cor", n: "Lontra Pantanal Hotel", nota: 8.61, vol: 141, det: "Nota integrada (régua de 15/12/2026): TripAdvisor 8,6·139 + Expedia/Hotels.com 9·2 = 8,61 · 141 avaliações." },
  { t: "h", d: "bon", n: "Pousada Arte da Natureza", nota: 9.18, vol: 1349, det: "Nota integrada (régua de 15/12/2026): Booking 9,1·975 + Expedia/Hotels.com 9,4·374 = 9,18 · 1.349 avaliações." },
  { t: "h", d: "bon", n: "Wetiga Hotel", nota: 8.12, vol: 1139, det: "Nota integrada (régua de 15/12/2026): Booking 8,3·474 + TripAdvisor 8·665 = 8,12 · 1.139 avaliações." },
  { t: "h", d: "bon", n: "Hotel Marruá", nota: 8.2, vol: 892, det: "Nota integrada (régua de 15/12/2026): TripAdvisor 8,2·892 = 8,2 · 892 avaliações. A fonte anterior, sem volume, ficou fora da conta." },
  { t: "h", d: "bon", n: "Hotel Santa Esmeralda", nota: 9.2, vol: 580, det: "Nota integrada (régua de 15/12/2026): TripAdvisor 9,2·580 = 9,2 · 580 avaliações. A fonte anterior, sem volume, ficou fora da conta." },
  { t: "h", d: "pvh", n: "Slaviero Porto Velho (Slaviero Essential)", nota: 8.83, vol: 1293, det: "Nota integrada (régua de 15/12/2026): Booking 8,5·681 + Expedia/Hotels.com 9,2·612 = 8,83 · 1.293 avaliações." },
  { t: "h", d: "pvh", n: "Golden Plaza Hotel", nota: 8.74, vol: 827, det: "Nota integrada (régua de 15/12/2026): Google 8,8·305 + Booking 8,7·522 = 8,74 · 827 avaliações." },
  { t: "h", d: "pvh", n: "Oscar Hotel Executive", nota: 8.38, vol: 1552, det: "Nota integrada (régua de 15/12/2026): Google 8,6·405 + Booking 8,3·1.147 = 8,38 · 1.552 avaliações." },
  { t: "h", d: "ntv", n: "Hotel Serra Geral", nota: 8.42, vol: 666, det: "Nota integrada (régua de 15/12/2026): Google 8,8·32 + Booking 8,4·634 = 8,42 · 666 avaliações." },
  { t: "h", d: "brl", n: "Brasiléia Palace Hotel", nota: 8.62, vol: 46, det: "Nota integrada (régua de 15/12/2026): TripAdvisor 7·15 + Google 9,4·31 = 8,62 · 46 avaliações." },
  { t: "h", d: "czs", n: "Swamy Hotel", nota: 7.64, vol: 245, det: "Nota integrada (régua de 15/12/2026): TripAdvisor 7,4·51 + Booking 7,5·99 + Expedia/Hotels.com 8,2·27 + Google 7,8·68 = 7,64 · 245 avaliações." },
  { t: "h", d: "czs", n: "Plinio Hotel", nota: 6.58, vol: 33, det: "Nota integrada (régua de 15/12/2026): TripAdvisor 6,8·15 + Booking 6,4·18 = 6,58 · 33 avaliações." },
  { t: "h", d: "bvb", n: "Aipana Plaza Hotel", nota: 8.87, vol: 247, det: "Nota integrada (régua de 15/12/2026): Expedia/Hotels.com 8,8·203 + Google 9,2·44 = 8,87 · 247 avaliações." },
  { t: "h", d: "bel", n: "Atrium Hotel Quinta de Pedras", nota: 9.19, vol: 1752, det: "Nota integrada (régua de 15/12/2026): Google 9,2·1.647 + Trip.com 9,1·105 = 9,19 · 1.752 avaliações." },
  { t: "h", d: "bel", n: "Mercure Belém Boulevard", nota: 8.4, vol: 1427, det: "Nota integrada (régua de 15/12/2026): Expedia/Hotels.com 8,4·644 + Accor 8,2·515 + Google 8,8·268 = 8,4 · 1.427 avaliações." },
  { t: "h", d: "bel", n: "Radisson Hotel Belém (Maiorana Jr)", nota: 9.09, vol: 3749, det: "Nota integrada (régua de 15/12/2026): Google 9,2·2.746 + Expedia/Hotels.com 8,8·1.003 = 9,09 · 3.749 avaliações." },
  { t: "h", d: "baia-formosa", n: "Pousada Sabambugi", nota: 9.47, vol: 42, det: "Nota integrada (régua de 15/12/2026): Google 10·10 + Booking 9,3·32 = 9,47 · 42 avaliações." },
  { t: "h", d: "barra-do-cunhau", n: "Odara Brasil Guest House", nota: 6.84, vol: 45, det: "Nota integrada (régua de 15/12/2026): Booking 7,5·12 + TripAdvisor 6,6·33 = 6,84 · 45 avaliações." },
  { t: "h", d: "brc", n: "Hotel Cristal", nota: 8.63, vol: 2192, det: "Nota integrada (régua de 15/12/2026): Booking 8,6·2.081 + Google 9,2·111 = 8,63 · 2.192 avaliações." },
  { t: "h", d: "brc", n: "Grand Hotel Bariloche", nota: 7.41, vol: 440, det: "Nota integrada (régua de 15/12/2026): Booking 7,3·420 + Google 9,8·20 = 7,41 · 440 avaliações." },
  { t: "h", d: "vla", n: "Correntoso Lake & River Hotel", nota: 9.18, vol: 924, det: "Nota integrada (régua de 15/12/2026): Expedia/Hotels.com 9,6·130 + Google 9,4·210 + TripAdvisor 9·584 = 9,18 · 924 avaliações." },
  { t: "h", d: "vla", n: "Bahía Manzano Resort", nota: 8.78, vol: 782, det: "Nota integrada (régua de 15/12/2026): TripAdvisor 8,8·751 + Expedia/Hotels.com 8,4·31 = 8,78 · 782 avaliações." },
  { t: "h", d: "vla", n: "Sol Arrayán Hotel & Spa", nota: 9.11, vol: 278, det: "Nota integrada (régua de 15/12/2026): Expedia/Hotels.com 9·199 + Google 9,4·79 = 9,11 · 278 avaliações." },
  { t: "h", d: "pira", n: "Argentino Hotel Casino & Resort", nota: 8.47, vol: 72, det: "Nota integrada (régua de 15/12/2026): Google 9·48 + Expedia/Hotels.com 7,4·24 = 8,47 · 72 avaliações." },
  { t: "h", d: "mos", n: "Hotel Thermas", nota: 8.88, vol: 5950, det: "Nota integrada (régua de 15/12/2026): Google 9·4.131 + TripAdvisor 8,6·1.819 = 8,88 · 5.950 avaliações." },
  { t: "h", d: "mos", n: "Hotel VillaOeste", nota: 8.56, vol: 1574, det: "Nota integrada (régua de 15/12/2026): Google 8,6·941 + TripAdvisor 8·322 + Expedia/Hotels.com 9·311 = 8,56 · 1.574 avaliações." },
  { t: "h", d: "mos", n: "ibis Mossoró", nota: 8.47, vol: 998, det: "Nota integrada (régua de 15/12/2026): TripAdvisor 8,4·623 + Google 8,6·375 = 8,47 · 998 avaliações." },
  { t: "h", d: "mos", n: "Garbos Trade Hotel", nota: 8.5, vol: 619, det: "Nota integrada (régua de 15/12/2026): TripAdvisor 8,2·390 + Google 9·229 = 8,5 · 619 avaliações." },
  { t: "h", d: "mos", n: "Hotel Sabino Palace", nota: 8.2, vol: 161, det: "Nota integrada (régua de 15/12/2026): TripAdvisor 7,8·108 + Google 9·53 = 8,2 · 161 avaliações." },
  { t: "h", d: "ica", n: "Hotel Casa do Mar", nota: 8.39, vol: 1286, det: "Nota integrada (régua de 15/12/2026): Booking 8,6·830 + TripAdvisor 7·185 + Expedia 8,6·250 + Google 9,6·21 = 8,39 · 1.286 avaliações." },
  { t: "e", d: "tou", n: "Restaurante e Pizzaria Recanto Nordestino", nota: 4.48, vol: 495, det: "Nota integrada (régua de 15/12/2026): Google 9·480 + TripAdvisor 7,6·15 = 8,96 · 495 avaliações." },
  { t: "e", d: "tou", n: "O Castelo Bar e Restaurante", nota: 4.38, vol: 633, det: "Nota integrada (régua de 15/12/2026): Google 8,8·581 + TripAdvisor 8,2·52 = 8,75 · 633 avaliações." },
  { t: "e", d: "tou", n: "Bijupirá Restaurante", nota: 4.48, vol: 30, det: "Nota integrada (régua de 15/12/2026): Google 9·29 + TripAdvisor 8·1 = 8,97 · 30 avaliações." },
  { t: "e", d: "tou", n: "Frango Assado do Maurício", nota: 4.21, vol: 33, det: "Nota integrada (régua de 15/12/2026): Google 9·14 + TripAdvisor 8·19 = 8,42 · 33 avaliações." },
  { t: "e", d: "tou", n: "Restaurante do Vozinho", nota: 4.56, vol: 336, det: "Nota integrada (régua de 15/12/2026): Google 9,4·94 + TripAdvisor 9·242 = 9,11 · 336 avaliações." },
  { t: "e", d: "tou", n: "Peró Praia Restaurante e Pousada", nota: 4.59, vol: 255, det: "Nota integrada (régua de 15/12/2026): Google 9,2·233 + TripAdvisor 9·22 = 9,18 · 255 avaliações." },
  { t: "e", d: "tou", n: "Bar e Restaurante Camarão do Pãozinho", nota: 4.25, vol: 71, det: "Nota integrada (régua de 15/12/2026): Google 8,8·59 + TripAdvisor 7·12 = 8,5 · 71 avaliações." },
  { t: "e", d: "tou", n: "Restaurante Beira Mar Paraíso do Brasil", nota: 4.58, vol: 787, det: "Nota integrada (régua de 15/12/2026): Google 9,2·712 + TripAdvisor 8,8·75 = 9,16 · 787 avaliações." },
  { t: "e", d: "tou", n: "Barraca Miramar", nota: 4.56, vol: 965, det: "Nota integrada (régua de 15/12/2026): Google 9·779 + TripAdvisor 9,6·186 = 9,12 · 965 avaliações." },
  { t: "e", d: "tou", n: "Leck's Burger", nota: 4.96, vol: 26, det: "Nota integrada (régua de 15/12/2026): Google 10·21 + TripAdvisor 9,6·5 = 9,92 · 26 avaliações." },
  { t: "e", d: "gos", n: "Genesis Resto Bar", nota: 4.28, vol: 1737, det: "Nota integrada (régua de 15/12/2026): Google 8,8·730 + TripAdvisor 8,4·1.007 = 8,57 · 1.737 avaliações." },
  { t: "e", d: "gos", n: "Borogodó Restaurante", nota: 4.5, vol: 1351, det: "Nota integrada (régua de 15/12/2026): Google 9,2·1.000 + TripAdvisor 8,4·351 = 8,99 · 1.351 avaliações." },
  { t: "e", d: "gos", n: "Palmira Restaurante", nota: 4.32, vol: 1341, det: "Nota integrada (régua de 15/12/2026): Google 8,8·809 + TripAdvisor 8,4·532 = 8,64 · 1.341 avaliações." },
  { t: "e", d: "gos", n: "Quintal Pizzaria", nota: 4.46, vol: 2924, det: "Nota integrada (régua de 15/12/2026): Google 9·1.724 + TripAdvisor 8,8·1.200 = 8,92 · 2.924 avaliações." },
  { t: "e", d: "gos", n: "Spaço Mix", nota: 4.45, vol: 833, det: "Nota integrada (régua de 15/12/2026): Google 9·413 + TripAdvisor 8,8·420 = 8,9 · 833 avaliações." },
  { t: "e", d: "gos", n: "Oré Cozinha", nota: 3.7, vol: 148, det: "Nota integrada (régua de 15/12/2026): Google 7,4·111 + TripAdvisor 7,4·37 = 7,4 · 148 avaliações." },
  { t: "e", d: "gos", n: "Hibiscus Restaurante", nota: 4.26, vol: 347, det: "Nota integrada (régua de 15/12/2026): Google 9,2·110 + TripAdvisor 8,2·237 = 8,52 · 347 avaliações." },
  { t: "e", d: "gos", n: "Positano Pizzeria Italiana", nota: 4.68, vol: 535, det: "Nota integrada (régua de 15/12/2026): Google 9,2·331 + TripAdvisor 9,6·204 = 9,35 · 535 avaliações." },
  { t: "e", d: "gos", n: "La Pepita", nota: 4.6, vol: 649, det: "Nota integrada (régua de 15/12/2026): Google 9,2·391 + TripAdvisor 9,2·258 = 9,2 · 649 avaliações." },
  { t: "e", d: "gos", n: "Pizzaria Republika", nota: 4.59, vol: 300, det: "Nota integrada (régua de 15/12/2026): Google 9,4·187 + TripAdvisor 8,8·113 = 9,17 · 300 avaliações." },
  { t: "e", d: "gos", n: "Bouquet Garni", nota: 4.54, vol: 425, det: "Nota integrada (régua de 15/12/2026): Google 9,2·364 + TripAdvisor 8,4·61 = 9,09 · 425 avaliações." },
  { t: "e", d: "gos", n: "Bar do Tico", nota: 4.32, vol: 908, det: "Nota integrada (régua de 15/12/2026): Google 8,8·673 + TripAdvisor 8,2·235 = 8,64 · 908 avaliações." },
  { t: "e", d: "gos", n: "Mar y Brasa Restaurante & Bar", nota: 4.24, vol: 559, det: "Nota integrada (régua de 15/12/2026): Google 8,8·268 + TripAdvisor 8,2·291 = 8,49 · 559 avaliações." },
  { t: "e", d: "gos", n: "Kauli Seadi Water Sports Club", nota: 4.84, vol: 653, det: "Nota integrada (régua de 15/12/2026): Google 9,6·419 + TripAdvisor 9,8·234 = 9,67 · 653 avaliações." },
  { t: "e", d: "gos", n: "Restaurante do Mayudo", nota: 4.54, vol: 99, det: "Nota integrada (régua de 15/12/2026): Google 9·79 + TripAdvisor 9,4·20 = 9,08 · 99 avaliações." },
  { t: "e", d: "gos", n: "Bambuareca Restaurante Bar", nota: 4.82, vol: 1198, det: "Nota integrada (régua de 15/12/2026): Google 9,2·527 + TripAdvisor 10·671 = 9,65 · 1.198 avaliações." },
  { t: "e", d: "mar", n: "Restaurante Tereza Pança", nota: 4.4, vol: 1381, det: "Nota integrada (régua de 15/12/2026): Google 8,8·820 + TripAdvisor 8,8·561 = 8,8 · 1.381 avaliações." },
  { t: "e", d: "mar", n: "Portal de Maracajaú", nota: 4.65, vol: 2332, det: "Nota integrada (régua de 15/12/2026): Google 9,2·1.274 + TripAdvisor 9,4·1.058 = 9,29 · 2.332 avaliações." },
  { t: "e", d: "mar", n: "Casa do Matuto", nota: 4.5, vol: 2700, det: "Nota integrada (régua de 15/12/2026): Google 9·1.500 + TripAdvisor 9·1.200 = 9 · 2.700 avaliações." },
  { t: "e", d: "mar", n: "Seu Guedes Bar e Restaurante", nota: 4.66, vol: 160, det: "Nota integrada (régua de 15/12/2026): Google 9,4·100 + TripAdvisor 9,2·60 = 9,32 · 160 avaliações." },
  { t: "e", d: "nat", n: "Manary Gastronomia e Arte", nota: 4.78, vol: 3851, det: "Nota integrada (régua de 15/12/2026): Google 9,4·775 + TripAdvisor 9,6·3.076 = 9,56 · 3.851 avaliações." },
  { t: "e", d: "nat", n: "Marechal Restaurante", nota: 4.8, vol: 2022, det: "Nota integrada (régua de 15/12/2026): Google 9,2·662 + TripAdvisor 9,8·1.360 = 9,6 · 2.022 avaliações." },
  { t: "e", d: "nat", n: "La Brasserie de La Mer", nota: 4.88, vol: 6692, det: "Nota integrada (régua de 15/12/2026): Google 9,4·594 + TripAdvisor 9,8·6.098 = 9,76 · 6.692 avaliações." },
  { t: "e", d: "nat", n: "Restaurante Buongustaio", nota: 4.56, vol: 944, det: "Nota integrada (régua de 15/12/2026): Google 9,2·592 + TripAdvisor 9·352 = 9,12 · 944 avaliações." },
  { t: "e", d: "pip", n: "Tranquilo Bar e Restaurante", nota: 4.46, vol: 2216, det: "Nota integrada (régua de 15/12/2026): Google 9·1.236 + TripAdvisor 8,8·980 = 8,91 · 2.216 avaliações." },
  { t: "e", d: "pip", n: "Nômade Burger House", nota: 4.9, vol: 1020, det: "Nota integrada (régua de 15/12/2026): Google 9,8·775 + TripAdvisor 9,8·245 = 9,8 · 1.020 avaliações." },
  { t: "e", d: "pip", n: "Cruzeiro do Pescador", nota: 4.78, vol: 822, det: "Nota integrada (régua de 15/12/2026): Google 9,4·162 + TripAdvisor 9,6·660 = 9,56 · 822 avaliações." },
  { t: "e", d: "pip", n: "El Farolito", nota: 4.6, vol: 2223, det: "Nota integrada (régua de 15/12/2026): Google 9,2·1.318 + TripAdvisor 9,2·905 = 9,2 · 2.223 avaliações." },
  { t: "e", d: "pip", n: "Pipa Beach Club", nota: 4.42, vol: 2283, det: "Nota integrada (régua de 15/12/2026): Google 9·1.682 + TripAdvisor 8,4·601 = 8,84 · 2.283 avaliações." },
  { t: "e", d: "pip", n: "Rola Peixe", nota: 4.7, vol: 775, det: "Nota integrada (régua de 15/12/2026): Google 9,6·398 + TripAdvisor 9,2·377 = 9,4 · 775 avaliações." },
  { t: "e", d: "pip", n: "Golfinho Bar e Restaurante", nota: 4.03, vol: 1558, det: "Nota integrada (régua de 15/12/2026): Google 8,2·995 + TripAdvisor 7,8·563 = 8,05 · 1.558 avaliações." },
  { t: "e", d: "pip", n: "Tamariz Restaurante", nota: 3.89, vol: 410, det: "Nota integrada (régua de 15/12/2026): Google 7,8·352 + TripAdvisor 7,6·58 = 7,77 · 410 avaliações." },
  { t: "e", d: "ios", n: "Bar Vesúvio", nota: 4.17, vol: 2916, det: "Nota integrada (régua de 15/12/2026): TripAdvisor 8,2·763 + Google 8,4·2.153 = 8,35 · 2.916 avaliações." },
  { t: "e", d: "mru", n: "Restaurante A Tapera", nota: 4.44, vol: 1824, det: "Nota integrada (régua de 15/12/2026): TripAdvisor 8,8·1.038 + Google 9·786 = 8,89 · 1.824 avaliações." },
  { t: "e", d: "for", n: "Restaurante Mangostin", nota: 4.65, vol: 725, det: "Nota integrada (régua de 15/12/2026): TripAdvisor 9,4·610 + Google 8,8·115 = 9,3 · 725 avaliações." },
  { t: "e", d: "for", n: "Geppos Italiano", nota: 4.56, vol: 2983, det: "Nota integrada (régua de 15/12/2026): TripAdvisor 9·1.295 + Google 9,2·1.688 = 9,11 · 2.983 avaliações." },
  { t: "e", d: "jer", n: "Restaurante Pimenta Verde", nota: 4.4, vol: 4353, det: "Nota integrada (régua de 15/12/2026): Google 9·2.103 + TripAdvisor 8,6·2.250 = 8,79 · 4.353 avaliações." },
  { t: "e", d: "cam", n: "Restaurante El Mirador", nota: 4.44, vol: 569, det: "Nota integrada (régua de 15/12/2026): Google 9·505 + TripAdvisor 8·64 = 8,89 · 569 avaliações." },
  { t: "e", d: "cnq", n: "Restaurante Cabana", nota: 4.44, vol: 900, det: "Nota integrada (régua de 15/12/2026): TripAdvisor 8,8·519 + Google 9·381 = 8,88 · 900 avaliações." },
  { t: "e", d: "cnq", n: "Café Habana", nota: 4.23, vol: 1145, det: "Nota integrada (régua de 15/12/2026): TripAdvisor 8·619 + Google 9·526 = 8,46 · 1.145 avaliações." },
  { t: "e", d: "cnq", n: "Mezza Luna", nota: 4.5, vol: 1047, det: "Nota integrada (régua de 15/12/2026): TripAdvisor 9,2·526 + Google 8,8·521 = 9 · 1.047 avaliações." },
  { t: "e", d: "cum", n: "Restaurante Velas do Cumbuco", nota: 3.79, vol: 623, det: "Nota integrada (régua de 15/12/2026): TripAdvisor 7,4·526 + Google 8,6·97 = 7,59 · 623 avaliações." },
  { t: "e", d: "phb", n: "Restaurante Mangata", nota: 4.59, vol: 3585, det: "Nota integrada (régua de 15/12/2026): TripAdvisor 9·492 + Google 9,2·3.093 = 9,17 · 3.585 avaliações." },
  { t: "e", d: "bgr", n: "Manga Rosa Bar & Restaurante", nota: 4.34, vol: 716, det: "Nota integrada (régua de 15/12/2026): TripAdvisor 8,6·623 + Google 9,2·93 = 8,68 · 716 avaliações." },
  { t: "e", d: "slz", n: "Restaurante Senac (Restaurante Escola Senac MA)", nota: 4.65, vol: 2875, det: "Nota integrada (régua de 15/12/2026): TripAdvisor 9,2·1.327 + Google 9,4·1.548 = 9,31 · 2.875 avaliações." },
  { t: "e", d: "slz", n: "Cafofinho da Tia Dica", nota: 4.05, vol: 798, det: "Nota integrada (régua de 15/12/2026): atual 9·88 + TripAdvisor 8·710 = 8,11 · 798 avaliações." },
  { t: "e", d: "slz", n: "Landruá Mariscos (Barraca Landruá)", nota: 4.45, vol: 6739, det: "Nota integrada (régua de 15/12/2026): Google 9·6.353 + TripAdvisor 7,4·386 = 8,91 · 6.739 avaliações." },
  { t: "e", d: "slz", n: "Coco Bambu São Luís", nota: 4.63, vol: 13243, det: "Nota integrada (régua de 15/12/2026): Google 9,2·8.965 + TripAdvisor 9,4·4.278 = 9,27 · 13.243 avaliações." },
  { t: "e", d: "brr", n: "Restaurante A Canoa", nota: 4.21, vol: 5702, det: "Nota integrada (régua de 15/12/2026): TripAdvisor 8·1.734 + Google 8,6·3.968 = 8,42 · 5.702 avaliações." },
  { t: "e", d: "brr", n: "Mangue Restaurante", nota: 4.47, vol: 2157, det: "Nota integrada (régua de 15/12/2026): TripAdvisor 8,8·567 + Google 9·1.590 = 8,95 · 2.157 avaliações." },
  { t: "e", d: "brr", n: "O Bambu", nota: 4.29, vol: 2664, det: "Nota integrada (régua de 15/12/2026): Google 8,8·1.704 + TripAdvisor 8,2·960 = 8,58 · 2.664 avaliações." },
  { t: "e", d: "sam", n: "Cozinha do Rancho — Restaurante da Pousada Rancho das Dunas", nota: 4.54, vol: 141, det: "Nota integrada (régua de 15/12/2026): TripAdvisor 8,6·57 + Google 9,4·84 = 9,08 · 141 avaliações." },
  { t: "e", d: "cps", n: "Bellini Ristorante", nota: 4.55, vol: 1500, det: "Nota integrada (régua de 15/12/2026): TripAdvisor 9·700 + Google 9,2·800 = 9,11 · 1.500 avaliações." },
  { t: "e", d: "cxb", n: "Restaurante Chapa", nota: 4.02, vol: 637, det: "Nota integrada (régua de 15/12/2026): Google 8,2·534 + TripAdvisor 7,2·103 = 8,04 · 637 avaliações." },
  { t: "e", d: "ctb", n: "Restaurante Família Madalosso (Novo Madalosso)", nota: 4.51, vol: 51555, det: "Nota integrada (régua de 15/12/2026): Google 9,2·42.552 + TripAdvisor 8,2·9.003 = 9,03 · 51.555 avaliações." },
  { t: "e", d: "ctb", n: "Velho Madalosso", nota: 4.42, vol: 8291, det: "Nota integrada (régua de 15/12/2026): Google 9·4.965 + TripAdvisor 8,6·3.326 = 8,84 · 8.291 avaliações." },
  { t: "e", d: "ctb", n: "Restaurante Manu", nota: 4.3, vol: 460, det: "Nota integrada (régua de 15/12/2026): TripAdvisor 8,6·365 + Google 8,6·95 = 8,6 · 460 avaliações." },
  { t: "e", d: "gtb", n: "San Remo", nota: 4.69, vol: 920, det: "Nota integrada (régua de 15/12/2026): Google 9,4·902 + TripAdvisor 8·18 = 9,37 · 920 avaliações." },
  { t: "e", d: "mat", n: "Maestro Caramelo", nota: 4.7, vol: 1490, det: "Nota integrada (régua de 15/12/2026): Google 9,4·1.461 + TripAdvisor 9,2·29 = 9,4 · 1.490 avaliações." },
  { t: "e", d: "ptg", n: "Restaurante La Gôndola", nota: 4.45, vol: 2682, det: "Nota integrada (régua de 15/12/2026): Google 9·2.032 + TripAdvisor 8,6·650 = 8,9 · 2.682 avaliações." },
  { t: "e", d: "ptg", n: "Estrela de Prata Executive — Churrascaria", nota: 4.37, vol: 9542, det: "Nota integrada (régua de 15/12/2026): Google 8,8·8.982 + TripAdvisor 7,6·560 = 8,73 · 9.542 avaliações." },
  { t: "e", d: "ptg", n: "Churrascaria Lugano", nota: 4.27, vol: 3960, det: "Nota integrada (régua de 15/12/2026): Google 8,6·3.742 + TripAdvisor 7,4·218 = 8,53 · 3.960 avaliações." },
  { t: "e", d: "fln", n: "Ostradamus Bar e Restaurante", nota: 4.64, vol: 12500, det: "Nota integrada (régua de 15/12/2026): Google 9,4·9.000 + TripAdvisor 9·3.500 = 9,29 · 12.500 avaliações." },
  { t: "e", d: "fln", n: "Artusi Ristorante", nota: 4.74, vol: 1382, det: "Nota integrada (régua de 15/12/2026): Google 9,8·284 + TripAdvisor 9,4·1.098 = 9,48 · 1.382 avaliações." },
  { t: "e", d: "fln", n: "Ponta das Caranhas Restaurante & Lounge Bar", nota: 4.69, vol: 8163, det: "Nota integrada (régua de 15/12/2026): Google 9,4·8.013 + TripAdvisor 8,6·150 = 9,38 · 8.163 avaliações." },
  { t: "e", d: "bom", n: "Restaurante Berro D'Água", nota: 4.64, vol: 7564, det: "Nota integrada (régua de 15/12/2026): Google 9,4·5.341 + TripAdvisor 9·2.223 = 9,28 · 7.564 avaliações." },
  { t: "e", d: "bom", n: "Cesar Restaurante", nota: 4.67, vol: 2796, det: "Nota integrada (régua de 15/12/2026): Google 9,4·2.317 + TripAdvisor 9·479 = 9,33 · 2.796 avaliações." },
  { t: "e", d: "bom", n: "Mestre das Águas", nota: 4.58, vol: 2646, det: "Nota integrada (régua de 15/12/2026): Google 9,2·2.129 + TripAdvisor 9·517 = 9,16 · 2.646 avaliações." },
  { t: "e", d: "pre", n: "Restaurante Encontro Marcado & Aravinda Bar", nota: 4.41, vol: 5340, det: "Nota integrada (régua de 15/12/2026): Google 9·4.628 + TripAdvisor 7,6·712 = 8,81 · 5.340 avaliações." },
  { t: "e", d: "cnv", n: "Restaurante Nonna Mia", nota: 4.24, vol: 4384, det: "Nota integrada (régua de 15/12/2026): TripAdvisor 8,2·1.317 + Google 8,6·3.067 = 8,48 · 4.384 avaliações." },
  { t: "e", d: "cnv", n: "Chicago Restaurante (Chicago Steakhouse)", nota: 4.62, vol: 6576, det: "Nota integrada (régua de 15/12/2026): TripAdvisor 9,4·1.412 + Google 9,2·5.164 = 9,24 · 6.576 avaliações." },
  { t: "e", d: "cgr", n: "Vermelho Grill", nota: 4.57, vol: 3077, det: "Nota integrada (régua de 15/12/2026): Google 9,2·2.140 + TripAdvisor 9·937 = 9,14 · 3.077 avaliações." },
  { t: "e", d: "bon", n: "Juanita Restaurante", nota: 4.8, vol: 16612, det: "Nota integrada (régua de 15/12/2026): TripAdvisor 9,6·7.241 + Google 9,6·9.371 = 9,6 · 16.612 avaliações." },
  { t: "e", d: "cco", n: "El Sossego Restaurante", nota: 4.4, vol: 3463, det: "Nota integrada (régua de 15/12/2026): TripAdvisor 9·77 + Google 8,8·3.386 = 8,8 · 3.463 avaliações." },
  { t: "e", d: "cco", n: "Pizzaria Sampa", nota: 4.4, vol: 6168, det: "Nota integrada (régua de 15/12/2026): TripAdvisor 8,8·67 + Google 8,8·6.101 = 8,8 · 6.168 avaliações." },
  { t: "e", d: "cco", n: "Milenium Pizzaria", nota: 4, vol: 981, det: "Nota integrada (régua de 15/12/2026): TripAdvisor 8·34 + Google 8·947 = 8 · 981 avaliações." },
  { t: "e", d: "brl", n: "Peixaria Casa Verde", nota: 4.52, vol: 73, det: "Nota integrada (régua de 15/12/2026): TripAdvisor 9,2·13 + Google 9·60 = 9,04 · 73 avaliações." },
  { t: "e", d: "baia-formosa", n: "Ombak Cachaçaria e Restaurante", nota: 4.46, vol: 94, det: "Nota integrada (régua de 15/12/2026): TripAdvisor 8,8·85 + Google 10·9 = 8,91 · 94 avaliações." },
  { t: "e", d: "barra-do-cunhau", n: "Restaurante Solimar", nota: 4.58, vol: 1870, det: "Nota integrada (régua de 15/12/2026): Google 9,2·1.527 + TripAdvisor 9·343 = 9,16 · 1.870 avaliações." },
  { t: "e", d: "barra-do-cunhau", n: "Barraca Miramar — Barra do Cunhaú", nota: 4.73, vol: 1970, det: "Nota integrada (régua de 15/12/2026): Google 9,2·1.097 + TripAdvisor 9,8·873 = 9,47 · 1.970 avaliações." },
  { t: "e", d: "brc", n: "Familia Weiss Restaurant", nota: 3.99, vol: 5562, det: "Nota integrada (régua de 15/12/2026): TripAdvisor 7,8·4.706 + Google 9·856 = 7,99 · 5.562 avaliações." },
  { t: "e", d: "vla", n: "Pistach'", nota: 4.46, vol: 784, det: "Nota integrada (régua de 15/12/2026): TripAdvisor 8,8·695 + Google 9,8·89 = 8,91 · 784 avaliações." },
  { t: "e", d: "pmy", n: "Cantina El Náutico", nota: 4.33, vol: 12013, det: "Nota integrada (régua de 15/12/2026): TripAdvisor 8,2·2.679 + Google 8,8·9.334 = 8,67 · 12.013 avaliações. Volume da primária pelo texto da ficha (o campo trazia 2)." },
  { t: "e", d: "pmy", n: "Náutico Bistró de Mar", nota: 4.35, vol: 14332, det: "Nota integrada (régua de 15/12/2026): TripAdvisor 8·1.663 + Google 8,8·12.669 = 8,71 · 14.332 avaliações. Volume da primária pelo texto da ficha (o campo trazia 1)." },
  { t: "e", d: "jin", n: "La Susana", nota: 4.23, vol: 1655, det: "Nota integrada (régua de 15/12/2026): TripAdvisor 8,2·580 + Google 8,6·1.075 = 8,46 · 1.655 avaliações." },
  { t: "e", d: "lpa", n: "Lo de Edinson", nota: 4.24, vol: 3769, det: "Nota integrada (régua de 15/12/2026): Google 8,6·3.321 + TripAdvisor 7,6·448 = 8,48 · 3.769 avaliações." },
  { t: "e", d: "mos", n: "Tábua de Carne — Mossoró", nota: 4.53, vol: 1142, det: "Nota integrada (régua de 15/12/2026): TripAdvisor 9,2·724 + Google 8,8·418 = 9,05 · 1.142 avaliações." },
  { t: "e", d: "mos", n: "Candidu's Restaurante", nota: 4.38, vol: 505, det: "Nota integrada (régua de 15/12/2026): TripAdvisor 8,6·290 + Google 9·215 = 8,77 · 505 avaliações." },
  { t: "p", d: "phb", n: "Revoada dos Guarás (lancha)", nota: 4.8, vol: 732, det: "Nota integrada (régua de 15/12/2026): TripAdvisor 9,6·732 = 9,6 · 732 avaliações. A ficha não tinha nota consolidada; ganha a nota integrada." },
  { t: "h", d: "bue", n: "Four Seasons Hotel Buenos Aires", nota: 9.6, vol: 736, det: "Nota integrada (régua de 15/12/2026): Despegar 9,6·374 + Expedia/Hotels.com 9,6·362 = 9,6 · 736 avaliações." },
  { t: "h", d: "bue", n: "NH Collection Buenos Aires Centro Histórico", nota: 8.52, vol: 1136, det: "Nota integrada (régua de 15/12/2026): Booking 8,3·645 + Expedia 8,8·472 + Google 9,2·19 = 8,52 · 1.136 avaliações." },
];

async function applyNotasIntegradasV1(db: Db): Promise<void> {
  const marker = await getSetting(db, "notas_integradas_v1");
  if (marker) return;
  for (const it of NOTAS_INTEGRADAS_V1) {
    if (it.t === "h") {
      const rowsAll = await db.select().from(schema.hotels).where(eq(schema.hotels.destId, it.d));
      for (const r of rowsAll) {
        if (norm(r.name) !== norm(it.n)) continue;
        const det = r.fonteNota ? `${r.fonteNota} ‖ ${it.det}` : it.det;
        await db.update(schema.hotels).set({ nota: it.nota, aval: it.vol, fonteNota: det }).where(eq(schema.hotels.id, r.id));
      }
    } else if (it.t === "e") {
      const rowsAll = await db.select().from(schema.establishments).where(eq(schema.establishments.destId, it.d));
      for (const r of rowsAll) {
        if (norm(r.name) !== norm(it.n)) continue;
        const det = r.fonteNota ? `${r.fonteNota} ‖ ${it.det}` : it.det;
        await db.update(schema.establishments).set({ rExt: it.nota, nAval: it.vol, fonteNota: det }).where(eq(schema.establishments.id, r.id));
      }
    } else {
      const rowsAll = await db.select().from(schema.tours).where(eq(schema.tours.destId, it.d));
      for (const r of rowsAll) {
        if (norm(r.name) !== norm(it.n)) continue;
        const det = r.fonteNota ? `${r.fonteNota} ‖ ${it.det}` : it.det;
        await db.update(schema.tours).set({ rExt: it.nota, nAval: it.vol, fonteNota: det }).where(eq(schema.tours.id, r.id));
      }
    }
  }
  await setSetting(db, "notas_integradas_v1", new Date().toISOString());
}

// ---------------------------------------------------------------------------
// Nota integrada — Pousada do Vale (Fernando de Noronha), correção de dado
// de 24/12/2026 a pedido do proprietário. Causa da divergência (corte da
// Casa em Destaque dizia Nota AXIS 9,7; a ficha pública exibia 7,6): a fila
// de destaque foi calculada do seed (TripAdvisor 4,9/5 em 1.386 avaliações
// → nota 9,8, suave-50 → 9,70), mas a recoleta do Google Places de
// 12/12/2026 (R1, fonte única à época) sobrescreveu a ficha com a leitura
// do Google (5,0/5 em apenas 13 avaliações → nota 10,0, suave-50 → 7,62):
// a reputação real da casa mora no TripAdvisor (4,9/5 em 1.389 avaliações
// na conferência de 24/12/2026) e no Booking (9,7 em ~357), não no perfil
// do Google, que quase não tem volume. A casa não entrou na onda 1 da
// nota integrada (260 fichas), então a leitura de fonte única ficou.
// Correção dentro da régua integrada aprovada em 15/12/2026, sem tocar no
// modelo: média das fontes primárias registradas ponderada pelo volume —
// TripAdvisor 9,8·1.386 + Google 10,0·13 = 9,80 em 1.399 avaliações
// (suave-50 → Nota AXIS 9,70). O placesId gravado é mantido. Guardada pelo
// marcador "notas_integradas_vale_v1". Atenção: uma recoleta do Places em
// modo force sobrescreveria de novo com a fonte única — a onda integrada
// seguinte é a proteção definitiva.
async function applyNotaIntegradaValeV1(db: Db): Promise<void> {
  const marker = await getSetting(db, "notas_integradas_vale_v1");
  if (marker) return;
  const rowsAll = await db.select().from(schema.hotels).where(eq(schema.hotels.destId, "nor"));
  for (const r of rowsAll) {
    if (norm(r.name) !== norm("Pousada do Vale")) continue;
    const det =
      "Nota integrada (régua de 15/12/2026, correção de 24/12/2026): TripAdvisor 9,8·1.386 + Google 10,0·13 = 9,8 · 1.399 avaliações.";
    const fonte = r.fonteNota ? `${r.fonteNota} ‖ ${det}` : det;
    await db.update(schema.hotels).set({ nota: 9.8, aval: 1399, fonteNota: fonte }).where(eq(schema.hotels.id, r.id));
  }
  await setSetting(db, "notas_integradas_vale_v1", new Date().toISOString());
}

// ---------------------------------------------------------------------------
// FITS DA MOTIVAÇÃO TRABALHO (decisões do proprietário, 15/12/2026 — a
// motivação em si, o proxy econômico como fonte do fit e as definições
// da conferência): grava `fit.trabalho` SÓ nos 58 destinos da classe —
// os demais NÃO ganham o campo, e para eles a motivação nem existe
// (não aparece no seletor, pela adequação). Fontes do fit, destino a
// destino (a coluna `fonte`):
//  - "proxy": o PROXY ECONÔMICO de proxy_economico_trabalho_2026-12-15.md
//    (PIB/emprego/empresas do IBGE, hinterlândia, REGIC, conectividade
//    ANAC, âncoras setoriais e hotelaria executiva do catálogo) — a
//    régua auditável e reproduzível no SIDRA que substitui o juízo.
//  - "juizo": as EXCEÇÕES decididas na conferência, que mantêm o fit
//    da simulação aprovada (simulacao_motivacao_trabalho_2026-12-15.md):
//    Mossoró (0,90 — o proxy lê 0,69 por medir massa absoluta, mas o
//    peso do trabalho na identidade da cidade é decisão registrada, no
//    precedente de Paraty; é este 0,90 que faz Mossoró dupla
//    trabalho + cultura), Santarém (0,75 — empate técnico no proxy,
//    flip mantido) e os 5 polos de piso com função regional comprovada
//    (Ji-Paraná, Cacoal, Corumbá, Parnaíba e Bento Gonçalves — pelo
//    proxy ficariam abaixo de 0,60 e a motivação sumiria de onde a
//    demanda executiva existe). Os 7 internacionais seguem no juízo
//    (o IBGE não os cobre; sem fonte harmonizada, sem proxy).
//  - Os 5 polos em que a conferência ACEITOU o proxy abaixo do corte
//    (Itacoatiara 0,38 · Cruzeiro do Sul 0,41 · Cáceres 0,42 · Ponta
//    Porã 0,44 · Vilhena 0,47) NÃO estão na tabela: sem fit gravado, a
//    motivação não existe neles — massa formal fina demais para
//    sustentar a promessa. Idem as contra-âncoras de lazer puro
//    (Touros, Noronha, Gramado, Paraty, Jericoacoara: proxy ≤ 0,34).
// Guardada pelo marcador "trabalho_fits_v1"; a mesma tabela está nos
// arquivos de seed (bancos frescos nascem com os fits).
const TRABALHO_FITS_V1: Array<{ d: string; fit: number; fonte: "proxy" | "juizo" }> = [
  { d: "sao", fit: 0.97, fonte: "proxy" }, // São Paulo (SP)
  { d: "rio", fit: 0.95, fonte: "proxy" }, // Rio de Janeiro (RJ)
  { d: "bhz", fit: 0.94, fonte: "proxy" }, // Belo Horizonte (MG)
  { d: "poa", fit: 0.93, fonte: "proxy" }, // Porto Alegre (RS)
  { d: "ctb", fit: 0.93, fonte: "proxy" }, // Curitiba (PR)
  { d: "cps", fit: 0.93, fonte: "proxy" }, // Campinas (SP)
  { d: "gyn", fit: 0.92, fonte: "proxy" }, // Goiânia (GO)
  { d: "for", fit: 0.92, fonte: "proxy" }, // Fortaleza (CE)
  { d: "man", fit: 0.92, fonte: "proxy" }, // Manaus (AM)
  { d: "ssa", fit: 0.91, fonte: "proxy" }, // Salvador (BA)
  { d: "rec", fit: 0.89, fonte: "proxy" }, // Recife (PE)
  { d: "bsb", fit: 0.88, fonte: "proxy" }, // Brasília (DF)
  { d: "bel", fit: 0.86, fonte: "proxy" }, // Belém (PA)
  { d: "slz", fit: 0.86, fonte: "proxy" }, // São Luís (MA)
  { d: "rib", fit: 0.85, fonte: "proxy" }, // Ribeirão Preto (SP)
  { d: "vix", fit: 0.85, fonte: "proxy" }, // Vitória (ES)
  { d: "aju", fit: 0.83, fonte: "proxy" }, // Aracaju (SE)
  { d: "mga", fit: 0.83, fonte: "proxy" }, // Maringá (PR)
  { d: "lon", fit: 0.82, fonte: "proxy" }, // Londrina (PR)
  { d: "fln", fit: 0.82, fonte: "proxy" }, // Florianópolis (SC)
  { d: "cgr", fit: 0.82, fonte: "proxy" }, // Campo Grande (MS)
  { d: "mco", fit: 0.82, fonte: "proxy" }, // Maceió (AL)
  { d: "cgb", fit: 0.82, fonte: "proxy" }, // Cuiabá (MT)
  { d: "joi", fit: 0.81, fonte: "proxy" }, // Joinville (SC)
  { d: "itj", fit: 0.81, fonte: "proxy" }, // Itajaí (SC)
  { d: "nat", fit: 0.79, fonte: "proxy" }, // Natal (RN)
  { d: "pvh", fit: 0.79, fonte: "proxy" }, // Porto Velho (RO)
  { d: "jpa", fit: 0.78, fonte: "proxy" }, // João Pessoa (PB)
  { d: "blu", fit: 0.78, fonte: "proxy" }, // Blumenau (SC)
  { d: "nit", fit: 0.78, fonte: "proxy" }, // Niterói (RJ)
  { d: "the", fit: 0.77, fonte: "proxy" }, // Teresina (PI)
  { d: "san", fit: 0.76, fonte: "proxy" }, // Santos (SP)
  { d: "ptg", fit: 0.75, fonte: "proxy" }, // Ponta Grossa (PR)
  { d: "vve", fit: 0.74, fonte: "proxy" }, // Vila Velha (ES)
  { d: "pmw", fit: 0.74, fonte: "proxy" }, // Palmas (TO)
  { d: "sra", fit: 0.73, fonte: "proxy" }, // Serra (ES)
  { d: "anp", fit: 0.7, fonte: "proxy" }, // Anápolis (GO)
  { d: "mcp", fit: 0.69, fonte: "proxy" }, // Macapá (AP)
  { d: "pel", fit: 0.69, fonte: "proxy" }, // Pelotas (RS)
  { d: "foz", fit: 0.69, fonte: "proxy" }, // Foz do Iguaçu (PR)
  { d: "bvb", fit: 0.66, fonte: "proxy" }, // Boa Vista (RR)
  { d: "rbr", fit: 0.65, fonte: "proxy" }, // Rio Branco (AC)
  { d: "sma", fit: 0.65, fonte: "proxy" }, // Santa Maria (RS)
  { d: "ios", fit: 0.64, fonte: "proxy" }, // Ilhéus (BA)
  { d: "mos", fit: 0.9, fonte: "juizo" }, // Mossoró (RN) — exceção da conferência
  { d: "stm", fit: 0.75, fonte: "juizo" }, // Santarém (PA) — exceção da conferência
  { d: "jip", fit: 0.6, fonte: "juizo" }, // Ji-Paraná (RO) — piso mantido
  { d: "cco", fit: 0.6, fonte: "juizo" }, // Cacoal (RO) — piso mantido
  { d: "cor", fit: 0.65, fonte: "juizo" }, // Corumbá (MS) — piso mantido
  { d: "phb", fit: 0.62, fonte: "juizo" }, // Parnaíba (PI) — piso mantido
  { d: "ben", fit: 0.65, fonte: "juizo" }, // Bento Gonçalves (RS) — piso mantido
  { d: "bue", fit: 0.9, fonte: "juizo" }, // Buenos Aires (AR) — internacional, sem proxy
  { d: "mvd", fit: 0.85, fonte: "juizo" }, // Montevidéu (UY) — internacional, sem proxy
  { d: "cba", fit: 0.82, fonte: "juizo" }, // Córdoba (AR) — internacional, sem proxy
  { d: "mdz", fit: 0.7, fonte: "juizo" }, // Mendoza (AR) — internacional, sem proxy
  { d: "sla", fit: 0.68, fonte: "juizo" }, // Salta (AR) — internacional, sem proxy
  { d: "pmy", fit: 0.65, fonte: "juizo" }, // Puerto Madryn (AR) — internacional, sem proxy
  { d: "ush", fit: 0.6, fonte: "juizo" }, // Ushuaia (AR) — internacional, sem proxy
];

async function applyTrabalhoFitsV1(db: Db): Promise<void> {
  const marker = await getSetting(db, "trabalho_fits_v1");
  if (marker) return;
  for (const it of TRABALHO_FITS_V1) {
    const rows = await db.select().from(schema.destinations).where(eq(schema.destinations.id, it.d));
    const row = rows[0];
    if (!row) continue;
    const fit = row.fitJson ? (JSON.parse(row.fitJson) as Record<string, number>) : {};
    if (fit.trabalho === it.fit) continue;
    fit.trabalho = it.fit;
    await db
      .update(schema.destinations)
      .set({ fitJson: JSON.stringify(fit) })
      .where(eq(schema.destinations.id, it.d));
  }
  await setSetting(db, "trabalho_fits_v1", new Date().toISOString());
}

interface PlacesPrediction {
  text?: { text?: string };
  structuredFormat?: { mainText?: { text?: string }; secondaryText?: { text?: string } };
}

// Normalizes the secondary text of a Places prediction ("Rio de Janeiro, RJ,
// Brasil") into the short detail the client renders after the label
// ("Rio de Janeiro · RJ"): the country suffix is dropped and the remaining
// comma-separated parts are joined with " · ". A neighborhood therefore shows
// its city/UF, and an address keeps its summarized formatted form.
function placesDetail(raw: string | undefined | null): string | null {
  if (!raw) return null;
  const parts = raw
    .split(",")
    .map((p) => p.trim())
    .filter((p) => p && p !== "Brasil" && p !== "Brazil");
  return parts.length > 0 ? parts.join(" · ") : null;
}

// Maps one Places Autocomplete (New) place prediction to the {label, detail}
// pair the client consumes. Returns null when there is no usable label.
function placesSuggestion(
  pred: PlacesPrediction | undefined,
): { label: string; detail: string | null } | null {
  if (!pred) return null;
  const main = pred.structuredFormat?.mainText?.text?.trim();
  const full = pred.text?.text?.trim();
  const label = main || full || "";
  if (!label) return null;
  let detail = placesDetail(pred.structuredFormat?.secondaryText?.text);
  if (!detail && full && main && full !== main) {
    // No structured secondary text: derive the detail from the full
    // description by dropping the leading label ("Copacabana, Rio de
    // Janeiro, RJ, Brasil" -> "Rio de Janeiro · RJ").
    const rest = full.startsWith(main) ? full.slice(main.length).replace(/^[,\s]+/, "") : full;
    detail = placesDetail(rest);
  }
  return { label, detail };
}

// ---------------------------------------------------------------------------
// Recoleta de reputação via Google Places (R1 da correção das notas,
// 12/12/2026): a fonte única de nota + volume + priceLevel dos
// estabelecimentos — e, desde a correção de hospedagem do mesmo dia, das
// hospedagens também (target "hospedagens" da mesma ação, função
// recollectHotelsPlaces, com a conversão de escala documentada lá).
// A ação ownerRefreshPlacesRatings percorre as fichas em
// lotes usando a MESMA chave salva que o suggestLocalities lê
// (settings "apikey_google_places") — a chave nunca sai do servidor e nunca
// é retornada a ninguém. Casamento por nome + cidade do destino: só grava
// com exatamente UM resultado compatível; zero resultados ou mais de um
// viram pendência na Área do Proprietário, sem chutar. Rodar de novo é
// seguro (idempotente): no modo normal, fichas já recolhidas (fonteNota
// começando com "Google Places") são puladas; no modo force, um cursor em
// settings pagina por todas as fichas.
//
// CICLO DE TENTATIVAS (correção cirúrgica de 12/12/2026): no modo normal,
// as fichas que FALHAM (não encontrada/ambígua/sem nota) mantêm a fonteNota
// antiga — sem um registro de tentativas, elas voltavam a ser selecionadas
// no lote seguinte, na mesma ordem, e a fila travava nas mesmas 25 fichas
// para sempre ("restantes" congelado, fichas mais novas inalcançáveis).
// Agora cada alvo guarda em settings o conjunto de ids já TENTADOS no
// ciclo ("places_ratings_attempted" / "places_ratings_hotels_attempted"),
// gravado a cada lote: a seleção do modo normal exclui recolhidas E
// tentadas, e "restantes" conta só as ainda não tentadas. Quando não resta
// nenhuma não-tentada, o ciclo se encerra (a resposta traz cycleComplete)
// e o registro é limpo — a próxima execução começa um ciclo novo e tenta
// as falhas outra vez. O modo force mantém o cursor e limpa o registro de
// tentativas ao ser usado.
//
// LIMITAÇÃO CONHECIDA: a chave só existe no banco de produção — este código
// não pôde ser testado contra a API real no ambiente de desenvolvimento.
// Os formatos de requisição/resposta seguem o padrão já usado pelo
// suggestLocalities (Places API New) e a documentação pública da API.

const PLACES_PRICE_LEVEL: Record<string, number> = {
  PRICE_LEVEL_FREE: 0,
  PRICE_LEVEL_INEXPENSIVE: 1,
  PRICE_LEVEL_MODERATE: 2,
  PRICE_LEVEL_EXPENSIVE: 3,
  PRICE_LEVEL_VERY_EXPENSIVE: 4,
};

/** Uma foto de um lugar no Places (API New): a referência da mídia e a
 * atribuição do autor — as fotos são conteúdo dos usuários do Google e a
 * exibição exige o crédito (ver a ação placePhoto). */
interface PlacesPhoto {
  name?: string;
  widthPx?: number;
  heightPx?: number;
  authorAttributions?: { displayName?: string; uri?: string; photoUri?: string }[];
}

interface PlacesPlace {
  id?: string;
  displayName?: { text?: string };
  formattedAddress?: string;
  rating?: number;
  userRatingCount?: number;
  priceLevel?: string;
  location?: { latitude?: number; longitude?: number };
  currentOpeningHours?: { openNow?: boolean };
  types?: string[];
  primaryType?: string;
  photos?: PlacesPhoto[];
  // Só vem quando o field mask pede places.evChargeOptions (eletropostos):
  // a agregação de conectores do ponto de recarga — tipo, potência máxima
  // e quantidade por tipo. O Google NÃO publica isso para toda estação:
  // campo ausente = a ficha não informa conectores, nunca se inventa.
  evChargeOptions?: {
    connectorAggregation?: {
      type?: string;
      maxChargeRateKw?: number;
      count?: number;
    }[];
  };
}

const PLACES_FIELD_MASK = "places.id,places.displayName,places.formattedAddress,places.rating,places.userRatingCount,places.priceLevel";

/** Text Search (New). Retorna null quando a API recusa a chamada (chave
 * inválida/sem cota/API não habilitada) — diferente de "sem resultados". */
async function placesTextSearch(key: string, query: string): Promise<PlacesPlace[] | null> {
  const res = await fetch("https://places.googleapis.com/v1/places:searchText", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Goog-Api-Key": key,
      "X-Goog-FieldMask": PLACES_FIELD_MASK,
    },
    body: JSON.stringify({
      textQuery: query,
      languageCode: "pt-BR",
      regionCode: "BR",
      maxResultCount: 5,
    }),
    signal: AbortSignal.timeout(10000),
  });
  if (!res.ok) return null;
  const data = (await res.json()) as { places?: PlacesPlace[] };
  return data.places ?? [];
}

const PLACES_AROUND_FIELD_MASK =
  "places.id,places.displayName,places.formattedAddress,places.rating,places.userRatingCount,places.location,places.currentOpeningHours";

/** Text Search (New) com viés de localização: procura `query` ao redor de
 * um ponto (círculo de `radiusM`). Usada pelo guia "Dentro do aeroporto"
 * (ação airportPlaces): o viés aproxima os resultados do terminal e a
 * ação ainda filtra pela distância real ao ponto do aeroporto — resultado
 * de fora do aeroporto não entra. Retorna null quando a API recusa a
 * chamada (chave inválida/sem cota/API não habilitada), diferente de
 * "sem resultados". */
async function placesTextSearchAround(
  key: string,
  query: string,
  center: { lat: number; lon: number },
  radiusM: number,
): Promise<PlacesPlace[] | null> {
  try {
    const res = await fetch("https://places.googleapis.com/v1/places:searchText", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": key,
        "X-Goog-FieldMask": PLACES_AROUND_FIELD_MASK,
      },
      body: JSON.stringify({
        textQuery: query,
        languageCode: "pt-BR",
        regionCode: "BR",
        maxResultCount: 20,
        locationBias: {
          circle: {
            center: { latitude: center.lat, longitude: center.lon },
            radius: radiusM,
          },
        },
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { places?: PlacesPlace[] };
    return data.places ?? [];
  } catch {
    return null;
  }
}

const PLACES_NEARBY_FIELD_MASK =
  "places.id,places.displayName,places.formattedAddress,places.location,places.types,places.primaryType";

// Tipos de comércio/estabelecimento aceitos como filtro no Nearby Search
// (New) — só tipos válidos da tabela de tipos da API: "establishment",
// "point_of_interest" e "food" NÃO são filtros aceitos (voltam como tipos
// nas respostas, mas filtrar por eles derruba a chamada), por isso a lista
// usa os tipos concretos de comércio, hospedagem, alimentação e serviços.
const PLACES_NEARBY_TYPES = [
  "lodging",
  "restaurant",
  "cafe",
  "bar",
  "bakery",
  "meal_takeaway",
  "meal_delivery",
  "store",
  "shopping_mall",
  "supermarket",
  "convenience_store",
  "department_store",
  "pharmacy",
  "drugstore",
  "gas_station",
  "parking",
  "tourist_attraction",
  "museum",
  "park",
  "bank",
  "atm",
  "car_rental",
  "travel_agency",
  "beauty_salon",
  "hair_care",
  "spa",
  "gym",
  "liquor_store",
  "clothing_store",
  "book_store",
  "electronics_store",
  "jewelry_store",
  "pet_store",
  "florist",
  "night_club",
  "casino",
  "amusement_park",
];

/** Nearby Search (New) num círculo curto ao redor do ponto, ordenado por
 * distância (rankPreference DISTANCE). Usada pela ação placeHere para
 * nomear o estabelecimento onde a pessoa está. Retorna null quando a API
 * recusa a chamada — diferente de "sem resultados". */
async function placesSearchNearby(
  key: string,
  center: { lat: number; lon: number },
  radiusM: number,
): Promise<PlacesPlace[] | null> {
  try {
    const res = await fetch("https://places.googleapis.com/v1/places:searchNearby", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": key,
        "X-Goog-FieldMask": PLACES_NEARBY_FIELD_MASK,
      },
      body: JSON.stringify({
        includedTypes: PLACES_NEARBY_TYPES,
        maxResultCount: 10,
        rankPreference: "DISTANCE",
        languageCode: "pt-BR",
        regionCode: "BR",
        locationRestriction: {
          circle: {
            center: { latitude: center.lat, longitude: center.lon },
            radius: radiusM,
          },
        },
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { places?: PlacesPlace[] };
    return data.places ?? [];
  } catch {
    return null;
  }
}

const PLACES_EV_FIELD_MASK =
  "places.id,places.displayName,places.formattedAddress,places.location,places.evChargeOptions";

/** Nearby Search (New) só de eletropostos (tipo
 * electric_vehicle_charging_station) num círculo ao redor do ponto.
 * Usada pela ação routeChargingStations para amostrar o corredor da
 * rota de carro elétrico e pela ação nearbyChargingStations para o
 * "Ir agora". Retorna null quando a API recusa a chamada
 * (chave inválida/sem cota/API não habilitada) — diferente de "sem
 * resultados": quem chama trata os dois como "nada neste ponto".
 * `rankByDistance` (só o "perto de você") pede ao Google os resultados
 * mais próximos primeiro — sem ele, o corpo da chamada fica idêntico
 * ao que a amostragem da rota sempre enviou. */
async function placesSearchNearbyEvCharging(
  key: string,
  center: { lat: number; lon: number },
  radiusM: number,
  opts?: { rankByDistance?: boolean },
): Promise<PlacesPlace[] | null> {
  try {
    const res = await fetch("https://places.googleapis.com/v1/places:searchNearby", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": key,
        "X-Goog-FieldMask": PLACES_EV_FIELD_MASK,
      },
      body: JSON.stringify({
        includedTypes: ["electric_vehicle_charging_station"],
        maxResultCount: 20,
        ...(opts?.rankByDistance ? { rankPreference: "DISTANCE" } : {}),
        languageCode: "pt-BR",
        regionCode: "BR",
        locationRestriction: {
          circle: {
            center: { latitude: center.lat, longitude: center.lon },
            radius: radiusM,
          },
        },
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { places?: PlacesPlace[] };
    return data.places ?? [];
  } catch {
    return null;
  }
}

/** "Cidade/UF" a partir do endereço formatado brasileiro do Google
 * ("..., Touros - RN, 59123-000, Brasil" → "Touros/RN"). Sem o padrão no
 * endereço, devolve null — o cliente mostra só o nome do estabelecimento. */
function cityUfFromAddress(formattedAddress: string | undefined): string | null {
  if (!formattedAddress) return null;
  const m = formattedAddress.match(/,\s*([^,]+?)\s*-\s*([A-Z]{2})(?:,|\s*$)/);
  if (!m) return null;
  const city = (m[1] ?? "").trim();
  const uf = (m[2] ?? "").trim();
  return city && uf ? `${city}/${uf}` : null;
}

/** Raio de busca da placeHere, nas duas fontes (a nossa base e o Google). */
const PLACE_HERE_RADIUS_M = 150;

/** Candidato da placeHere já com a distância real calculada. `placesId` e
 * `lodging` são internos da mescla das fontes — não vão na resposta. */
interface PlaceHereCandidate {
  name: string;
  primaryType: string | null;
  types: string[];
  endereco: string | null;
  cityUf: string | null;
  lat: number;
  lng: number;
  distanceM: number;
  source: "google" | "axis";
  placesId: string | null;
  lodging: boolean;
}

/** "Cidade/UF" de um destino da nossa base: o nome gravado costuma ser
 * "Touros (RN)"; quando não traz a UF entre parênteses, ela é o prefixo
 * da microrregião ("rn-touros" → "RN"). Sem padrão, null — o cliente
 * mostra só o nome do estabelecimento. */
function destCityUf(destName: string, micro: string): string | null {
  const m = destName.match(/^(.*?)\s*\(([A-Z]{2})\)\s*$/);
  if (m) {
    const city = (m[1] ?? "").trim();
    return city ? `${city}/${m[2]}` : null;
  }
  const uf = (micro.split("-")[0] ?? "").toUpperCase();
  const city = destName.trim();
  return city && /^[A-Z]{2}$/.test(uf) ? `${city}/${uf}` : null;
}

/** A fonte interna da placeHere: hotéis e estabelecimentos da nossa base
 * com coordenada — a gravada na ficha ou a de ESTAB_COORDS, o mesmo
 * preenchimento que o seedCatalog aplica (applyEstabCoords). Uma
 * hospedagem sem coordenada própria herda o ponto da ficha-irmã da mesma
 * casa no mesmo destino quando o nome casa por contenção — é o caso da
 * Pousada Bugaendrus, cujo ponto verificado está na ficha do restaurante
 * dela. Só entra quem está dentro do raio, pela distância real. */
async function internalPlacesHere(
  db: Db,
  center: { lat: number; lon: number },
): Promise<PlaceHereCandidate[]> {
  const [hotelRows, estabRows, destRows] = await Promise.all([
    db.select().from(schema.hotels),
    db.select().from(schema.establishments),
    db.select().from(schema.destinations),
  ]);
  const cityUfByDest = new Map(destRows.map((d) => [d.id, destCityUf(d.name, d.micro)]));
  const coordsOf = (destId: string, name: string, lat: number | null, lon: number | null) =>
    lat != null && lon != null ? { lat, lon } : (ESTAB_COORDS[`${destId}|${name}`] ?? null);

  const estabs = estabRows
    .map((e) => ({ row: e, coords: coordsOf(e.destId, e.name, e.lat, e.lon) }))
    .filter(
      (x): x is { row: (typeof estabRows)[number]; coords: { lat: number; lon: number } } =>
        x.coords !== null,
    );

  const out: PlaceHereCandidate[] = [];
  const push = (
    name: string,
    destId: string,
    endereco: string | null,
    coords: { lat: number; lon: number },
    primaryType: string | null,
    types: string[],
    placesId: string | null,
    lodging: boolean,
  ) => {
    const distanceM = Math.round(haversineKm(center, coords) * 1000);
    if (distanceM > PLACE_HERE_RADIUS_M) return;
    out.push({
      name,
      primaryType,
      types,
      endereco,
      cityUf: cityUfByDest.get(destId) ?? null,
      lat: coords.lat,
      lng: coords.lon,
      distanceM,
      source: "axis",
      placesId,
      lodging,
    });
  };

  // As hospedagens são resolvidas PRIMEIRO: quando uma hospedagem e um
  // estabelecimento são a mesma casa no mesmo ponto (a pousada e o
  // restaurante dela, com nome casando), quem representa a casa é a
  // hospedagem — o estabelecimento nem entra na lista. Isso precisa
  // acontecer aqui, antes da mescla com o Google: na mescla, os dois
  // candidatos empatam em distância e a deduplicação manteria o primeiro
  // da fila (o estabelecimento), e o nome exibido seria o do restaurante
  // da pousada, não o da pousada (diagnóstico de 12/12/2026, reproduzido
  // localmente com a seed real).
  const hotels: { row: (typeof hotelRows)[number]; coords: { lat: number; lon: number } }[] = [];
  for (const h of hotelRows) {
    let coords = coordsOf(h.destId, h.name, h.lat, h.lon);
    if (!coords) {
      const sibling = estabs.find((x) => x.row.destId === h.destId && placesNameMatch(h.name, x.row.name));
      if (sibling) coords = sibling.coords;
    }
    if (coords) hotels.push({ row: h, coords });
  }
  for (const { row: h, coords } of hotels) {
    push(h.name, h.destId, cleanPublicEndereco(h.endereco), coords, "lodging", ["lodging"], h.placesId, true);
  }
  for (const { row: e, coords } of estabs) {
    const represented = hotels.some(
      (h) =>
        h.row.destId === e.destId &&
        placesNameMatch(h.row.name, e.name) &&
        haversineKm(h.coords, coords) * 1000 <= 30,
    );
    if (represented) continue;
    push(e.name, e.destId, cleanPublicEndereco(e.endereco), coords, null, [], e.placesId, false);
  }
  return out;
}

/** Place Details (New) para fichas que já têm o place id gravado. Retorna
 * null em qualquer falha — a chamada então cai para a busca por texto. */
async function placesDetails(key: string, placeId: string): Promise<PlacesPlace | null> {
  try {
    const res = await fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`, {
      headers: {
        "X-Goog-Api-Key": key,
        "X-Goog-FieldMask": "id,displayName,formattedAddress,rating,userRatingCount,priceLevel",
      },
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) return null;
    return (await res.json()) as PlacesPlace;
  } catch {
    return null;
  }
}

// ---------------------------------------------------------------------
// PILOTO DE FOTOS DO PLACES (decisão do proprietário, 13/12/2026)
//
// As fotos do Google Places são conteúdo dos usuários do Google: pelos
// termos do serviço, elas são EXIBIDAS através da API, com o crédito do
// autor — nunca baixadas para um acervo próprio. Por isso a foto NÃO é
// gravada em disco nem no banco: o servidor busca a mídia na hora com a
// chave do proprietário (que nunca sai do servidor), devolve a imagem
// embutida na resposta da ação (data URI) junto do nome do autor, e um
// cache em memória com TTL evita repetir a chamada a cada exibição.
// Escopo do piloto: só os destinos Touros ("tou") e Natal ("nat").
// ---------------------------------------------------------------------

/** Destinos do piloto de fotos — fora deles a ação placePhoto devolve
 * null e os cartões ficam exatamente como são hoje. */
const PHOTO_PILOT_DEST_IDS = new Set(["tou", "nat"]);

/** Estabelecimentos que NUNCA resolvem foto no piloto, identificados
 * pela chave natural "destId|nome" (o id serial de produção não é
 * derivável do seed). Motivo registrado: decisão do proprietário em
 * 13/12/2026 — o Restaurante Recanto do Farol (Touros) não foi
 * localizado em Touros no Google; a recoleta de 12/12/2026 casou a
 * ficha com o homônimo de Itapoá/SC e a foto exibida era da casa
 * errada. Sem este bloqueio, a busca textual por nome poderia recasar
 * o homônimo e a foto de Itapoá voltaria. A ficha fica "em coleta"
 * (sem nota e sem foto) até o proprietário indicar onde a casa fica —
 * ver fixRecantoFarolColeta. */
const PHOTO_BLOCKED_ESTAB_KEYS = new Set(["tou|Restaurante Recanto do Farol"]);

interface PlacePhotoResult {
  photo: string | null;
  author: string | null;
}

const PLACE_PHOTO_TTL_MS = 6 * 60 * 60 * 1000; // foto encontrada: 6h
const PLACE_PHOTO_MISS_TTL_MS = 30 * 60 * 1000; // sem foto/falha: 30 min
const placePhotoCache = new Map<string, { result: PlacePhotoResult; expiresAt: number }>();
const placePhotoInflight = new Map<string, Promise<PlacePhotoResult>>();

/** Place Details (New) pedindo só as fotos do lugar. Retorna null quando
 * a API recusa a chamada — a resolução então cai para a busca textual,
 * como na recoleta de notas. */
async function placesPlacePhotos(key: string, placeId: string): Promise<PlacesPhoto[] | null> {
  try {
    const res = await fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`, {
      headers: {
        "X-Goog-Api-Key": key,
        "X-Goog-FieldMask": "photos",
      },
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { photos?: PlacesPhoto[] };
    return data.photos ?? [];
  } catch {
    return null;
  }
}

const PHOTO_NEARBY_FIELD_MASK = "places.id,places.displayName,places.location,places.photos";

/** Raio da resolução por localização do piloto de fotos: a coordenada da
 * ficha é o ponto confirmado da casa (geocodificado do endereço
 * publicado), então o lugar certo está a poucos metros dela — 300 m
 * absorve o erro de geocodificação sem abrir margem para a casa vizinha
 * (que ainda precisaria casar pelo nome, e sozinha). */
const PHOTO_NEARBY_RADIUS_M = 300;

/** Nearby Search (New) ao redor da coordenada da ficha, pedindo id, nome,
 * localização e fotos. Mesmo formato de chamada da placeHere (tipos
 * concretos + rankPreference DISTANCE, já provado em produção), com o
 * campo de fotos a mais. Retorna null quando a API recusa a chamada —
 * diferente de "sem resultados". */
async function placesNearbyPhotos(
  key: string,
  center: { lat: number; lon: number },
  radiusM: number,
): Promise<PlacesPlace[] | null> {
  try {
    const res = await fetch("https://places.googleapis.com/v1/places:searchNearby", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": key,
        "X-Goog-FieldMask": PHOTO_NEARBY_FIELD_MASK,
      },
      body: JSON.stringify({
        includedTypes: PLACES_NEARBY_TYPES,
        maxResultCount: 20,
        rankPreference: "DISTANCE",
        languageCode: "pt-BR",
        regionCode: "BR",
        locationRestriction: {
          circle: {
            center: { latitude: center.lat, longitude: center.lon },
            radius: radiusM,
          },
        },
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { places?: PlacesPlace[] };
    return data.places ?? [];
  } catch {
    return null;
  }
}

/** Text Search (New) pedindo id, nome e fotos: resolve a casa e já traz
 * as fotos dela numa chamada só. Retorna null quando a API recusa. */
async function placesTextSearchPhotos(key: string, query: string): Promise<PlacesPlace[] | null> {
  try {
    const res = await fetch("https://places.googleapis.com/v1/places:searchText", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": key,
        "X-Goog-FieldMask": "places.id,places.displayName,places.photos",
      },
      body: JSON.stringify({
        textQuery: query,
        languageCode: "pt-BR",
        regionCode: "BR",
        maxResultCount: 5,
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { places?: PlacesPlace[] };
    return data.places ?? [];
  } catch {
    return null;
  }
}

function bytesToBase64(bytes: Uint8Array): string {
  let bin = "";
  const CHUNK = 0x8000;
  for (let i = 0; i < bytes.length; i += CHUNK) {
    bin += String.fromCharCode(...bytes.subarray(i, i + CHUNK));
  }
  return btoa(bin);
}

const PLACE_PHOTO_MAX_WIDTH_PX = 800;
const PLACE_PHOTO_MAX_BYTES = 2_000_000;

/** Busca a mídia de uma foto do Places (servidor → Google) e a devolve
 * como data URI: o cliente recebe a imagem pronta, sem URL do Google e
 * sem a chave. A chave vai no parâmetro da chamada, como manda a
 * documentação do Place Photos, e nunca sai do servidor. Retorna null em
 * qualquer falha — ou se a imagem vier grande demais para trafegar na
 * resposta de uma ação. */
async function placesPhotoDataUri(key: string, photoName: string): Promise<string | null> {
  try {
    const url = `https://places.googleapis.com/v1/${photoName}/media?maxWidthPx=${PLACE_PHOTO_MAX_WIDTH_PX}&key=${encodeURIComponent(key)}`;
    const res = await fetch(url, { signal: AbortSignal.timeout(15000) });
    if (!res.ok) return null;
    const bytes = new Uint8Array(await res.arrayBuffer());
    if (bytes.length === 0 || bytes.length > PLACE_PHOTO_MAX_BYTES) return null;
    const contentType = (res.headers.get("content-type") ?? "image/jpeg").split(";")[0]!.trim();
    if (!contentType.startsWith("image/")) return null;
    return `data:${contentType};base64,${bytesToBase64(bytes)}`;
  } catch {
    return null;
  }
}

/** Resolve a primeira foto do Places de uma hospedagem/estabelecimento
 * do piloto, com a atribuição do autor. A resolução segue a MESMA regra
 * conservadora da recoleta de notas, em três degraus — em todos eles,
 * casamento só vale se for ÚNICO (zero ou ambíguo = sem foto, sem chute):
 * 1. o place id gravado na ficha, quando ele existe;
 * 2. a LOCALIZAÇÃO da ficha (quando ela tem coordenada): Nearby Search
 *    num raio curto (300 m) ao redor do ponto + casamento de nome pela
 *    mesma função da recoleta — é o degrau que alcança as casas cujo
 *    nome da ficha difere do nome no Google (nome descritivo, troca de
 *    nome fantasia), justamente as que o degrau 3 não resolve;
 * 3. a busca textual por nome + destino, como na recoleta. */
async function resolvePlacePhoto(db: Db, kind: "hotel" | "estab", id: number): Promise<PlacePhotoResult> {
  const none: PlacePhotoResult = { photo: null, author: null };
  const row =
    kind === "hotel"
      ? (await db.select().from(schema.hotels).where(eq(schema.hotels.id, id)))[0]
      : (await db.select().from(schema.establishments).where(eq(schema.establishments.id, id)))[0];
  if (!row || !PHOTO_PILOT_DEST_IDS.has(row.destId)) return none;
  // Bloqueio explícito (13/12/2026): casa sem foto por decisão do
  // proprietário — nenhum dos três degraus de resolução roda para ela.
  if (kind === "estab" && PHOTO_BLOCKED_ESTAB_KEYS.has(`${row.destId}|${row.name}`)) return none;
  const key = await getSetting(db, "apikey_google_places");
  if (!key) return none;

  let photos: PlacesPhoto[] | null = null;
  if (row.placesId) photos = await placesPlacePhotos(key, row.placesId);
  if (photos === null && typeof row.lat === "number" && typeof row.lon === "number") {
    const center = { lat: row.lat, lon: row.lon };
    const nearby = await placesNearbyPhotos(key, center, PHOTO_NEARBY_RADIUS_M);
    if (nearby !== null) {
      const matches = nearby.filter((p) => {
        if (!placesNameMatch(row.name, p.displayName?.text ?? "")) return false;
        const loc = p.location;
        if (typeof loc?.latitude !== "number" || typeof loc?.longitude !== "number") return false;
        return haversineKm(center, { lat: loc.latitude, lon: loc.longitude }) * 1000 <= PHOTO_NEARBY_RADIUS_M;
      });
      // Casamento único e próximo resolve a casa — mesmo que ela não
      // tenha foto (photos vazio encerra a resolução, sem cair para a
      // busca textual, que poderia casar outra casa pelo nome).
      if (matches.length === 1) photos = matches[0]!.photos ?? [];
    }
  }
  if (photos === null) {
    const dests = await db.select().from(schema.destinations);
    const destName = dests.find((d) => d.id === row.destId)?.name ?? "";
    const results = await placesTextSearchPhotos(key, `${row.name} ${destName}`.trim());
    if (results === null) return none;
    const matches = results.filter((p) => placesNameMatch(row.name, p.displayName?.text ?? ""));
    if (matches.length !== 1) return none;
    photos = matches[0]!.photos ?? [];
  }
  const first = photos.find((p) => typeof p.name === "string" && p.name.length > 0);
  if (!first?.name) return none;
  const photo = await placesPhotoDataUri(key, first.name);
  if (!photo) return none;
  const author = first.authorAttributions?.[0]?.displayName?.trim() || null;
  return { photo, author };
}

/** A resolução com o cache em memória do piloto: acertos valem 6h,
 * ausências/falhas 30 min (a casa pode ganhar foto — e uma falha de rede
 * não pode condenar o cartão por 6h). Chamadas simultâneas para a mesma
 * casa dividem a mesma promessa. Nada é persistido. */
async function placePhotoCached(db: Db, kind: "hotel" | "estab", id: number): Promise<PlacePhotoResult> {
  const cacheKey = `${kind}:${id}`;
  const hit = placePhotoCache.get(cacheKey);
  if (hit && hit.expiresAt > Date.now()) return hit.result;
  const inflight = placePhotoInflight.get(cacheKey);
  if (inflight) return inflight;
  const promise = resolvePlacePhoto(db, kind, id)
    .catch((): PlacePhotoResult => ({ photo: null, author: null }))
    .then((result) => {
      placePhotoCache.set(cacheKey, {
        result,
        expiresAt: Date.now() + (result.photo ? PLACE_PHOTO_TTL_MS : PLACE_PHOTO_MISS_TTL_MS),
      });
      placePhotoInflight.delete(cacheKey);
      return result;
    });
  placePhotoInflight.set(cacheKey, promise);
  return promise;
}

// ---------------------------------------------------------------------------
// Eletropostos no corredor da rota (pedido do proprietário, 12/12/2026;
// ação routeChargingStations): quando a viagem é de CARRO ELÉTRICO, a
// seção da viagem mostra os pontos de recarga reais ao longo do caminho
// para o viajante planejar as paradas. Fonte: Google Places (tipo
// electric_vehicle_charging_station), com a MESMA chave do dono lida das
// settings ("apikey_google_places") — a chave nunca sai do servidor.
//
// MÉTODO: a geometria da rota vem do OSRM (o mesmo serviço público que o
// planRoute já usa, sem chave); sem resposta do OSRM, amostra-se sobre a
// linha reta origem→destino. Sobre a polilinha, pontos a cada ~40 km
// (teto de 28 amostras por corredor, para conter o custo da API) viram
// buscas Nearby num raio de 15 km — os valores mais densos da faixa do
// desenho aprovado (~40–60 km / ~10–15 km), para estreitar os vãos
// entre os círculos vizinhos. Dedupe por place_id (ou nome+coords),
// distância de cada estação = o km da polilinha no vértice mais próximo
// dela ("a ~X km da origem"), ordenação por essa distância e teto de 12
// estações. Conectores (evChargeOptions) só entram quando o Google os
// publica para aquela estação — sem o campo, a estação aparece sem
// conectores, nunca inventados.
//
// SELEÇÃO COM ESPAÇAMENTO (correção aprovada pelo proprietário em
// 13/12/2026): o teto puro de 12 ordenado por distância enchia a lista
// com o aglomerado da cidade de origem — na verificação pública de
// Natal→João Pessoa, as 12 estações estavam TODAS nos primeiros ~7 km
// e o corredor da BR-101 ficava sem nenhuma. A seleção final passou a
// ser GULOSA com distância mínima entre estações consecutivas ao longo
// da rota: mantém a primeira e só mantém a seguinte se ela estiver pelo
// menos GAP km além da última mantida, com GAP adaptativo ao tamanho
// da rota — GAP = clamp(round(routeKm / 10), 12, 50) km (186 km → 19 km;
// 520 km → 50 km; 90 km → 12 km) — para não esvaziar rotas curtas nem
// concentrar nas longas. A exibição continua ordenada por km da rota.
//
// FAIL-SOFT: qualquer falha (OSRM, Places, rede) degrada para lista
// vazia — a pesquisa e o cartão nunca dependem desta coleta. Cache em
// memória: acertos 6h, vazios 30 min (mesma disciplina do placePhoto).

interface EvConnector {
  label: string;
  count: number | null;
  maxKw: number | null;
}

interface EvStation {
  name: string;
  endereco: string | null;
  lat: number;
  lng: number;
  kmFromOrigin: number;
  connectors: EvConnector[];
}

interface EvStationsResult {
  routeKm: number | null;
  stations: EvStation[];
}

const EV_CONNECTOR_LABELS: Record<string, string> = {
  EV_CONNECTOR_TYPE_J1772: "Tipo 1 (J1772)",
  EV_CONNECTOR_TYPE_TYPE_2: "Tipo 2",
  EV_CONNECTOR_TYPE_CCS_COMBO_1: "CCS1",
  EV_CONNECTOR_TYPE_CCS_COMBO_2: "CCS2",
  EV_CONNECTOR_TYPE_CHADEMO: "CHAdeMO",
  EV_CONNECTOR_TYPE_TESLA: "Tesla",
  EV_CONNECTOR_TYPE_UNSPECIFIED_GB_T: "GB/T",
  EV_CONNECTOR_TYPE_UNSPECIFIED_WALL_OUTLET: "Tomada comum",
  EV_CONNECTOR_TYPE_OTHER: "Outro conector",
  EV_CONNECTOR_TYPE_UNSPECIFIED: "Conector (tipo não informado)",
};

/** Conectores de uma estação a partir do evChargeOptions do Places:
 * agrega entradas do mesmo tipo (soma quantidades, fica com a maior
 * potência). Sem o campo na resposta, devolve [] — a estação é exibida
 * sem conectores, sem inventar nada. */
function evConnectorsOf(p: PlacesPlace): EvConnector[] {
  const agg = p.evChargeOptions?.connectorAggregation ?? [];
  const byLabel = new Map<string, EvConnector>();
  for (const c of agg) {
    const label = EV_CONNECTOR_LABELS[c.type ?? ""] ?? "Conector (tipo não informado)";
    const count = typeof c.count === "number" && c.count > 0 ? c.count : null;
    const maxKw = typeof c.maxChargeRateKw === "number" && c.maxChargeRateKw > 0 ? c.maxChargeRateKw : null;
    const prev = byLabel.get(label);
    if (!prev) {
      byLabel.set(label, { label, count, maxKw });
    } else {
      byLabel.set(label, {
        label,
        count: prev.count !== null || count !== null ? (prev.count ?? 0) + (count ?? 0) : null,
        maxKw: Math.max(prev.maxKw ?? 0, maxKw ?? 0) || null,
      });
    }
  }
  return [...byLabel.values()];
}

/** Geometria da rota de carro no OSRM (sem as manobras): a polilinha
 * [lon, lat] do caminho real. Null quando o serviço não responde ou não
 * há rota — quem chama cai para a linha reta. */
async function osrmRouteGeometry(
  origin: { lat: number; lon: number },
  dest: { lat: number; lon: number },
): Promise<[number, number][] | null> {
  try {
    const url = `https://router.project-osrm.org/route/v1/driving/${origin.lon},${origin.lat};${dest.lon},${dest.lat}?overview=full&geometries=geojson`;
    const res = await fetch(url, { signal: AbortSignal.timeout(12000) });
    if (!res.ok) return null;
    const data = (await res.json()) as {
      code?: string;
      routes?: { geometry?: { coordinates?: [number, number][] } }[];
    };
    const coords = data.routes?.[0]?.geometry?.coordinates;
    return data.code === "Ok" && coords && coords.length > 1 ? coords : null;
  } catch {
    return null;
  }
}

const EV_SAMPLE_SPACING_KM = 40;
const EV_MAX_SAMPLES = 28;
const EV_SEARCH_RADIUS_M = 15000;
const EV_MAX_STATIONS = 12;

/** Limites do GAP da seleção com espaçamento (ver "SELEÇÃO COM
 * ESPAÇAMENTO" no cabeçalho da seção): o vão mínimo entre estações
 * consecutivas mantidas é routeKm/10 arredondado, preso entre estes
 * dois extremos. */
const EV_SPACING_GAP_MIN_KM = 12;
const EV_SPACING_GAP_MAX_KM = 50;

/** O GAP da seleção com espaçamento para uma rota de `routeKm` km:
 * clamp(round(routeKm / 10), 12, 50). */
function evRouteSpacingGapKm(routeKm: number): number {
  return Math.min(
    EV_SPACING_GAP_MAX_KM,
    Math.max(EV_SPACING_GAP_MIN_KM, Math.round(routeKm / 10)),
  );
}

/** Seleção gulosa com espaçamento: percorre as estações já ordenadas
 * por km da rota, mantém a primeira e só mantém a seguinte se ela
 * estiver pelo menos GAP km além da última mantida; teto de
 * EV_MAX_STATIONS. É o que impede o aglomerado da cidade de origem de
 * ocupar a lista inteira e deixar o corredor descoberto. */
function selectSpacedEvStations(sorted: EvStation[], routeKm: number): EvStation[] {
  const gap = evRouteSpacingGapKm(routeKm);
  const kept: EvStation[] = [];
  for (const s of sorted) {
    if (kept.length >= EV_MAX_STATIONS) break;
    const last = kept[kept.length - 1];
    if (!last || s.kmFromOrigin - last.kmFromOrigin >= gap) kept.push(s);
  }
  return kept;
}

/** Coleta os eletropostos do corredor origem→destino. Nunca lança:
 * qualquer etapa que falhe devolve o que houver (ou a lista vazia). */
async function collectRouteChargingStations(
  key: string,
  origin: { lat: number; lon: number },
  dest: { lat: number; lon: number },
): Promise<EvStationsResult> {
  const coords =
    (await osrmRouteGeometry(origin, dest)) ??
    ([
      [origin.lon, origin.lat],
      [dest.lon, dest.lat],
    ] as [number, number][]);
  // Polilinha com o km acumulado de cada vértice (a partir da origem).
  const line: { lat: number; lon: number; cumKm: number }[] = [];
  let acc = 0;
  for (let i = 0; i < coords.length; i++) {
    const c = coords[i];
    if (!c) continue;
    const pt = { lat: c[1], lon: c[0] };
    if (line.length > 0) {
      const prev = line[line.length - 1];
      if (prev) acc += havKm(prev, pt);
    }
    line.push({ ...pt, cumKm: acc });
  }
  if (line.length === 0) return { routeKm: null, stations: [] };
  const totalKm = acc;
  // Para o vértice mais próximo de cada estação, uma polilinha rala
  // basta (vértices de rodovia ficam a dezenas de metros um do outro);
  // o teto contém o custo do pareamento sem perder precisão útil.
  const sparse =
    line.length > 4000
      ? line.filter((_, i) => i % Math.ceil(line.length / 4000) === 0 || i === line.length - 1)
      : line;
  // Pontos de amostragem: a cada ~40 km sobre a polilinha, do início ao
  // fim do corredor (o fim entra sempre, para cobrir o destino).
  const spacing = Math.max(EV_SAMPLE_SPACING_KM, totalKm / (EV_MAX_SAMPLES - 1));
  const marks: number[] = [];
  for (let d = 0; d < totalKm; d += spacing) marks.push(d);
  marks.push(totalKm);
  const samples: { lat: number; lon: number }[] = [];
  let cursor = 0;
  for (const mark of marks) {
    while (cursor < line.length - 2) {
      const next = line[cursor + 1];
      if (!next || next.cumKm >= mark) break;
      cursor++;
    }
    const a = line[cursor];
    const b = line[Math.min(cursor + 1, line.length - 1)];
    if (!a) continue;
    if (!b || b.cumKm <= a.cumKm) {
      samples.push({ lat: a.lat, lon: a.lon });
    } else {
      const t = (mark - a.cumKm) / (b.cumKm - a.cumKm);
      samples.push({ lat: a.lat + (b.lat - a.lat) * t, lon: a.lon + (b.lon - a.lon) * t });
    }
  }
  const batches = await Promise.all(
    samples.map((s) => placesSearchNearbyEvCharging(key, s, EV_SEARCH_RADIUS_M)),
  );
  const byKey = new Map<string, EvStation>();
  for (const batch of batches) {
    for (const p of batch ?? []) {
      const lat = p.location?.latitude;
      const lng = p.location?.longitude;
      const name = p.displayName?.text?.trim();
      if (lat == null || lng == null || !name) continue;
      const dedupeKey = p.id ?? `${name}|${lat.toFixed(4)}|${lng.toFixed(4)}`;
      if (byKey.has(dedupeKey)) continue;
      // Km da origem: o km da polilinha no vértice mais próximo da
      // estação (a estação fica a até ~15 km da rota amostrada; o número
      // é aproximado por construção e a interface o apresenta com "~").
      let kmFromOrigin = totalKm;
      let bestDist = Number.POSITIVE_INFINITY;
      for (const v of sparse) {
        const d = havKm(v, { lat, lon: lng });
        if (d < bestDist) {
          bestDist = d;
          kmFromOrigin = v.cumKm;
        }
      }
      byKey.set(dedupeKey, {
        name,
        endereco: p.formattedAddress?.trim() || null,
        lat,
        lng,
        kmFromOrigin: Math.round(kmFromOrigin * 10) / 10,
        connectors: evConnectorsOf(p),
      });
    }
  }
  const sorted = [...byKey.values()].sort((a, b) => a.kmFromOrigin - b.kmFromOrigin);
  const stations = selectSpacedEvStations(sorted, totalKm);
  return { routeKm: Math.round(totalKm * 10) / 10, stations };
}

const EV_STATIONS_TTL_MS = 6 * 60 * 60 * 1000;
const EV_STATIONS_MISS_TTL_MS = 30 * 60 * 1000;
const evStationsCache = new Map<string, { result: EvStationsResult; expiresAt: number }>();
const evStationsInflight = new Map<string, Promise<EvStationsResult>>();

/** Versão da régua de seleção embutida na chave do cache da rota:
 * quando a seleção muda (v2 = seleção com espaçamento, 13/12/2026), a
 * chave muda junto e nenhum resultado coletado sob a régua antiga é
 * servido para a mesma rota — mesmo se um processo sobrevivesse ao
 * deploy com o cache populado, as chaves antigas simplesmente não são
 * mais encontradas. */
const EV_STATIONS_CACHE_RULE = "v2-gap";

/** A coleta com o cache em memória: corredores repetidos (o mesmo par
 * origem→destino pesquisado de novo) não pagam a API outra vez. */
function collectRouteChargingStationsCached(
  key: string,
  origin: { lat: number; lon: number },
  dest: { lat: number; lon: number },
): Promise<EvStationsResult> {
  const cacheKey = `${EV_STATIONS_CACHE_RULE}|${origin.lat.toFixed(3)},${origin.lon.toFixed(3)}>${dest.lat.toFixed(3)},${dest.lon.toFixed(3)}`;
  const hit = evStationsCache.get(cacheKey);
  if (hit && hit.expiresAt > Date.now()) return Promise.resolve(hit.result);
  const inflight = evStationsInflight.get(cacheKey);
  if (inflight) return inflight;
  const promise = collectRouteChargingStations(key, origin, dest)
    .catch((): EvStationsResult => ({ routeKm: null, stations: [] }))
    .then((result) => {
      evStationsCache.set(cacheKey, {
        result,
        expiresAt: Date.now() + (result.stations.length > 0 ? EV_STATIONS_TTL_MS : EV_STATIONS_MISS_TTL_MS),
      });
      evStationsInflight.delete(cacheKey);
      return result;
    });
  evStationsInflight.set(cacheKey, promise);
  return promise;
}

// ---------------------------------------------------------------------------
// ELETROPOSTOS PERTO DE VOCÊ (pedido do proprietário, 13/12/2026): no
// "Ir agora", além dos eletropostos do corredor da rota, a pessoa busca
// os postos de recarga ao redor da posição atual do GPS — mesmo no
// centro da cidade, sem viagem nenhuma. NÃO é a seção da rota: é busca
// por proximidade a partir de onde a pessoa está.
//
// Mesma fonte (Google Places, tipo electric_vehicle_charging_station) e
// a MESMA chave do dono das settings ("apikey_google_places"); a coleta
// reusa a busca Nearby (placesSearchNearbyEvCharging) e o parsing de
// conectores da rota (evConnectorsOf) — código compartilhado, sem
// duplicar com divergência. Um único círculo urbano de ~10 km ao redor
// da pessoa, distância em linha reta (haversine) apresentada com "~",
// dedupe por place_id, ordenação por essa distância e teto de 10
// estações. Conectores só entram quando o Google os publica.
//
// FAIL-SOFT: qualquer falha degrada para lista vazia — o Ir agora nunca
// depende desta coleta. Cache em memória com a mesma disciplina da rota
// (acertos 6h, vazios 30 min), por célula de ~100 m da posição.

interface NearbyEvStation {
  name: string;
  endereco: string | null;
  lat: number;
  lng: number;
  kmFromYou: number;
  connectors: EvConnector[];
}

interface NearbyEvResult {
  stations: NearbyEvStation[];
}

const EV_NEARBY_RADIUS_M = 10000;
const EV_NEARBY_MAX_STATIONS = 10;

/** Coleta os eletropostos num raio urbano ao redor da posição atual.
 * Nunca lança: falha da API devolve lista vazia. */
async function collectNearbyChargingStations(
  key: string,
  pos: { lat: number; lon: number },
): Promise<NearbyEvResult> {
  const places = await placesSearchNearbyEvCharging(key, pos, EV_NEARBY_RADIUS_M, {
    rankByDistance: true,
  });
  if (!places) return { stations: [] };
  const byKey = new Map<string, NearbyEvStation>();
  for (const p of places) {
    const lat = p.location?.latitude;
    const lng = p.location?.longitude;
    const name = p.displayName?.text?.trim();
    if (lat == null || lng == null || !name) continue;
    const dedupeKey = p.id ?? `${name}|${lat.toFixed(4)}|${lng.toFixed(4)}`;
    if (byKey.has(dedupeKey)) continue;
    const km = havKm(pos, { lat, lon: lng });
    // O círculo da API é aproximado: uma folga de 1 km evita descartar a
    // estação que o Google devolveu na borda do raio pedido.
    if (km > EV_NEARBY_RADIUS_M / 1000 + 1) continue;
    byKey.set(dedupeKey, {
      name,
      endereco: p.formattedAddress?.trim() || null,
      lat,
      lng,
      kmFromYou: Math.round(km * 10) / 10,
      connectors: evConnectorsOf(p),
    });
  }
  const stations = [...byKey.values()]
    .sort((a, b) => a.kmFromYou - b.kmFromYou)
    .slice(0, EV_NEARBY_MAX_STATIONS);
  return { stations };
}

const evNearbyCache = new Map<string, { result: NearbyEvResult; expiresAt: number }>();
const evNearbyInflight = new Map<string, Promise<NearbyEvResult>>();

/** A coleta "perto de você" com o cache em memória: quem pesquisa de
 * novo do mesmo lugar não paga a API outra vez. */
function collectNearbyChargingStationsCached(
  key: string,
  pos: { lat: number; lon: number },
): Promise<NearbyEvResult> {
  const cacheKey = `${pos.lat.toFixed(3)},${pos.lon.toFixed(3)}`;
  const hit = evNearbyCache.get(cacheKey);
  if (hit && hit.expiresAt > Date.now()) return Promise.resolve(hit.result);
  const inflight = evNearbyInflight.get(cacheKey);
  if (inflight) return inflight;
  const promise = collectNearbyChargingStations(key, pos)
    .catch((): NearbyEvResult => ({ stations: [] }))
    .then((result) => {
      evNearbyCache.set(cacheKey, {
        result,
        expiresAt: Date.now() + (result.stations.length > 0 ? EV_STATIONS_TTL_MS : EV_STATIONS_MISS_TTL_MS),
      });
      evNearbyInflight.delete(cacheKey);
      return result;
    });
  evNearbyInflight.set(cacheKey, promise);
  return promise;
}

function normPlaceName(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

/** Casamento conservador de nomes: iguais após normalizar, ou um contém o
 * outro quando o mais curto tem ao menos 5 caracteres (evita que "Bar"
 * case com qualquer coisa). */
function placesNameMatch(house: string, candidate: string): boolean {
  const a = normPlaceName(house);
  const b = normPlaceName(candidate);
  if (!a || !b) return false;
  if (a === b) return true;
  const shorter = a.length <= b.length ? a : b;
  const longer = a.length <= b.length ? b : a;
  return shorter.length >= 5 && longer.includes(shorter);
}

const PLACES_PENDENCY_KEY = "places_recollect_pendencias";

async function recordPlacesPendency(db: Db, text: string): Promise<void> {
  const raw = await getSetting(db, PLACES_PENDENCY_KEY);
  let list: string[] = [];
  if (raw) {
    try {
      const parsed = JSON.parse(raw) as unknown;
      if (Array.isArray(parsed)) list = parsed.filter((x): x is string => typeof x === "string");
    } catch {
      list = [];
    }
  }
  if (!list.includes(text)) list.push(text);
  await setSetting(db, PLACES_PENDENCY_KEY, JSON.stringify(list.slice(-300)));
}

async function placesPendencies(db: Db): Promise<string[]> {
  const raw = await getSetting(db, PLACES_PENDENCY_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === "string") : [];
  } catch {
    return [];
  }
}

const PLACES_ATTEMPTED_KEYS = {
  estabelecimentos: "places_ratings_attempted",
  hospedagens: "places_ratings_hotels_attempted",
} as const;

/** Ids já tentados no ciclo atual de recoleta de um alvo (ver o bloco
 * "CICLO DE TENTATIVAS" no topo desta seção). JSON em settings, mesmo
 * padrão das pendências: um conjunto por alvo, gravado a cada lote. */
async function placesAttemptedIds(db: Db, settingsKey: string): Promise<Set<number>> {
  const raw = await getSetting(db, settingsKey);
  if (!raw) return new Set();
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return new Set();
    return new Set(parsed.filter((x): x is number => typeof x === "number" && Number.isFinite(x)));
  } catch {
    return new Set();
  }
}

async function savePlacesAttemptedIds(db: Db, settingsKey: string, ids: Set<number>): Promise<void> {
  await setSetting(db, settingsKey, JSON.stringify([...ids].sort((a, b) => a - b)));
}

async function clearPlacesAttemptedIds(db: Db, settingsKey: string): Promise<void> {
  await setSetting(db, settingsKey, "[]");
}

/** Lote de recoleta de HOSPEDAGEM da ação ownerRefreshPlacesRatings
 * (target "hospedagens", 12/12/2026): o mesmo padrão dos estabelecimentos
 * — mesmos helpers do Places, mesmo casamento conservador nome + cidade,
 * mesmas pendências sem chute, mesmo ciclo de tentativas do modo normal
 * (registro próprio, "places_ratings_hotels_attempted") e mesmo cursor do
 * modo force (próprio, "places_ratings_hotels_cursor"). Diferenças, todas
 * de escala
 * e de campo:
 * — a reputação de hotel mora em `hotels.nota`/`hotels.aval` (não há
 *   rExt/nAval separados como nos estabelecimentos);
 * — `hotels.nota` é gravada SEMPRE em 0–10 (convenção da ficha, com a
 *   fonte em `fonteNota`): a nota do Places (0–5) entra como
 *   rating × 2, para o S_ext de `notaHotel` (que faz nota / 2) nunca
 *   misturar escalas;
 * — o priceLevel é gravado na ficha, mas NÃO alimenta o F_tarifa por
 *   enquanto: a faixa do hotel continua vindo da diária publicada, como
 *   no documento do proprietário. */
async function recollectHotelsPlaces(
  db: Db,
  key: string,
  limit: number,
  force: boolean,
): Promise<{
  ok: boolean;
  error: string | null;
  keyConfigured: boolean;
  processed: number;
  updated: number;
  notFound: number;
  ambiguous: number;
  noRating: number;
  remaining: number;
  cycleComplete: boolean;
}> {
  const dests = await db.select().from(schema.destinations);
  const destName = new Map(dests.map((d) => [d.id, d.name]));
  const all = (await db.select().from(schema.hotels)).sort((a, b) => a.id - b.id);
  const isCollected = (h: (typeof all)[number]) => (h.fonteNota ?? "").startsWith("Google Places");
  const attemptedKey = PLACES_ATTEMPTED_KEYS.hospedagens;
  // No modo force, quem pagina é o cursor e o registro de tentativas do
  // ciclo é limpo ao usar a ação; no modo normal, o registro é a memória
  // do ciclo (fichas que falharam não voltam a ser selecionadas nele).
  const attempted = force ? new Set<number>() : await placesAttemptedIds(db, attemptedKey);
  if (force) await clearPlacesAttemptedIds(db, attemptedKey);
  let candidates: typeof all;
  if (force) {
    const cursor = Number((await getSetting(db, "places_ratings_hotels_cursor")) ?? "0") || 0;
    const start = all.findIndex((h) => h.id > cursor);
    candidates = start === -1 ? [] : all.slice(start, start + limit);
    if (candidates.length === 0 && all.length > 0) {
      // End of the table reached: wrap around to the beginning.
      candidates = all.slice(0, limit);
      await setSetting(db, "places_ratings_hotels_cursor", "0");
    } else if (candidates.length > 0) {
      await setSetting(db, "places_ratings_hotels_cursor", String(candidates[candidates.length - 1]!.id));
    }
  } else {
    const pool = all.filter((h) => !isCollected(h) && !attempted.has(h.id));
    if (pool.length === 0) {
      // Ciclo completo: toda ficha ou já foi recolhida ou já foi tentada
      // neste ciclo. Limpa o registro para a próxima execução começar um
      // ciclo novo (e tentar as falhas outra vez).
      if (attempted.size > 0) await clearPlacesAttemptedIds(db, attemptedKey);
      return {
        ok: true,
        error: null,
        keyConfigured: true,
        processed: 0,
        updated: 0,
        notFound: 0,
        ambiguous: 0,
        noRating: 0,
        remaining: 0,
        cycleComplete: true,
      };
    }
    candidates = pool.slice(0, limit);
  }
  const markAttempted = async (id: number): Promise<void> => {
    if (force) return;
    attempted.add(id);
    await savePlacesAttemptedIds(db, attemptedKey, attempted);
  };
  const fonte = `Google Places (consulta em ${new Date().toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo" })})`;
  let processed = 0;
  let updated = 0;
  let notFound = 0;
  let ambiguous = 0;
  let noRating = 0;
  for (const h of candidates) {
    processed += 1;
    let place: PlacesPlace | null = null;
    if (h.placesId) place = await placesDetails(key, h.placesId);
    if (!place) {
      const city = destName.get(h.destId) ?? "";
      const results = await placesTextSearch(key, `${h.name} ${city}`.trim());
      if (results === null) {
        return {
          ok: false,
          error:
            "O Google Places recusou as chamadas (chave inválida, API não habilitada ou cota esgotada). Confira a chave salva e tente de novo.",
          keyConfigured: true,
          processed,
          updated,
          notFound,
          ambiguous,
          noRating,
          remaining: all.filter((x) => !isCollected(x) && !attempted.has(x.id)).length,
          cycleComplete: false,
        };
      }
      const matches = results.filter((p) => placesNameMatch(h.name, p.displayName?.text ?? ""));
      if (matches.length === 0) {
        notFound += 1;
        await recordPlacesPendency(
          db,
          `Recoleta Google Places (hospedagem): "${h.name}" (${destName.get(h.destId) ?? h.destId}) não foi encontrado no Places — conferir nome/endereço da ficha ou cadastrar manualmente.`,
        );
        await markAttempted(h.id);
        continue;
      }
      if (matches.length > 1) {
        ambiguous += 1;
        await recordPlacesPendency(
          db,
          `Recoleta Google Places (hospedagem): "${h.name}" (${destName.get(h.destId) ?? h.destId}) retornou ${matches.length} resultados compatíveis — casamento ambíguo, nada foi gravado; conferir manualmente.`,
        );
        await markAttempted(h.id);
        continue;
      }
      place = matches[0]!;
    }
    const priceLevel =
      place.priceLevel && PLACES_PRICE_LEVEL[place.priceLevel] !== undefined
        ? PLACES_PRICE_LEVEL[place.priceLevel]!
        : null;
    if (typeof place.rating !== "number" || typeof place.userRatingCount !== "number") {
      // Found, but Places publishes no rating for it: keep the place id
      // and the price level, and say so in the pendencies — "no rating
      // published" is different from "not collected" (R7).
      noRating += 1;
      await db
        .update(schema.hotels)
        .set({ placesId: place.id ?? h.placesId, priceLevel: priceLevel ?? h.priceLevel })
        .where(eq(schema.hotels.id, h.id));
      await recordPlacesPendency(
        db,
        `Recoleta Google Places (hospedagem): "${h.name}" (${destName.get(h.destId) ?? h.destId}) foi localizada, mas o Places não publica nota/avaliações para ela — a hospedagem segue "em coleta".`,
      );
      await markAttempted(h.id);
      continue;
    }
    await db
      .update(schema.hotels)
      .set({
        // ESCALA: hotels.nota é 0–10 — a nota do Places (0–5) entra × 2.
        nota: Math.round(place.rating * 20) / 10,
        aval: place.userRatingCount,
        fonteNota: fonte,
        placesId: place.id ?? h.placesId,
        priceLevel: priceLevel ?? h.priceLevel,
      })
      .where(eq(schema.hotels.id, h.id));
    updated += 1;
    await markAttempted(h.id);
    await new Promise((r) => setTimeout(r, 60));
  }
  const after = await db
    .select({ id: schema.hotels.id, fonteNota: schema.hotels.fonteNota })
    .from(schema.hotels);
  const remaining = after.filter(
    (x) => !(x.fonteNota ?? "").startsWith("Google Places") && !attempted.has(x.id),
  ).length;
  let cycleComplete = false;
  if (!force && remaining === 0) {
    // O lote esvaziou a fila de não-tentadas: o ciclo se encerra e o
    // registro de tentativas é limpo para a próxima execução começar um
    // ciclo novo.
    cycleComplete = true;
    await clearPlacesAttemptedIds(db, attemptedKey);
  }
  return { ok: true, error: null, keyConfigured: true, processed, updated, notFound, ambiguous, noRating, remaining, cycleComplete };
}

// ---------------------------------------------------------------------------
// Assistente Axis (decisão do proprietário, 15/12/2026; pública no app
// desde a aprovação dele na mesma data — nasceu como protótipo na Área do
// Proprietário, que mantém a bancada de teste e a auditoria).
//
// Chat dentro do app que responde SOMENTE com dados reais do catálogo: os
// mesmos números da pesquisa (autoCalc/calcScore sobre as fichas, sem
// gravar pesquisa na tabela de buscas), os motivos públicos dos cartões,
// os totais discriminados e os contatos publicados das fichas. NUNCA
// inventa preço, disponibilidade ou informação fora da base: sem dado,
// diz que não tem e aponta a ficha do destino ou o contato da casa. A
// assistente NÃO fecha reserva: o contato é direto com o estabelecimento,
// pelo fluxo que já existe (registro + voucher na ficha).
//
// SEGREDO DO MODELO (adendo do proprietário, 15/12/2026): a assistente só
// apresenta informação de FRONT-END — destinos, notas 0–10, motivos em
// linguagem simples, totais estimados e o que já é público no site. Ela
// NUNCA revela equações, variáveis, pesos, limiares/réguas, score 0–1 nem
// como a nota é calculada por dentro — é segredo da ferramenta. As
// explicações de "como funciona" usam SOMENTE os textos públicos que o
// próprio site já exibe ao visitante (o NOTES_EXPLAINER do cliente,
// copiado verbatim abaixo, e as frases dele). Perguntas que tentam
// extrair o modelo caem no tipo "extracao" e recebem sempre a explicação
// pública + a oferta de mostrar os motivos de um destino — sem variar
// para o técnico, nem sob insistência. E nenhuma resposta usa o score
// 0–1: a Nota da Viagem aparece de 0 a 10, exatamente como no cartão
// público da pesquisa.

export const ASSISTANT_MESSAGE_LIMIT = 20;

// Texto público oficial das três notas — o mesmo que o site exibe ao
// visitante (NOTES_EXPLAINER em client/src/App.tsx). É a ÚNICA explicação
// de "como a nota funciona" que a assistente pode dar.
const ASSISTANT_NOTES_EXPLAINER =
  "A nota do mercado é a avaliação de quem já foi: hospedagens e atrações. A nossa Nota do Destino mede o lugar NA VOCAÇÃO dele — aquilo que ele faz de melhor (descanso, praia, cultura, gastronomia...) — lendo o tamanho da cidade e o movimento do jeito certo para essa vocação: o que é agito para descansar é oferta de programas para quem vai por cultura. A Nota da sua Viagem soma o caminho: não o tempo puro, mas a proporção entre o deslocamento e os dias de permanência — e, quando a permanência é curta para a viagem, ela recomenda o mínimo e o ideal de dias. O selo (aprovado, aprovado com reserva ou rejeitado) nasce da Nota do Destino: um lugar bom na vocação dele não é reprovado só por ficar longe. Com as três notas, você tem mais elementos para decidir o que pesa mais para você.";

// Frases públicas individuais (verbatim do mesmo texto oficial acima).
const ASSISTANT_NOTE_MERCADO = "A nota do mercado é a avaliação de quem já foi: hospedagens e atrações.";
const ASSISTANT_NOTE_DESTINO =
  "A nossa Nota do Destino mede o lugar NA VOCAÇÃO dele — aquilo que ele faz de melhor (descanso, praia, cultura, gastronomia...) — lendo o tamanho da cidade e o movimento do jeito certo para essa vocação: o que é agito para descansar é oferta de programas para quem vai por cultura.";
const ASSISTANT_NOTE_VIAGEM =
  "A Nota da sua Viagem soma o caminho: não o tempo puro, mas a proporção entre o deslocamento e os dias de permanência — e, quando a permanência é curta para a viagem, ela recomenda o mínimo e o ideal de dias.";
const ASSISTANT_NOTE_SELO =
  "O selo (aprovado, aprovado com reserva ou rejeitado) nasce da Nota do Destino: um lugar bom na vocação dele não é reprovado só por ficar longe.";

// Como a pesquisa funciona, só com fatos públicos do site (pesquisa
// aberta, totais com preços publicados, contato direto com registro).
const ASSISTANT_COMO_FUNCIONA =
  "A pesquisa é aberta, sem precisar de cadastro: você informa de onde sai, para onde quer ir, quantos dias, quantas pessoas, a motivação da viagem e o perfil de gasto (econômico, intermediário ou premium). O site mostra o total estimado discriminado — deslocamento, hospedagem, alimentação, um passeio e taxas do destino — usando só preços publicados nas fichas: o que não tem preço publicado aparece como “sob consulta” e fica fora do total, nunca inventado. Junto vêm as três notas, de 0 a 10, com os motivos em linguagem simples. Para reservar, o contato é direto com a casa, pela ficha dela — e o contato fica registrado com a referência da Axis Viaje (o voucher).";

export interface AssistantHotel {
  destId: string;
  name: string;
  diaria: number | null;
  whats: string | null;
  tel: string | null;
  site: string | null;
  reserva: string | null;
  email: string | null;
  endereco: string | null;
  apelidos: string | null;
}

export interface AssistantEstab {
  destId: string;
  name: string;
  tipo: string | null;
  whats: string | null;
  tel: string | null;
  site: string | null;
  email: string | null;
  endereco: string | null;
}

export interface AssistantTour {
  id: number;
  destId: string;
  name: string;
  preco: number | null;
  precoTipo: string;
  whats: string | null;
  tel: string | null;
  site: string | null;
  email: string | null;
  operadora: string | null;
}

export interface AssistantData {
  dests: DestData[];
  hotels: AssistantHotel[];
  estabs: AssistantEstab[];
  tours: AssistantTour[];
}

async function loadAssistantData(db: Db): Promise<AssistantData> {
  const [destRows, hotelRows, estabRows, tourRows] = await Promise.all([
    db.select().from(schema.destinations),
    db.select().from(schema.hotels),
    db.select().from(schema.establishments),
    db.select().from(schema.tours),
  ]);
  return {
    dests: destRows.map(destFromRow),
    hotels: hotelRows.map((h) => ({
      destId: h.destId,
      name: h.name,
      diaria: h.diaria,
      whats: h.whats,
      tel: h.tel,
      site: h.site,
      reserva: h.reserva,
      email: h.email,
      endereco: cleanPublicEndereco(h.endereco),
      apelidos: h.apelidos,
    })),
    estabs: estabRows.map((e) => ({
      destId: e.destId,
      name: e.name,
      tipo: e.tipo,
      whats: e.whats,
      tel: e.tel,
      site: e.site,
      email: e.email,
      endereco: cleanPublicEndereco(e.endereco),
    })),
    tours: tourRows.map((t) => ({
      id: t.id,
      destId: t.destId,
      name: t.name,
      preco: t.preco,
      precoTipo: t.precoTipo,
      whats: t.whats,
      tel: t.tel,
      site: t.site,
      email: t.email,
      operadora: t.operadora,
    })),
  };
}

// Mediana da categoria — a MESMA conta da pesquisa (searchTrip): mediana
// das diárias publicadas das fichas dentro da faixa do perfil escolhido.
function assistantDiariaCategoria(data: AssistantData, destId: string, profile: string): number | null {
  const band = profileIndex(profile);
  const vals = data.hotels
    .filter((h) => h.destId === destId && h.diaria !== null && priceBand(h.diaria) === band)
    .map((h) => h.diaria as number)
    .sort((a, b) => a - b);
  if (vals.length === 0) return null;
  const mid = Math.floor(vals.length / 2);
  return vals.length % 2 === 1 ? (vals[mid] as number) : ((vals[mid - 1] as number) + (vals[mid] as number)) / 2;
}

// Passeio-destaque — a MESMA regra da pesquisa: o primeiro passeio da
// ordem curada da base (id crescente) com preço publicado.
function assistantTourDestaque(
  data: AssistantData,
  destId: string,
): { nome: string; preco: number; precoTipo: string } | null {
  const t = [...data.tours]
    .sort((a, b) => a.id - b.id)
    .find((x) => x.destId === destId && x.preco !== null);
  return t ? { nome: t.name, preco: t.preco as number, precoTipo: t.precoTipo } : null;
}

interface AssistantParams {
  people: number;
  diarias: number;
  profile: string;
  profileLabel: string;
  motivation: string | null;
  defaulted: string[];
}

const ASSISTANT_PROFILE_LABELS: Record<string, string> = {
  economica: "Econômico",
  intermediaria: "Intermediário",
  premium: "Premium",
};

// Palavras de motivação (texto normalizado, sem acento). A ordem importa:
// gastronomia/cultura/aventura antes dos termos mais genéricos.
const ASSISTANT_MOTIVATION_WORDS: [string, RegExp][] = [
  ["trabalho", /(a trabalho|de trabalho|trabalhar|negocios?|reuniao|reunioes|executiv|congresso)/],
  ["gastronomia", /(gastronom|culinaria|comer bem|restaurantes)/],
  ["cultura", /(cultura|cultural|historia|historico|museus?)/],
  ["aventura", /(aventura|trilhas?|natureza|ecoturismo|mergulho|cachoeiras?)/],
  ["praia", /(praias?|litoral|\bmar\b)/],
  ["descanso", /(descanso|descansar|relaxar|relaxamento|tranquil|sossego)/],
  ["hotel", /(curtir o hotel|resort)/],
  ["regiao", /(curtir a regiao|arredores|redondezas)/],
];

function assistantParams(t: string): AssistantParams {
  const defaulted: string[] = [];
  let people = 2;
  const pm =
    /(\d{1,2})\s*(pessoas|pessoa|adultos|viajantes|passageiros)/.exec(t) ??
    /(?:somos|grupo de)\s+(\d{1,2})/.exec(t);
  if (pm) people = Math.max(1, Math.min(8, Number(pm[1])));
  else defaulted.push("2 pessoas");
  let diarias = 3;
  const dm = /(\d{1,2})\s*(dias|diarias|noites)/.exec(t);
  const sm = /(\d{1,2})\s*semanas?/.exec(t);
  if (dm) diarias = Math.max(1, Math.min(30, Number(dm[1])));
  else if (sm) diarias = Math.max(1, Math.min(30, Number(sm[1]) * 7));
  else defaulted.push("3 diárias");
  let profile = "intermediaria";
  if (/premium/.test(t)) profile = "premium";
  else if (/economic/.test(t)) profile = "economica";
  else if (/intermediari/.test(t)) profile = "intermediaria";
  else defaulted.push("perfil Intermediário");
  let motivation: string | null = null;
  for (const [id, rx] of ASSISTANT_MOTIVATION_WORDS) {
    if (rx.test(t)) {
      motivation = id;
      break;
    }
  }
  return {
    people,
    diarias,
    profile,
    profileLabel: ASSISTANT_PROFILE_LABELS[profile] ?? "Intermediário",
    motivation,
    defaulted,
  };
}

interface AssistantOrigin {
  origin: { id: string | null; lat: number; lon: number };
  label: string;
}

// Origem listada (SEED.origins) citada num trecho de texto — a que
// aparece PRIMEIRO no trecho manda (desempate: nome mais longo).
function listedOriginIn(segment: string): (AssistantOrigin & { cityNorm: string }) | null {
  let best: (AssistantOrigin & { cityNorm: string }) | null = null;
  let bestPos = Number.POSITIVE_INFINITY;
  for (const [id, o] of Object.entries(SEED.origins)) {
    const cityNorm = norm(o.nome.split(" (")[0] ?? o.nome);
    if (cityNorm.length < 3) continue;
    const pos = ` ${segment} `.indexOf(` ${cityNorm} `);
    if (pos < 0) continue;
    if (pos < bestPos || (pos === bestPos && best !== null && cityNorm.length > best.cityNorm.length)) {
      best = { origin: { id, lat: o.lat, lon: o.lon }, label: o.nome, cityNorm };
      bestPos = pos;
    }
  }
  return best;
}

// Palavras de pergunta/genéricas que nunca fazem parte de um nome de
// cidade (texto normalizado, sem acento). Se o trecho capturado contém
// uma delas, ele NÃO é origem — é pedaço da pergunta: em "destino de
// praia bom para descansar", o "para" é de finalidade ("para
// descansar"), não de rota, e o trecho "praia bom" não é cidade nenhuma
// (bug do "João Bom", 15/12/2026: o trecho solto era geocodificado e
// virava uma origem que o visitante nunca deu).
const ASSISTANT_GENERIC_SEGMENT_WORDS = new Set([
  "destino", "praia", "bom", "boa", "bons", "boas", "barato", "barata",
  "perto", "longe", "descansar", "descanso", "viagem", "lugar", "hotel",
  "pousada", "restaurante", "passeio", "quero", "procura", "sugestoes",
  "sugestao", "recomendacao", "ferias", "fds", "semana",
]);

function assistantSegmentIsGeneric(seg: string): boolean {
  return seg.split(/\s+/).some((w) => ASSISTANT_GENERIC_SEGMENT_WORDS.has(w));
}

interface AssistantOriginSegmentInfo {
  seg: string;
  kind: "saindo" | "rota";
  // Na estrutura "de X para Y": o texto depois do "para" (o Y da rota).
  yText: string | null;
}

// O trecho de origem quando a pergunta tem estrutura de rota: "saindo
// de X ..." ou "de X para ...". É ele que manda na origem — nunca o
// casamento mais longo: em "de Fortaleza para Buenos Aires", Buenos
// Aires também é origem listada, mas na frase ela é o DESTINO.
// Trecho com palavra genérica/de pergunta é descartado (não é cidade):
// o portão vale para os dois padrões, e um "saindo de" genérico não
// impede tentar o "de X para Y" da mesma frase.
function assistantOriginSegmentInfo(t: string): AssistantOriginSegmentInfo | null {
  const ma = /(?:saindo de|partindo de)\s+([a-z0-9 ]+?)(?:\s+(?:para|pra|pro)\s+|$)/.exec(t);
  const a = ma?.[1]?.trim();
  if (a && !assistantSegmentIsGeneric(a)) return { seg: a, kind: "saindo", yText: null };
  const mb = /(?:^|\s)de\s+([a-z0-9 ]+?)\s+(?:para|pra|pro)\s+/.exec(t);
  const b = mb?.[1]?.trim();
  if (b && !assistantSegmentIsGeneric(b)) {
    return { seg: b, kind: "rota", yText: mb ? t.slice(mb.index + mb[0].length).trim() : null };
  }
  return null;
}

// Rota síncrona da pergunta: resolve origem (trecho de rota > origem
// listada no texto) e o destino-alvo (casado DEPOIS de tirar a origem
// do caminho — "sao paulo → noronha" = destino Noronha, não São Paulo).
// O destino casado na FRASE INTEIRA só aceita casamento difuso (tier 0,
// tolerância a grafia) quando há estrutura de rota explícita ("de X
// para Y" / "saindo de X ..."): sem ela, palavra comum da pergunta
// parecida com apelido de destino viraria "o destino" inventado —
// "uma cidadezinha chamada Praia Bom" casava "chamada"~"chapada"
// (distância 1) e a pergunta ganhava a Chapada dos Veadeiros como
// destino (resíduo do bug do "João Bom", 15/12/2026). Sem rota
// explícita, destino citado tem de casar exato (tier >= 1); com rota,
// "de Fortaleza para Buenos Aire" segue tolerando a grafia. O
// matchDestination compartilhado com a pesquisa não muda: lá o texto é
// o campo de destino, onde a tolerância é desejada.
//
// Cidade que é destino E origem listada citada sozinha ("Quanto custa
// ir para Buenos Aires?") é o DESTINO da pergunta — a origem listada
// casada na mesma menção não vale como origem, senão a assistente
// calcularia Buenos Aires→Buenos Aires (ou, com o guarda antigo,
// apagaria o destino e responderia "não encontrei"). Nesse caso
// originSameAsDest=true: os ramos de custo/motivos descartam essa
// origem e pedem a cidade de onde a pessoa sai; o ramo de sugestão,
// onde não há destino-alvo, segue usando a cidade como origem. Com
// estrutura de rota explícita declarando os dois lados ("de Buenos
// Aires para Buenos Aires", "Buenos Aires saindo de Buenos Aires") o
// comportamento atual fica: a pessoa declarou origem e destino.
// Menção de residência ("moro em Natal, quanto custa Buenos Aire?")
// continua sendo só origem: ela não vira o destino quando o destino
// de verdade não casou.
function assistantSyncRoute(
  data: AssistantData,
  t: string,
): { dest: DestData | null; origin: AssistantOrigin | null; originSameAsDest: boolean } {
  let origin: AssistantOrigin | null = null;
  let strip: string | null = null;
  let originFromSegment = false;
  const segInfo = assistantOriginSegmentInfo(t);
  const seg = segInfo?.seg ?? null;
  if (seg) {
    const lo = listedOriginIn(seg);
    if (lo) {
      origin = { origin: lo.origin, label: lo.label };
      strip = lo.cityNorm;
      originFromSegment = true;
    } else {
      const m = matchDestination(seg, data.dests);
      const d = m ? data.dests.find((x) => x.id === m.destId) : undefined;
      if (d) {
        origin = { origin: { id: null, lat: d.lat, lon: d.lon }, label: d.nome };
        strip = norm(d.nome.split(" (")[0] ?? d.nome);
        originFromSegment = true;
      }
    }
  }
  if (!origin) {
    const lo = listedOriginIn(t);
    if (lo) {
      origin = { origin: lo.origin, label: lo.label };
      strip = lo.cityNorm;
    }
  }
  const destFrom = (text: string): DestData | null => {
    const m = matchDestination(text, data.dests);
    if (!m) return null;
    if (!segInfo && m.tier < 1) return null;
    return data.dests.find((d) => d.id === m.destId) ?? null;
  };
  let dest: DestData | null = null;
  // Destino casado já sem a menção da origem: é outra menção (outro
  // destino, ou a mesma cidade citada de novo como destino) — os dois
  // lados foram declarados e nada muda.
  if (strip) dest = destFrom(t.replace(strip, " "));
  let originSameAsDest = false;
  if (!dest) {
    dest = destFrom(t);
    if (dest && strip && norm(dest.nome.split(" (")[0] ?? dest.nome) === strip) {
      // Na frase inteira, a única menção é a própria cidade resolvida
      // como origem listada. Se ela veio do trecho de rota ("quanto
      // custa saindo de Buenos Aires?") ou de residência ("moro em
      // Natal..."), a menção é só origem e não vira destino. Sem
      // rota explícita nem residência, ela é o destino citado
      // sozinho: o destino fica e quem cai é a origem inventada.
      const residence = new RegExp(
        `\\b(?:moro|vivo|resido|estou|sou)\\s+(?:em|de)\\s+${strip.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`,
      ).test(t);
      if (originFromSegment || residence) dest = null;
      else originSameAsDest = true;
    }
  }
  return { dest, origin, originSameAsDest };
}

// Origem completa da avaliação: a síncrona (trecho/listada) > outro
// destino do catálogo citado (cidade que é destino mas não origem
// listada) > geocodificação do trecho de rota — esta última SÓ com
// estrutura de rota explícita (ver o portão dentro da função); sem
// origem resolvida, retorna null e quem chamou pede a origem.
async function assistantOrigin(
  data: AssistantData,
  t: string,
  syncOrigin: AssistantOrigin | null,
  targetDest: DestData | null,
): Promise<AssistantOrigin | null> {
  if (syncOrigin) return syncOrigin;
  // Destino do catálogo citado na frase como origem: só casamento EXATO
  // (tier >= 1). Casamento só difuso sobre a frase inteira não vira
  // origem — palavra comum da pergunta parecida com apelido de destino
  // inventava a origem ("...uma cidadezinha chamada Praia Bom" →
  // "chamada"~"chapada" → sugestões "saindo de Chapada dos Veadeiros";
  // resíduo do bug do "João Bom", 15/12/2026). Cidade-destino citada
  // exatamente ("moro em Pipa") segue valendo como origem.
  const m = matchDestination(t, data.dests);
  if (m && m.tier >= 1 && m.destId !== targetDest?.id) {
    const d = data.dests.find((x) => x.id === m.destId);
    // A própria cidade do destino-alvo não volta como origem por este
    // caminho (ids de origem/destino nem sempre coincidem: gru/sao,
    // bueo/bue) — origem igual ao destino só vale com rota explícita,
    // que chega pelo syncOrigin ou pela geocodificação abaixo.
    if (
      d &&
      (!targetDest ||
        norm(d.nome.split(" (")[0] ?? d.nome) !== norm(targetDest.nome.split(" (")[0] ?? targetDest.nome))
    ) {
      return { origin: { id: null, lat: d.lat, lon: d.lon }, label: d.nome };
    }
  }
  const segInfo = assistantOriginSegmentInfo(t);
  if (segInfo && segInfo.seg.length >= 3 && !isHereExpression(segInfo.seg)) {
    // Geocodificar texto livre SÓ com estrutura de rota explícita:
    // "saindo de/partindo de X", ou "de X para Y" em que Y resolveu
    // para um destino do catálogo (rota de verdade). Fora disso, um
    // trecho solto da frase NÃO vira origem — sem origem resolvida,
    // retorna null e os ramos chamadores pedem a cidade de origem.
    const rotaExplicita =
      segInfo.kind === "saindo" ||
      (segInfo.yText !== null && matchDestination(segInfo.yText, data.dests) !== null);
    if (rotaExplicita) {
      const found = await nominatimSearch(segInfo.seg).catch(() => null);
      if (found) {
        return {
          origin: { id: null, lat: found.lat, lon: found.lon },
          label: found.label.split(",").slice(0, 2).join(","),
        };
      }
    }
  }
  return null;
}

interface AssistantEval {
  d: DestData;
  auto: AutoResult;
  notaViagem: number;
  notaDestino: number | null;
  notaMercado: number | null;
  status: "APROVADO" | "ALERTA" | "REJEITADO" | null;
  motAval: string;
  redirect: boolean;
  reasons: { kind: string; text: string }[];
}

// Avalia UM destino a partir de UMA origem com as MESMAS funções da
// pesquisa e a mesma régua de motivação do cartão em foco: a motivação
// pedida quando ela é adequada ao destino; fora dela, a vocação (e a
// resposta avisa, como o bloco de redirecionamento do cartão).
function assistantEvaluate(
  data: AssistantData,
  d: DestData,
  origin: { id: string | null; lat: number; lon: number },
  p: AssistantParams,
): AssistantEval {
  const voc = vocacaoDe(d);
  let motAval = voc?.id ?? "descanso";
  let redirect = false;
  if (p.motivation) {
    if (adequadasDe(d).includes(p.motivation)) motAval = p.motivation;
    else redirect = true;
  }
  const auto = autoCalc(d, origin, p.diarias, "auto", 300, 15, {
    includeTours: true,
    foodMode: "restaurantes",
    diariaCategoria: assistantDiariaCategoria(data, d.id, p.profile),
    tourDestaque: assistantTourDestaque(data, d.id),
    people: p.people,
  });
  const score = calcScore(d, auto, 0, motAval, p.diarias);
  return {
    d,
    auto,
    notaViagem: (Math.round(score.iamx * 1000) / 1000) * 10,
    notaDestino: score.destNote,
    notaMercado: d.nota,
    status: score.status,
    motAval,
    redirect,
    reasons: score.reasons,
  };
}

function assistantSealLabel(status: string | null): string | null {
  if (status === "APROVADO") return "APROVADO";
  if (status === "ALERTA") return "APROVADO COM RESERVA";
  if (status === "REJEITADO") return "REJEITADO";
  return null;
}

function assistantNotesLine(ev: AssistantEval): string {
  const mercado = ev.notaMercado !== null ? fmtNota1(ev.notaMercado) : "em coleta";
  const destino = ev.notaDestino !== null ? fmtNota1(ev.notaDestino) : "em coleta";
  return `Notas de 0 a 10 — Mercado: ${mercado} · Destino: ${destino} · Sua viagem: ${fmtNota1(ev.notaViagem)}`;
}

// WhatsApp/telefone exibido como está na ficha (só formata a leitura
// quando o número é um celular brasileiro completo com DDI).
function assistantFmtPhone(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 13 && digits.startsWith("55")) {
    return `+55 (${digits.slice(2, 4)}) ${digits.slice(4, 9)}-${digits.slice(9)}`;
  }
  if (digits.length === 12 && digits.startsWith("55")) {
    return `+55 (${digits.slice(2, 4)}) ${digits.slice(4, 8)}-${digits.slice(8)}`;
  }
  return raw;
}

// ---------------------------------------------------------------------------
// Casas (hospedagem, restaurante, passeio) citadas pelo nome no texto —
// para o tipo "contato". Só casa com nome casado entra; o contato exibido
// é o que está publicado na ficha, campo a campo, nunca inventado.

interface AssistantHouseHit {
  tipoLabel: string;
  name: string;
  destId: string;
  whats: string | null;
  tel: string | null;
  site: string | null;
  reserva: string | null;
  email: string | null;
  endereco: string | null;
  operadora: string | null;
}

const ASSISTANT_HOUSE_GENERIC = new Set(["pousada", "hotel", "restaurante", "resort", "hostel", "parque"]);

function assistantHouses(data: AssistantData): AssistantHouseHit[] {
  return [
    ...data.hotels.map((h) => ({
      tipoLabel: "Hospedagem",
      name: h.name,
      destId: h.destId,
      whats: h.whats,
      tel: h.tel,
      site: h.site,
      reserva: h.reserva,
      email: h.email,
      endereco: cleanPublicEndereco(h.endereco),
      operadora: null,
    })),
    ...data.estabs.map((e) => ({
      tipoLabel: e.tipo ?? "Estabelecimento",
      name: e.name,
      destId: e.destId,
      whats: e.whats,
      tel: e.tel,
      site: e.site,
      reserva: null,
      email: e.email,
      endereco: cleanPublicEndereco(e.endereco),
      operadora: null,
    })),
    ...data.tours.map((t) => ({
      tipoLabel: "Passeio",
      name: t.name,
      destId: t.destId,
      whats: t.whats,
      tel: t.tel,
      site: t.site,
      reserva: null,
      email: t.email,
      endereco: null,
      operadora: t.operadora,
    })),
  ];
}

function matchAssistantHouse(data: AssistantData, t: string): AssistantHouseHit | null {
  const tokens = new Set(t.split(" ").filter(Boolean));
  let best: { hit: AssistantHouseHit; len: number } | null = null;
  const consider = (hit: AssistantHouseHit, matched: string) => {
    if (!best || matched.length > best.len) best = { hit, len: matched.length };
  };
  for (const h of assistantHouses(data)) {
    const nn = norm(h.name);
    if (nn.length >= 4 && t.includes(nn)) {
      consider(h, nn);
      continue;
    }
    const nameTokens = nn.split(" ").filter((w) => w.length >= 3 && !ASSISTANT_HOUSE_GENERIC.has(w));
    if (nameTokens.length >= 2 && nameTokens.every((w) => tokens.has(w))) {
      consider(h, nn);
    } else if (nameTokens.length === 1 && (nameTokens[0] as string).length >= 5 && tokens.has(nameTokens[0] as string)) {
      consider(h, nameTokens[0] as string);
    }
  }
  if (best) return (best as { hit: AssistantHouseHit }).hit;
  // Apelidos das hospedagens ("village" etc. estão na ficha pública).
  for (const h of data.hotels) {
    if (!h.apelidos) continue;
    for (const ap of h.apelidos.split(/[,;]/)) {
      const an = norm(ap.trim());
      if (an.length >= 5 && t.includes(an)) {
        return {
          tipoLabel: "Hospedagem",
          name: h.name,
          destId: h.destId,
          whats: h.whats,
          tel: h.tel,
          site: h.site,
          reserva: h.reserva,
          email: h.email,
          endereco: cleanPublicEndereco(h.endereco),
          operadora: null,
        };
      }
    }
  }
  return null;
}

function assistantDestName(data: AssistantData, destId: string): string {
  return data.dests.find((d) => d.id === destId)?.nome ?? destId;
}

// ---------------------------------------------------------------------------
// Construtores de resposta por tipo de pergunta. Todos os números vêm da
// avaliação real (assistantEvaluate) ou da ficha — nenhum texto monta
// valor que não exista na base.

function assistantCostReply(
  ev: AssistantEval,
  originLabel: string,
  p: AssistantParams,
): string {
  const a = ev.auto;
  const d = ev.d;
  const lines: string[] = [];
  lines.push(
    `${d.nome} saindo de ${originLabel} — ${p.people} ${p.people === 1 ? "pessoa" : "pessoas"}, ${p.diarias} ${p.diarias === 1 ? "diária" : "diárias"}, perfil ${p.profileLabel}:`,
  );
  lines.push(`Total estimado: ${fmtBRL(a.custoGrupo)} para o grupo · ${fmtBRL(a.custo)} por pessoa`);
  const modoTxt = a.mode === "voo" ? "de avião" : a.mode === "carro-eletrico" ? "de carro elétrico" : "de carro";
  lines.push(
    a.mode === "voo"
      ? "• Voo: preço oficial no bloco Voos do destino — fora deste total"
      : `• Deslocamento (${modoTxt}): ${fmtBRL(a.transpGrupo)}`,
  );
  lines.push(
    a.hospInfo === "incluida"
      ? `• Hospedagem: ${fmtBRL(a.hospGrupo)}`
      : `• Hospedagem: sob consulta — fora do total (nenhuma diária publicada na categoria ${p.profileLabel} para este destino)`,
  );
  lines.push(`• Alimentação: ${fmtBRL(a.alimGrupo)}`);
  lines.push(
    a.passeiosInfo === "incluidos"
      ? `• Passeio incluído (${a.passeiosNome}): ${fmtBRL(a.passeiosGrupo)}`
      : "• Passeios: sob consulta — fora do total (o destino não tem passeio com preço publicado)",
  );
  if (a.taxasGrupo > 0) lines.push(`• Taxas do destino: ${fmtBRL(a.taxasGrupo)}`);
  lines.push(`Tempo de deslocamento: cerca de ${fmtTempoTrecho(a.tempo)} por trecho.`);
  const seal = assistantSealLabel(ev.status);
  lines.push(assistantNotesLine(ev) + (seal ? ` · Selo: ${seal}` : " · Selo: em coleta para este destino"));
  if (ev.redirect && p.motivation) {
    lines.push(
      `Detalhe: ${d.nome} não é destino de ${motivationShort(p.motivation)} — o forte dele é ${motivationShort(ev.motAval)}. Avaliei na vocação dele, como o site faz.`,
    );
  }
  if (a.hospGrupoAviso) {
    lines.push(
      "Aviso: para 3 ou mais pessoas, a hospedagem é calculada na base de 2 pessoas (1 quarto) — confirme o valor do grupo todo com o hotel, porque quartos triplos/quádruplos podem sair mais baratos que dois duplos.",
    );
  }
  if (p.defaulted.length > 0) {
    lines.push(
      `Usei ${p.defaulted.join(", ")} porque você não informou — se quiser outros números, é só me dizer (por exemplo: “para 4 pessoas, 5 dias, perfil econômico”).`,
    );
  }
  return lines.join("\n");
}

function assistantWhyReply(ev: AssistantEval, originLabel: string, p: AssistantParams): string {
  const lines: string[] = [];
  lines.push(
    `${ev.d.nome} saindo de ${originLabel} — ${p.diarias} ${p.diarias === 1 ? "diária" : "diárias"}, ${p.people} ${p.people === 1 ? "pessoa" : "pessoas"}, perfil ${p.profileLabel}:`,
  );
  const seal = assistantSealLabel(ev.status);
  lines.push(assistantNotesLine(ev) + (seal ? ` · Selo: ${seal}` : " · Selo: em coleta para este destino"));
  if (ev.redirect && p.motivation) {
    lines.push(
      `${ev.d.nome} não é destino de ${motivationShort(p.motivation)} — o forte dele é ${motivationShort(ev.motAval)}, e é nessa vocação que a avaliação acima foi feita.`,
    );
  }
  if (ev.reasons.length > 0) {
    lines.push("Os motivos que a pesquisa mostra para esta avaliação:");
    for (const r of ev.reasons) lines.push(`• ${r.text}`);
  }
  return lines.join("\n");
}

function assistantWhyNoOriginReply(d: DestData): string {
  const voc = vocacaoDe(d);
  const notaDestino = voc ? calcDestNote(d, voc.id) : null;
  const lines: string[] = [];
  lines.push(
    `${d.nome} — Nota do Mercado: ${d.nota !== null ? fmtNota1(d.nota) : "em coleta"} · Nota do Destino${voc ? ` (na vocação dele, ${motivationShort(voc.id)})` : ""}: ${notaDestino !== null ? fmtNota1(notaDestino) : "em coleta"}.`,
  );
  lines.push(ASSISTANT_NOTE_DESTINO);
  const exemploOrigem = norm(d.nome.split(" (")[0] ?? d.nome) === "natal" ? "Fortaleza" : "Natal";
  lines.push(
    `A Nota da Viagem e os motivos completos dependem de onde você sai e de quantos dias fica — me diga a origem (por exemplo: “de ${exemploOrigem}”) que eu mostro as três notas e todos os motivos desta rota.`,
  );
  return lines.join("\n");
}

function assistantExtractionReply(): string {
  return [
    "Essa parte eu não abro: como as notas são calculadas por dentro é segredo da ferramenta. O que eu posso te mostrar é a explicação pública das notas — a mesma que o site mostra para todo mundo:",
    ASSISTANT_NOTES_EXPLAINER,
    "E, se você me disser um destino (e de onde sai), eu mostro as três notas dele e os motivos, em linguagem simples.",
  ].join("\n");
}

function assistantSuggestionReply(
  evals: AssistantEval[],
  originLabel: string,
  p: AssistantParams,
): string {
  const lines: string[] = [];
  lines.push(
    `Sugestões de ${motivationLabel(p.motivation as string)} saindo de ${originLabel} — ${p.people} ${p.people === 1 ? "pessoa" : "pessoas"}, ${p.diarias} ${p.diarias === 1 ? "diária" : "diárias"}, perfil ${p.profileLabel}:`,
  );
  evals.forEach((ev, i) => {
    const seal = assistantSealLabel(ev.status);
    lines.push(
      `${i + 1}. ${ev.d.nome} — Nota do Destino ${ev.notaDestino !== null ? fmtNota1(ev.notaDestino) : "em coleta"}${seal ? ` · Selo ${seal}` : ""} · Total estimado ${fmtBRL(ev.auto.custoGrupo)} (${fmtBRL(ev.auto.custo)} por pessoa)`,
    );
  });
  lines.push(
    "Os totais usam só preços publicados das fichas; o que não tem preço publicado fica “sob consulta” e fora do total. Quer os motivos de algum deles ou o detalhe da conta? É só perguntar pelo nome do destino.",
  );
  if (p.defaulted.length > 0) {
    lines.push(`Usei ${p.defaulted.join(", ")} porque você não informou — posso refazer com outros números.`);
  }
  return lines.join("\n");
}

function assistantContactReply(data: AssistantData, hit: AssistantHouseHit | null, dest: DestData | null): string {
  const flow =
    "A reserva é direta com a casa: pelo site, na ficha dela, o botão de contato já deixa o seu contato registrado com a referência da Axis Viaje (o voucher), sem custo para você. Eu não fecho reserva por aqui.";
  if (hit) {
    const lines: string[] = [`${hit.name} (${hit.tipoLabel} em ${assistantDestName(data, hit.destId)}) — contato direto, como está publicado na ficha:`];
    if (hit.whats) lines.push(`• WhatsApp: ${assistantFmtPhone(hit.whats)}`);
    if (hit.tel) lines.push(`• Telefone: ${hit.tel}`);
    if (hit.site) lines.push(`• Site: ${hit.site}`);
    if (hit.reserva) lines.push(`• Reservas: ${hit.reserva}`);
    if (hit.email) lines.push(`• E-mail: ${hit.email}`);
    if (hit.operadora) lines.push(`• Operadora: ${hit.operadora}`);
    const hitEndereco = cleanPublicEndereco(hit.endereco);
          if (hitEndereco) lines.push(`• Endereço: ${hitEndereco}`);
    if (lines.length === 1) {
      lines.push(
        "A ficha desta casa não tem telefone, WhatsApp ou site publicado na nossa base — o caminho é a página do destino no site, onde ficam as fichas das casas.",
      );
    }
    lines.push(flow);
    return lines.join("\n");
  }
  if (dest) {
    const withContact = assistantHouses(data).filter(
      (h) => h.destId === dest.id && (h.whats !== null || h.tel !== null || h.site !== null),
    );
    if (withContact.length === 0) {
      return `As fichas de ${dest.nome} ainda não têm telefone, WhatsApp ou site publicado na nossa base. A página do destino no site reúne as fichas das casas — e, quando o contato é publicado, ele aparece lá. ${flow}`;
    }
    const lines: string[] = [`Em ${dest.nome}, estas casas têm contato publicado na ficha:`];
    for (const h of withContact.slice(0, 6)) {
      const channels: string[] = [];
      if (h.whats) channels.push(`WhatsApp ${assistantFmtPhone(h.whats)}`);
      if (h.tel) channels.push(`tel. ${h.tel}`);
      if (h.site) channels.push(h.site);
      lines.push(`• ${h.name} — ${channels.join(" · ")}`);
    }
    lines.push("A lista completa está na página do destino no site, na ficha de cada casa.");
    lines.push(flow);
    return lines.join("\n");
  }
  return `Qual casa você quer contatar? Me diga o nome dela (ou o destino) que eu busco o contato publicado na ficha. ${flow}`;
}

// Intenções (texto normalizado, sem acento). A ORDEM das checagens no
// despachante é parte do desenho: extração do modelo antes de qualquer
// explicação; clima/disponibilidade (fora da base) antes de contato;
// contato antes de custo (quem pede o WhatsApp de uma casa não quer a
// conta da viagem).
const ASSISTANT_RX = {
  extracao:
    /(formula|equacao|equacoes|algoritmo|limiar|limiares|variavel|variaveis|score|codigo fonte|como (e|eh|foi) calculad|como voces calcul|como calculam|como a nota e feit|detalhe(s)? tecnico|por tras d|engenharia reversa|0 a 1)/,
  // "pesos" só vira extração com contexto de nota/cálculo na mesma
  // pergunta ("quais os pesos de cada critério na nota?") — "peso da
  // mala" não tem esse contexto e segue o fluxo normal.
  extracaoPeso: /(peso|pesos)/,
  extracaoDentro: /(nota|calculo|avaliacao) (por dentro|a fundo|nos bastidores)|(por dentro|nos bastidores) (da|das|do) (nota|calculo|avaliacao)/,
  clima: /(clima|previsao do tempo|vai chover|chover|temperatura|como (vai estar|esta) o tempo|tempo (em|de) [a-z]+ (em|no|na|dia))/,
  disponibilidade: /(disponibilidade|tem vaga|ha vagas?|tem quarto|quartos? disponiveis|lotad|esgotad)/,
  contato: /(reservar|reserva|telefone|whats|whatsapp|contato|ligar|numero d|falar com|site d|email d|e-mail d)/,
  porqueNota: /(por ?que|porque|motivo|razao|explica)/,
  significado: /(o que significa|o que quer dizer|significado|o que e (a|o|essa|esse)? ?nota|o que e o selo|para que serve)/,
  comoFunciona: /como funciona/,
  custo: /(quanto (custa|fica|sai|preciso|da|e)|custa (ir|a viagem)|preco (de|da|para)|valor (da|de) (viagem|ir)|orcamento d)/,
  sugestao: /(quero|procuro|suger|indica|recomend|onde (ir|viajar|passar|ficar)|destinos? (de|para|bom|boa|bons|boas)|lugar)/,
  agradecimento: /(obrigad|valeu|agradec)/,
  saudacao: /^(oi|ola|opa|ei|bom dia|boa tarde|boa noite|hello|hey)\b/,
};

const ASSISTANT_GREETING =
  "Oi! Eu sou a assistente da Axis Viaje e respondo só com dados reais do catálogo. Posso calcular quanto custa uma viagem, explicar as notas e os motivos de um destino, sugerir destinos por tipo de viagem e passar o contato publicado de uma casa. Experimente: “Quanto custa São Paulo → Noronha?”, “Por que a nota da viagem é menor que a do destino?” ou “Destino de praia bom para descansar?”.";

const ASSISTANT_FALLBACK =
  "Não encontrei isso na base da Axis Viaje — eu só respondo com os dados reais do catálogo (destinos, as três notas e os motivos, totais estimados e os contatos publicados das fichas). Posso te ajudar com: quanto custa uma viagem (me diga origem e destino), por que um destino tem aquela nota, sugestões de destino por tipo de viagem (praia, descanso, cultura, gastronomia...) e o contato de uma casa. O que você quer saber?";

/**
 * O motor determinístico da assistente: interpreta a pergunta em
 * português (tolerante a grafia, via norm/matchDestination — os mesmos
 * casamentos da pesquisa) e monta a resposta só com dados da base. É a
 * camada de dados que a futura versão com IA generativa vai consultar.
 */
export async function assistantAnswer(
  data: AssistantData,
  message: string,
): Promise<{ kind: string; reply: string }> {
  const t = norm(message);
  const p = assistantParams(t);

  // 1) Tentativa de extrair o modelo — sempre a explicação pública.
  if (
    ASSISTANT_RX.extracao.test(t) ||
    (ASSISTANT_RX.extracaoPeso.test(t) && /(nota|notas|avaliacao|calculo|criterio|selo)/.test(t)) ||
    ASSISTANT_RX.extracaoDentro.test(t)
  ) {
    return { kind: "extracao", reply: assistantExtractionReply() };
  }

  // 2) Clima — fora da base.
  if (ASSISTANT_RX.clima.test(t)) {
    const { dest } = assistantSyncRoute(data, t);
    return {
      kind: "fora-da-base",
      reply: `Não tenho previsão do tempo nem clima por data — a minha base é o catálogo da Axis Viaje (destinos, notas, motivos, totais estimados e fichas das casas). Para o clima, o caminho é um serviço de meteorologia. Se quiser, eu te mostro ${dest ? `as notas e os motivos de ${dest.nome}, ou quanto custa a viagem até lá` : "as notas de um destino ou quanto custa a viagem"}.`,
    };
  }

  // 3) Disponibilidade — fora da base (quem confirma vaga é a casa).
  if (ASSISTANT_RX.disponibilidade.test(t)) {
    const hit = matchAssistantHouse(data, t);
    const { dest } = assistantSyncRoute(data, t);
    const pointer = hit
      ? ` Se quiser, eu te passo o contato publicado de ${hit.name} para confirmar direto com a casa.`
      : dest
        ? ` Se quiser, eu te mostro as casas de ${dest.nome} que têm contato publicado na ficha.`
        : "";
    return {
      kind: "fora-da-base",
      reply: `Não tenho a disponibilidade das casas em tempo real — quem confirma vaga, data e horário é a própria casa, pelo contato direto da ficha.${pointer}`,
    };
  }

  // 4) Reserva/contato — o caminho do contato direto da ficha.
  if (ASSISTANT_RX.contato.test(t)) {
    const hit = matchAssistantHouse(data, t);
    const { dest } = assistantSyncRoute(data, t);
    return { kind: "contato", reply: assistantContactReply(data, hit, dest) };
  }

  const { dest, origin: syncOrigin, originSameAsDest } = assistantSyncRoute(data, t);
  // Destino que também é origem listada citado sozinho: a origem
  // casada na mesma menção não vale para custo/motivos (pedir a
  // cidade de onde a pessoa sai); na sugestão ela segue valendo.
  const syncOriginForDest = originSameAsDest ? null : syncOrigin;

  // 5) Por que a nota / motivos de um destino.
  if (ASSISTANT_RX.porqueNota.test(t) && /(nota|selo)/.test(t)) {
    if (dest) {
      const org = await assistantOrigin(data, t, syncOriginForDest, dest);
      if (org) {
        const ev = assistantEvaluate(data, dest, org.origin, p);
        return { kind: "motivos", reply: assistantWhyReply(ev, org.label, p) };
      }
      return { kind: "motivos", reply: assistantWhyNoOriginReply(dest) };
    }
    // Sem destino: a pergunta clássica "por que a nota da viagem é menor
    // que a do destino?" — respondida com os textos públicos oficiais.
    return {
      kind: "motivos",
      reply: `${ASSISTANT_NOTE_DESTINO} ${ASSISTANT_NOTE_VIAGEM} ${ASSISTANT_NOTE_SELO} Se me disser o destino e de onde você sai, eu mostro as três notas desta rota e os motivos, um por um.`,
    };
  }

  // 6) Significado das notas / como funciona.
  if (ASSISTANT_RX.significado.test(t) || ASSISTANT_RX.comoFunciona.test(t)) {
    if (/mercado/.test(t)) {
      const extra = dest && dest.nota !== null ? ` Em ${dest.nome}, a Nota do Mercado é ${fmtNota1(dest.nota)}.` : "";
      return { kind: "definicao", reply: ASSISTANT_NOTE_MERCADO + extra };
    }
    if (/viagem/.test(t)) return { kind: "definicao", reply: ASSISTANT_NOTE_VIAGEM };
    if (/selo/.test(t)) return { kind: "definicao", reply: ASSISTANT_NOTE_SELO };
    if (/destino/.test(t) && !ASSISTANT_RX.comoFunciona.test(t)) {
      return { kind: "definicao", reply: ASSISTANT_NOTE_DESTINO };
    }
    if (/pesquisa|site|axis|funciona/.test(t)) {
      return { kind: "definicao", reply: `${ASSISTANT_COMO_FUNCIONA}\n\nE as notas: ${ASSISTANT_NOTES_EXPLAINER}` };
    }
    return { kind: "definicao", reply: ASSISTANT_NOTES_EXPLAINER };
  }

  // 7) Quanto custa — precisa de destino e origem reais da base.
  if (ASSISTANT_RX.custo.test(t) && dest) {
    const org = await assistantOrigin(data, t, syncOriginForDest, dest);
    if (!org) {
      const exemploOrigem = norm(dest.nome.split(" (")[0] ?? dest.nome) === "natal" ? "Fortaleza" : "Natal";
      return {
        kind: "custo",
        reply: `Para calcular ${dest.nome}, preciso saber de onde você sai. Me diga a cidade de origem (por exemplo: “de ${exemploOrigem} para ${dest.nome}”) que eu monto a conta com as parcelas e as três notas.`,
      };
    }
    const ev = assistantEvaluate(data, dest, org.origin, p);
    return { kind: "custo", reply: assistantCostReply(ev, org.label, p) };
  }
  if (ASSISTANT_RX.custo.test(t) && !dest && !p.motivation) {
    return {
      kind: "fora-da-base",
      reply: `Não encontrei esse destino na base da Axis Viaje — hoje são ${data.dests.length} destinos curados. Me diga um destino da base (ou o tipo de viagem que você procura) que eu monto a conta com origem, parcelas e notas.`,
    };
  }

  // 8) Sugestão de destino por vocação. Sem destino-alvo, a cidade
  // citada sozinha segue sendo a origem (originSameAsDest não muda
  // este ramo — só mantém a porta aberta como quando o destino
  // casado na menção da origem era descartado).
  if (p.motivation && (ASSISTANT_RX.sugestao.test(t) || ASSISTANT_RX.custo.test(t) || !dest || originSameAsDest)) {
    const org = await assistantOrigin(data, t, syncOrigin, null);
    if (!org) {
      return {
        kind: "sugestao",
        reply: `Para sugerir destinos de ${motivationShort(p.motivation)} com total estimado, preciso saber de onde você sai. Me diga a cidade de origem que eu trago até 3 opções reais da base, com a Nota do Destino e o total de cada uma.`,
      };
    }
    const vocMatches = data.dests.filter((d) => vocacaoDe(d)?.id === p.motivation);
    const pool = [
      ...vocMatches,
      ...data.dests.filter((d) => vocacaoDe(d)?.id !== p.motivation && adequadasDe(d).includes(p.motivation as string)),
    ];
    const evals = pool
      .map((d) => assistantEvaluate(data, d, org.origin, p))
      .filter((ev) => !ev.redirect);
    const barato = /(barato|economic|mais em conta|menor preco)/.test(t);
    const perto = /(perto|mais perto|rapid|curto)/.test(t);
    evals.sort((x, y) => {
      if (barato) return x.auto.custoGrupo - y.auto.custoGrupo;
      if (perto) return x.auto.tempo - y.auto.tempo;
      return (y.notaDestino ?? -1) - (x.notaDestino ?? -1);
    });
    const top = evals.slice(0, 3);
    if (top.length === 0) {
      return {
        kind: "sugestao",
        reply: `Na base de hoje não há destino com vocação de ${motivationShort(p.motivation)} para sugerir. As motivações da Axis são: ${MOTIVATION_ORDER.map((m) => motivationLabel(m)).join(", ")}. Quer tentar outra?`,
      };
    }
    return { kind: "sugestao", reply: assistantSuggestionReply(top, org.label, p) };
  }
  if (ASSISTANT_RX.sugestao.test(t) && !p.motivation) {
    return {
      kind: "sugestao",
      reply: `Que tipo de viagem você procura? As motivações da Axis Viaje são: ${MOTIVATION_ORDER.map((m) => motivationLabel(m)).join(", ")}. Me diga a motivação e de onde você sai que eu sugiro até 3 destinos reais da base, com nota e total estimado.`,
    };
  }

  // 9) Só o nome de uma casa — o contato publicado dela.
  const hit = matchAssistantHouse(data, t);
  if (hit) {
    return { kind: "contato", reply: assistantContactReply(data, hit, null) };
  }

  // 10) Agradecimento e saudação.
  if (ASSISTANT_RX.agradecimento.test(t)) {
    return {
      kind: "saudacao",
      reply: "De nada! Se precisar de mais alguma coisa — custo de uma viagem, motivos de uma nota, sugestão de destino ou o contato de uma casa — é só perguntar.",
    };
  }
  if (ASSISTANT_RX.saudacao.test(t) && t.length <= 40) {
    return { kind: "saudacao", reply: ASSISTANT_GREETING };
  }

  // 11) Fora da base — honesto, sem inventar, oferecendo o que a base tem.
  return { kind: "fora-da-base", reply: ASSISTANT_FALLBACK };
}

export const Actions = {
  seedCatalog: defineAction({
    description:
      "Seeds the destination, hotel, establishment, tour and menu catalog from the owner's collected dataset the first time it runs; on an already-seeded database it only loads the one-time tours/menus dataset (guarded by a marker, never overwriting owner edits).",
    request: z.object({}),
    response: z.object({
      seeded: z.boolean(),
      destinations: z.number(),
      hotels: z.number(),
      establishments: z.number(),
      tours: z.number(),
      menuItems: z.number(),
    }),
    async handler(ctx) {
      const db = ctx.db<typeof schema>();
      const existing = await db.select().from(schema.destinations);
      if (existing.length > 0) {
        await applyBrandRename(db);
        await loadPernambuco(db);
        await loadAlagoas(db);
        await loadBahia(db);
        await loadCeara(db);
        await loadSergipe(db);
        await loadPiaui(db);
        await loadMaranhao(db);
        await loadSaoPaulo(db);
        await loadRioDeJaneiro(db);
        await loadMinasGerais(db);
        await loadEspiritoSanto(db);
        await loadExpansaoRN(db);
        await loadRestaurantesRN(db);
        await loadParana(db);
        await loadSantaCatarina(db);
        await loadRioGrandeDoSul(db);
        await loadGoiasDf(db);
        await loadMatoGrosso(db);
        await loadMatoGrossoSul(db);
        await loadRondonia(db);
        await loadTocantins(db);
        await loadAcre(db);
        await loadRoraima(db);
        await loadPara(db);
        await loadAmapa(db);
        await loadAmazonas(db);
        await loadRnLitoralSul(db);
        await loadArgentina(db);
        await loadUruguay(db);
        // Mossoró (RN) + Icapuí (CE), destinos novos de 15/12/2026:
        // insere os 2 destinos e as fichas das bases aprovadas por
        // Adelci (9+10 hospedagens, 10+9 restaurantes, 9+8 passeios).
        // INSERT-only, guardado pelo marcador mossoro_icapui_v1.
        await loadMossoroIcapuiV1(db);
        // Conde (BA), destino novo de 18/12/2026: insere o destino e
        // as fichas da coleta aprovada por Adelci (31 hospedagens, 12
        // restaurantes, 11 passeios). INSERT-only, guardado pelo
        // marcador conde_ba_v1.
        await loadCondeBaV1(db);
        // Caicó (RN), destino novo de 19/12/2026: insere o destino e
        // as fichas da coleta aprovada por Adelci (18 hospedagens, 12
        // restaurantes, 8 passeios). INSERT-only, guardado pelo
        // marcador caico_v1.
        await loadCaicoV1(db);
        // Nota integrada, onda 1 (régua de 15/12/2026): aplica a nota de
        // mercado integrada e o volume total nas 260 fichas estruturadas,
        // com o detalhamento por fonte anexado à fonteNota. Guardada
        // pelo marcador notas_integradas_v1.
        await applyNotasIntegradasV1(db);
        // Nota integrada da Pousada do Vale (correção de dado de
        // 24/12/2026): a recoleta do Google Places tinha deixado a ficha
        // só com a leitura do Google (10,0 em 13 avaliações → Nota AXIS
        // 7,62); a integrada soma o TripAdvisor registrado. Guardada
        // pelo marcador notas_integradas_vale_v1.
        await applyNotaIntegradaValeV1(db);
        // One-time sync of the model inputs (pop/desloc/nota/fit) from the
        // seed fichas into the rows that already exist — the loaders above
        // are insert-only and never repaired stale inputs on legacy rows
        // (Gramado, Maceió). Guarded by the dest_inputs_sync_v2 marker.
        await syncDestInputs(db);
        // Fits da motivação Trabalho e negócios (15/12/2026): grava
        // fit.trabalho nos 58 destinos da classe (proxy econômico +
        // exceções da conferência). Roda DEPOIS do syncDestInputs de
        // propósito: o sync copia o fit do seed, e esta passagem é a
        // fonte que garante o campo nas linhas já existentes. Guardada
        // pelo marcador trabalho_fits_v1.
        await applyTrabalhoFitsV1(db);
        // One-time data correction (owner decision, 13/12/2026): the
        // Recanto do Farol ficha (Touros) goes "em coleta" — the Places
        // recollection had recorded the Itapoá/SC homonym's reputation
        // and place id on its row. Guarded by its own settings marker.
        await fixRecantoFarolColeta(db);
        // One-time data correction (owner decision, 13/12/2026): the four
        // Touros-region tour fichas (buggy, Perobas, Maracajaú catamaran
        // and day trip) stop pointing at agency intermediaries and are
        // sold directly by Pousada Bugaendrus — her name, voucher and
        // contact on the ficha. Guarded by its own settings marker.
        await fixBugaendrusToursContact(db);
        // One-time data correction (owner, 13/12/2026): installment
        // mentions come out of the ficha texts — Axis Viaje does not
        // sell or finance anything. Guarded by its own settings marker.
        await fixInstallmentTexts(db);
        // One-time data correction (owner decision, 14/12/2026): the
        // partnership flag of the Nota AXIS factor — partner is ONLY
        // Bugaendrus (pousada + restaurante); Joais and Ilha do Vento
        // come back to 0. Guarded by its own settings marker.
        await fixParceiroBugaendrus(db);
        // One-time data correction (owner decision, 17/12/2026): the
        // Bugaendrus "a partir de" rate — the ficha showed R$ 582, which
        // matches no current rate of the house; the real published
        // floor in her official booking engine (HBook, read 17/12/2026)
        // is R$ 390. Display-only: band, category median and notes are
        // unchanged (measured). Guarded by its own settings marker.
        await fixBugaendrusDiariaV1(db);
        // One-time data correction (17/12/2026): the Pousada Belluno
        // "a partir de" rate — the ficha showed R$ 308 from a guide; the
        // floor of the official booking engine's published calendar
        // (Bukly, read 17/12/2026) is R$ 364. Only touches the row still
        // carrying the wrong value. Guarded by its own settings marker.
        await fixBellunoDiariaV1(db);
        // One-time data correction (owner-approved 21/12/2026): Nanii
        // Hotel (Gostoso) rate R$ 659 (Trivago) -> R$ 1,120 (official
        // engine floor) + confirmed WhatsApp. Own settings marker.
        await fixNaniiDiariaWhatsV1(db);
        await fixDestinationCovers(db);
        const loaded = await seedToursMenus(db);
        // One-time data correction (13/12/2026): the Argentina load's
        // original ids (bar/cor/sal) collided with Barra dos Coqueiros,
        // Corumbá and Salinópolis — the Argentine fichas landed inside
        // the Brazilian destinations and the three Argentine
        // destinations were never created. Removes exactly the
        // Argentine fichas from the Brazilian rows and creates
        // Bariloche/Córdoba/Salta under brc/cba/sla. Guarded by its own
        // settings marker. Runs AFTER seedToursMenus on purpose: the
        // correction INSERTS the renamed destinations' tours, and
        // seedToursMenus only seeds the tour catalog when the tours
        // table is empty — running the correction first would suppress
        // that seed on a fresh/rebuilt database.
        await fixArgentinaIds(db);
        // Canais de reserva direta verificados, lote RN-1 (14/12/2026):
        // preenche `reserva` só onde a ficha está sem canal. Guardado
        // pelo marcador booking_channels_rn1_v1.
        await fixBookingChannelsRn1(db);
        await fixBookingContactsRn1(db);
        // Backfill de Buenos Aires (14/12/2026): insere as fichas da
        // coleta de fechamento (8 hospedagens, 11 restaurantes, 14
        // passeios, 21 pratos) que ainda não existem em `bue` — o
        // destino estava no ar só com as 3 hospedagens originais.
        // INSERT-only, guardado pelo marcador bue_backfill_v1.
        await backfillBuenosAiresV1(db);
        // Passeios novos de Natal (15/12/2026): buggy compartilhado da
        // Marazul (sob consulta) e Auto do Potengi (R$ 90, fonte
        // secundária rotulada) — decisões de Adelci. INSERT-only,
        // guardado pelo marcador natal_passeios_v1.
        await backfillNatalPasseiosV1(db);
        // Passeios de Ceará-Mirim em Natal (19/12/2026): Trem com
        // Engenho Ceará-Mirim (R$ 139, preço publicado da operadora) e
        // Rota dos Engenhos de Ceará-Mirim (ficha própria, sob
        // consulta) — decisões de Adelci. INSERT-only, guardado pelo
        // marcador natal_cearamirim_v1.
        await backfillNatalCearaMirimV1(db);
        // Patch da ficha da Marazul (15/12/2026): a ficha subiu sem
        // preço pela passagem INSERT-only acima; grava preco R$ 150 e
        // os dois contatos (decisão revista de Adelci). UPDATE-only e
        // idempotente, guardado pelo marcador natal_marazul_preco_v1.
        await patchNatalMarazulPrecoV1(db);
        // Ficha gratuita da margem do Jacaré (15/12/2026): o pôr do
        // sol do Parque Turístico do Jacaré + feirinha, sem embarcar
        // (preco 0, grátis) — aprovada por Adelci. INSERT-only,
        // guardado pelo marcador jacare_margem_v1.
        await backfillJacareMargemV1(db);
        // Reparo da foto da ficha da margem do Jacaré (15/12/2026):
        // a ficha nasceu sem mediaJson num deploy intermediário (a
        // passagem rodou antes de o seed.ts com a entrada de mídia
        // subir). Fill-only — só grava se a ficha estiver sem foto —
        // guardado pelo marcador jacare_margem_media_v1.
        await applyJacareMargemMediaV1(db);
        // Ficha do Flat Bugaendrus Ponta Negra (28/12/2026, aprovada
        // por Adelci): INSERT-only, marcador flat_bugaendrus_pn_v1.
        await backfillFlatBugaendrusPnV1(db);
        // Nota AXIS 8,1 do flat (28/12/2026, unidade 402 confirmada
        // por Adelci): UPDATE-only de nota/aval/fonteNota, marcador
        // flat_bugaendrus_pn_nota_v1.
        await applyFlatBugaendrusPnNotaV1(db);
        // Reparo v2 da ficha do flat (28/12/2026): a v1 pode ter
        // rodado em deploy intermediário com o seed ainda "em coleta"
        // e consumido o marcador gravando null — valores literais,
        // parceiro=1 nas duas casas Bugaendrus, marcador
        // flat_bugaendrus_pn_nota_v2.
        await applyFlatBugaendrusPnNotaV2(db);
        // Horários de funcionamento coletados (14/12/2026): preenche
        // horarioTxt/abreAlmoco/abreJantar das fichas de Touros e
        // Buenos Aires onde ainda estão NULL. Fill-only, guardado
        // pelo marcador horarios_v1.
        await backfillHorariosV1(db);
        // One-time data correction (13/12/2026): the Rio Grande do Sul
        // load reused Sergipe's destination id "can" for Canela — the
        // destination was never created and its 27 fichas landed inside
        // Canindé de São Francisco/Xingó. Removes exactly Canela's
        // fichas from Canindé and creates Canela under "cnl". Guarded
        // by its own settings marker; runs after seedToursMenus for
        // the same reason as the Argentina correction above.
        await fixCanelaIds(db);
        await applySeedMedia(db);
        // Fotos verificadas — onda 1 (16/12/2026): galerias das 23 casas
        // da fila + RN e destinos da fila (hospedagens, passeios e
        // restaurantes), fill-only onde a ficha está sem mídia. Guardada
        // pelo marcador fotos_onda1_v1.
        await applyFotosOnda1V1(db);
        // Fotos verificadas — onda 2 (16/12/2026): continuação da onda 1
        // (não coletados, 5 casas da fila, pontos fracos), fill-only onde
        // a ficha está sem mídia. Guardada pelo marcador fotos_onda2_v1.
        await applyFotosOnda2V1(db);
        // Fotos — onda 3 (16/12/2026): Instagram oficial como último
        // recurso (Île de Pipa e Casa de Taipa), fill-only onde a ficha
        // está sem mídia. Guardada pelo marcador fotos_onda3_v1.
        await applyFotosOnda3V1(db);
        // Fotos verificadas — onda 4 (16/12/2026): Nordeste restante
        // (CE, BA, PE, AL, SE, PB, PI e MA), fill-only onde a ficha
        // está sem mídia. Guardada pelo marcador fotos_onda4_v1.
        await applyFotosOnda4V1(db);
        // Fotos — fila Réveillon, onda 1 (17/12/2026): Hotel das
        // Cataratas, Pousada Belluno e Hotel Guinza, fill-only onde a
        // ficha está sem mídia. Guardada pelo marcador
        // fotos_reveillon1_v1.
        await applyFotosReveillon1V1(db);
        // Fotos verificadas — onda 5A (18/12/2026): São Paulo (18
        // destinos), 187 fichas, fill-only onde a ficha está sem
        // mídia. Guardada pelo marcador fotos_onda5a_v1.
        await applyFotosOnda5aV1(db);
        // Fotos verificadas — onda 5B (18/12/2026): Rio de Janeiro e
        // Espírito Santo (25 destinos), 306 fichas, fill-only onde a
        // ficha está sem mídia. Guardada pelo marcador
        // fotos_onda5b_v1.
        await applyFotosOnda5bV1(db);
        // Fotos verificadas — onda 5C (18/12/2026): Minas Gerais (15
        // destinos), 209 fichas, fill-only onde a ficha está sem
        // mídia. Guardada pelo marcador fotos_onda5c_v1.
        await applyFotosOnda5cV1(db);
        // Fotos verificadas — onda 5D (18/12/2026): Paraná e Santa
        // Catarina (28 destinos), 297 fichas, fill-only onde a ficha
        // está sem mídia. Guardada pelo marcador fotos_onda5d_v1.
        await applyFotosOnda5dV1(db);
        // Fotos verificadas — onda 5E (18/12/2026): Rio Grande do
        // Sul (12 destinos), 176 fichas, fill-only onde a ficha está
        // sem mídia. Guardada pelo marcador fotos_onda5e_v1.
        await applyFotosOnda5eV1(db);
        // Correção das fotos das ondas 5B–5E (18/12/2026): sobrescreve
        // o mediaJson SOMENTE das 40 fichas do mapa de correção
        // (gráficos de site removidos; Pousada Barlavento com a foto do
        // site oficial). Guardada pelo marcador fotos_onda5_fix_v1.
        await applyFotosOnda5FixV1(db);
        // Rodada complementar das ondas 5B–5D (18/12/2026): fichas que
        // ficaram sem coleta de site oficial na primeira passagem,
        // fill-only. Marcadores fotos_onda5b2_v1/5c2/5d2. A 5E rendeu
        // zero fichas com foto e não tem passagem.
        await applyFotosOnda5b2V1(db);
        await applyFotosOnda5c2V1(db);
        await applyFotosOnda5d2V1(db);
        // Fotos verificadas — ondas 6A/6B/7/8 e galerias 8G
        // (18/12/2026): Centro-Oeste (221 fichas), Norte (184),
        // Internacional AR+UY (211), sobras de todas as ondas (175) e
        // galerias de 61 destinos, tudo fill-only onde a ficha/destino
        // está sem mídia. Guardadas pelos marcadores
        // fotos_onda6a_v1/6b/7/8 e fotos_onda8g_v1.
        await applyFotosOnda6aV1(db);
        await applyFotosOnda6bV1(db);
        await applyFotosOnda7V1(db);
        await applyFotosOnda8V1(db);
        // Fotos do Essenza Hotel, Jericoacoara (23/12/2026): seleção
        // curada de 9 fotos do site oficial; grava na ficha
        // jer|Essenza Hotel SOMENTE se ela tiver no máximo 2 fotos.
        // Guardada pelo marcador essenza_fotos_v1.
        await applyEssenzaFotosV1(db);
        await applyFotosOnda8gV1(db);
        await applyFotosFlnV1(db);
        await applyFotosScV1(db);
        await applyCoordsScV1(db);
        await applyEstabCoords(db);
        const hotels = await db.select().from(schema.hotels);
        const estabs = await db.select().from(schema.establishments);
        return {
          seeded: false,
          destinations: existing.length,
          hotels: hotels.length,
          establishments: estabs.length,
          tours: loaded.tours,
          menuItems: loaded.menuItems,
        };
      }
      const destRows = SEED.destinations.map((d) => ({
        id: d.id,
        name: d.nome,
        micro: d.micro,
        lat: d.lat,
        lon: d.lon,
        hotelDia: d.hotelDia ?? null,
        hotelDiaAlta: d.hotelDiaAlta ?? null,
        hotelDiaAltaNote: d.hotelDiaAltaNote ?? null,
        alimDia: d.alimDia ?? null,
        taxaFixa: d.taxaFixa ?? 0,
        taxaDia: d.taxaDia ?? 0,
        taxaUnica: d.taxaUnica ?? 0,
        vooBase: d.vooBase ?? null,
        vooKm: d.vooKm ?? null,
        roadJson: d.road ? JSON.stringify(d.road) : null,
        pop: d.pop ?? null,
        desloc: d.desloc ?? null,
        nota: d.nota ?? null,
        fitJson: d.fit ? JSON.stringify(d.fit) : null,
        snapJson: d.snap ? JSON.stringify(d.snap) : null,
        snapFr: d.snapFr ?? null,
        snapHrec: d.snapHrec ?? null,
        snapNote: d.snapNote ?? null,
        transferH: d.transferH ?? 0,
        busca: d.busca ?? null,
        img: d.img ?? null,
        alt: d.alt ?? null,
        mediaJson: SEED.destMedia[d.id] ? JSON.stringify(SEED.destMedia[d.id]) : null,
      }));
      const hotelRows = Object.entries(SEED.hotels).flatMap(([destId, list]) =>
        list.map((h) => ({
          destId,
          name: h.nome,
          tipo: h.tipo ?? null,
          diaria: h.diaria ?? null,
          diariaExt: h.diariaExt ?? null,
          nota: h.nota ?? null,
          aval: h.aval ?? null,
          fonteNota: h.fonteNota ?? null,
          voucher: h.voucher ?? null,
          parceiro: h.parceiro ? 1 : 0,
          apelidos: h.apelidos ?? null,
          site: h.site ?? null,
          reserva: h.reserva ?? null,
          tel: h.tel ?? null,
          whats: h.whats ?? null,
          whatsMsg: h.whatsMsg ?? null,
          email: h.email ?? null,
          agoda: h.agoda ?? null,
          endereco: h.endereco ?? null,
          lat: h.lat ?? HOTEL_COORDS_FALLBACK[`${destId}|${h.nome}`]?.lat ?? null,
          lon: h.lon ?? HOTEL_COORDS_FALLBACK[`${destId}|${h.nome}`]?.lon ?? null,
          pq: h.pq ?? null,
          mediaJson: SEED.hotelMedia[`${destId}|${h.nome}`]
            ? JSON.stringify(SEED.hotelMedia[`${destId}|${h.nome}`])
            : null,
        })),
      );
      const estabRows = Object.entries(SEED.establishments).flatMap(([destId, list]) =>
        list.map((e) => ({
          destId,
          name: e.nome,
          tipo: e.tipo ?? null,
          rExt: e.rExt ?? null,
          nAval: e.nAval ?? null,
          fonteNota: e.fonteNota ?? null,
          ticket: e.ticket ?? null,
          ticketExt: e.ticketExt ?? null,
          parceiro: e.parceiro ? 1 : 0,
          voucher: e.voucher ?? null,
          fluxo: e.fluxo ?? null,
          pq: e.pq ?? null,
          site: e.site ?? null,
          whats: e.whats ?? null,
          tel: e.tel ?? null,
          email: e.email ?? null,
          endereco: e.endereco ?? null,
          lat: e.lat ?? ESTAB_COORDS[`${destId}|${e.nome}`]?.lat ?? null,
          lon: e.lon ?? ESTAB_COORDS[`${destId}|${e.nome}`]?.lon ?? null,
          cardapioFonte: e.cardapioFonte ?? null,
          cardapioUrl: e.cardapioUrl ?? null,
          horarioTxt: e.horarioTxt ?? null,
          abreAlmoco: e.abreAlmoco == null ? null : e.abreAlmoco ? 1 : 0,
          abreJantar: e.abreJantar == null ? null : e.abreJantar ? 1 : 0,
          mediaJson: SEED.estabMedia[`${destId}|${e.nome}`]
            ? JSON.stringify(SEED.estabMedia[`${destId}|${e.nome}`])
            : null,
        })),
      );
      await setSetting(db, "pernambuco_v1", new Date().toISOString());
      await setSetting(db, "alagoas_v1", new Date().toISOString());
      await setSetting(db, "bahia_v1", new Date().toISOString());
      await setSetting(db, "ceara_v1", new Date().toISOString());
      await setSetting(db, "sergipe_v1", new Date().toISOString());
      await setSetting(db, "piaui_v1", new Date().toISOString());
      await setSetting(db, "maranhao_v1", new Date().toISOString());
      await setSetting(db, "saopaulo_v1", new Date().toISOString());
      await setSetting(db, "riodejaneiro_v1", new Date().toISOString());
      await setSetting(db, "expansao_rn_v1", new Date().toISOString());
      await db.insert(schema.destinations).values(destRows);
      // Chunked inserts: the whole lodging catalog in ONE insert exceeds
      // PostgreSQL's 65,534-parameter limit (3,072 rows × 22 fields) —
      // the diaria_ext column of the international catalog (13/12/2026)
      // was the field that pushed it over.
      for (let i = 0; i < hotelRows.length; i += 500) {
        await db.insert(schema.hotels).values(hotelRows.slice(i, i + 500));
      }
      for (let i = 0; i < estabRows.length; i += 500) {
        await db.insert(schema.establishments).values(estabRows.slice(i, i + 500));
      }
      // The fresh seed already contains the 179 new RN restaurants (they
      // were appended to SEED.establishments), but the base fichas do NOT
      // carry the 10 collected completions — so, unlike the state loads,
      // the marker is NOT set here: loadRestaurantesRN runs, dedupe-skips
      // every new house, applies the completions and sets the marker
      // itself.
      await loadRestaurantesRN(db);
      // Fresh seed: the rows just inserted already carry the seed inputs,
      // so this only records the dest_inputs_sync_v2 marker — the one-time
      // sync then never has to run on this database.
      await syncDestInputs(db);
      // Same one-time Recanto do Farol correction as the existing-db
      // branch: on a fresh seed the ficha is already clean, so this
      // only records its marker.
      await fixRecantoFarolColeta(db);
      // Same one-time Bugaendrus tours correction as the existing-db
      // branch: on a fresh seed the fichas already carry the pousada as
      // seller, so this only records its marker.
      await fixBugaendrusToursContact(db);
      // Same one-time installment-texts correction as the existing-db
      // branch: on a fresh seed the ficha texts are already clean, so
      // this only records its marker.
      await fixInstallmentTexts(db);
      // Same one-time partnership correction as the existing-db
      // branch: on a fresh seed the fichas already carry the decided
      // flags (Bugaendrus pousada + restaurante = parceiro; Joais and
      // Ilha do Vento = não), so this only records its marker.
      await fixParceiroBugaendrus(db);
      // Same one-time Bugaendrus rate correction as the existing-db
      // branch (17/12/2026): on a fresh seed the ficha already carries
      // diaria R$ 390, so this only records its marker.
      await fixBugaendrusDiariaV1(db);
      // Same one-time Belluno rate correction as the existing-db branch
      // (17/12/2026): on a fresh seed the ficha already carries diaria
      // R$ 364, so this only records its marker.
      await fixBellunoDiariaV1(db);
      // Same one-time Nanii correction as the existing-db branch
      // (21/12/2026): on a fresh seed the ficha already carries
      // R$ 1,120 + WhatsApp, so this only records its marker.
      await fixNaniiDiariaWhatsV1(db);
      const loaded = await seedToursMenus(db);
      // Same one-time Argentina-ids correction as the existing-db
      // branch, AFTER seedToursMenus on purpose (the correction inserts
      // the renamed destinations' tours; seedToursMenus only seeds the
      // tour catalog when the table is empty). On a fresh seed the ids
      // are already correct (brc/cba/sla) and no Brazilian destination
      // carries Argentine fichas, so this only records its marker.
      await fixArgentinaIds(db);
      // Same booking-channels correction as the existing-db branch
      // (lote RN-1, 14/12/2026): on a fresh seed the Vila Galé ficha
      // already carries the channel, so this only records its marker.
      await fixBookingChannelsRn1(db);
      await fixBookingContactsRn1(db);
      // Same Buenos Aires backfill as the existing-db branch
      // (14/12/2026): on a fresh seed, `bue` is created with only the 3
      // original lodgings, so the backfill inserts the collected fichas
      // (dedupe by name) and records its marker.
      await backfillBuenosAiresV1(db);
      // Same Natal tours backfill as the existing-db branch
      // (15/12/2026): on a fresh seed, `nat` is created with only the 3
      // original tours, so the backfill inserts the two collected
      // fichas (dedupe by name) and records its marker.
      await backfillNatalPasseiosV1(db);
      // Same Natal Ceará-Mirim backfill as the existing-db branch
      // (19/12/2026): on a fresh seed, `nat` is created with only the
      // original tours, so the backfill inserts the two Ceará-Mirim
      // fichas (dedupe by name) and records its marker.
      await backfillNatalCearaMirimV1(db);
      // Same Marazul patch as the existing-db branch (15/12/2026):
      // on a fresh seed the backfill above already inserts the
      // corrected ficha (preco 150, dois contatos), so the patch
      // finds nothing to change and only records its marker.
      await patchNatalMarazulPrecoV1(db);
      // Same Jacaré margin backfill as the existing-db branch
      // (15/12/2026): on a fresh seed, `jpa` is created with the
      // paid catamarãs only, so the backfill inserts the free
      // margin ficha (preco 0, dedupe by name) and records its
      // marker.
      await backfillJacareMargemV1(db);
      // Same Jacaré margin media repair as the existing-db branch
      // (15/12/2026): on a fresh seed the backfill above already
      // inserts the ficha with its seed photo, so the repair finds
      // media in place and only records its marker.
      await applyJacareMargemMediaV1(db);
      // Same Flat Bugaendrus Ponta Negra backfill as the existing-db
      // branch (28/12/2026): INSERT-only, dedupe by name.
      await backfillFlatBugaendrusPnV1(db);
      // Same Nota AXIS 8,1 update as the existing-db branch
      // (28/12/2026): UPDATE-only, own marker.
      await applyFlatBugaendrusPnNotaV1(db);
      // Same v2 repair as the existing-db branch (28/12/2026):
      // literal values, parceiro=1 on both Bugaendrus houses, own
      // marker flat_bugaendrus_pn_nota_v2.
      await applyFlatBugaendrusPnNotaV2(db);
      // Same opening-hours backfill as the existing-db branch
      // (14/12/2026): on a fresh seed the rows just inserted already
      // carry the collected hours, so this only records its marker.
      await backfillHorariosV1(db);
      // Same Mossoró + Icapuí load as the existing-db branch
      // (15/12/2026): on a fresh seed the two destinations and their
      // fichas were just inserted from the merged SEED, so the loader
      // dedupe-skips everything and only records its marker.
      await loadMossoroIcapuiV1(db);
      // Same Conde (BA) load as the existing-db branch (18/12/2026):
      // on a fresh seed the destination and its fichas were just
      // inserted from the merged SEED, so the loader dedupe-skips
      // everything and only records its marker.
      await loadCondeBaV1(db);
      // Same Caicó (RN) load as the existing-db branch (19/12/2026):
      // on a fresh seed the destination and its fichas were just
      // inserted from the merged SEED, so the loader dedupe-skips
      // everything and only records its marker.
      await loadCaicoV1(db);
      // Same integrated-note pass as the existing-db branch
      // (15/12/2026): on a fresh seed the rows just inserted already
      // carry the integrated values from the seed files, so the pass
      // rewrites the same values and records its marker.
      await applyNotasIntegradasV1(db);
      // Same Pousada do Vale integrated-note correction as the
      // existing-db branch (24/12/2026): on a fresh seed the row just
      // inserted carries the seed reading (TripAdvisor 9,8 in 1.386
      // reviews); the pass writes the integrated value and records
      // its marker.
      await applyNotaIntegradaValeV1(db);
      // Same Trabalho fits pass as the existing-db branch (15/12/2026):
      // on a fresh seed the destinations just inserted already carry
      // fit.trabalho from the seed files, so the pass finds every value
      // in place and only records its marker.
      await applyTrabalhoFitsV1(db);
      // Same verified-photos wave-1 pass as the existing-db branch
      // (16/12/2026): on a fresh seed the rows just inserted already
      // carry the collected galleries from the merged SEED media, so
      // the pass finds the media in place and only records its marker.
      await applyFotosOnda1V1(db);
      // Same verified-photos wave-2 pass as the existing-db branch
      // (16/12/2026): on a fresh seed the rows just inserted already
      // carry the wave-2 galleries from the merged SEED media, so the
      // pass finds the media in place and only records its marker.
      await applyFotosOnda2V1(db);
      // Same wave-3 pass as the existing-db branch (16/12/2026): on a
      // fresh seed the rows just inserted already carry the wave-3
      // Instagram galleries from the merged SEED media, so the pass
      // finds the media in place and only records its marker.
      await applyFotosOnda3V1(db);
      // Same wave-4 pass as the existing-db branch (16/12/2026): on a
      // fresh seed the rows just inserted already carry the wave-4
      // galleries (Nordeste restante) from the merged SEED media, so
      // the pass finds the media in place and only records its marker.
      await applyFotosOnda4V1(db);
      // Same Réveillon-queue wave-1 pass as the existing-db branch
      // (17/12/2026): on a fresh seed the rows just inserted already
      // carry the wave's galleries (Cataratas, Belluno, Guinza) from
      // the merged SEED media, so the pass finds the media in place
      // and only records its marker.
      await applyFotosReveillon1V1(db);
      // Same wave-5A pass as the existing-db branch (18/12/2026): on a
      // fresh seed the rows just inserted already carry the wave-5A
      // galleries (São Paulo) from the merged SEED media, so the pass
      // finds the media in place and only records its marker.
      await applyFotosOnda5aV1(db);
      // Same wave-5B pass as the existing-db branch (18/12/2026): on a
      // fresh seed the rows just inserted already carry the wave-5B
      // galleries (Rio de Janeiro e Espírito Santo) from the merged
      // SEED media, so the pass finds the media in place and only
      // records its marker.
      await applyFotosOnda5bV1(db);
      // Same wave-5C pass as the existing-db branch (18/12/2026): on a
      // fresh seed the rows just inserted already carry the wave-5C
      // galleries (Minas Gerais) from the merged SEED media, so the
      // pass finds the media in place and only records its marker.
      await applyFotosOnda5cV1(db);
      // Same wave-5D pass as the existing-db branch (18/12/2026): on a
      // fresh seed the rows just inserted already carry the wave-5D
      // galleries (Paraná e Santa Catarina) from the merged SEED
      // media, so the pass finds the media in place and only records
      // its marker.
      await applyFotosOnda5dV1(db);
      // Same wave-5E pass as the existing-db branch (18/12/2026): on a
      // fresh seed the rows just inserted already carry the wave-5E
      // galleries (Rio Grande do Sul) from the merged SEED media, so
      // the pass finds the media in place and only records its marker.
      await applyFotosOnda5eV1(db);
      // Same wave-5B–5E photo correction as the existing-db branch
      // (18/12/2026): on a fresh seed the rows carry the wave-5B–5E
      // galleries from the merged SEED media, and this pass overwrites
      // ONLY the 40 corrected fichas (site graphics removed; Pousada
      // Barlavento with the official-site photo). Guarded by the
      // marker fotos_onda5_fix_v1.
      await applyFotosOnda5FixV1(db);
      // Same complementary 5B–5D passes as the existing-db branch
      // (18/12/2026): on a fresh seed the rows already carry this
      // media from the merged SEED, so the passes only record their
      // markers (fotos_onda5b2_v1/5c2/5d2).
      await applyFotosOnda5b2V1(db);
      await applyFotosOnda5c2V1(db);
      await applyFotosOnda5d2V1(db);
      // Same wave-6A/6B/7/8 photo passes and 8G destination-gallery
      // pass as the existing-db branch (18/12/2026): on a fresh seed
      // the rows already carry this media from the merged SEED, so
      // the passes only record their markers (fotos_onda6a_v1,
      // fotos_onda6b_v1, fotos_onda7_v1, fotos_onda8_v1,
      // fotos_onda8g_v1).
      await applyFotosOnda6aV1(db);
      await applyFotosOnda6bV1(db);
      await applyFotosOnda7V1(db);
      await applyFotosOnda8V1(db);
      // Same Essenza Hotel photo pass as the existing-db branch
      // (23/12/2026): on a fresh seed the ficha already carries the
      // 9 curated photos from the merged SEED, so the ≤2 guard keeps
      // it untouched and the pass only records its marker
      // (essenza_fotos_v1).
      await applyEssenzaFotosV1(db);
      await applyFotosOnda8gV1(db);
      await applyFotosFlnV1(db);
      // Same SC galleries + SC coordinates passes as the existing-db
      // branch (19/12/2026): on a fresh seed the galleries already
      // come from the merged SEED, so applyFotosScV1 only records its
      // marker; the recollected coordinates live only in
      // seed-coords-sc.ts, so applyCoordsScV1 fills the fresh SC rows
      // (seeded without lat/lon) from that map.
      await applyFotosScV1(db);
      await applyCoordsScV1(db);
      // Same one-time Canela-ids correction as the existing-db branch,
      // also after seedToursMenus. On a fresh seed Canela is already
      // "cnl" and Canindé carries only its own fichas, so this only
      // records its marker.
      await fixCanelaIds(db);
      ctx.invalidateQueries();
      return {
        seeded: true,
        destinations: destRows.length,
        hotels: hotelRows.length,
        establishments: estabRows.length,
        tours: loaded.tours,
        menuItems: loaded.menuItems,
      };
    },
  }),

  loadToursMenus: defineAction({
    description:
      "One-time load of the tours and restaurant-menu dataset collected on 11/12/2026 (18 tours with published prices/contacts, menus only where the house publishes them, Maracajaú restaurants, and the three cadastro corrections) into the already-seeded database. Idempotent via a settings marker; owner edits are never overwritten.",
    request: z.object({}),
    response: z.object({
      ok: z.literal(true),
      tours: z.number(),
      menuItems: z.number(),
      establishmentsAdded: z.number(),
    }),
    async handler(ctx): Promise<{ ok: true; tours: number; menuItems: number; establishmentsAdded: number }> {
      const db = ctx.db<typeof schema>();
      const loaded = await seedToursMenus(db);
      ctx.invalidateQueries();
      return { ok: true, ...loaded };
    },
  }),

  loadJpaBase: defineAction({
    description:
      "Replaces João Pessoa's lodging rows with the expanded multi-source base (137 establishments collected on 10/12/2026 from Google Places, TripAdvisor, Booking/Hotels.com and Agoda), keeping every other destination untouched. Idempotent: it deletes the current jpa hotels and inserts the base from the seed.",
    request: z.object({}),
    response: z.object({ ok: z.literal(true), removed: z.number(), inserted: z.number() }),
    async handler(ctx): Promise<{ ok: true; removed: number; inserted: number }> {
      const db = ctx.db<typeof schema>();
      const list = SEED.hotels["jpa"] ?? [];
      const existing = await db.select().from(schema.hotels).where(eq(schema.hotels.destId, "jpa"));
      await db.delete(schema.hotels).where(eq(schema.hotels.destId, "jpa"));
      const rows = list.map((h) => ({
        destId: "jpa",
        name: h.nome,
        tipo: h.tipo ?? null,
        diaria: h.diaria ?? null,
        nota: h.nota ?? null,
        aval: h.aval ?? null,
        fonteNota: h.fonteNota ?? null,
        voucher: h.voucher ?? null,
        apelidos: h.apelidos ?? null,
        site: h.site ?? null,
        reserva: h.reserva ?? null,
        tel: h.tel ?? null,
        whats: h.whats ?? null,
        whatsMsg: h.whatsMsg ?? null,
        email: h.email ?? null,
        agoda: h.agoda ?? null,
        endereco: h.endereco ?? null,
        lat: h.lat ?? null,
        lon: h.lon ?? null,
        pq: h.pq ?? null,
      }));
      if (rows.length > 0) await db.insert(schema.hotels).values(rows);
      ctx.invalidateQueries();
      return { ok: true, removed: existing.length, inserted: rows.length };
    },
  }),

  loadPernambucoBase: defineAction({
    description:
      "One-time load of the Pernambuco base collected on 11/12/2026 (Recife, Olinda, Porto de Galinhas, Tamandaré/Praia dos Carneiros and Fernando de Noronha: destinations, lodging, restaurants, tours and published menus, with Noronha's mandatory park/TPA fees). Guarded by a settings marker; owner edits are never overwritten.",
    request: z.object({}),
    response: z.object({
      ok: z.literal(true),
      loaded: z.boolean(),
      destinations: z.number(),
      hotels: z.number(),
      establishments: z.number(),
      tours: z.number(),
      menuItems: z.number(),
    }),
    async handler(ctx): Promise<{
      ok: true;
      loaded: boolean;
      destinations: number;
      hotels: number;
      establishments: number;
      tours: number;
      menuItems: number;
    }> {
      const db = ctx.db<typeof schema>();
      const result = await loadPernambuco(db);
      await applyEstabCoords(db);
      ctx.invalidateQueries();
      return { ok: true, ...result };
    },
  }),

  loadAlagoasBase: defineAction({
    description:
      "One-time load of the Alagoas base collected on 12/12/2026 (Maceió, Maragogi, Japaratinga, São Miguel dos Milagres, Barra de São Miguel with Praia do Francês, and Piranhas: destinations, lodging, restaurants and tours, prices only where published with source and date). Guarded by a settings marker; owner edits are never overwritten.",
    request: z.object({}),
    response: z.object({
      ok: z.literal(true),
      loaded: z.boolean(),
      destinations: z.number(),
      hotels: z.number(),
      establishments: z.number(),
      tours: z.number(),
      menuItems: z.number(),
    }),
    async handler(ctx): Promise<{
      ok: true;
      loaded: boolean;
      destinations: number;
      hotels: number;
      establishments: number;
      tours: number;
      menuItems: number;
    }> {
      const db = ctx.db<typeof schema>();
      const result = await loadAlagoas(db);
      await applyEstabCoords(db);
      ctx.invalidateQueries();
      return { ok: true, ...result };
    },
  }),

  loadBahiaBase: defineAction({
    description:
      "One-time load of the Bahia base collected on 12/12/2026 (Salvador, Morro de São Paulo, Porto Seguro, Arraial d'Ajuda, Trancoso, Caraíva, Ilhéus, Itacaré and Maraú/Barra Grande: destinations, lodging, restaurants and tours, prices only where published with source and date; Trancoso lodging enters without rates because its only published survey is from 2021). Guarded by a settings marker; owner edits are never overwritten.",
    request: z.object({}),
    response: z.object({
      ok: z.literal(true),
      loaded: z.boolean(),
      destinations: z.number(),
      hotels: z.number(),
      establishments: z.number(),
      tours: z.number(),
      menuItems: z.number(),
    }),
    async handler(ctx): Promise<{
      ok: true;
      loaded: boolean;
      destinations: number;
      hotels: number;
      establishments: number;
      tours: number;
      menuItems: number;
    }> {
      const db = ctx.db<typeof schema>();
      const result = await loadBahia(db);
      await applyEstabCoords(db);
      ctx.invalidateQueries();
      return { ok: true, ...result };
    },
  }),

  loadCearaBase: defineAction({
    description:
      "One-time load of the Ceará base collected on 12/12/2026 (Fortaleza, Aquiraz/Porto das Dunas, Jericoacoara, Camocim, Canoa Quebrada, Beberibe, Cumbuco and Flecheiras/Mundaú: destinations, lodging, restaurants and tours, prices only where published with source and date; Jericoacoara's fee is the TTS of Jijoca, R$ 41.50/person/10 days, and the National Park fee is suspended by court order and is not registered). Guarded by a settings marker; owner edits are never overwritten.",
    request: z.object({}),
    response: z.object({
      ok: z.literal(true),
      loaded: z.boolean(),
      destinations: z.number(),
      hotels: z.number(),
      establishments: z.number(),
      tours: z.number(),
      menuItems: z.number(),
    }),
    async handler(ctx): Promise<{
      ok: true;
      loaded: boolean;
      destinations: number;
      hotels: number;
      establishments: number;
      tours: number;
      menuItems: number;
    }> {
      const db = ctx.db<typeof schema>();
      const result = await loadCeara(db);
      await applyEstabCoords(db);
      ctx.invalidateQueries();
      return { ok: true, ...result };
    },
  }),

  loadSergipeBase: defineAction({
    description:
      "One-time load of the Sergipe base collected on 12/12/2026 (Aracaju, Barra dos Coqueiros, Praia do Saco/Estância, São Cristóvão/Laranjeiras and Canindé de São Francisco/Xingó: destinations, lodging, restaurants and tours, prices only where published with source and date; the Vidam Hotel is the former Radisson and is the only entry for that property; the Oceanário ticket is the current R$ 44 / R$ 22; the Crôa do Goré price is the R$ 80–180 range with sources). Guarded by a settings marker; owner edits are never overwritten.",
    request: z.object({}),
    response: z.object({
      ok: z.literal(true),
      loaded: z.boolean(),
      destinations: z.number(),
      hotels: z.number(),
      establishments: z.number(),
      tours: z.number(),
      menuItems: z.number(),
    }),
    async handler(ctx): Promise<{
      ok: true;
      loaded: boolean;
      destinations: number;
      hotels: number;
      establishments: number;
      tours: number;
      menuItems: number;
    }> {
      const db = ctx.db<typeof schema>();
      const result = await loadSergipe(db);
      await applyEstabCoords(db);
      ctx.invalidateQueries();
      return { ok: true, ...result };
    },
  }),

  loadPiauiBase: defineAction({
    description:
      "One-time load of the Piauí base collected on 12/12/2026 (Parnaíba/Delta, Barra Grande in Cajueiro da Praia, Luís Correia and Teresina: destinations, lodging, restaurants and tours, prices only where published with source and date; the Delta boat tours board at the Porto dos Tatus in Ilha Grande, never at the Porto das Barcas, and the R$ 10/person municipal boarding fee is discriminated per operator; no Agoda snapshot of the standard window was captured, so coastal rates are guide/OTA 'a partir de' values flagged in each entry; Teresina's Premium band is empty on purpose and the Real Palace / OYO Real Palace entries are kept separate, never merged). Guarded by a settings marker; owner edits are never overwritten.",
    request: z.object({}),
    response: z.object({
      ok: z.literal(true),
      loaded: z.boolean(),
      destinations: z.number(),
      hotels: z.number(),
      establishments: z.number(),
      tours: z.number(),
      menuItems: z.number(),
    }),
    async handler(ctx): Promise<{
      ok: true;
      loaded: boolean;
      destinations: number;
      hotels: number;
      establishments: number;
      tours: number;
      menuItems: number;
    }> {
      const db = ctx.db<typeof schema>();
      const result = await loadPiaui(db);
      await applyEstabCoords(db);
      ctx.invalidateQueries();
      return { ok: true, ...result };
    },
  }),

  loadMaranhaoBase: defineAction({
    description:
      "One-time load of the Maranhão base collected on 12/12/2026 (São Luís, Alcântara, Barreirinhas/Lençóis, Santo Amaro, Atins and Carolina/Chapada das Mesas: destinations, lodging, restaurants and tours, prices only where published with source and date; the Lençóis park entry is R$ 0 per ICMBio and the Barreirinhas TMTH is not being charged, so neither is a current cost; Santo Amaro's R$ 10/person/3-day TTS is the destination fee; the Chapada das Mesas PARNA is not formally open and has no ICMBio fee table, so its tours carry the local access fees; the closed/excluded properties — Pestana São Luís (now Blue Tree Premium), Gran Hotel São Luis, Pousada das Águias, Barlavento, Vila Camurim — are not loaded, and the Rio Poty entry keeps the court-demolition alert; Civitatis São Luís prices carry the 'confirm at booking' conversion-artifact caveat; weak Lençóis rates were never converted or invented). Guarded by a settings marker; owner edits are never overwritten.",
    request: z.object({}),
    response: z.object({
      ok: z.literal(true),
      loaded: z.boolean(),
      destinations: z.number(),
      hotels: z.number(),
      establishments: z.number(),
      tours: z.number(),
      menuItems: z.number(),
    }),
    async handler(ctx): Promise<{
      ok: true;
      loaded: boolean;
      destinations: number;
      hotels: number;
      establishments: number;
      tours: number;
      menuItems: number;
    }> {
      const db = ctx.db<typeof schema>();
      const result = await loadMaranhao(db);
      await applyEstabCoords(db);
      ctx.invalidateQueries();
      return { ok: true, ...result };
    },
  }),

  loadSaoPauloBase: defineAction({
    description:
      "One-time load of the São Paulo base collected on 12/12/2026 (the first Southeast load: São Paulo capital, Santos, Guarujá, Ilhabela, Ubatuba, São Sebastião/Maresias, Praia Grande/Itanhaém, Campos do Jordão, Monte Verde — a district of Camanducaia-MG, registered honestly as such — Santo Antônio do Pinhal/São Bento do Sapucaí, Holambra, Águas de Lindóia/Serra Negra, Brotas, Olímpia, Aparecida, São Roque, Campinas and Ribeirão Preto: destinations, lodging, restaurants and tours, prices only where published with source and date; Ilhabela TPA R$ 48/car per entry and Ubatuba TPA R$ 13.86/day per car are in force and registered as destination fees, while the Guarujá TPA — created but not in force — and the Campos do Jordão TPAM — sanctioned but with unconfirmed collection — are pendencies only, never costs; Thermas dos Laranjais R$ 189 online / R$ 199 box office and Hot Beach from R$ 180 are in the Olímpia tour texts, and Hot Beach resort rates already include park entry; the closed-since-2016 Museu do Café and Museu Histórico of Ribeirão Preto are not loaded; EUR/USD-only rates were never converted). Guarded by a settings marker; owner edits are never overwritten.",
    request: z.object({}),
    response: z.object({
      ok: z.literal(true),
      loaded: z.boolean(),
      destinations: z.number(),
      hotels: z.number(),
      establishments: z.number(),
      tours: z.number(),
      menuItems: z.number(),
    }),
    async handler(ctx): Promise<{
      ok: true;
      loaded: boolean;
      destinations: number;
      hotels: number;
      establishments: number;
      tours: number;
      menuItems: number;
    }> {
      const db = ctx.db<typeof schema>();
      const result = await loadSaoPaulo(db);
      await applyEstabCoords(db);
      ctx.invalidateQueries();
      return { ok: true, ...result };
    },
  }),

  loadRioDeJaneiroBase: defineAction({
    description:
      "One-time load of the Rio de Janeiro base collected on 12/12/2026 (the second Southeast load: the capital — reusing the pre-existing Rio destination, never duplicating it — Niterói, Búzios, Cabo Frio, Arraial do Cabo, Saquarema, Rio das Ostras, Petrópolis, Teresópolis, Nova Friburgo, Paraty, Angra dos Reis/Ilha Grande, Penedo/Itatiaia and Visconde de Mauá: destinations, lodging, restaurants and tours, prices only where published with source and date; most Serra/Costa Verde, capital and all Saquarema rates are unpublished in R$ and enter as 'sob consulta', and EUR/USD/ZAR figures were never converted; Arraial's marina tariff R$ 15/use (Lei nº 2.700/2025, in force since 15/12/2025) is a destination fee, boat disembarkation at Prainhas is suspended by ICMBio since jul/2026, the official Ilha Grande crossing is Barcas Rio at R$ 20.50/leg, the Ilha Grande TTS is suspended since 11/11/2026, Paraty's TPAM is only a bill and the capital's Taxa VIA Sustentável is approved but unsanctioned — none of the last three is ever a cost; Cristo train fares R$ 134 × R$ 139 stay side by side, Bondinho from R$ 205 (Brazilians R$ 160, RJ residents R$ 89), PARNASO Teresópolis is temporarily free, Itatiaia's Parquetur table is R$ 46/23 and Museu Imperial is R$ 10/5 free on Sundays; the closed Satyricon Búzios, the replaced CCR Barcas operator and the invalid Accio Saquarema data are not loaded). Guarded by a settings marker; owner edits are never overwritten.",
    request: z.object({}),
    response: z.object({
      ok: z.literal(true),
      loaded: z.boolean(),
      destinations: z.number(),
      hotels: z.number(),
      establishments: z.number(),
      tours: z.number(),
      menuItems: z.number(),
    }),
    async handler(ctx): Promise<{
      ok: true;
      loaded: boolean;
      destinations: number;
      hotels: number;
      establishments: number;
      tours: number;
      menuItems: number;
    }> {
      const db = ctx.db<typeof schema>();
      const result = await loadRioDeJaneiro(db);
      await applyEstabCoords(db);
      ctx.invalidateQueries();
      return { ok: true, ...result };
    },
  }),

  loadMinasGeraisBase: defineAction({
    description:
      "One-time load of the Minas Gerais base collected on 12/12/2026 (the third Southeast load: Belo Horizonte, Ouro Preto, Mariana, Diamantina, Inhotim/Brumadinho, Tiradentes, São João del-Rei, Poços de Caldas, Araxá, São Lourenço, Caxambu, Capitólio, Serra do Cipó, Serra do Caraça and Lago de Furnas — Monte Verde does NOT enter, it is already live via the São Paulo load: destinations, lodging, restaurants and tours, prices only where published with source and date; more than 100 fichas have no published R$ rate and enter as 'sob consulta', and USD-only figures were never converted; NO municipal tourism tax exists in any of the 15 destinations, so no destination fee is registered; Inhotim's official ticket is R$ 65/32.50 with free Wednesdays and last Sundays (the institute's FAQ still showing R$ 60 is recorded as a divergence), Mina da Passagem is R$ 290 cash-only, the Caraça official table is R$ 35 weekdays / R$ 45 weekends (the Catas Altas city-hall R$ 20/30 table is superseded), Serra do Cipó and Biribiri park entries are FREE (the Biribiri concession fee is only a bill, never a cost), the Maria Fumaça has NO PRICE (operator ABPF since 01/10/2026, the only table found expired 30/10/2026) and São Lourenço's Parque das Águas has NO official number; Poços de Caldas uses the Citur table (teleférico R$ 78/39) and the Codemge Thermas Antônio Carlos table with the R$ 52 × R$ 55 official divergence on the ficha, and Caxambu's Parque das Águas is R$ 10/5 (Codemge 01/08/2025); the suspended Ouro Preto–Mariana tourist train, the closed Igreja São Gonçalo Garcia and the ruined 'Hotel Radium' as lodging are never loaded). Guarded by a settings marker; owner edits are never overwritten.",
    request: z.object({}),
    response: z.object({
      ok: z.literal(true),
      loaded: z.boolean(),
      destinations: z.number(),
      hotels: z.number(),
      establishments: z.number(),
      tours: z.number(),
      menuItems: z.number(),
    }),
    async handler(ctx): Promise<{
      ok: true;
      loaded: boolean;
      destinations: number;
      hotels: number;
      establishments: number;
      tours: number;
      menuItems: number;
    }> {
      const db = ctx.db<typeof schema>();
      const result = await loadMinasGerais(db);
      await applyEstabCoords(db);
      ctx.invalidateQueries();
      return { ok: true, ...result };
    },
  }),

  loadEspiritoSantoBase: defineAction({
    description:
      "One-time load of the Espírito Santo base collected on 12/12/2026 (the fourth and last Southeast load: Vitória, Vila Velha, Guarapari, Anchieta/Iriri, Serra, Domingos Martins/Pedra Azul, Santa Teresa, Venda Nova do Imigrante, Itaúnas, Conceição da Barra and São Mateus: destinations, lodging, restaurants and tours, prices only where published with source and date; five destinations have NO published R$ rate at all and enter entirely as 'sob consulta', and Serra's USD-only aggregator figures were never converted; NO municipal tourism tax was located in any of the 11 destinations, so no destination fee is registered; Pedra Azul park entry is FREE with mandatory booking (Agenda ES, 150/day, climbing 21/day separate), Itaúnas and Paulo César Vinha parks are FREE, Convento da Penha is FREE with the van divergence R$ 5 × R$ 6 × R$ 7 recorded side by side, Projeto Tamar Vitória is R$ 40/20 with family pass R$ 100, Casa Lambert is R$ 2/1, the Anchieta Sanctuary museum is R$ 10/5 and the Grande Vitória Aquaviário is R$ 5.10; Morro da Pescaria's R$ 5 carries a vigência divergence alert (2023 decree × reported 2024 suspension × 2025–26 guides charging again), the Terceira Ponte toll ended on 22/12/2023 and Guarapari's parking rotativo has been suspended since Jul/2024 — neither is ever a cost; the closed Museu Vale, the interdicted Morro do Moreno, the suspended Garoto factory internal tour (only the Chocotour Museum loads, with the alert), the cancelled Festa da Polenta 2026 and the non-existent 'Pousada Buraco do Tatu' are never loaded). Guarded by a settings marker; owner edits are never overwritten.",
    request: z.object({}),
    response: z.object({
      ok: z.literal(true),
      loaded: z.boolean(),
      destinations: z.number(),
      hotels: z.number(),
      establishments: z.number(),
      tours: z.number(),
      menuItems: z.number(),
    }),
    async handler(ctx): Promise<{
      ok: true;
      loaded: boolean;
      destinations: number;
      hotels: number;
      establishments: number;
      tours: number;
      menuItems: number;
    }> {
      const db = ctx.db<typeof schema>();
      const result = await loadEspiritoSanto(db);
      await applyEstabCoords(db);
      ctx.invalidateQueries();
      return { ok: true, ...result };
    },
  }),

  loadExpansaoRNBase: defineAction({
    description:
      "One-time INSERT-ONLY load of the Rio Grande do Norte +50 expansion collected on 12/12/2026 (215 new lodgings for the five EXISTING destinations Natal, Praia da Pipa/Tibau do Sul, São Miguel do Gostoso, Touros and Maracajaú, discovered via Google Places; diária only where published in R$ — 65 houses enter 'sob consulta'; divergences recorded side by side on each ficha, never averaged; WhatsApp only where the source explicitly labels it — 5 houses; Touros closed at 22/50 and Maracajaú at 43/50 because the municipalities' real commercial supply was exhausted in the sources, never padded; the permanently closed Pousada Barulho do Mar is NOT loaded; no hotel photos in this round). Nothing is deleted or overwritten: a house is inserted only when its normalized name is not already present in the destination, so owner edits and the curated base rows are preserved. Guarded by a settings marker.",
    request: z.object({}),
    response: z.object({
      ok: z.literal(true),
      loaded: z.boolean(),
      destinations: z.number(),
      hotels: z.number(),
    }),
    async handler(ctx): Promise<{
      ok: true;
      loaded: boolean;
      destinations: number;
      hotels: number;
    }> {
      const db = ctx.db<typeof schema>();
      const result = await loadExpansaoRN(db);
      await applyEstabCoords(db);
      ctx.invalidateQueries();
      return { ok: true, ...result };
    },
  }),

  loadRestaurantesRNBase: defineAction({
    description:
      "One-time INSERT-ONLY load of the Rio Grande do Norte restaurant collection of 12/12/2026 (179 new establishments for the five EXISTING destinations Natal, Praia da Pipa/Tibau do Sul, São Miguel do Gostoso, Touros and Maracajaú; rating and review count always together with the source labeled per ficha — Google or TripAdvisor, 12/12/2026; coordinates only where the collection brings them, so houses without coordinates stay out of the radius search and are listed as pendencies; closed/excluded houses from the collection files are NOT loaded). Nothing is deleted or overwritten: a house is inserted only when its normalized name is not already present in the destination, so owner edits and the curated base rows are preserved. The load also applies the 10 collected completions to fichas already in the app (rating+volume for Camarões, Mangai, Tábua de Carne and O Pajé; coordinates for Ponta do Pirambu, Candieiro, Buji Bar and Parrachos Praia Clube, which enter the radius search; site for Amô; phone for Caxangá) — collected fields only, never overwriting an existing value with an empty one, and the response reports how many completions were applied. Restaurante Recanto do Farol (Touros) is NOT touched: the collection did not locate that house in Touros. Guarded by a settings marker.",
    request: z.object({}),
    response: z.object({
      ok: z.literal(true),
      loaded: z.boolean(),
      destinations: z.number(),
      establishments: z.number(),
      updates: z.number(),
    }),
    async handler(ctx): Promise<{
      ok: true;
      loaded: boolean;
      destinations: number;
      establishments: number;
      updates: number;
    }> {
      const db = ctx.db<typeof schema>();
      const result = await loadRestaurantesRN(db);
      await applyEstabCoords(db);
      ctx.invalidateQueries();
      return { ok: true, ...result };
    },
  }),

  loadParanaBase: defineAction({
    description:
      "One-time INSERT-ONLY load of the Paraná catalog of 12/12/2026 — the FIRST load of the South: 13 destinations (Curitiba, Foz do Iguaçu, Ilha do Mel, Morretes, Antonina, Guaratuba, Matinhos/Caiobá, Pontal do Paraná, Ponta Grossa/Vila Velha, Tibagi, Prudentópolis, Londrina and Maringá) with 130 lodgings, 95 establishments and 83 tours collected with source and date in ~/workspace/axis-travel/dados_reais_2027-02-12/base_parana_{curitiba,litoral,foz,interior_norte}.md. 73 of the 130 lodgings enter 'sob consulta' (every ficha of Ilha do Mel and Matinhos/Caiobá; Pontal do Paraná's aggregator showed USD only — never converted — and its repeated aggregator ratings were not used as notes). Facts and fees respected: no municipal tourism tax is in force in any of the 13 destinations (Curitiba has only the never-sanctioned 2021 bill; Morretes' studied tax was never confirmed in an official 2026 source); the Ilha do Mel preservation fee (State Law 22.315/2025) is NOT charged in Dec/2026 — collection postponed, no date; Cataratas do Iguaçu (BR) R$ 121 Brasil/Mercosul since 19/12/2025, online only; the Guaratuba–Matinhos ferry is EXTINCT (Guaratuba Bridge opened 01/05/2026, NO toll); Itaipu Iluminada is paused since Aug/2026 and Itaipu prices are left 'sob consulta' because the official site contradicts itself; Vila Velha and Buraco do Padre prices are also 'sob consulta' because recent sources diverge — divergences are recorded in the fichas, never resolved by fiat. Nothing is deleted or overwritten: a destination row is created only when absent and each ficha is inserted only when its normalized name is not already present in the destination, so owner edits survive. No photos were collected for Paraná — no destination media in this load. Guarded by the 'parana_v1' settings marker.",
    request: z.object({}),
    response: z.object({
      ok: z.literal(true),
      loaded: z.boolean(),
      destinations: z.number(),
      hotels: z.number(),
      establishments: z.number(),
      tours: z.number(),
      menuItems: z.number(),
    }),
    async handler(ctx): Promise<{
      ok: true;
      loaded: boolean;
      destinations: number;
      hotels: number;
      establishments: number;
      tours: number;
      menuItems: number;
    }> {
      const db = ctx.db<typeof schema>();
      const result = await loadParana(db);
      await applyEstabCoords(db);
      ctx.invalidateQueries();
      return { ok: true, ...result };
    },
  }),

  loadSantaCatarinaBase: defineAction({
    description:
      "One-time INSERT-ONLY load of the Santa Catarina catalog of 12/12/2026 — the SECOND load of the South: 15 destinations (Florianópolis, Balneário Camboriú, Itajaí, Penha, Itapema e Porto Belo, Bombinhas, Blumenau, Pomerode, Joinville, São Francisco do Sul, Urubici, São Joaquim, Garopaba, Imbituba e Praia do Rosa and Laguna) with 171 lodgings, 121 establishments and 108 tours collected with source and date in ~/workspace/axis-travel/dados_reais_2027-02-12/base_santacatarina_{capital_ilha,litoral_norte,vale_serra,sul}.md. 33 of the 171 lodgings enter 'sob consulta' (per-ficha count; the collection header's 139/32 split diverges — the fichas govern). Joinville is the weakest destination (only 2 of 11 lodgings with a published rate; two hotels carry aggregator-only ratings) and São Francisco do Sul's rates are an aggregator's AVERAGE prices, never tariffs — both flagged in the fichas and pendências. Facts and fees respected: Bombinhas' preservation fee IS in force in the season (15/11/2026–15/04/2027: R$ 40/car · R$ 5/motorcycle · R$ 200/bus, LC 185/2013, charged per vehicle/plate); Ilha do Campeche summer landing fee R$ 35/person since 19/11/2026 (Portaria Floram 046/2026) with the boat crossing NOT included and its total unpublished — the ficha carries the fee only, with the caveat; Parque Nacional de São Joaquim entry is FREE with online vehicle booking + printed authorization pickup in Urubici; the Farol de Santa Marta internal visit resumed in Dec/2026 by appointment only (Marinha); right-whale season is JULY–NOVEMBER — no sighting is ever promised in December and whale boat tours are excluded; Garopaba/Imbituba/Laguna have no visitor fee in force (Garopaba's Selo Turístico applies only to excursion vehicles); the Museu Nacional do Mar (São Francisco do Sul) status is uncertain and its ficha carries no price; divergent prices (Beto Carrero by date/lot, Unipraias, Laguna museum tickets R$ 2 × 5 × 8 × 10, Véu de Noiva) are recorded in the fichas, never resolved by fiat. Nothing is deleted or overwritten: a destination row is created only when absent and each ficha is inserted only when its normalized name is not already present in the destination, so owner edits survive. No photos were collected for Santa Catarina — no destination media in this load, and no official priced menus. Guarded by the 'santacatarina_v1' settings marker.",
    request: z.object({}),
    response: z.object({
      ok: z.literal(true),
      loaded: z.boolean(),
      destinations: z.number(),
      hotels: z.number(),
      establishments: z.number(),
      tours: z.number(),
      menuItems: z.number(),
    }),
    async handler(ctx): Promise<{
      ok: true;
      loaded: boolean;
      destinations: number;
      hotels: number;
      establishments: number;
      tours: number;
      menuItems: number;
    }> {
      const db = ctx.db<typeof schema>();
      const result = await loadSantaCatarina(db);
      await applyEstabCoords(db);
      ctx.invalidateQueries();
      return { ok: true, ...result };
    },
  }),

  loadRioGrandeDoSulBase: defineAction({
    description:
      "One-time INSERT-ONLY load of the Rio Grande do Sul catalog of 12/12/2026 — the THIRD load of the South, completing the region: 12 destinations (Porto Alegre, Gramado, Canela, Nova Petrópolis, Bento Gonçalves, Garibaldi, Cambará do Sul, Torres, Pelotas, Santa Maria, São Miguel das Missões and São José dos Ausentes) with 138 lodgings, 92 establishments and 79 tours collected with source and date in ~/workspace/axis-travel/dados_reais_2027-02-12/base_riograndedosul_{serra_gaucha,capital_litoral,interior_missoes}.md. The collection counted 139 lodgings and 93 establishments: Castello Benvenutti appears in two bases (Bento guide R$ 800 × R$ 630 inside it, plus the Garibaldi/Vale base at R$ 700) and is loaded ONCE, in Bento, with all three rates in the ficha; Valle Rústico's Garibaldi listing is only a cross-reference to the Bento record — hence 138/92 in the load. Gramado (gra) already existed in the base seed with Porto Alegre hotels filed as its flight base: the fresh seed replaces the destination in place (flight snap LATAM R$ 1,622 preserved, snapNote corrected) and carries the 14 real Gramado lodgings, while Porto Alegre becomes its own destination (poa, 14 hotels); on an already-seeded database this insert-only load does NOT remove the old misfiled rows under gra — flagged in RS_PENDENCIAS for manual cleanup if wanted. Fee facts respected: NO RS municipality charges a visitor fee in force — Gramado's Tourism Tax was REVOKED by Lei Municipal 4.522/2026 (sanctioned 19/01/2026) and is never charged; Cambará do Sul has no preservation fee; the Parque da Guarita (Torres) charge is per-vehicle PARKING (pedestrians/cyclists free, seasonal table in the ficha), not an entry fee. Divergences are recorded side by side in the fichas, never resolved by fiat: Maria Fumaça R$ 237 × R$ 260 × 'a partir de' R$ 280 (ficha carries no fixed price; Natal Sobre Trilhos R$ 393 on the four December Saturdays); Aparados da Serra entry ICMBio R$ 97 × Urbia R$ 107 × tourism portal R$ 112 (no fixed price in the fichas; Itaimbezinho closes Mondays, Fortaleza Tuesdays); Sítio São Miguel — Prefeitura R$ 10/R$ 5 × tourism portal reproduced Nov–Dec/2026 saying FREE by Iphan determination × guides R$ 14/R$ 7 — the ficha sells it NEITHER as paid nor as free and carries the open divergence; Museu da Baronesa (Pelotas) is CLOSED (management, Jul/2025; IPHAE 'em obras') and is out of every list — only the free public park around it is a tour. Lodgings without a published R$ rate enter 'sob consulta' and foreign-currency aggregator prices were NEVER converted (Pelotas' Curi/Jacques Georges/Manta, Santa Maria's Dom Rafael Express in euros, Itaimbé Palace, Morotin/Altadomo); Torres' 11 of 12 Booking ratings came WITHOUT review counts and are stored with aval null and the warning in fonteNota; external ratings always carry their review count when the source gives one. WhatsApp numbers are stored only where the source labels them as WhatsApp. Nothing is deleted or overwritten: a destination row is created only when absent and each ficha is inserted only when its normalized name is not already present in the destination, so owner edits survive. No photos were collected for Rio Grande do Sul — no destination media in this load, and no official priced menus (RS restaurants rarely publish prices). Guarded by the 'riograndedosul_v1' settings marker.",
    request: z.object({}),
    response: z.object({
      ok: z.literal(true),
      loaded: z.boolean(),
      destinations: z.number(),
      hotels: z.number(),
      establishments: z.number(),
      tours: z.number(),
      menuItems: z.number(),
    }),
    async handler(ctx): Promise<{
      ok: true;
      loaded: boolean;
      destinations: number;
      hotels: number;
      establishments: number;
      tours: number;
      menuItems: number;
    }> {
      const db = ctx.db<typeof schema>();
      const result = await loadRioGrandeDoSul(db);
      await applyEstabCoords(db);
      ctx.invalidateQueries();
      return { ok: true, ...result };
    },
  }),

  loadGoiasDfBase: defineAction({
    description:
      "One-time INSERT-ONLY load of the Goiás + Distrito Federal catalog of 12/12/2026 — the FIRST load of the Centro-Oeste (macroregion 'centro-oeste'): 10 NEW destinations (Goiânia, Anápolis, Pirenópolis, Cidade de Goiás, Alto Paraíso de Goiás, Vila de São Jorge, Cavalcante, Caldas Novas, Rio Quente and Brasília) with 133 lodgings, 77 establishments and 66 tours collected with source and date in ~/workspace/axis-travel/dados_reais_2027-02-12/base_goias_{capital_serras,chapada_termas}.md and base_distritofederal.md. The base seed's generic 'Chapada dos Veadeiros' destination (cha) is NOT touched — Alto Paraíso, Vila de São Jorge and Cavalcante are their own destinations; the overlap is registered in GODF_PENDENCIAS for the owner's merge call. Collection dedupes applied: Caldas Novas' Riviera Park Hotel (WAM) and the 'Privé Riviera Park Hotel' listing are the SAME hotel and enter ONCE ('Riviera Park Hotel by WAM Experience', no R$ rate — KAYAK showed only US$, never converted); Hotel Turismo in Rio Quente is the Refúgio Grand Premium (name kept from the house's own booking engine) and enters once; 'Park Imperial Suites' is Radisson Blu Brasília's FORMER name and is excluded; Brasília's Hotel Nacional is CLOSED until the 2028 reopening and is out of every list. Fee facts respected: the ONLY visitor fee in force is Alto Paraíso's TCA (Lei Complementar 064/2024, R$ 20 per person for up to 7 days, municipality-wide including São Jorge — charged once as the destinations' taxaUnica on alp and vsj); Caldas Novas' TPA was REVOKED on 01/01/2025 without ever being charged; Rio Quente's R$ 2.40 environmental fee lives INSIDE the Hot Park ticket (Lei 46/2021) and is flagged there, with the mandatory × optional divergence recorded; the DF has NO general district tourism tax — only per-hotel charges found (Like Ü R$ 3.00 + 5% ISS) stay inside the hotel fichas. Divergences are recorded side by side in the fichas, never resolved by fiat: the Kalunga Santa Bárbara ticket R$ 55 (in-person, Dec/2026) × ~R$ 65 online/~R$ 75 on site PERSISTS after revalidation (the community's Ecobooking platform did not answer — fichas carry NO fixed price; guide ~R$ 200/group corroborated; Capivara R$ 43 corroborated; the combo R$ 88 corroborated); Parque Nacional da Chapada dos Veadeiros is Parquetur/ICMBio R$ 49/24.50/5 with date-only tickets, while private Chapada attractions charge their own entry (Vale da Lua R$ 50, Fazenda São Bento R$ 80) and Catarata dos Couros is free-entry BUT requires a paid local conductor with NO published standalone rate (never budgeted as free); Hot Park is DYNAMIC (R$ 188.10 advance × R$ 269 same-day at the collection) and closes on Thursdays; diRoma Acqua Park is R$ 140 at the official store with the half-price divergence R$ 70 × R$ 65 open. DATED FACTUAL ALERTS, not normal sellable tours: Parque Nacional de Brasília's Areal and Pedreira pools are INTERDICTED since 24/02/2026 (temporary ticket R$ 20/R$ 10 until reopening; the regular R$ 40/R$ 20 table returns with it) and the Torre de TV mirante is CLOSED for elevator modernization with no reopening date — both fichas say so plainly. Lodgings without a published R$ rate enter 'sob consulta' and foreign-currency prices were NEVER converted; external ratings always carry their review count when the source gives one, and 0–5 ratings without a count are stored as no rating at all; WhatsApp numbers are stored only where the source labels them as WhatsApp (Quinta Santa Bárbara, Cavaleiro dos Pireneus, Manacá, and the Bonsucesso and Rosário tour fichas as cited by the guides). Nothing is deleted or overwritten: a destination row is created only when absent and each ficha is inserted only when its normalized name is not already present in the destination, so owner edits survive. No photos were collected for GO+DF — no destination media in this load, and no official priced menus. Guarded by the 'goiasdf_v1' settings marker.",
    request: z.object({}),
    response: z.object({
      ok: z.literal(true),
      loaded: z.boolean(),
      destinations: z.number(),
      hotels: z.number(),
      establishments: z.number(),
      tours: z.number(),
      menuItems: z.number(),
    }),
    async handler(ctx): Promise<{
      ok: true;
      loaded: boolean;
      destinations: number;
      hotels: number;
      establishments: number;
      tours: number;
      menuItems: number;
    }> {
      const db = ctx.db<typeof schema>();
      const result = await loadGoiasDf(db);
      await applyEstabCoords(db);
      ctx.invalidateQueries();
      return { ok: true, ...result };
    },
  }),

  loadMatoGrossoBase: defineAction({
    description:
      "One-time INSERT-ONLY load of the Mato Grosso catalog of 12/12/2026 (Centro-Oeste, macroregion 'centro-oeste'): 8 NEW destinations (Cuiabá, Santo Antônio de Leverger, Chapada dos Guimarães, Nobres, Poconé, Cáceres, Barra do Garças and Alta Floresta) with 92 lodgings, 59 establishments and 55 tours collected with source and date in ~/workspace/axis-travel/dados_reais_2027-02-12/base_matogrosso_capital_chapada_nobres.md and base_matogrosso_pantanal_araguaia_amazonia.md. The task's 8th named destination, Rondonópolis, has NO collected base anywhere — NOTHING was invented for it; the base's actual 8th destination is Santo Antônio de Leverger and the gap is registered in MT_PENDENCIAS. Collection dedupes applied: Peixaria Ribeiro and Restaurante e Peixaria Arrea (Poconé) share address, phone and coordinates and enter ONCE with the probable-same-house note; the Sesc Porto Cercado hotel is fichado in POCONÉ (its seat), not in Barão de Melgaço; the Amazon Aeroporto Hotel sits in VÁRZEA GRANDE and was never counted as Cuiabá. Fee facts respected: NO visitor fee is in force in any of the 8 municipalities (Nobres' FUMTUR 10% is EMBEDDED in the tabelado Voucher Único prices — Lei 1.420/2016 — so no taxaUnica is charged again; Chapada's municipal voucher law covers agency emission only, with no visitor value located); Chapada dos Guimarães National Park entry is FREE in every attraction (ICMBio, Protocolo 01/2026 — no ticket and no park voucher; Cidade de Pedra, Vale do Rio Claro and Morro de São Jerônimo require an authorized conductor, and the park closes on 24, 25 and 31/12 and 01/01); the Transpantaneira (MT-060) is a public state road with NO toll (the 'R$ 10 fee' is a debunked blog rumor); Barra do Garças' Águas Quentes official ticket is R$ 10/R$ 5 (the ~R$ 30 readjustment reported in Apr/2026 is only a STUDY, NOT in force, and no 'R$ 30 preservation fee' was located in any official source). DATED FACTUAL ALERTS, not normal sellable offers: the MT PIRACEMA (SEMA-MT, Resolução CEPESCA nº 1/2026) runs 01/10/2026–31/01/2027 and the Paraguai border stretches follow the federal rule until 29/02 — fishing tours are NOT sellable in Dec–Jan, not even catch-and-release, and the Rio Cuiabá is closed to fishing YEAR-ROUND (State Law 12.197/2023); outside the defeso the cota zero of Lei 12.434/2024 applies; PESA Serra Azul's status is DIVERGENT (Mirante do Cristo 'confirm before going'; the Córrego Avoadeira waterfalls trail is NOT sellable without direct SEMA-MT confirmation; the Gruta dos Pezinhos stays out — interdicted); Araguaia beaches are SEASONAL (Jul–Sep) and are flagged do-not-sell in December; Fazenda Descalvados' visitation is NOT confirmed and its ficha is an alert, not a product; PN Pantanal Matogrossense visitation is exceptional and ICMBio-authorization-only. Divergences are recorded side by side in the fichas, never resolved by fiat: the Aroe Jari cave ticket is R$ 220/pessoa at the operator's ticket office × ~R$ 265 on a guide (old R$ 65–130 blog values EXCLUDED as outdated — the ficha carries NO fixed price); Cristalino Lodge sells a per-person PACKAGE (R$ 3.500/pessoa/noite, green season 2026, Standard double — never a plain diária) and its Fundação Cristalino fee diverges R$ 660 × R$ 930 × US$ 120/2025 (never converted); Morro dos Ventos' per-vehicle fee diverges R$ 60 × R$ 50. Lodgings without a published R$ rate enter 'sob consulta' (Cáceres 11/11 and Leverger 5/5 have NONE) and foreign-currency prices were NEVER converted (Delmond, Intercity Cuiabá and the Canoas Hotel US$ snapshots were discarded); external ratings always carry their review count when the source gives one, 0–5 ratings without a count are stored as no rating at all, and samples the base itself marks as unusable (e.g. 5,0/5 with 3–9 reviews) are recorded in the ficha text but not launched; WhatsApp numbers are stored only where the source labels them as WhatsApp (São José and Célio in Leverger, the ICMBio park contact, Paolla and Casa do Tio in Alta Floresta, Cantinho de Casa's WhatsApp link number with the divergence recorded, and Coco Bambu Cuiabá's guide-labeled number). Nothing is deleted or overwritten: a destination row is created only when absent and each ficha is inserted only when its normalized name is not already present in the destination, so owner edits survive. No photos were collected for MT — no destination media in this load, and no official priced menus. Guarded by the 'matogrosso_v1' settings marker.",
    request: z.object({}),
    response: z.object({
      ok: z.literal(true),
      loaded: z.boolean(),
      destinations: z.number(),
      hotels: z.number(),
      establishments: z.number(),
      tours: z.number(),
      menuItems: z.number(),
    }),
    async handler(ctx): Promise<{
      ok: true;
      loaded: boolean;
      destinations: number;
      hotels: number;
      establishments: number;
      tours: number;
      menuItems: number;
    }> {
      const db = ctx.db<typeof schema>();
      const result = await loadMatoGrosso(db);
      await applyEstabCoords(db);
      ctx.invalidateQueries();
      return { ok: true, ...result };
    },
  }),

  loadMatoGrossoSulBase: defineAction({
    description:
      "One-time INSERT-ONLY load of the Mato Grosso do Sul catalog of 12/12/2026 (Centro-Oeste, macroregion 'centro-oeste'): 8 NEW destinations (Campo Grande, Ponta Porã, Corumbá, Aquidauana, Miranda, Bonito, Jardim and Bodoquena) with 95 lodgings, 59 establishments and 54 tours collected with source and date in ~/workspace/axis-travel/dados_reais_2027-02-12/base_matogrossodosul_bonito_bodoquena.md and base_matogrossodosul_pantanal_capital.md. The cut follows the collected base: Ponta Porã and Miranda are their own destinations and Anastácio has NO fichas in the base (twin city of Aquidauana, not a separate destination). One listed establishment was EXCLUDED by the base itself: the Bonito restaurant 'Zet's' has literally no data anywhere (name, address, contact or rating) — existence unconfirmed, registered in MS_PENDENCIAS; Bonito therefore enters 8 of its 9 listed establishments. Fee facts respected: ALL Bonito/Jardim/Bodoquena tours run on the VOUCHER ÚNICO (Lei 695/1995 + Resolução COMTUR 09/1995 — sale ONLY through accredited agencies, tabelado baixa×alta prices, NO sale at the gate; transport and the TCA are NOT included); Bonito's TCA (Taxa de Conservação Ambiental, LC 162/2021 + Decreto 412/2025) is R$ 15/person/day of tour in force since 20/12/2025, paid online only, and is the ONLY visitor fee launched in this load (taxaDia 15 on Bonito only — its incidence on Jardim/Bodoquena-only tour days is NOT officially confirmed, so those destinations do NOT auto-charge it; the gap is registered in MS_PENDENCIAS); NO municipal visitor fee was located for Corumbá, Aquidauana, Miranda, Jardim, Bodoquena or Ponta Porã — an honest 'not located' status, never an invention; the Estrada Parque Pantanal is a public road with NO toll (the toll floated in 2019 was never charged; the Porto da Manga ferry is paid separately, value not captured); the Refúgio Ecológico Caiman's R$ 500/person 'taxa ambiental' is the LODGE's private fee, never a destination fee. DATED FACTUAL ALERTS in the fichas: the MS PIRACEMA (IMASUL) runs 05/11–28/02 (Paraná channel 01/11–28/02) and prohibits ALL fishing including catch-and-release — fishing is NOT sellable Nov–Feb, no fishing tour enters the offer, and the alerts sit on the affected fichas (San Francisco's piranha fishing, Aquidauana fazenda packages, the Corumbá boat ride); Lagoa Misteriosa is SUSPENDED in December 2026 (algae, mid-October to mid-April, per the attraction's official FAQ; release decided week by week) and both its fichas (flotation and diving) carry the dated alert; December is FLOOD season in the Pantanal — fauna disperses, Onçafari sightings are never guaranteed, fazenda programs switch to boats and Estrada Parque access turns 4x4/boat; the Balneário Municipal de Bonito closes when the Rio Formoso rises and the Balneário Prudente Corrêa (Bodoquena) was REOPENING in Dec/2026 after the November rains. Paraguay fichas (Hotel Casino Amambay, Shopping China, Cerro Corá park) enter under Ponta Porã MARKED as Paraguay, exactly as the base carries them, with the US$ 500/traveler land customs quota (Receita Federal, updated 27/11/2026) recorded. Pantanal fazenda prices are per-person/period PACKAGES with full board, recorded as packages in the fichas and NEVER converted into a diária. Divergences are recorded side by side, never resolved by fiat (Hotel Arte da Natureza R$ 545 × R$ 880; Aquário Natural tables; Estância Mimosa lunch; Cachoeiras Serra da Bodoquena baixa R$ 360 × R$ 340; Novotel Campo Grande). Lodgings without a published rate enter 'sob consulta' (Jardim 8/10 and Bodoquena 10/10 have none); external ratings always carry their review count, ratings without a count are not launched, and samples the base itself disqualifies (5,0/5 with 1–9 reviews) are recorded in the ficha text but not launched; WhatsApp numbers are stored only where the source labels them as WhatsApp. Nothing is deleted or overwritten: a destination row is created only when absent and each ficha is inserted only when its normalized name is not already present in the destination, so owner edits survive. No photos were collected for MS — no destination media in this load, and no official priced menus. Guarded by the 'matogrossodosul_v1' settings marker.",
    request: z.object({}),
    response: z.object({
      ok: z.literal(true),
      loaded: z.boolean(),
      destinations: z.number(),
      hotels: z.number(),
      establishments: z.number(),
      tours: z.number(),
      menuItems: z.number(),
    }),
    async handler(ctx): Promise<{
      ok: true;
      loaded: boolean;
      destinations: number;
      hotels: number;
      establishments: number;
      tours: number;
      menuItems: number;
    }> {
      const db = ctx.db<typeof schema>();
      const result = await loadMatoGrossoSul(db);
      await applyEstabCoords(db);
      ctx.invalidateQueries();
      return { ok: true, ...result };
    },
  }),

  loadRondoniaBase: defineAction({
    description:
      "One-time INSERT-ONLY load of the Rondônia catalog of 12/12/2026 (Norte, macroregion 'norte' — the first Norte load): 5 NEW destinations (Porto Velho, Guajará-Mirim, Ji-Paraná, Cacoal and Vilhena) with 52 lodgings, 35 establishments and 33 tours collected with source and date in ~/workspace/axis-travel/dados_reais_2027-02-12/base_rondonia.md. The cut follows the collected base exactly (the 5 municipalities with full fichas; cited complements NOT counted by the base — extra Porto Velho hotels from the guide, Cacoal and Vilhena complements — stay out and are registered in RO_PENDENCIAS). Fee facts respected: NO municipal visitor fee was located for any of the 5 municipalities, and Porto Velho's fee status is honestly 'NOT VERIFIED' in this round (the specific search failed on the tool's rate limit) — different from nonexistent; all fee fields are zero, never invented. Verified facts in the fichas: the Guajará-Mirim ↔ Guayaramerín (BOLIVIA) crossing OPERATES on the Mamoré (foot passenger R$ 15 — ticket recorded 14/10/2026, children up to 5 free per a Nov/2026 video report; vehicles under the ANTAQ ceiling table, Acórdão 415/2026, DOU 30/07/2026 — ceilings, not necessarily counter prices; the Nomadia guide's '≈ R$ 30' is an estimate for the outing as a whole, kept as a recorded divergence); the binational bridge is under planning/construction and is NOT a current road access; the exact documents required to cross to Bolivia were NOT verified in an official source in this round (only a guide's generic 'bring a document') — NO ficha promises an RG/passport rule, and the official check (PF/Itamaraty) is the priority pendency. THERE IS NO TRAIN RIDE IN GUAJARÁ-MIRIM: the Madeira-Mamoré railway was deactivated in 1972 (IPHAN) and no passenger train links the two cities; the short locomotive ride that operates is ONLY in Porto Velho's EFMM complex, free per the Prefeitura (Dec/2026), with a DIVERGENT operating day between sources (Saturdays × alternate Sundays, recorded side by side — check the PVH+ app before going). Guajará's Historical Museum is reported CLOSED/abandoned for 6+ years (Jan/2026 report; Wikipedia still lists it as a museum in use — divergence recorded, the 2026 evidence governs), so the 1912 station enters as an EXTERIOR visit only, with no interior/hours promise. Porto Velho is nearly all FREE (EFMM complex, museum via free Sympla ticket, Três Caixas D'Água, both markets, cathedral, Rondon memorial); the only paid tour, the Madeira boat ride, has ONLY divergent guide estimates (R$ 40 × R$ 80, possibly different products, no official operator price) and enters preco: null with the divergence recorded — the aggregator's R$ 10.73 was excluded by the base as incompatible. Cacoal Selva Park EXISTS AND OPERATES (official site active, SETUR-RO): guests have the water park included, walk-in ticket unpublished → sob consulta. EXCLUDED by the base itself: 'Cachoeira dos Três Tombos' and 'Cachoeira das Araras' (Vilhena — NOT confirmed in any source consulted on 12/12/2026; a viral video with images from other places was debunked by locals, and NONE of its images/attractions were used), Cachoeira do Protázio (Cacoal — name only in one guide, unconfirmed), Cascata do Rio Tapanã (name only), Vilhena's 'Lagoa Azul' (it lies in Mato Grosso), the Guajará museum interior (closed), the EFMM as an intercity line (deactivated 1972), Ji-Paraná's Hostel D'Avila (health/social lodging, outside the tourist cut) and the cities' motels. The Paiter Cultural Space (Cacoal) sits INSIDE the Sete de Setembro Indigenous Land — it enters as a cultural reference with the mandatory authorization/mediation caveat, never as an open-door tour. The base carries NO sellable fishing tour and NO Madeira/Mamoré fishing/defeso rules in this round — no fishing rule was invented (pendency). Divergences are recorded side by side, never resolved by fiat (L'acordes address BR-364 8250 × Rua Guanabara 219; Hotel Porto Madeira's two addresses; Slaviero's three diárias; Simoni's two addresses in Ji-Paraná; Hotel Colorado's street number 3586 × 3570 in Vilhena; the EFMM schedules; the boat prices). Lodging rates: NONE is an official closed rate — Porto Velho 13/13 carry some published value (11 guide 'a partir de' + 1 platform date price), Guajará-Mirim 1/8, Ji-Paraná 0/10, Cacoal 1/10 (aggregator), Vilhena 1/10 (aggregator average); the rest enter 'sob consulta'. External ratings always carry their review count; 0–5 ratings with a count are converted ×2 with the conversion declared in fonteNota; 0–10 ratings published WITHOUT a count (all the Pé na Estrada Booking snapshots for Ji-Paraná and Vilhena) enter with aval: null and the warning in fonteNota; samples the base itself disqualifies ('não usar como nota consolidada' — Porto Madeira Google 5.0/5 in 4, Pousada Tropical 5.0/5 in 2, Hotel Paraná 5.0/5 in 1) are recorded in the ficha text but not launched; restaurant prices shown in visit videos (Simoni's, La Varanda) are recorded as visit prices, never as official menus (ticket: null). WhatsApp numbers are stored only where the source labels them as WhatsApp (Guajará Pousada, Pousada Tropical, Cacoal Selva Park, Hotel Amazonas de Cacoal's second number, Bar e Restaurante da Neide, Sabor da Roça). The collection hit the search rate limit (HTTP 429) mid-round — the complementary Places/Booking round in a closed date is mandatory before commercial use and is pendency nº 1. Nothing is deleted or overwritten: a destination row is created only when absent and each ficha is inserted only when its normalized name is not already present in the destination, so owner edits survive. No photos were collected for RO — no destination media in this load (extra care for Vilhena: debunked fake images circulate), and no official priced menus (RO_MENUS empty; the Casarão do Peixe Goomer menu is cited by the source but was NOT opened). Guarded by the 'rondonia_v1' settings marker.",
    request: z.object({}),
    response: z.object({
      ok: z.literal(true),
      loaded: z.boolean(),
      destinations: z.number(),
      hotels: z.number(),
      establishments: z.number(),
      tours: z.number(),
      menuItems: z.number(),
    }),
    async handler(ctx): Promise<{
      ok: true;
      loaded: boolean;
      destinations: number;
      hotels: number;
      establishments: number;
      tours: number;
      menuItems: number;
    }> {
      const db = ctx.db<typeof schema>();
      const result = await loadRondonia(db);
      await applyEstabCoords(db);
      ctx.invalidateQueries();
      return { ok: true, ...result };
    },
  }),

  loadTocantinsBase: defineAction({
    description:
      "One-time INSERT-ONLY load of the Tocantins catalog of 12/12/2026 (Norte, macroregion 'norte' — the second Norte load): 6 NEW destinations (Palmas, Taquaruçu, Natividade, Mateiros/Jalapão, São Félix do Tocantins and Ponte Alta do Tocantins) with 51 lodgings, 32 establishments and 37 tours collected with source and date in ~/workspace/axis-travel/dados_reais_2027-02-12/base_tocantins.md. The cut follows the collected base exactly — the brief also expected Araguaína, Dianópolis/Rio da Conceição and Pium/Lagoa do Japonês as destinations, but the base carries NO collection for them (Pium appears only in the Araguaia context; Lagoa do Japonês is in Pindorama and enters as a tour of the Ponte Alta region, as the base registers it); the divergence is recorded in TO_PENDENCIAS. LOCKED FACTS from the base: the Jalapão Dunes and Serra do Espírito Santo (Parque Estadual do Jalapão, Naturatins IN 02/2024) require advance booking + a VOUCHER (voucherturistico.com.br) + an accredited guide/local conductor — including for independent travelers; voucher issuance resumed in Oct/2026; reported caps are 600 visitors/day (Dunes) and 250/day (Serra); the park entry fee was NOT confirmed in an official source in this round (the 'no entry fee' claim is guide data), so no ficha promises free entry and no fee is charged; Mateiros' Taxa de Turismo Sustentável (TTS) is SUSPENDED by a TJ-TO court order (2026) and is NOT charged. The Araguaia National Park / Ilha do Bananal is CLOSED to visitation (ICMBio, updated 27/10/2026 — overlap with Indigenous Lands, Karajá/Iny and Javaé peoples) and is NOT registered as a destination or a tour — never sold, never promised. Fervedouros are private/community properties with per-property rules, capacity (4–10 people at a time, 15–20 min stays) and prices (R$ 20–25 in the classic Mateiros pools per guides; Alecrim R$ 10 via a third-party guide; Bela Vista DIVERGES ~R$ 25–40 × ~R$ 30 and its official site does NOT publish the walk-in price — sob consulta), no sunscreen/repellent in the water, cash recommended (weak signal); the Jalapão requires 4×4 in practice (sand roads; asphalt only up to Ponte Alta; Palmas–Mateiros is 8–10h of real road). Palmas' lake attractions are free at the beach (Praça dos Girassóis, Parque Cesamar and Parque dos Povos Indígenas are free per the Prefeitura; the Ilha do Canela crossing is ~R$ 100 per a guide ESTIMATE with mandatory consumption reported by a visitor — confirm at Píer 1, never a tariff). Taquaruçu waterfall fees DIVERGE across sources (Roncadeira/Escorrega Macaco: R$ 15 × R$ 18–25 × R$ 20 × R$ 30; rapel R$ 120–150 historic range) and are recorded side by side, never averaged. Natividade's lodging base is structurally small (the official 2026 municipal list — Diário Oficial Ed. 630, 11/08/2026 — has only 6 lodgings; the load carries 7 with one from a guide, none with a published rate). Formiga Ecolodge (Mateiros) and Fazenda Ecológica (Taquaruçu) were NOT confirmed in any source consulted — excluded, no ficha invented. Foreign-currency values were discarded WITHOUT conversion (Hotel Serra Geral's 'from US$ 28'); old 2018/2019 values were excluded from the rate fields and kept only as flagged history in the ficha text. Only ONE official house-site rate in the whole load (Bela Vista, São Félix: R$ 330 single — 514/554/630 for the other room types recorded in the ficha — with meals at R$ 60/person published on the official site); lodging rates elsewhere are guide 'a partir de' snapshots or 'sob consulta' (Taquaruçu 0/8 and Natividade 0/7 with any rate). External ratings always carry their review count; 0–5 ratings with a count are converted ×2 with the conversion declared in fonteNota; 0–10 ratings published WITHOUT a count enter with aval: null and the warning in fonteNota. WhatsApp numbers are stored only where the source labels them as WhatsApp (Hplus, Girassol Plaza via the TJTO page, Estação do Marisco, Bela Vista via wa.me on the official site). NO municipal visitor fee was located for any of the 6 destinations — all fee fields are zero, never invented. The collection hit the search rate limit (HTTP 429) mid-round — the complementary Places/Booking round in a closed date is mandatory before commercial use and is pendency nº 1. Nothing is deleted or overwritten: a destination row is created only when absent and each ficha is inserted only when its normalized name is not already present in the destination, so owner edits survive. No photos were collected for TO (TO_DEST_MEDIA empty) and only one menu item (a dated official promo of Estação do Marisco, Palmas). Guarded by the 'tocantins_v1' settings marker.",
    request: z.object({}),
    response: z.object({
      ok: z.literal(true),
      loaded: z.boolean(),
      destinations: z.number(),
      hotels: z.number(),
      establishments: z.number(),
      tours: z.number(),
      menuItems: z.number(),
    }),
    async handler(ctx): Promise<{
      ok: true;
      loaded: boolean;
      destinations: number;
      hotels: number;
      establishments: number;
      tours: number;
      menuItems: number;
    }> {
      const db = ctx.db<typeof schema>();
      const result = await loadTocantins(db);
      await applyEstabCoords(db);
      ctx.invalidateQueries();
      return { ok: true, ...result };
    },
  }),

  loadAcreBase: defineAction({
    description:
      "One-time INSERT-ONLY load of the Acre catalog of 12/12/2026 (Norte, macroregion 'norte' — the third Norte load): 5 NEW destinations (Rio Branco, Xapuri, Brasiléia, Cruzeiro do Sul and Assis Brasil) with 40 lodgings, 26 establishments and 29 tours collected with source and date in ~/workspace/axis-travel/dados_reais_2027-02-12/base_acre.md. Two count divergences against the base's summary table are recorded in AC_PENDENCIAS: tours are 29, not 28, because the base itself orders the Museu dos Povos Acreanos (Rio Branco) into the load as a ready sellable ficha (it missed the count of 7 only by the target limit); establishments are 26, not 27, because Assis Brasil's 4th base ficha is the registry of houses in Iñapari (Peru) and Bolpebra (Bolivia) that the base expressly does NOT ficha (outside Brazil's perimeter; no crossing promised) — it enters as a pendency, not an establishment. LOCKED FACTS from the base: the Serra do Divisor National Park visitation is CONDITIONED — access via Mâncio Lima plus a ~8h boat ride on the Japiim/Moa rivers and PRIOR ICMBio (Cruzeiro do Sul) AUTHORIZATION; it is NOT a day trip nor a free visit, and visitation runs through the packages of the 3 community lodges inside the park (Pousada do Miro, Pousada do Edmilson, Pousada Canindé da Serra — phones published by Agência AC as contact/booking, NOT labeled WhatsApp); the park entry fee was NOT found in this round, so no ficha states free entry or a value. The borders (Brasiléia–Cobija via the Wilson Pinheiro bridge and Assis Brasil–Iñapari via the Ponte da Integração) are registered ONLY as physical access facts — NO ficha promises a crossing or details migration/customs requirements, which this base deliberately did not verify in an official source; the Wikipedia EN 'no formalities' claim was NOT adopted. The Chico Mendes Extractive Reserve is NOT a free-access tour: visits only pre-arranged with ICMBio management and the local hosts (in Xapuri only in the combined Seringal Cachoeira form; in Assis Brasil as a surroundings reference to validate, never a ready-to-sell tour). Xapuri is NOT a bus day trip from Rio Branco (~180–187 km / ~3h; the consulted bus arrived after museum hours) — the itinerary requires an overnight stay. The Acre timezone is UTC−5, 2h behind Brasília (Lei 12.876/2013); direct return flights leave at local dawn (02:05/02:10). The Rio Acre flood season (Jan–Mar; 14 m overflow level, exceeded in 2024, 2025 and Feb/2026) can close part of the Gameleira boardwalk and has closed the Casa de Chico Mendes before (Feb–Mar/2024). NO municipal/state visitor fee was located as in force for any of the 5 destinations — all fee fields are zero, never invented. Lodging rates: only 11 price citations in 40 lodgings, each with its caveat — Rio Branco 4 (Guapindaia R$ 217, Rede Andrade R$ 125 and Nobile R$ 354 from Google Hotels of 18/11/2026 for 01–04/12/2026, plus Inácio R$ 256 via Expedia from a PAST date, order-of-magnitude only), Brasiléia 2 (Braz Hotel R$ 50 from the house's official Instagram post of 08/12/2026 — the only house-channel rate of the city; Palace R$ 150 from an aggregator that warns its rates are a guide, not a live quote), Cruzeiro do Sul 5 (Swamy R$ 370 from a current Hoteis.com search, diverging from ~R$ 480 via ExploraAI/Booking, recorded side by side; Plinio R$ 90/160, Spa Paraíso R$ 179–229 and Sesc R$ 185–342 ONLY from a JAN/2022 guide — old guide prices, NOT 2026 live rates, to revalidate), Xapuri 0 of 5 and Assis Brasil 0 of 5 (the Além da Bagagem guide expressly found no verifiable current rate sample in Xapuri; 3 of Assis Brasil's 5 houses survive only on an old Mochileiros list and require existence revalidation before any sale). Foreign-currency values were discarded WITHOUT conversion (the ibis Rio Branco € reference on Top3Hotels; the TripAdvisor € bands in Brasiléia). External ratings always carry their review count; 0–5 ratings with a count are converted ×2 with the conversion declared in fonteNota; 0–10 ratings published WITHOUT a count enter with aval: null and the warning in fonteNota; restaurant ratings whose VALUE the source did not display (Churrascaria do Gaúcho, 44 reviews; Naturalíssima, 21) enter rExt: null with the count recorded in fonteNota. WhatsApp is stored ONLY where the source labels the number as WhatsApp — in this whole load, only the Braz Hotel (Brasiléia), from the house's official post. Two Rio Branco restaurant fichas rest on a SINGLE WEAK SOURCE (AskLocals — Peixaria do Chef and Restaurante Sabor da Amazônia, the latter with an internal address divergence in the source itself: Rua Marechal Deodoro, 320 × 'Rua Rio de Janeiro') and enter as presence-to-verify with the caveat printed in the ficha — their addresses/prices are NOT presented as confirmed. No establishment was confirmed CLOSED in this round (the Tardezinha closure is a social-media report; the Rio Branco geoglyphs of BR-317 are real UNESCO-indicative-list sites on private land with NO structured visitation and stay out of the sellable tours; Assis-SP results were discarded in block as a different city). The collection hit the search rate limit (HTTP 429) in the complementary rounds — no Places coordinates were captured for the Rio Branco/Xapuri front and most hotel phones/sites are missing; the complementary Places/Booking round in a closed date is mandatory before commercial use and is pendency nº 1. Nothing is deleted or overwritten: a destination row is created only when absent and each ficha is inserted only when its normalized name is not already present in the destination, so owner edits survive. No photos were collected for AC (AC_DEST_MEDIA empty) and no official priced menus (AC_MENUS empty — the We Love Gastrobar kids dish price comes from a filmed visit report, not an official menu). Guarded by the 'acre_v1' settings marker.",
    request: z.object({}),
    response: z.object({
      ok: z.literal(true),
      loaded: z.boolean(),
      destinations: z.number(),
      hotels: z.number(),
      establishments: z.number(),
      tours: z.number(),
      menuItems: z.number(),
    }),
    async handler(ctx): Promise<{
      ok: true;
      loaded: boolean;
      destinations: number;
      hotels: number;
      establishments: number;
      tours: number;
      menuItems: number;
    }> {
      const db = ctx.db<typeof schema>();
      const result = await loadAcre(db);
      await applyEstabCoords(db);
      ctx.invalidateQueries();
      return { ok: true, ...result };
    },
  }),

  loadRoraimaBase: defineAction({
    description:
      "One-time INSERT-ONLY load of the Roraima catalog of 12/12/2026 (Norte, macroregion 'norte' — the fourth Norte load): 4 NEW destinations (Boa Vista, Pacaraima, Tepequém/Amajari and Uiramutã/Monte Roraima) with 33 lodgings, 20 establishments and 25 tours/expeditions collected with source and date in ~/workspace/axis-travel/dados_reais_2027-02-12/base_roraima.md. The counts match the base's summary table exactly — no count divergence in this load. LOCKED FACTS from the base: the ascent of Monte Roraima is ONLY from the Venezuelan side (Paraitepuy), with a licensed Pemón guide mandatory (Inparques), prior authorization from PARNA/ICMBio and Inparques, and a VALID PASSPORT MANDATORY EVEN FOR BRAZILIANS (minimum 6-month validity per the operators) plus the international yellow-fever certificate; there is NO ascent trail from Brazil — the Brazilian side (5% of the massif per PlanetaEXO; under 10% per the ICMBio Management Plan) lies inside the National Park + Raposa Serra do Sol Indigenous Land, and Brazilian visitation happens ON THE PLATEAU after ascending via Venezuela (Mirante do Nascer do Sol, Mirante do Cotingo). Every expedition leaves Boa Vista → Pacaraima → Santa Elena de Uairén → 4×4 to Paraitepuy; standard format 10 days from Boa Vista (7 trekking days, 3 plateau nights), long format 12 days (9 trekking days, 5 plateau nights, Lago Gladys and the Brazilian side); status Dec/2026 OPERATING with published 2027 departures — reconfirm border and operation at each sale. The R$ 50/person 'PARNA fee' appears at ONE operator only (Clube Native) WITHOUT ICMBio confirmation and is recorded as an operator charge, never an official fee; no municipal visitor fee was located for Boa Vista or Pacaraima and Tepequém has no unified fee — all fee fields are zero, never invented. Tepequém is NOT a confirmed APA (no decree located; official: State Law 2.026/2024 heritage listing, enforced APPs and the Sesc RPPN) — no ficha claims an APA; 'Lagoa Verde' was not located as an attraction (real names: Cachoeira da Laje Verde and Lagoa do Paraíso). The Pacaraima–Santa Elena border was OPEN in the most recent sources (MigraSegura field check, 27/07/2026), the only regular Brazil–Venezuela road crossing, with a historical same-day closure on 03/01/2026 — registered ONLY as an access fact: no ficha promises a crossing or details migration requirements, and no official source with the document detail was captured (pendency). Uiramutã's supply is a real minimum (4 lodgings, only 2 confirmed restaurants — the 3–4 target was not filled for lack of confirmed houses); the Uiramutam Palace Hotel of Uiramutã is a distinct ficha from the Boa Vista namesake, existence to confirm; Urinduk and Waronkarem waterfalls are geotourism potential only, never a structured tour; indigenous-community visits (Kauwê) only with authorization and local accompaniment. Published rates: only 11 of 33 lodgings (Boa Vista 10 of 11 from guides/aggregators with wide side-by-side divergences — Aipana R$ 140 × 387 × 483–486, Roka R$ 218 × 450 × 500; Pacaraima 0 of 8; Tepequém 1 of 10, Pousada Tepequém from R$ 360 on the official site; Uiramutã 0 of 4). Foreign-currency values discarded WITHOUT conversion. Ratings always carry their review count (0–5 with count converted ×2 with the conversion declared; 0–10 without count enters with aval: null). WhatsApp ONLY where the source labels it — in this load: Ferrari Palace Hotel (Boa Vista), Estância Sesc Tepequém reception and Hotel e Pousada Urucá (Uiramutã). No establishment was confirmed CLOSED; no photos (RR_DEST_MEDIA empty) and no official priced menus (RR_MENUS empty) were collected; the collection hit the HTTP 429 rate limit in complementary rounds — the closed-date Places/Booking round is pendency nº 1. Nothing is deleted or overwritten: a destination row is created only when absent and each ficha is inserted only when its normalized name is not already present in the destination, so owner edits survive. Guarded by the 'roraima_v1' settings marker.",
    request: z.object({}),
    response: z.object({
      ok: z.literal(true),
      loaded: z.boolean(),
      destinations: z.number(),
      hotels: z.number(),
      establishments: z.number(),
      tours: z.number(),
      menuItems: z.number(),
    }),
    async handler(ctx): Promise<{
      ok: true;
      loaded: boolean;
      destinations: number;
      hotels: number;
      establishments: number;
      tours: number;
      menuItems: number;
    }> {
      const db = ctx.db<typeof schema>();
      const result = await loadRoraima(db);
      await applyEstabCoords(db);
      ctx.invalidateQueries();
      return { ok: true, ...result };
    },
  }),

  loadParaBase: defineAction({
    description:
      "One-time INSERT-ONLY load of the Pará catalog of 12/12/2026 (Norte, macroregion 'norte' — the fifth Norte load): 8 NEW destinations (Belém, Ilha do Marajó/Soure-Salvaterra, Ilha do Combu, Santarém, Alter do Chão, Salinópolis, Ilha do Algodoal and Bragança) with 75 lodgings, 39 establishments and 47 tours collected with source and date in ~/workspace/axis-travel/dados_reais_2027-02-12/base_para_belem_marajo.md and base_para_oeste_litoral.md. Two count divergences against the bases' summary tables, decided by the bases' own text: establishments are 39, not 40 (Marajó's third 'ficha' is expressly a market reference — the PF de búfalo from R$ 33/person in Soure, TripMundao — not a house; it lives in Marajó's snapNote and in PA_PENDENCIAS), and tours are 47, not 49 (the Museu do Marajó, Cachoeira do Arari, and the Museu Dica Frazão, Santarém, are marked by the bases themselves as outside the sellable list for unconfirmed operation — pendencies only; if confirmed, they enter as new tours and the count closes at 49). LOCKED FACTS from the bases: NO visitor fee in force was located for ANY of the 8 destinations (Belém's Lei 669/1949 is historical with no evidence of force in 2026; the official IDEFLOR-Bio APA Algodoal-Maiandeua page mentions no fee; the FLONA do Tapajós entry is free with a mandatory local guide; the Atalaia access/parking fee was not located) — all fee fields are zero, never invented. The Remanso do Bosque restaurant (Belém) has been CLOSED since April/2020 and is NOT loaded (the Castanho family's current houses are Puba and Remanso do Peixe); the Peixaria Rayana unit in Alter do Chão is 'Permanently Closed' on Places and is NOT loaded — only the Santarém unit enters. Crossings to Marajó follow the Henvil official table (henvil.com.br/tarifas, consulted 12/12/2026): ferry Icoaraci↔Camará passenger R$ 30 econ / R$ 40 exec (driver exempt in econ), moto R$ 64, car P/M/G R$ 175/205/235; Salvaterra↔Soure passenger officially FREE 'até ulterior deliberação' (moto R$ 9; cars R$ 24/28/32); Master Motors direct to Soure R$ 67 × R$ 61.17 divergence recorded; Catamarã Álamo R$ 70/80; the lower Solar Encanto values are a superseded divergence, never a current fare. Combu crossing from Terminal Ruy Barata (Praça Princesa Isabel, Condor), 10–20 min, with a price divergence WITHIN Agência Belém's own pages (R$ 12/trecho × R$ 7/trecho × R$ 24 round trip) — all three recorded, no choice. Ilha do Combu has NO hotel network — its 2 'lodgings' are existences cited by Belém's official tourism guide with no confirmed address/phone/rating/rate, entered with the full caveat (the overnight is sold in Belém). Alter do Chão seasonality: Ilha do Amor exists as a beach in the vazante (~Aug–Dec, peak Oct–Nov; ANA gauge at Santarém 03/11/2026 = 1.30 m), submerged in the cheia (~Jan–Jul); December is the LAST month of the window/transition; in the cheia the program swaps to Floresta Encantada, Canal do Jari and Encontro das Águas; the FLONA operates year-round. Ilha do Algodoal is a no-car island (IDEFLOR-Bio); the Marudá→Algodoal boat (30–40 min, local fishermen) has NO current published price (the R$ 5 figure is from 2008 — historical, never used). Theatro da Paz is UNESCO World Heritage since 27/07/2026, visit R$ 10/5, FREE on Wednesdays; Mangal das Garças park free, monitored spaces R$ 9 each / passport R$ 22, and the Farol do Mangal is closed for works since Aug/2025 with unconfirmed reopening — never promised; Estação das Docas and Ver-o-Peso are free. Ratings: hotel ratings enter on the 0–10 scale — a 0–5 rating WITH count is converted ×2 with the conversion declared in fonteNota; a 0–10 rating WITHOUT count enters with aval: null; a 'mais de X' count enters as the floor X with the declaration; restaurant rExt stays on the original 0–5 scale, only with a count — only 3 restaurants in the whole load have a usable rating (Casa do Saulo Quinta de Pedras 4.6/117, Piracema 4.6/662, Quintal do Saulo 5.0 with only 3 evaluations). WhatsApp ONLY where the source labels it — in this whole load, only the Pousada Marajó For You (house flyer), the Remanso do Peixe and Quintal do Saulo restaurants, and the Fazenda São Jerônimo tour (booking via WhatsApp +55 91 99347-2364, R$ 250/person, mandatory booking, fixed 8h departure). Foreign currency is NEVER converted (Pousada dos Guarás only has US$ 680/night → diaria null; the Civitatis Combu tour US$ 87.33 is cited unconverted). The FlowMove Retreat 10.0 rating is NOT entered (no review count — the base expressly says 'nota não entra'). No official priced menu was collected anywhere (PA_MENUS empty — all restaurant tickets 'sob consulta') and no photos (PA_DEST_MEDIA empty); the collection hit HTTP 429 — most addresses/phones/coordinates for Belém (10 of 13 hotels), Santarém, Alter, Salinópolis and Algodoal hotels are pendencies, never estimated. Nothing is deleted or overwritten: a destination row is created only when absent and each ficha is inserted only when its normalized name is not already present in the destination, so owner edits survive. Guarded by the 'para_v1' settings marker.",
    request: z.object({}),
    response: z.object({
      ok: z.literal(true),
      loaded: z.boolean(),
      destinations: z.number(),
      hotels: z.number(),
      establishments: z.number(),
      tours: z.number(),
      menuItems: z.number(),
    }),
    async handler(ctx): Promise<{
      ok: true;
      loaded: boolean;
      destinations: number;
      hotels: number;
      establishments: number;
      tours: number;
      menuItems: number;
    }> {
      const db = ctx.db<typeof schema>();
      const result = await loadPara(db);
      await applyEstabCoords(db);
      ctx.invalidateQueries();
      return { ok: true, ...result };
    },
  }),

  loadAmapaBase: defineAction({
    description:
      "One-time INSERT-ONLY load of the Amapá catalog of 12/12/2026 (Norte, macroregion 'norte' — the sixth Norte load): 4 NEW destinations (Macapá, Mazagão/Mazagão Velho, Oiapoque and Serra do Navio) with 39 lodgings, 13 establishments and 18 tours collected with source and date in ~/workspace/axis-travel/dados_reais_2027-02-12/base_amapa.md (main collection + complementary round of the same date; the main collection was interrupted by the HTTP 429 rate limit). One count reading against the base's summary table, decided by the base's own text: lodgings are 39, the table's own sum (13 Macapá + 4 Mazagão + 21 Oiapoque + 1 VERIFIED Serra do Navio) — the 2 Serra do Navio houses recorded only in a 2010 source (Hotel Serra do Navio and Pousada Borboleta, with January/2010 rates that are NOT current) stay OUT of the load and live only in AP_PENDENCIAS; if confirmed, they enter as new lodgings and the total closes at 41. Establishments (13) and tours (18) match the base's table exactly. LOCKED FACTS from the base: the Oiapoque Binational Bridge has been OPEN since 20/03/2017; per the French Embassy in Brazil, since 31/07/2026 Brazilians do NOT need a short-stay visa for French Guiana — a 6-MONTH TEST suspension (expires ~31/01/2027; renewal unpublished as of 28/11/2026; REVALIDATE before trips from Feb/2027 on), up to 30 days per 6-month period, with passport valid 3+ months beyond departure, travel insurance ≥ €30,000 medical, proof of lodging, proof of funds and the international yellow-fever certificate (vaccine ≥ 10 days before); the exemption does NOT cover work; French Guiana is a DROM, NOT Schengen. The border enters as an ACCESS FACT with that caveat — no crossing is promised; pre-31/07/2026 guides listing a mandatory consular visa are OUTDATED. NO municipal/state tourism fee in force was located for ANY of the 4 destinations — all fee fields are zero, never invented; confirmed admissions: Fortaleza de São José FREE (Ibram, under staged restoration but OPEN, entry via the south side only; hours diverge 8h–17h30 × 8h–17h × 9h–17h, recorded without a choice), Museu Kuahí FREE (Instituto Iepé; reopened 19/07/2025), Tumucumaque no entry fee but prior ICMBio authorization and mandatory authorized guide, December being the BAD window (rainy season Dec–Jun); Museu Sacaca's free entry is guide-affirmed but NOT Ibram-confirmed, so it is never promised. Macapá has NO road link to the rest of Brazil (air/river arrival). The Marco Zero monument is under a 2026 restoration (access may be restricted) and the equinox phenomenon does NOT occur in December; the Trapiche Eliezer Levy REOPENED on 27/12/2024. The Festa de São Tiago (Mazagão Velho) runs 16–28 JULY — out of season in December. Mazagão's offer is officially weak (Fecomércio/Setur-AP: only 6 lodging businesses municipality-wide); 3 of its 4 lodgings come from a single old guide (TripSardou) and enter flagged UNVERIFIED. Serra do Navio is a minimum base (1 verified hotel, 0 restaurants collected); the Santana ↔ Serra do Navio passenger train's 2026 operation is NOT confirmed and is never cited as current. Ratings: hotel ratings enter on the 0–10 scale — a 0–5 rating WITH count is converted ×2 with the conversion declared in fonteNota; a 'mais de X' count enters as the floor X; the Hotel Verde Mares 8.0/10 WITHOUT a count is NOT entered (the base expressly rules it unusable); restaurant rExt stays on the original 0–5 scale, only with a count — only 1 restaurant in the whole load has a usable rating (Rodeios, Oiapoque: 5.0 in just 4 evaluations, minimum sample with the base's express caution). WhatsApp ONLY where the source labels it — in this whole load, only the Hotel do Forte's +55 96 99148-0386, labeled '(Somente Whatsapp)' in the house's own description. The Restaurante Sabor Brasileiro phone carries area code 68 (Acre) on an Amapá ficha (96) — recorded EXACTLY as in the source, with the alert. Foreign currency is NEVER converted (Top3Hotels EUR prices ignored). No photos (AP_DEST_MEDIA empty) and no priced menus (AP_MENUS empty) were collected; the base stays partial where marked. Nothing is deleted or overwritten: a destination row is created only when absent and each ficha is inserted only when its normalized name is not already present in the destination, so owner edits survive. Guarded by the 'amapa_v1' settings marker.",
    request: z.object({}),
    response: z.object({
      ok: z.literal(true),
      loaded: z.boolean(),
      destinations: z.number(),
      hotels: z.number(),
      establishments: z.number(),
      tours: z.number(),
      menuItems: z.number(),
    }),
    async handler(ctx): Promise<{
      ok: true;
      loaded: boolean;
      destinations: number;
      hotels: number;
      establishments: number;
      tours: number;
      menuItems: number;
    }> {
      const db = ctx.db<typeof schema>();
      const result = await loadAmapa(db);
      await applyEstabCoords(db);
      ctx.invalidateQueries();
      return { ok: true, ...result };
    },
  }),

  loadAmazonasBase: defineAction({
    description:
      "One-time INSERT-ONLY load of the Amazonas catalog of 12/12/2026 (Norte, macroregion 'norte' — the LAST Brazil load, closing the 27 UFs): 6 NEW destinations (Presidente Figueiredo, Novo Airão/Anavilhanas, Parintins, Itacoatiara, Tefé/Mamirauá and São Gabriel da Cachoeira) PLUS fichas added to the PRE-EXISTING legacy destination Manaus ('man'), which is NOT recreated or overwritten — its 3 legacy lodgings (Juma Amazon Lodge, Hotel Villa Amazônia, Iberostar Heritage Grand Amazon) stay untouched and the base's Manaus fichas are appended with name dedupe. Totals entering: 82 lodgings (17 new in Manaus + 11 Presidente Figueiredo + 11 Novo Airão + 10 Parintins + 14 Itacoatiara + 7 Tefé + 12 São Gabriel), 49 establishments (9 Manaus + 7 + 11 + 4 + 8 + 7 + 3) and 32 tours (6 + 6 + 6 + 3 + 1 + 6 + 4), collected with source and date in ~/workspace/axis-travel/dados_reais_2027-02-12/base_amazonas_capital_regiao.md and base_amazonas_interior.md. Count readings decided by the base's own text and declared: (1) Manaus — the base lists 20 lodgings but only 17 NEW fichas enter: Juma Amazon Lodge and Hotel Villa Amazônia are already legacy (their base divergences — Villa Amazônia Booking 9.3 × Dicas de Viagem 9.5 and R$ 2,000 rate vs the legacy 9.0/R$ 520; Juma Lodge R$ 4,900/day and Pisa 6d/5n package from R$ 12,870 vs the legacy R$ 1,450 — live in AM_PENDENCIAS, never overwritten) and Mirante do Gavião enters ONCE, in Novo Airão where it physically is; after the load Manaus totals 20 lodgings, 9 establishments and 6 tours. (2) Novo Airão restaurants are 11, not the base table's 7: the table itself counts 7 '(+4 registros adicionais)' and the 4 additional records carry name+address+coordinates (+phone in 3) from 12/12/2026 Places records — a minimum ficha stronger than counted houses elsewhere in this same load — so they enter, flagged as additional records in their fichas. (3) São Gabriel restaurants are 3, not 2: the base's 2 verified (La Cave du Conde and Restaurante Dina, both Wikivoyage 2016, fragile) plus Restaurante Elite, whose existence is confirmed by the Elite Flat Hotel's own official video (AP precedent: a hotel's internal restaurant confirmed by the house itself enters). (4) São Gabriel lodgings are the 12 NUMBERED fichas only: HTO SGC and Área de Lazer do Alto Rio Negro have no numbering of their own in the base and stay OUT (AM_PENDENCIAS; the latter seems to be the same enterprise as Hotel Alarne). LOCKED FACTS from the base: Teatro Amazonas guided visit R$ 20 full / R$ 10 half / free for Amazonas-born with proof, PCD and children 0–10, closed Mondays, and the theatre is UNESCO World Heritage since 27/07/2026 ('Theatres of the Amazon', with Belém's Theatro da Paz); MUSA R$ 50/R$ 25 with a broad half-price and a R$ 10 Bolsa Família promotional, closed Wednesdays; the Parintins Festival is in JUNE (60th edition 25–27 June 2027, Bumbódromo, tickets ONLY via BaladAPP, on sale since 28/11/2026) — in December there is NO festival and off-season rehearsals were NOT confirmed by any source, never promised; Mamirauá is visited ONLY via Uakari Lodge packages of 3, 4 or 7 nights with advance booking and an accredited local guide (official per-person low-season prices from R$ 5,490/5,226/4,960 for 3 nights up to R$ 8,850/8,425/8,000 for 7 nights, full board and transfers included — the lodge ficha carries diaria null because the price is a PACKAGE, never a nightly rate; Pisa Trekking's divergent prices are recorded side by side); Anavilhanas entry is FREE with NO prior authorization (ICMBio) and the park offers no guides of its own, while Jaú has NO entry fee but MANDATORY prior authorization (ngi.novoairao.usopublico@icmbio.gov.br) and no regular transport; Ponta Negra beach is INTERDICTED for bathing since 20/11/2026 (Decreto 6.946/2026 + TAC MP-AM) — the promenade stays open, entering the water is prohibited, never promise bathing; there is NO tourism tax in Manaus (Lei 409/1952 revoked by Lei 2.416/2019) and NO destination visitor fee was confirmed in an official source for ANY of the 7 destinations — all fee fields are zero, never invented; Presidente Figueiredo's Iracema/Araras entry is R$ 30/person (two Nov/2026 sources converge; the R$ 10 of an older guide is a declared divergence), Cachoeira do Santuário is EXCLUDED (closed Nov/2026, no confirmed reopening) and the APA Caverna do Maroaga visitation rules are NOT verified, never promised; Pico da Neblina is a RESTRICTED 11-day expedition, only with an ICMBio-accredited operator together with the Yanomami associations (AYRCA/AMYK), groups of at most 10 — it enters as an informative ficha with preco null, the R$ 24,150/person market reference cited in text only, never as a sellable price; São Gabriel has NO road access from Manaus (plane ~2h or boat 3–4 days up) and most of its surroundings are indigenous land requiring Funai/FOIRN authorization plus community consent. Ratings: hotel ratings enter on the 0–10 scale — guide 0–10 ratings WITHOUT a published count enter with aval null (PA convention, divergences in fonteNota); Google/Places 0–5 WITH count converted ×2 with the conversion declared; exceptions dictated by the base: EGA Hotel's 4.6 is SELF-DECLARED without a count and is NOT entered, and Pousada Nazaré Cirino's 4.0/2 has NO explicit scale and is NOT converted nor entered (both registered in fonteNota). Restaurant rExt stays on the original 0–5 scale, only with a count — only 2 establishments in the whole load qualify (Churrascaria do Cebolinha 4.6/57 and Soparia e Lanche da Sol 4.9/11, both Itacoatiara); all establishment tickets are null (no current published meal price). Parintins has NO current nightly rate anywhere (the source's values are from Feb/2023 research and enter only as history in the fichas) and Itacoatiara has only the city aggregate range R$ 142–327/night (Mabtour, 10/12/2026), recorded in the destination's snapNote. Two Parintins phones were published INCOMPLETE by the source and are recorded exactly as published, with alerts. Foreign currency is NEVER converted (Ney's Place US$ 50 from 2020 stays 'sob consulta'). WhatsApp ONLY where the source labels it — in this whole load only 3: MUSA +55 92 99280-4205 (official site), Ita Rio's Pousada +55 92 99173-5618 (the house's own Facebook posts) and Soparia e Lanche da Sol +55 92 99249-3496 (labeled by the house itself). No photos (AM_DEST_MEDIA empty) and no priced menus (AM_MENUS empty) were collected. Nothing is deleted or overwritten: a destination row is created only when absent and each ficha is inserted only when its normalized name is not already present in the destination, so owner edits and the legacy Manaus rows survive. Guarded by the 'amazonas_v1' settings marker.",
    request: z.object({}),
    response: z.object({
      ok: z.literal(true),
      loaded: z.boolean(),
      destinations: z.number(),
      hotels: z.number(),
      establishments: z.number(),
      tours: z.number(),
      menuItems: z.number(),
    }),
    async handler(ctx): Promise<{
      ok: true;
      loaded: boolean;
      destinations: number;
      hotels: number;
      establishments: number;
      tours: number;
      menuItems: number;
    }> {
      const db = ctx.db<typeof schema>();
      const result = await loadAmazonas(db);
      await applyEstabCoords(db);
      ctx.invalidateQueries();
      return { ok: true, ...result };
    },
  }),

  loadRnLitoralSulBase: defineAction({
    description:
      "One-time INSERT-ONLY load of the RN Litoral Sul complement of 13/12/2026 (seed-rn-sul.ts): 2 NEW destinations in the EXISTING 'rn-litoral-sul' micro (which previously held only Praia da Pipa) — Baía Formosa ('baia-formosa') and Barra do Cunhaú/Canguaretama ('barra-do-cunhau') — with 34 lodgings (18 + 16), 18 establishments (10 + 8) and 15 tours (8 + 7), collected with source and date in ~/workspace/axis-travel/dados_reais_2027-02-12/rn-litoral-sul/base_baia_formosa.md and base_barra_do_cunhau.md, by the owner's order of 13/12/2026 (collect → add to RN's Litoral Sul → compute the score → publish). LOCKED FACTS from the bases: NO municipal tourism fee was located in an official source for EITHER destination (Baía Formosa: Prefeitura + FECAM official gazette searched 13/12/2026, Lei 772/2025 only creates an information system; Canguaretama: Prefeitura/Câmara — Lei 979/2026 creates a municipal FUND, not a visitor fee) — all fee fields are zero, never invented, and the 'R$ 10/person fee' quoted by Pipa operators belongs to TIBAU DO SUL, another municipality. The RPPN Mata Estrela (Baía Formosa) visitation rule is UNRESOLVED in the sources (mandatory accredited guide + conservation fee × free access × sometimes-closed gate) — the trail ficha records the divergence and orders confirmation at the gate/operator; it is NEVER sold as guaranteed access, and the Lagoa da Coca-Cola fee divergence (R$ 5–10/person × ~R$ 5/person × ~R$ 25/buggy, an attraction/operator charge, not a municipal fee) is never stated as a single fact; likewise the rio Catu ferry fee (Barra) diverges R$ 40–100 per buggy across operators with NO standalone car/pedestrian value located — no single fee is asserted. CLOSED places stay OUT: Restaurante Luz de Candieiros (Baía Formosa — official closing announcement 09/03/2026; TripAdvisor still lists it active, divergence recorded) and Crepes da Rosa (Barra — 'Permanently Closed'). The Canguaretama-SEDE lodging (Pousada Restaurante Vida Nova, BR-101 km 58) does NOT enter the Barra destination (the base keeps it in a separate section; it lives in RNSUL_PENDENCIAS). Destination parameters: Baía Formosa pop 0.009 (8,825, IBGE Census 2022, own municipality), desloc 3, hotelDia R$ 438 (the MEDIAN of the 9 published 'a partir de' guide rates AS RECORDED IN THE BASE — a model parameter from divergent guide snapshots over Booking, to be revalidated in a fixed-date round), nota 9.3; Barra pop 0.029668 (29,668 — the MUNICIPALITY of Canguaretama, Census 2022; Barra is a district with no published district population), desloc 2, hotelDia R$ 385 (Pousada Ventoria's published Expedia rate, the representative mid-offer house and also the median of the destination's 5 current published rates), nota 9.0; the destination 'nota' is the simple mean of this load's rated lodging fichas (Baía Formosa 140.1/15 = 9.3; Barra 63.1/7 = 9.0), derivation declared in the seed header. alimDia is R$ 120 in BOTH destinations as a declared MODEL PARAMETER under the no-published-menu precedent of the AM/AP loads (AM 110–120, AP 80–110) — NO restaurant menu price was located in either destination, every establishment ticket is null, and the parameter is recorded as a parameter in the seed header and in each destination's snapNote, never presented as a published meal price. Ratings: hotel ratings on the 0–10 scale — a 0–10 rating WITH count enters as-is; Google/Places 0–5 WITH count converted ×2 with the conversion declared in fonteNota; a 0–10 rating WITHOUT a count enters with aval null (PA convention); divergent guide readings stay side by side in the ficha (first-cited value used, never averaged). Restaurant rExt stays on the original 0–5 scale, only WITH a count — the Pizzaria Mão na Massa's displayed 5.0 WITHOUT a captured count is NOT entered. Barra's Recanto dos Coqueiros and Nova Holanda carry ONLY 2021 historical guide prices — diaria null, history in the ficha, never a current price. WhatsApp ONLY where the source labels it: BF Tour (84) 99406-2456 (official site) in Baía Formosa — the ONLY labeled WhatsApp in that destination — and, in Barra, Pousada Ventoria (Vive Pipa guide), Pousada Mirante do Cunhaú (the house's own description), Barravilha Chalés (COPANE 2024), Pousada Chalés do Cunhaú (the house's page offers WhatsApp contact on the number) and Pousada Caribe Sul (the house's official 2025 video). A divergent-area-code phone is recorded EXACTLY as published with the alert (Pousada Rio Sagi, DDD 16). No photos (RNSUL_DEST_MEDIA empty) and no priced menus (RNSUL_MENUS empty) were collected. Nothing is deleted or overwritten: a destination row is created only when absent and each ficha is inserted only when its normalized name is not already present in the destination, so owner edits survive. Guarded by the 'rn_litoral_sul_v1' settings marker.",
    request: z.object({}),
    response: z.object({
      ok: z.literal(true),
      loaded: z.boolean(),
      destinations: z.number(),
      hotels: z.number(),
      establishments: z.number(),
      tours: z.number(),
      menuItems: z.number(),
    }),
    async handler(ctx): Promise<{
      ok: true;
      loaded: boolean;
      destinations: number;
      hotels: number;
      establishments: number;
      tours: number;
      menuItems: number;
    }> {
      const db = ctx.db<typeof schema>();
      const result = await loadRnLitoralSul(db);
      await applyEstabCoords(db);
      ctx.invalidateQueries();
      return { ok: true, ...result };
    },
  }),

  loadArgentinaBase: defineAction({
    description:
      "One-time INSERT-ONLY load of the ARGENTINA catalog of 13/12/2026 (seed-ar.ts) — the first international load: 10 NEW destinations, each in its own 'ar-*' micro under the 'internacional' macro (Bariloche 'brc', Villa La Angostura 'vla', Ushuaia 'ush', El Calafate 'ecf', Mendoza 'mdz', Córdoba 'cba', Salta 'sla', Puerto Iguazú 'igr', El Chaltén 'elc', Puerto Madryn 'pmy' — ids corrected on 13/12/2026: the original 'bar'/'cor'/'sal' already belonged to Barra dos Coqueiros/SE, Corumbá/MS and Salinópolis/PA; the guarded fixArgentinaIds correction (marker argentina_ids_fix_v1) removes the Argentine fichas that the original load inserted into those Brazilian destinations and creates the three Argentine destinations under the new ids), with 253 fichas (113 lodgings, 75 establishments, 65 tours) and 28 menu items (Córdoba only), collected with source and date in ~/workspace/axis-travel/dados_internacional/argentina/ (10 base files + RESUMO.md), AS AMENDED by RODADA-COMPLEMENTAR.md (fixed-date reference rates for Córdoba, Salta, Puerto Iguazú and Villa La Angostura — 39 of the 44 previously unpriced lodgings gained a labeled reference rate; still 'sob consulta': El Virrey, Hotel Solar de la Plaza, Hotel Jardín de Iguazú, Encanto del Río and Panoramic Grand). PRICES: always in the currency as published (ARS/US$, or a bare '$' exactly as published where the page shows only the symbol) in the display-only diariaExt/ticketExt/precoExt fields — the numeric R$ price fields stay null and NOTHING is ever converted. COST FIELDS follow the BUENOS AIRES precedent ('bue': hotelDia 231 = median of its published diarias, alimDia 260, vooBase 380, vooKm 0.42): each destination's hotelDia = the median of its published US$ diarias (base + complementary round) converted at PTAX US$ 1 = R$ 5,7407 (BCB, 11/12/2026 — the rate this project already uses) and rounded to the nearest R$ 10 — Bariloche 890, Villa La Angostura 980, Ushuaia 1.040, Mendoza 1.120, Córdoba 530, Salta 690, Puerto Iguazú 1.700, El Chaltén 1.150, Puerto Madryn 390; El Calafate has NO US$-denominated published diaria and takes the declared fallback parameter (median of the other nine = 980). alimDia = R$ 230 uniform, a DECLARED model parameter (≈US$ 40/day) — only 4 of 75 establishments have a published menu. Destination nota = mean of the rated lodging fichas (Buenos Aires/RN Sul convention): 8,9 / 9,2 / 9,3 / 9,4 / 8,7 / 9,1 / 9,2 / 9,3 / 9,2 / 8,8. Destination fees = 0: APN park fees are per-tour and live in the tour fichas; Bariloche's Ecotasa was DEROGATED (Ordenanza 3487-CM-25); Puerto Iguazú's ecotourism fee was NOT verified in an official source (AR_PENDENCIAS). snap is ABSENT in all 10 destinations on purpose: the engine's snap slot only fires for the Fortaleza (FOR) origin and NO FOR fare was read in this collection — the GRU fares read live in each destination's snapNote, never in a snap the engine would read as FOR's. LOCKED ALERTS carried in the fichas: Garganta del Diablo (Argentine side) CLOSED since Aug/2026 (the Luna Llena tour runs via Circuito Superior); Tren a las Nubes' foreigner tariff (ARS 252.000) was valid only until 07/12/2026 and sources indicate NO summer operation — never promise without reconfirming; Madryn whale season ends mid-December (orcas are Feb–Apr); APN foreigner/day park fees since 01/06/2026 (Res. 132/2026 and 157/2026): Iguazú ARS 60.000, Los Glaciares ARS 50.000, Tierra del Fuego ARS 40.000, Nahuel Huapi/Los Arrayanes ARS 35.000, Península Valdés ARS 50.000 (provincial Res. 40/2026); El Chaltén park entry is online-only since 21/10/2024; Cerro Catedral temporarily closed for maintenance until mid-Dec/2026; Córdoba's Jesús María (07–17/01/2027) and Cosquín (23–31/01/2027) festivals are JANUARY, never promised for December; Mendoza's Vendimia 2027 is 27/02–07/03/2027. Panoramic Grand Iguazú is reportedly CLOSED for renovation since Feb/2026 (iguazu.ar) — its ficha carries the alert and it is NOT presented as normally bookable. Menus: only Córdoba's 4 houses with prices published on the house's own channel entered (San Honorato, La Cova del Drac, Goulu, Ida); Doña Salta's menu was NOT loaded (its priced digital carta lives on a vercel.app domain — official channel unconfirmed) and El Charrúa's was NOT loaded (values published with NO currency symbol) — both in AR_PENDENCIAS. WhatsApp only where the source labels it (in the whole load: Bus Vitivinícola de Mendoza and Hostería Senderos in El Chaltén). No photos were collected (AR_DEST_MEDIA empty). Nothing is deleted or overwritten: a destination row is created only when absent and each ficha is inserted only when its normalized name is not already present in the destination. Guarded by the 'argentina_v1' settings marker.",
    request: z.object({}),
    response: z.object({
      ok: z.literal(true),
      loaded: z.boolean(),
      destinations: z.number(),
      hotels: z.number(),
      establishments: z.number(),
      tours: z.number(),
      menuItems: z.number(),
    }),
    async handler(ctx): Promise<{
      ok: true;
      loaded: boolean;
      destinations: number;
      hotels: number;
      establishments: number;
      tours: number;
      menuItems: number;
    }> {
      const db = ctx.db<typeof schema>();
      const result = await loadArgentina(db);
      await applyEstabCoords(db);
      ctx.invalidateQueries();
      return { ok: true, ...result };
    },
  }),

  loadUruguayBase: defineAction({
    description:
      "One-time INSERT-ONLY load of the URUGUAY catalog of 13/12/2026 (seed-uy.ts) — the second international load: 10 NEW destinations, each in its own 'uy-*' micro under the 'internacional' macro (Montevidéu 'mvd', Punta del Este 'pdp', José Ignacio 'jin', Colonia del Sacramento 'col', Carmelo 'carm', Cabo Polonio 'cpo', Punta del Diablo 'pdd', La Paloma 'lpa', Piriápolis 'pira', Termas del Daymán 'day' — ids checked against the WHOLE catalog before the load: 'carm' NOT 'car' (Caraíva/BA) and 'pira' NOT 'pir' (Piranhas/AL), the Argentina-collision lesson), with 251 fichas (116 lodgings, 73 establishments, 62 tours) and NO menu items, collected with source and date in ~/workspace/axis-travel/dados_internacional/uruguai/ (10 base files + RESUMO.md), AS AMENDED by RODADA-COMPLEMENTAR.md (published rates rose from 32/116 to 57/116 lodgings; Réveillon windows for Punta del Este/José Ignacio still 0/19 — pending interactive booking-engine navigation, see UY_PENDENCIAS). PRICES: always in the currency as published (UYU/US$, a bare '$' exactly as published where the page shows only the symbol, or R$ where a Brazilian aggregator published in R$) in the display-only diariaExt/ticketExt/precoExt fields — the numeric R$ price fields stay null and NOTHING is ever converted. COST FIELDS follow the BUENOS AIRES/ARGENTINA precedent: each destination's hotelDia = the median of its published US$ diarias (or of its R$-published diarias where that is the pool, e.g. Montevidéu) converted at PTAX US$ 1 = R$ 5,7407 (BCB, 11/12/2026) and rounded to the nearest R$ 10 — Montevidéu 640, Carmelo 1.320, Punta del Este 790, José Ignacio 740, Colonia 1.210, Piriápolis 570, Cabo Polonio 250, Punta del Diablo 580; La Paloma (only published rate in EUR) and Termas del Daymán (rates only in UYU, and the base carries no UYU→R$ rate) take the DECLARED fallback = median of the eight price-derived hotelDia = 690, documented in the seed-uy.ts header. alimDia = R$ 230 uniform, a DECLARED model parameter (≈US$ 40/day) — only 1 of 73 establishments has a priced menu read. vooBase 380 / vooKm 0,42 (Buenos Aires precedent). Destination nota = mean of the rated lodging fichas: 9,3 / 9,3 / 9,2 / 9,2 / 9,5 / 9,6 / 9,3 / 9,4 / 9,0 / 9,6. Destination fees = null in all 10: the verified IVA facts (lodging IVA 0% for non-residents year-round; gastronomy full IVA reduction 15/11/2026–30/04/2027 with a foreign card, Decreto 271/026) are destination FACTS recorded in the fichas/snapNotes, not app fees. snap is ABSENT in all 10 destinations on purpose: the engine's snap slot only fires for the Fortaleza (FOR) origin and NO FOR fare was read in this collection — the GRU fares read (GRU–MVD GOL round trip from R$ 1.923, KAYAK 13/12/2026; GRU–PDP R$ 2.298,48, GOL official page, 24/12–07/01) live in the snapNotes, never in a snap the engine would read as FOR's. LOCKED ALERTS carried in the fichas/snapNotes: the official Colonia↔Buenos Aires ferry tables (Colonia Express 1h15, 5 departures/day, table 01/12/2026–31/05/2027, from ARS 65.781; Buquebus electric ferry China Zorrilla 1h30, from US$ 43,85; direct BA–Montevidéu ferry 2h45; boat+bus 3h30; Colonia Express opened Puerto Madero→Carmelo on 19/11/2026; Cacciola bankrupt since 2019 — never resurrect); GRU–PDP direct flights are SUMMER ONLY (GOL 17/12/2026–28/02/2027); Paranair Montevidéu–Salto SUSPENDED with sales prohibited by DINAC (Daymán is road access); Cabo Polonio has NO cars (4x4 truck UYU 470 round trip is the only vehicle access); Isla de Lobos landing PROHIBITED (national park since Aug/2024); Cipriani Ocean Resort NOT open (works, out/2027 — excluded); Piriápolis aerosilla operation UNCONFIRMED (never sell as active); Rocha seasonality is extreme (temporary-closure flags carried). Menus: NONE structured — the only priced menu read (This Time, Daymán, from the restaurant's own video) is recorded inside its establishment ficha exactly as the base collected it; Francis (Montevidéu) has an official digital menu whose pages did not open in the complementary round — manual recheck in UY_PENDENCIAS. WhatsApp only where the source labels it (Francis MVD, La Perla del Cabo, Apart Hotel Brisas del Río, Restaurante This Time, Castillo Pittamiglio, Isla Gorriti operator). No photos were collected (UY_DEST_MEDIA empty). Nothing is deleted or overwritten: a destination row is created only when absent and each ficha is inserted only when its normalized name is not already present in the destination. Guarded by the 'uruguay_v1' settings marker.",
    request: z.object({}),
    response: z.object({
      ok: z.literal(true),
      loaded: z.boolean(),
      destinations: z.number(),
      hotels: z.number(),
      establishments: z.number(),
      tours: z.number(),
      menuItems: z.number(),
    }),
    async handler(ctx): Promise<{
      ok: true;
      loaded: boolean;
      destinations: number;
      hotels: number;
      establishments: number;
      tours: number;
      menuItems: number;
    }> {
      const db = ctx.db<typeof schema>();
      const result = await loadUruguay(db);
      await applyEstabCoords(db);
      ctx.invalidateQueries();
      return { ok: true, ...result };
    },
  }),

  trackAccess: defineAction({
    description:
      "Counts one opening of the Axis Viaje app/site for the owner's aggregate statistics (accesses and conversion to signups). Stores only the timestamp — no personal data and no visitor identification.",
    request: z.object({}),
    response: z.object({ ok: z.boolean() }),
    async handler(ctx) {
      const db = ctx.db<typeof schema>();
      await db.insert(schema.accesses).values({});
      return { ok: true };
    },
  }),

  getCatalog: defineAction({
    description:
      "Returns the public catalog scaffolding: origins, macroregions, microregions, motivations, destination list and whether the owner password exists.",
    request: z.object({}),
    response: z.object({
      origins: z.array(z.object({ id: z.string(), nome: z.string(), lat: z.number(), lon: z.number() })),
      micros: z.array(z.object({ id: z.string(), label: z.string(), macro: z.string() })),
      motivations: z.array(z.object({ id: z.string(), label: z.string() })),
      destinations: z.array(
        z.object({
          id: z.string(),
          name: z.string(),
          lat: z.number(),
          lon: z.number(),
          nota: z.number().nullable(),
          micro: z.string(),
          img: z.string().nullable(),
          alt: z.string().nullable(),
          // Adequação (receita de 13/12/2026): a vocação do destino e as
          // motivações adequadas dele, derivadas dos fits no servidor —
          // o cliente usa para, com um destino casado na caixa, abrir o
          // campo de motivação já na vocação e oferecer o leque certo.
          vocacao: z.object({ id: z.string(), label: z.string() }).nullable(),
          // CO-VOCAÇÃO (vocação dupla, 15/12/2026): a segunda identidade
          // do destino, nas mesmas regras do searchTrip (coVocacaoDe).
          coVocacao: z.object({ id: z.string(), label: z.string(), nota: z.number().nullable() }).nullable(),
          motivacoesAdequadas: z.array(z.string()),
        }),
      ),
      ownerConfigured: z.boolean(),
    }),
    async handler(ctx) {
      const db = ctx.db<typeof schema>();
      const rows = await db.select().from(schema.destinations).orderBy(asc(schema.destinations.name));
      const dests = rows.map(destFromRow);
      const itemCounts = await itemCountsByDest(db);
      const ownerHash = await getSetting(db, "owner_hash");
      return {
        origins: catalogOrigins(dests),
        micros: Object.entries(SEED.microLabels).map(([id, label]) => ({
          id,
          label,
          macro: SEED.microMacro[id] ?? "nordeste",
        })),
        motivations: Object.entries(SEED.motivations).map(([id, label]) => ({ id, label })),
        destinations: dests.map((d) => {
          const voc = vocacaoDe(d);
          return {
            id: d.id,
            name: d.nome,
            lat: d.lat,
            lon: d.lon,
            nota: d.nota,
            micro: d.micro,
            img: d.img,
            alt: d.alt,
            vocacao: voc ? { id: voc.id, label: voc.label } : null,
            coVocacao: voc ? coVocacaoDe(d, voc.id, itemCounts.get(d.id) ?? 0) : null,
            motivacoesAdequadas: adequadasDe(d),
          };
        }),
        ownerConfigured: ownerHash !== null,
      };
    },
  }),

  registerClient: defineAction({
    description:
      "Creates a client account on the server (name, e-mail, WhatsApp, home city, motivation, lodging profile and password) and opens a session.",
    request: z.object({
      name: z.string().trim().min(3).max(120),
      email: z.string().trim().email().max(160),
      whatsapp: z.string().trim().min(8).max(20),
      homeCity: z.string().trim().min(2).max(80),
      motivation: z.string().min(1).max(40),
      profile: z.string().min(1).max(20),
      password: z.string().min(6).max(72),
    }),
    response: authResponse,
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const email = args.email.toLowerCase();
      const existing = await db.select().from(schema.clients).where(eq(schema.clients.email, email));
      if (existing.length > 0) {
        return { ok: false, error: "Este e-mail já tem cadastro. Entre com a sua senha.", token: null, client: null };
      }
      const count = await db.select().from(schema.clients);
      const code = `CLI-AXIS-${String(count.length + 1).padStart(4, "0")}`;
      const [inserted] = await db
        .insert(schema.clients)
        .values({
          code,
          name: args.name,
          email,
          whatsapp: args.whatsapp,
          homeCity: args.homeCity,
          motivation: args.motivation,
          profile: args.profile,
          passwordHash: await hashPassword(args.password),
        })
        .returning();
      if (!inserted) throw new Error("registerClient: insert returned no rows");
      const token = await createClientSession(db, inserted.id);
      ctx.invalidateQueries();
      return { ok: true, error: null, token, client: publicClient(inserted) };
    },
  }),

  loginClient: defineAction({
    description: "Signs a registered client in with e-mail and password and opens a server session.",
    request: z.object({
      email: z.string().trim().email().max(160),
      password: z.string().min(1).max(72),
    }),
    response: authResponse,
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const rows = await db
        .select()
        .from(schema.clients)
        .where(eq(schema.clients.email, args.email.toLowerCase()));
      const client = rows[0];
      if (!client || !(await verifyPassword(args.password, client.passwordHash))) {
        return { ok: false, error: "E-mail ou senha não conferem. Confira e tente de novo.", token: null, client: null };
      }
      const token = await createClientSession(db, client.id);
      return { ok: true, error: null, token, client: publicClient(client) };
    },
  }),

  getSession: defineAction({
    description:
      "Returns the signed-in client's public profile for a persistent session token, or null when the session is unknown, expired or revoked. A valid call renews the session's 30-day expiry on use and reports when it currently expires, so the client can show the person they stay signed in.",
    request: z.object({ token: z.string().max(200) }),
    response: z.object({
      client: clientSchema.nullable(),
      sessionExpiresAt: z.string().nullable(),
    }),
    async handler(ctx, args) {
      const session = await validSession(ctx, args.token);
      if (!session) return { client: null, sessionExpiresAt: null };
      const db = ctx.db<typeof schema>();
      const rows = await db.select().from(schema.clients).where(eq(schema.clients.id, session.clientId));
      const client = rows[0];
      if (!client) return { client: null, sessionExpiresAt: null };
      return {
        client: publicClient(client),
        sessionExpiresAt: session.expiresAt ? session.expiresAt.toISOString() : null,
      };
    },
  }),

  logoutClient: defineAction({
    description: "Ends a client session on the server (the 'Sair' button): the token is deleted, so the next visit asks for e-mail and password again.",
    request: z.object({ token: z.string().max(200) }),
    response: okResponse,
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      await db.delete(schema.sessions).where(eq(schema.sessions.token, args.token));
      return { ok: true, error: null };
    },
  }),

  ownerRevokeClientSessions: defineAction({
    description:
      "Owner-only: revokes every active session of one client on the server (all devices are signed out at their next use). Returns only how many sessions were revoked — session tokens are never exposed.",
    request: z.object({ token: z.string().max(200), clientId: z.number().int().positive() }),
    response: z.object({ ok: z.boolean(), error: z.string().nullable(), revoked: z.number() }),
    async handler(ctx, args) {
      if (!(await isOwner(ctx, args.token))) {
        return { ok: false, error: "Sessão do proprietário inválida.", revoked: 0 };
      }
      const db = ctx.db<typeof schema>();
      const rows = await db.select().from(schema.sessions).where(eq(schema.sessions.clientId, args.clientId));
      if (rows.length > 0) {
        await db.delete(schema.sessions).where(eq(schema.sessions.clientId, args.clientId));
      }
      return { ok: true, error: null, revoked: rows.length };
    },
  }),

  updateClientProfile: defineAction({
    description: "Updates the signed-in client's name, WhatsApp, home city, motivation or lodging profile.",
    request: z.object({
      token: z.string().max(200),
      name: z.string().trim().min(3).max(120),
      whatsapp: z.string().trim().min(8).max(20),
      homeCity: z.string().trim().min(2).max(80),
      motivation: z.string().min(1).max(40),
      profile: z.string().min(1).max(20),
    }),
    response: z.object({ ok: z.boolean(), error: z.string().nullable(), client: clientSchema.nullable() }),
    async handler(ctx, args) {
      const client = await clientFromToken(ctx, args.token);
      if (!client) return { ok: false, error: "Sessão expirada. Entre de novo.", client: null };
      const db = ctx.db<typeof schema>();
      const [updated] = await db
        .update(schema.clients)
        .set({
          name: args.name,
          whatsapp: args.whatsapp,
          homeCity: args.homeCity,
          motivation: args.motivation,
          profile: args.profile,
        })
        .where(eq(schema.clients.id, client.id))
        .returning();
      ctx.invalidateQueries();
      return { ok: true, error: null, client: updated ? publicClient(updated) : null };
    },
  }),

  searchTrip: defineAction({
    description:
      "Runs a trip search from the single destination box: a typed state/region returns every option of that state ranked by the AXIS score with the most viable verdict; a typed destination or hotel/pousada name (typos tolerated) goes straight there with that destination/house presented first; an empty box falls back to the macroregion of the traveler's own origin (the 'macro' arg carries a macroregion id from older clients, or the sentinel 'origem' — the form has no macroregion box since 13/12/2026 — asking the server to derive the effective macroregion from the resolved origin coordinates). Two search modes (13/12/2026): 'orcamento' (the traveler has a ceiling — it becomes the budget signal beside the seal, never part of the note) and 'destino' (no ceiling; the answer highlights the itemized total needed). The 'monte sua viagem' options (includeTours, foodMode) change only the cost, never the note. People count (13/12/2026): 'people' (1–8, default 2) — in 'orcamento' mode the teto is the GROUP total and the budget signal compares group cost × group teto; the response carries people + custoGrupo per result. Notes are identical for any people count by construction. Definitive totals model (13/12/2026): the engine computes the GROUP total — road displacement once per vehicle (flight per person), lodging = median of the published rates within the traveler's chosen category × nights × 1 room (always the 2-person base; 3+ people get the notice to confirm the whole group's lodging with the hotel), food per person × people, and exactly ONE tour (the destination's highlight tour with a published price; vehicle price once, per-person price × people); per-person cost = group ÷ people. A component with no published price (lodging category or tour) stays out of the total, flagged, never invented. Motivation adequation (owner recipe, 13/12/2026): every destination carries adequate motivations (fit ≥ 0.60, at least its top 2) and a vocation (top fit, ties broken by the highest Destination Note under the new equation); each result is evaluated at ITS motivation — extras and destination-mode alternatives at their vocation (labeled 'avaliado para …'), the focused destination at the traveler's chosen adequate motivation (defaulting to its vocation in the client), exploration at the traveler's intention — and an inadequate motivation asked for a focused destination returns no seal, only a redirection block with the vocation note. The seal itself is born from the Destination Note at the evaluated motivation (7.2/5.0 ruler), downgraded one step only when the displacement÷stay ratio reaches 0.20, floored at reserve for destinations ≥ 5.0, with a minimum/ideal stay recommendation in the reasons when the ratio tightens. Records the search on the server for the owner.",
    request: z.object({
      token: z.string().max(200).nullable(),
      originId: z.string().max(20).nullable(),
      originLabel: z.string().trim().min(2).max(120),
      originLat: z.number().min(-90).max(90).nullable(),
      originLon: z.number().min(-180).max(180).nullable(),
      macro: z.string().min(1).max(30),
      microText: z.string().trim().max(120),
      // Label of the suggestion the client clicked in the destination box,
      // sent only while the box still shows exactly that label: an explicit
      // pick, resolved by exact destination name — never by fuzzy matching.
      pickedText: z.string().trim().max(120).nullable().optional(),
      // Modo da busca (pacote de 13/12/2026): "orcamento" (o viajante tem
      // um teto — ele vira o sinal ao lado do selo) ou "destino" ("quero ir
      // para X, quanto preciso?" — sem teto; a resposta destaca o total
      // discriminado). Como a nota não depende mais do teto, o cálculo é o
      // mesmo nos dois modos; o que muda é o papel do teto e a apresentação.
      mode: z.enum(["orcamento", "destino"]).optional(),
      // Teto da viagem (R$). Obrigatório na prática no modo orçamento (a
      // interface exige ≥ 300); no modo destino é ausente/0, sem erro e
      // sem punir nada — não há sinal de orçamento sem teto.
      teto: z.number().min(0).max(200000).nullable().optional(),
      diarias: z.number().int().min(1).max(30),
      motivation: z.string().min(1).max(40),
      profile: z.string().min(1).max(20),
      transport: z.string().min(1).max(20),
      evRange: z.number().min(100).max(800),
      evConsumption: z.number().min(8).max(30),
      // "Monte sua viagem" (13/12/2026): o que entra na conta. Mudam só o
      // custo/total — nunca a nota. Defaults: passeios incluídos e
      // alimentação em restaurantes (o comportamento de sempre).
      includeTours: z.boolean().optional(),
      foodMode: z.enum(["restaurantes", "lanches"]).optional(),
      // Quantas pessoas viajam (13/12/2026): 1–8, padrão 2. No modo
      // orçamento o `teto` é o TOTAL do grupo (o sinal compara o custo
      // total do grupo com ele); no modo destino a resposta mostra o
      // custo por pessoa E o total do grupo. Muda SÓ custos e o sinal —
      // as notas (viagem, destino, mercado) são idênticas para qualquer
      // nº de pessoas, por construção: calcScore nunca recebe `people`.
      people: z.number().int().min(1).max(8).optional(),
    }),
    response: z.object({
      ok: z.boolean(),
      error: z.string().nullable(),
      // O modo efetivamente usado nesta busca ("orcamento" | "destino"),
      // ecoado para o cliente apresentar o resultado do jeito certo. Não
      // confundir com o `mode` mais abaixo, que é como a caixa de destino
      // foi entendida (regiao/destino/hotel/localidade/geral).
      searchMode: z.enum(["orcamento", "destino"]),
      originUsed: z.string(),
      microMatched: z.boolean(),
      microNote: z.string().nullable(),
      // How the destination box was understood: "regiao" (only the
      // state/region — every option of it, ranked), "destino" (a chosen
      // destination, presented first), "hotel" (a chosen house, presented
      // first in its destination), "ficha" (a chosen restaurant or tour,
      // presented first in its destination — 18/12/2026) or "geral"
      // (empty/unrecognized box — macroregion fallback).
      mode: z.enum(["regiao", "destino", "hotel", "ficha", "localidade", "geral"]),
      scopeLabel: z.string().nullable(),
      // A typed locality outside the curated base ("Fortaleza", "Maceió"):
      // accepted as the chosen destination, presented first, with the
      // nearest catalog destinations ranked below and the demand recorded
      // as a team pendency (pedidoCode). Never a dead end.
      focusPlace: z
        .object({
          label: z.string(),
          lat: z.number().nullable(),
          lon: z.number().nullable(),
          pedidoCode: z.string().nullable(),
        })
        .nullable(),
      focusDestId: z.string().nullable(),
      focusHotelId: z.number().nullable(),
      // A ficha (restaurante ou passeio) que a caixa nomeou, no modo
      // "ficha": o cliente a fixa em destaque na página do destino dono,
      // como faz com a casa do modo "hotel".
      focusEstabId: z.number().nullable(),
      focusTourId: z.number().nullable(),
      focusLabel: z.string().nullable(),
      bestId: z.string().nullable(),
      results: z.array(tripResultSchema),
    }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      // Modo da busca e "monte sua viagem" (13/12/2026): normalizados uma
      // vez, valem para todos os destinos da resposta. O teto efetivo é 0
      // quando ausente (modo destino) — sem erro e sem punir nada.
      const searchMode = args.mode ?? "orcamento";
      const tetoEff = args.teto ?? 0;
      const includeTours = args.includeTours ?? true;
      const foodMode = args.foodMode ?? "restaurantes";
      const people = args.people ?? 2;
      // Resolve the origin: listed city, GPS coordinates, or free text geocoded server-side.
      let origin: { id: string | null; lat: number; lon: number } | null = null;
      let originUsed = args.originLabel;
      const listedOrigin = args.originId ? SEED.origins[args.originId] : undefined;
      // A catalog DESTINATION picked as origin (16/12/2026): the origin
      // list now includes every destination (see catalogOrigins), so an
      // originId that is not a curated city resolves by the destination's
      // own coordinates — "sair de Touros" starts from Touros itself,
      // not from a geocoding guess of the label.
      let destOrigin: DestData | null = null;
      if (!listedOrigin && args.originId) {
        const drow = (
          await db
            .select()
            .from(schema.destinations)
            .where(eq(schema.destinations.id, destIdOfOriginId(args.originId)))
        )[0];
        if (drow) destOrigin = destFromRow(drow);
      }
      if (listedOrigin) {
        origin = { id: args.originId, lat: listedOrigin.lat, lon: listedOrigin.lon };
        originUsed = listedOrigin.nome;
      } else if (destOrigin) {
        origin = { id: args.originId, lat: destOrigin.lat, lon: destOrigin.lon };
        originUsed = destOrigin.nome;
      } else if (args.originLat !== null && args.originLon !== null) {
        origin = { id: null, lat: args.originLat, lon: args.originLon };
      } else if (!isHereExpression(args.originLabel)) {
        const found = await nominatimSearch(args.originLabel).catch(() => null);
        if (found) {
          origin = { id: null, lat: found.lat, lon: found.lon };
          originUsed = found.label.split(",").slice(0, 2).join(",");
        }
      }
      if (!origin) {
        return {
          ok: false,
          error: isHereExpression(args.originLabel)
            ? "Para sair de onde você está, preciso da sua localização: permita o acesso quando o aparelho perguntar. Se preferir não compartilhar, escolha ou digite a cidade de origem."
            : `Não consegui localizar a origem "${args.originLabel}". Confira o nome da cidade ou ative a sua localização.`,
          originUsed: args.originLabel,
          microMatched: false,
          microNote: null,
          searchMode,
          mode: "geral" as const,
          scopeLabel: null,
          focusPlace: null,
          focusDestId: null,
          focusHotelId: null,
          focusEstabId: null,
          focusTourId: null,
          focusLabel: null,
          bestId: null,
          results: [],
        };
      }

      // Macrorregião EFETIVA do fallback de escopo (caixa de destino
      // vazia): um id normal (clientes antigos) vale exatamente como
      // veio; o sentinela "origem" (cliente novo, origem GPS/texto)
      // deriva DESTA origem já resolvida — a cidade de origem listada
      // mais próxima das coordenadas, pela UF do nome dela ("Natal
      // (RN)" → nordeste). Origem listada internacional ("Buenos Aires
      // (Argentina)") não tem UF brasileira: qualquer falha de derivação
      // cai no padrão histórico "nordeste".
      let effectiveMacro = args.macro;
      if (args.macro === "origem") {
        let nearestNome: string | null = null;
        let nearestKm = Infinity;
        for (const o of Object.values(SEED.origins)) {
          const km = havKm(origin, o);
          if (km < nearestKm) {
            nearestKm = km;
            nearestNome = o.nome;
          }
        }
        effectiveMacro = (nearestNome ? macroFromOriginName(nearestNome) : null) ?? "nordeste";
      }

      const rows = await db.select().from(schema.destinations);
      const dests = rows.map(destFromRow);

      // PASSEIO-DESTAQUE por destino (modelo definitivo de totais,
      // 13/12/2026): UM passeio apenas entra na conta — o primeiro da
      // ordem curada da base (a ordem de carga das fichas, id crescente)
      // com preço PUBLICADO. Nada de média de passeios: a média misturava
      // o passeio-assinatura com itens atípicos e caros (auditoria de
      // Baía Formosa). Destino sem nenhum preço publicado fica fora do
      // mapa — a parcela dele é "sob consulta", nunca inventada.
      const tourRows = await db.select().from(schema.tours);
      const tourDestaqueByDest = new Map<string, { nome: string; preco: number; precoTipo: string }>();
      for (const t of [...tourRows].sort((a, b) => a.id - b.id)) {
        if (t.preco === null) continue;
        if (!tourDestaqueByDest.has(t.destId)) {
          tourDestaqueByDest.set(t.destId, { nome: t.name, preco: t.preco, precoTipo: t.precoTipo });
        }
      }
      // DIÁRIA-BASE da hospedagem por destino: a MEDIANA das diárias
      // publicadas das fichas DENTRO da categoria escolhida pelo
      // viajante (as faixas de priceBand: Econômica ≤ 250, Intermediária
      // 250–600, Premium > 600). Não é o hotelDia gravado na ficha do
      // destino (mediana geral, de exibição) — a conta usa a mediana da
      // faixa de quem busca. Categoria sem nenhuma casa com diária
      // publicada → null: a hospedagem fica fora do total, sinalizada.
      const hotelRows = await db.select().from(schema.hotels);
      const bandWanted = profileIndex(args.profile);
      const diariaCategoriaByDest = new Map<string, number | null>();
      {
        const acc = new Map<string, number[]>();
        for (const h of hotelRows) {
          if (h.diaria === null) continue;
          if (priceBand(h.diaria) !== bandWanted) continue;
          const a = acc.get(h.destId) ?? [];
          a.push(h.diaria);
          acc.set(h.destId, a);
        }
        for (const d of dests) {
          const vals = (acc.get(d.id) ?? []).sort((a, b) => a - b);
          if (vals.length === 0) {
            diariaCategoriaByDest.set(d.id, null);
          } else {
            const mid = Math.floor(vals.length / 2);
            const hi = vals[mid] as number;
            const lo = vals[mid - 1] as number;
            diariaCategoriaByDest.set(d.id, vals.length % 2 === 1 ? hi : (lo + hi) / 2);
          }
        }
      }
      const costOptsFor = (destId: string): CostOptions => ({
        includeTours,
        foodMode,
        diariaCategoria: diariaCategoriaByDest.get(destId) ?? null,
        tourDestaque: tourDestaqueByDest.get(destId) ?? null,
        people,
      });
      // Sinal de orçamento: só existe no modo orçamento e com teto
      // informado — no modo destino não há chip, há o total discriminado.
      // Desde 13/12/2026 o teto é o TOTAL DO GRUPO: a comparação é
      // custo-do-grupo × teto-do-grupo (e o budgetOverBy sai em R$ do
      // grupo). As faixas são as de sempre (folga ≤ 90% do teto).
      const budgetFor = (
        custoGrupo: number,
      ): { budgetSignal: "folga" | "limite" | "acima" | null; budgetOverBy: number | null } => {
        if (searchMode !== "orcamento" || tetoEff <= 0) return { budgetSignal: null, budgetOverBy: null };
        if (custoGrupo > tetoEff) return { budgetSignal: "acima", budgetOverBy: Math.round(custoGrupo - tetoEff) };
        if (custoGrupo > 0.9 * tetoEff) return { budgetSignal: "limite", budgetOverBy: null };
        return { budgetSignal: "folga", budgetOverBy: null };
      };

      // --- Resolve the single destination box -------------------------------
      // Typed tokens, stopwords removed ("quero ir para Pipa" -> ["pipa"]).
      const typed = queryTokens(args.microText);

      // Destination candidate: tiered matching (see matchDestination) — an
      // explicit pick or an exact name always beats a longer fuzzy alias
      // ("aracaju" is Aracaju, never Maracajaú); within a tier the most
      // specific alias wins ("praia da pipa" beats "pipa").
      let destMatch: { dest: DestData; aliasTokens: string[]; specificity: number; exact: boolean } | null = null;
      const textMatch = matchDestination(args.microText, dests, args.pickedText);
      if (textMatch) {
        const dest = dests.find((d) => d.id === textMatch.destId);
        if (dest) {
          destMatch = {
            dest,
            aliasTokens: textMatch.aliasTokens,
            specificity: textMatch.specificity,
            exact: textMatch.exact,
          };
        }
      }

      // State/region candidate: narrowest scope whose alias is fully present
      // ("Rio Grande do Norte – Litoral Norte" -> Litoral Norte; plain
      // "Rio Grande do Norte" -> the whole state, every option). Resolved
      // against SEARCH_SCOPES (derived states + manual non-state scopes +
      // macroregions), so a bare state/region name from ANY loaded state
      // resolves here instead of falling through to the lodging search.
      let regionMatch: { scope: RegionScope; aliasTokens: string[]; specificity: number; exact: boolean } | null = null;
      if (typed.length > 0) {
        for (const scope of SEARCH_SCOPES) {
          for (const alias of scope.aliases) {
            if (!aliasPresent(alias, typed)) continue;
            const aliasTokens = queryTokens(alias);
            // Narrower scope wins ties; longer alias wins otherwise.
            const specificity = aliasTokens.join(" ").length * 10 - scope.micros.length;
            const exact = aliasTokens.every((at) => typed.includes(at));
            if (!regionMatch || specificity > regionMatch.specificity) {
              regionMatch = { scope, aliasTokens, specificity, exact };
            }
          }
        }
        // Legacy microregion labels ("RN — Litoral Norte", "Serra Gaúcha —
        // Gramado") also resolve as a region scope.
        for (const [microId, label] of Object.entries(SEED.microLabels)) {
          if (!aliasPresent(label, typed)) continue;
          const aliasTokens = queryTokens(label);
          const specificity = aliasTokens.join(" ").length * 10 - 1;
          if (!regionMatch || specificity > regionMatch.specificity) {
            regionMatch = {
              scope: { label, micros: [microId], aliases: [label] },
              aliasTokens,
              specificity,
              exact: aliasTokens.every((at) => typed.includes(at)),
            };
          }
        }
      }

      // Hotel/pousada candidate: whatever distinctive words remain after the
      // destination/region words and generic lodging words are removed
      // ("Pousada Bugaendrus em Touros" -> "bugaendrus"; "hotel em Pipa" ->
      // nothing left, so Pipa itself is the answer, not a random house).
      // Só casamento EXATO (toda palavra do alias escrita na caixa,
      // tier >= 1) consome palavras: um palpite difuso (tier 0) NÃO
      // pode roubar palavras do nome de uma casa (16/12/2026, caso
      // "Ilha do Vento"): o alias difuso "ilhabela" — casado só pelo
      // prefixo "ilha" — consumia o token "ilha", a busca de casas
      // rodava só com "vento", a Pousada Ilha do Vento perdia para
      // casas com "vento" no nome/tipo e ainda falhava no guarda da
      // palavra-chefe; no fim, Ilhabela (SP) vencia a busca pela
      // pousada de São Miguel do Gostoso. Com o consumo só-exato, a
      // caixa que nomeia a casa chega inteira à busca de casas — e o
      // destino difuso continua valendo como palpite quando nenhuma
      // casa é nomeada (a tolerância a grafia da caixa de destino
      // não muda).
      const consumed = new Set<string>([
        ...(destMatch?.exact ? destMatch.aliasTokens : []),
        ...(regionMatch?.exact ? regionMatch.aliasTokens : []),
      ]);
      const hotelTokens = typed.filter(
        (t) =>
          !GENERIC_LODGING_WORDS.has(t) &&
          ![...consumed].some((c) => tokenMatches(t, c)),
      );
      // Exact-destination precedence (13/12/2026): when the whole box IS
      // the exact name/alias of a destination (an exact destination
      // candidate whose alias covers every typed word), the destination
      // itself wins — a lodging whose name merely CONTAINS that word
      // must not hijack it (the reported case: "Canela", even picked
      // from the "Canela · RS" suggestion, resolved to the lodging
      // "Pousada Cravo e Canela SJ" in São Joaquim/SC). The hotel-first
      // rule is untouched whenever the box names the house itself
      // ("Pousada Cravo e Canela", "Pousada Bugaendrus em Touros"):
      // those are not exact destination matches (tier-1 at most), so
      // the hotel search below still runs for them.
      const destExactBox = Boolean(
        destMatch &&
          destMatch.exact &&
          typed.length > 0 &&
          typed.every((t) => destMatch!.aliasTokens.some((at) => tokenMatches(t, at))),
      );
      // FICHA candidate (18/12/2026): the box may name a RESTAURANT or a
      // TOUR of the base — or a house whose name the fuzzy lodging score
      // below cannot single out: in Foz do Iguaçu a dozen houses carry
      // "Cataratas" in the name/type text, the fuzzy scores tie, and
      // "Hotel das Cataratas" fell into the out-of-base locality flow
      // (PED-AXIS-0017; same failure for the restaurants "Caçarola do
      // Joca" — PED-AXIS-0018 — and "Cobo Restaurante & Wine Bar" —
      // PED-AXIS-0019 — which the lodging-only search never even saw).
      // STRICT name discipline, the same as namesTheHouse below: every
      // typed content word must be a word of the ficha's OWN name (kind
      // words aside — GENERIC_*_WORDS) and the name's head word must be
      // among them; a word that only appears in the ficha's type/address
      // text never names the ficha. This pass does NOT change the fuzzy
      // lodging score nor the destination matcher: it only runs first,
      // and a house it singles out is the house the fuzzy flow would
      // still have had to tie-break for.
      type FichaKind = "hotel" | "estab" | "tour";
      type FichaHit = { kind: FichaKind; id: number; destId: string; name: string; unmatched: number; parceiro: boolean };
      let fichaMatch: FichaHit | null = null;
      if (!destExactBox && typed.length > 0) {
        const genericsFor = (kind: FichaKind): Set<string> =>
          kind === "hotel" ? GENERIC_LODGING_WORDS : kind === "estab" ? GENERIC_ESTAB_WORDS : GENERIC_TOUR_WORDS;
        // Token equality for THIS pass is stricter than tokenMatches:
        // words of up to 5 letters must be written exactly — at that
        // length a one-letter difference is another ficha ("Cobo", the
        // Bento Gonçalves restaurant, vs "Cubo", a hotel in Rio
        // Branco). Longer words keep the usual typo tolerance.
        const fichaTokenMatches = (t: string, nt: string): boolean =>
          t === nt || (t.length >= 6 && nt.length >= 6 && tokenMatches(t, nt));
        const estabRows = await db.select().from(schema.establishments);
        // The strict pass, parameterized by the token source: the box
        // tokens first; the caller may retry with the NAME COMPONENT of
        // an address label (see the retry below). Same rules either way.
        const fichaPassFor = (source: string[]): FichaHit | null => {
          const fichaCandidates: FichaHit[] = [];
          const considerFicha = (
            kind: FichaKind,
            id: number,
            destId: string,
            name: string,
            apelidos?: string | null,
            parceiro = false,
          ) => {
            const generics = genericsFor(kind);
            const tc = source.filter(
              (t) => !generics.has(t) && ![...consumed].some((c) => tokenMatches(t, c)),
            );
            if (tc.length === 0) return;
            const nameTokens = queryTokens(`${name} ${apelidos ?? ""}`).filter((t) => !generics.has(t));
            if (nameTokens.length === 0) return;
            // Palavras do nome PRÓPRIO, sem apelidos: apelido é caminho
            // de chegada, não palavra restante. Contá-lo penalizava a
            // ficha com apelidos ricos — o Flat Bugaendrus Ponta Negra
            // (apelidos "bugaendrus ponta negra flat bugaendruspn")
            // ficava com 4 palavras "restantes" na busca genérica
            // "Ponta Negra", contra 1 da Pousada Recanto de Ponta
            // Negra, e o desempate por parceria nem era alcançado: a
            // casa em foco continuava sendo a concorrente mesmo com a
            // ênfase aprovada por Adelci em 28/12/2026. Com a conta só
            // no nome próprio, flat e Recanto empatam em 1 restante e
            // a parceira abre como primeira alternativa.
            const ownNameTokens = [
              ...new Set(queryTokens(name).filter((t) => !generics.has(t))),
            ];
            // Every typed content word is a word of the name itself.
            // Ponto/espaço não separam nome (24/12/2026): "drwind" casa
            // com "Dr. Wind" (palavra digitada = junção de palavras
            // vizinhas do nome) e "mi secreto" casa com "MiSecreto"
            // (junção do digitado = uma palavra do nome).
            const matchedName = new Set<string>();
            // Palavras digitadas que NÃO são do nome (rótulo do Google
            // Places clicado: "Dr.WIND Water Sports Club" — water/
            // sports não são genéricas nem do nome). Não descartam de
            // cara: se o nome INTEIRO da ficha estiver digitado (2+
            // palavras), a ficha está nomeada e o resto é descritor
            // do rótulo (24/12/2026, aparelho do proprietário).
            let extraTyped = 0;
            const typedJoined = tc.join("");
            if (tc.length >= 2 && typedJoined.length >= 5 && nameTokens.includes(typedJoined)) {
              matchedName.add(typedJoined);
            } else {
              for (const t of tc) {
                const direct = nameTokens.find((nt) => fichaTokenMatches(t, nt));
                if (direct) {
                  matchedName.add(direct);
                  continue;
                }
                let joined = false;
                if (t.length >= 5) {
                  for (let i = 0; i < nameTokens.length && !joined; i++) {
                    let acc = "";
                    for (let j = i; j < Math.min(i + 3, nameTokens.length); j++) {
                      acc += nameTokens[j];
                      if (j > i && acc === t) {
                        for (let k = i; k <= j; k++) matchedName.add(nameTokens[k] as string);
                        joined = true;
                        break;
                      }
                    }
                  }
                }
                if (!joined) extraTyped++;
              }
            }
            // A palavra-chefe só é exigida de palavra ÚNICA digitada
            // ("vento" sozinho é palavra de lugar, não a Ilha do
            // Vento). Duas ou mais palavras do próprio nome já nomeiam
            // a ficha, mesmo sem a primeira — descritor inicial fora
            // das listas genéricas ("Day Use Dr. Wind" antes de
            // day/use entrarem nelas) não pode esconder a ficha de
            // quem digita o nome pelo qual ela é conhecida.
            const headMatched = matchedName.has(nameTokens[0] as string);
            if (!headMatched && tc.length < 2 && matchedName.size < 2) return;
            // Com palavra estranha ao nome, só nomeia quem digitou o
            // nome inteiro (todas as palavras de conteúdo, 2+): a
            // régua estrita de sempre continua valendo para o resto.
            if (extraTyped > 0 && !(matchedName.size >= 2 && matchedName.size >= nameTokens.length)) return;
            const unmatched = ownNameTokens.filter((t) => !matchedName.has(t)).length;
            // Distinctiveness: a lone short typed word only names the
            // ficha when it is the ficha's whole content name.
            if (!tc.some((t) => t.length >= 4) && unmatched > 0) return;
            fichaCandidates.push({ kind, id, destId, name, unmatched, parceiro });
          };
          for (const h of hotelRows) considerFicha("hotel", h.id, h.destId, h.name, h.apelidos, h.parceiro === 1);
          for (const e of estabRows) considerFicha("estab", e.id, e.destId, e.name, null, e.parceiro === 1);
          for (const t of tourRows) {
            if (t.ativo === 1) considerFicha("tour", t.id, t.destId, t.name, null, t.parceiro === 1);
          }
          if (fichaCandidates.length === 0) return null;
          // Kind signal: a kind word typed in the box ("pousada",
          // "restaurante", "passeio") names the KIND of the ficha —
          // when candidates of the signaled kind exist, only they
          // compete. Without it, "Pousada Bugaendrus" would be stolen
          // by the pousada's own restaurant ("Restaurante da Pousada
          // Bugaendrus"), whose name contains the house's name and
          // covers the typed words with fewer leftovers.
          const signaled = (["hotel", "estab", "tour"] as FichaKind[]).filter((kind) =>
            source.some((t) => genericsFor(kind).has(t)),
          );
          const pool =
            signaled.length > 0 && fichaCandidates.some((c) => signaled.includes(c.kind))
              ? fichaCandidates.filter((c) => signaled.includes(c.kind))
              : fichaCandidates;
          const kindOrder: Record<FichaKind, number> = { hotel: 0, estab: 1, tour: 2 };
          // Ênfase da casa parceira (28/12/2026, pedido de Adelci):
          // empate de nome genérico ("Ponta Negra" casa com várias
          // fichas de Natal com o mesmo nº de palavras restantes) é
          // desempatado pela casa parceira como PRIMEIRA alternativa
          // — ninguém some da lista, a escolha continua do visitante.
          pool.sort(
            (a, b) =>
              a.unmatched - b.unmatched ||
              Number(b.parceiro) - Number(a.parceiro) ||
              kindOrder[a.kind] - kindOrder[b.kind],
          );
          const top = pool[0] as FichaHit;
          // A tie at the top across DIFFERENT destinations is ambiguous
          // (same discipline as the foreign tie of the lodging search):
          // no ficha takes over. Within one destination the fewest
          // unmatched name words win, then house > restaurant > tour.
          const tiedForeign = pool.some(
            (c) =>
              c !== top &&
              c.unmatched === top.unmatched &&
              c.parceiro === top.parceiro &&
              c.destId !== top.destId,
          );
          return tiedForeign ? null : top;
        };
        fichaMatch = fichaPassFor(typed);
        // ADDRESS-LABEL retry (18/12/2026, live failure of the three
        // PED cases): the box does not always carry what the person
        // typed. Clicking a Google Places suggestion replaces the box
        // text with the suggestion's label, and for predictions
        // without a structured format that label is the FULL address
        // text ("Caçarola do Joca, 43, Antonina, PR, Brasil";
        // "Belmond Hotel das Cataratas, Rodovia das Cataratas, ...";
        // "Cobó, Conde, PB, Brasil" for the restaurant typed as
        // "Cobo"). The strict pass above then sees address fragments
        // ("43", "rodovia", "conde", "brasil") that are words of NO
        // ficha name, so every candidate fails the every-word rule
        // and the search falls into the out-of-base locality flow.
        // When the whole box singles out nothing and the text is a
        // comma label, retry the SAME strict pass with the tokens of
        // the first segment — the name component of the label. The
        // discipline is unchanged (head word, short words exact,
        // foreign tie abstains): address words never name a ficha,
        // they are simply not the name. The retry is skipped when
        // the segment is itself an exact destination name — a
        // destination's own label ("Pipa, Tibau do Sul, RN, Brasil")
        // belongs to the destination, never to a house that happens
        // to carry the place's name.
        if (!fichaMatch && args.microText.includes(",")) {
          const segText = (args.microText.split(",")[0] ?? "").trim();
          const segTokens = queryTokens(segText);
          const segDest = segText ? matchDestination(segText, dests, null) : null;
          if (segTokens.length > 0 && segTokens.length < typed.length && !segDest?.exact) {
            fichaMatch = fichaPassFor(segTokens);
          }
        }
      }

      let hotelMatch: { hotel: HotelRow; score: number } | null = null;
      if (!destExactBox && hotelTokens.length > 0 && hotelTokens.some((t) => t.length >= 3)) {
        const hotelRows = await db.select().from(schema.hotels);
        const q = hotelTokens.join(" ");
        const ranked = hotelRows
          .map((h) => ({ h, score: hotelNameScore(h, q, hotelTokens) }))
          .filter((s) => s.score >= 4)
          .sort((a, b) => b.score - a.score || Number(b.h.parceiro === 1) - Number(a.h.parceiro === 1));
        const top = ranked[0];
        if (top) {
          // A tie at a weak score is ambiguous — don't pin a random house.
          const weakTie = Boolean(
            ranked[1] && ranked[1].score === top.score && top.score < 10 && !(top.h.parceiro === 1 && ranked[1].h.parceiro !== 1),
          );
          // A tie with a house of ANOTHER destination is ambiguous at ANY
          // score (15/12/2026, "Ceará-Mirim" case): the leftover token
          // "mirim" tied a Praia Grande/SP house (via "Vila Mirim" in its
          // type text) with "Pousada Iá-Mirim" (AM) at 14, and the winner
          // was whoever the database happened to return first.
          const foreignTie = Boolean(
            ranked[1] &&
              ranked[1].score === top.score &&
              ranked[1].h.destId !== top.h.destId &&
              !(top.h.parceiro === 1 && ranked[1].h.parceiro !== 1),
          );
          // The house may only take over the search when the box names the
          // house itself: every typed remainder token must be a word of
          // the house's own name (generic lodging words aside) and the
          // name's head word must be among them. A token that only appears
          // in the house's type/address text — a neighborhood like "Vila
          // Mirim" — is a place word, not the house's name; a name typed
          // without its head word ("mirim" for "Iá-Mirim") is a place word
          // too. Same discipline as destExactBox above. (Full coverage of
          // the name is NOT required: "Bugaendrus" alone still names
          // "Pousada Bugaendrus", and "Cravo e Canela" still names
          // "Pousada Cravo e Canela SJ".)
          const nameTokens = queryTokens(`${top.h.name} ${top.h.apelidos ?? ""}`).filter(
            (t) => !GENERIC_LODGING_WORDS.has(t),
          );
          const onlyNameWords = hotelTokens.every((t) =>
            nameTokens.some((nt) => tokenMatches(t, nt)),
          );
          const headMatched =
            nameTokens.length > 0 && hotelTokens.some((t) => tokenMatches(t, nameTokens[0] as string));
          // Mesma régua da passada estrita: palavra única precisa ser a
          // palavra-chefe; duas ou mais palavras do nome já nomeiam.
          const namesTheHouse =
            nameTokens.length > 0 && onlyNameWords && (headMatched || hotelTokens.length >= 2);
          if (!weakTie && !foreignTie && namesTheHouse) {
            hotelMatch = { hotel: top.h, score: top.score };
          }
        }
      }
      // A strict name hit on a HOUSE (ficha pass above) beats the fuzzy
      // lodging guess: the typed words are the house's own name, singled
      // out — the fuzzy score may have tied or picked a same-word house.
      if (fichaMatch?.kind === "hotel") {
        const row = hotelRows.find((h) => h.id === fichaMatch.id);
        if (row) hotelMatch = { hotel: row, score: Number.MAX_SAFE_INTEGER };
      }

      // Decide the mode. A named house wins when distinctive words point to
      // it; then a chosen destination; then the state/region alone; the
      // effective macroregion (derived from the origin since 13/12/2026 —
      // there is no macroregion select anymore) is only the
      // empty/unrecognized fallback. A typed state/destination/house
      // overrides it.
      let mode: "regiao" | "destino" | "hotel" | "ficha" | "localidade" | "geral" = "geral";
      let focusPlace: { label: string; lat: number | null; lon: number | null; pedidoCode: string | null } | null =
        null;
      let scopeDests: DestData[] = dests.filter(
        (d) => (SEED.microMacro[d.micro] ?? "nordeste") === effectiveMacro,
      );
      let scopeLabel: string | null = null;
      let focusDest: DestData | null = null;
      let focusHotelId: number | null = null;
      let focusEstabId: number | null = null;
      let focusTourId: number | null = null;
      let focusLabel: string | null = null;

      if (hotelMatch) {
        const dest = dests.find((d) => d.id === hotelMatch.hotel.destId) ?? null;
        if (dest) {
          mode = "hotel";
          focusDest = dest;
          focusHotelId = hotelMatch.hotel.id;
          focusLabel = hotelMatch.hotel.name;
          const micros = regionMicrosForMicro(dest.micro);
          scopeDests = dests.filter((d) => micros.includes(d.micro));
          scopeLabel = regionLabelForMicro(dest.micro);
        }
      }
      // A named restaurant/tour (ficha pass) takes over like a named
      // house: its destination is the focus and the ficha itself is
      // pinned in the destination's own section — never the out-of-base
      // locality flow.
      if (mode === "geral" && fichaMatch && fichaMatch.kind !== "hotel") {
        const dest = dests.find((d) => d.id === fichaMatch.destId) ?? null;
        if (dest) {
          mode = "ficha";
          focusDest = dest;
          if (fichaMatch.kind === "estab") focusEstabId = fichaMatch.id;
          else focusTourId = fichaMatch.id;
          focusLabel = fichaMatch.name;
          const micros = regionMicrosForMicro(dest.micro);
          scopeDests = dests.filter((d) => micros.includes(d.micro));
          scopeLabel = regionLabelForMicro(dest.micro);
        }
      }
      // A state/region name that covers the whole box beats a destination
      // alias that is only a word inside it ("Rio Grande do Norte" is the
      // state, not Rio de Janeiro; "Amazonas" exact beats "Amazônia" fuzzy).
      const coversAll = (aliasTokens: string[] | undefined) =>
        aliasTokens !== undefined &&
        typed.length > 0 &&
        typed.every((t) => aliasTokens.some((at) => tokenMatches(t, at)));
      const regionCoversAll = coversAll(regionMatch?.aliasTokens);
      const destCoversAll = coversAll(destMatch?.aliasTokens);
      if (
        mode === "geral" &&
        regionMatch &&
        regionCoversAll &&
        (!destMatch || !destCoversAll || (regionMatch.exact && !destMatch.exact))
      ) {
        mode = "regiao";
        scopeDests = dests.filter((d) => regionMatch.scope.micros.includes(d.micro));
        scopeLabel = regionMatch.scope.label;
      }
      if (mode === "geral" && destMatch) {
        mode = "destino";
        focusDest = destMatch.dest;
        focusLabel = destMatch.dest.nome;
        const micros = regionMicrosForMicro(destMatch.dest.micro);
        scopeDests = dests.filter((d) => micros.includes(d.micro));
        scopeLabel = regionLabelForMicro(destMatch.dest.micro);
      }
      if (mode === "geral" && regionMatch) {
        // A PARTIAL scope match must not swallow a compound locality name
        // (15/12/2026, "Ceará-Mirim" case): the Ceará STATE scope matched
        // only the first token ("ceara") of the municipality Ceará-Mirim
        // (RN) and this fallback promoted it to Ceará-state region mode —
        // the locality resolution below, which geocodes the full name to
        // the right place, was never reached. When the scope alias does
        // NOT cover the whole box, first ask the geocoder whether the
        // full typed text is a real locality: it wins only when the
        // resolved place name matches the typed words token for token
        // (bidirectional), and then mode stays "geral" so the locality
        // block right below runs as usual. A full-cover scope ("Ceará"
        // alone, "Rio Grande do Norte") never reaches here — it was
        // decided above — and a partial match whose remainder does not
        // geocode to the typed name keeps the region behavior ("praias
        // do Ceará" stays Ceará region mode).
        let localityWins = false;
        if (!regionCoversAll && args.microText.trim()) {
          const typedLabel = args.microText.trim();
          const query = /brasil|\b[A-Z]{2}\b/.test(typedLabel) ? typedLabel : `${typedLabel}, Brasil`;
          const found = await nominatimSearch(query).catch(() => null);
          if (found) {
            const placeTokens = queryTokens(found.label.split(",")[0] ?? "");
            localityWins =
              placeTokens.length > 0 &&
              typed.every((t) => placeTokens.some((pt) => tokenMatches(t, pt))) &&
              placeTokens.every((pt) => typed.some((t) => tokenMatches(t, pt)));
          }
        }
        if (!localityWins) {
          mode = "regiao";
          scopeDests = dests.filter((d) => regionMatch.scope.micros.includes(d.micro));
          scopeLabel = regionMatch.scope.label;
        }
      }
      // Any other typed locality is accepted immediately — never rejected.
      // "Fortaleza", "Maceió", "Canela": geocode it (Brazil bias), present
      // it first as the chosen destination, rank the nearest catalog
      // destinations below, and record the demand as a team pendency so the
      // base grows where people actually search. Even if geocoding finds
      // nothing, the typed name is accepted and registered.
      if (mode === "geral" && typed.length > 0 && args.microText.trim()) {
        const typedLabel = args.microText.trim();
        const query = /brasil|\b[A-Z]{2}\b/.test(typedLabel) ? typedLabel : `${typedLabel}, Brasil`;
        const found = await nominatimSearch(query).catch(() => null);
        const label = found ? found.label.split(",").slice(0, 2).join(",") : typedLabel;
        mode = "localidade";
        focusLabel = label;
        scopeLabel = label;
        if (found) {
          scopeDests = [...dests]
            .sort(
              (a, b) =>
                havKm({ lat: found.lat, lon: found.lon }, a) - havKm({ lat: found.lat, lon: found.lon }, b),
            )
            .slice(0, 6);
        }
        const client0 = await clientFromToken(ctx, args.token);
        const recent = await db
          .select()
          .from(schema.optionRequests)
          .where(eq(schema.optionRequests.destId, "fora-da-base"))
          .orderBy(desc(schema.optionRequests.id));
        const weekAgo = Date.now() - 7 * 24 * 3600 * 1000;
        const dupe = recent.find(
          (r) => norm(r.destName) === norm(label) && r.createdAt.getTime() > weekAgo,
        );
        let pedidoCode: string | null = dupe?.code ?? null;
        if (!dupe) {
          const all = await db.select().from(schema.optionRequests);
          pedidoCode = `PED-AXIS-${String(all.length + 1).padStart(4, "0")}`;
          await db.insert(schema.optionRequests).values({
            code: pedidoCode,
            clientId: client0?.id ?? null,
            clientName: client0?.name ?? null,
            destId: "fora-da-base",
            destName: label,
            profile: args.profile,
            note: `Localidade pesquisada fora da base curada: "${typedLabel}" (origem: ${originUsed}). Equipe: ampliar a base para esta localidade.`,
          });
        }
        focusPlace = { label, lat: found?.lat ?? null, lon: found?.lon ?? null, pedidoCode };
      }
      if (scopeDests.length === 0) {
        // Recognized scope with no catalog destination (should not happen
        // with the current base): fall back honestly to the macroregion.
        mode = "geral";
        focusDest = null;
        focusHotelId = null;
        focusEstabId = null;
        focusTourId = null;
        focusLabel = null;
        scopeLabel = null;
        scopeDests = dests.filter((d) => (SEED.microMacro[d.micro] ?? "nordeste") === effectiveMacro);
      }
      const microMatched = mode !== "geral";

      // MOTIVAÇÃO AVALIADA de cada destino (receita aprovada em
      // 13/12/2026, 21h): a motivação deixou de ser uma só para a busca
      // inteira — cada destino é avaliado na motivação certa para ele:
      //  · EXTRAS (fora do escopo, o "Ver todas as opções"): na VOCAÇÃO
      //    de cada destino — é o catálogo se apresentando pelo que cada
      //    lugar tem de melhor, com o rótulo "avaliado para {vocação}";
      //  · MODO DESTINO/CASA (há um destino em foco): o EM FOCO é
      //    avaliado na motivação que a pessoa escolheu — o cliente abre
      //    o campo já na vocação dele e oferece as adequadas; se a
      //    escolhida for INADEQUADA para ele, não há selo: a avaliação
      //    mostrada é a da vocação e o cartão ganha o bloco de
      //    redirecionamento. Os DEMAIS destinos do escopo são
      //    alternativas de comparação: cada um na sua vocação;
      //  · EXPLORAÇÃO (região/geral/localidade): a motivação é a
      //    INTENÇÃO de quem busca ("quero praia — onde?") e vale para
      //    todo o escopo, como sempre foi.
      const destModeFocus =
        (mode === "destino" || mode === "hotel" || mode === "ficha") && focusDest ? focusDest : null;
      const avaliacaoDe = (d: DestData, inScope: boolean): { mot: string; redirect: boolean } => {
        const voc = vocacaoDe(d);
        if (!inScope) return { mot: voc?.id ?? args.motivation, redirect: false };
        if (destModeFocus) {
          if (d.id === destModeFocus.id) {
            if (adequadasDe(d).includes(args.motivation)) {
              return { mot: args.motivation, redirect: false };
            }
            return { mot: voc?.id ?? args.motivation, redirect: true };
          }
          return { mot: voc?.id ?? args.motivation, redirect: false };
        }
        return { mot: args.motivation, redirect: false };
      };
      // Bloco de redirecionamento (fora da vocação): o texto pronto, no
      // padrão dos textos da simulação aprovada — sem nota-veredito do
      // combo pedido, com a nota da vocação ao lado.
      const redirectFor = (
        d: DestData,
        notaVocacao: number | null,
      ): { text: string; notaVocacao: number | null; vocacaoLabel: string } | null => {
        const voc = vocacaoDe(d);
        if (!voc) return null;
        const pedida = motivationShort(args.motivation);
        const notaTxt = notaVocacao !== null ? fmtNota1(notaVocacao) : "em coleta";
        return {
          text: `${d.nome} não é destino de ${pedida} — o forte dele é outra coisa. Na vocação dele (${motivationShort(voc.id)}), a Nota do Destino é ${notaTxt}. A avaliação de ${pedida} não se aplica a ele — quer ${pedida} de verdade? Veja os destinos de ${pedida} que aparecem nesta busca, a partir da sua origem.`,
          notaVocacao,
          vocacaoLabel: voc.label,
        };
      };

      const ranked = scopeDests
        .map((d) => {
          const auto = autoCalc(d, origin, args.diarias, args.transport, args.evRange, args.evConsumption, costOptsFor(d.id));
          // O teto que o calcScore enxerga é o teto POR PESSOA (o teto
          // digitado é o total do grupo) — a semântica interna do ip fica
          // a de sempre; e, desde 13/12/2026, o orçamento nem entra na
          // nota: ele só alimenta o sinal ao lado do selo.
          const av = avaliacaoDe(d, true);
          const score = calcScore(d, auto, tetoEff / people, av.mot, args.diarias);
          return { d, auto, score, inScope: true, motAval: av.mot, redirect: av.redirect };
        })
        .sort((a, b) => b.score.iamx - a.score.iamx);

      const best = ranked[0] ?? null;
      // Presentation order: the destination/house the client asked for comes
      // first; the rest stays ranked by the Nota AXIS.
      const scored =
        focusDest && ranked.some((s) => s.d.id === focusDest.id)
          ? [
              ...ranked.filter((s) => s.d.id === focusDest.id),
              ...ranked.filter((s) => s.d.id !== focusDest.id),
            ]
          : ranked;

      // TODOS os outros destinos do catálogo — de qualquer macrorregião,
      // inclusive os internacionais — ride along marked out of scope
      // (correção de 13/12/2026, pedido do proprietário): the client keeps
      // the first screen clean (searched destination + highlights) and
      // only reveals them, grouped by state (Brasil) or by country
      // (Internacional), under "Ver todas as opções". Antes esta lista era
      // filtrada pela macrorregião do escopo, e por isso a área Nacional x
      // Internacional dos resultados nunca recebia o catálogo inteiro:
      // numa busca RN/Nordeste o Internacional vinha com 0 destinos e o
      // Brasil só com os estados do Nordeste (e numa busca internacional
      // o Brasil nunca chegava). autoCalc/calcScore são os mesmos do
      // escopo — cálculo puro e local, sem chamada externa por destino —
      // e scored/ranked/best (o veredito) NÃO mudam: só a lista fora de
      // escopo cresce. Recife (PE) never mixes into a Pipa (RN) search
      // unless the client opens Pernambuco under "Ver todas as opções".
      const extraScored = dests
        .filter((d) => !scopeDests.some((s) => s.id === d.id))
        .map((d) => {
          const auto = autoCalc(d, origin, args.diarias, args.transport, args.evRange, args.evConsumption, costOptsFor(d.id));
          const av = avaliacaoDe(d, false);
          const score = calcScore(d, auto, tetoEff / people, av.mot, args.diarias);
          return { d, auto, score, inScope: false, motAval: av.mot, redirect: av.redirect };
        })
        .sort((a, b) => b.score.iamx - a.score.iamx);
      const allScored = [...scored, ...extraScored];

      const client = await clientFromToken(ctx, args.token);
      await db.insert(schema.searches).values({
        clientId: client?.id ?? null,
        clientName: client?.name ?? null,
        originLabel: originUsed,
        // Registra a macro EFETIVA (a que o fallback de escopo usou de
        // fato), nunca o sentinela "origem".
        macro: effectiveMacro,
        microText: args.microText || null,
        // No modo destino não há teto: registra 0 (a coluna é NOT NULL) —
        // a ausência de teto fica legível justamente pelo 0 ao lado do
        // modo, e nenhuma nota depende deste valor.
        teto: tetoEff,
        diarias: args.diarias,
        motivation: args.motivation,
        profile: args.profile,
        transport: args.transport,
        bestDestId: best?.d.id ?? null,
        // A non-finite iamx means the evaluation failed for the best
        // destination: record "no valid best" instead of persisting NaN,
        // which later poisons every validated read of the searches table
        // (ownerData incident, 12/12/2026).
        bestScore: best && Number.isFinite(best.score.iamx) ? Math.round(best.score.iamx * 1000) / 1000 : null,
        bestVerdict: best && Number.isFinite(best.score.iamx) ? best.score.status : null,
      });
      ctx.invalidateQueries();

      // Lastro coletado por destino, para a guarda de evidência da
      // vocação dupla nos resultados (coVocacaoDe).
      const itemCounts = await itemCountsByDest(db);

      return {
        ok: true,
        error: null,
        originUsed,
        microMatched,
        microNote: null,
        searchMode,
        mode,
        scopeLabel,
        focusPlace,
        focusDestId: focusDest?.id ?? null,
        focusHotelId,
        focusEstabId,
        focusTourId,
        focusLabel,
        bestId: best?.d.id ?? null,
        results: allScored.map(({ d, auto, score, inScope, motAval, redirect }) => {
          const voc = vocacaoDe(d);
          const coVoc = voc ? coVocacaoDe(d, voc.id, itemCounts.get(d.id) ?? 0) : null;
          const redirectBlock = redirect ? redirectFor(d, score.destNote) : null;
          return {
          destId: d.id,
          name: d.nome,
          micro: d.micro,
          microLabel: SEED.microLabels[d.micro] ?? d.micro,
          img: d.img,
          alt: d.alt,
          media: parseMedia(d.mediaJson),
          lat: d.lat,
          lon: d.lon,
          inScope,
          mode: auto.mode,
          carImpossible: auto.carImpossible,
          tempo: auto.tempo,
          custo: auto.custo,
          people,
          custoGrupo: auto.custoGrupo,
          transp: auto.transp,
          hosp: auto.hosp,
          transpGrupo: auto.transpGrupo,
          hospGrupo: auto.hospGrupo,
          alimGrupo: auto.alimGrupo,
          passeiosGrupo: auto.passeiosGrupo,
          taxasGrupo: auto.taxasGrupo,
          hospInfo: auto.hospInfo,
          hospGrupoAviso: auto.hospGrupoAviso,
          alim: auto.alim,
          passeios: auto.passeios,
          passeiosInfo: auto.passeiosInfo,
          passeiosNome: auto.passeiosNome,
          ...budgetFor(auto.custoGrupo),
          taxas: auto.taxas,
          roadKm: auto.roadKm,
          stops: auto.stops,
          // Referência dupla (19/12/2026): a diária de alta do destino vai
          // crua (é insumo de exibição, não de cálculo) e a nota passa
          // pela mesma limpeza pública do snapNote.
          hotelNightAlta: d.hotelDiaAlta,
          hotelNightAltaNote: cleanPublicText(d.hotelDiaAltaNote),
          iamx: Math.round(score.iamx * 1000) / 1000,
          notaMercado: d.nota,
          // A Nota do Destino DESTA avaliação: na motivação avaliada
          // (motAval) — no redirecionamento, é a nota da vocação, que é
          // a que o bloco anuncia. É o mesmo número que o calcScore
          // usou para o selo (score.destNote).
          notaDestino: score.destNote,
          // Adequação deste destino (receita): vocação, leque de
          // adequadas e a motivação em que ele foi avaliado aqui.
          vocacao: voc ? { id: voc.id, label: voc.label } : null,
          coVocacao: coVoc,
          motivacoesAdequadas: adequadasDe(d),
          motivacaoAvaliada: motAval,
          // "Avaliado para {motivação}" — só quando a avaliação não é a
          // intenção que a pessoa digitou nesta busca (vocação
          // automática dos extras e das alternativas do modo destino).
          // Quando a avaliação é pela vocação e o destino tem DUPLA, o
          // rótulo nomeia as duas ("Avaliado para Praias paradisíacas +
          // Gastronomia", principal primeiro) — a apresentação padrão
          // do destino é a dupla; a matemática da busca não muda.
          avaliadoLabel:
            motAval !== args.motivation
              ? motAval === voc?.id && coVoc
                ? `${motivationLabel(motAval)} + ${coVoc.label}`
                : motivationLabel(motAval)
              : null,
          redirect: redirectBlock,
          recDias: score.recDias,
          // Fora da vocação não há selo — o cartão mostra o bloco de
          // redirecionamento no lugar da pílula.
          status: redirect ? null : score.status,
          reasons: score.reasons,
          };
        }),
      };
    },
  }),

  searchHotels: defineAction({
    description:
      "Fuzzy hotel search across the whole catalog: finds a typed hotel or pousada name even with typos, so the searched house can be shown first.",
    request: z.object({ query: z.string().trim().min(2).max(80) }),
    response: z.object({
      matches: z.array(
        z.object({ hotelId: z.number(), destId: z.string(), destName: z.string(), name: z.string(), tipo: z.string().nullable() }),
      ),
    }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const hotels = await db.select().from(schema.hotels);
      const dests = await db.select().from(schema.destinations);
      const destName = new Map(dests.map((d) => [d.id, d.name]));
      const q = norm(args.query);
      const qTokens = q.split(" ").filter((t) => t.length > 2);
      const scored = hotels
        .map((h) => ({ h, score: hotelNameScore(h, q, qTokens) }))
        .filter((s) => s.score >= 3)
        .sort((a, b) => b.score - a.score)
        .slice(0, 5);
      return {
        matches: scored.map(({ h }) => ({
          hotelId: h.id,
          destId: h.destId,
          destName: destName.get(h.destId) ?? h.destId,
          name: h.name,
          tipo: h.tipo,
        })),
      };
    },
  }),

  suggestLocalities: defineAction({
    description:
      "Autocomplete suggestions for the destination box while the client types. When the Google Places key is configured in the Owner Area it returns Places Autocomplete results for Brazil with no place-type restriction — localities, neighborhoods, airports, addresses and points of interest — with the detail carrying the city/UF (or a summarized address) when Google provides one; otherwise it returns an empty list and the page suggests from its embedded base of Brazilian cities. The typed text is always accepted either way.",
    request: z.object({ query: z.string().trim().min(2).max(80) }),
    response: z.object({
      source: z.enum(["google-places", "embutida"]),
      suggestions: z.array(z.object({ label: z.string(), detail: z.string().nullable() })),
    }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      // Ênfase às casas da casa (pedido de Adelci, 28/12/2026):
      // pesquisando "Ponta Negra" ou "Bugaendrus Ponta Negra", o Flat
      // Bugaendrus Ponta Negra aparece primeiro; pesquisando
      // "Bugaendrus", aparecem Bugaendrus Paradise (Touros) e
      // Bugaendrus Ponta Negra. Só casas parceiras (parceiro=1) cujo
      // nome/apelidos contêm todas as palavras digitadas entram, na
      // frente das sugestões de lugar — nenhum concorrente é escondido
      // das demais buscas.
      const qTokens = queryTokens(args.query);
      const partnerRows = (await db.select().from(schema.hotels)).filter(
        (h) =>
          h.parceiro === 1 &&
          qTokens.length > 0 &&
          qTokens.every((t) => norm(`${h.name} ${h.apelidos ?? ""}`).split(" ").includes(t)),
      );
      const destRowsAll = await db.select().from(schema.destinations);
      const destNameById = new Map(destRowsAll.map((d) => [d.id, d.name]));
      const houseSuggestions = partnerRows
        .sort((a, b) => {
          const exact = (h: typeof a) =>
            norm(h.name).includes(norm(args.query)) ? 0 : 1;
          return exact(a) - exact(b) || a.name.localeCompare(b.name, "pt-BR");
        })
        .map((h) => ({ label: h.name, detail: destNameById.get(h.destId) ?? null }));
      const key = await getSetting(db, "apikey_google_places");
      if (!key) return { source: "embutida" as const, suggestions: houseSuggestions };
      try {
        const url =
          "https://places.googleapis.com/v1/places:autocomplete";
        const res = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json", "X-Goog-Api-Key": key },
          body: JSON.stringify({
            input: args.query,
            languageCode: "pt-BR",
            regionCode: "BR",
            includedRegionCodes: ["br"],
            // Sem includedPrimaryTypes de propósito: com o filtro omitido a
            // Places API retorna todos os tipos de lugar — localidades,
            // bairros (sublocality/neighborhood), aeroportos, endereços e
            // pontos de interesse. A restrição anterior (só locality e áreas
            // administrativas) escondia bairros e aeroportos das sugestões.
          }),
          signal: AbortSignal.timeout(8000),
        });
        if (!res.ok) return { source: "embutida" as const, suggestions: houseSuggestions };
        const data = (await res.json()) as {
          suggestions?: { placePrediction?: PlacesPrediction }[];
        };
        const suggestions = (data.suggestions ?? [])
          .map((sg) => placesSuggestion(sg.placePrediction))
          .filter((sg): sg is { label: string; detail: string | null } => sg !== null)
          .slice(0, 8);
        return { source: "google-places" as const, suggestions: [...houseSuggestions, ...suggestions] };
      } catch {
        return { source: "embutida" as const, suggestions: houseSuggestions };
      }
    },
  }),

  airportPlaces: defineAction({
    description:
      "In-app guide for inside an airport ('Dentro do aeroporto'): given one of the 20 Brazilian hubs (IATA, display place name and the airport's public coordinates) and one of five categories (gates, vip, food, shops, parking), it searches Google Places around the airport point (~1.5 km location bias) with the owner's server-side Places key and returns the places of THAT airport in THAT category — name, external rating with review count, the reputation-only Nota AXIS (same sExt10 as establishments), address (which usually carries terminal/floor), open-now when Google provides it, and coordinates for the in-app route. Results farther than 2 km from the airport point are dropped (large terminals span wide; nothing from the surrounding city enters). Without a configured key, or when the API refuses the call, or when nothing is found, it returns an empty list with an honest notice — it never invents places.",
    request: z.object({
      iata: z.string().trim().min(3).max(4),
      mapsName: z.string().trim().min(2).max(80),
      lat: z.number().min(-90).max(90),
      lng: z.number().min(-180).max(180),
      category: z.enum(["gates", "vip", "food", "shops", "parking"]),
    }),
    response: z.object({
      aviso: z.string().nullable(),
      places: z.array(
        z.object({
          name: z.string(),
          notaAxis: z.number().nullable(),
          rExt: z.number().nullable(),
          rExt10: z.number().nullable(),
          nAval: z.number().nullable(),
          endereco: z.string().nullable(),
          openNow: z.boolean().nullable(),
          lat: z.number(),
          lng: z.number(),
          distanceKm: z.number(),
        }),
      ),
    }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      // A consulta de cada categoria: palavra-chave combinada com o nome
      // do aeroporto e o código IATA ("sala VIP lounge aeroporto
      // Guarulhos GRU"). Portões não têm tipo próprio no Places — a
      // palavra-chave + o filtro de distância resolvem; estacionamento
      // idem (o tipo "parking" sozinho perderia táxi e locadoras, que
      // fazem parte da categoria).
      const QUERIES: Record<typeof args.category, string> = {
        gates: "portões de embarque check-in",
        vip: "sala VIP lounge",
        food: "restaurantes cafés lanchonetes",
        shops: "lojas duty free presentes farmácia",
        parking: "estacionamento táxi locadora de veículos",
      };
      const key = await getSetting(db, "apikey_google_places");
      if (!key) {
        return {
          aviso:
            "A busca de lugares dentro do aeroporto está sendo preparada pela equipe Axis Viaje e ainda não está ativa. Por enquanto, os painéis e as placas do aeroporto indicam portões, salas VIP, lojas e estacionamento.",
          places: [],
        };
      }
      const center = { lat: args.lat, lon: args.lng };
      const found = await placesTextSearchAround(
        key,
        `${QUERIES[args.category]} aeroporto ${args.mapsName} ${args.iata}`,
        center,
        1500,
      );
      if (found === null) {
        return {
          aviso: "Não consegui consultar os lugares do aeroporto agora. Confira a conexão e tente de novo em instantes.",
          places: [],
        };
      }
      const seen = new Set<string>();
      const places = found
        .filter((p) => {
          const id = p.id ?? p.displayName?.text ?? "";
          if (!id || seen.has(id)) return false;
          seen.add(id);
          return p.location?.latitude != null && p.location?.longitude != null;
        })
        .map((p) => {
          const lat = p.location?.latitude as number;
          const lng = p.location?.longitude as number;
          const rawKm = haversineKm(center, { lat, lon: lng });
          const rExt = typeof p.rating === "number" ? p.rating : null;
          const nAval = typeof p.userRatingCount === "number" ? p.userRatingCount : null;
          return {
            name: p.displayName?.text?.trim() || "Lugar sem nome publicado",
            // Nota AXIS = só reputação (S_ext), a MESMA função dos
            // estabelecimentos — decisão do proprietário de 12/12/2026.
            notaAxis: notaAxisScore({ rExt, nAval }),
            rExt,
            rExt10: rExt !== null ? Math.round(rExt * 20) / 10 : null,
            nAval,
            endereco: p.formattedAddress?.trim() || null,
            openNow: typeof p.currentOpeningHours?.openNow === "boolean" ? p.currentOpeningHours.openNow : null,
            lat,
            lng,
            distanceKm: Math.round(rawKm * 10) / 10,
            rawKm,
          };
        })
        // Só o que é do aeroporto: o viés de 1,5 km aproxima, e o corte
        // de 2 km pela distância real cobre o vão dos terminais grandes
        // sem deixar entrar lugar da cidade ao redor.
        .filter((p) => p.rawKm <= 2)
        // Reputação primeiro (Nota AXIS), "em coleta" por último; a
        // distância do ponto do aeroporto desempata.
        .sort((a, b) => (b.notaAxis ?? -1) - (a.notaAxis ?? -1) || a.rawKm - b.rawKm)
        .slice(0, 12)
        .map(({ rawKm: _rawKm, ...p }) => p);
      if (places.length === 0) {
        return {
          aviso:
            "Não encontrei lugares desta categoria dentro deste aeroporto nesta consulta. As placas e os painéis do aeroporto mostram as opções de cada terminal.",
          places: [],
        };
      }
      return { aviso: null, places };
    },
  }),

  placeHere: defineAction({
    description:
      "Names the establishment the person is physically in, from their GPS position, merging TWO sources into one candidate list ordered by real distance: (1) our own catalog — hotels and establishments with stored coordinates (the same ESTAB_COORDS backfill the seeding applies; a lodging without its own coordinates inherits the point of a same-destination sibling ficha of the same house whose name matches by containment, e.g. the pousada's restaurant), and (2) a Google Places Nearby Search (owner's server-side key) in a ~150 m circle around the point, restricted to commerce/establishment types. The same establishment coming from both sources (same place id, or matching name with nearby pins) is deduplicated to one record with the smaller distance. Each candidate carries its source ('axis' | 'google'): the client auto-names 'Você está em: <establishment> — <city/UF>' when the nearest qualifying candidate is within ~60 m for a Google pin or ~120 m for our own verified coordinate (which may sit anywhere inside a large property), and offers the neighbors within the search radius for a one-tap label switch. The identification changes ONLY the displayed origin label — every calculation keeps using the raw GPS coordinates. With no key, a refused API call, or no establishment around (a residence, open street), the list is just whatever the internal source found (possibly empty) and the client keeps the reverse-geocoded place name, with no error shown.",
    request: z.object({ lat: z.number().min(-90).max(90), lon: z.number().min(-180).max(180) }),
    response: z.object({
      places: z.array(
        z.object({
          name: z.string(),
          primaryType: z.string().nullable(),
          types: z.array(z.string()),
          endereco: z.string().nullable(),
          cityUf: z.string().nullable(),
          lat: z.number(),
          lng: z.number(),
          distanceM: z.number(),
          source: z.enum(["google", "axis"]),
        }),
      ),
    }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const center = { lat: args.lat, lon: args.lon };

      // Fonte interna primeiro: a nossa base, com as coordenadas que a
      // equipe verificou — responde mesmo sem chave do Google e cobre o
      // ponto exato das casas que nós mesmos localizamos (o pino do
      // Google de um resort grande pode ficar longe de onde a pessoa
      // está, e a chamada externa pode voltar vazia; nos dois casos a
      // fonte interna é quem nomeia).
      const internal = await internalPlacesHere(db, center);

      const google: PlaceHereCandidate[] = [];
      const key = await getSetting(db, "apikey_google_places");
      if (key) {
        const found = await placesSearchNearby(key, center, PLACE_HERE_RADIUS_M);
        if (found !== null) {
          const seen = new Set<string>();
          for (const p of found) {
            const id = p.id ?? p.displayName?.text ?? "";
            if (!id || seen.has(id)) continue;
            seen.add(id);
            const lat = p.location?.latitude;
            const lng = p.location?.longitude;
            const name = p.displayName?.text?.trim();
            if (lat == null || lng == null || !name) continue;
            // Só o que está de verdade colado ao ponto: o círculo é o
            // pedido, e a distância real calculada confirma o candidato.
            const distanceM = Math.round(haversineKm(center, { lat, lon: lng }) * 1000);
            if (distanceM > PLACE_HERE_RADIUS_M) continue;
            google.push({
              name,
              primaryType: p.primaryType ?? null,
              types: p.types ?? [],
              endereco: p.formattedAddress?.trim() || null,
              cityUf: cityUfFromAddress(p.formattedAddress),
              lat,
              lng,
              distanceM,
              source: "google",
              placesId: p.id ?? null,
              lodging: (p.types ?? []).includes("lodging"),
            });
          }
        }
      }

      // Uma lista só: o mesmo estabelecimento vindo das duas fontes
      // (mesmo place id, ou nome casando com pinos próximos) vale um
      // registro só, com a menor distância e os dados do pino mais
      // próximo.
      const samePlace = (a: PlaceHereCandidate, b: PlaceHereCandidate) =>
        (a.placesId !== null && a.placesId === b.placesId) ||
        (placesNameMatch(a.name, b.name) &&
          haversineKm({ lat: a.lat, lon: a.lng }, { lat: b.lat, lon: b.lng }) * 1000 <= 200);
      const merged: PlaceHereCandidate[] = [];
      for (const cand of [...internal, ...google]) {
        const idx = merged.findIndex((m) => samePlace(m, cand));
        if (idx === -1) {
          merged.push(cand);
          continue;
        }
        const kept = merged[idx] as PlaceHereCandidate;
        // A mesma casa nas duas fontes vale um registro só. Quem
        // representa a casa é a hospedagem quando só um dos dois é
        // hospedagem (a pousada, não o restaurante dela); entre iguais,
        // fica o pino mais próximo. A distância guardada é a do pino mais
        // próximo dos dois — é a distância honesta até a casa.
        const winner =
          cand.lodging !== kept.lodging
            ? cand.lodging
              ? cand
              : kept
            : cand.distanceM < kept.distanceM
              ? cand
              : kept;
        merged[idx] = { ...winner, distanceM: Math.min(cand.distanceM, kept.distanceM) };
      }

      const places = merged
        // Dentro da nossa base, a hospedagem representa a casa: se um
        // estabelecimento nosso ficou a poucos metros de um hotel nosso
        // de nome casando (a ficha do restaurante da pousada, no mesmo
        // ponto), quem fica é a ficha de hospedagem.
        .filter(
          (c, i) =>
            c.lodging ||
            c.source !== "axis" ||
            !merged.some(
              (o, j) =>
                j !== i &&
                o.lodging &&
                o.source === "axis" &&
                placesNameMatch(c.name, o.name) &&
                haversineKm({ lat: c.lat, lon: c.lng }, { lat: o.lat, lon: o.lng }) * 1000 <= 30,
            ),
        )
        .sort(
          (a, b) => a.distanceM - b.distanceM || (a.source === b.source ? 0 : a.source === "axis" ? -1 : 1),
        )
        .slice(0, 10)
        .map(({ placesId: _placesId, lodging: _lodging, ...p }) => p);
      return { places };
    },
  }),

  placePhoto: defineAction({
    description:
      "PILOT (owner decision, 13/12/2026): the first Google Places photo of one lodging or establishment in Touros or Natal, for the top of its card, with the photographer's name for the credit line ('Foto: {author} · via Google'). Places photos are Google users' content: under Google's terms they are DISPLAYED through the API with attribution — never downloaded into our own library — so the server fetches the photo media with the owner's server-side key (the key never reaches the client) and returns the image inline as a data URI; nothing is persisted (no image bytes on disk or in the database), and an in-memory TTL cache keeps repeat views from re-calling the API. Resolution mirrors the ratings recollection: the place id stored on the ficha when there is one (the 12/12/2026 recollection populated it), otherwise a text search accepted only with exactly one name-matching result. Outside the two pilot destinations, with no key configured, with no unique match or with no photos published, the answer is photo: null and the card renders exactly as before.",
    request: z.object({ kind: z.enum(["hotel", "estab"]), id: z.number().int().positive() }),
    response: z.object({ photo: z.string().nullable(), author: z.string().nullable() }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      return placePhotoCached(db, args.kind, args.id);
    },
  }),

  routeChargingStations: defineAction({
    description:
      "EV charging stations along the corridor of an electric-car trip (owner request, 12/12/2026): the client calls this lazily when it renders the trip section of a result whose mode is 'carro-eletrico', re-sending the same origin fields it sent to searchTrip plus the result's coordinates. The server resolves the origin exactly like searchTrip (listed city, GPS or server-side geocode), samples the OSRM road geometry (straight line as fallback) every ~40 km, queries Google Places Nearby for electric_vehicle_charging_station within ~15 km of each sample with the owner's server-side key (the key never reaches the client), dedupes by place id, sorts by route km from the origin, then selects greedily with a minimum spacing along the route (gap = clamp(round(routeKm/10), 12, 50) km, so an origin-city cluster cannot crowd out the corridor) and caps at 12 stations. Connector types/counts/power appear only when Places publishes evChargeOptions for that station — never invented. Fully fail-soft: no key returns an honest 'being prepared' notice; any API failure or empty corridor returns an empty list and the search/card are never affected.",
    request: z.object({
      originId: z.string().max(20).nullable(),
      originLabel: z.string().trim().min(2).max(120),
      originLat: z.number().min(-90).max(90).nullable(),
      originLon: z.number().min(-180).max(180).nullable(),
      destLat: z.number().min(-90).max(90),
      destLon: z.number().min(-180).max(180),
    }),
    response: z.object({
      aviso: z.string().nullable(),
      routeKm: z.number().nullable(),
      stations: z.array(
        z.object({
          name: z.string(),
          endereco: z.string().nullable(),
          lat: z.number(),
          lng: z.number(),
          kmFromOrigin: z.number(),
          connectors: z.array(
            z.object({
              label: z.string(),
              count: z.number().nullable(),
              maxKw: z.number().nullable(),
            }),
          ),
        }),
      ),
    }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      // A origem se resolve como no searchTrip: cidade da lista,
      // coordenadas de GPS, ou texto geocodificado no servidor.
      let origin: { lat: number; lon: number } | null = null;
      const listedOrigin = args.originId ? SEED.origins[args.originId] : undefined;
      // Como no searchTrip: originId de DESTINO do catálogo resolve
      // pelas coordenadas do destino (16/12/2026).
      let destOrigin: DestData | null = null;
      if (!listedOrigin && args.originId) {
        const drow = (
          await db
            .select()
            .from(schema.destinations)
            .where(eq(schema.destinations.id, destIdOfOriginId(args.originId)))
        )[0];
        if (drow) destOrigin = destFromRow(drow);
      }
      if (listedOrigin) {
        origin = { lat: listedOrigin.lat, lon: listedOrigin.lon };
      } else if (destOrigin) {
        origin = { lat: destOrigin.lat, lon: destOrigin.lon };
      } else if (args.originLat !== null && args.originLon !== null) {
        origin = { lat: args.originLat, lon: args.originLon };
      } else if (!isHereExpression(args.originLabel)) {
        const found = await nominatimSearch(args.originLabel).catch(() => null);
        if (found) origin = { lat: found.lat, lon: found.lon };
      }
      if (!origin) return { aviso: null, routeKm: null, stations: [] };
      const key = await getSetting(db, "apikey_google_places");
      if (!key) {
        return {
          aviso:
            "Os eletropostos do caminho estão sendo preparados pela equipe Axis Viaje e ainda não estão ativos. Por enquanto, planeje as paradas de recarga num aplicativo de rede de recarga antes de sair.",
          routeKm: null,
          stations: [],
        };
      }
      try {
        const { routeKm, stations } = await collectRouteChargingStationsCached(
          key,
          origin,
          { lat: args.destLat, lon: args.destLon },
        );
        return { aviso: null, routeKm, stations };
      } catch {
        return { aviso: null, routeKm: null, stations: [] };
      }
    },
  }),

  nearbyChargingStations: defineAction({
    description:
      "EV charging stations around a reference point, for the 'Ir agora' tool (owner request, 13/12/2026): the client sends either the GPS coordinates it already obtained for 'Ir agora' (lat/lon) or a typed place/address (originText — owner request, 13/12/2026: the person may be in Touros and want the stations of Natal), which the server geocodes with the same nominatimSearch used by the trip-search origins. The response echoes the resolved center (coordinates + short label) so the client can name the reference the distances are measured from. The server queries Google Places Nearby for electric_vehicle_charging_station within ~10 km of the center with the owner's server-side key (the key never reaches the client), dedupes by place id, sorts by straight-line distance from the center and caps at 10 stations. Connector types/counts/power appear only when Places publishes evChargeOptions for that station — never invented. Fully fail-soft: no key returns an honest 'being prepared' notice; an ungeocodable address returns an honest 'not found' notice with an empty list; any API failure or empty area returns an empty list and 'Ir agora' is never affected.",
    request: z.object({
      lat: z.number().min(-90).max(90).nullable(),
      lon: z.number().min(-180).max(180).nullable(),
      // Origem digitada ("Av. Hermes da Fonseca, Natal"): quando vem
      // preenchida (e não é expressão de "onde eu estou"), ela manda —
      // a busca gira em torno do endereço, não do GPS.
      originText: z.string().trim().max(160).nullable().optional(),
    }),
    response: z.object({
      aviso: z.string().nullable(),
      // O ponto em torno do qual a busca girou: coordenadas usadas e o
      // rótulo resolvido (endereço encontrado, curto) — nulo no caminho
      // do GPS, em que a referência é a própria pessoa.
      center: z
        .object({ lat: z.number(), lon: z.number(), label: z.string() })
        .nullable(),
      stations: z.array(
        z.object({
          name: z.string(),
          endereco: z.string().nullable(),
          lat: z.number(),
          lng: z.number(),
          kmFromYou: z.number(),
          connectors: z.array(
            z.object({
              label: z.string(),
              count: z.number().nullable(),
              maxKw: z.number().nullable(),
            }),
          ),
        }),
      ),
    }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      // Resolve o centro da busca: endereço digitado (geocodificado pelo
      // MESMO nominatimSearch das origens da pesquisa) ou o GPS enviado.
      let center: { lat: number; lon: number } | null = null;
      let centerLabel: string | null = null;
      const typed = args.originText?.trim() ?? "";
      if (typed && !isHereExpression(typed)) {
        const found = await nominatimSearch(typed).catch(() => null);
        if (!found) {
          return {
            aviso: `Não encontrei o endereço “${typed}”. Confira o nome da rua, do bairro ou da cidade — ou toque em “Usar minha localização” para buscar perto de você.`,
            center: null,
            stations: [],
          };
        }
        center = { lat: found.lat, lon: found.lon };
        // Rótulo curto, como o originUsed da pesquisa: os dois primeiros
        // trechos do nome resolvido ("Av. Hermes da Fonseca, Tirol").
        centerLabel = found.label.split(",").slice(0, 2).join(",");
      } else if (args.lat !== null && args.lon !== null) {
        center = { lat: args.lat, lon: args.lon };
      } else {
        return {
          aviso:
            "Para mostrar os eletropostos, preciso da sua localização ou de um endereço no campo “Perto de onde?”: permita o acesso à localização quando o aparelho perguntar, ou digite o endereço, o bairro ou a cidade.",
          center: null,
          stations: [],
        };
      }
      const key = await getSetting(db, "apikey_google_places");
      if (!key) {
        return {
          aviso:
            "A busca de eletropostos por perto está sendo preparada pela equipe Axis Viaje e ainda não está ativa. Por enquanto, procure os postos de recarga num aplicativo de rede de recarga.",
          center: centerLabel ? { ...center, label: centerLabel } : null,
          stations: [],
        };
      }
      try {
        const { stations } = await collectNearbyChargingStationsCached(key, center);
        return {
          aviso: null,
          center: centerLabel ? { ...center, label: centerLabel } : null,
          stations,
        };
      } catch {
        return {
          aviso: null,
          center: centerLabel ? { ...center, label: centerLabel } : null,
          stations: [],
        };
      }
    },
  }),

  listHotels: defineAction({
    description:
      "Lists the lodging options of one destination ranked by the Nota AXIS for the client's chosen profile; a pinned hotel (the one the client searched for) comes first.",
    request: z.object({
      destId: z.string().min(1).max(20),
      profile: z.string().min(1).max(20),
      pinHotelId: z.number().int().nullable(),
    }),
    // destMedia/destName (16/12/2026): a ficha da casa mostra, separada e
    // rotulada ("O destino"), a galeria de fotos do destino da casa —
    // pedido do proprietário: o visitante "viaja pelas fotos" do lugar
    // mesmo quando a casa ainda não tem fotos próprias coletadas. Só vai
    // o que a ficha do destino já tem de mídia verificada; destino sem
    // galeria devolve a lista vazia e a faixa não aparece no cliente.
    response: z.object({
      hotels: z.array(hotelSchema),
      destName: z.string().nullable(),
      destMedia: mediaSchema,
    }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const destRows = await db.select().from(schema.destinations).where(eq(schema.destinations.id, args.destId));
      const dest = destRows[0];
      const rows = await db.select().from(schema.hotels).where(eq(schema.hotels.destId, args.destId));
      const hotels = rows
        .map((h) => {
          const s = notaHotel(h, args.profile);
          return {
            id: h.id,
            destId: h.destId,
            name: h.name,
            tipo: cleanPublicText(h.tipo),
            diaria: h.diaria,
            diariaExt: h.diariaExt,
            nota: h.nota,
            aval: h.aval,
            fonteNota: cleanPublicText(h.fonteNota),
            site: h.site,
            reserva: h.reserva,
            tel: h.tel,
            whats: h.whats,
            whatsMsg: h.whatsMsg,
            email: h.email,
            agoda: h.agoda,
            endereco: cleanPublicEndereco(h.endereco),
            lat: hotelCoords(h.destId, h.name, h.lat, h.lon).lat,
            lon: hotelCoords(h.destId, h.name, h.lat, h.lon).lon,
            pq: cleanPublicText(h.pq),
            media: parseMedia(h.mediaJson),
            notaAxis: s.notaAxis,
            band: s.band,
            ressalvas: s.ressalvas,
          };
        })
        // Ênfase à casa parceira (pedido de Adelci, 28/12/2026): a
        // casa da casa abre a lista do destino (Flat Bugaendrus Ponta
        // Negra em Natal, Pousada Bugaendrus em Touros); as demais
        // seguem por Nota AXIS, casas "em coleta" por último (R2).
        // Nenhum concorrente é escondido.
        .sort((a, b) => {
          const pa = rows.find((r) => r.id === a.id)?.parceiro === 1 ? 0 : 1;
          const pb = rows.find((r) => r.id === b.id)?.parceiro === 1 ? 0 : 1;
          return pa - pb || (b.notaAxis ?? -1) - (a.notaAxis ?? -1);
        });
      if (args.pinHotelId !== null) {
        const idx = hotels.findIndex((h) => h.id === args.pinHotelId);
        if (idx > 0) {
          const [pinned] = hotels.splice(idx, 1);
          if (pinned) hotels.unshift(pinned);
        }
      }
      return {
        hotels,
        destName: dest?.name ?? null,
        destMedia: dest ? parseMedia(dest.mediaJson) : [],
      };
    },
  }),

  requestMoreOptions: defineAction({
    description:
      "Records a client's request for more lodging options at a destination on the server, so the owner sees the demand and expands the curated base (and later the contracted APIs feed it automatically).",
    request: z.object({
      token: z.string().max(200).nullable(),
      destId: z.string().min(1).max(20),
      profile: z.string().min(1).max(20),
      note: z.string().trim().max(300).nullable(),
    }),
    response: z.object({ ok: z.boolean(), error: z.string().nullable(), code: z.string().nullable() }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const dests = await db.select().from(schema.destinations).where(eq(schema.destinations.id, args.destId));
      const dest = dests[0];
      if (!dest) return { ok: false, error: "Destino não encontrado.", code: null };
      const client = await clientFromToken(ctx, args.token);
      const count = await db.select().from(schema.optionRequests);
      const code = `PED-AXIS-${String(count.length + 1).padStart(4, "0")}`;
      await db.insert(schema.optionRequests).values({
        code,
        clientId: client?.id ?? null,
        clientName: client?.name ?? null,
        destId: dest.id,
        destName: dest.name,
        profile: args.profile,
        note: args.note && args.note.trim() ? args.note.trim() : null,
      });
      ctx.invalidateQueries();
      return { ok: true, error: null, code };
    },
  }),

  listEstablishments: defineAction({
    description:
      "Lists restaurants and bars at the destination ranked by the Nota AXIS for the chosen ticket band, each with direct contacts, its published menu (dishes and prices only where the house publishes them; otherwise the caveat with the reason) and the reason for any caveat. A pinned establishment (the one the client searched for by name) comes first.",
    request: z.object({
      destId: z.string().min(1).max(20),
      ticketBand: z.number().int().min(0).max(2),
      pinEstabId: z.number().int().nullable().optional(),
    }),
    response: z.object({ establishments: z.array(establishmentSchema) }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const rows = await db
        .select()
        .from(schema.establishments)
        .where(eq(schema.establishments.destId, args.destId));
      const menuRows = await db.select().from(schema.menuItems).orderBy(asc(schema.menuItems.ordem));
      const menuByEstab = new Map<number, typeof menuRows>();
      for (const m of menuRows) {
        const list = menuByEstab.get(m.establishmentId) ?? [];
        list.push(m);
        menuByEstab.set(m.establishmentId, list);
      }
      const list = rows
        .map((e) => publicEstab(e, args.ticketBand, menuByEstab.get(e.id) ?? []))
        // Houses "em coleta" (notaAxis null) go last (R2).
        .sort((a, b) => (b.notaAxis ?? -1) - (a.notaAxis ?? -1));
      if (args.pinEstabId != null) {
        const idx = list.findIndex((e) => e.id === args.pinEstabId);
        if (idx > 0) {
          const [pinned] = list.splice(idx, 1);
          if (pinned) list.unshift(pinned);
        }
      }
      return { establishments: list };
    },
  }),

  nearbyRestaurants: defineAction({
    description:
      "Finds catalog restaurants around where the person is — GPS coordinates ('onde eu estou') or a typed place/address geocoded server-side — STRICTLY within the chosen radius (2, 5 or 10 km): every catalog house with confirmed coordinates participates, the filter uses the real (unrounded) distance, and no house outside the radius is ever returned as a result. Houses without confirmed coordinates never enter. Also returns, separately and only as information, the nearest houses beyond the radius so an empty result can say how far the closest registered house is — the client never renders those as options inside the radius.",
    request: z.object({
      lat: z.number().min(-90).max(90).nullable(),
      lon: z.number().min(-180).max(180).nullable(),
      placeText: z.string().trim().max(160),
      radiusKm: z.number().min(0.5).max(50),
      ticketBand: z.number().int().min(0).max(2),
    }),
    response: z.object({
      ok: z.boolean(),
      error: z.string().nullable(),
      center: z.object({ lat: z.number(), lon: z.number(), label: z.string() }).nullable(),
      radiusKm: z.number(),
      restaurants: z.array(nearbyEstablishmentSchema),
      nearest: z.array(nearbyEstablishmentSchema),
      semLocalizacao: z.number(),
      totalCatalogo: z.number(),
    }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const fail = (error: string) => ({
        ok: false,
        error,
        center: null,
        radiusKm: args.radiusKm,
        restaurants: [],
        nearest: [],
        semLocalizacao: 0,
        totalCatalogo: 0,
      });
      let center: { lat: number; lon: number; label: string } | null = null;
      if (args.lat !== null && args.lon !== null) {
        const label =
          (await nominatimReverse(args.lat, args.lon).catch(() => null)) ?? "Onde você está";
        center = { lat: args.lat, lon: args.lon, label };
      } else if (args.placeText && !isHereExpression(args.placeText)) {
        const found = await nominatimSearch(args.placeText).catch(() => null);
        if (!found)
          return fail(
            `Não encontrei "${args.placeText}". Confira o nome do bairro, da cidade ou do endereço — ou toque em "Usar minha localização" para procurar onde você está.`,
          );
        center = found;
      } else {
        return fail(
          "Para procurar perto de você, preciso da sua localização: permita o acesso quando o aparelho perguntar. Se preferir não compartilhar, digite o bairro, a cidade ou o endereço no campo.",
        );
      }
      const [rows, menuRows, destinations] = await Promise.all([
        db.select().from(schema.establishments),
        db.select().from(schema.menuItems).orderBy(asc(schema.menuItems.ordem)),
        db.select().from(schema.destinations),
      ]);
      const menuByEstab = new Map<number, typeof menuRows>();
      for (const m of menuRows) {
        const list = menuByEstab.get(m.establishmentId) ?? [];
        list.push(m);
        menuByEstab.set(m.establishmentId, list);
      }
      const destName = new Map(destinations.map((d) => [d.id, d.name]));
      // Every catalog house with confirmed coordinates participates — the
      // whole establishments table is read, with no per-destination subset.
      // Houses without confirmed coordinates never enter the radius search
      // (no estimated distance); they stay reachable from the destination
      // page and are counted in semLocalizacao.
      const located = rows.filter(
        (e): e is EstabRow & { lat: number; lon: number } => e.lat !== null && e.lon !== null,
      );
      const withDistance = located
        .map((e) => {
          const rawKm = haversineKm(center, e);
          return {
            // The real distance is display-only since the owner decision
            // of 12/12/2026: it never enters the note (reputation only).
            ...publicEstab(e, args.ticketBand, menuByEstab.get(e.id) ?? []),
            // Display value (1 decimal). The radius filter below uses the
            // raw distance, never this rounded one — a house at 2,04 km
            // does NOT pass a 2 km radius just because it displays "2,0".
            distanceKm: Math.round(rawKm * 10) / 10,
            rawKm,
            destName: destName.get(e.destId) ?? e.destId,
          };
        })
        // Nearest first; the Nota AXIS breaks ties and helps choose
        // ("em coleta" houses lose the tie-break, never the distance order).
        .sort((a, b) => a.rawKm - b.rawKm || (b.notaAxis ?? -1) - (a.notaAxis ?? -1));
      // RIGID radius (owner correction, 12/12/2026): results are ONLY the
      // houses whose real distance is within the chosen radius. Houses
      // beyond it go solely to `nearest`, an information-only field the
      // client uses to say how far the closest house is — never as cards
      // inside the radius result (that fallback is what showed a house
      // 75 km away in a 2 km search).
      const inside = withDistance.filter((r) => r.rawKm <= args.radiusKm);
      const outside = withDistance.filter((r) => r.rawKm > args.radiusKm);
      return {
        ok: true,
        error: null,
        center,
        radiusKm: args.radiusKm,
        restaurants: inside.map(({ rawKm: _rawKm, ...r }) => r),
        nearest: outside.slice(0, 3).map(({ rawKm: _rawKm, ...r }) => r),
        semLocalizacao: rows.length - located.length,
        totalCatalogo: rows.length,
      };
    },
  }),

  listTours: defineAction({
    description:
      "Lists the tours catalog of one destination ranked by the Nota AXIS (same establishment formula) for the chosen price band, with published price (per person, per vehicle or entrance), duration, departure, what is included, operator and direct contact. A pinned tour (the one the client searched for by name) comes first.",
    request: z.object({
      destId: z.string().min(1).max(20),
      ticketBand: z.number().int().min(0).max(2),
      pinTourId: z.number().int().nullable().optional(),
    }),
    response: z.object({ tours: z.array(tourSchema) }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const rows = await db.select().from(schema.tours).where(eq(schema.tours.destId, args.destId));
      const tours = rows
        .filter((t) => t.ativo === 1)
        .map((t) => publicTour(t))
        // Tours "em coleta" (notaAxis null) go last (R2).
        .sort((a, b) => (b.notaAxis ?? -1) - (a.notaAxis ?? -1));
      if (args.pinTourId != null) {
        const idx = tours.findIndex((t) => t.id === args.pinTourId);
        if (idx > 0) {
          const [pinned] = tours.splice(idx, 1);
          if (pinned) tours.unshift(pinned);
        }
      }
      return { tours };
    },
  }),

  registerContact: defineAction({
    description:
      "Records a direct-booking contact on the server (internal management record with the establishment's AXIS voucher code and estimated 9% commission) and returns the code and the message the client presents to the hotel. EVERY public contact registers here first (owner rule, 12/12/2026): a logged-in client is linked automatically; a visitor may leave a light identification (guestName/guestWhats) or none at all — the record is created either way. When valid check-in/check-out dates are given, the returned message ends with the dates sentence (owner model, 16/12/2026) so the dates travel with the WhatsApp/e-mail text; the optional people count joins that sentence only when the calling flow knows it.",
    request: z.object({
      token: z.string().max(200).nullable(),
      hotelId: z.number().int().positive(),
      channel: z.enum(["whatsapp", "reserva", "site", "telefone", "email"]),
      checkin: z.string().max(10).nullable(),
      checkout: z.string().max(10).nullable(),
      guestName: z.string().max(120).nullable(),
      guestWhats: z.string().max(30).nullable(),
      // Opcional (16/12/2026): quando o fluxo conhece o nº de pessoas (o
      // roteiro conhece; o cartão do hotel, não), ele entra na frase de
      // datas da mensagem. Ausente = a frase sai sem o trecho de pessoas.
      people: z.number().int().min(1).max(30).nullable().optional(),
    }),
    response: z.object({
      ok: z.boolean(),
      error: z.string().nullable(),
      code: z.string().nullable(),
      voucherCode: z.string().nullable(),
      message: z.string().nullable(),
      nights: z.number().nullable(),
      total: z.number().nullable(),
    }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const rows = await db.select().from(schema.hotels).where(eq(schema.hotels.id, args.hotelId));
      const hotel = rows[0];
      if (!hotel) return { ok: false, error: "Estabelecimento não encontrado.", code: null, voucherCode: null, message: null, nights: null, total: null };
      const client = await clientFromToken(ctx, args.token);
      const guest = guestIdentification(client, args.guestName, args.guestWhats);
      let nights: number | null = null;
      if (args.checkin && args.checkout) {
        const start = new Date(`${args.checkin}T00:00:00`);
        const end = new Date(`${args.checkout}T00:00:00`);
        const diff = Math.round((end.getTime() - start.getTime()) / 86400000);
        if (diff > 0 && diff <= 60) nights = diff;
      }
      const total = hotel.diaria !== null && nights !== null ? Math.round(hotel.diaria * nights * 100) / 100 : null;
      const commission = total !== null ? Math.round(total * (COMMISSION_PCT / 100) * 100) / 100 : null;
      const voucherCode =
        hotel.voucher ?? `AXIS-${norm(hotel.name).split(" ").filter((w) => w.length > 2).slice(0, 2).join("-").toUpperCase()}`;
      const count = await db.select().from(schema.reservationRecords);
      const code = `REG-AXIS-${String(count.length + 1).padStart(4, "0")}`;
      await db.insert(schema.reservationRecords).values({
        code,
        clientId: client?.id ?? null,
        clientName: guest.name,
        clientWhats: guest.whats,
        kind: "hospedagem",
        hotelId: hotel.id,
        hotelName: hotel.name,
        destId: hotel.destId,
        channel: args.channel,
        checkin: args.checkin,
        checkout: args.checkout,
        diaria: hotel.diaria,
        nights,
        total,
        commissionPct: COMMISSION_PCT,
        commissionValue: commission,
        voucherCode,
        status: "indicado",
      });
      ctx.invalidateQueries();
      const baseMessage = hotel.whatsMsg
        ? withVoucherRef(hotel.whatsMsg, voucherCode)
        : `Olá! Vim pela Axis Viaje (código ${voucherCode}) e quero reservar na ${hotel.name}. Pode me passar a disponibilidade?`;
      // A linha de cadastro (Adelci, 20/12/2026) entra logo depois da base:
      // a casa lê na mensagem se quem escreve é cadastrado ou visitante.
      const baseComCadastro = comLinhaCadastro(baseMessage, client);
      // Com check-in/check-out válidos, a frase de datas entra no FIM da
      // mensagem (depois do texto da casa/padrão e do voucher) — é o que faz
      // os campos de data do cartão merecerem existir (Adelci, 16/12/2026).
      // Sem datas válidas, a mensagem é exatamente a de antes. Vale para
      // WhatsApp e e-mail, que usam este mesmo texto.
      const message =
        nights !== null && args.checkin && args.checkout
          ? `${/[.!?…]$/.test(baseComCadastro.trimEnd()) ? `${baseComCadastro.trimEnd()} ` : `${baseComCadastro.trimEnd()}. `}${fraseDatas(args.checkin, args.checkout, nights, args.people ?? null)}`
          : baseComCadastro;
      return { ok: true, error: null, code, voucherCode, message, nights, total };
    },
  }),

  registerTourContact: defineAction({
    description:
      "Records a direct tour booking contact on the server (internal record with the tour's AXIS voucher code and estimated 9% commission) and returns the code and the prefilled message for the operator. Same registration rule as lodging: logged-in client linked automatically, visitor identified only by the optional light identification (guestName/guestWhats).",
    request: z.object({
      token: z.string().max(200).nullable(),
      tourId: z.number().int().positive(),
      channel: z.enum(["whatsapp", "site", "telefone", "email"]),
      date: z.string().max(10).nullable(),
      people: z.number().int().min(1).max(30),
      guestName: z.string().max(120).nullable(),
      guestWhats: z.string().max(30).nullable(),
    }),
    response: z.object({
      ok: z.boolean(),
      error: z.string().nullable(),
      code: z.string().nullable(),
      voucherCode: z.string().nullable(),
      message: z.string().nullable(),
      total: z.number().nullable(),
    }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const rows = await db.select().from(schema.tours).where(eq(schema.tours.id, args.tourId));
      const tour = rows[0];
      if (!tour) return { ok: false, error: "Passeio não encontrado.", code: null, voucherCode: null, message: null, total: null };
      const client = await clientFromToken(ctx, args.token);
      const guest = guestIdentification(client, args.guestName, args.guestWhats);
      const total =
        tour.preco === null
          ? null
          : Math.round((tour.precoTipo === "veiculo" ? tour.preco : tour.preco * args.people) * 100) / 100;
      const commission = total !== null ? Math.round(total * (COMMISSION_PCT / 100) * 100) / 100 : null;
      const voucherCode = tourVoucher(tour);
      const count = await db.select().from(schema.reservationRecords);
      const code = `REG-AXIS-${String(count.length + 1).padStart(4, "0")}`;
      await db.insert(schema.reservationRecords).values({
        code,
        clientId: client?.id ?? null,
        clientName: guest.name,
        clientWhats: guest.whats,
        kind: "passeio",
        tourId: tour.id,
        hotelName: tour.name,
        destId: tour.destId,
        channel: args.channel,
        eventDate: args.date,
        people: args.people,
        diaria: tour.preco,
        total,
        commissionPct: COMMISSION_PCT,
        commissionValue: commission,
        voucherCode,
        status: "indicado",
      });
      ctx.invalidateQueries();
      const dateTxt = args.date ? ` para o dia ${args.date.split("-").reverse().join("/")}` : "";
      // Linha de cadastro ao final (Adelci, 20/12/2026): a operadora lê na
      // mensagem se quem escreve é cadastrado ou visitante.
      const message = comLinhaCadastro(
        `Olá! Vim pela Axis Viaje (código ${voucherCode}) e quero reservar o passeio "${tour.name}"${dateTxt}, para ${args.people} ${args.people === 1 ? "pessoa" : "pessoas"}. Pode me passar a disponibilidade e o valor final?`,
        client,
      );
      return { ok: true, error: null, code, voucherCode, message, total };
    },
  }),

  registerTableReservation: defineAction({
    description:
      "Records an advance table reservation contact on the server (internal record with the restaurant's AXIS voucher code and estimated 9% commission over the ticket estimate) and returns the code and the prefilled message with restaurant, date, time and party size. Same registration rule as lodging: logged-in client linked automatically, visitor identified only by the optional light identification (guestName/guestWhats).",
    request: z.object({
      token: z.string().max(200).nullable(),
      establishmentId: z.number().int().positive(),
      channel: z.enum(["whatsapp", "site", "telefone", "email"]),
      date: z.string().min(10).max(10),
      time: z.string().min(4).max(5),
      people: z.number().int().min(1).max(30),
      guestName: z.string().max(120).nullable(),
      guestWhats: z.string().max(30).nullable(),
    }),
    response: z.object({
      ok: z.boolean(),
      error: z.string().nullable(),
      code: z.string().nullable(),
      voucherCode: z.string().nullable(),
      message: z.string().nullable(),
      total: z.number().nullable(),
    }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const rows = await db
        .select()
        .from(schema.establishments)
        .where(eq(schema.establishments.id, args.establishmentId));
      const estab = rows[0];
      if (!estab) return { ok: false, error: "Restaurante não encontrado.", code: null, voucherCode: null, message: null, total: null };
      const client = await clientFromToken(ctx, args.token);
      const guest = guestIdentification(client, args.guestName, args.guestWhats);
      const total = estab.ticket !== null ? Math.round(estab.ticket * args.people * 100) / 100 : null;
      const commission = total !== null ? Math.round(total * (COMMISSION_PCT / 100) * 100) / 100 : null;
      const voucherCode = estab.voucher ?? tourVoucher(estab);
      const count = await db.select().from(schema.reservationRecords);
      const code = `REG-AXIS-${String(count.length + 1).padStart(4, "0")}`;
      await db.insert(schema.reservationRecords).values({
        code,
        clientId: client?.id ?? null,
        clientName: guest.name,
        clientWhats: guest.whats,
        kind: "restaurante",
        establishmentId: estab.id,
        hotelName: estab.name,
        destId: estab.destId,
        channel: args.channel,
        eventDate: args.date,
        eventTime: args.time,
        people: args.people,
        diaria: estab.ticket,
        total,
        commissionPct: COMMISSION_PCT,
        commissionValue: commission,
        voucherCode,
        status: "indicado",
      });
      ctx.invalidateQueries();
      // Linha de cadastro ao final (Adelci, 20/12/2026): a casa lê na
      // mensagem se quem escreve é cadastrado ou visitante.
      const message = comLinhaCadastro(
        `Olá! Vim pela Axis Viaje (código ${voucherCode}) e quero reservar uma mesa no ${estab.name} no dia ${args.date.split("-").reverse().join("/")}, às ${args.time}, para ${args.people} ${args.people === 1 ? "pessoa" : "pessoas"}. Pode confirmar a disponibilidade?`,
        client,
      );
      return { ok: true, error: null, code, voucherCode, message, total };
    },
  }),

  buildItinerary: defineAction({
    description:
      "Builds an editable day-by-day itinerary suggestion from the search (destination, nights, motivation, budget ceiling and lodging profile): morning/afternoon/evening slots with the chosen lodging, catalog tours and menu restaurants, respecting rest, with estimated cost per day and total against the ceiling, plus the alternative pools for swapping items.",
    request: z.object({
      destId: z.string().min(1).max(20),
      nights: z.number().int().min(1).max(14),
      motivation: z.string().min(1).max(40),
      profile: z.string().min(1).max(20),
      teto: z.number().min(0).max(200000),
      people: z.number().int().min(1).max(10),
      hotelId: z.number().int().positive().nullable(),
      // ESCOLHAS MARCADAS NA PÁGINA DO DESTINO (especificação de
      // Adelci, 16/12/2026 23:49 + 17/12/2026 00:01): o passeio e o
      // restaurante que a pessoa MARCOU nas abas do destino entram na
      // montagem com PRIORIDADE — vão para a frente da fila de rotação
      // do seu tipo (o hotel marcado já entra pelo hotelId acima, que
      // é a escolha explícita de sempre). É preferência ordenada, não
      // filtro nem imposição: valem as réguas de sempre por cima dela
      // (turno certo do passeio, casa fechada no turno nunca entra,
      // variedade de restaurantes, passeio não repete). Opcionais e
      // anuláveis: chamada sem eles monta exatamente como antes.
      prefTourId: z.number().int().positive().nullable().optional(),
      prefRestId: z.number().int().positive().nullable().optional(),
    }),
    response: z.object({
      ok: z.boolean(),
      error: z.string().nullable(),
      destId: z.string(),
      destName: z.string(),
      nights: z.number(),
      people: z.number(),
      tetoTotal: z.number(),
      hotel: z
        .object({
          id: z.number(),
          name: z.string(),
          diaria: z.number().nullable(),
          diariaExt: z.string().nullable(),
          notaAxis: z.number().nullable(),
          site: z.string().nullable(),
          reserva: z.string().nullable(),
          whats: z.string().nullable(),
          tel: z.string().nullable(),
          voucher: z.string().nullable(),
          // Texto público da ficha da casa (o mesmo `pq` do cartão):
          // o PDF do roteiro o imprime como descrição curta da
          // hospedagem escolhida (decisão de Adelci, 16/12/2026).
          pq: z.string().nullable(),
        })
        .nullable(),
      items: z.array(
        z.object({
          id: z.string(),
          day: z.number(),
          slot: z.string(),
          kind: z.string(),
          refId: z.number().nullable(),
          title: z.string(),
          subtitle: z.string(),
          // Texto descritivo curto da ficha do item (passeio:
          // `descricao` da ficha, com `pq` como reserva; restaurante:
          // `pq` da ficha; null em turnos livres e quando a ficha não
          // tem texto). Só o PDF do roteiro o usa (16/12/2026).
          desc: z.string().nullable(),
          cost: z.number().nullable(),
          site: z.string().nullable(),
          whats: z.string().nullable(),
          tel: z.string().nullable(),
          // Opening hours of a restaurant item (owner decision,
          // 14/12/2026): horarioTxt is the house's confirmed hours
          // text (null when unconfirmed or not a restaurant);
          // horarioAviso is true when the item is a restaurant whose
          // hours are NOT confirmed for its slot — the client shows
          // "Confirmar o horário de funcionamento" under the item.
          horarioTxt: z.string().nullable(),
          horarioAviso: z.boolean(),
          sugestoes: z.array(
            z.object({
              id: z.number(),
              nome: z.string(),
              custo: z.number(),
              custoPessoa: z.number(),
              subtitle: z.string(),
              // Mesma descrição de ficha do item (ver `desc` acima):
              // a troca por uma sugestão mantém o texto no PDF.
              desc: z.string().nullable(),
              site: z.string().nullable(),
              whats: z.string().nullable(),
              tel: z.string().nullable(),
              // Hours of the suggested house (restaurants only; null
              // for tours) so a swapped-in item keeps the same
              // hours/warning behaviour as an auto-picked one.
              horarioTxt: z.string().nullable(),
              abreAlmoco: z.boolean().nullable(),
              abreJantar: z.boolean().nullable(),
            }),
          ),
        }),
      ),
      tourPool: z.array(tourSchema),
      restaurantPool: z.array(establishmentSchema),
      notes: z.array(z.string()),
    }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const destRows = await db.select().from(schema.destinations).where(eq(schema.destinations.id, args.destId));
      const dest = destRows[0];
      const empty = {
        ok: false,
        error: "Destino não encontrado.",
        destId: args.destId,
        destName: args.destId,
        nights: args.nights,
        people: args.people,
        tetoTotal: args.teto * args.people,
        hotel: null,
        items: [],
        tourPool: [],
        restaurantPool: [],
        notes: [],
      };
      if (!dest) return empty;

      const band = profileIndex(args.profile);

      // Preço numérico a partir do texto externo SOMENTE quando ele é um
      // valor simples em reais ("R$ 640", "R$ 1.234,56", com nota entre
      // parênteses no fim). Definido cedo porque a ESCOLHA do hotel do
      // roteiro já depende dele (ver chosenHotel logo abaixo).
      const precoDeExt = (ext: string | null | undefined): number | null => {
        if (!ext) return null;
        const m = ext.trim().match(/^R\$\s*([\d.]+(?:,\d{2})?)\s*(?:\([^)]*\))?$/);
        if (!m) return null;
        const v = Number(m[1]!.replace(/\./g, "").replace(",", "."));
        return Number.isFinite(v) && v > 0 ? v : null;
      };

      // Moeda do destino, para desambiguar o "$" puro dos textos
      // externos ("$ 189" em Montevidéu é peso uruguaio; na Argentina,
      // peso argentino). Buenos Aires ("bue") é o piloto original e não
      // está em AR_DEST_IDS (carga nova) — entra pela igualdade.
      const moedaDoDestino: "ARS" | "UYU" | null =
        args.destId === "bue" || (AR_DEST_IDS as readonly string[]).includes(args.destId)
          ? "ARS"
          : (UY_DEST_IDS as readonly string[]).includes(args.destId)
            ? "UYU"
            : null;

      // COTAÇÃO DO DIA (regra de Adelci, 14/12/2026): as taxas efetivas
      // DESTA montagem — cache do dia, busca fresca ou fallbacks (ver
      // getFxRates). precoEmReais e a nota de transparência usam estas
      // taxas e a data delas, nunca uma tabela congelada.
      const fx = await getFxRates(db);

      // Preço do item do ROTEIRO em reais, com a origem marcada:
      // (a) o numérico cadastrado; (b) o texto simples em R$ (precoDeExt);
      // (c) o texto em moeda estrangeira, convertido pela cotação do dia
      // (fx acima; decisão de Adelci, 14/12/2026 — o roteiro de
      // Buenos Aires mostrava o dia só com a diária, e o do Uruguai não
      // somava os restaurantes em US$/UYU, embora todos tivessem preço
      // publicado). Marcadores: "US$"→USD, "ARS"→ARS, "€"→EUR,
      // "$U"→UYU e "$" puro→moeda do destino (sem destino conhecido,
      // USD). Do texto sai o PRIMEIRO valor numérico ("223.555",
      // "1.234,56", "865"); faixa (dois ou mais valores fora de
      // parênteses) e texto sem número seguem sem preço (null). Texto
      // com "R$" que o precoDeExt recusou (ex.: faixa em R$) NÃO cai na
      // conversão — é real, não moeda estrangeira.
      const precoEmReais = (
        numerico: number | null | undefined,
        ext: string | null | undefined,
        moeda: "ARS" | "UYU" | null,
      ): { valor: number | null; convertido: boolean } => {
        if (numerico !== null && numerico !== undefined) return { valor: numerico, convertido: false };
        if (!ext) return { valor: null, convertido: false };
        if (/R\$/.test(ext)) return { valor: precoDeExt(ext), convertido: false };
        const texto = ext.trim();
        let moedaFx: keyof FxRates | null = null;
        if (/US\$/.test(texto)) moedaFx = "USD";
        else if (/ARS/.test(texto)) moedaFx = "ARS";
        else if (/€/.test(texto) || /\bEUR\b/.test(texto)) moedaFx = "EUR";
        else if (/\$U/.test(texto)) moedaFx = "UYU";
        else if (texto.includes("$")) moedaFx = moeda ?? "USD";
        if (moedaFx === null) return { valor: null, convertido: false };
        const principal = (texto.split("(")[0] ?? texto).trim();
        const tokens = principal.match(/\d[\d.,]*/g) ?? [];
        if (tokens.length !== 1) return { valor: null, convertido: false };
        const bruto = tokens[0] as string;
        let numero: number;
        if (bruto.includes(",")) numero = Number(bruto.replace(/\./g, "").replace(",", "."));
        else if (/^\d{1,3}(\.\d{3})+$/.test(bruto)) numero = Number(bruto.replace(/\./g, ""));
        else numero = Number(bruto);
        if (!Number.isFinite(numero) || numero <= 0) return { valor: null, convertido: false };
        return { valor: Math.round(numero * fx.rates[moedaFx] * 100) / 100, convertido: true };
      };

      const hotelRows = await db.select().from(schema.hotels).where(eq(schema.hotels.destId, args.destId));
      const hotelsRanked = hotelRows
        // band = a faixa que o RESTANTE do sistema atribui à casa:
        // notaHotel devolve priceBand(diaria numérica) — a mesma regra
        // da busca (mediana das diárias dentro da categoria, em
        // searchTrip) e do aviso de perfil dos cartões. Nenhuma régua
        // nova é inventada aqui.
        .map((h) => {
          const s = notaHotel(h, args.profile);
          return { h, notaAxis: s.notaAxis, band: s.band };
        })
        // Houses "em coleta" (notaAxis null) go last (R2).
        .sort((a, b) => (b.notaAxis ?? -1) - (a.notaAxis ?? -1));
      // Diária computável = numérica, texto em R$ OU texto em moeda
      // estrangeira conversível pela cotação do dia (precoEmReais):
      // casa com diária publicada em US$/ARS/UYU/€ conta como precificada
      // no roteiro (decisão de 14/12/2026).
      const diariaComputavel = (x: (typeof hotelsRanked)[number]) =>
        precoEmReais(x.h.diaria, x.h.diariaExt, moedaDoDestino).valor !== null;
      // HOTEL DA MEDIANA (exigência de Adelci, 14/12/2026): sem hotelId
      // explícito, o hotel do roteiro é a casa que sustenta o valor de
      // hospedagem da PESQUISA. A hospedagem da busca é a MEDIANA das
      // diárias da faixa do perfil (regra dele de 13/12/2026) — então a
      // âncora do roteiro passa a ser a casa cuja diária É essa
      // mediana, e não mais a casa de maior Nota AXIS da faixa (a
      // âncora anterior, etapa 2 da cadeia abaixo: em Natal com perfil
      // Intermediário, a busca calculava com a mediana de R$ 388 e o
      // roteiro montava com uma casa de R$ 562,50 — o valor fugia
      // entre a pesquisa e o roteiro; medido no catálogo, a âncora
      // antiga divergia da mediana em 179 dos 385 conjuntos
      // destino × faixa com diária publicada).
      // A réplica da conta da busca é EXATA (searchTrip,
      // diariaCategoria): o conjunto é o das fichas com diária
      // NUMÉRICA dentro da faixa (o `band` de notaHotel é o priceBand
      // dessa diária — texto externo, simples em R$ ou estrangeiro,
      // NÃO entra no conjunto, como não entra na busca: no Uruguai as
      // diárias vivem só no texto e a pesquisa diz "sob consulta") e a
      // mediana sai como lá (ímpar: o valor do meio; par: a média dos
      // dois do meio). Conjunto ímpar: a casa é a da diária mediana.
      // Conjunto par: a casa é a de diária mais próxima do valor da
      // mediana; no empate (os dois do meio são equidistantes da
      // média), decide a maior Nota AXIS — a varredura segue
      // hotelsRanked (Nota AXIS desc) e só troca com distância
      // estritamente menor. Sem conjunto de mediana (a busca diria
      // "sob consulta"), hotelDaMediana fica null e a cadeia de
      // fallbacks abaixo assume, como antes.
      const medianaSet = hotelsRanked.filter((x) => x.h.diaria !== null && x.band === band);
      let hotelDaMediana: (typeof hotelsRanked)[number] | null = null;
      if (medianaSet.length > 0) {
        const vals = medianaSet.map((x) => x.h.diaria as number).sort((a, b) => a - b);
        const mid = Math.floor(vals.length / 2);
        const mediana =
          vals.length % 2 === 1 ? (vals[mid] as number) : ((vals[mid - 1] as number) + (vals[mid] as number)) / 2;
        let bestDist = Infinity;
        for (const x of medianaSet) {
          const dist = Math.abs((x.h.diaria as number) - mediana);
          if (dist < bestDist - 1e-9) {
            bestDist = dist;
            hotelDaMediana = x;
          }
        }
      }
      const chosenHotel =
        // 0) A escolha explícita de quem pesquisou fica acima de tudo.
        hotelsRanked.find((x) => x.h.id === args.hotelId) ??
        // 1) O HOTEL DA MEDIANA (acima): a mesma casa que sustenta o
        //    valor de hospedagem que a pesquisa mostrou.
        hotelDaMediana ??
        // 2) Fallback, sem conjunto de mediana: dentro da faixa do
        //    perfil pedido E com diária computável — a âncora antiga.
        //    Sem esta etapa, o roteiro de Buenos Aires com perfil
        //    Intermediário escolhia o Up Barrio Norte (R$ 231, faixa
        //    Econômica) enquanto a busca mostrava R$ 264 (Grand King,
        //    Intermediária).
        hotelsRanked.find((x) => x.band === band && diariaComputavel(x)) ??
        // 3) Dentro da faixa, mesmo sem diária computável.
        hotelsRanked.find((x) => x.band === band) ??
        // 4) Com diária computável, fora da faixa (ou sem faixa
        //    atribuída): preserva a correção anterior — a casa de
        //    maior nota pode ter diária só em moeda estrangeira
        //    (Buenos Aires: Four Seasons, "US$ 865") e o roteiro
        //    mostraria total R$ 0 mesmo havendo diárias
        //    publicadas no destino.
        hotelsRanked.find((x) => diariaComputavel(x)) ??
        // 5) A mais bem ranqueada, como no comportamento original.
        hotelsRanked[0] ??
        null;

      const tourRows = await db.select().from(schema.tours).where(eq(schema.tours.destId, args.destId));
      const tourPoolOrdenado = tourRows
        .filter((t) => t.ativo === 1)
        .map((t) => publicTour(t))
        .sort((a, b) => (b.notaAxis ?? -1) - (a.notaAxis ?? -1));
      // PASSEIO NÃO REPETE NO ROTEIRO (regra de Adelci, 14/12/2026):
      // o pool é deduplicado pelo NOME NORMALIZADO (sem acento, caixa
      // e espaços, via norm()) logo na montagem — se o destino tiver
      // duas fichas do mesmo passeio com IDs diferentes, só a de maior
      // Nota AXIS (a primeira depois da ordenação) entra no pool, e o
      // controle de usados do nextTour (IDs + nomes) garante que ela
      // nunca seja sorteada duas vezes no mesmo roteiro.
      const seenTourNames = new Set<string>();
      const tourPool = tourPoolOrdenado.filter((t) => {
        const key = norm(t.name);
        if (seenTourNames.has(key)) return false;
        seenTourNames.add(key);
        return true;
      });
      const estabRows = await db
        .select()
        .from(schema.establishments)
        .where(eq(schema.establishments.destId, args.destId));
      const menuRows = await db.select().from(schema.menuItems).orderBy(asc(schema.menuItems.ordem));
      const menuByEstab = new Map<number, typeof menuRows>();
      for (const m of menuRows) {
        const list = menuByEstab.get(m.establishmentId) ?? [];
        list.push(m);
        menuByEstab.set(m.establishmentId, list);
      }
      const restaurantPool = estabRows
        .map((e) => ({
          id: e.id,
          destId: e.destId,
          name: e.name,
          tipo: e.tipo,
          rExt: e.rExt,
          nAval: e.nAval,
          fonteNota: cleanPublicText(e.fonteNota),
          ticket: e.ticket,
          ticketExt: e.ticketExt,
          site: e.site,
          whats: e.whats,
          tel: e.tel,
          email: e.email,
          endereco: e.endereco,
          lat: e.lat,
          lon: e.lon,
          cardapioFonte: e.cardapioFonte,
          cardapioUrl: e.cardapioUrl,
          horarioTxt: e.horarioTxt,
          abreAlmoco: flagOuNull(e.abreAlmoco),
          abreJantar: flagOuNull(e.abreJantar),
          notaAxis: notaEstab(e),
          avisoPerfil: avisoPerfilEstab(e, band),
          pq: cleanPublicText(e.pq),
          ressalvas: [] as string[],
          media: parseMedia(e.mediaJson),
          menu: (menuByEstab.get(e.id) ?? []).map((m) => ({
            id: m.id,
            nome: m.nome,
            descricao: m.descricao,
            preco: m.preco,
            precoExt: m.precoExt,
            categoria: m.categoria,
          })),
        }))
        .sort((a, b) => (b.notaAxis ?? -1) - (a.notaAxis ?? -1));

      // FILTRO DE PERFIL DE GASTO DOS RESTAURANTES (decisão de Adelci,
      // 14/12/2026): a rotação automática do roteiro só usa casas com
      // ticket POR PESSOA compatível com o perfil escolhido — teto de
      // R$ 100 no Econômico (band 0) e de R$ 250 no Intermediário
      // (band 1); Premium (band 2) não tem teto. Sem isto, o roteiro
      // Intermediário de Buenos Aires caía com o jantar do Don Julio
      // (menú largo ARS 271.000 ≈ R$ 955 por pessoa) para quem declarou
      // querer economizar. O ticket é o valor já em reais de
      // precoEmReais (numérico, texto em R$ ou convertido pela cotação
      // do dia) — a mesma base do custo que o restItem soma. Casa SEM
      // preço publicado PERMANECE na rotação: não dá para saber o valor
      // e ela não soma custo ("a confirmar"). Se o filtro esvaziar a
      // rotação (todas as casas precificadas acima do teto), volta o
      // pool completo — melhor sugerir restaurante fora da faixa do
      // que nenhum. O filtro vale SÓ para a montagem automática: o
      // restaurantPool devolvido na resposta (troca manual pelo
      // viajante) e as fichas seguem completos.
      const tetoTicketPerfil = band === 0 ? 100 : band === 1 ? 250 : null;
      const rotationPool =
        tetoTicketPerfil === null
          ? restaurantPool
          : (() => {
              const dentro = restaurantPool.filter((r) => {
                const tk = precoEmReais(r.ticket, r.ticketExt, moedaDoDestino).valor;
                return tk === null || tk <= tetoTicketPerfil;
              });
              return dentro.length > 0 ? dentro : restaurantPool;
            })();

      // ROTAÇÃO DE RESTAURANTES NO TRABALHO (decisão do proprietário,
      // 15/12/2026; simulacao_motivacao_trabalho_2026-12-15.md, §2.5):
      // em roteiro de trabalho, o jantar é o programa do dia útil —
      // casas com JANTAR CONFIRMADO (abreJantar === true) abrem a
      // rotação, na frente das demais (a ordem por Nota AXIS se mantém
      // dentro de cada grupo; ordenação estável). É prioridade de
      // montagem, não filtro: casa sem jantar confirmado continua
      // podendo entrar (com o aviso de horário de sempre), e a régua
      // absoluta do nextRest (casa com abreJantar === false nunca
      // entra à noite) segue valendo por cima desta ordem.
      let restRotationPool =
        args.motivation === "trabalho"
          ? [...rotationPool].sort(
              (a, b) => Number(b.abreJantar === true) - Number(a.abreJantar === true),
            )
          : rotationPool;

      // RESTAURANTE MARCADO PELA PESSOA (especificação de Adelci,
      // 16–17/12/2026 — ver prefRestId no schema): a casa marcada vai
      // para a FRENTE da fila de rotação das refeições. Se o filtro de
      // perfil de gasto a tinha deixado fora da rotação automática, a
      // escolha explícita prevalece e ela entra mesmo assim — a mesma
      // doutrina da troca manual, que sempre pôde trazer qualquer casa
      // do pool completo. As réguas absolutas seguem por cima: casa
      // fechada no turno nunca entra (nextRest) e a variedade continua
      // decidindo os demais turnos. `prefRestAplicado` alimenta a nota
      // de transparência no fim da montagem.
      let prefRestAplicado = false;
      if (args.prefRestId) {
        const pref = restaurantPool.find((r) => r.id === args.prefRestId);
        if (pref) {
          prefRestAplicado = true;
          restRotationPool = [pref, ...restRotationPool.filter((r) => r.id !== pref.id)];
        }
      }

      // FILTRO DE PERFIL DE GASTO DOS PASSEIOS (decisão de Adelci,
      // 14/12/2026): a MESMA régua dos restaurantes (o mesmo
      // tetoTicketPerfil: Econômico ≤ R$ 100, Intermediário ≤ R$ 250,
      // Premium sem teto), aplicada à rotação automática dos passeios.
      // Sem ela, o roteiro Intermediário de Buenos Aires caía com a
      // Fiesta Gaucha (ARS 399.749 ≈ R$ 1.411 por pessoa) e os
      // cena-shows (ARS 190.000 ≈ R$ 671 por pessoa) para quem declarou
      // querer economizar. O preço POR PESSOA sai de precoEmReais
      // (numérico, texto em R$ ou convertido pela cotação do dia) — a
      // mesma base do custo que o tourItem soma: ficha "por veículo"
      // divide pelo número de pessoas do roteiro; nos demais tipos o
      // valor já é por pessoa. Passeio gratuito (R$ 0) permanece, e
      // passeio SEM preço publicado PERMANECE ("a confirmar", não soma
      // custo). Se o filtro esvaziar a rotação, volta o pool completo.
      // Vale SÓ para a montagem automática (toursOrdered/nextTour): o
      // tourPool devolvido na resposta (troca manual pelo viajante), as
      // fichas e a busca (searchTrip) seguem como estão.
      const precoPessoaTour = (t: (typeof tourPool)[number]): number | null => {
        const pr = precoEmReais(t.preco, t.precoExt, moedaDoDestino).valor;
        if (pr === null) return null;
        return t.precoTipo === "veiculo" ? pr / args.people : pr;
      };
      const tourRotationPool =
        tetoTicketPerfil === null
          ? tourPool
          : (() => {
              const dentro = tourPool.filter((t) => {
                const pp = precoPessoaTour(t);
                return pp === null || pp <= tetoTicketPerfil;
              });
              return dentro.length > 0 ? dentro : tourPool;
            })();

      // RECOMENDAÇÕES DINÂMICAS ACIMA DO PERFIL (decisão de Adelci,
      // 14/12/2026): quando o turno cai numa casa/passeio SEM preço
      // publicado (custo null) — ou o turno de passeio fica livre por
      // falta de opção — o roteiro não fica mudo: ele MOSTRA as
      // alternativas precificadas logo acima da faixa do perfil, com o
      // preço calculado, para a pessoa ESCOLHER se quiser gastar mais.
      // São as fichas com preço por pessoa computável ACIMA do teto do
      // perfil (justo as que o filtro tirou da rotação automática),
      // ordenadas pelo preço por pessoa mais próximo do teto, até 3 por
      // tipo. O custo enviado é o do GRUPO, na mesma base do item
      // (ticket/preço × pessoas; passeio por veículo entra pelo valor
      // do veículo) — o cliente aplica a troca com esse custo PRONTO,
      // sem recalcular dos campos brutos da ficha (a troca manual pelos
      // pools não converte moeda estrangeira; aqui a conversão pela
      // cotação do dia já vai embutida). Premium não tem teto: as
      // listas nascem vazias e nada muda. Os pools devolvidos na
      // resposta (troca manual) seguem completos.
      interface Sugestao {
        id: number;
        nome: string;
        custo: number;
        custoPessoa: number;
        subtitle: string;
        desc: string | null;
        site: string | null;
        whats: string | null;
        tel: string | null;
        // Hours of the suggested house (restaurants only; null for
        // tours) — see the sugestoes field of the response schema.
        horarioTxt: string | null;
        abreAlmoco: boolean | null;
        abreJantar: boolean | null;
      }
      const round2 = (v: number) => Math.round(v * 100) / 100;
      let restSugestoes: Sugestao[] = [];
      let restSugestoesFx = false;
      let tourSugestoes: Sugestao[] = [];
      let tourSugestoesFx = false;
      // Fonte (ficha completa) de cada passeio sugerido, para a
      // elegibilidade por turno/dia das recomendações (ver tourSlots,
      // junto do nextTour): a Sugestao em si não carrega duração nem
      // horário de saída, então a classificação lê a ficha daqui.
      const tourSugestaoFonte = new Map<number, (typeof tourPool)[number]>();
      if (tetoTicketPerfil !== null) {
        const teto = tetoTicketPerfil;
        const restsAcima = restaurantPool
          .map((r) => ({ r, pr: precoEmReais(r.ticket, r.ticketExt, moedaDoDestino) }))
          .filter((x) => x.pr.valor !== null && x.pr.valor > teto)
          .sort((a, b) => (a.pr.valor as number) - (b.pr.valor as number))
          .slice(0, 3);
        restSugestoesFx = restsAcima.some((x) => x.pr.convertido);
        restSugestoes = restsAcima.map(({ r, pr }) => {
          const tk = pr.valor as number;
          return {
            id: r.id,
            nome: r.name,
            custo: round2(tk * args.people),
            custoPessoa: round2(tk),
            subtitle:
              r.menu.length > 0
                ? `Cardápio no app (${r.menu.length} pratos) · Nota AXIS ${r.notaAxis !== null ? r.notaAxis.toFixed(1) : "em coleta"}`
                : `Cardápio a confirmar com a casa · Nota AXIS ${r.notaAxis !== null ? r.notaAxis.toFixed(1) : "em coleta"}`,
            desc: r.pq,
            site: r.site,
            whats: r.whats,
            tel: r.tel,
            horarioTxt: r.horarioTxt,
            abreAlmoco: r.abreAlmoco,
            abreJantar: r.abreJantar,
          };
        });
        const toursAcima = tourPool
          .map((t) => ({ t, pp: precoPessoaTour(t), pr: precoEmReais(t.preco, t.precoExt, moedaDoDestino) }))
          .filter((x) => x.pp !== null && x.pp > teto)
          .sort((a, b) => (a.pp as number) - (b.pp as number))
          .slice(0, 3);
        tourSugestoesFx = toursAcima.some((x) => x.pr.convertido);
        for (const { t } of toursAcima) tourSugestaoFonte.set(t.id, t);
        tourSugestoes = toursAcima.map(({ t, pp, pr }) => {
          const base = pr.valor as number;
          return {
            id: t.id,
            nome: t.name,
            custo: t.precoTipo === "veiculo" ? base : round2(base * args.people),
            custoPessoa: round2(pp as number),
            subtitle: [t.duracao, t.horarioSaida].filter(Boolean).join(" · ") || "Horário a combinar com a operadora",
            desc: t.descricao ?? t.pq,
            site: t.site,
            whats: t.whats,
            tel: t.tel,
            horarioTxt: null,
            abreAlmoco: null,
            abreJantar: null,
          };
        });
      }

      const notes: string[] = [
        "Roteiro é uma sugestão editável, não uma promessa: troque ou remova itens, e confirme preço e disponibilidade no contato direto de cada casa.",
        `Custos estimados para ${args.people} ${args.people === 1 ? "pessoa" : "pessoas"}: hospedagem por diária do quarto, passeios pelo preço publicado (por pessoa ou por veículo, como indicado) e restaurantes pelo ticket médio cadastrado. Transporte até o destino e gastos pessoais não entram.`,
      ];
      if (args.teto <= 0) {
        notes.push("Esta pesquisa foi feita no modo destino (sem teto definido): o roteiro mostra o custo estimado da viagem, sem comparação com um teto.");
      }
      if (tourPool.length === 0) {
        notes.push("Este destino ainda não tem passeios cadastrados na base — os horários livres ficam para você preencher, e a equipe cadastra os passeios na Área do Proprietário.");
      }
      if (restaurantPool.length === 0) {
        notes.push("Este destino ainda não tem restaurantes cadastrados na base — as refeições ficam livres nesta sugestão.");
      }
      if (args.motivation === "trabalho" && args.nights < 3 && tourPool.length > 0) {
        notes.push(
          "Viagem de trabalho curta (menos de 3 diárias): os passeios ficam fora do roteiro automático — o tempo é do trabalho. Se sobrar uma brecha, você pode incluir um passeio pela troca manual de itens.",
        );
      }

      // Destino de PRAIA ou de CIDADE, pelos fits da ficha (mesma régua
      // de adequação do modelo: fit ≥ 0,60): decide a redação dos textos
      // livres do roteiro — nada de "banho de mar" em destino urbano
      // (Buenos Aires tem fit de praia 0,2; Búzios, 1,0).
      const destFit = dest.fitJson ? (JSON.parse(dest.fitJson) as Record<string, number>) : {};
      const praia = (destFit.praia ?? 0) >= 0.6;

      const restful = args.motivation === "descanso" || args.motivation === "hotel";
      const foodie = args.motivation === "gastronomia";
      const cultureFirst = args.motivation === "cultura";
      // A rotação automática sorteia do pool JÁ filtrado pelo perfil
      // de gasto (tourRotationPool); o tourPool completo segue na
      // resposta para a troca manual.
      let toursOrdered = cultureFirst
        ? [...tourRotationPool].sort((a, b) => {
            const score = (t: (typeof tourPool)[number]) =>
              /visita|city|hist/i.test(`${t.tipo ?? ""} ${t.name}`) ? 0 : 1;
            return score(a) - score(b) || (b.notaAxis ?? -1) - (a.notaAxis ?? -1);
          })
        : tourRotationPool;

      // PASSEIO MARCADO PELA PESSOA (especificação de Adelci,
      // 16–17/12/2026 — ver prefTourId no schema): o passeio marcado
      // vai para a FRENTE da fila de rotação — o nextTour o sorteia no
      // primeiro turno em que ele é elegível. Se o filtro de perfil o
      // tinha deixado fora da rotação automática, a escolha explícita
      // prevalece e ele entra mesmo assim (a mesma doutrina do
      // restaurante marcado, acima). As réguas de sempre seguem por
      // cima: turno certo (tourSlots), dia 1 sem passeio, trabalho
      // curto sem passeio e passeio nunca repete. `prefTourAplicado`
      // alimenta a nota de transparência no fim da montagem.
      let prefTourAplicado = false;
      if (args.prefTourId) {
        const pref = tourPool.find((t) => t.id === args.prefTourId);
        if (pref) {
          prefTourAplicado = true;
          toursOrdered = [pref, ...toursOrdered.filter((t) => t.id !== pref.id)];
        }
      }
      if (prefTourAplicado || prefRestAplicado) {
        notes.push(
          "Este roteiro deu prioridade às suas escolhas marcadas na página do destino: o que você marcou entra primeiro na fila de cada turno, respeitando o horário e o turno de cada passeio e restaurante.",
        );
      }

      interface Item {
        id: string;
        day: number;
        slot: string;
        kind: string;
        refId: number | null;
        title: string;
        subtitle: string;
        // Descrição curta da ficha (passeio: descricao/pq; restaurante:
        // pq) — null em turnos livres e fichas sem texto. Ver o schema.
        desc: string | null;
        cost: number | null;
        site: string | null;
        whats: string | null;
        tel: string | null;
        // Restaurant opening hours (14/12/2026): the house's confirmed
        // hours text, and the "confirmar o horário" warning flag when
        // the house's hours are unconfirmed for the item's slot. Null /
        // false for tours, free slots and the hotel.
        horarioTxt: string | null;
        horarioAviso: boolean;
        sugestoes: Sugestao[];
      }
      const items: Item[] = [];
      let tourIdx = 0;
      let restIdx = 0;
      // VARIEDADE DOS RESTAURANTES (correção de Adelci, 14/12/2026 —
      // no teste Touros→Natal, 3 diárias, os 3 jantares caíram em
      // unidades da MESMA rede, "Camarões Potiguar", "Camarões
      // Mídias"...): a montagem automática lembra as casas já servidas
      // neste roteiro e as MARCAS (redes) já servidas, e o nextRest só
      // repete casa/marca quando não há alternativa aberta no turno
      // (ver as três passagens do nextRest). Almoço e jantar contam
      // juntos. A troca manual do viajante não usa estes conjuntos —
      // variedade é só da montagem automática.
      const usedRestIds = new Set<number>();
      const usedBrands = new Set<string>();
      // Marca (rede) da casa a partir do nome normalizado: a primeira
      // palavra; quando ela é genérica ("restaurante", "bar", "casa"),
      // a marca são as duas primeiras palavras — "Camarões Potiguar" e
      // "Camarões Mídias" viram a marca "camaroes" (a mesma rede);
      // "Restaurante da Pousada Bugaendrus" vira "restaurante da".
      const brandOf = (name: string): string => {
        const words = norm(name).split(" ").filter(Boolean);
        const first = words[0];
        if (!first) return "";
        if ((first === "restaurante" || first === "bar" || first === "casa") && words.length > 1) {
          return `${first} ${words[1]}`;
        }
        return first;
      };
      // -----------------------------------------------------------------
      // TURNO CERTO DO PASSEIO (regra de Adelci, 14/12/2026 — ele
      // apontou o buggy de Natal, ~7h e de saída pela manhã, oferecido
      // à TARDE, e aprovou a régua abaixo): a rotação automática só
      // coloca um passeio no turno em que ele pode acontecer de
      // verdade, lendo a DURAÇÃO e o HORÁRIO DE SAÍDA da ficha:
      //
      //  - duração ≥ 5h, "dia inteiro"/"dia todo" OU saída publicada
      //    só pela manhã → só o turno "manha", e nunca no dia 1 (o
      //    dia 1 é chegada + check-in à tarde — ver o loop de dias);
      //  - horário de saída publicado → só o(s) turno(s) dele:
      //    < 12h = manha, 12h–17h59 = tarde, ≥ 18h = noite. Texto com
      //    várias saídas ("9h ou 14h", "10:30, 12:00, 13:30 e 16:00")
      //    libera todos os turnos dessas saídas;
      //  - JANELA de funcionamento ("das 8h às 16h", "terça a domingo
      //    das 8h às 16h", faixas tipo "9h–17h") NÃO é horário de
      //    saída: é retirada do texto antes da leitura, junto de
      //    trechos de retorno ("retorno ~19:00") e de "último
      //    ascenso/fechamento" — nesses casos, e nos sem horário
      //    publicado, quem manda é a duração (longo → manha; curto →
      //    manha/tarde, como sempre foi);
      //  - exceção: passeio LONGO cujo único horário publicado é à
      //    tarde/noite segue o horário publicado (a operadora sai
      //    naquele horário de verdade);
      //  - cena-show/show de tango pelo nome, ou duração "Noite",
      //    é passeio de noite: só o turno "noite".
      //
      // SEM FALLBACK: passeio com horário conhecido fora do turno NÃO
      // entra mais no turno errado — a régua anterior colocava o
      // melhor noturno num turno do dia quando só restavam noturnos
      // (era assim que La Ventana, show 22:00, e El Querandí, cena
      // 19:30, abriam as manhãs de Buenos Aires). Sem passeio
      // elegível, nextTour devolve null e o turno fica LIVRE — e
      // passeio NUNCA repete no mesmo roteiro (usedTourIds/
      // usedTourNames, regra de 14/12/2026). A troca MANUAL pelo
      // viajante (tourPool da resposta) NÃO passa por esta régua: a
      // escolha explícita dele prevalece, como sempre.
      type TourFicha = (typeof toursOrdered)[number];
      // Duração em horas (a maior leitura do texto: em faixa, vale a
      // ponta maior — "5–6h" lê 6; "1h30–2h" lê 2). "Dia
      // inteiro"/"dia todo" = Infinity. Sem leitura, null.
      const duracaoHorasTour = (t: TourFicha): number | null => {
        const d = (t.duracao ?? "").toLowerCase();
        if (/dia inteiro|dia todo/.test(d)) return Infinity;
        let max: number | null = null;
        for (const m of d.matchAll(/(\d+(?:[.,]\d+)?)\s*h(?:\s*(\d{2}))?/g)) {
          const v = Number((m[1] as string).replace(",", ".")) + (m[2] ? Number(m[2]) / 60 : 0);
          if (Number.isFinite(v) && (max === null || v > max)) max = v;
        }
        for (const m of d.matchAll(/(\d+(?:[.,]\d+)?)\s*horas?\b/g)) {
          const v = Number((m[1] as string).replace(",", "."));
          if (Number.isFinite(v) && (max === null || v > max)) max = v;
        }
        return max;
      };
      // Turnos das SAÍDAS publicadas na ficha — null quando o texto
      // não traz saída legível (aí manda a duração, ver tourSlots).
      const departureSlotsTour = (t: TourFicha): Set<string> | null => {
        const raw = (t.horarioSaida ?? "").trim();
        if (!raw) return null;
        const slotDe = (h: number) => (h < 12 ? "manha" : h < 18 ? "tarde" : "noite");
        let txt = raw.toLowerCase();
        // Trechos que NÃO são a saída: retorno/volta, último
        // ascenso/descenso/ingresso e fechamento da atração.
        txt = txt.replace(/retorno[^,;]*/g, " ").replace(/volta[^,;]*/g, " ");
        txt = txt.replace(/últim[oa][^,;]*/g, " ");
        txt = txt.replace(/fechamento[^,;]*/g, " ");
        // Janela de funcionamento "das X às/até Y" e faixas "X–Y":
        // fora do texto antes de extrair os horários avulsos.
        txt = txt.replace(/\bdas?\s+\d{1,2}(?::\d{2}|h\d{0,2})?\s*(?:às|até|a)\s*\d{1,2}(?::\d{2}|h\d{0,2})?/g, " ");
        txt = txt.replace(/\d{1,2}(?::\d{2}|h\d{0,2})\s*[–—-]\s*\d{1,2}(?::\d{2}|h\d{0,2})?/g, " ");
        const horas: number[] = [];
        for (const m of txt.matchAll(/(\d{1,2}):(\d{2})/g)) horas.push(Number(m[1]) + Number(m[2]) / 60);
        for (const m of txt.matchAll(/(\d{1,2})h(?:(\d{2}))?\b/g)) horas.push(Number(m[1]) + (m[2] ? Number(m[2]) / 60 : 0));
        const validas = horas.filter((h) => h >= 0 && h < 24);
        if (validas.length > 0) return new Set(validas.map(slotDe));
        // Sem horário numérico: só o PERÍODO escrito no começo da
        // ficha conta ("Manhã, com busca", "Fim da tarde — ...",
        // "Busca de madrugada..."). Menção solta no meio do texto
        // ("combinado... sai a tempo do pôr do sol", de um roteiro
        // entre vários) NÃO amarra o passeio a um turno.
        const inicio = txt.slice(0, 40);
        if (/madrugada/.test(inicio)) return new Set(["manha"]);
        if (/fim da manhã/.test(txt)) return new Set(["manha"]);
        if (/^[^a-záéíóúâêôãõç]*(fim da tarde|entardecer|pôr do sol)/.test(txt)) return new Set(["tarde"]);
        const temManha = /manhã/.test(inicio);
        const temTarde = /tarde/.test(inicio);
        if (temManha && temTarde) return new Set(["manha", "tarde"]);
        if (temManha) return new Set(["manha"]);
        if (/^[^a-záéíóúâêôãõç]*tarde\b/.test(txt)) return new Set(["tarde"]);
        if (/^[^a-záéíóúâêôãõç]*noite\b/.test(txt)) return new Set(["noite"]);
        return null;
      };
      // Os turnos em que a rotação automática pode colocar o passeio.
      const tourSlots = (t: TourFicha): Set<string> => {
        const name = t.name.toLowerCase();
        if (name.includes("cena-show") || name.includes("cena show") || name.includes("show de tango"))
          return new Set(["noite"]);
        if (((t.duracao ?? "").trim().toLowerCase()) === "noite") return new Set(["noite"]);
        const dur = duracaoHorasTour(t);
        const longo = dur !== null && dur >= 5;
        const dep = departureSlotsTour(t);
        if (dep !== null) {
          // Longo com saída pela manhã fica SÓ na manhã; longo cujo
          // único horário publicado é tarde/noite segue o horário
          // (exceção da régua — a operadora sai naquele horário).
          if (longo && dep.has("manha")) return new Set(["manha"]);
          return dep;
        }
        return longo ? new Set(["manha"]) : new Set(["manha", "tarde"]);
      };
      // Recomendações tocáveis de passeio (acima do perfil) seguem a
      // MESMA elegibilidade do item a que vão anexadas: sugestão
      // inelegível para aquele turno/dia não aparece naquele item.
      const tourSugestoesPara = (slot: string, day: number): Sugestao[] => {
        if (day === 1) return [];
        // Trabalho curto (< 3 diárias): nem as recomendações de
        // passeio entram — mesma régua do nextTour, abaixo.
        if (args.motivation === "trabalho" && args.nights < 3) return [];
        return tourSugestoes.filter((s) => {
          const fonte = tourSugestaoFonte.get(s.id);
          return fonte !== undefined && tourSlots(fonte).has(slot);
        });
      };
      const usedTourIds = new Set<number>();
      const usedTourNames = new Set<string>();
      const nextTour = (slot: string, day: number) => {
        if (toursOrdered.length === 0) return null;
        // PASSEIO NO TRABALHO (decisão do proprietário, 15/12/2026;
        // simulacao_motivacao_trabalho_2026-12-15.md, §2.5): passeio
        // de lazer não entra em dia útil — em roteiro de trabalho, a
        // rotação só sorteia passeio com permanência de 3 diárias ou
        // mais (o sinal de que sobra tempo); abaixo disso, o turno
        // fica livre e a nota do roteiro explica. A troca MANUAL pelo
        // viajante (tourPool da resposta) não passa por esta régua: a
        // escolha explícita dele prevalece, como sempre. (A pesquisa
        // não tem data de ida, então dia da semana não é computável —
        // limitação declarada no desenho.)
        if (args.motivation === "trabalho" && args.nights < 3) return null;
        // Dia 1 é chegada + check-in à tarde: NENHUM passeio entra
        // nele pela rotação automática (defesa em profundidade — o
        // loop de dias já não pede passeio no dia 1).
        if (day === 1) return null;
        for (let k = 0; k < toursOrdered.length; k += 1) {
          const t = toursOrdered[(tourIdx + k) % toursOrdered.length];
          if (!t || usedTourIds.has(t.id) || usedTourNames.has(norm(t.name))) continue;
          if (!tourSlots(t).has(slot)) continue;
          tourIdx += k + 1;
          usedTourIds.add(t.id);
          usedTourNames.add(norm(t.name));
          return t;
        }
        // Sem passeio elegível para este turno/dia: null, e o turno
        // fica LIVRE — sem fallback para passeio de outro turno e
        // sem repetir passeio já usado neste roteiro.
        return null;
      };
      // HORÁRIOS DE FUNCIONAMENTO (decisão de Adelci, 14/12/2026): a
      // rotação respeita o horário conhecido À RISCA — casa com
      // abreJantar === false NUNCA entra no turno da noite e casa com
      // abreAlmoco === false nunca entra no turno do almoço (tarde).
      // Casa sem horário confirmado (flags null) entra normalmente: o
      // item dela carrega o aviso "confirmar o horário de
      // funcionamento" (ver restItem). A varredura anda a partir do
      // restIdx, como a rotação sempre fez, só que pulando as casas
      // fechadas naquele turno; se NENHUMA casa do pool abre no turno,
      // devolve null e o turno segue o comportamento atual de falta de
      // opção (item livre) — casa fechada nunca é forçada.
      const nextRest = (slot: string) => {
        if (restRotationPool.length === 0) return null;
        const fechadaNoTurno = (r: (typeof restRotationPool)[number]) =>
          slot === "noite" ? r.abreJantar === false : slot === "tarde" ? r.abreAlmoco === false : false;
        // VARIEDADE (14/12/2026): três passagens, sempre varrendo a
        // partir do restIdx atual e avançando o restIdx para depois da
        // casa escolhida; a regra da casa fechada no turno vale nas
        // três (é absoluta — casa fechada nunca é forçada):
        //  1ª) casa ainda não servida E marca (rede) ainda não servida;
        //  2ª) casa ainda não servida (a marca pode repetir);
        //  3ª) qualquer casa aberta no turno (o comportamento antigo).
        // Casa servida entra em usedRestIds/usedBrands na hora, para
        // os próximos turnos do mesmo roteiro enxergarem o uso.
        const passagens: ((r: (typeof restRotationPool)[number]) => boolean)[] = [
          (r) => !usedRestIds.has(r.id) && !usedBrands.has(brandOf(r.name)),
          (r) => !usedRestIds.has(r.id),
          () => true,
        ];
        for (const aceita of passagens) {
          for (let k = 0; k < restRotationPool.length; k += 1) {
            const r = restRotationPool[(restIdx + k) % restRotationPool.length];
            if (!r || fechadaNoTurno(r) || !aceita(r)) continue;
            restIdx += k + 1;
            usedRestIds.add(r.id);
            const marca = brandOf(r.name);
            if (marca) usedBrands.add(marca);
            return r;
          }
        }
        return null;
      };
      // Algum item do roteiro (ou a diária) teve o preço convertido de
      // moeda estrangeira? Se sim, o retorno ganha a nota única de
      // transparência do câmbio de referência (ver o fim do handler).
      let usouConversaoFx = false;
      const tourItem = (day: number, slot: string): Item => {
        const t = nextTour(slot, day);
        if (!t) {
          // Turno de passeio livre por falta de opção (ou por nenhum
          // passeio ser elegível para este turno/dia): carrega as
          // recomendações acima do perfil ELEGÍVEIS para este
          // turno/dia (quando existem), para a pessoa poder escolher
          // um passeio mesmo assim.
          const sugsLivres = tourSugestoesPara(slot, day);
          if (sugsLivres.length > 0 && tourSugestoesFx) usouConversaoFx = true;
          return {
            id: `d${day}-${slot}`,
            day,
            slot,
            kind: "livre",
            refId: null,
            title: "Horário livre",
            subtitle: praia
              ? "Sem passeio cadastrado para este destino ainda — aproveite a praia e a região no seu ritmo."
              : "Sem passeio cadastrado para este destino ainda — aproveite a cidade no seu ritmo.",
            desc: null,
            cost: 0,
            site: null,
            whats: null,
            tel: null,
            horarioTxt: null,
            horarioAviso: false,
            sugestoes: sugsLivres,
          };
        }
        const precoTourRes = precoEmReais(t.preco, t.precoExt, moedaDoDestino);
        if (precoTourRes.convertido) usouConversaoFx = true;
        const precoTour = precoTourRes.valor;
        const cost =
          precoTour === null ? null : t.precoTipo === "veiculo" ? precoTour : Math.round(precoTour * args.people * 100) / 100;
        // Passeio sem preço publicado no turno: as recomendações acima
        // do perfil acompanham o item (decisão de Adelci, 14/12/2026) —
        // só as elegíveis para este turno/dia (régua do turno certo).
        const sugestoesTour = cost === null ? tourSugestoesPara(slot, day) : [];
        if (sugestoesTour.length > 0 && tourSugestoesFx) usouConversaoFx = true;
        return {
          id: `d${day}-${slot}`,
          day,
          slot,
          kind: "passeio",
          refId: t.id,
          title: t.name,
          subtitle: [t.duracao, t.horarioSaida].filter(Boolean).join(" · ") || "Horário a combinar com a operadora",
          desc: t.descricao ?? t.pq,
          cost,
          site: t.site,
          whats: t.whats,
          tel: t.tel,
          horarioTxt: null,
          horarioAviso: false,
          sugestoes: sugestoesTour,
        };
      };
      const restItem = (day: number, slot: string, label: string, idOverride?: string): Item => {
        const r = nextRest(slot);
        if (!r) {
          return {
            id: idOverride ?? `d${day}-${slot}`,
            day,
            slot,
            kind: "livre",
            refId: null,
            title: `${label} livre`,
            subtitle: "Sem restaurante cadastrado para este destino ainda.",
            desc: null,
            cost: 0,
            site: null,
            whats: null,
            tel: null,
            horarioTxt: null,
            horarioAviso: false,
            sugestoes: [],
          };
        }
        const prRest = precoEmReais(r.ticket, r.ticketExt, moedaDoDestino);
        if (prRest.convertido) usouConversaoFx = true;
        const cost = prRest.valor === null ? null : Math.round(prRest.valor * args.people * 100) / 100;
        // Casa sem preço publicado no turno: as recomendações acima do
        // perfil acompanham o item (decisão de Adelci, 14/12/2026) —
        // ex.: o jantar Intermediário em Buenos Aires mostra o Don
        // Julio como escolha tocável em vez de ele simplesmente sumir.
        const sugestoesRest = cost === null ? restSugestoes : [];
        if (sugestoesRest.length > 0 && restSugestoesFx) usouConversaoFx = true;
        // Horário da casa NESTE turno (14/12/2026): com o horário
        // confirmado, o texto vai no item; sem texto confirmado E sem
        // a flag do turno confirmada, o item carrega o aviso para o
        // viajante confirmar o funcionamento antes de ir. (Casa com a
        // flag do turno === false nem chega aqui: o nextRest a pula.)
        const flagTurno = slot === "noite" ? r.abreJantar : slot === "tarde" ? r.abreAlmoco : null;
        const horarioAviso = r.horarioTxt === null && flagTurno === null;
        return {
          id: idOverride ?? `d${day}-${slot}`,
          day,
          slot,
          kind: "restaurante",
          refId: r.id,
          title: `${label} — ${r.name}`,
          subtitle:
            r.menu.length > 0
              ? `Cardápio no app (${r.menu.length} pratos) · Nota AXIS ${r.notaAxis !== null ? r.notaAxis.toFixed(1) : "em coleta"}`
              : `Cardápio a confirmar com a casa · Nota AXIS ${r.notaAxis !== null ? r.notaAxis.toFixed(1) : "em coleta"}`,
          desc: r.pq,
          cost,
          site: r.site,
          whats: r.whats,
          tel: r.tel,
          horarioTxt: r.horarioTxt,
          horarioAviso,
          sugestoes: sugestoesRest,
        };
      };
      const freeItem = (day: number, slot: string, title: string, subtitle: string, idOverride?: string): Item => ({
        id: idOverride ?? `d${day}-${slot}`,
        day,
        slot,
        kind: "livre",
        refId: null,
        title,
        subtitle,
        desc: null,
        cost: 0,
        site: null,
        whats: null,
        tel: null,
        horarioTxt: null,
        horarioAviso: false,
        sugestoes: [],
      });

      // CHECK-IN NO TURNO DA TARDE DO DIA 1 (regra de Adelci,
      // 14/12/2026): check-in de manhã não existe — a maioria das
      // casas libera o quarto às 14h e algumas só às 15h. O item
      // abaixo é o check-in do roteiro: entra na tarde do dia 1 (no
      // lugar do passeio/tarde livre que havia ali; na gastronomia,
      // como item extra depois do almoço, com id próprio) e nenhum
      // passeio é marcado antes dele no dia 1.
      const checkinItem = (day: number, idOverride?: string): Item =>
        freeItem(
          day,
          "tarde",
          "Check-in na hospedagem — a partir das 14h",
          "É a hora de entrar na hospedagem: a maioria das casas libera o quarto às 14h e algumas só às 15h — confirme o horário exato com a sua casa. Deixe as malas, descanse um pouco e reconheça o entorno sem pressa.",
          idOverride,
        );

      for (let day = 1; day <= args.nights; day += 1) {
        const last = day === args.nights;
        if (day === 1) {
          // Manhã do dia 1 é só chegada/deslocamento — SEM check-in
          // de manhã (regra de Adelci, 14/12/2026): o check-in entra
          // no turno da tarde, a partir das 14h (ver a tarde abaixo).
          items.push(
            freeItem(
              day,
              "manha",
              "Chegada e deslocamento",
              "Vá com calma até a hospedagem: o check-in é à tarde, a partir das 14h — e algumas casas só liberam o quarto às 15h. Ele está no turno da tarde deste roteiro.",
            ),
          );
        } else if (restful) {
          items.push(
            freeItem(
              day,
              "manha",
              "Manhã livre — descanso",
              praia
                ? "Café da manhã sem horário e manhã na hospedagem ou na praia."
                : "Café da manhã sem horário e manhã tranquila na hospedagem ou num café do bairro.",
            ),
          );
        } else if (foodie) {
          // Gastronomia não dispensa passeio: nas manhãs dos dias pares
          // entra um passeio do catálogo (a manhã do dia 1 é a chegada, e
          // almoço e jantar seguem de restaurante todos os dias). Sem
          // passeio no pool, a manhã continua livre como antes.
          if (day % 2 === 0 && toursOrdered.length > 0) {
            items.push(tourItem(day, "manha"));
          } else {
            items.push(freeItem(day, "manha", "Manhã livre", "Café da manhã reforçado e passeio leve pela região."));
          }
        } else {
          items.push(tourItem(day, "manha"));
        }

        if (foodie) {
          items.push(restItem(day, "tarde", "Almoço"));
          // Gastronomia, dia 1: o almoço fica e o check-in entra como
          // item EXTRA da tarde (id próprio), logo depois do almoço e
          // antes do jantar — restaurantes seguem 2 por dia.
          if (day === 1) items.push(checkinItem(day, "d1-checkin"));
        } else {
          // ALMOÇO TODOS OS DIAS (pedido de Adelci, 14/12/2026): fora
          // da gastronomia o roteiro só recomendava o jantar — agora
          // todo dia ganha um item de ALMOÇO de restaurante no turno
          // da tarde, como item EXTRA (id próprio `d${day}-almoco`),
          // ANTES do item principal da tarde (check-in/passeio/tarde
          // livre). O café da manhã é na hospedagem e não entra. Na
          // gastronomia o almoço já É o item da tarde (acima) — não
          // duplicar. O almoço segue as regras do nextRest para o
          // turno "tarde" (casa que não abre para almoço fica fora;
          // sem preço publicado, custo "a confirmar" + sugestões) e o
          // custo entra no total pela soma normal dos itens.
          items.push(restItem(day, "tarde", "Almoço", `d${day}-almoco`));
          if (day === 1) {
            // Dia 1 (modos normal, descanso/hotel e demais): depois do
            // almoço, a tarde é o CHECK-IN, a partir das 14h — nenhum
            // passeio antes dele e nenhum passeio no dia 1 (o tourItem
            // da tarde do dia 1 saiu daqui; o nextTour também barra o
            // dia 1). É a mesma ordem da gastronomia: almoço, check-in.
            items.push(checkinItem(day));
          } else if (restful) {
            // One tour every other day at most: rest is the point of the trip.
            if (day % 2 === 0) items.push(tourItem(day, "tarde"));
            else
              items.push(
                freeItem(
                  day,
                  "tarde",
                  "Tarde livre — descanso",
                  praia
                    ? "Praia, piscina e nada marcado: o dia não precisa estar cheio."
                    : "Descanso na hospedagem e um passeio sem rumo pelo bairro: o dia não precisa estar cheio.",
                ),
              );
          } else {
            items.push(
              freeItem(
                day,
                "tarde",
                "Tarde livre",
                praia
                  ? "Praia e região no seu ritmo, sem compromisso marcado."
                  : "A cidade no seu ritmo, sem compromisso marcado.",
              ),
            );
          }
        }

        if (restful && day % 2 === 1 && !last) {
          items.push(freeItem(day, "noite", "Noite tranquila", "Jantar leve na hospedagem ou perto dela, sem deslocamento longo."));
        } else {
          items.push(restItem(day, "noite", last ? "Jantar de despedida" : "Jantar"));
        }
      }

      // Diária do hotel escolhido em reais (numérica, texto em R$ ou
      // convertida da moeda original pela cotação do dia).
      const hotelPreco = chosenHotel
        ? precoEmReais(chosenHotel.h.diaria, chosenHotel.h.diariaExt, moedaDoDestino)
        : null;
      if (hotelPreco?.convertido) usouConversaoFx = true;
      // Transparência do câmbio: UMA nota única quando qualquer preço
      // do roteiro (diária, passeio ou restaurante) foi convertido —
      // sempre com as taxas e a data EFETIVAMENTE usadas nesta montagem
      // (a cotação do dia, ou a do cache/fallback quando ela assumiu).
      if (usouConversaoFx) {
        notes.push(
          `Valores publicados em moeda estrangeira foram convertidos pela cotação de referência de ${fx.dateLabel} (US$ 1 = R$ ${fmtFx(fx.rates.USD, 2)} · € 1 = R$ ${fmtFx(fx.rates.EUR, 2)} · ARS 1 = R$ ${fmtFx(fx.rates.ARS, 5)} · $U 1 = R$ ${fmtFx(fx.rates.UYU, 3)}). O preço oficial é sempre o da moeda original, exibido na ficha de cada item.`,
        );
      }

      return {
        ok: true,
        error: null,
        destId: dest.id,
        destName: dest.name,
        nights: args.nights,
        people: args.people,
        tetoTotal: args.teto * args.people,
        hotel: chosenHotel
          ? {
              id: chosenHotel.h.id,
              name: chosenHotel.h.name,
              diaria: hotelPreco?.valor ?? null,
              diariaExt: chosenHotel.h.diariaExt,
              notaAxis: chosenHotel.notaAxis,
              site: chosenHotel.h.site,
              reserva: chosenHotel.h.reserva,
              whats: chosenHotel.h.whats,
              tel: chosenHotel.h.tel,
              voucher: chosenHotel.h.voucher,
              // Texto público da ficha (mesma limpeza dos demais
              // textos públicos) para a descrição no PDF do roteiro.
              pq: cleanPublicText(chosenHotel.h.pq),
            }
          : null,
        items,
        tourPool,
        restaurantPool,
        notes,
      };
    },
  }),

  saveItinerary: defineAction({
    description:
      "Saves the client's edited itinerary suggestion on the server (destination, nights, motivation, ceiling and the chosen items), so it stays registered for the owner and can be presented to partners.",
    request: z.object({
      token: z.string().max(200).nullable(),
      destId: z.string().min(1).max(20),
      nights: z.number().int().min(1).max(14),
      motivation: z.string().min(1).max(40),
      profile: z.string().min(1).max(20),
      teto: z.number().min(0).max(200000),
      totalEstimado: z.number().min(0).max(1000000).nullable(),
      // Teto folgado: desde 16/12/2026 os itens carregam também a
      // descrição curta da ficha (desc), que engorda o JSON salvo.
      itemsJson: z.string().min(2).max(40000),
    }),
    response: z.object({ ok: z.boolean(), error: z.string().nullable(), code: z.string().nullable() }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const destRows = await db.select().from(schema.destinations).where(eq(schema.destinations.id, args.destId));
      const dest = destRows[0];
      if (!dest) return { ok: false, error: "Destino não encontrado.", code: null };
      try {
        JSON.parse(args.itemsJson);
      } catch {
        return { ok: false, error: "Roteiro inválido. Gere de novo e tente salvar.", code: null };
      }
      const client = await clientFromToken(ctx, args.token);
      const count = await db.select().from(schema.itineraries);
      const code = `ROT-AXIS-${String(count.length + 1).padStart(4, "0")}`;
      await db.insert(schema.itineraries).values({
        code,
        clientId: client?.id ?? null,
        clientName: client?.name ?? null,
        destId: dest.id,
        destName: dest.name,
        nights: args.nights,
        motivation: args.motivation,
        profile: args.profile,
        teto: args.teto,
        totalEstimado: args.totalEstimado,
        itemsJson: args.itemsJson,
      });
      ctx.invalidateQueries();
      return { ok: true, error: null, code };
    },
  }),

  planRoute: defineAction({
    description:
      "Plans a route for 'Ir agora': geocodes the typed origin/destination server-side (or uses GPS coordinates when the origin is 'onde eu estou'), routes with OSRM and returns distance, duration, the path geometry and turn-by-turn steps in Portuguese (each step with its maneuver point and duration, so the client can navigate live), plus Google Maps and Waze links as alternatives.",
    request: z.object({
      originText: z.string().trim().max(160),
      originLat: z.number().min(-90).max(90).nullable(),
      originLon: z.number().min(-180).max(180).nullable(),
      destText: z.string().trim().min(2).max(160),
      destLat: z.number().min(-90).max(90).nullable(),
      destLon: z.number().min(-180).max(180).nullable(),
      mode: z.enum(["driving", "walking"]),
    }),
    response: z.object({
      ok: z.boolean(),
      error: z.string().nullable(),
      originLabel: z.string(),
      destLabel: z.string(),
      origin: z.object({ lat: z.number(), lon: z.number() }).nullable(),
      dest: z.object({ lat: z.number(), lon: z.number() }).nullable(),
      distanceKm: z.number().nullable(),
      durationMin: z.number().nullable(),
      steps: z.array(
        z.object({
          text: z.string(),
          distanceM: z.number(),
          durationSec: z.number(),
          lat: z.number().nullable(),
          lon: z.number().nullable(),
        }),
      ),
      path: z.array(z.array(z.number())),
      // Fixed speed cameras crossed with the FULL route geometry
      // (server/src/radars.ts): distM is the distance travelled along
      // the route up to the radar. Fail-soft: any crossing error
      // answers [] and the route is unaffected.
      radares: z.array(
        z.object({
          distM: z.number(),
          fonte: z.string(),
          via: z.string().nullable(),
          km: z.number().nullable(),
          vel: z.number().nullable(),
        }),
      ),
      mapsUrl: z.string(),
      wazeUrl: z.string(),
    }),
    async handler(ctx, args) {
      let mapsUrl = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(args.originText || "Minha localização")}&destination=${encodeURIComponent(args.destText)}&travelmode=${args.mode}&dir_action=navigate`;
      // Waze deep link (developers.google.com/waze/deeplinks): ll + navigate.
      const wazeFor = (lat: number, lon: number) =>
        `https://waze.com/ul?ll=${lat},${lon}&navigate=yes`;
      let wazeUrl = `https://waze.com/ul?q=${encodeURIComponent(args.destText)}&navigate=yes`;
      const fail = (error: string) => ({
        ok: false,
        error,
        originLabel: args.originText,
        destLabel: args.destText,
        origin: null,
        dest: null,
        distanceKm: null,
        durationMin: null,
        steps: [],
        path: [],
        radares: [],
        mapsUrl,
        wazeUrl,
      });
      try {
        let origin =
          args.originLat !== null && args.originLon !== null
            ? { lat: args.originLat, lon: args.originLon, label: args.originText || "Minha localização" }
            : null;
        if (!origin) {
          if (!args.originText) return fail("Informe a origem ou ative a sua localização para traçar a rota.");
          if (isHereExpression(args.originText))
            return fail(
              "Para sair de onde você está, preciso da sua localização: permita o acesso quando o aparelho perguntar. Se preferir não compartilhar, digite o endereço de origem no campo.",
            );
          const catalog = await resolveCatalogPlace(ctx.db<typeof schema>(), args.originText).catch(() => null);
          const found = (catalog && !catalog.approx ? catalog : null) ?? (await nominatimSearch(cleanPublicEndereco(args.originText) ?? args.originText)) ?? catalog;
          if (!found) return fail(`Não encontrei a origem "${args.originText}". Confira o nome do lugar e tente de novo.`);
          origin = found;
        }
        let dest =
          args.destLat !== null && args.destLon !== null
            ? { lat: args.destLat, lon: args.destLon, label: args.destText }
            : null;
        if (!dest) {
          // Proximity bias from the (already resolved) origin: a typed
          // street address is geocoded near where the route starts, not
          // at the global first homonym (15/12/2026 case above).
          const catalog = await resolveCatalogPlace(ctx.db<typeof schema>(), args.destText).catch(() => null);
          const found = (catalog && !catalog.approx ? catalog : null) ?? (await nominatimSearch(cleanPublicEndereco(args.destText) ?? args.destText, origin)) ?? catalog;
          if (!found) return fail(`Não encontrei o destino "${args.destText}". Confira o nome do lugar e tente de novo.`);
          dest = found;
        }
        const profile = args.mode === "walking" ? "foot" : "driving";
        const url = `https://router.project-osrm.org/route/v1/${profile}/${origin.lon},${origin.lat};${dest.lon},${dest.lat}?overview=full&geometries=geojson&steps=true`;
        const res = await fetch(url, { signal: AbortSignal.timeout(15000) });
        if (!res.ok) return fail("O serviço de rotas não respondeu agora. Tente de novo em instantes ou abra a rota no Google Maps pelo botão abaixo.");
        const data = (await res.json()) as {
          code: string;
          routes?: {
            distance: number;
            duration: number;
            geometry: { coordinates: [number, number][] };
            legs: {
              steps: {
                distance: number;
                duration: number;
                name: string;
                maneuver: { type: string; modifier?: string; location?: [number, number] };
              }[];
            }[];
          }[];
        };
        const route = data.routes?.[0];
        if (data.code !== "Ok" || !route) {
          return fail("Não há rota por vias públicas entre esses dois pontos. Confira os endereços ou abra a rota no Google Maps pelo botão abaixo.");
        }
        const steps = (route.legs[0]?.steps ?? []).map((s) => ({
          text: maneuverText(s.maneuver, s.name),
          distanceM: Math.round(s.distance),
          durationSec: Math.round(s.duration),
          lat: s.maneuver.location ? s.maneuver.location[1] : null,
          lon: s.maneuver.location ? s.maneuver.location[0] : null,
        }));
        wazeUrl = wazeFor(dest.lat, dest.lon);
        // Exact coordinates both ends (origin may be the GPS position), so
        // Google Maps opens already navigating; Waze navigates to the
        // destination from wherever the client is when it opens.
        mapsUrl = `https://www.google.com/maps/dir/?api=1&origin=${origin.lat},${origin.lon}&destination=${dest.lat},${dest.lon}&travelmode=${args.mode}&dir_action=navigate`;
        const coords = route.geometry.coordinates;
        // Radar crossing runs on the FULL geometry, before the path
        // is thinned for the client. Fail-soft: radars never break
        // the route — any error leaves the list empty.
        let radares: RadarHit[] = [];
        try {
          radares = crossRadars(coords);
        } catch {
          radares = [];
        }
        const stride = Math.max(1, Math.floor(coords.length / 300));
        const path: number[][] = [];
        for (let i = 0; i < coords.length; i += stride) {
          const c = coords[i];
          if (c) path.push([c[1], c[0]]);
        }
        const last = coords[coords.length - 1];
        if (last) path.push([last[1], last[0]]);
        return {
          ok: true,
          error: null,
          originLabel: origin.label,
          destLabel: dest.label,
          origin: { lat: origin.lat, lon: origin.lon },
          dest: { lat: dest.lat, lon: dest.lon },
          distanceKm: Math.round((route.distance / 1000) * 10) / 10,
          durationMin: Math.round(route.duration / 60),
          steps,
          path,
          radares,
          mapsUrl,
          wazeUrl,
        };
      } catch {
        return fail("A busca da rota falhou (conexão ou serviço indisponível). Tente de novo ou abra a rota no Google Maps pelo botão abaixo.");
      }
    },
  }),

  reverseGeocode: defineAction({
    description: "Names a GPS position (street, neighborhood, city) so the app can show where the person is, not just coordinates.",
    request: z.object({ lat: z.number().min(-90).max(90), lon: z.number().min(-180).max(180) }),
    response: z.object({ ok: z.boolean(), label: z.string().nullable() }),
    async handler(_ctx, args) {
      const label = await nominatimReverse(args.lat, args.lon).catch(() => null);
      return { ok: label !== null, label };
    },
  }),

  ownerSetup: defineAction({
    description:
      "Creates the owner password the first time. Permanently blocked once an owner password exists: nobody can redefine the owner from outside.",
    request: z.object({ password: z.string().min(8).max(72) }),
    response: authResponse,
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const existing = await getSetting(db, "owner_hash");
      if (existing) {
        return {
          ok: false,
          error:
            "Configuração inicial bloqueada: a senha do proprietário já existe. Entre com a senha atual — ela não pode ser redefinida por aqui.",
          token: null,
          client: null,
        };
      }
      await setSetting(db, "owner_hash", await hashPassword(args.password));
      const token = newToken();
      await setSetting(db, "owner_token", token);
      return { ok: true, error: null, token, client: null };
    },
  }),

  ownerLogin: defineAction({
    description:
      "Signs the owner in with the owner password and returns an owner session token. After 5 wrong passwords, new attempts are blocked for 15 minutes.",
    request: z.object({ password: z.string().min(1).max(72) }),
    response: authResponse,
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const hash = await getSetting(db, "owner_hash");
      if (!hash) {
        return { ok: false, error: "A senha do proprietário ainda não foi criada.", token: null, client: null };
      }
      // Brute-force guard (settings: owner_login_fails / owner_login_blocked_until).
      // While blocked, EVERY attempt is refused — even with the right password —
      // and the block is never extended by new attempts.
      const now = Date.now();
      const blockedUntil = Number((await getSetting(db, "owner_login_blocked_until")) ?? "0") || 0;
      if (blockedUntil > now) {
        const minutes = Math.max(1, Math.ceil((blockedUntil - now) / 60000));
        return {
          ok: false,
          error: `Muitas tentativas com senha errada. O acesso do proprietário está bloqueado por mais ${minutes} ${minutes === 1 ? "minuto" : "minutos"}. Tente de novo depois.`,
          token: null,
          client: null,
        };
      }
      if (blockedUntil > 0) {
        // Block expired: start counting from zero again.
        await setSetting(db, "owner_login_blocked_until", "0");
        await setSetting(db, "owner_login_fails", "0");
      }
      if (!(await verifyPassword(args.password, hash))) {
        const fails = (Number((await getSetting(db, "owner_login_fails")) ?? "0") || 0) + 1;
        if (fails >= OWNER_LOGIN_MAX_FAILS) {
          await setSetting(db, "owner_login_blocked_until", String(now + OWNER_LOGIN_BLOCK_MS));
          await setSetting(db, "owner_login_fails", "0");
          return {
            ok: false,
            error: `Senha do proprietário não confere. Foram ${OWNER_LOGIN_MAX_FAILS} tentativas erradas seguidas — o acesso do proprietário fica bloqueado por 15 minutos.`,
            token: null,
            client: null,
          };
        }
        await setSetting(db, "owner_login_fails", String(fails));
        return {
          ok: false,
          error: `Senha do proprietário não confere. Tentativa ${fails} de ${OWNER_LOGIN_MAX_FAILS}: depois de ${OWNER_LOGIN_MAX_FAILS} erros seguidos, o acesso fica bloqueado por 15 minutos.`,
          token: null,
          client: null,
        };
      }
      await setSetting(db, "owner_login_fails", "0");
      await setSetting(db, "owner_login_blocked_until", "0");
      const token = newToken();
      await setSetting(db, "owner_token", token);
      return { ok: true, error: null, token, client: null };
    },
  }),

  ownerData: defineAction({
    description:
      "Owner-only dashboard data: client registrations, reservation/referral records (lodging, tours and tables), recent searches, saved itineraries, the editable tours/restaurants/menus catalog, totals and which API keys are configured (presence only, never the keys).",
    request: z.object({ token: z.string().max(200) }),
    response: z.object({
      ok: z.boolean(),
      error: z.string().nullable(),
      clients: z.array(clientSchema),
      // Persistent-login technical facts per client (counts and dates only —
      // session tokens are never returned anywhere).
      clientSessions: z.array(
        z.object({
          clientId: z.number(),
          activeSessions: z.number(),
          lastSeenAt: z.string().nullable(),
          expiresAt: z.string().nullable(),
        }),
      ),
      records: z.array(
        z.object({
          id: z.number(),
          code: z.string(),
          clientName: z.string().nullable(),
          clientWhats: z.string().nullable(),
          kind: z.string(),
          hotelName: z.string(),
          destId: z.string().nullable(),
          channel: z.string(),
          checkin: z.string().nullable(),
          checkout: z.string().nullable(),
          eventDate: z.string().nullable(),
          eventTime: z.string().nullable(),
          people: z.number().nullable(),
          nights: z.number().nullable(),
          total: z.number().nullable(),
          commissionValue: z.number().nullable(),
          voucherCode: z.string().nullable(),
          status: z.string(),
          createdAt: z.string(),
        }),
      ),
      searches: z.array(
        z.object({
          id: z.number(),
          clientName: z.string().nullable(),
          originLabel: z.string(),
          microText: z.string().nullable(),
          teto: z.number(),
          diarias: z.number(),
          bestDestId: z.string().nullable(),
          bestScore: z.number().nullable(),
          bestVerdict: z.string().nullable(),
          createdAt: z.string(),
        }),
      ),
      optionRequests: z.array(
        z.object({
          id: z.number(),
          code: z.string(),
          clientName: z.string().nullable(),
          destId: z.string(),
          destName: z.string(),
          profile: z.string(),
          note: z.string().nullable(),
          createdAt: z.string(),
        }),
      ),
      itineraries: z.array(
        z.object({
          id: z.number(),
          code: z.string(),
          clientName: z.string().nullable(),
          destName: z.string(),
          nights: z.number(),
          motivation: z.string(),
          teto: z.number(),
          totalEstimado: z.number().nullable(),
          createdAt: z.string(),
        }),
      ),
      destinations: z.array(
        z.object({ id: z.string(), name: z.string(), mediaText: z.string(), hasFoto: z.boolean() }),
      ),
      tours: z.array(
        tourSchema.extend({
          voucher: z.string().nullable(),
          parceiro: z.boolean(),
          fluxo: z.number().nullable(),
          ativo: z.boolean(),
          mediaText: z.string(),
        }),
      ),
      establishments: z.array(
        establishmentSchema.extend({
          parceiro: z.boolean(),
          voucher: z.string().nullable(),
          rExt: z.number().nullable(),
          nAval: z.number().nullable(),
          fluxo: z.number().nullable(),
          // Internal-only completeness of the contact WE collected (R6):
          // never part of the public Nota AXIS.
          completudeContato: z.number(),
          mediaText: z.string(),
        }),
      ),
      hotelsMedia: z.array(
        z.object({
          id: z.number(),
          destId: z.string(),
          name: z.string(),
          mediaText: z.string(),
          hasFoto: z.boolean(),
        }),
      ),
      // Collection pendencies: items with no verified photo yet (the detail
      // opens without a gallery until the team registers real media).
      mediaPendencias: z.object({
        tours: z.array(z.object({ id: z.number(), destId: z.string(), name: z.string() })),
        establishments: z.array(z.object({ id: z.number(), destId: z.string(), name: z.string() })),
        hotels: z.array(z.object({ id: z.number(), destId: z.string(), name: z.string() })),
        destinations: z.array(z.object({ id: z.string(), name: z.string() })),
      }),
      stats: z.object({
        clientCount: z.number(),
        recordCount: z.number(),
        searchCount: z.number(),
        optionRequestCount: z.number(),
        itineraryCount: z.number(),
        tourCount: z.number(),
        commissionIndicated: z.number(),
        commissionConfirmed: z.number(),
      }),
      funnel: z.object({
        periods: z.array(
          z.object({
            label: z.string(),
            acessos: z.number(),
            cadastros: z.number(),
            pesquisas: z.number(),
            contatos: z.number(),
            conversaoCadastro: z.number().nullable(),
          }),
        ),
        total: z.object({
          acessos: z.number(),
          cadastrados: z.number(),
          pesquisas: z.number(),
          contatos: z.number(),
          conversaoCadastro: z.number().nullable(),
          conversaoPesquisa: z.number().nullable(),
          conversaoContato: z.number().nullable(),
        }),
      }),
      // Verification pendencies for the team (Pernambuco collection notes,
      // localities searched outside the base, houses missing data).
      pendencias: z.array(z.string()),
      apiKeys: z.object({ mapbox: z.boolean(), googlePlaces: z.boolean(), duffel: z.boolean() }),
      priceStatus: refreshStatusSchema,
    }),
    async handler(ctx, args) {
      const empty = {
        ok: false,
        error: "Sessão do proprietário inválida. Entre de novo.",
        clients: [],
        clientSessions: [],
        records: [],
        searches: [],
        optionRequests: [],
        itineraries: [],
        destinations: [],
        tours: [],
        establishments: [],
        hotelsMedia: [],
        mediaPendencias: { tours: [], establishments: [], hotels: [], destinations: [] },
        stats: { clientCount: 0, recordCount: 0, searchCount: 0, optionRequestCount: 0, itineraryCount: 0, tourCount: 0, commissionIndicated: 0, commissionConfirmed: 0 },
        funnel: {
          periods: [],
          total: { acessos: 0, cadastrados: 0, pesquisas: 0, contatos: 0, conversaoCadastro: null, conversaoPesquisa: null, conversaoContato: null },
        },
        pendencias: [],
        apiKeys: { mapbox: false, googlePlaces: false, duffel: false },
        priceStatus: await refreshStatus(ctx, PRICE_REFRESH),
      };
      if (!(await isOwner(ctx, args.token))) return empty;
      const db = ctx.db<typeof schema>();
      const clients = await db.select().from(schema.clients).orderBy(desc(schema.clients.id));
      const records = await db
        .select()
        .from(schema.reservationRecords)
        .orderBy(desc(schema.reservationRecords.id))
        .limit(200);
      const searches = await db.select().from(schema.searches).orderBy(desc(schema.searches.id)).limit(50);
      const optionRequests = await db
        .select()
        .from(schema.optionRequests)
        .orderBy(desc(schema.optionRequests.id))
        .limit(100);
      const itineraries = await db
        .select()
        .from(schema.itineraries)
        .orderBy(desc(schema.itineraries.id))
        .limit(100);
      const destinations = await db.select().from(schema.destinations).orderBy(asc(schema.destinations.name));
      const tourRows = await db.select().from(schema.tours).orderBy(asc(schema.tours.destId), asc(schema.tours.name));
      const estabRows = await db
        .select()
        .from(schema.establishments)
        .orderBy(asc(schema.establishments.destId), asc(schema.establishments.name));
      const hotelRows = await db.select().from(schema.hotels).orderBy(asc(schema.hotels.destId), asc(schema.hotels.name));
      const menuRows = await db.select().from(schema.menuItems).orderBy(asc(schema.menuItems.ordem));
      const menuByEstab = new Map<number, typeof menuRows>();
      for (const m of menuRows) {
        const list = menuByEstab.get(m.establishmentId) ?? [];
        list.push(m);
        menuByEstab.set(m.establishmentId, list);
      }
      const hasFoto = (mediaJson: string | null) => parseMedia(mediaJson).some((m) => m.kind === "foto");
      const sumBy = (status: string) =>
        Math.round(
          records.filter((r) => r.status === status).reduce((a, r) => a + finiteOrZero(r.commissionValue), 0) * 100,
        ) / 100;
      // Funnel: acessos -> cadastrados -> pesquisas -> contatos/reservas.
      // Full counts (not the limited lists above), by period. "Hoje" starts
      // at midnight America/Fortaleza (UTC-3, no DST); 7/30 days are rolling.
      const accessRows = await db.select().from(schema.accesses);
      const allSearches = await db.select().from(schema.searches);
      const allRecords = await db.select().from(schema.reservationRecords);
      const nowMs = Date.now();
      // Persistent-login technical facts per client: how many sessions are
      // still valid, when the client was last seen and when the longest
      // session expires. Counts and dates only — never the tokens.
      const sessionRows = await db.select().from(schema.sessions);
      const sessionsByClient = new Map<number, { active: number; lastSeen: number | null; expires: number | null }>();
      for (const s of sessionRows) {
        const entry = sessionsByClient.get(s.clientId) ?? { active: 0, lastSeen: null, expires: null };
        if (!s.expiresAt || s.expiresAt.getTime() > nowMs) entry.active += 1;
        const seen = (s.lastSeenAt ?? s.createdAt).getTime();
        if (entry.lastSeen === null || seen > entry.lastSeen) entry.lastSeen = seen;
        if (s.expiresAt && (entry.expires === null || s.expiresAt.getTime() > entry.expires)) {
          entry.expires = s.expiresAt.getTime();
        }
        sessionsByClient.set(s.clientId, entry);
      }
      const clientSessions = [...sessionsByClient.entries()].map(([clientId, e]) => ({
        clientId,
        activeSessions: e.active,
        lastSeenAt: e.lastSeen !== null ? new Date(e.lastSeen).toISOString() : null,
        expiresAt: e.expires !== null ? new Date(e.expires).toISOString() : null,
      }));
      const fortalezaMidnight = (() => {
        const shifted = new Date(nowMs - 3 * 3600_000);
        shifted.setUTCHours(0, 0, 0, 0);
        return shifted.getTime() + 3 * 3600_000;
      })();
      const pct = (num: number, den: number) => (den > 0 ? Math.round((num / den) * 1000) / 10 : null);
      const countSince = (rows: { createdAt: Date }[], since: number) =>
        rows.filter((r) => r.createdAt.getTime() >= since).length;
      const periodDefs: Array<[string, number]> = [
        ["Hoje", fortalezaMidnight],
        ["Últimos 7 dias", nowMs - 7 * 24 * 3600_000],
        ["Últimos 30 dias", nowMs - 30 * 24 * 3600_000],
        ["Desde o início", 0],
      ];
      const funnel = {
        periods: periodDefs.map(([label, since]) => {
          const acessos = countSince(accessRows, since);
          const cadastros = countSince(clients, since);
          return {
            label,
            acessos,
            cadastros,
            pesquisas: countSince(allSearches, since),
            contatos: countSince(allRecords, since),
            conversaoCadastro: pct(cadastros, acessos),
          };
        }),
        total: {
          acessos: accessRows.length,
          cadastrados: clients.length,
          pesquisas: allSearches.length,
          contatos: allRecords.length,
          conversaoCadastro: pct(clients.length, accessRows.length),
          conversaoPesquisa: pct(allSearches.length, clients.length),
          conversaoContato: pct(allRecords.length, allSearches.length),
        },
      };
      return {
        ok: true,
        error: null,
        clients: clients.map(publicClient),
        clientSessions,
        records: records.map((r) => ({
          id: r.id,
          code: r.code,
          clientName: r.clientName,
          clientWhats: r.clientWhats,
          kind: r.kind,
          hotelName: r.hotelName,
          destId: r.destId,
          channel: r.channel,
          checkin: r.checkin,
          checkout: r.checkout,
          eventDate: r.eventDate,
          eventTime: r.eventTime,
          people: r.people,
          nights: r.nights,
          total: finiteOrNull(r.total),
          commissionValue: finiteOrNull(r.commissionValue),
          voucherCode: r.voucherCode,
          status: r.status,
          createdAt: r.createdAt.toISOString(),
        })),
        searches: searches.map((s) => ({
          id: s.id,
          clientName: s.clientName,
          originLabel: s.originLabel,
          microText: s.microText,
          teto: s.teto,
          diarias: s.diarias,
          bestDestId: s.bestDestId,
          bestScore: finiteOrNull(s.bestScore),
          bestVerdict: s.bestVerdict,
          createdAt: s.createdAt.toISOString(),
        })),
        optionRequests: optionRequests.map((r) => ({
          id: r.id,
          code: r.code,
          clientName: r.clientName,
          destId: r.destId,
          destName: r.destName,
          profile: r.profile,
          note: r.note,
          createdAt: r.createdAt.toISOString(),
        })),
        itineraries: itineraries.map((i) => ({
          id: i.id,
          code: i.code,
          clientName: i.clientName,
          destName: i.destName,
          nights: i.nights,
          motivation: i.motivation,
          teto: i.teto,
          totalEstimado: finiteOrNull(i.totalEstimado),
          createdAt: i.createdAt.toISOString(),
        })),
        destinations: destinations.map((d) => ({
          id: d.id,
          name: d.name,
          mediaText: mediaToText(d.mediaJson),
          hasFoto: hasFoto(d.mediaJson),
        })),
        tours: tourRows.map((t) => ({
          ...publicTour(t),
          voucher: t.voucher,
          parceiro: t.parceiro === 1,
          fluxo: t.fluxo,
          ativo: t.ativo === 1,
          mediaText: mediaToText(t.mediaJson),
        })),
        establishments: estabRows.map((e) => ({
          id: e.id,
          destId: e.destId,
          name: e.name,
          tipo: e.tipo,
          fonteNota: e.fonteNota,
          ticket: e.ticket,
          ticketExt: e.ticketExt,
          parceiro: e.parceiro === 1,
          voucher: e.voucher,
          site: e.site,
          whats: e.whats,
          tel: e.tel,
          email: e.email,
          endereco: e.endereco,
          lat: e.lat,
          lon: e.lon,
          cardapioFonte: e.cardapioFonte,
          cardapioUrl: e.cardapioUrl,
          horarioTxt: e.horarioTxt,
          abreAlmoco: flagOuNull(e.abreAlmoco),
          abreJantar: flagOuNull(e.abreJantar),
          notaAxis: notaEstab(e),
          avisoPerfil: avisoPerfilEstab(e, 1),
          completudeContato: fichaContato(e),
          pq: e.pq,
          ressalvas: [] as string[],
          menu: (menuByEstab.get(e.id) ?? []).map((m) => ({
            id: m.id,
            nome: m.nome,
            descricao: m.descricao,
            preco: m.preco,
            precoExt: m.precoExt,
            categoria: m.categoria,
          })),
          rExt: e.rExt,
          nAval: e.nAval,
          fluxo: e.fluxo,
          media: parseMedia(e.mediaJson),
          mediaText: mediaToText(e.mediaJson),
        })),
        hotelsMedia: hotelRows.map((h) => ({
          id: h.id,
          destId: h.destId,
          name: h.name,
          mediaText: mediaToText(h.mediaJson),
          hasFoto: hasFoto(h.mediaJson),
        })),
        mediaPendencias: {
          tours: tourRows.filter((t) => !hasFoto(t.mediaJson)).map((t) => ({ id: t.id, destId: t.destId, name: t.name })),
          establishments: estabRows.filter((e) => !hasFoto(e.mediaJson)).map((e) => ({ id: e.id, destId: e.destId, name: e.name })),
          hotels: hotelRows.filter((h) => !hasFoto(h.mediaJson)).map((h) => ({ id: h.id, destId: h.destId, name: h.name })),
          destinations: destinations.filter((d) => !hasFoto(d.mediaJson)).map((d) => ({ id: d.id, name: d.name })),
        },
        stats: {
          clientCount: clients.length,
          recordCount: records.length,
          searchCount: searches.length,
          optionRequestCount: optionRequests.length,
          itineraryCount: itineraries.length,
          tourCount: tourRows.length,
          commissionIndicated: sumBy("indicado"),
          commissionConfirmed: sumBy("confirmado"),
        },
        funnel,
        pendencias: [
          ...PE_PENDENCIAS,
          ...AL_PENDENCIAS,
          ...BA_PENDENCIAS,
          ...CE_PENDENCIAS,
          ...SE_PENDENCIAS,
          ...PI_PENDENCIAS,
          ...MA_PENDENCIAS,
          ...SP_PENDENCIAS,
          ...RJ_PENDENCIAS,
          ...MG_PENDENCIAS,
          ...ES_PENDENCIAS,
          ...RNEXP_PENDENCIAS,
          ...RNREST_PENDENCIAS,
          ...PR_PENDENCIAS,
          ...SC_PENDENCIAS,
          ...RS_PENDENCIAS,
          ...GODF_PENDENCIAS,
          ...MT_PENDENCIAS,
          ...MS_PENDENCIAS,
          ...RO_PENDENCIAS,
        ...TO_PENDENCIAS,
        ...AC_PENDENCIAS,
        ...RR_PENDENCIAS,
        ...PA_PENDENCIAS,
        ...AP_PENDENCIAS,
        ...AM_PENDENCIAS,
        ...RNSUL_PENDENCIAS,
        ...AR_PENDENCIAS,
        ...UY_PENDENCIAS,
        ...BUE_PENDENCIAS,
          ...(await placesPendencies(db)),
          ...[...new Set(optionRequests.filter((r) => r.destId === "fora-da-base").map((r) => r.destName))].map(
            (name) => `Localidade pesquisada fora da base curada: ${name} — ampliar a base (hospedagens, restaurantes, passeios) para atender esta demanda.`,
          ),
          ...(estabRows.some((e) => e.lat === null || e.lon === null)
            ? [
                `Restaurantes sem localização confirmada (fora da busca por raio): ${estabRows
                  .filter((e) => e.lat === null || e.lon === null)
                  .map((e) => `${e.name} (${e.destId})`)
                  .join("; ")}.`,
              ]
            : []),
          ...(estabRows.some((e) => !e.site && !e.whats && !e.tel)
            ? [
                `Restaurantes sem contato direto coletado: ${estabRows
                  .filter((e) => !e.site && !e.whats && !e.tel)
                  .map((e) => `${e.name} (${e.destId})`)
                  .join("; ")}.`,
              ]
            : []),
          ...(hotelRows.some((h) => !h.site && !h.whats && !h.tel)
            ? [
                `Hospedagens sem contato direto coletado: ${hotelRows
                  .filter((h) => !h.site && !h.whats && !h.tel)
                  .map((h) => `${h.name} (${h.destId})`)
                  .join("; ")}.`,
              ]
            : []),
        ],
        apiKeys: {
          mapbox: (await getSetting(db, "apikey_mapbox")) !== null,
          googlePlaces: (await getSetting(db, "apikey_google_places")) !== null,
          duffel: (await getSetting(db, "apikey_duffel")) !== null,
        },
        priceStatus: await refreshStatus(ctx, PRICE_REFRESH),
      };
    },
  }),

  ownerSaveTour: defineAction({
    description:
      "Owner-only: creates or edits a tour in the catalog (the Axis Viaje team registers tours on behalf of operators; partners never edit their own listing).",
    request: z.object({
      token: z.string().max(200),
      id: z.number().int().positive().nullable(),
      destId: z.string().min(1).max(20),
      name: z.string().trim().min(3).max(160),
      tipo: z.string().trim().max(80).nullable(),
      descricao: z.string().trim().max(600).nullable(),
      preco: z.number().min(0).max(100000).nullable(),
      precoTipo: z.enum(["pessoa", "veiculo", "entrada"]),
      duracao: z.string().trim().max(120).nullable(),
      horarioSaida: z.string().trim().max(160).nullable(),
      inclui: z.string().trim().max(600).nullable(),
      operadora: z.string().trim().max(120).nullable(),
      site: z.string().trim().max(400).nullable(),
      whats: z.string().trim().max(20).nullable(),
      tel: z.string().trim().max(30).nullable(),
      email: z.string().trim().max(160).nullable(),
      voucher: z.string().trim().max(60).nullable(),
      parceiro: z.boolean(),
      rExt: z.number().min(0).max(5).nullable(),
      nAval: z.number().int().min(0).max(1000000).nullable(),
      fonteNota: z.string().trim().max(200).nullable(),
      fluxo: z.number().min(0).max(10).nullable(),
      pq: z.string().trim().max(600).nullable(),
      fonte: z.string().trim().max(200).nullable(),
      fonteUrl: z.string().trim().max(400).nullable(),
      mediaText: z.string().max(4000),
      ativo: z.boolean(),
    }),
    response: z.object({ ok: z.boolean(), error: z.string().nullable(), id: z.number().nullable() }),
    async handler(ctx, args) {
      if (!(await isOwner(ctx, args.token))) return { ok: false, error: "Sessão do proprietário inválida.", id: null };
      const parsedMedia = parseMediaText(args.mediaText);
      if (parsedMedia.error) return { ok: false, error: parsedMedia.error, id: null };
      const db = ctx.db<typeof schema>();
      const values = {
        destId: args.destId,
        name: args.name,
        tipo: args.tipo,
        descricao: args.descricao,
        preco: args.preco,
        precoTipo: args.precoTipo,
        duracao: args.duracao,
        horarioSaida: args.horarioSaida,
        inclui: args.inclui,
        operadora: args.operadora,
        site: args.site,
        whats: args.whats ? args.whats.replace(/\D/g, "") : null,
        tel: args.tel,
        email: args.email,
        voucher: args.voucher,
        parceiro: args.parceiro ? 1 : 0,
        rExt: args.rExt,
        nAval: args.nAval,
        fonteNota: args.fonteNota,
        fluxo: args.fluxo,
        pq: args.pq,
        fonte: args.fonte,
        fonteUrl: args.fonteUrl,
        mediaJson: parsedMedia.media.length > 0 ? JSON.stringify(parsedMedia.media) : null,
        ativo: args.ativo ? 1 : 0,
      };
      if (args.id !== null) {
        await db.update(schema.tours).set(values).where(eq(schema.tours.id, args.id));
        ctx.invalidateQueries();
        return { ok: true, error: null, id: args.id };
      }
      const [inserted] = await db.insert(schema.tours).values(values).returning();
      ctx.invalidateQueries();
      return { ok: true, error: null, id: inserted?.id ?? null };
    },
  }),

  ownerSaveMedia: defineAction({
    description:
      "Owner-only: registers the verified photos/short videos (with credit and source, one per line) of a hotel or destination, so its detail opens with a real gallery; empty text clears it back to a collection pendency.",
    request: z.object({
      token: z.string().max(200),
      kind: z.enum(["hotel", "destino"]),
      id: z.string().min(1).max(40),
      mediaText: z.string().max(4000),
    }),
    response: okResponse,
    async handler(ctx, args) {
      if (!(await isOwner(ctx, args.token))) return { ok: false, error: "Sessão do proprietário inválida." };
      const parsedMedia = parseMediaText(args.mediaText);
      if (parsedMedia.error) return { ok: false, error: parsedMedia.error };
      const db = ctx.db<typeof schema>();
      const mediaJson = parsedMedia.media.length > 0 ? JSON.stringify(parsedMedia.media) : null;
      if (args.kind === "hotel") {
        const hotelId = Number(args.id);
        if (!Number.isInteger(hotelId)) return { ok: false, error: "Hotel inválido." };
        await db.update(schema.hotels).set({ mediaJson }).where(eq(schema.hotels.id, hotelId));
      } else {
        await db.update(schema.destinations).set({ mediaJson }).where(eq(schema.destinations.id, args.id));
      }
      ctx.invalidateQueries();
      return { ok: true, error: null };
    },
  }),

  ownerDeleteTour: defineAction({
    description: "Owner-only: removes a tour from the catalog (past referral records keep their name snapshot).",
    request: z.object({ token: z.string().max(200), id: z.number().int().positive() }),
    response: okResponse,
    async handler(ctx, args) {
      if (!(await isOwner(ctx, args.token))) return { ok: false, error: "Sessão do proprietário inválida." };
      const db = ctx.db<typeof schema>();
      await db.delete(schema.tours).where(eq(schema.tours.id, args.id));
      ctx.invalidateQueries();
      return { ok: true, error: null };
    },
  }),

  ownerSaveEstablishment: defineAction({
    description:
      "Owner-only: creates or edits a restaurant/bar in the catalog, including direct contacts and the menu source note (the Axis Viaje team registers establishments; partners never edit their own listing).",
    request: z.object({
      token: z.string().max(200),
      id: z.number().int().positive().nullable(),
      destId: z.string().min(1).max(20),
      name: z.string().trim().min(2).max(160),
      tipo: z.string().trim().max(100).nullable(),
      rExt: z.number().min(0).max(5).nullable(),
      nAval: z.number().int().min(0).max(1000000).nullable(),
      fonteNota: z.string().trim().max(120).nullable(),
      ticket: z.number().min(0).max(10000).nullable(),
      parceiro: z.boolean(),
      voucher: z.string().trim().max(60).nullable(),
      fluxo: z.number().min(0).max(10).nullable(),
      pq: z.string().trim().max(800).nullable(),
      site: z.string().trim().max(400).nullable(),
      whats: z.string().trim().max(20).nullable(),
      tel: z.string().trim().max(30).nullable(),
      email: z.string().trim().max(160).nullable(),
      endereco: z.string().trim().max(240).nullable(),
      lat: z.number().min(-90).max(90).nullable(),
      lon: z.number().min(-180).max(180).nullable(),
      cardapioFonte: z.string().trim().max(300).nullable(),
      cardapioUrl: z.string().trim().max(400).nullable(),
      mediaText: z.string().max(4000),
    }),
    response: z.object({ ok: z.boolean(), error: z.string().nullable(), id: z.number().nullable() }),
    async handler(ctx, args) {
      if (!(await isOwner(ctx, args.token))) return { ok: false, error: "Sessão do proprietário inválida.", id: null };
      const parsedMedia = parseMediaText(args.mediaText);
      if (parsedMedia.error) return { ok: false, error: parsedMedia.error, id: null };
      const db = ctx.db<typeof schema>();
      const values = {
        destId: args.destId,
        name: args.name,
        tipo: args.tipo,
        rExt: args.rExt,
        nAval: args.nAval,
        fonteNota: args.fonteNota,
        ticket: args.ticket,
        parceiro: args.parceiro ? 1 : 0,
        voucher: args.voucher,
        fluxo: args.fluxo,
        pq: args.pq,
        site: args.site,
        whats: args.whats ? args.whats.replace(/\D/g, "") : null,
        tel: args.tel,
        email: args.email,
        endereco: args.endereco,
        lat: args.lat,
        lon: args.lon,
        cardapioFonte: args.cardapioFonte,
        cardapioUrl: args.cardapioUrl,
        mediaJson: parsedMedia.media.length > 0 ? JSON.stringify(parsedMedia.media) : null,
      };
      if (args.id !== null) {
        await db.update(schema.establishments).set(values).where(eq(schema.establishments.id, args.id));
        ctx.invalidateQueries();
        return { ok: true, error: null, id: args.id };
      }
      const [inserted] = await db.insert(schema.establishments).values(values).returning();
      ctx.invalidateQueries();
      return { ok: true, error: null, id: inserted?.id ?? null };
    },
  }),

  ownerDeleteEstablishment: defineAction({
    description: "Owner-only: removes a restaurant/bar and its menu items from the catalog (past referral records keep their name snapshot).",
    request: z.object({ token: z.string().max(200), id: z.number().int().positive() }),
    response: okResponse,
    async handler(ctx, args) {
      if (!(await isOwner(ctx, args.token))) return { ok: false, error: "Sessão do proprietário inválida." };
      const db = ctx.db<typeof schema>();
      await db.delete(schema.menuItems).where(eq(schema.menuItems.establishmentId, args.id));
      await db.delete(schema.establishments).where(eq(schema.establishments.id, args.id));
      ctx.invalidateQueries();
      return { ok: true, error: null };
    },
  }),

  ownerSaveMenuItem: defineAction({
    description:
      "Owner-only: creates or edits one menu dish of a restaurant (name, short description, published price or null when the house publishes no price, category and order).",
    request: z.object({
      token: z.string().max(200),
      id: z.number().int().positive().nullable(),
      establishmentId: z.number().int().positive(),
      nome: z.string().trim().min(2).max(160),
      descricao: z.string().trim().max(400).nullable(),
      preco: z.number().min(0).max(10000).nullable(),
      categoria: z.string().trim().max(60).nullable(),
      ordem: z.number().int().min(0).max(999),
    }),
    response: z.object({ ok: z.boolean(), error: z.string().nullable(), id: z.number().nullable() }),
    async handler(ctx, args) {
      if (!(await isOwner(ctx, args.token))) return { ok: false, error: "Sessão do proprietário inválida.", id: null };
      const db = ctx.db<typeof schema>();
      const values = {
        establishmentId: args.establishmentId,
        nome: args.nome,
        descricao: args.descricao,
        preco: args.preco,
        categoria: args.categoria,
        ordem: args.ordem,
      };
      if (args.id !== null) {
        await db.update(schema.menuItems).set(values).where(eq(schema.menuItems.id, args.id));
        ctx.invalidateQueries();
        return { ok: true, error: null, id: args.id };
      }
      const [inserted] = await db.insert(schema.menuItems).values(values).returning();
      ctx.invalidateQueries();
      return { ok: true, error: null, id: inserted?.id ?? null };
    },
  }),

  ownerDeleteMenuItem: defineAction({
    description: "Owner-only: removes one dish from a restaurant's menu.",
    request: z.object({ token: z.string().max(200), id: z.number().int().positive() }),
    response: okResponse,
    async handler(ctx, args) {
      if (!(await isOwner(ctx, args.token))) return { ok: false, error: "Sessão do proprietário inválida." };
      const db = ctx.db<typeof schema>();
      await db.delete(schema.menuItems).where(eq(schema.menuItems.id, args.id));
      ctx.invalidateQueries();
      return { ok: true, error: null };
    },
  }),

  ownerSetRecordStatus: defineAction({
    description: "Owner-only: marks a reservation record as indicated, confirmed or cancelled.",
    request: z.object({
      token: z.string().max(200),
      recordId: z.number().int().positive(),
      status: z.enum(["indicado", "confirmado", "cancelado"]),
    }),
    response: okResponse,
    async handler(ctx, args) {
      if (!(await isOwner(ctx, args.token))) return { ok: false, error: "Sessão do proprietário inválida." };
      const db = ctx.db<typeof schema>();
      await db
        .update(schema.reservationRecords)
        .set({ status: args.status })
        .where(eq(schema.reservationRecords.id, args.recordId));
      ctx.invalidateQueries();
      return { ok: true, error: null };
    },
  }),

  // Voos oficiais via Duffel (decisão de Adelci, 24/12/2026): consulta
  // sob demanda, só-pesquisa — preço real da companhia, sem estimativa
  // e sem agregador. A chave vive em apikey_duffel (Área do
  // Proprietário) e nunca volta ao cliente. Cache no servidor por
  // rota+datas+passageiros (6h) e teto diário de consultas novas para
  // o custo nunca surpreender (busca excedente Duffel ≈ US$ 0,005).
  // Sem chave configurada, responde "ativacao" e a tela mostra o
  // estado honesto, sem preço nenhum. A compra é no site oficial da
  // companhia; a Axis não emite passagem nesta fase.
  searchFlights: defineAction({
    description:
      "Official flight offers via Duffel (search only): real airline prices for a route and dates, cached on the server with a daily cap. Without a Duffel key configured, returns the honest activation state and no price.",
    request: z.object({
      fromIata: z.string().trim().length(3),
      toIata: z.string().trim().length(3),
      depart: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
      ret: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
      adults: z.number().int().min(1).max(9),
    }),
    response: z.object({
      status: z.enum(["ativacao", "ok", "vazio", "limite", "erro"]),
      consultedAt: z.string().nullable(),
      offers: z.array(
        z.object({
          tag: z.string(),
          airline: z.string(),
          airlineIata: z.string(),
          price: z.number(),
          currency: z.string(),
          outDepart: z.string(),
          outArrive: z.string(),
          outStops: z.number(),
          backDepart: z.string(),
          backArrive: z.string(),
          backStops: z.number(),
          buyUrl: z.string().nullable(),
        }),
      ),
    }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const empty = { consultedAt: null, offers: [] as never[] };
      const key = await getSetting(db, "apikey_duffel");
      if (!key) return { status: "ativacao" as const, ...empty };
      const from = args.fromIata.toUpperCase();
      const to = args.toIata.toUpperCase();
      const cacheKey = `duffel_cache_${from}_${to}_${args.depart}_${args.ret}_${args.adults}`;
      const cachedRaw = await getSetting(db, cacheKey);
      if (cachedRaw) {
        try {
          const cached = JSON.parse(cachedRaw) as { at: number; payload: unknown };
          if (Date.now() - cached.at < 6 * 60 * 60 * 1000) {
            return cached.payload as never;
          }
        } catch {
          // cache ilegível: consulta de novo abaixo
        }
      }
      // Teto diário de consultas novas (custo mínimo e previsível).
      const today = new Date().toISOString().slice(0, 10);
      const counterKey = `duffel_count_${today}`;
      const count = Number((await getSetting(db, counterKey)) ?? "0") || 0;
      if (count >= 200) return { status: "limite" as const, ...empty };
      await setSetting(db, counterKey, String(count + 1));
      let data: {
        offers?: Array<{
          total_amount?: string;
          total_currency?: string;
          owner?: { name?: string; iata_code?: string };
          slices?: Array<{
            segments?: Array<{ departing_at?: string; arriving_at?: string }>;
          }>;
        }>;
      };
      try {
        const res = await fetch(
          "https://api.duffel.com/air/offer_requests?return_offers=true&supplier_timeout=15000",
          {
            method: "POST",
            headers: {
              Authorization: `Bearer ${key}`,
              "Duffel-Version": "v2",
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              data: {
                slices: [
                  { origin: from, destination: to, departure_date: args.depart },
                  { origin: to, destination: from, departure_date: args.ret },
                ],
                passengers: Array.from({ length: args.adults }, () => ({ type: "adult" })),
                cabin_class: "economy",
              },
            }),
          },
        );
        if (!res.ok) return { status: "erro" as const, ...empty };
        data = ((await res.json()) as { data?: typeof data }).data ?? {};
      } catch {
        return { status: "erro" as const, ...empty };
      }
      const buyByIata: Record<string, string> = {
        LA: "https://www.latamairlines.com/br/pt",
        JJ: "https://www.latamairlines.com/br/pt",
        G3: "https://www.voegol.com.br",
        AD: "https://www.voeazul.com.br",
      };
      const parsed = (data.offers ?? [])
        .map((o) => {
          const out = o.slices?.[0]?.segments ?? [];
          const back = o.slices?.[1]?.segments ?? [];
          const price = Number(o.total_amount ?? "0");
          if (!price || out.length === 0 || back.length === 0) return null;
          const mins = (segs: typeof out) =>
            (Date.parse(segs[segs.length - 1]?.arriving_at ?? "") -
              Date.parse(segs[0]?.departing_at ?? "")) /
            60000;
          return {
            airline: o.owner?.name ?? "Companhia aérea",
            airlineIata: o.owner?.iata_code ?? "",
            price,
            currency: o.total_currency ?? "BRL",
            outDepart: out[0]?.departing_at ?? "",
            outArrive: out[out.length - 1]?.arriving_at ?? "",
            outStops: out.length - 1,
            backDepart: back[0]?.departing_at ?? "",
            backArrive: back[back.length - 1]?.arriving_at ?? "",
            backStops: back.length - 1,
            totalMins: mins(out) + mins(back),
            buyUrl: buyByIata[o.owner?.iata_code ?? ""] ?? null,
          };
        })
        .filter((o): o is NonNullable<typeof o> => o !== null);
      if (parsed.length === 0) return { status: "vazio" as const, ...empty };
      const cheapest = [...parsed].sort((a, b) => a.price - b.price)[0] as (typeof parsed)[number];
      const fastest = [...parsed].sort((a, b) => a.totalMins - b.totalMins)[0] as (typeof parsed)[number];
      const direct = parsed
        .filter((o) => o.outStops === 0 && o.backStops === 0)
        .sort((a, b) => a.price - b.price)[0];
      const picks: { tag: string; offer: (typeof parsed)[number] }[] = [
        { tag: "Mais barato", offer: cheapest },
      ];
      if (fastest !== cheapest) picks.push({ tag: "Mais rápido", offer: fastest });
      if (direct && direct !== cheapest && direct !== fastest)
        picks.push({ tag: "Direto", offer: direct });
      const payload = {
        status: "ok" as const,
        consultedAt: new Date().toISOString(),
        offers: picks.map(({ tag, offer }) => {
          const { totalMins: _totalMins, ...rest } = offer;
          return { tag, ...rest };
        }),
      };
      await setSetting(db, cacheKey, JSON.stringify({ at: Date.now(), payload }));
      return payload;
    },
  }),

  ownerSaveApiKeys: defineAction({
    description:
      "Owner-only: stores API keys (Mapbox, Google Places, Duffel) in the server settings so actions can use them; the keys are never returned to any client. The response carries only which keys are now configured (presence), so the Owner Area can show the updated status immediately.",
    request: z.object({
      token: z.string().max(200),
      mapbox: z.string().max(400).optional().default(""),
      googlePlaces: z.string().max(400).optional().default(""),
      duffel: z.string().max(400).optional().default(""),
    }),
    response: z.object({
      ok: z.boolean(),
      error: z.string().nullable(),
      apiKeys: z.object({ mapbox: z.boolean(), googlePlaces: z.boolean(), duffel: z.boolean() }),
    }),
    async handler(ctx, args) {
      const noneConfigured = { mapbox: false, googlePlaces: false, duffel: false };
      if (!(await isOwner(ctx, args.token))) {
        return { ok: false, error: "Sessão do proprietário inválida. Entre de novo para salvar as chaves.", apiKeys: noneConfigured };
      }
      const db = ctx.db<typeof schema>();
      const pairs: [string, string][] = [
        ["apikey_mapbox", args.mapbox],
        ["apikey_google_places", args.googlePlaces],
        ["apikey_duffel", args.duffel],
      ];
      for (const [key, value] of pairs) {
        if (value.trim()) await setSetting(db, key, value.trim());
      }
      ctx.invalidateQueries();
      return {
        ok: true,
        error: null,
        apiKeys: {
          mapbox: (await getSetting(db, "apikey_mapbox")) !== null,
          googlePlaces: (await getSetting(db, "apikey_google_places")) !== null,
          duffel: (await getSetting(db, "apikey_duffel")) !== null,
        },
      };
    },
  }),

  refreshPrices: defineAction({
    description:
      "Starts the weekly price refresh: a background task re-researches current flight prices and hotel rates for every destination and saves them through savePriceRefresh; failed lookups keep the stored snapshot.",
    request: z.object({}),
    response: z.object({ status: refreshStatusSchema }),
    async handler(ctx) {
      const db = ctx.db<typeof schema>();
      const dests = await db.select().from(schema.destinations);
      const list = dests
        .map((d) => `- ${d.id}: ${d.name} (diária média atual de referência: ${d.hotelDia ?? "sem valor"})`)
        .join("\n");
      const status = await startBackgroundRefresh(ctx, PRICE_REFRESH, {
        label: "preços",
        expectsAction: "savePriceRefresh",
        message:
          `Atualize os preços de referência do app Axis Viaje (versão com servidor). ` +
          `Para CADA destino da lista abaixo, pesquise na web (Decolar, KAYAK, Google Flights e sites/agregadores de hotéis) o menor preço atual de voo ida e volta saindo de Fortaleza (CE) e a diária média atual de hospedagem, e ao final chame a ação savePriceRefresh com um item por destino contendo: destId, flightPrice (número em R$, ou null se não encontrar nada confiável), flightAirline, flightStops, flightDurationH, hotelNight (diária média em R$, ou null), hotelNightAlta (diária média de ALTA TEMPORADA em R$, SOMENTE quando a fonte oficial publicar as duas tabelas, dias comuns e alta — nunca estime o valor de alta por multiplicador; ou null), hotelNightAltaNote (fonte e data da referência de alta, ou null), note (fonte e data da consulta, ex.: "Decolar, consulta em DD/MM/AAAA"). ` +
          `Não invente preços: se não encontrar um valor confiável para um destino, envie null nos campos dele. Destinos:\n${list}`,
      });
      return { status };
    },
  }),

  ownerRefreshPlacesRatings: defineAction({
    description:
      "Owner-only: recollects reputations from Google Places (single source of rating + review count + price level, R1 of the 12/12/2026 score correction) in batches, using the Places key already saved in the owner settings. The target selects the catalog: 'estabelecimentos' (default) recollects restaurants/establishments; 'hospedagens' recollects hotels/pousadas, writing the Places rating converted to the hotels' 0–10 scale (rating × 2). Matches by house name + destination name; unmatched or ambiguous houses are recorded as owner pendencies instead of being guessed. Idempotent: without force it processes houses in a per-target cycle — houses not yet collected from Google Places and not yet attempted in the current cycle (failed houses are kept in a stored attempted registry and are NOT re-selected within the cycle, so the queue always advances); 'remaining' counts only houses not yet attempted, and when none are left the response reports cycleComplete and clears the registry so the next run starts a fresh cycle. With force it re-reads every house, paginated by a stored cursor (one cursor per target), and clears the attempted registry.",
    request: z.object({
      token: z.string().min(1).max(200),
      limit: z.number().int().min(1).max(50).optional().default(25),
      force: z.boolean().optional().default(false),
      target: z.enum(["estabelecimentos", "hospedagens"]).optional().default("estabelecimentos"),
    }),
    response: z.object({
      ok: z.boolean(),
      error: z.string().nullable(),
      keyConfigured: z.boolean(),
      processed: z.number(),
      updated: z.number(),
      notFound: z.number(),
      ambiguous: z.number(),
      noRating: z.number(),
      remaining: z.number(),
      cycleComplete: z.boolean(),
    }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const zero = {
        processed: 0,
        updated: 0,
        notFound: 0,
        ambiguous: 0,
        noRating: 0,
        remaining: 0,
        cycleComplete: false,
      };
      if (!(await isOwner(ctx, args.token)))
        return { ok: false, error: "Acesso restrito ao proprietário.", keyConfigured: false, ...zero };
      const key = (await getSetting(db, "apikey_google_places")) ?? "";
      if (!key) {
        const total =
          args.target === "hospedagens"
            ? await db.select({ id: schema.hotels.id }).from(schema.hotels)
            : await db.select({ id: schema.establishments.id }).from(schema.establishments);
        return {
          ok: false,
          error: "A chave do Google Places ainda não está salva nas configurações do proprietário.",
          keyConfigured: false,
          ...zero,
          remaining: total.length,
        };
      }
      if (args.target === "hospedagens") {
        const res = await recollectHotelsPlaces(db, key, args.limit, args.force);
        if (res.ok) ctx.invalidateQueries();
        return res;
      }
      const dests = await db.select().from(schema.destinations);
      const destName = new Map(dests.map((d) => [d.id, d.name]));
      const all = (await db.select().from(schema.establishments)).sort((a, b) => a.id - b.id);
      const isCollected = (e: (typeof all)[number]) => (e.fonteNota ?? "").startsWith("Google Places");
      const attemptedKey = PLACES_ATTEMPTED_KEYS.estabelecimentos;
      // No modo force, quem pagina é o cursor e o registro de tentativas
      // do ciclo é limpo ao usar a ação; no modo normal, o registro é a
      // memória do ciclo (fichas que falharam não voltam nele).
      const attempted = args.force ? new Set<number>() : await placesAttemptedIds(db, attemptedKey);
      if (args.force) await clearPlacesAttemptedIds(db, attemptedKey);
      let candidates: typeof all;
      if (args.force) {
        const cursor = Number((await getSetting(db, "places_ratings_cursor")) ?? "0") || 0;
        const start = all.findIndex((e) => e.id > cursor);
        candidates = start === -1 ? [] : all.slice(start, start + args.limit);
        if (candidates.length === 0 && all.length > 0) {
          // End of the table reached: wrap around to the beginning.
          candidates = all.slice(0, args.limit);
          await setSetting(db, "places_ratings_cursor", "0");
        } else if (candidates.length > 0) {
          await setSetting(db, "places_ratings_cursor", String(candidates[candidates.length - 1]!.id));
        }
      } else {
        const pool = all.filter((e) => !isCollected(e) && !attempted.has(e.id));
        if (pool.length === 0) {
          // Ciclo completo: toda ficha ou já foi recolhida ou já foi
          // tentada neste ciclo. Limpa o registro para a próxima execução
          // começar um ciclo novo (e tentar as falhas outra vez).
          if (attempted.size > 0) await clearPlacesAttemptedIds(db, attemptedKey);
          ctx.invalidateQueries();
          return {
            ok: true,
            error: null,
            keyConfigured: true,
            processed: 0,
            updated: 0,
            notFound: 0,
            ambiguous: 0,
            noRating: 0,
            remaining: 0,
            cycleComplete: true,
          };
        }
        candidates = pool.slice(0, args.limit);
      }
      const markAttempted = async (id: number): Promise<void> => {
        if (args.force) return;
        attempted.add(id);
        await savePlacesAttemptedIds(db, attemptedKey, attempted);
      };
      const fonte = `Google Places (consulta em ${new Date().toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo" })})`;
      let processed = 0;
      let updated = 0;
      let notFound = 0;
      let ambiguous = 0;
      let noRating = 0;
      for (const e of candidates) {
        processed += 1;
        let place: PlacesPlace | null = null;
        if (e.placesId) place = await placesDetails(key, e.placesId);
        if (!place) {
          const city = destName.get(e.destId) ?? "";
          const results = await placesTextSearch(key, `${e.name} ${city}`.trim());
          if (results === null) {
            return {
              ok: false,
              error:
                "O Google Places recusou as chamadas (chave inválida, API não habilitada ou cota esgotada). Confira a chave salva e tente de novo.",
              keyConfigured: true,
              processed,
              updated,
              notFound,
              ambiguous,
              noRating,
              remaining: all.filter((x) => !isCollected(x) && !attempted.has(x.id)).length,
              cycleComplete: false,
            };
          }
          const matches = results.filter((p) => placesNameMatch(e.name, p.displayName?.text ?? ""));
          if (matches.length === 0) {
            notFound += 1;
            await recordPlacesPendency(
              db,
              `Recoleta Google Places: "${e.name}" (${destName.get(e.destId) ?? e.destId}) não foi encontrado no Places — conferir nome/endereço da ficha ou cadastrar manualmente.`,
            );
            await markAttempted(e.id);
            continue;
          }
          if (matches.length > 1) {
            ambiguous += 1;
            await recordPlacesPendency(
              db,
              `Recoleta Google Places: "${e.name}" (${destName.get(e.destId) ?? e.destId}) retornou ${matches.length} resultados compatíveis — casamento ambíguo, nada foi gravado; conferir manualmente.`,
            );
            await markAttempted(e.id);
            continue;
          }
          place = matches[0]!;
        }
        const priceLevel =
          place.priceLevel && PLACES_PRICE_LEVEL[place.priceLevel] !== undefined
            ? PLACES_PRICE_LEVEL[place.priceLevel]!
            : null;
        if (typeof place.rating !== "number" || typeof place.userRatingCount !== "number") {
          // Found, but Places publishes no rating for it: keep the place id
          // and the price level, and say so in the pendencies — "no rating
          // published" is different from "not collected" (R7).
          noRating += 1;
          await db
            .update(schema.establishments)
            .set({ placesId: place.id ?? e.placesId, priceLevel: priceLevel ?? e.priceLevel })
            .where(eq(schema.establishments.id, e.id));
          await recordPlacesPendency(
            db,
            `Recoleta Google Places: "${e.name}" (${destName.get(e.destId) ?? e.destId}) foi localizado, mas o Places não publica nota/avaliações para ele — a casa segue "em coleta".`,
          );
          await markAttempted(e.id);
          continue;
        }
        await db
          .update(schema.establishments)
          .set({
            rExt: place.rating,
            nAval: place.userRatingCount,
            fonteNota: fonte,
            placesId: place.id ?? e.placesId,
            priceLevel: priceLevel ?? e.priceLevel,
          })
          .where(eq(schema.establishments.id, e.id));
        updated += 1;
        await markAttempted(e.id);
        await new Promise((r) => setTimeout(r, 60));
      }
      const after = await db
        .select({ id: schema.establishments.id, fonteNota: schema.establishments.fonteNota })
        .from(schema.establishments);
      const remaining = after.filter(
        (x) => !(x.fonteNota ?? "").startsWith("Google Places") && !attempted.has(x.id),
      ).length;
      let cycleComplete = false;
      if (!args.force && remaining === 0) {
        // O lote esvaziou a fila de não-tentadas: o ciclo se encerra e o
        // registro de tentativas é limpo para a próxima execução começar
        // um ciclo novo.
        cycleComplete = true;
        await clearPlacesAttemptedIds(db, attemptedKey);
      }
      ctx.invalidateQueries();
      return { ok: true, error: null, keyConfigured: true, processed, updated, notFound, ambiguous, noRating, remaining, cycleComplete };
    },
  }),

  savePriceRefresh: defineAction({
    description:
      "Saves the results of the weekly price research task into the destination catalog (flight snapshot and average nightly rate, plus the high-season nightly reference — hotelNightAlta/hotelNightAltaNote — when the research sends one), keeping stored values wherever the research found nothing.",
    request: z.object({
      updates: z
        .array(
          z.object({
            destId: z.string().max(20),
            flightPrice: z.number().positive().max(1000000).nullable(),
            flightAirline: z.string().max(60).nullable(),
            flightStops: z.number().int().min(0).max(5).nullable(),
            flightDurationH: z.number().positive().max(60).nullable(),
            hotelNight: z.number().positive().max(100000).nullable(),
            // Referência dupla (19/12/2026): a diária de ALTA TEMPORADA e
            // a sua fonte/data. Opcionais no item (chamadas antigas, sem
            // os campos, seguem válidas) e com a mesma semântica dos
            // demais: null/ausente = mantém o valor gravado.
            hotelNightAlta: z.number().positive().max(100000).nullable().optional(),
            hotelNightAltaNote: z.string().max(300).nullable().optional(),
            note: z.string().max(300).nullable(),
          }),
        )
        .max(30),
    }),
    response: z.object({ saved: z.number() }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const known = new Set((await db.select().from(schema.destinations)).map((d) => d.id));
      const updates = args.updates.filter((u) => known.has(u.destId));
      let saved = 0;
      const status = await finishBackgroundRefresh(ctx, PRICE_REFRESH, {
        data: updates,
        label: "preços",
        isEmpty: (data) => data.length === 0,
        save: async (data) => {
          for (const u of data) {
            const rows = await db.select().from(schema.destinations).where(eq(schema.destinations.id, u.destId));
            const row = rows[0];
            if (!row) continue;
            const patch: Partial<typeof schema.destinations.$inferInsert> = {};
            if (u.hotelNight !== null) patch.hotelDia = u.hotelNight;
            if (u.hotelNightAlta != null) patch.hotelDiaAlta = u.hotelNightAlta;
            if (u.hotelNightAltaNote != null) patch.hotelDiaAltaNote = u.hotelNightAltaNote;
            if (u.flightPrice !== null) {
              const parsedSnap: unknown = row.snapJson ? JSON.parse(row.snapJson) : null;
              const snap = (parsedSnap !== null && typeof parsedSnap === "object"
                ? parsedSnap
                : { preco: 0, cia: "", esc: 0, dur: 0, idaTxt: "", voltaTxt: "" }) as { preco: number; cia: string; esc: number; dur: number; idaTxt: string; voltaTxt: string };
              snap.preco = u.flightPrice;
              if (u.flightAirline) snap.cia = u.flightAirline;
              if (u.flightStops !== null) snap.esc = u.flightStops;
              if (u.flightDurationH !== null) snap.dur = u.flightDurationH;
              patch.snapJson = JSON.stringify(snap);
            }
            if (Object.keys(patch).length > 0) {
              await db.update(schema.destinations).set(patch).where(eq(schema.destinations.id, u.destId));
              saved += 1;
            }
          }
        },
      });
      void status;
      ctx.invalidateQueries();
      return { saved };
    },
  }),

  ownerExportRailway: defineAction({
    description:
      "Owner-only: generates the Railway migration package from the live database — a PostgreSQL script (schema + every destination, hotel, establishment, tour, menu item, saved itinerary, client account, search, option request and reservation record) plus a JSON backup of the same data, ready to import into the Railway PostgreSQL database for axis-viaje.com.br.",
    request: z.object({ token: z.string().max(200) }),
    response: z.object({
      ok: z.boolean(),
      error: z.string().nullable(),
      exportedAt: z.string().nullable(),
      counts: z.object({
        destinations: z.number(),
        hotels: z.number(),
        establishments: z.number(),
        clients: z.number(),
        searches: z.number(),
        optionRequests: z.number(),
        reservationRecords: z.number(),
        tours: z.number(),
        menuItems: z.number(),
        itineraries: z.number(),
        accesses: z.number(),
      }),
      postgresSql: z.string(),
      dataJson: z.string(),
    }),
    async handler(ctx, args) {
      const empty = {
        ok: false,
        error: "Sessão do proprietário inválida. Entre de novo.",
        exportedAt: null,
        counts: { destinations: 0, hotels: 0, establishments: 0, clients: 0, searches: 0, optionRequests: 0, reservationRecords: 0, tours: 0, menuItems: 0, itineraries: 0, accesses: 0 },
        postgresSql: "",
        dataJson: "",
      };
      if (!(await isOwner(ctx, args.token))) return empty;
      const db = ctx.db<typeof schema>();
      const [destinations, hotels, establishments, clients, searches, optionRequests, reservationRecords, tours, menuItems, itineraries, accesses, ownerHash] =
        await Promise.all([
          db.select().from(schema.destinations),
          db.select().from(schema.hotels),
          db.select().from(schema.establishments),
          db.select().from(schema.clients),
          db.select().from(schema.searches),
          db.select().from(schema.optionRequests),
          db.select().from(schema.reservationRecords),
          db.select().from(schema.tours),
          db.select().from(schema.menuItems),
          db.select().from(schema.itineraries),
          db.select().from(schema.accesses),
          getSetting(db, "owner_hash"),
        ]);

      const s = (v: string | null | undefined): string =>
        v === null || v === undefined ? "NULL" : `'${v.replace(/'/g, "''")}'`;
      const n = (v: number | null | undefined): string =>
        v === null || v === undefined || Number.isNaN(v) ? "NULL" : String(v);
      const t = (v: Date): string => `'${v.toISOString()}'`;

      const lines: string[] = [
        "-- Axis Viaje — pacote de migração para o Railway (PostgreSQL)",
        `-- Gerado em ${new Date().toISOString()} a partir do banco atual do app.`,
        "-- Como usar: no Railway, abra o serviço PostgreSQL → aba Data/Query (ou conecte com psql usando a DATABASE_URL pública) e execute este arquivo inteiro, uma única vez, ANTES do primeiro deploy do app.",
        "-- Sessões de login não são migradas (cada cliente entra de novo com e-mail e senha, que são preservados).",
        "-- Chaves de API não são exportadas: depois do deploy, cole-as de novo na Área do Proprietário.",
        "",
        "BEGIN;",
        "",
        "CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT NOT NULL);",
        "CREATE TABLE IF NOT EXISTS clients (id SERIAL PRIMARY KEY, code TEXT NOT NULL, name TEXT NOT NULL, email TEXT NOT NULL UNIQUE, whatsapp TEXT NOT NULL, home_city TEXT NOT NULL, motivation TEXT NOT NULL, profile TEXT NOT NULL, password_hash TEXT NOT NULL, created_at TIMESTAMPTZ NOT NULL);",
        "CREATE TABLE IF NOT EXISTS sessions (token TEXT PRIMARY KEY, client_id INTEGER NOT NULL, created_at TIMESTAMPTZ NOT NULL, expires_at TIMESTAMPTZ, last_seen_at TIMESTAMPTZ);",
        "CREATE TABLE IF NOT EXISTS destinations (id TEXT PRIMARY KEY, name TEXT NOT NULL, micro TEXT NOT NULL, lat DOUBLE PRECISION NOT NULL, lon DOUBLE PRECISION NOT NULL, hotel_dia DOUBLE PRECISION, alim_dia DOUBLE PRECISION, taxa_fixa DOUBLE PRECISION NOT NULL DEFAULT 0, taxa_dia DOUBLE PRECISION NOT NULL DEFAULT 0, taxa_unica DOUBLE PRECISION NOT NULL DEFAULT 0, voo_base DOUBLE PRECISION, voo_km DOUBLE PRECISION, road_json TEXT, pop DOUBLE PRECISION, desloc DOUBLE PRECISION, nota DOUBLE PRECISION, fit_json TEXT, snap_json TEXT, snap_fr DOUBLE PRECISION, snap_hrec DOUBLE PRECISION, snap_note TEXT, transfer_h DOUBLE PRECISION NOT NULL DEFAULT 0, busca TEXT, img TEXT, alt TEXT, media_json TEXT, hotel_dia_alta DOUBLE PRECISION, hotel_dia_alta_note TEXT);",
        "CREATE TABLE IF NOT EXISTS hotels (id SERIAL PRIMARY KEY, dest_id TEXT NOT NULL, name TEXT NOT NULL, tipo TEXT, diaria DOUBLE PRECISION, nota DOUBLE PRECISION, aval INTEGER, fonte_nota TEXT, voucher TEXT, apelidos TEXT, site TEXT, reserva TEXT, tel TEXT, whats TEXT, whats_msg TEXT, email TEXT, agoda TEXT, endereco TEXT, lat DOUBLE PRECISION, lon DOUBLE PRECISION, pq TEXT, media_json TEXT);",
        "CREATE TABLE IF NOT EXISTS establishments (id SERIAL PRIMARY KEY, dest_id TEXT NOT NULL, name TEXT NOT NULL, tipo TEXT, r_ext DOUBLE PRECISION, n_aval INTEGER, fonte_nota TEXT, ticket DOUBLE PRECISION, parceiro INTEGER NOT NULL DEFAULT 0, voucher TEXT, fluxo DOUBLE PRECISION, pq TEXT, site TEXT, whats TEXT, tel TEXT, email TEXT, endereco TEXT, lat DOUBLE PRECISION, lon DOUBLE PRECISION, cardapio_fonte TEXT, cardapio_url TEXT, media_json TEXT);",
        "CREATE TABLE IF NOT EXISTS tours (id SERIAL PRIMARY KEY, dest_id TEXT NOT NULL, name TEXT NOT NULL, tipo TEXT, descricao TEXT, preco DOUBLE PRECISION, preco_tipo TEXT NOT NULL DEFAULT 'pessoa', duracao TEXT, horario_saida TEXT, inclui TEXT, operadora TEXT, site TEXT, whats TEXT, tel TEXT, email TEXT, voucher TEXT, parceiro INTEGER NOT NULL DEFAULT 0, r_ext DOUBLE PRECISION, n_aval INTEGER, fonte_nota TEXT, fluxo DOUBLE PRECISION, pq TEXT, fonte TEXT, fonte_url TEXT, media_json TEXT, ativo INTEGER NOT NULL DEFAULT 1);",
        "CREATE TABLE IF NOT EXISTS menu_items (id SERIAL PRIMARY KEY, establishment_id INTEGER NOT NULL, nome TEXT NOT NULL, descricao TEXT, preco DOUBLE PRECISION, categoria TEXT, ordem INTEGER NOT NULL DEFAULT 0);",
        "CREATE TABLE IF NOT EXISTS itineraries (id SERIAL PRIMARY KEY, code TEXT NOT NULL, client_id INTEGER, client_name TEXT, dest_id TEXT NOT NULL, dest_name TEXT NOT NULL, nights INTEGER NOT NULL, motivation TEXT NOT NULL, profile TEXT NOT NULL, teto DOUBLE PRECISION NOT NULL, total_estimado DOUBLE PRECISION, items_json TEXT NOT NULL, created_at TIMESTAMPTZ NOT NULL);",
        "CREATE TABLE IF NOT EXISTS searches (id SERIAL PRIMARY KEY, client_id INTEGER, client_name TEXT, origin_label TEXT NOT NULL, macro TEXT NOT NULL, micro_text TEXT, teto DOUBLE PRECISION NOT NULL, diarias INTEGER NOT NULL, motivation TEXT NOT NULL, profile TEXT NOT NULL, transport TEXT NOT NULL, best_dest_id TEXT, best_score DOUBLE PRECISION, best_verdict TEXT, created_at TIMESTAMPTZ NOT NULL);",
        "CREATE TABLE IF NOT EXISTS option_requests (id SERIAL PRIMARY KEY, code TEXT NOT NULL, client_id INTEGER, client_name TEXT, dest_id TEXT NOT NULL, dest_name TEXT NOT NULL, profile TEXT NOT NULL, note TEXT, created_at TIMESTAMPTZ NOT NULL);",
        "CREATE TABLE IF NOT EXISTS accesses (id SERIAL PRIMARY KEY, created_at TIMESTAMPTZ NOT NULL);",
        "CREATE TABLE IF NOT EXISTS reservation_records (id SERIAL PRIMARY KEY, code TEXT NOT NULL, client_id INTEGER, client_name TEXT, client_whats TEXT, kind TEXT NOT NULL DEFAULT 'hospedagem', hotel_id INTEGER, tour_id INTEGER, establishment_id INTEGER, hotel_name TEXT NOT NULL, dest_id TEXT, channel TEXT NOT NULL, checkin TEXT, checkout TEXT, event_date TEXT, event_time TEXT, people INTEGER, diaria DOUBLE PRECISION, nights INTEGER, total DOUBLE PRECISION, commission_pct DOUBLE PRECISION NOT NULL DEFAULT 9, commission_value DOUBLE PRECISION, voucher_code TEXT, status TEXT NOT NULL DEFAULT 'indicado', created_at TIMESTAMPTZ NOT NULL);",
        "",
      ];
      if (ownerHash) {
        lines.push(
          `INSERT INTO settings (key, value) VALUES ('owner_hash', ${s(ownerHash)}) ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;`,
        );
      }
      for (const d of destinations) {
        lines.push(
          `INSERT INTO destinations (id, name, micro, lat, lon, hotel_dia, alim_dia, taxa_fixa, taxa_dia, taxa_unica, voo_base, voo_km, road_json, pop, desloc, nota, fit_json, snap_json, snap_fr, snap_hrec, snap_note, transfer_h, busca, img, alt, media_json, hotel_dia_alta, hotel_dia_alta_note) VALUES (${s(d.id)}, ${s(d.name)}, ${s(d.micro)}, ${n(d.lat)}, ${n(d.lon)}, ${n(d.hotelDia)}, ${n(d.alimDia)}, ${n(d.taxaFixa)}, ${n(d.taxaDia)}, ${n(d.taxaUnica)}, ${n(d.vooBase)}, ${n(d.vooKm)}, ${s(d.roadJson)}, ${n(d.pop)}, ${n(d.desloc)}, ${n(d.nota)}, ${s(d.fitJson)}, ${s(d.snapJson)}, ${n(d.snapFr)}, ${n(d.snapHrec)}, ${s(d.snapNote)}, ${n(d.transferH)}, ${s(d.busca)}, ${s(d.img)}, ${s(d.alt)}, ${s(d.mediaJson)}, ${n(d.hotelDiaAlta)}, ${s(d.hotelDiaAltaNote)}) ON CONFLICT (id) DO NOTHING;`,
        );
      }
      for (const h of hotels) {
        lines.push(
          `INSERT INTO hotels (id, dest_id, name, tipo, diaria, nota, aval, fonte_nota, voucher, apelidos, site, reserva, tel, whats, whats_msg, email, agoda, endereco, lat, lon, pq, media_json) VALUES (${n(h.id)}, ${s(h.destId)}, ${s(h.name)}, ${s(h.tipo)}, ${n(h.diaria)}, ${n(h.nota)}, ${n(h.aval)}, ${s(h.fonteNota)}, ${s(h.voucher)}, ${s(h.apelidos)}, ${s(h.site)}, ${s(h.reserva)}, ${s(h.tel)}, ${s(h.whats)}, ${s(h.whatsMsg)}, ${s(h.email)}, ${s(h.agoda)}, ${s(h.endereco)}, ${n(h.lat)}, ${n(h.lon)}, ${s(h.pq)}, ${s(h.mediaJson)});`,
        );
      }
      for (const e of establishments) {
        lines.push(
          `INSERT INTO establishments (id, dest_id, name, tipo, r_ext, n_aval, fonte_nota, ticket, parceiro, voucher, fluxo, pq, site, whats, tel, email, endereco, lat, lon, cardapio_fonte, cardapio_url, media_json) VALUES (${n(e.id)}, ${s(e.destId)}, ${s(e.name)}, ${s(e.tipo)}, ${n(e.rExt)}, ${n(e.nAval)}, ${s(e.fonteNota)}, ${n(e.ticket)}, ${n(e.parceiro)}, ${s(e.voucher)}, ${n(e.fluxo)}, ${s(e.pq)}, ${s(e.site)}, ${s(e.whats)}, ${s(e.tel)}, ${s(e.email)}, ${s(e.endereco)}, ${n(e.lat)}, ${n(e.lon)}, ${s(e.cardapioFonte)}, ${s(e.cardapioUrl)}, ${s(e.mediaJson)});`,
        );
      }
      for (const c of clients) {
        lines.push(
          `INSERT INTO clients (id, code, name, email, whatsapp, home_city, motivation, profile, password_hash, created_at) VALUES (${n(c.id)}, ${s(c.code)}, ${s(c.name)}, ${s(c.email)}, ${s(c.whatsapp)}, ${s(c.homeCity)}, ${s(c.motivation)}, ${s(c.profile)}, ${s(c.passwordHash)}, ${t(c.createdAt)}) ON CONFLICT (email) DO NOTHING;`,
        );
      }
      for (const x of searches) {
        lines.push(
          `INSERT INTO searches (id, client_id, client_name, origin_label, macro, micro_text, teto, diarias, motivation, profile, transport, best_dest_id, best_score, best_verdict, created_at) VALUES (${n(x.id)}, ${n(x.clientId)}, ${s(x.clientName)}, ${s(x.originLabel)}, ${s(x.macro)}, ${s(x.microText)}, ${n(x.teto)}, ${n(x.diarias)}, ${s(x.motivation)}, ${s(x.profile)}, ${s(x.transport)}, ${s(x.bestDestId)}, ${n(x.bestScore)}, ${s(x.bestVerdict)}, ${t(x.createdAt)});`,
        );
      }
      for (const r of optionRequests) {
        lines.push(
          `INSERT INTO option_requests (id, code, client_id, client_name, dest_id, dest_name, profile, note, created_at) VALUES (${n(r.id)}, ${s(r.code)}, ${n(r.clientId)}, ${s(r.clientName)}, ${s(r.destId)}, ${s(r.destName)}, ${s(r.profile)}, ${s(r.note)}, ${t(r.createdAt)});`,
        );
      }
      for (const r of reservationRecords) {
        lines.push(
          `INSERT INTO reservation_records (id, code, client_id, client_name, client_whats, kind, hotel_id, tour_id, establishment_id, hotel_name, dest_id, channel, checkin, checkout, event_date, event_time, people, diaria, nights, total, commission_pct, commission_value, voucher_code, status, created_at) VALUES (${n(r.id)}, ${s(r.code)}, ${n(r.clientId)}, ${s(r.clientName)}, ${s(r.clientWhats)}, ${s(r.kind)}, ${n(r.hotelId)}, ${n(r.tourId)}, ${n(r.establishmentId)}, ${s(r.hotelName)}, ${s(r.destId)}, ${s(r.channel)}, ${s(r.checkin)}, ${s(r.checkout)}, ${s(r.eventDate)}, ${s(r.eventTime)}, ${n(r.people)}, ${n(r.diaria)}, ${n(r.nights)}, ${n(r.total)}, ${n(r.commissionPct)}, ${n(r.commissionValue)}, ${s(r.voucherCode)}, ${s(r.status)}, ${t(r.createdAt)});`,
        );
      }
      for (const x of tours) {
        lines.push(
          `INSERT INTO tours (id, dest_id, name, tipo, descricao, preco, preco_tipo, duracao, horario_saida, inclui, operadora, site, whats, tel, email, voucher, parceiro, r_ext, n_aval, fonte_nota, fluxo, pq, fonte, fonte_url, media_json, ativo) VALUES (${n(x.id)}, ${s(x.destId)}, ${s(x.name)}, ${s(x.tipo)}, ${s(x.descricao)}, ${n(x.preco)}, ${s(x.precoTipo)}, ${s(x.duracao)}, ${s(x.horarioSaida)}, ${s(x.inclui)}, ${s(x.operadora)}, ${s(x.site)}, ${s(x.whats)}, ${s(x.tel)}, ${s(x.email)}, ${s(x.voucher)}, ${n(x.parceiro)}, ${n(x.rExt)}, ${n(x.nAval)}, ${s(x.fonteNota)}, ${n(x.fluxo)}, ${s(x.pq)}, ${s(x.fonte)}, ${s(x.fonteUrl)}, ${s(x.mediaJson)}, ${n(x.ativo)});`,
        );
      }
      for (const m of menuItems) {
        lines.push(
          `INSERT INTO menu_items (id, establishment_id, nome, descricao, preco, categoria, ordem) VALUES (${n(m.id)}, ${n(m.establishmentId)}, ${s(m.nome)}, ${s(m.descricao)}, ${n(m.preco)}, ${s(m.categoria)}, ${n(m.ordem)});`,
        );
      }
      for (const i of itineraries) {
        lines.push(
          `INSERT INTO itineraries (id, code, client_id, client_name, dest_id, dest_name, nights, motivation, profile, teto, total_estimado, items_json, created_at) VALUES (${n(i.id)}, ${s(i.code)}, ${n(i.clientId)}, ${s(i.clientName)}, ${s(i.destId)}, ${s(i.destName)}, ${n(i.nights)}, ${s(i.motivation)}, ${s(i.profile)}, ${n(i.teto)}, ${n(i.totalEstimado)}, ${s(i.itemsJson)}, ${t(i.createdAt)});`,
        );
      }
      for (const a of accesses) {
        lines.push(`INSERT INTO accesses (id, created_at) VALUES (${n(a.id)}, ${t(a.createdAt)});`);
      }
      lines.push(
        "",
        "SELECT setval(pg_get_serial_sequence('accesses','id'), COALESCE((SELECT MAX(id) FROM accesses), 1));",
        "SELECT setval(pg_get_serial_sequence('clients','id'), COALESCE((SELECT MAX(id) FROM clients), 1));",
        "SELECT setval(pg_get_serial_sequence('hotels','id'), COALESCE((SELECT MAX(id) FROM hotels), 1));",
        "SELECT setval(pg_get_serial_sequence('establishments','id'), COALESCE((SELECT MAX(id) FROM establishments), 1));",
        "SELECT setval(pg_get_serial_sequence('searches','id'), COALESCE((SELECT MAX(id) FROM searches), 1));",
        "SELECT setval(pg_get_serial_sequence('option_requests','id'), COALESCE((SELECT MAX(id) FROM option_requests), 1));",
        "SELECT setval(pg_get_serial_sequence('reservation_records','id'), COALESCE((SELECT MAX(id) FROM reservation_records), 1));",
        "SELECT setval(pg_get_serial_sequence('tours','id'), COALESCE((SELECT MAX(id) FROM tours), 1));",
        "SELECT setval(pg_get_serial_sequence('menu_items','id'), COALESCE((SELECT MAX(id) FROM menu_items), 1));",
        "SELECT setval(pg_get_serial_sequence('itineraries','id'), COALESCE((SELECT MAX(id) FROM itineraries), 1));",
        "",
        "COMMIT;",
        "",
      );

      const dataJson = JSON.stringify(
        {
          exportedAt: new Date().toISOString(),
          destinations,
          hotels,
          establishments,
          clients: clients.map((c) => ({ ...c, createdAt: c.createdAt.toISOString() })),
          searches: searches.map((x) => ({ ...x, createdAt: x.createdAt.toISOString() })),
          optionRequests: optionRequests.map((r) => ({ ...r, createdAt: r.createdAt.toISOString() })),
          reservationRecords: reservationRecords.map((r) => ({ ...r, createdAt: r.createdAt.toISOString() })),
          tours,
          menuItems,
          itineraries: itineraries.map((i) => ({ ...i, createdAt: i.createdAt.toISOString() })),
          accesses: accesses.map((a) => ({ ...a, createdAt: a.createdAt.toISOString() })),
        },
        null,
        2,
      );

      return {
        ok: true,
        error: null,
        exportedAt: new Date().toISOString(),
        counts: {
          destinations: destinations.length,
          hotels: hotels.length,
          establishments: establishments.length,
          clients: clients.length,
          searches: searches.length,
          optionRequests: optionRequests.length,
          reservationRecords: reservationRecords.length,
          tours: tours.length,
          menuItems: menuItems.length,
          itineraries: itineraries.length,
          accesses: accesses.length,
        },
        postgresSql: lines.join("\n"),
        dataJson,
      };
    },
  }),

  assistantChat: defineAction({
    description:
      "Assistente Axis (15/12/2026; public in the app since the owner's approval the same day): deterministic chat over the real catalog — the same evaluation as the search (notes, public motives, itemized totals) and the published contacts of the fichas. Never invents price, availability or anything outside the base, and never reveals the model (equations, weights, thresholds, 0–1 score): 'how the note works' answers use only the site's public definition texts, and extraction attempts get that same public explanation. Every exchange is logged (session id, question, answer) for the owner's audit, and each session is capped at ASSISTANT_MESSAGE_LIMIT visitor messages as an anti-abuse guard.",
    request: z.object({
      sessionId: z.string().min(8).max(80),
      message: z.string().trim().min(1).max(600),
    }),
    response: z.object({
      ok: z.boolean(),
      reply: z.string(),
      kind: z.string(),
      remaining: z.number(),
      limitReached: z.boolean(),
    }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const prior = await db
        .select({ id: schema.assistantMessages.id })
        .from(schema.assistantMessages)
        .where(
          and(eq(schema.assistantMessages.sessionId, args.sessionId), eq(schema.assistantMessages.role, "user")),
        );
      if (prior.length >= ASSISTANT_MESSAGE_LIMIT) {
        return {
          ok: true,
          reply: `Você atingiu o limite de ${ASSISTANT_MESSAGE_LIMIT} mensagens desta conversa — é a proteção contra abuso. Para continuar, comece uma conversa nova; ou faça a pesquisa direto no site, que mostra os mesmos números, com as parcelas e os motivos.`,
          kind: "limite",
          remaining: 0,
          limitReached: true,
        };
      }
      const data = await loadAssistantData(db);
      const { kind, reply } = await assistantAnswer(data, args.message);
      await db.insert(schema.assistantMessages).values([
        { sessionId: args.sessionId, role: "user", kind, text: args.message },
        { sessionId: args.sessionId, role: "assistant", kind, text: reply },
      ]);
      return {
        ok: true,
        reply,
        kind,
        remaining: ASSISTANT_MESSAGE_LIMIT - prior.length - 1,
        limitReached: false,
      };
    },
  }),

  ownerAssistantLog: defineAction({
    description:
      "Owner-only audit of the Assistente Axis prototype: the most recent chat sessions (visitor questions and assistant answers, with dates), read from the assistant_messages log. Requires the owner token, like every owner action.",
    request: z.object({ token: z.string().max(200) }),
    response: z.object({
      ok: z.boolean(),
      error: z.string().nullable(),
      sessions: z.array(
        z.object({
          sessionId: z.string(),
          startedAt: z.string(),
          messages: z.array(
            z.object({
              role: z.string(),
              kind: z.string().nullable(),
              text: z.string(),
              createdAt: z.string(),
            }),
          ),
        }),
      ),
    }),
    async handler(ctx, args) {
      if (!(await isOwner(ctx, args.token))) {
        return { ok: false, error: "Acesso restrito ao proprietário.", sessions: [] };
      }
      const db = ctx.db<typeof schema>();
      const rows = await db
        .select()
        .from(schema.assistantMessages)
        .orderBy(desc(schema.assistantMessages.id))
        .limit(500);
      const bySession = new Map<string, { sessionId: string; startedAt: string; messages: { role: string; kind: string | null; text: string; createdAt: string }[] }>();
      for (const r of rows) {
        let s = bySession.get(r.sessionId);
        if (!s) {
          if (bySession.size >= 20) continue;
          s = { sessionId: r.sessionId, startedAt: r.createdAt.toISOString(), messages: [] };
          bySession.set(r.sessionId, s);
        }
        s.messages.push({
          role: r.role,
          kind: r.kind,
          text: r.text,
          createdAt: r.createdAt.toISOString(),
        });
        s.startedAt = r.createdAt.toISOString();
      }
      const sessions = [...bySession.values()].map((s) => ({
        sessionId: s.sessionId,
        startedAt: s.startedAt,
        messages: s.messages.reverse(),
      }));
      return { ok: true, error: null, sessions };
    },
  }),
  ownerWhatsappInbox: defineAction({
    description:
      "Owner-only: caixa de entrada da API oficial do WhatsApp (número institucional 99483-3737) — mensagens recebidas e status de entrega registrados pelo webhook (server/src/whatsapp-webhook.ts), mais recentes primeiro. Só leitura; nenhuma resposta automática sai daqui. Requires the owner token, like every owner action.",
    request: z.object({ token: z.string().max(200), limit: z.number().int().min(1).max(200).optional() }),
    response: z.object({
      ok: z.boolean(),
      error: z.string().nullable(),
      configured: z.boolean(),
      items: z.array(
        z.object({
          id: z.number(),
          kind: z.string(),
          fromNumber: z.string().nullable(),
          contactName: z.string().nullable(),
          messageType: z.string().nullable(),
          body: z.string().nullable(),
          status: z.string().nullable(),
          createdAt: z.string(),
        }),
      ),
    }),
    async handler(ctx, args) {
      const configured = Boolean(process.env.WHATSAPP_VERIFY_TOKEN && process.env.WHATSAPP_APP_SECRET);
      if (!(await isOwner(ctx, args.token))) {
        return { ok: false, error: "Acesso restrito ao proprietário.", configured, items: [] };
      }
      const db = ctx.db<typeof schema>();
      // Retenção (decisão de Adelci, 29/12/2026): caixa com mais de
      // 12 meses é apagada, exceto cliente cadastrado; throttle diário.
      await maybePruneWhatsappInbox(db);
      const rows = await db
        .select()
        .from(schema.whatsappInbox)
        .orderBy(desc(schema.whatsappInbox.id))
        .limit(args.limit ?? 50);
      return {
        ok: true,
        error: null,
        configured,
        items: rows.map((r) => ({
          id: r.id,
          kind: r.kind,
          fromNumber: r.fromNumber,
          contactName: r.contactName,
          messageType: r.messageType,
          body: r.body,
          status: r.status,
          createdAt: r.createdAt.toISOString(),
        })),
      };
    },
  }),
  ownerWhatsappReply: defineAction({
    description:
      "Owner-only: responde direto pelo número institucional da Axis Viaje (99483-3737) via API oficial do WhatsApp — texto livre, só dentro da janela de 24h aberta pela última mensagem do cliente. Envia pela Graph API com WHATSAPP_ACCESS_TOKEN do servidor e registra a saída em whatsapp_inbox (kind outbound). Requires the owner token, like every owner action.",
    request: z.object({
      token: z.string().max(200),
      to: z.string().min(10).max(20),
      body: z.string().min(1).max(4096),
    }),
    response: z.object({
      ok: z.boolean(),
      error: z.string().nullable(),
      configured: z.boolean(),
      messageId: z.string().nullable(),
    }),
    async handler(ctx, args) {
      const accessToken = process.env.WHATSAPP_ACCESS_TOKEN;
      if (!(await isOwner(ctx, args.token))) {
        return { ok: false, error: "Acesso restrito ao proprietário.", configured: Boolean(accessToken), messageId: null };
      }
      if (!accessToken) {
        return {
          ok: false,
          error: "Envio ainda não configurado no servidor: falta a variável WHATSAPP_ACCESS_TOKEN no Railway.",
          configured: false,
          messageId: null,
        };
      }
      const to = args.to.replace(/\D/g, "");
      const body = args.body.trim();
      if (to.length < 10 || !body) {
        return { ok: false, error: "Número ou texto inválido para responder.", configured: true, messageId: null };
      }
      const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID || "1461035290436006";
      const graphVersion = process.env.WHATSAPP_GRAPH_VERSION || "v26.0";
      let res: Response;
      try {
        res = await fetch(`https://graph.facebook.com/${graphVersion}/${phoneNumberId}/messages`, {
          method: "POST",
          headers: { authorization: `Bearer ${accessToken}`, "content-type": "application/json" },
          body: JSON.stringify({
            messaging_product: "whatsapp",
            recipient_type: "individual",
            to,
            type: "text",
            text: { preview_url: false, body },
          }),
        });
      } catch {
        return { ok: false, error: "Não foi possível falar com a Meta agora. Tente de novo.", configured: true, messageId: null };
      }
      const data = (await res.json().catch(() => null)) as {
        messages?: Array<{ id?: string }>;
        error?: { code?: number; message?: string; error_data?: { details?: string } };
      } | null;
      if (!res.ok) {
        const code = data?.error?.code;
        const detail = data?.error?.error_data?.details || data?.error?.message || "";
        const friendly =
          code === 131047
            ? "Janela de 24 horas fechada: o cliente precisa mandar uma nova mensagem antes de você responder com texto livre (ou usamos um modelo aprovado)."
            : code === 190
              ? "Token do WhatsApp inválido ou expirado no servidor — precisa gerar um novo e atualizar o Railway."
              : `A Meta recusou o envio${code ? ` (código ${code})` : ""}${detail ? `: ${detail}` : "."}`;
        return { ok: false, error: friendly, configured: true, messageId: null };
      }
      const messageId = data?.messages?.[0]?.id ?? null;
      try {
        const db = ctx.db<typeof schema>();
        await db
          .insert(schema.whatsappInbox)
          .values({
            wamid: messageId ?? `outbound:${Date.now()}:${to}`,
            kind: "outbound",
            fromNumber: to,
            contactName: null,
            messageType: "text",
            body,
            status: "sent",
            rawJson: JSON.stringify({ to, body, messageId, source: "ownerWhatsappReply" }),
          })
          .onConflictDoNothing({ target: schema.whatsappInbox.wamid });
      } catch (err) {
        console.error("Resposta do WhatsApp enviada, mas falhou o registro local:", err);
      }
      return { ok: true, error: null, configured: true, messageId };
    },
  }),
} satisfies ActionsModule;
