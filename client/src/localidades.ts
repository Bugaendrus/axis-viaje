// Embedded base of Brazilian localities for the destination-box autocomplete
// (capitals and the country's main tourist cities/microregions). Used while
// the Google Places key is not in the owner's vault — when it is, the
// suggestLocalities action returns Places Autocomplete and the page merges
// both. Matching is accent/case-insensitive and typo-tolerant; any typed
// locality is accepted by the search even when it is not listed here.

const RAW = [
  // Capitais
  "Aracaju|SE", "Belém|PA", "Belo Horizonte|MG", "Boa Vista|RR", "Brasília|DF",
  "Campo Grande|MS", "Cuiabá|MT", "Curitiba|PR", "Florianópolis|SC", "Fortaleza|CE",
  "Goiânia|GO", "João Pessoa|PB", "Macapá|AP", "Maceió|AL", "Manaus|AM",
  "Natal|RN", "Palmas|TO", "Porto Alegre|RS", "Porto Velho|RO", "Recife|PE",
  "Rio Branco|AC", "Rio de Janeiro|RJ", "Salvador|BA", "São Luís|MA", "São Paulo|SP",
  "Teresina|PI", "Vitória|ES",
  // Nordeste
  "Olinda|PE", "Porto de Galinhas|PE", "Tamandaré|PE", "Praia dos Carneiros|PE",
  "Fernando de Noronha|PE", "Maracaípe|PE", "Muro Alto|PE", "Ipojuca|PE",
  "Pipa|RN", "Tibau do Sul|RN", "São Miguel do Gostoso|RN", "Touros|RN",
  "Maracajaú|RN", "Baía Formosa|RN", "Galinhos|RN", "Mossoró|RN",
  "Campina Grande|PB", "Cabedelo|PB", "Conde|PB", "Bananeiras|PB", "Areia|PB",
  "Jericoacoara|CE", "Canoa Quebrada|CE", "Cumbuco|CE", "Aquiraz|CE",
  "Porto das Dunas|CE", "Flecheiras|CE", "Icaraizinho de Amontada|CE", "Guaramiranga|CE",
  "Maragogi|AL", "Japaratinga|AL", "São Miguel dos Milagres|AL", "Porto de Pedras|AL", "Barra de São Miguel|AL",
  "Praia do Francês|AL", "Penedo|AL", "Piranhas|AL", "Passo de Camaragibe|AL",
  "Praia do Forte|BA", "Porto Seguro|BA", "Arraial d'Ajuda|BA", "Trancoso|BA",
  "Caraíva|BA", "Itacaré|BA", "Morro de São Paulo|BA", "Boipeba|BA", "Ilhéus|BA",
  "Lençóis|BA", "Chapada Diamantina|BA", "Itaparica|BA", "Mata de São João|BA",
  "Barreirinhas|MA", "Lençóis Maranhenses|MA", "Santo Amaro do Maranhão|MA",
  "Atins|MA", "Tutóia|MA", "Alcântara|MA",
  "Parnaíba|PI", "Luís Correia|PI", "Barra Grande|PI", "São Raimundo Nonato|PI",
  "Aracaju|SE", "Canindé de São Francisco|SE", "São Cristóvão|SE", "Laranjeiras|SE",
  // Sudeste
  "Búzios|RJ", "Arraial do Cabo|RJ", "Cabo Frio|RJ", "Paraty|RJ", "Angra dos Reis|RJ",
  "Ilha Grande|RJ", "Petrópolis|RJ", "Teresópolis|RJ", "Nova Friburgo|RJ", "Visconde de Mauá|RJ",
  "Campos do Jordão|SP", "Ubatuba|SP", "Ilhabela|SP", "São Sebastião|SP", "Guarujá|SP",
  "Santos|SP", "Brotas|SP", "Socorro|SP", "Holambra|SP", "Aparecida|SP", "São Roque|SP",
  "Ouro Preto|MG", "Tiradentes|MG", "São João del-Rei|MG", "Diamantina|MG", "Capitólio|MG",
  "Poços de Caldas|MG", "Monte Verde|MG", "Brumadinho|MG", "Serra do Cipó|MG", "Lavras Novas|MG",
  "Domingos Martins|ES", "Pedra Azul|ES", "Guarapari|ES", "Vila Velha|ES", "Itaúnas|ES",
  // Sul
  "Gramado|RS", "Canela|RS", "Bento Gonçalves|RS", "Garibaldi|RS", "Torres|RS",
  "Cambará do Sul|RS", "Nova Petrópolis|RS", "São Francisco de Paula|RS",
  "Foz do Iguaçu|PR", "Curitiba|PR", "Morretes|PR", "Ilha do Mel|PR", "Guaratuba|PR",
  "Balneário Camboriú|SC", "Bombinhas|SC", "Itajaí|SC", "Blumenau|SC", "Pomerode|SC",
  "São Francisco do Sul|SC", "Garopaba|SC", "Imbituba|SC", "Praia do Rosa|SC",
  "Urubici|SC", "São Joaquim|SC", "Florianópolis|SC",
  // Centro-Oeste
  "Chapada dos Veadeiros|GO", "Alto Paraíso de Goiás|GO", "Pirenópolis|GO", "Caldas Novas|GO",
  "Rio Quente|GO", "Cidade de Goiás|GO",
  "Bonito|MS", "Pantanal|MS", "Corumbá|MS", "Miranda|MS",
  "Chapada dos Guimarães|MT", "Nobres|MT", "Cáceres|MT", "Alta Floresta|MT",
  // Norte
  "Alter do Chão|PA", "Santarém|PA", "Ilha do Marajó|PA", "Salinópolis|PA",
  "Presidente Figueiredo|AM", "Novo Airão|AM", "Parintins|AM",
  "Jalapão|TO", "Mateiros|TO", "Taquaruçu|TO",
  "Serra do Tepequém|RR", "Boa Vista|RR",
  // Estados e regiões (busca por estado)
  "Pernambuco|PE", "Rio Grande do Norte|RN", "Paraíba|PB", "Ceará|CE", "Alagoas|AL",
  "Bahia|BA", "Maranhão|MA", "Piauí|PI", "Sergipe|SE", "Minas Gerais|MG",
  "Espírito Santo|ES", "Paraná|PR", "Santa Catarina|SC", "Rio Grande do Sul|RS",
  "Goiás|GO", "Mato Grosso|MT", "Mato Grosso do Sul|MS", "Pará|PA", "Amazonas|AM",
  "Tocantins|TO", "Rondônia|RO", "Acre|AC", "Amapá|AP", "Roraima|RR",
  "Serra Gaúcha|RS", "Litoral Norte do Rio Grande do Norte|RN", "Litoral Sul do Rio Grande do Norte|RN",
];

