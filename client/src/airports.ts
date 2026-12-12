// Orientation guides for large airports. General layout guidance for the
// terminals the Axis Viaje clients use most — gate numbers and lounge locations
// change, so each guide tells the traveller to confirm on the airport screens
// and in the airline app, and points to the official airport map.
//
// The "Dentro do aeroporto" section itself works from AIRPORT_HUBS below
// (Dec/2026 decision, revised the same month at the owner's request): the
// section is an IN-APP guide — the server action `airportPlaces` searches
// Google Places around the hub's coordinates for the chosen category and
// the results render as cards inside the app, each with a "Guiar até lá"
// button that reuses the "Ir agora" route flow (planRoute + MapViewer).
// Nothing in the section sends the traveller to another site; the only
// external link left is the discreet official-site link in the footer
// (the operator's site when the official domain is verified — siteUrl).

export interface AirportSpot {
  id: string;
  label: string;
  steps: string[];
}

export interface AirportGuide {
  id: string;
  name: string;
  city: string;
  mapUrl: string;
  spots: AirportSpot[];
}

export const AIRPORTS: AirportGuide[] = [
  {
    id: "gru",
    name: "São Paulo — Guarulhos (GRU)",
    city: "Guarulhos, SP",
    mapUrl: "https://www.gru.com.br/pt/passageiro/guia-do-passageiro/mapa-do-aeroporto",
    spots: [
      {
        id: "gol-vip",
        label: "Sala VIP da GOL (GOL Premium Lounge)",
        steps: [
          "Confirme no seu cartão de embarque em qual terminal sai o seu voo: a GOL opera voos domésticos no Terminal 2 e internacionais no Terminal 3 — a sala que você usa é a do seu terminal.",
          "Passe pelo controle de segurança (raio-X) do seu terminal e siga as placas de \"Salas VIP / Lounges\" no piso de embarque.",
          "No Terminal 2 (doméstico), a GOL Premium Lounge fica na área de embarque, próxima aos portões de maior numeração do terminal.",
          "No Terminal 3 (internacional), a GOL Premium Lounge fica após o controle de passaportes, no mezanino de salas VIP.",
          "O acesso é para clientes Smiles Diamante/Ouro, cabines premium e portadores dos cartões elegíveis — confirme a sua elegibilidade no app da GOL antes de ir.",
        ],
      },
      {
        id: "gate",
        label: "Um portão de embarque (ex.: portão 306)",
        steps: [
          "O primeiro algarismo do portão indica o terminal em Guarulhos: portões 1xx são do Terminal 1, 2xx do Terminal 2 e 3xx do Terminal 3 — o portão 306 fica no Terminal 3.",
          "Faça o check-in e despache a bagagem no balcão da sua companhia no terminal indicado no cartão de embarque.",
          "Passe pelo controle de segurança e, em voos internacionais, pelo controle de passaportes.",
          "Siga as placas com a numeração dos portões em ordem crescente; os painéis de voos confirmam o portão do seu voo — ele pode mudar, confira ao chegar e de novo perto do embarque.",
          "Guarulhos é grande: do controle de segurança aos portões mais distantes do Terminal 3, reserve de 15 a 20 minutos a pé.",
        ],
      },
      {
        id: "food",
        label: "Restaurantes e praça de alimentação",
        steps: [
          "Antes do raio-X, há restaurantes e cafés nos saguões de check-in dos Terminais 2 e 3, abertos ao público.",
          "Depois do raio-X, cada terminal tem praça de alimentação na área de embarque, próxima aos primeiros portões.",
          "No Terminal 3, as opções maiores ficam no mezanino e ao longo do corredor central de embarque.",
        ],
      },
      {
        id: "transfer",
        label: "Conexão entre terminais",
        steps: [
          "Os Terminais 2 e 3 são ligados por um corredor interno no piso de embarque e também por ônibus gratuito no lado terra.",
          "Em conexão internacional chegando pelo Terminal 3 com saída doméstica pelo Terminal 2, retire a bagagem, passe pela alfândega e redespache no balcão de conexões.",
          "Reserve pelo menos 2h30 para conexões que trocam de terminal em Guarulhos.",
        ],
      },
    ],
  },
  {
    id: "cdg",
    name: "Paris — Charles de Gaulle (CDG)",
    city: "Paris, França",
    mapUrl: "https://www.parisaeroport.fr/en/passengers/services/airport-maps",
    spots: [
      {
        id: "gate",
        label: "Um portão de embarque",
        steps: [
          "Charles de Gaulle tem 3 terminais e o Terminal 2 se divide em halls (2A a 2G). O seu cartão de embarque indica terminal, hall e portão — siga exatamente essa combinação.",
          "Depois do check-in, passe pelo controle de passaportes (voos fora do espaço Schengen) e pelo raio-X do seu hall.",
          "Siga as placas \"Gates / Portes\" com a letra do seu hall; nos halls 2E, um trem interno (LISA) liga os satélites K, L e M — confira em qual satélite fica o seu portão.",
          "Reserve de 20 a 30 minutos entre o raio-X e os portões mais distantes do Terminal 2E.",
        ],
      },
      {
        id: "lounge",
        label: "Salas VIP (lounges)",
        steps: [
          "As salas ficam depois do raio-X, em geral no piso superior da área de embarque de cada hall — siga as placas \"Salons / Lounges\".",
          "Voos Air France e parceiros SkyTeam usam os salões Air France do terminal/hall do voo; outras companhias usam salas contratadas indicadas no cartão de embarque.",
          "Confirme no app da companhia qual sala o seu bilhete dá acesso antes de se deslocar.",
        ],
      },
      {
        id: "transfer",
        label: "Conexão entre terminais",
        steps: [
          "O trem gratuito CDGVAL liga os Terminais 1, 2 e 3 no lado terra; dentro do Terminal 2, os halls se ligam a pé ou de ônibus interno.",
          "Em conexão, siga as placas amarelas \"Correspondances / Flight Connections\" sem sair da área de embarque, quando a sua bagagem estiver etiquetada até o destino final.",
          "Reserve pelo menos 2h para conexões que trocam de terminal em CDG.",
        ],
      },
    ],
  },
  {
    id: "jfk",
    name: "Nova York — JFK",
    city: "Nova York, EUA",
    mapUrl: "https://www.jfkairport.com/",
    spots: [
      {
        id: "gate",
        label: "Um portão de embarque",
        steps: [
          "O JFK tem terminais numerados (1, 4, 5, 7 e 8). O terminal do seu voo está no cartão de embarque — não dá para trocar de terminal a pé depois do raio-X.",
          "Depois do check-in, passe pela segurança (TSA) do seu terminal e siga as placas com a letra e o número do seu portão (ex.: B32 no Terminal 4).",
          "No Terminal 4, os corredores A e B são longos: reserve de 15 a 25 minutos a pé até os portões mais distantes, ou use o trem interno do terminal quando disponível.",
          "Confira o portão nos painéis ao chegar — mudanças de portão são comuns no JFK.",
        ],
      },
      {
        id: "lounge",
        label: "Salas VIP (lounges)",
        steps: [
          "As salas ficam depois da segurança, ao longo dos corredores de embarque — siga as placas \"Lounges\" do seu terminal.",
          "Cada companhia usa a sala do seu terminal (própria ou parceira); confirme no app da companhia a sala e o corredor do seu voo.",
        ],
      },
      {
        id: "transfer",
        label: "Conexão entre terminais",
        steps: [
          "O AirTrain JFK (gratuito dentro do aeroporto) liga todos os terminais no lado terra — para trocar de terminal, você sai da área segura e passa pela segurança de novo.",
          "Chegando de voo internacional, você sempre retira a bagagem, passa pela imigração e pela alfândega antes de redespachar para a conexão.",
          "Reserve pelo menos 3h para conexões internacionais com troca de terminal no JFK.",
        ],
      },
    ],
  },
  {
    id: "gig",
    name: "Rio de Janeiro — Galeão (GIG)",
    city: "Rio de Janeiro, RJ",
    mapUrl: "https://www.riogaleao.com.br/",
    spots: [
      {
        id: "gate",
        label: "Um portão de embarque",
        steps: [
          "Praticamente todos os voos comerciais saem do Terminal 2 do Galeão. O cartão de embarque indica o portão pela letra do píer e o número.",
          "Depois do check-in, passe pelo raio-X e siga as placas do seu píer (B, C ou D nos voos internacionais).",
          "Em voo internacional, o controle de passaportes fica logo após o raio-X; as salas e lojas ficam ao longo do corredor central.",
        ],
      },
      {
        id: "lounge",
        label: "Salas VIP (lounges)",
        steps: [
          "As salas VIP ficam depois do raio-X, no mezanino da área de embarque — siga as placas \"Salas VIP\".",
          "Confirme no app da sua companhia qual sala o seu bilhete ou cartão dá acesso.",
        ],
      },
    ],
  },
  {
    id: "for",
    name: "Fortaleza — Pinto Martins (FOR)",
    city: "Fortaleza, CE",
    mapUrl: "https://www.fortaleza-airport.com.br/",
    spots: [
      {
        id: "gate",
        label: "Um portão de embarque",
        steps: [
          "O terminal de passageiros é único. Depois do check-in no térreo, suba ao piso de embarque e passe pelo raio-X.",
          "Os portões ficam ao longo de um único corredor — os painéis indicam o portão do seu voo; a caminhada até o portão mais distante leva cerca de 10 minutos.",
        ],
      },
      {
        id: "lounge",
        label: "Salas VIP (lounges)",
        steps: [
          "A sala VIP fica na área de embarque, depois do raio-X — siga as placas \"Sala VIP\" ao longo do corredor de portões.",
          "Confirme a elegibilidade do seu cartão ou bilhete no app da companhia antes de ir.",
        ],
      },
    ],
  },
];

