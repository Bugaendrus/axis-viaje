import { GhostButton, GoldButton, SectionTitle } from "./ui";

// ---------------------------------------------------------------------------
// Radar Axis Viaje — página pública de conteúdo da plataforma (#/radar).
// Edição nº 1 (dezembro de 2026): os destinos brasileiros mais buscados para
// o Réveillon e o verão 2026/27, em síntese dos levantamentos publicados
// pelas próprias plataformas e pela imprensa do setor. Cada número aparece
// com a sua fonte — o Radar não funde os rankings num ranking "oficial":
// cada plataforma mede uma coisa (busca de voo, busca de hospedagem, venda
// de operadora, reserva de passeio, busca de ônibus) e o nº 1 muda conforme
// o método. Conteúdo editorial público: nenhum dado interno, nenhuma nota
// do modelo AXIS, nenhuma menção a parceria ou comissão.
// ---------------------------------------------------------------------------

type RadarRow = { pos: number; destino: string; sustento: string };

const RANKING: RadarRow[] = [
  { pos: 1, destino: "Rio de Janeiro (RJ)", sustento: "1º na Decolar (buscas de janeiro), 1º na Booking (hospedagem), 1º no KAYAK (hospedagem de verão), 1º na Braztoa (vendas de Réveillon), 1º na Buser (buscas de ônibus), 2º na Civitatis, 4º no KAYAK (voos de Réveillon)" },
  { pos: 2, destino: "Maceió (AL)", sustento: "1º na Braztoa (vendas de férias), 1º na CVC (reservas de verão), 2º na Decolar, 2º no KAYAK (hospedagem), 2º na Booking (voos), 3º no KAYAK (voos de Réveillon)" },
  { pos: 3, destino: "Recife (PE)", sustento: "1º no KAYAK (voos de Réveillon), 1º na Booking (voos), 1º na Civitatis (reservas de passeios), 2º na CVC (reservas), 4º na Decolar" },
  { pos: 4, destino: "Salvador (BA)", sustento: "2º no KAYAK (voos de Réveillon), 3º na Booking (voos), 3º no KAYAK (hospedagem), 5º na Decolar; destino brasileiro mais bem colocado no Year in Search 2026 do Google (5º em crescimento anual)" },
  { pos: 5, destino: "São Paulo (SP)", sustento: "1º no KAYAK (voos de verão), 1º na Buser (reservas de ônibus), 3º na Decolar" },
  { pos: 6, destino: "Fortaleza (CE)", sustento: "1º no levantamento Uniglobe/Loupit (base de viagens corporativas), 4º na Braztoa (Réveillon), 5º na Booking (voos), 5º na CVC (reservas)" },
  { pos: 7, destino: "Florianópolis (SC)", sustento: "3º na Booking (hospedagem), 8º na Buser, 10º na Decolar, 10º no KAYAK (voos de Réveillon)" },
  { pos: 8, destino: "Porto Seguro (BA)", sustento: "2º no Uniglobe/Loupit, 3º na CVC (reservas e acessos ao portal), 6º no KAYAK (hospedagem), 8º na Decolar" },
  { pos: 9, destino: "João Pessoa (PB)", sustento: "5º na Booking (hospedagem), 5º no KAYAK (hospedagem), 9º na Decolar, 9º na CVC (reservas)" },
  { pos: 10, destino: "Natal (RN)", sustento: "4º na CVC (acessos ao portal), 6º na CVC (reservas), 7º na Decolar, 8º no KAYAK (voos de Réveillon)" },
  { pos: 11, destino: "Porto de Galinhas (PE)", sustento: "1º na CVC (acessos ao portal), top 5 da Braztoa nos três períodos (Natal, Réveillon e férias), 14º na Decolar" },
  { pos: 12, destino: "Gramado (RS)", sustento: "1º na Braztoa (vendas de Natal), 3º na Braztoa (vendas de Réveillon), 15º na Decolar — vende muito via operadora, aparece menos nas buscas" },
  { pos: 13, destino: "Foz do Iguaçu (PR)", sustento: "4º na Civitatis, 10º na CVC (reservas), 13º na Decolar; maior crescimento do KAYAK para o Réveillon (+42%)" },
  { pos: 14, destino: "Cabo Frio (RJ)", sustento: "3º na Buser (buscas), 4º na Booking (hospedagem) — destino de carro, fora dos rankings de voos" },
  { pos: 15, destino: "Ubatuba (SP)", sustento: "2º na Booking (hospedagem) — a posição mais alta de um destino do litoral paulista em qualquer lista" },
  { pos: 16, destino: "Porto Alegre (RS)", sustento: "4º na CVC (reservas), 7º no KAYAK (voos de Réveillon), 12º na Decolar — reserva acima do que as buscas sugerem" },
  { pos: 17, destino: "Balneário Camboriú (SC)", sustento: "7º na Civitatis, 9º na CVC (acessos ao portal)" },
  { pos: 18, destino: "Belo Horizonte (MG)", sustento: "4º na Buser (buscas), 20º na Decolar; entre os voos mais baratos do KAYAK na temporada" },
  { pos: 19, destino: "Brasília (DF)", sustento: "5º na Civitatis, 11º na Decolar; voo mais barato do KAYAK para o Réveillon (R$ 964)" },
  { pos: 20, destino: "Curitiba (PR)", sustento: "6º na Civitatis, 16º na Decolar" },
];