export interface Localidade {
  label: string;
  detail: string;
}

export const LOCALIDADES: Localidade[] = RAW.map((raw) => {
  const [label = raw, uf = ""] = raw.split("|");
  return { label, detail: uf };
});

function normText(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9 ]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function editDistance(a: string, b: string): number {
  const dist: number[][] = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) dist[0]![j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dist[i]![j] = Math.min(dist[i - 1]![j]! + 1, dist[i]![j - 1]! + 1, dist[i - 1]![j - 1]! + cost);
    }
  }
  return dist[a.length]![b.length]!;
}

/**
 * Suggestions while typing: prefix first, then contained words, then
 * typo-tolerant (small edit distance on the first word). Accent- and
 * case-insensitive. Returns at most 8.
 */
export function suggestLocalidades(query: string): Localidade[] {
  const q = normText(query);
  if (q.length < 2) return [];
  const scored: { loc: Localidade; score: number }[] = [];
  for (const loc of LOCALIDADES) {
    const name = normText(loc.label);
    let score = -1;
    if (name.startsWith(q)) score = 100 - name.length;
    else if (name.split(" ").some((w) => w.startsWith(q))) score = 60 - name.length;
    else if (name.includes(q)) score = 40 - name.length;
    else if (q.length >= 4) {
      const first = name.split(" ")[0] ?? "";
      const allowed = q.length >= 7 ? 2 : 1;
      if (Math.abs(first.length - q.length) <= allowed && editDistance(q, first) <= allowed) {
        score = 20 - name.length;
      }
    }
    if (score >= 0) scored.push({ loc, score });
  }
  const seen = new Set<string>();
  return scored
    .sort((a, b) => b.score - a.score)
    .filter(({ loc }) => {
      const key = `${normText(loc.label)}|${loc.detail}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .slice(0, 8)
    .map(({ loc }) => loc);
}
