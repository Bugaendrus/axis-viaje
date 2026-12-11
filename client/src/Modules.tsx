// Axis Viaje modules: Passeios, Restaurantes com cardápio e reserva de
// mesa, and the editable day-by-day Roteiro. All data comes from the server
// catalog (registered by the Axis Viaje team); prices/dishes are only what the
// houses publish — where nothing was collected, the card says so and why.

import { useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { FIELDS } from "./fields";
import { api } from "./api";
import {
  Field,
  GhostButton,
  GoldButton,
  SectionTitle,
  TICKET_BANDS,
  fmtBRL,
  inputCls,
  type Estab,
  type Hotel,
  type Itinerary,
  type ItineraryItem,
  type Tour,
} from "./ui";


function openUrl(url: string) {
  window.open(url, "_blank", "noopener");
}

function precoLabel(t: Tour): string {
  if (t.preco === null) return "Preço sob consulta com a operadora";
  if (t.precoTipo === "veiculo") return `${fmtBRL(t.preco)} por veículo`;
  if (t.precoTipo === "entrada") return `${fmtBRL(t.preco)} por pessoa (entrada)`;
  return `${fmtBRL(t.preco)} por pessoa`;
}

// ---------------------------------------------------------------------------
// Passeios

export function ToursSection({
  destId,
  destName,
  ticketBand,
  token,
}: {
  destId: string;
  destName: string;
  ticketBand: number;
  token: string | null;
}) {
  const tours = useQuery({
    queryKey: ["tours", destId, ticketBand],
    queryFn: () => api.listTours({ destId, ticketBand }),
  });
  const list = tours.data?.tours ?? [];

  return (
    <div className="mt-10">
      <SectionTitle sub={`Passeios cadastrados pela equipe Axis Viaje em ${destName}, ranqueados pela Nota AXIS. Reserva direta com a operadora — ao tocar num contato, a sua indicação fica registrada com o código do passeio.`}>
        Passeios no destino
      </SectionTitle>
      {tours.isPending && <p className="text-sm text-[var(--dim)]">Carregando os passeios…</p>}
      {tours.error && <p className="text-sm text-[var(--bad)]">Não consegui carregar os passeios agora. Tente de novo.</p>}
      {tours.data && list.length === 0 && (
        <p className="text-sm text-[var(--dim)]">
          Ainda não há passeios cadastrados para este destino. A equipe Axis Viaje cadastra os passeios por localidade, com preço publicado e contato direto da operadora — este destino entra na fila de coleta.
        </p>
      )}
      <div className="space-y-4">
        {list.map((t) => (
          <TourCard key={t.id} tour={t} token={token} />
        ))}
      </div>
    </div>
  );
}

function TourCard({ tour, token }: { tour: Tour; token: string | null }) {
  const [date, setDate] = useState("");
  const [people, setPeople] = useState("2");
  const [record, setRecord] = useState<{ code: string; voucherCode: string } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const contact = useMutation({
    mutationFn: (channel: "whatsapp" | "site" | "telefone" | "email") =>
      api.registerTourContact({
        token,
        tourId: tour.id,
        channel,
        date: date || null,
        people: Math.max(1, Number(people) || 1),
      }),
    onError: () => setError("Não consegui registrar a indicação agora. O contato continua disponível — tente de novo em instantes."),
  });

  const openContact = (channel: "whatsapp" | "site" | "telefone" | "email") => {
    contact.mutate(channel, {
      onSuccess: (res) => {
        if (!res.ok) {
          setError(res.error ?? "Não consegui registrar a indicação.");
          return;
        }
        setError(null);
        if (res.code && res.voucherCode) setRecord({ code: res.code, voucherCode: res.voucherCode });
        const message = res.message ?? "";
        let url: string | null = null;
        if (channel === "whatsapp" && tour.whats) url = `https://wa.me/${tour.whats}?text=${encodeURIComponent(message)}`;
        else if (channel === "site") url = tour.site;
        else if (channel === "telefone" && tour.tel) url = `tel:${tour.tel.replace(/[^+\d]/g, "")}`;
        else if (channel === "email" && tour.email)
          url = `mailto:${tour.email}?subject=${encodeURIComponent(`Reserva de passeio — vim pela Axis Viaje (${res.voucherCode ?? ""})`)}&body=${encodeURIComponent(message)}`;
        if (url) openUrl(url);
      },
    });
  };

  return (
    <article className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="font-display text-xl font-semibold">{tour.name}</h3>
          <p className="text-sm text-[var(--dim)]">
            {tour.tipo}
            {tour.operadora ? ` · ${tour.operadora}` : ""}
          </p>
        </div>
        <div className="shrink-0 text-right">
          <p className="font-display text-3xl font-bold text-[var(--accent-2)]">{tour.notaAxis.toFixed(1)}</p>
          <p className="text-xs text-[var(--dim)]">Nota AXIS</p>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
        <span>
          Preço: <strong>{precoLabel(tour)}</strong>
        </span>
        {tour.duracao && <span className="text-[var(--dim)]">Duração: {tour.duracao}</span>}
        {tour.horarioSaida && <span className="text-[var(--dim)]">Saída: {tour.horarioSaida}</span>}
        {tour.rExt !== null && (
          <span className="text-[var(--dim)]">
            Nota de quem já foi: {tour.rExt.toLocaleString("pt-BR")}/5
            {tour.nAval !== null ? ` em ${tour.nAval.toLocaleString("pt-BR")} avaliações` : ""}
            {tour.fonteNota ? ` (${tour.fonteNota})` : ""}
          </span>
        )}
      </div>
      {tour.descricao && <p className="mt-2 text-sm text-[var(--dim)]">{tour.descricao}</p>}
      {tour.inclui && (
        <p className="mt-1 text-sm text-[var(--dim)]">
          <strong className="text-[var(--text)]">O que inclui:</strong> {tour.inclui}
        </p>
      )}
      {tour.pq && <p className="mt-2 text-sm text-[var(--dim)]">{tour.pq}</p>}
      {tour.ressalvas.length > 0 && (
        <ul className="mt-2 space-y-1">
          {tour.ressalvas.map((r) => (
            <li key={r} className="text-xs text-[var(--warn)]">Ressalva: {r}</li>
          ))}
        </ul>
      )}
      {tour.fonte && (
        <p className="mt-2 text-xs text-[var(--dim)]">
          Fonte: {tour.fonte}
          {tour.fonteUrl ? (
            <>
              {" · "}
              <a className="underline decoration-[var(--accent)] underline-offset-2" href={tour.fonteUrl} target="_blank" rel="noopener">
                ver a página da operadora
              </a>
            </>
          ) : null}
          . Preço de referência — confirme o valor final no contato direto.
        </p>
      )}

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <Field label="Data do passeio (opcional)">
          <input
            {...FIELDS.registerTourContact.date}
            className={inputCls}
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            aria-label={`Data do passeio ${tour.name}`}
          />
        </Field>
        <Field label="Pessoas">
          <input
            {...FIELDS.registerTourContact.people}
            className={inputCls}
            type="number"
            inputMode="numeric"
            value={people}
            onChange={(e) => setPeople(e.target.value)}
            aria-label={`Pessoas no passeio ${tour.name}`}
          />
        </Field>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {tour.whats && (
          <GoldButton onClick={() => openContact("whatsapp")} disabled={contact.isPending}>
            Reservar no WhatsApp
          </GoldButton>
        )}
        {tour.site && (
          <GhostButton onClick={() => openContact("site")} disabled={contact.isPending}>
            Site da operadora
          </GhostButton>
        )}
        {tour.tel && (
          <GhostButton onClick={() => openContact("telefone")} disabled={contact.isPending}>
            Ligar {tour.tel}
          </GhostButton>
        )}
        {tour.email && (
          <GhostButton onClick={() => openContact("email")} disabled={contact.isPending}>
            E-mail da operadora
          </GhostButton>
        )}
      </div>
      <p className="mt-2 text-xs text-[var(--dim)]">
        Reserva direta com a operadora, sem intermediário — a Axis Viaje registra a sua indicação com o código do passeio para a gestão interna.
      </p>
      {record && (
        <p role="status" className="mt-2 rounded-[10px] border border-[var(--ok)] px-3 py-2 text-sm text-[var(--ok)]">
          Indicação registrada: {record.code} · código do passeio {record.voucherCode}. Apresente o código ao falar com a operadora.
        </p>
      )}
      {error && <p role="alert" className="mt-2 text-sm text-[var(--bad)]">{error}</p>}
    </article>
  );
}

// ---------------------------------------------------------------------------
// Restaurantes com cardápio + reserva de mesa antecipada

export function RestaurantsSection({
  destId,
  destName,
  ticketBand,
  setTicketBand,
  token,
}: {
  destId: string;
  destName: string;
  ticketBand: number;
  setTicketBand: (band: number) => void;
  token: string | null;
}) {
  const estabs = useQuery({
    queryKey: ["estabs", destId, ticketBand],
    queryFn: () => api.listEstablishments({ destId, ticketBand }),
  });
  const list = estabs.data?.establishments ?? [];

  return (
    <div className="mt-10">
      <SectionTitle sub={`Casas de ${destName} ranqueadas pela Nota AXIS para a faixa de gasto escolhida, com cardápio publicado e reserva de mesa antecipada direto com a casa.`}>
        Restaurantes e bares no destino
      </SectionTitle>
      <div className="mb-4 max-w-xs">
        <Field label="Faixa de gasto por pessoa">
          <select className={inputCls} value={ticketBand} onChange={(e) => setTicketBand(Number(e.target.value))} aria-label="Faixa de gasto por pessoa">
            {TICKET_BANDS.map((t) => (
              <option key={t.id} value={t.id}>{t.label}</option>
            ))}
          </select>
        </Field>
      </div>
      {estabs.isPending && <p className="text-sm text-[var(--dim)]">Carregando os restaurantes…</p>}
      {estabs.error && <p className="text-sm text-[var(--bad)]">Não consegui carregar os restaurantes agora. Tente de novo.</p>}
      {estabs.data && list.length === 0 && (
        <p className="text-sm text-[var(--dim)]">
          Ainda não há restaurantes cadastrados para este destino. A equipe Axis Viaje cadastra as casas por localidade, com cardápio publicado e contato direto.
        </p>
      )}
      <div className="space-y-4">
        {list.map((e) => (
          <RestaurantCard key={e.id} estab={e} token={token} />
        ))}
      </div>
    </div>
  );
}

function RestaurantCard({ estab, token }: { estab: Estab; token: string | null }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("20:00");
  const [people, setPeople] = useState("2");
  const [record, setRecord] = useState<{ code: string; voucherCode: string } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const reserve = useMutation({
    mutationFn: (channel: "whatsapp" | "site" | "telefone" | "email") =>
      api.registerTableReservation({
        token,
        establishmentId: estab.id,
        channel,
        date,
        time,
        people: Math.max(1, Number(people) || 1),
      }),
    onError: () => setError("Não consegui registrar a reserva agora. O contato continua disponível — tente de novo em instantes."),
  });

  const openContact = (channel: "whatsapp" | "site" | "telefone" | "email") => {
    if (!date) {
      setError("Escolha a data da reserva para a casa receber o pedido completo (data, horário e pessoas).");
      return;
    }
    reserve.mutate(channel, {
      onSuccess: (res) => {
        if (!res.ok) {
          setError(res.error ?? "Não consegui registrar a reserva.");
          return;
        }
        setError(null);
        if (res.code && res.voucherCode) setRecord({ code: res.code, voucherCode: res.voucherCode });
        const message = res.message ?? "";
        let url: string | null = null;
        if (channel === "whatsapp" && estab.whats) url = `https://wa.me/${estab.whats}?text=${encodeURIComponent(message)}`;
        else if (channel === "site") url = estab.site;
        else if (channel === "telefone" && estab.tel) url = `tel:${estab.tel.replace(/[^+\d]/g, "")}`;
        else if (channel === "email" && estab.email)
          url = `mailto:${estab.email}?subject=${encodeURIComponent(`Reserva de mesa — vim pela Axis Viaje (${res.voucherCode ?? ""})`)}&body=${encodeURIComponent(message)}`;
        if (url) openUrl(url);
      },
    });
  };

  const categories = [...new Set(estab.menu.map((m) => m.categoria ?? "Cardápio"))];

  return (
    <article className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="font-display text-xl font-semibold">{estab.name}</h3>
          <p className="text-sm text-[var(--dim)]">
            {estab.tipo}
            {estab.ticket !== null ? ` · ticket médio ${fmtBRL(estab.ticket)}` : " · ticket a confirmar"}
          </p>
          {estab.endereco && <p className="text-sm text-[var(--dim)]">{estab.endereco}</p>}
        </div>
        <div className="shrink-0 text-right">
          <p className="font-display text-3xl font-bold text-[var(--accent-2)]">{estab.notaAxis.toFixed(1)}</p>
          <p className="text-xs text-[var(--dim)]">Nota AXIS</p>
        </div>
      </div>
      {estab.pq && <p className="mt-2 text-sm text-[var(--dim)]">{estab.pq}</p>}
      {estab.ressalvas.length > 0 && (
        <ul className="mt-2 space-y-1">
          {estab.ressalvas.map((r) => (
            <li key={r} className="text-xs text-[var(--warn)]">Ressalva: {r}</li>
          ))}
        </ul>
      )}

      <div className="mt-4">
        {estab.menu.length > 0 ? (
          <>
            <GhostButton onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? "Fechar o cardápio" : `Ver o cardápio (${estab.menu.length} pratos)`}
            </GhostButton>
            {menuOpen && (
              <div className="mt-3 rounded-[10px] bg-[var(--surface-2)] p-4">
                {categories.map((cat) => (
                  <div key={cat} className="mb-3 last:mb-0">
                    <p className="mb-1 text-xs font-semibold tracking-wide text-[var(--accent-2)]">{cat.toUpperCase()}</p>
                    <ul className="space-y-2">
                      {estab.menu
                        .filter((m) => (m.categoria ?? "Cardápio") === cat)
                        .map((m) => (
                          <li key={m.id} className="flex items-baseline justify-between gap-3 text-sm">
                            <span>
                              <strong>{m.nome}</strong>
                              {m.descricao && <span className="block text-xs text-[var(--dim)]">{m.descricao}</span>}
                            </span>
                            <span className="shrink-0 font-medium text-[var(--accent-2)]">
                              {m.preco !== null ? fmtBRL(m.preco) : "preço a confirmar"}
                            </span>
                          </li>
                        ))}
                    </ul>
                  </div>
                ))}
                {estab.cardapioFonte && (
                  <p className="mt-3 text-xs text-[var(--dim)]">
                    Fonte: {estab.cardapioFonte}
                    {estab.cardapioUrl ? (
                      <>
                        {" · "}
                        <a className="underline decoration-[var(--accent)] underline-offset-2" href={estab.cardapioUrl} target="_blank" rel="noopener">
                          ver o cardápio completo da casa
                        </a>
                      </>
                    ) : null}
                  </p>
                )}
              </div>
            )}
          </>
        ) : (
          <p className="text-sm text-[var(--dim)]">
            Cardápio a confirmar com a casa.
            {estab.cardapioFonte ? <span className="block text-xs">{estab.cardapioFonte}</span> : null}
          </p>
        )}
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <Field label="Data da reserva">
          <input
            {...FIELDS.registerTableReservation.date}
            className={inputCls}
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            aria-label={`Data da reserva no ${estab.name}`}
          />
        </Field>
        <Field label="Horário">
          <input
            {...FIELDS.registerTableReservation.time}
            className={inputCls}
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            aria-label={`Horário da reserva no ${estab.name}`}
          />
        </Field>
        <Field label="Pessoas">
          <input
            {...FIELDS.registerTableReservation.people}
            className={inputCls}
            type="number"
            inputMode="numeric"
            value={people}
            onChange={(e) => setPeople(e.target.value)}
            aria-label={`Pessoas na reserva no ${estab.name}`}
          />
        </Field>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {estab.whats && (
          <GoldButton onClick={() => openContact("whatsapp")} disabled={reserve.isPending}>
            Reservar mesa no WhatsApp
          </GoldButton>
        )}
        {estab.site && (
          <GhostButton onClick={() => openContact("site")} disabled={reserve.isPending}>
            Site da casa
          </GhostButton>
        )}
        {estab.tel && (
          <GhostButton onClick={() => openContact("telefone")} disabled={reserve.isPending}>
            Ligar {estab.tel}
          </GhostButton>
        )}
        {estab.email && (
          <GhostButton onClick={() => openContact("email")} disabled={reserve.isPending}>
            E-mail da casa
          </GhostButton>
        )}
      </div>
      <p className="mt-2 text-xs text-[var(--dim)]">
        Reserva antecipada direto com a casa: a mensagem já vai com restaurante, data, horário e número de pessoas, e a indicação fica registrada com o código da casa.
      </p>
      {record && (
        <p role="status" className="mt-2 rounded-[10px] border border-[var(--ok)] px-3 py-2 text-sm text-[var(--ok)]">
          Reserva registrada: {record.code} · código da casa {record.voucherCode}. A confirmação é da casa, na conversa direta.
        </p>
      )}
      {error && <p role="alert" className="mt-2 text-sm text-[var(--bad)]">{error}</p>}
    </article>
  );
}