const ASCENSAO: { titulo: string; texto: string }[] = [
  {
    titulo: "Gaspar (SC) — +2.415% (Decolar, janeiro)",
    texto: "O maior crescimento percentual do país nas buscas para janeiro, puxado por resorts e parques aquáticos. A base de partida é pequena: é sinal de procura explodindo, não de destino gigante.",
  },
  {
    titulo: "Foz do Iguaçu (PR) — +42% (KAYAK, Réveillon)",
    texto: "A maior alta nacional em buscas de voos para o Réveillon, também em procura crescente na Braztoa e 4º lugar em reservas de passeios na Civitatis. É a surpresa mais consistente entre as fontes.",
  },
  {
    titulo: "Serra de carro (Decolar, janeiro)",
    texto: "Petrópolis +115%, Monte Verde +86%, Poços de Caldas +56% e Campos do Jordão +37%. Nenhum deles entra em ranking absoluto — o dado é o crescimento.",
  },
  {
    titulo: "Litoral alternativo (Decolar, janeiro)",
    texto: "Japaratinga (AL) +169%, Búzios (RJ) +113% e Maraú (BA) +81% crescem bem acima dos destinos consagrados.",
  },
  {
    titulo: "Bonito (MS)",
    texto: "3º lugar em reservas de passeios para o Réveillon na Civitatis e entre os 10 destinos que mais cresceram no Year in Search 2026 do Google.",
  },
  {
    titulo: "Maragogi e São Miguel dos Milagres (AL)",
    texto: "Apontados pela Braztoa como destinos de procura crescente para o Réveillon; Maragogi também é o 8º em crescimento no Year in Search do Google.",
  },
];

// ---------------------------------------------------------------------------
// Feriados, pontes e eventos de 2027 (ampliação aprovada em 25/12/2026).
// Feriados nacionais pela lei federal (Leis 662/1949, 6.802/1980,
// 14.759/2023 e 9.093/1995); Carnaval e Corpus Christi são ponto facultativo
// federal — em muitas cidades viram feriado por lei local, e na prática
// funcionam como feriado prolongado. Datas móveis calculadas da Páscoa de
// 28/03/2027. Eventos: datas anunciadas pelos organizadores quando já
// publicadas; as demais vêm marcadas "a confirmar" pela tradição da festa.
// Nenhum preço: valor de viagem se monta na pesquisa, com a nota explicada.
// ---------------------------------------------------------------------------

type FeriadoRow = { data: string; nome: string; rende: string; destinos: string };

