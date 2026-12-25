// Pesquisa de voos oficiais via Duffel (decisão de Adelci,
// 24/12/2026): nada de preço estimado. O bloco "Voos" resolve o
// aeroporto de origem e o de chegada pelo aeroporto comercial mais
// próximo das coordenadas (origem da pesquisa × destino do catálogo)
// e a consulta de preço real é feita no servidor (ação searchFlights,
// chave Duffel da Área do Proprietário, cache e teto diário). Sem
// chave configurada, o bloco mostra "voos oficiais em ativação", sem
// preço nenhum. Interino aprovado por Adelci em 25/12/2026: enquanto
// a fonte oficial não liga, o bloco oferece links de busca preenchida
// das companhias (site oficial) e de comparador/agência só como
// referência de preço, com aviso de que em breve as melhores
// condições aparecem no próprio app. A compra é sempre orientada ao
// site oficial da companhia.

export interface FlightAirport {
  iata: string;
  city: string;
  lat: number;
  lon: number;
}

// Aeroportos comerciais do Brasil (capitais + regionais com voo regular
// das três companhias) e capitais internacionais do catálogo. A
// coordenada é a do aeroporto; a resolução é por proximidade, então
// uma casa de praia cai no aeroporto da capital vizinha, que é de onde
// o voo realmente sai/chega.
export const FLIGHT_AIRPORTS: FlightAirport[] = [
  { iata: "GRU", city: "São Paulo (Guarulhos)", lat: -23.4356, lon: -46.4731 },
  { iata: "CGH", city: "São Paulo (Congonhas)", lat: -23.6261, lon: -46.6564 },
  { iata: "VCP", city: "Campinas (Viracopos)", lat: -23.0075, lon: -47.1345 },
  { iata: "GIG", city: "Rio de Janeiro (Galeão)", lat: -22.8099, lon: -43.2505 },
  { iata: "SDU", city: "Rio de Janeiro (Santos Dumont)", lat: -22.91, lon: -43.1631 },
  { iata: "BSB", city: "Brasília", lat: -15.8692, lon: -47.9208 },
  { iata: "CNF", city: "Belo Horizonte (Confins)", lat: -19.6244, lon: -43.9719 },
  { iata: "SSA", city: "Salvador", lat: -12.9086, lon: -38.3313 },
  { iata: "REC", city: "Recife", lat: -8.1264, lon: -34.923 },
  { iata: "FOR", city: "Fortaleza", lat: -3.7763, lon: -38.5323 },
  { iata: "NAT", city: "Natal", lat: -5.9114, lon: -35.2477 },
  { iata: "JPA", city: "João Pessoa", lat: -7.1484, lon: -34.9486 },
  { iata: "MCZ", city: "Maceió", lat: -9.5108, lon: -35.7917 },
  { iata: "AJU", city: "Aracaju", lat: -10.984, lon: -37.0703 },
  { iata: "SLZ", city: "São Luís", lat: -2.5854, lon: -44.235 },
  { iata: "THE", city: "Teresina", lat: -5.0599, lon: -42.8235 },
  { iata: "BEL", city: "Belém", lat: -1.3792, lon: -48.4763 },
  { iata: "MAO", city: "Manaus", lat: -3.0386, lon: -60.0497 },
  { iata: "PMW", city: "Palmas", lat: -10.2915, lon: -48.357 },
  { iata: "GYN", city: "Goiânia", lat: -16.632, lon: -49.2207 },
  { iata: "CGB", city: "Cuiabá", lat: -15.6492, lon: -56.0967 },
  { iata: "CGR", city: "Campo Grande", lat: -20.4687, lon: -54.6725 },
  { iata: "VIX", city: "Vitória", lat: -20.2581, lon: -40.2864 },
  { iata: "CWB", city: "Curitiba", lat: -25.5285, lon: -49.1731 },
  { iata: "FLN", city: "Florianópolis", lat: -27.6705, lon: -48.5477 },
  { iata: "POA", city: "Porto Alegre", lat: -29.9939, lon: -51.1714 },
  { iata: "IGU", city: "Foz do Iguaçu", lat: -25.5963, lon: -54.4873 },
  { iata: "NVT", city: "Navegantes (Balneário Camboriú)", lat: -26.8798, lon: -48.6514 },
  { iata: "JOI", city: "Joinville", lat: -26.2245, lon: -48.7974 },
  { iata: "XAP", city: "Chapecó", lat: -27.1342, lon: -52.6566 },
  { iata: "CXJ", city: "Caxias do Sul", lat: -29.1971, lon: -51.1875 },
  { iata: "PFB", city: "Passo Fundo", lat: -28.2439, lon: -52.3268 },
  { iata: "LDB", city: "Londrina", lat: -23.3336, lon: -51.1301 },
  { iata: "MGF", city: "Maringá", lat: -23.4764, lon: -52.0163 },
  { iata: "RAO", city: "Ribeirão Preto", lat: -21.1364, lon: -47.7742 },
  { iata: "SJP", city: "São José do Rio Preto", lat: -20.8166, lon: -49.4065 },
  { iata: "UDI", city: "Uberlândia", lat: -18.8828, lon: -48.2253 },
  { iata: "UBA", city: "Uberaba", lat: -19.765, lon: -47.9648 },
  { iata: "MOC", city: "Montes Claros", lat: -16.7069, lon: -43.8189 },
  { iata: "GVR", city: "Governador Valadares", lat: -18.8952, lon: -41.9822 },
  { iata: "IOS", city: "Ilhéus", lat: -14.8159, lon: -39.0332 },
  { iata: "BPS", city: "Porto Seguro", lat: -16.4386, lon: -39.0808 },
  { iata: "TXF", city: "Teixeira de Freitas", lat: -17.5089, lon: -39.6719 },
  { iata: "VDC", city: "Vitória da Conquista", lat: -14.9083, lon: -40.9161 },
  { iata: "PNZ", city: "Petrolina", lat: -9.3624, lon: -40.5691 },
  { iata: "JDO", city: "Juazeiro do Norte", lat: -7.2189, lon: -39.2701 },
  { iata: "JJD", city: "Jericoacoara (Cruz)", lat: -2.8997, lon: -40.3563 },
  { iata: "PHB", city: "Parnaíba", lat: -2.8938, lon: -41.7319 },
  { iata: "MCP", city: "Macapá", lat: 0.0506, lon: -51.0722 },
  { iata: "BVB", city: "Boa Vista", lat: 2.8463, lon: -60.6909 },
  { iata: "PVH", city: "Porto Velho", lat: -8.7093, lon: -63.9023 },
  { iata: "RBR", city: "Rio Branco", lat: -9.8689, lon: -67.898 },
  { iata: "CZS", city: "Cruzeiro do Sul", lat: -7.5999, lon: -72.7695 },
  { iata: "ATM", city: "Altamira", lat: -3.2539, lon: -52.2539 },
  { iata: "STM", city: "Santarém", lat: -2.4224, lon: -54.7928 },
  { iata: "MAB", city: "Marabá", lat: -5.3686, lon: -49.1379 },
  { iata: "CKS", city: "Carajás (Parauapebas)", lat: -6.1178, lon: -50.0034 },
  { iata: "IMP", city: "Imperatriz", lat: -5.5313, lon: -47.46 },
  { iata: "TFF", city: "Tefé", lat: -3.3829, lon: -64.7244 },
  { iata: "PIN", city: "Parintins", lat: -2.6814, lon: -56.7358 },
  { iata: "ARU", city: "Araçatuba", lat: -21.1413, lon: -50.4247 },
  { iata: "PPB", city: "Presidente Prudente", lat: -22.1751, lon: -51.4246 },
  { iata: "BAU", city: "Bauru", lat: -22.1578, lon: -49.068 },
  { iata: "MII", city: "Marília", lat: -22.1969, lon: -49.9264 },
  { iata: "DOU", city: "Dourados", lat: -22.2009, lon: -54.9256 },
  { iata: "BYO", city: "Bonito", lat: -21.2474, lon: -56.4524 },
  { iata: "CMG", city: "Corumbá", lat: -19.0119, lon: -57.6715 },
  { iata: "OPS", city: "Sinop", lat: -11.885, lon: -55.5819 },
  { iata: "ROO", city: "Rondonópolis", lat: -16.5836, lon: -54.7231 },
  { iata: "AFL", city: "Alta Floresta", lat: -9.8664, lon: -56.1061 },
  { iata: "CAC", city: "Cascavel", lat: -25.0003, lon: -53.5008 },
  { iata: "FEN", city: "Fernando de Noronha", lat: -3.8549, lon: -32.4233 },
  // Capitais internacionais do catálogo (origem/destino fora do Brasil).
  { iata: "EZE", city: "Buenos Aires (Ezeiza)", lat: -34.8222, lon: -58.5358 },
  { iata: "AEP", city: "Buenos Aires (Aeroparque)", lat: -34.5592, lon: -58.4156 },
  { iata: "COR", city: "Córdoba (Argentina)", lat: -31.3236, lon: -64.2078 },
  { iata: "MDZ", city: "Mendoza", lat: -32.8317, lon: -68.7929 },
  { iata: "BRC", city: "Bariloche", lat: -41.1512, lon: -71.1575 },
  { iata: "SLA", city: "Salta", lat: -24.856, lon: -65.4862 },
  { iata: "MVD", city: "Montevidéu", lat: -34.8384, lon: -56.0308 },
  { iata: "ASU", city: "Assunção", lat: -25.2395, lon: -57.5191 },
  { iata: "SCL", city: "Santiago", lat: -33.393, lon: -70.7858 },
  { iata: "LIM", city: "Lima", lat: -12.0219, lon: -77.1143 },
  { iata: "BOG", city: "Bogotá", lat: 4.7016, lon: -74.1469 },
  { iata: "MIA", city: "Miami", lat: 25.7959, lon: -80.287 },
  { iata: "LIS", city: "Lisboa", lat: 38.7742, lon: -9.1342 },
];