// ---------------------------------------------------------------------------
// "Dentro do aeroporto" section picker: the main Brazilian airports tied to
// the catalog destinations. `siteUrl` is set only where the official domain
// of the airport/operator is verified (GRU/GIG/FOR were already linked in
// the guides above; VCP, BSB, CNF and FLN confirmed against ANAC/operator
// sources in Dec/2026). Without it, the section's official-site button uses
// the Google-search fallback — the same pattern the "Ir agora" airport
// card already uses.

export interface AirportHub {
  iata: string;
  /** Display name in the picker, e.g. "São Paulo — Guarulhos". */
  name: string;
  city: string;
  /** Place name used in the Places category queries and as the route destination. */
  mapsName: string;
  /** Public coordinates of the airport — the centre of the Places search
   * and of the GPS "you are here" detection (within ~3 km of a hub). */
  lat: number;
  lng: number;
  /** Normalized (lowercase, no accents) names a traveller may type for
   * this airport — the "Ir agora" airport card matches its free text
   * against these (plus the IATA code as a whole word). */
  keys: string[];
  /** Verified official site; omit to use the Google-search fallback. */
  siteUrl?: string;
}

export const AIRPORT_HUBS: AirportHub[] = [
  { iata: "GRU", name: "São Paulo — Guarulhos", city: "Guarulhos, SP", mapsName: "Guarulhos", lat: -23.4356, lng: -46.4731, keys: ["guarulhos", "cumbica"], siteUrl: "https://www.gru.com.br" },
  { iata: "CGH", name: "São Paulo — Congonhas", city: "São Paulo, SP", mapsName: "Congonhas São Paulo", lat: -23.6261, lng: -46.6564, keys: ["congonhas"] },
  { iata: "VCP", name: "Campinas — Viracopos", city: "Campinas, SP", mapsName: "Viracopos Campinas", lat: -23.0075, lng: -47.1345, keys: ["viracopos", "campinas"], siteUrl: "https://www.viracopos.com" },
  { iata: "GIG", name: "Rio de Janeiro — Galeão", city: "Rio de Janeiro, RJ", mapsName: "Galeão Rio de Janeiro", lat: -22.8099, lng: -43.2505, keys: ["galeao", "ilha do governador", "tom jobim"], siteUrl: "https://www.riogaleao.com.br" },
  { iata: "SDU", name: "Rio de Janeiro — Santos Dumont", city: "Rio de Janeiro, RJ", mapsName: "Santos Dumont Rio de Janeiro", lat: -22.91, lng: -43.1631, keys: ["santos dumont"] },
  { iata: "BSB", name: "Brasília", city: "Brasília, DF", mapsName: "Brasília", lat: -15.8692, lng: -47.9208, keys: ["brasilia", "juscelino kubitschek"], siteUrl: "https://www.bsb.aero" },
  { iata: "CNF", name: "Belo Horizonte — Confins", city: "Confins, MG", mapsName: "Confins Belo Horizonte", lat: -19.6244, lng: -43.9719, keys: ["confins", "tancredo neves"], siteUrl: "https://www.bh-airport.com.br" },
  { iata: "SSA", name: "Salvador", city: "Salvador, BA", mapsName: "Salvador", lat: -12.9086, lng: -38.3313, keys: ["salvador", "luis eduardo magalhaes", "deputado luis eduardo"] },
  { iata: "REC", name: "Recife", city: "Recife, PE", mapsName: "Recife", lat: -8.1264, lng: -34.923, keys: ["recife", "guararapes", "gilberto freyre"] },
  { iata: "FOR", name: "Fortaleza", city: "Fortaleza, CE", mapsName: "Fortaleza", lat: -3.7763, lng: -38.5323, keys: ["fortaleza", "pinto martins"], siteUrl: "https://www.fortaleza-airport.com.br" },
  { iata: "NAT", name: "Natal", city: "São Gonçalo do Amarante, RN", mapsName: "Natal", lat: -5.9114, lng: -35.2477, keys: ["natal", "sao goncalo do amarante", "aluizio alves"] },
  { iata: "JPA", name: "João Pessoa", city: "Bayeux, PB", mapsName: "João Pessoa", lat: -7.1484, lng: -34.9486, keys: ["joao pessoa", "bayeux", "castro pinto"] },
  { iata: "SLZ", name: "São Luís", city: "São Luís, MA", mapsName: "São Luís", lat: -2.5854, lng: -44.235, keys: ["sao luis", "marechal cunha machado"] },
  { iata: "MAO", name: "Manaus", city: "Manaus, AM", mapsName: "Manaus", lat: -3.0386, lng: -60.0497, keys: ["manaus", "eduardo gomes"] },
  { iata: "POA", name: "Porto Alegre", city: "Porto Alegre, RS", mapsName: "Porto Alegre", lat: -29.9939, lng: -51.1714, keys: ["porto alegre", "salgado filho"] },
  { iata: "CWB", name: "Curitiba", city: "São José dos Pinhais, PR", mapsName: "Curitiba", lat: -25.5285, lng: -49.1731, keys: ["curitiba", "sao jose dos pinhais", "afonso pena"] },
  { iata: "FLN", name: "Florianópolis", city: "Florianópolis, SC", mapsName: "Florianópolis", lat: -27.6705, lng: -48.5477, keys: ["florianopolis", "hercilio luz"], siteUrl: "https://floripa-airport.com" },
  { iata: "VIX", name: "Vitória", city: "Vitória, ES", mapsName: "Vitória", lat: -20.2581, lng: -40.2864, keys: ["vitoria", "eurico de aguiar salles"] },
  { iata: "BEL", name: "Belém", city: "Belém, PA", mapsName: "Belém", lat: -1.3792, lng: -48.4763, keys: ["belem", "val-de-cans", "val de cans", "julio cezar ribeiro"] },
  { iata: "CGB", name: "Cuiabá", city: "Várzea Grande, MT", mapsName: "Cuiabá", lat: -15.6492, lng: -56.0967, keys: ["cuiaba", "varzea grande", "marechal rondon"] },
];