const FERIADOS_2027: FeriadoRow[] = [
  { data: "1º jan · sexta", nome: "Confraternização Universal", rende: "3 dias (sex–dom), sem gastar folga", destinos: "Réveillon em Natal (RN), Fortaleza (CE), João Pessoa (PB) e Florianópolis (SC)" },
  { data: "8–9 fev · seg–ter", nome: "Carnaval (ponto facultativo)", rende: "4 dias (sáb–ter); com a Quarta de Cinzas, a semana quase inteira", destinos: "Salvador (BA), Recife e Olinda (PE), Rio de Janeiro (RJ) — ou o Carnaval de descanso em Touros e São Miguel do Gostoso (RN)" },
  { data: "26 mar · sexta", nome: "Sexta-feira Santa (Páscoa dia 28)", rende: "3 dias (sex–dom), sem gastar folga", destinos: "Gramado (RS), Ouro Preto (MG), Pirenópolis (GO) e o litoral do Nordeste" },
  { data: "21 abr · quarta", nome: "Tiradentes", rende: "Ponte dos dois lados: 5 dias (sáb–qua ou qua–dom) com 2 folgas", destinos: "Ouro Preto (MG), Brasília (DF), Bonito (MS) e Foz do Iguaçu (PR)" },
  { data: "1º mai · sábado", nome: "Dia do Trabalho", rende: "Cai no sábado — não rende ponte em 2027", destinos: "Fim de semana comum: destinos de carro perto de casa" },
  { data: "27 mai · quinta", nome: "Corpus Christi (ponto facultativo)", rende: "4 dias (qui–dom) com 1 folga na sexta", destinos: "Porto de Galinhas (PE), Maragogi (AL), Jericoacoara (CE) e Balneário Camboriú (SC)" },
  { data: "7 set · terça", nome: "Independência", rende: "4 dias (sáb–ter) com 1 folga na segunda", destinos: "Natal (RN), Maceió (AL), Porto Seguro (BA) e Ubatuba (SP)" },
  { data: "12 out · terça", nome: "Nossa Senhora Aparecida", rende: "4 dias (sáb–ter) com 1 folga na segunda", destinos: "Aparecida (SP) na festa da padroeira; Belém (PA) no Círio de Nazaré; Cabo Frio (RJ)" },
  { data: "2 nov · terça", nome: "Finados", rende: "4 dias (sáb–ter) com 1 folga na segunda", destinos: "João Pessoa (PB), Recife (PE), Curitiba (PR) e Belo Horizonte (MG)" },
  { data: "15 nov · segunda", nome: "Proclamação da República", rende: "3 dias (sáb–seg), sem gastar folga", destinos: "Fortaleza (CE), Salvador (BA), São Paulo (SP) e Florianópolis (SC)" },
  { data: "20 nov · sábado", nome: "Consciência Negra", rende: "Cai no sábado — não rende ponte em 2027", destinos: "Fim de semana comum: destinos de carro perto de casa" },
  { data: "25 dez · sábado", nome: "Natal", rende: "Cai no sábado; o Réveillon 2027/28 cai na sexta (31/12)", destinos: "Semana de festas: reserve cedo os destinos do topo deste Radar" },
];

type EventoRow = { quando: string; titulo: string; texto: string };