// ---------------------------------------------------------------------------
// Roteiro dia a dia (sugestão editável)

const SLOT_LABEL: Record<string, string> = { manha: "Manhã", tarde: "Tarde", noite: "Noite" };
const SLOT_TIME: Record<string, string> = { manha: "09:00", tarde: "12:30", noite: "20:00" };

function addDays(iso: string, days: number): string {
  const d = new Date(`${iso}T00:00:00`);
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

export function ItinerarySection({
  destId,
  destName,
  nights,
  motivation,
  profile,
  teto,
  hotels,
  pinnedHotelId,
  token,
}: {
  destId: string;
  destName: string;
  nights: number;
  motivation: string;
  profile: string;
  teto: number;
  hotels: Hotel[];
  pinnedHotelId: number | null;
  token: string | null;
}) {
  const [people, setPeople] = useState("2");
  const [startDate, setStartDate] = useState("");
  const [hotelId, setHotelId] = useState<string>(pinnedHotelId ? String(pinnedHotelId) : "");
  const [data, setData] = useState<Itinerary | null>(null);
  const [items, setItems] = useState<ItineraryItem[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [savedCode, setSavedCode] = useState<string | null>(null);
  const [recordMsg, setRecordMsg] = useState<Record<string, string>>({});

  const peopleNum = Math.max(1, Number(people) || 1);

  const build = useMutation({
    mutationFn: () =>
      api.buildItinerary({
        destId,
        nights,
        motivation,
        profile,
        teto,
        people: peopleNum,
        hotelId: hotelId ? Number(hotelId) : null,
      }),
    onSuccess: (res) => {
      if (!res.ok) {
        setError(res.error ?? "Não consegui montar o roteiro.");
        return;
      }
      setError(null);
      setSavedCode(null);
      setRecordMsg({});
      setData(res);
      setItems(res.items);
    },
    onError: () => setError("Não consegui montar o roteiro agora. Tente de novo."),
  });

  const diaria = data?.hotel?.diaria ?? null;
  const hotelTotal = diaria !== null && data ? diaria * data.nights : null;
  const itemsTotal = items.reduce((a, i) => a + (i.cost ?? 0), 0);
  const total = (hotelTotal ?? 0) + itemsTotal;
  const tetoTotal = data?.tetoTotal ?? teto * peopleNum;
  const hasUnknownCost = diaria === null || items.some((i) => i.cost === null);

  const save = useMutation({
    mutationFn: () =>
      api.saveItinerary({
        token,
        destId,
        nights,
        motivation,
        profile,
        teto,
        totalEstimado: Math.round(total * 100) / 100,
        itemsJson: JSON.stringify({ hotel: data?.hotel ?? null, people: peopleNum, startDate: startDate || null, items }),
      }),
    onSuccess: (res) => {
      if (!res.ok || !res.code) {
        setError(res.error ?? "Não consegui salvar o roteiro.");
        return;
      }
      setError(null);
      setSavedCode(res.code);
    },
    onError: () => setError("Não consegui salvar o roteiro agora. Tente de novo."),
  });

  const tourCost = (t: Tour): number | null =>
    t.preco === null ? null : t.precoTipo === "veiculo" ? t.preco : Math.round(t.preco * peopleNum * 100) / 100;

  const swapItem = (item: ItineraryItem, value: string) => {
    if (!data) return;
    if (value === "livre") {
      setItems(items.map((i) => (i.id === item.id ? { ...i, kind: "livre", refId: null, title: "Horário livre", subtitle: "Tempo seu, sem compromisso marcado.", cost: 0, site: null, whats: null, tel: null } : i)));
      return;
    }
    const [kind, idTxt] = value.split(":");
    const id = Number(idTxt);
    if (kind === "passeio") {
      const t = data.tourPool.find((x) => x.id === id);
      if (!t) return;
      setItems(
        items.map((i) =>
          i.id === item.id
            ? {
                ...i,
                kind: "passeio",
                refId: t.id,
                title: t.name,
                subtitle: [t.duracao, t.horarioSaida].filter(Boolean).join(" · ") || "Horário a combinar com a operadora",
                cost: tourCost(t),
                site: t.site,
                whats: t.whats,
                tel: t.tel,
              }
            : i,
        ),
      );
    } else if (kind === "restaurante") {
      const r = data.restaurantPool.find((x) => x.id === id);
      if (!r) return;
      const label = item.slot === "noite" ? "Jantar" : item.slot === "tarde" ? "Almoço" : "Refeição";
      setItems(
        items.map((i) =>
          i.id === item.id
            ? {
                ...i,
                kind: "restaurante",
                refId: r.id,
                title: `${label} — ${r.name}`,
                subtitle: r.menu.length > 0 ? `Cardápio no app (${r.menu.length} pratos) · Nota AXIS ${r.notaAxis.toFixed(1)}` : `Cardápio a confirmar com a casa · Nota AXIS ${r.notaAxis.toFixed(1)}`,
                cost: r.ticket === null ? null : Math.round(r.ticket * peopleNum * 100) / 100,
                site: r.site,
                whats: r.whats,
                tel: r.tel,
              }
            : i,
        ),
      );
    }
  };

  const reserveItem = async (item: ItineraryItem, channel: "whatsapp" | "site" | "telefone") => {
    if (item.refId === null) return;
    const date = startDate ? addDays(startDate, item.day - 1) : null;
    try {
      if (item.kind === "passeio") {
        const res = await api.registerTourContact({ token, tourId: item.refId, channel, date, people: peopleNum });
        if (!res.ok) throw new Error(res.error ?? "falha");
        setRecordMsg({ ...recordMsg, [item.id]: `Indicação registrada: ${res.code} · código ${res.voucherCode}` });
        const url =
          channel === "whatsapp" && item.whats
            ? `https://wa.me/${item.whats}?text=${encodeURIComponent(res.message ?? "")}`
            : channel === "site"
              ? item.site
              : item.tel
                ? `tel:${item.tel.replace(/[^+\d]/g, "")}`
                : null;
        if (url) openUrl(url);
      } else if (item.kind === "restaurante") {
        if (!date) {
          setError("Escolha a data de início da viagem para reservar a mesa com data, horário e pessoas.");
          return;
        }
        const res = await api.registerTableReservation({
          token,
          establishmentId: item.refId,
          channel,
          date,
          time: SLOT_TIME[item.slot] ?? "20:00",
          people: peopleNum,
        });
        if (!res.ok) throw new Error(res.error ?? "falha");
        setRecordMsg({ ...recordMsg, [item.id]: `Reserva registrada: ${res.code} · código ${res.voucherCode}` });
        const url =
          channel === "whatsapp" && item.whats
            ? `https://wa.me/${item.whats}?text=${encodeURIComponent(res.message ?? "")}`
            : channel === "site"
              ? item.site
              : item.tel
                ? `tel:${item.tel.replace(/[^+\d]/g, "")}`
                : null;
        if (url) openUrl(url);
      }
    } catch {
      setError("Não consegui registrar a indicação agora. Tente de novo em instantes.");
    }
  };

  const reserveHotel = async (channel: "whatsapp" | "reserva" | "site" | "telefone") => {
    if (!data?.hotel) return;
    try {
      const res = await api.registerContact({
        token,
        hotelId: data.hotel.id,
        channel,
        checkin: startDate || null,
        checkout: startDate ? addDays(startDate, data.nights) : null,
      });
      if (!res.ok) throw new Error(res.error ?? "falha");
      setRecordMsg({ ...recordMsg, hotel: `Indicação registrada: ${res.code} · código da casa ${res.voucherCode}` });
      const url =
        channel === "whatsapp" && data.hotel.whats
          ? `https://wa.me/${data.hotel.whats}?text=${encodeURIComponent(res.message ?? "")}`
          : channel === "reserva"
            ? data.hotel.reserva
            : channel === "site"
              ? data.hotel.site
              : data.hotel.tel
                ? `tel:${data.hotel.tel.replace(/[^+\d]/g, "")}`
                : null;
      if (url) openUrl(url);
    } catch {
      setError("Não consegui registrar a indicação da hospedagem agora. Tente de novo.");
    }
  };

  const days = data ? Array.from({ length: data.nights }, (_, i) => i + 1) : [];

  return (
    <div className="mt-10">
      <SectionTitle sub={`O dia a dia da sua viagem a ${destName}: ${nights} ${nights === 1 ? "diária" : "diárias"}, na sua motivação e dentro do seu teto — com hospedagem, passeios e restaurantes do catálogo, sem encher o dia. É uma sugestão editável: troque, remova e reserve direto em cada item.`}>
        Roteiro da viagem
      </SectionTitle>
      <form
        className="grid gap-4 sm:grid-cols-3"
        onSubmit={(e) => {
          e.preventDefault();
          build.mutate();
        }}
      >
        <Field label="Pessoas">
          <input
            {...FIELDS.buildItinerary.people}
            className={inputCls}
            type="number"
            inputMode="numeric"
            value={people}
            onChange={(e) => setPeople(e.target.value)}
            aria-label="Pessoas no roteiro"
          />
        </Field>
        <Field label="Data de início (opcional)" hint="Usada nas reservas de passeio e mesa.">
          <input className={inputCls} type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} aria-label="Data de início da viagem" />
        </Field>
        <Field label="Hospedagem do roteiro">
          <select className={inputCls} value={hotelId} onChange={(e) => setHotelId(e.target.value)} aria-label="Hospedagem do roteiro">
            <option value="">A mais bem ranqueada do leque</option>
            {hotels.slice(0, 30).map((h) => (
              <option key={h.id} value={h.id}>
                {h.name}
                {h.diaria !== null ? ` — ${fmtBRL(h.diaria)}/diária` : ""}
              </option>
            ))}
          </select>
        </Field>
        <div className="flex items-end">
          <GoldButton type="submit" disabled={build.isPending}>
            {build.isPending ? "Montando…" : data ? "Remontar o roteiro" : "Montar meu roteiro"}
          </GoldButton>
        </div>
      </form>
      {error && <p role="alert" className="mt-3 text-sm text-[var(--bad)]">{error}</p>}

      {data && (
        <div className="mt-6">
          {data.hotel && (
            <article className="rounded-[var(--radius)] border border-[var(--accent)] bg-[var(--surface)] p-4">
              <p className="text-xs font-semibold tracking-wide text-[var(--accent-2)]">HOSPEDAGEM DO ROTEIRO</p>
              <div className="mt-1 flex flex-wrap items-end justify-between gap-2">
                <h3 className="font-display text-xl font-semibold">{data.hotel.name}</h3>
                <p className="text-sm text-[var(--dim)]">
                  Nota AXIS {data.hotel.notaAxis.toFixed(1)} ·{" "}
                  {diaria !== null ? `${fmtBRL(diaria)} × ${data.nights} diárias = ${fmtBRL(hotelTotal)}` : "diária a confirmar com a casa"}
                </p>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {data.hotel.reserva && <GoldButton onClick={() => void reserveHotel("reserva")}>Reservar direto</GoldButton>}
                {data.hotel.whats && <GoldButton onClick={() => void reserveHotel("whatsapp")}>WhatsApp da casa</GoldButton>}
                {data.hotel.site && !data.hotel.reserva && <GhostButton onClick={() => void reserveHotel("site")}>Site oficial</GhostButton>}
                {data.hotel.tel && <GhostButton onClick={() => void reserveHotel("telefone")}>Ligar {data.hotel.tel}</GhostButton>}
              </div>
              {recordMsg["hotel"] && <p role="status" className="mt-2 text-sm text-[var(--ok)]">{recordMsg["hotel"]}</p>}
            </article>
          )}

          <div className="mt-6 space-y-6">
            {days.map((day) => {
              const dayItems = items.filter((i) => i.day === day);
              const dayCost = (diaria ?? 0) + dayItems.reduce((a, i) => a + (i.cost ?? 0), 0);
              return (
                <div key={day}>
                  <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold">
                      Dia {day}
                      {startDate ? <span className="ml-2 text-sm font-normal text-[var(--dim)]">{addDays(startDate, day - 1).split("-").reverse().join("/")}</span> : null}
                    </h3>
                    <p className="text-sm text-[var(--dim)]">
                      Custo estimado do dia: <strong className="text-[var(--text)]">{fmtBRL(dayCost)}</strong>
                      {diaria !== null ? ` (inclui a diária de ${fmtBRL(diaria)})` : " (sem a diária, a confirmar)"}
                    </p>
                  </div>
                  <div className="space-y-2">
                    {dayItems.map((item) => (
                      <article key={item.id} className="rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-3">
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="text-xs font-semibold tracking-wide text-[var(--accent-2)]">
                              {(SLOT_LABEL[item.slot] ?? item.slot).toUpperCase()}
                              {item.kind === "passeio" ? " · PASSEIO" : item.kind === "restaurante" ? " · RESTAURANTE" : " · LIVRE"}
                            </p>
                            <p className="font-medium">{item.title}</p>
                            <p className="text-sm text-[var(--dim)]">{item.subtitle}</p>
                          </div>
                          <p className="shrink-0 text-sm font-medium">
                            {item.cost === null ? "a confirmar" : item.cost === 0 ? "—" : fmtBRL(item.cost)}
                          </p>
                        </div>
                        <div className="mt-3 flex flex-wrap items-center gap-2">
                          <select
                            className="min-w-52 flex-1 rounded-[8px] border border-[var(--border)] bg-[var(--surface-2)] px-2 py-2 text-sm"
                            value={item.kind === "livre" ? "livre" : `${item.kind}:${item.refId}`}
                            onChange={(e) => swapItem(item, e.target.value)}
                            aria-label={`Trocar o item da ${SLOT_LABEL[item.slot] ?? item.slot} do dia ${day}`}
                          >
                            <option value="livre">Horário livre (remover o item)</option>
                            {data.tourPool.length > 0 && (
                              <optgroup label="Passeios">
                                {data.tourPool.map((t) => (
                                  <option key={t.id} value={`passeio:${t.id}`}>
                                    {t.name} — {precoLabel(t)}
                                  </option>
                                ))}
                              </optgroup>
                            )}
                            {data.restaurantPool.length > 0 && (
                              <optgroup label="Restaurantes">
                                {data.restaurantPool.map((r) => (
                                  <option key={r.id} value={`restaurante:${r.id}`}>
                                    {r.name}
                                    {r.ticket !== null ? ` — ticket ${fmtBRL(r.ticket)}` : ""}
                                  </option>
                                ))}
                              </optgroup>
                            )}
                          </select>
                          {item.kind !== "livre" && item.whats && (
                            <GoldButton onClick={() => void reserveItem(item, "whatsapp")}>Reservar no WhatsApp</GoldButton>
                          )}
                          {item.kind !== "livre" && item.site && (
                            <GhostButton onClick={() => void reserveItem(item, "site")}>Site direto</GhostButton>
                          )}
                          {item.kind !== "livre" && item.tel && (
                            <GhostButton onClick={() => void reserveItem(item, "telefone")}>Ligar</GhostButton>
                          )}
                        </div>
                        {recordMsg[item.id] && <p role="status" className="mt-2 text-sm text-[var(--ok)]">{recordMsg[item.id]}</p>}
                      </article>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-6 rounded-[var(--radius)] border border-[var(--accent)] bg-[var(--surface)] p-4">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <p className="text-sm text-[var(--dim)]">Total estimado do roteiro ({peopleNum} {peopleNum === 1 ? "pessoa" : "pessoas"}, {data.nights} diárias)</p>
                <p className="font-display text-3xl font-bold text-[var(--accent-2)]">{fmtBRL(total)}</p>
              </div>
              <p className="text-sm text-[var(--dim)]">
                Seu teto: {fmtBRL(teto)} por pessoa · {fmtBRL(tetoTotal)} no total
                <span className={`block font-medium ${total <= tetoTotal ? "text-[var(--ok)]" : "text-[var(--bad)]"}`}>
                  {total <= tetoTotal
                    ? `Dentro do teto, com ${fmtBRL(tetoTotal - total)} de folga`
                    : `Acima do teto em ${fmtBRL(total - tetoTotal)} — troque ou remova itens para caber`}
                </span>
              </p>
            </div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-[var(--surface-2)]" aria-hidden="true">
              <div
                className="h-full rounded-full"
                style={{
                  width: `${Math.min(100, tetoTotal > 0 ? (total / tetoTotal) * 100 : 0)}%`,
                  background: total <= tetoTotal ? "var(--ok)" : "var(--bad)",
                }}
              />
            </div>
            {hasUnknownCost && (
              <p className="mt-2 text-xs text-[var(--warn)]">
                Ressalva: algum item está sem preço publicado (ou a diária está a confirmar) — o total acima não inclui esse valor.
              </p>
            )}
            <ul className="mt-3 space-y-1">
              {data.notes.map((n) => (
                <li key={n} className="text-xs text-[var(--dim)]">{n}</li>
              ))}
            </ul>
            <div className="mt-4 flex flex-wrap gap-2">
              <GoldButton onClick={() => save.mutate()} disabled={save.isPending}>
                {save.isPending ? "Salvando…" : "Salvar este roteiro"}
              </GoldButton>
            </div>
            {savedCode && (
              <p role="status" className="mt-2 rounded-[10px] border border-[var(--ok)] px-3 py-2 text-sm text-[var(--ok)]">
                Roteiro salvo: {savedCode}. Ele fica registrado na Axis Viaje com os itens que você escolheu.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