/** The five things travellers look for inside a terminal. The `id` is
 * what the client sends to the `airportPlaces` server action; the actual
 * Places query per category lives server-side (actions.ts). */
export const AIRPORT_CATEGORIES: { id: string; label: string }[] = [
  { id: "gates", label: "Portões e embarque" },
  { id: "vip", label: "Salas VIP" },
  { id: "food", label: "Alimentação" },
  { id: "shops", label: "Lojas e serviços" },
  { id: "parking", label: "Estacionamento e transporte" },
];

function normAirportText(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** Matches free text typed in "Ir agora" (e.g. "Aeroporto de Guarulhos
 * (GRU)") to one of the 20 hubs: first the IATA code as a whole word,
 * then the hub's known names, longest first. Null when nothing matches —
 * the card then just scrolls to the section and lets the person pick. */
export function matchAirportHub(text: string): AirportHub | null {
  const raw = text.trim();
  if (!raw) return null;
  for (const hub of AIRPORT_HUBS) {
    if (new RegExp(`\\b${hub.iata}\\b`, "i").test(raw)) return hub;
  }
  const norm = normAirportText(raw);
  const keys = AIRPORT_HUBS.flatMap((hub) => hub.keys.map((key) => ({ hub, key }))).sort(
    (a, b) => b.key.length - a.key.length,
  );
  for (const { hub, key } of keys) {
    if (norm.includes(key)) return hub;
  }
  return null;
}

/** Short display name of the hub for sentences like "Você está em:
 * Aeroporto de Guarulhos (GRU)" — the part after the "—" when the picker
 * name carries the city first ("São Paulo — Guarulhos" → "Guarulhos"). */
export function airportShortName(hub: AirportHub): string {
  const parts = hub.name.split("—").map((p) => p.trim()).filter(Boolean);
  return parts.length > 1 ? (parts[parts.length - 1] as string) : hub.name;
}

/** Official-site link for the airport: the verified operator site when
 * known, otherwise a Google search for it (same fallback as "Ir agora"). */
export function airportSiteUrl(hub: AirportHub): string {
  return hub.siteUrl ?? `https://www.google.com/search?q=${encodeURIComponent(`Aeroporto ${hub.mapsName} ${hub.iata} site oficial`)}`;
}