const EVENTOS_2027: EventoRow[] = [
  {
    quando: "5–9 de fevereiro",
    titulo: "Carnaval — Salvador, Recife/Olinda e Rio de Janeiro",
    texto: "Os três carnavais de rua mais procurados do país, cada um com a sua cara: trio elétrico em Salvador, frevo e maracatu em Recife e Olinda, blocos e Sapucaí no Rio. Quem quer o feriado sem multidão encontra o contraponto no litoral do Rio Grande do Norte, em Touros e São Miguel do Gostoso.",
  },
  {
    quando: "Junho · São João dia 24 (quinta)",
    titulo: "Festas juninas — Mossoró (RN), São Luís (MA) e Aracaju (SE)",
    texto: "Junho inteiro de forró, quadrilha e comida de milho no Nordeste. Mossoró faz o Mossoró Cidade Junina, São Luís celebra o Bumba Meu Boi e Aracaju o Forró Caju. O dia 24 cai numa quinta: com a sexta de folga, são 4 dias de festa. Programação oficial de cada cidade sai mais perto da data.",
  },
  {
    quando: "25–27 de junho",
    titulo: "Festival de Parintins (AM) — 60 anos",
    texto: "Três noites de boi-bumbá no Bumbódromo, Caprichoso contra Garantido, na edição de 60 anos do festival. Parintins só se alcança de avião ou barco — a viagem se planeja com meses de antecedência, e Manaus é a porta de entrada natural.",
  },
  {
    quando: "Agosto · a confirmar",
    titulo: "Festival de Cinema de Gramado (RS)",
    texto: "O festival de cinema mais tradicional do país ocupa Gramado em agosto, no auge do inverno da serra gaúcha. As datas da edição de 2027 ainda serão anunciadas pela organização; a cidade, por si só, já vale a viagem na estação fria.",
  },
  {
    quando: "9 de outubro (sábado)",
    titulo: "Círio de Nazaré — Belém (PA)",
    texto: "Uma das maiores procissões religiosas do Brasil, sempre no segundo sábado de outubro, com a cidade inteira em festa e a gastronomia paraense no centro da mesa. A quadra nazarena movimenta Belém por cerca de duas semanas.",
  },
  {
    quando: "6–24 de outubro",
    titulo: "Oktoberfest de Blumenau (SC)",
    texto: "A maior festa alemã das Américas, no Parque Vila Germânica, com datas já anunciadas para 2027. Dá para combinar com o litoral catarinense: Balneário Camboriú e Florianópolis ficam a poucas horas de carro.",
  },
];