function haversineKm(a: { lat: number; lon: number }, b: { lat: number; lon: number }): number {
  const rad = (d: number) => (d * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat);
  const dLon = rad(b.lon - a.lon);
  const h =
    Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLon / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(h));
}

export interface NearestAirport {
  airport: FlightAirport;
  km: number;
}

/** Aeroporto comercial mais próximo de um ponto (origem ou destino). */
export function nearestFlightAirport(lat: number, lon: number): NearestAirport {
  let best: FlightAirport = FLIGHT_AIRPORTS[0] as FlightAirport;
  let bestKm = Infinity;
  for (const a of FLIGHT_AIRPORTS) {
    const km = haversineKm({ lat, lon }, a);
    if (km < bestKm) {
      bestKm = km;
      best = a;
    }
  }
  return { airport: best, km: Math.round(bestKm) };
}


export interface FlightSearchLink {
  label: string;
  url: string;
  /** "companhia" = site oficial da companhia; "referencia" = comparador/agência, só referência. */
  kind: "companhia" | "referencia";
}

/**
 * Links interinos de busca preenchida (aprovado por Adelci,
 * 25/12/2026), enquanto a consulta oficial de preços não liga.
 * Nenhum preço é exibido no app: o valor aparece na página de
 * destino. Companhias vão ao site oficial; comparador e agência
 * são só referência, e a compra é orientada ao site oficial.
 * A GOL não expõe deep link público estável de busca, então o
 * link abre o site oficial dela (a rota e as datas ficam visíveis
 * no bloco para preencher lá).
 */