export function RadarSection({ onClose }: { onClose?: () => void }) {
  return (
    <article className="py-6">
      <div className="mb-6">
        <GhostButton onClick={onClose}>← Voltar</GhostButton>
      </div>

      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--accent-2)]">Radar Axis Viaje · Edição nº 1</p>
      <h1 className="font-display mt-3 text-3xl font-semibold leading-tight text-[var(--text)] sm:text-4xl">
        Os destinos mais buscados do Brasil para o Réveillon e o verão 2026/27
      </h1>
      <p className="mt-3 text-sm text-[var(--dim)]">
        Dezembro de 2026 · Levantamento da Axis Viaje a partir de 10 pesquisas publicadas por plataformas de viagem e
        imprensa do setor entre novembro e dezembro de 2026.
      </p>
      <div className="mt-4 h-px w-16 bg-[var(--accent)]" />

      <div className="mt-6 space-y-4 text-base leading-relaxed text-[var(--text)]">
        <p>
          Para onde o Brasil quer viajar na virada do ano? A Axis Viaje reuniu os levantamentos que as próprias
          plataformas publicaram nesta temporada — buscas de voos e de hospedagem, vendas de operadoras, reservas de
          passeios e buscas de ônibus — e montou o retrato mais completo disponível neste momento. Não é um ranking
          só: cada fonte mede uma coisa, e é justamente o cruzamento delas que mostra o momento.
        </p>
        <p>
          O topo tem consenso: <strong>Rio de Janeiro, Maceió, Recife, Salvador, Fortaleza, São Paulo e
          Florianópolis</strong> aparecem na frente em quase todas as listas. O Rio é o nº 1 na Decolar (buscas para
          janeiro), na Booking (hospedagem), no KAYAK (hospedagem de verão), na Braztoa (vendas de Réveillon) e na
          Buser (buscas de ônibus). Recife lidera onde a viagem já virou ação: é o nº 1 em voos de Réveillon no KAYAK
          e na Booking e em reservas de passeios na Civitatis. Maceió é o nº 1 em vendas de férias da Braztoa e em
          reservas de verão da CVC.
        </p>
      </div>

      <div className="mt-8 rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-5">
        <h2 className="font-display text-lg font-semibold text-[var(--text)]">O que os dados mostram</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--text)]">
          <li>
            <strong>O Nordeste domina os voos e as vendas de operadoras</strong> — ocupa de 6 a 8 dos 10 primeiros
            lugares, conforme a fonte (KAYAK, Booking, Braztoa, CVC).
          </li>
          <li>
            <strong>O Sudeste e o Sul dominam as buscas de hospedagem e de ônibus</strong>, puxados por destinos de
            carro: Ubatuba é o 2º em hospedagem na Booking e Cabo Frio é o 3º em buscas na Buser — e nenhum dos dois
            aparece nos rankings de voos.
          </li>
          <li>
            <strong>Custo-benefício e viagem curta são os movimentos da temporada</strong>: segundo a Decolar
            (15/12/2026), os destinos acessíveis de carro e com melhor custo-benefício estão entre os que mais crescem
            nas buscas para janeiro.
          </li>
          <li>
            <strong>Gramado vende mais do que aparece</strong>: é o nº 1 em vendas de Natal e o 3º em vendas de
            Réveillon das operadoras (Braztoa), mas apenas o 15º nas buscas da Decolar — venda por operadora e busca
            online são termômetros diferentes.
          </li>
        </ul>
      </div>

      <div className="mt-10">
        <SectionTitle sub="Síntese da Axis Viaje a partir das 10 fontes — a ordem reflete frequência e posição média nas listas publicadas entre 04/11 e 17/12/2026. Ao lado de cada destino, onde ele aparece no topo.">
          Os 20 destinos mais buscados
        </SectionTitle>
        <div className="overflow-x-auto rounded-[10px] border border-[var(--border)]">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead>
              <tr className="bg-[var(--surface-2)] text-[var(--dim)]">
                <th className="px-3 py-2 font-medium">#</th>
                <th className="px-3 py-2 font-medium">Destino</th>
                <th className="px-3 py-2 font-medium">Onde aparece no topo</th>
              </tr>
            </thead>
            <tbody>
              {RANKING.map((r) => (
                <tr key={r.pos} className="border-t border-[var(--border)] align-top">
                  <td className="px-3 py-2 font-semibold text-[var(--accent-2)]">{r.pos}</td>
                  <td className="px-3 py-2 font-medium">{r.destino}</td>
                  <td className="px-3 py-2 text-[var(--dim)]">{r.sustento}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-[var(--dim)]">
          Logo abaixo do corte: Aracaju, Búzios, Arraial do Cabo, Guarapari, Vitória, São Luís, Belém e Jericoacoara
          aparecem entre os primeiros em pelo menos uma das fontes.
        </p>
      </div>

      <div className="mt-10">
        <SectionTitle sub="Quem não está no topo — ainda — mas cresce mais rápido que todo mundo.">
          Em ascensão
        </SectionTitle>
        <div className="space-y-4">
          {ASCENSAO.map((a) => (
            <div key={a.titulo} className="rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-4">
              <p className="font-semibold text-[var(--accent-2)]">{a.titulo}</p>
              <p className="mt-1 text-sm leading-relaxed text-[var(--text)]">{a.texto}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-10">
        <SectionTitle sub="Feriado que cai na terça ou na quinta vira ponte: emendando com o fim de semana, rende 4 dias de viagem gastando 1 dia de folga. Em 2027 são três pontes assim — 7 de setembro, 12 de outubro e 2 de novembro — mais o Corpus Christi de quinta-feira.">
          Feriados e pontes de 2027
        </SectionTitle>
        <div className="overflow-x-auto rounded-[10px] border border-[var(--border)]">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead>
              <tr className="bg-[var(--surface-2)] text-[var(--dim)]">
                <th className="px-3 py-2 font-medium">Data</th>
                <th className="px-3 py-2 font-medium">Feriado</th>
                <th className="px-3 py-2 font-medium">Quanto rende</th>
                <th className="px-3 py-2 font-medium">Destinos que combinam</th>
              </tr>
            </thead>
            <tbody>
              {FERIADOS_2027.map((f) => (
                <tr key={f.nome} className="border-t border-[var(--border)] align-top">
                  <td className="px-3 py-2 font-semibold text-[var(--accent-2)]">{f.data}</td>
                  <td className="px-3 py-2 font-medium">{f.nome}</td>
                  <td className="px-3 py-2">{f.rende}</td>
                  <td className="px-3 py-2 text-[var(--dim)]">{f.destinos}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-[var(--dim)]">
          Feriados nacionais pela lei federal; Carnaval e Corpus Christi são ponto facultativo federal e, em muitas
          cidades, feriado por lei local — confira o calendário da sua cidade antes de fechar a viagem. Junho, julho
          e agosto de 2027 não têm feriado nacional: são os meses das festas juninas, das férias escolares e dos
          festivais abaixo.
        </p>
      </div>

      <div className="mt-10">
        <SectionTitle sub="As festas que movem o Brasil em 2027 — para montar a viagem em volta da data, não o contrário.">
          Eventos e festas de 2027
        </SectionTitle>
        <div className="space-y-4">
          {EVENTOS_2027.map((e) => (
            <div key={e.titulo} className="rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-2)]">{e.quando}</p>
              <p className="mt-1 font-semibold text-[var(--text)]">{e.titulo}</p>
              <p className="mt-1 text-sm leading-relaxed text-[var(--text)]">{e.texto}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs text-[var(--dim)]">
          Datas anunciadas pelos organizadores quando já publicadas; as marcadas “a confirmar” seguem a tradição de
          cada festa e serão atualizadas neste Radar quando a programação oficial sair.
        </p>
      </div>

      <div className="mt-10">
        <SectionTitle>Como este levantamento foi feito</SectionTitle>
        <div className="space-y-4 text-sm leading-relaxed text-[var(--text)]">
          <p>
            O Radar Axis Viaje cruza 10 levantamentos publicados entre 4 de novembro e 17 de dezembro de 2026:
            Decolar (buscas para janeiro de 2027, 15/12), KAYAK (voos de Natal/Réveillon, 05/12; voos e hospedagem de
            verão, 14/12), Booking.com (buscas de hospedagem e voos para 20/12–31/01, 04/12), Braztoa (vendas das
            operadoras para Natal, Réveillon e férias, 15/12), CVC (reservas de verão, 10/12; acessos ao portal,
            set/2026), Civitatis (reservas de passeios para o Réveillon, 17/12), Buser (buscas rodoviárias para
            26–31/12, 08/12), Uniglobe/Loupit (buscas de novembro, base de viagens corporativas, 08/12), Google Year
            in Search 2026 (crescimento anual de buscas, 09/12) e Airbnb (destinos em alta para as festas, 26/11).
          </p>
          <p>
            <strong>Não existe um ranking único.</strong> Cada plataforma mede uma etapa diferente da viagem — busca
            de voo, busca de hospedagem, venda fechada, reserva de passeio, busca de ônibus — e o nº 1 muda conforme o
            método: o Rio lidera cinco listas, Recife três, Maceió duas. Por isso cada posição da tabela acima vem
            acompanhada das fontes que a sustentam, sem fundir tudo num número só.
          </p>
          <p>
            Duas ausências honestas: não há relatório do Google Trends específico desta semana — o dado do Google é o
            balanço anual de crescimento, não um termômetro do Réveillon; e a Decolar não publicou, até 17/12, um
            ranking próprio de Réveillon 2026/27 (o que circula com data de 2025 é da temporada anterior e ficou fora
            desta síntese). Nenhuma fonte publica um recorte direto de demanda por faixa de preço para a temporada; o
            sinal de custo-benefício citado acima é o destaque do levantamento de janeiro da Decolar.
          </p>
        </div>
      </div>

      <div className="mt-12 rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-6 text-center">
        <p className="font-display text-xl font-semibold text-[var(--text)]">Escolheu o destino? Agora monte a viagem com nota explicada.</p>
        <p className="mx-auto mt-2 max-w-md text-sm text-[var(--dim)]">
          Na Axis Viaje, cada destino, hospedagem, passeio e restaurante tem nota de 0 a 10 com o motivo em linguagem
          simples — e a reserva é direta com a casa, sem intermediário.
        </p>
        <div className="mt-4 flex justify-center">
          <GoldButton onClick={onClose}>Planejar minha viagem</GoldButton>
        </div>
        <p className="mt-3 text-xs text-[var(--dim)]">axis-viaje.com.br</p>
      </div>
    </article>
  );
}