export function flightSearchLinks(
  fromIata: string,
  toIata: string,
  depart: string,
  ret: string,
  people: number,
): FlightSearchLink[] {
  const volta = ret >= depart ? ret : depart;
  const usDate = (iso: string) => {
    const [y, m, d] = iso.split("-");
    return `${m}/${d}/${y}`;
  };
  const latam =
    "https://www.latamairlines.com/br/pt/oferta-voos" +
    `?origin=${fromIata}&outbound=${depart}T00%3A00%3A00.000Z` +
    `&destination=${toIata}&inbound=${volta}T00%3A00%3A00.000Z` +
    `&adt=${people}&chd=0&inf=0&trip=RT&cabin=Economy&redemption=false&sort=RECOMMENDED`;
  const azul =
    "https://www.voeazul.com.br/br/pt/home/selecao-voo" +
    `?c[0].as=${fromIata}&c[0].ds=${toIata}&c[0].std=${usDate(depart)}` +
    `&c[1].as=${toIata}&c[1].ds=${fromIata}&c[1].std=${usDate(volta)}` +
    `&cc=BRL&p[0].c=${people}&p[0].cp=false&p[0].t=ADT`;
  const google =
    "https://www.google.com/travel/flights?hl=pt-BR&gl=BR&curr=BRL&q=" +
    encodeURIComponent(
      `Flights from ${fromIata} to ${toIata} on ${depart} returning ${volta} ${people} passengers`,
    );
  const decolar =
    `https://www.decolar.com/shop/flights/results/roundtrip/${fromIata}/${toIata}` +
    `/${depart}/${volta}/${people}/0/0/NA/NA/NA/NA/NA?from=SB`;
  return [
    { label: "LATAM (site oficial)", url: latam, kind: "companhia" },
    { label: "GOL (site oficial)", url: "https://www.voegol.com.br", kind: "companhia" },
    { label: "Azul (site oficial)", url: azul, kind: "companhia" },
    { label: "Google Voos (comparar)", url: google, kind: "referencia" },
    { label: "Decolar (agência, referência)", url: decolar, kind: "referencia" },
  ];
}
