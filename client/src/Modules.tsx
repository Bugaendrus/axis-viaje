// Axis Viaje modules: Passeios, Restaurantes com cardápio e reserva de
// mesa, and the editable day-by-day Roteiro. All data comes from the server
// catalog (registered by the Axis Viaje team); prices/dishes are only what the
// houses publish — where nothing was collected, the card says so and why.

import { useEffect, useRef, useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { FIELDS } from "./fields";
import { api } from "./api";
import { pixelEvent } from "./pixel";
import {
CollapsibleListSection,
Field,
GhostButton,
InlineToggleChevron,
GoldButton,
MarkChoiceControl,
MediaGallery,
PHOTO_PILOT_DEST_IDS,
PlacePhotoCover,
mediaSrc,
NavButtons,
cardClickOpens,
PlaceSwitcher,
placeHereLabel,
RideButtons,
isHereExpression,
SectionTitle,
SignupCtaCard,
ReferenceValuesNotice,
HighSeasonReferenceLine,
WhatsSendButton,
TICKET_BANDS,
fmtBRL,
getVisitorKey,
inputCls,
useGuestGate,
usePlaceHere,
type Estab,
type GoNow,
type GuestId,
type Hotel,
type MarkControl,
type NearbyEstab,
type PlaceHerePlace,
type Itinerary,
type ItineraryItem,
type Tour,
type TripResult,
} from "./ui";
import { requestAxisPrint, type AxisPrintItinerary } from "./PrintDoc";


function openUrl(url: string) {
  window.open(url, "_blank", "noopener");
}

function precoLabel(t: Tour): string {
  // Preço em moeda estrangeira (catálogo internacional): aparece SEMPRE
  // com a moeda, exatamente como publicado — nunca um número puro que
  // pareça R$.
  if (t.preco === null) {
    if (t.precoExt) {
      if (t.precoTipo === "veiculo") return `${t.precoExt} por veículo`;
      if (t.precoTipo === "entrada") return `${t.precoExt} por pessoa (entrada)`;
      return `${t.precoExt} por pessoa`;
    }
    return "Preço sob consulta com a operadora";
  }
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
  onGoNow,
  defaultOpen = false,
  marking,
  pinTourId = null,
  excludeId = null,
}: {
  destId: string;
  destName: string;
  ticketBand: number;
  token: string | null;
  onGoNow: GoNow;
  // Nasce recolhida em todo lugar — resultados e página do destino
  // (regra geral de 14/12/2026 20:29: toda área recolhe, com barra
  // dourada e a linha explicativa no estado recolhido).
  defaultOpen?: boolean;
  // Marcação de UM passeio (especificação de Adelci, 16–17/12/2026):
  // só a página do destino passa — ela guarda a seleção única do
  // destino. Sem `marking`, os cartões seguem sem o botão de marcar.
  marking?: {
    markedId: number | null;
    markedName: string | null;
    onMark: (tour: Tour) => void;
    onUnmark: () => void;
  };
  // Passeio procurado pelo nome na caixa de busca (18/12/2026): o
  // servidor o devolve primeiro e o cartão ganha o realce de "o que
  // você procurou", como a casa do modo hotel. `excludeId` é o mesmo
  // passeio quando ele já aparece no cartão de destaque dos resultados
  // — aí ele não se repete aqui (mesma regra do leque de hospedagens).
  pinTourId?: number | null;
  excludeId?: number | null;
}) {
  const tours = useQuery({
    queryKey: ["tours", destId, ticketBand, pinTourId],
    queryFn: () => api.listTours({ destId, ticketBand, pinTourId }),
  });
  const list = (tours.data?.tours ?? []).filter((t) => t.id !== excludeId);

  return (
    <CollapsibleListSection
      className="mt-10"
      title="Passeios no destino"
      count={tours.data ? list.length : undefined}
      defaultOpen={defaultOpen}
      resetKey={destId}
      hint="Os passeios do destino, com preço publicado ou sob consulta, para montar o seu roteiro."
    >
      <p className="mb-4 text-sm text-[var(--dim)]">
        Passeios cadastrados pela equipe Axis Viaje em {destName}, ranqueados pela Nota AXIS. Toque no nome de um passeio para ver fotos reais do lugar e os detalhes. Reserva direta com a operadora, sem intermediário.
      </p>
      {tours.isPending && <p className="text-sm text-[var(--dim)]">Carregando os passeios…</p>}
      {tours.error && <p className="text-sm text-[var(--bad)]">Não consegui carregar os passeios agora. Tente de novo.</p>}
      {tours.data && list.length === 0 && (
        <p className="text-sm text-[var(--dim)]">
          Ainda não há passeios cadastrados para este destino. A equipe Axis Viaje cadastra os passeios por localidade, com preço publicado e contato direto da operadora — este destino entra na fila de coleta.
        </p>
      )}
      <div className="space-y-4">
        {list.map((t) => (
          <TourCard
            key={t.id}
            tour={t}
            token={token}
            destName={destName}
            onGoNow={onGoNow}
            pinned={t.id === pinTourId}
            mark={
              marking
                ? {
                    marked: marking.markedId === t.id,
                    otherName: marking.markedId !== null && marking.markedId !== t.id ? marking.markedName : null,
                    onMark: () => marking.onMark(t),
                    onUnmark: marking.onUnmark,
                  }
                : undefined
            }
          />
        ))}
      </div>
    </CollapsibleListSection>
  );
}

export function TourCard({
  tour,
  token,
  destName,
  onGoNow,
  mark,
  pinned = false,
}: {
  tour: Tour;
  token: string | null;
  destName: string;
  onGoNow: GoNow;
  // Marcação única do destino (página do destino): ver ToursSection.
  mark?: MarkControl;
  // O passeio que a pessoa procurou pelo nome (18/12/2026): realce
  // dourado + selo, como a casa procurada do modo hotel.
  pinned?: boolean;
}) {
  const [detailOpen, setDetailOpen] = useState(pinned);
  const [date, setDate] = useState("");
  const [people, setPeople] = useState("2");
  const [record, setRecord] = useState<{ code: string; voucherCode: string } | null>(null);
  // Link wa.me final do contato por WhatsApp (mensagem pronta do
  // servidor): alimenta o botão dourado junto do registro, porque a
  // abertura automática pode ser bloqueada como pop-up (20/12/2026).
  const [waUrl, setWaUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const guestGate = useGuestGate();

  const contact = useMutation({
    mutationFn: (vars: { channel: "whatsapp" | "site" | "telefone" | "email"; guest: GuestId | null }) =>
      api.registerTourContact({
        token,
        tourId: tour.id,
        channel: vars.channel,
        date: date || null,
        people: Math.max(1, Number(people) || 1),
        guestName: vars.guest?.name ?? null,
        guestWhats: vars.guest?.whats ?? null,
        visitorKey: getVisitorKey(),
      }),
    onError: () => setError("Não consegui registrar o contato agora. Ele continua disponível — tente de novo em instantes."),
  });

  const openContact = (channel: "whatsapp" | "site" | "telefone" | "email") => {
    // Logged in: linked by the server. Visitor: one light identification
    // ask before the first contact — never a gate (owner rule, 12/12/2026).
    if (token) {
      fireContact(channel, null);
      return;
    }
    guestGate.gate((guest) => fireContact(channel, guest), "a operadora");
  };

  const fireContact = (channel: "whatsapp" | "site" | "telefone" | "email", guest: GuestId | null) => {
    contact.mutate({ channel, guest }, {
      onSuccess: (res) => {
        if (!res.ok) {
          setError(res.error ?? "Não consegui registrar o contato.");
          return;
        }
        setError(null);
        if (res.code && res.voucherCode) setRecord({ code: res.code, voucherCode: res.voucherCode });
        pixelEvent("Contact", { content_name: tour.name, content_category: "passeio" });
        pixelEvent("Lead", { content_name: tour.name, content_category: "passeio" });
        const message = res.message ?? "";
        let url: string | null = null;
        if (channel === "whatsapp" && tour.whats) url = `https://wa.me/${tour.whats}?text=${encodeURIComponent(message)}`;
        else if (channel === "site") url = tour.site;
        else if (channel === "telefone" && tour.tel) url = `tel:${tour.tel.replace(/[^+\d]/g, "")}`;
        else if (channel === "email" && tour.email)
          url = `mailto:${tour.email}?subject=${encodeURIComponent(`Reserva de passeio — vim pela Axis Viaje (${res.voucherCode ?? ""})`)}&body=${encodeURIComponent(message)}`;
        setWaUrl(channel === "whatsapp" ? url : null);
        if (url) openUrl(url);
      },
    });
  };

  return (
    <article
      onClick={(e) => { if (cardClickOpens(e)) setDetailOpen(true); }}
      className={`cursor-pointer rounded-[var(--radius)] border bg-[var(--surface)] p-4 ${pinned || mark?.marked ? "border-[var(--accent)]" : "border-[var(--border)]"}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="font-display text-xl font-semibold">
            <button
              type="button"
              onClick={() => setDetailOpen(!detailOpen)}
              aria-expanded={detailOpen}
              className="text-left underline decoration-[var(--accent)] decoration-1 underline-offset-4"
            >
              {tour.name}
            </button>
          </h3>
          <p className="text-sm text-[var(--dim)]">
            {tour.tipo}
            {tour.operadora ? ` · ${tour.operadora}` : ""}
          </p>
          {pinned && <span className="mt-1 block w-fit whitespace-nowrap rounded-full bg-[var(--accent)] px-2 py-0.5 text-xs font-bold text-[var(--on-accent)]">O PASSEIO QUE VOCÊ PROCUROU</span>}
          <button
            type="button"
            onClick={() => setDetailOpen(!detailOpen)}
            aria-expanded={detailOpen}
            className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-2)]"
          >
            {detailOpen ? "Fechar fotos e detalhes" : tour.media.length > 0 ? "Ver fotos e detalhes do passeio" : "Ver detalhes do passeio"}
            <InlineToggleChevron open={detailOpen} />
          </button>
        </div>
        <div className="shrink-0 text-right">
          {tour.notaAxis !== null ? (
            <p className="font-display text-3xl font-bold text-[var(--accent-2)]">{tour.notaAxis.toFixed(1)}</p>
          ) : (
            <p className="font-display text-xl font-bold text-[var(--accent-2)]">Em coleta</p>
          )}
          <p className="text-xs text-[var(--dim)]">Nota AXIS</p>
        </div>
      </div>

      {detailOpen &&
        (tour.media.length > 0 ? (
          <MediaGallery media={tour.media} title={tour.name} />
        ) : (
          <p className="mt-3 rounded-[10px] bg-[var(--surface-2)] px-3 py-2 text-sm text-[var(--dim)]">
            Ainda não temos fotos verificadas deste passeio — a equipe Axis Viaje está coletando fotos reais do lugar com a operadora. Os detalhes e o contato direto estão logo abaixo.
          </p>
        ))}
      {(detailOpen || pinned) && <NavButtons destName={tour.name} address={destName} onGoNow={onGoNow} />}
      {(detailOpen || pinned) && <RideButtons destName={tour.name} address={destName} />}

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
      {mark && (
        <div className="mt-4 border-t border-[var(--border)] pt-3">
          <MarkChoiceControl control={mark} kindLabel="passeio" itemName={tour.name} />
          {mark.marked && (
            <p className="mt-1 text-xs text-[var(--dim)]">
              Este é o seu passeio marcado neste destino: ele entra com prioridade quando você montar o roteiro.
            </p>
          )}
        </div>
      )}
      {guestGate.prompt}
      <p className="mt-2 text-xs text-[var(--dim)]">
        Reserva direta com a operadora, sem intermediário.
      </p>
      {record && (
        <>
          <p role="status" className="mt-2 rounded-[10px] border border-[var(--ok)] px-3 py-2 text-sm text-[var(--ok)]">
            Contato registrado: {record.code}. Ao falar com a operadora, mencione o código {record.voucherCode}.
          </p>
          {waUrl && <WhatsSendButton url={waUrl} />}
        </>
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
  onGoNow,
  defaultOpen = false,
  marking,
  pinEstabId = null,
  excludeId = null,
}: {
  destId: string;
  destName: string;
  ticketBand: number;
  setTicketBand: (band: number) => void;
  token: string | null;
  onGoNow: GoNow;
  // Nasce recolhida em todo lugar — resultados e página do destino
  // (regra geral de 14/12/2026 20:29: toda área recolhe, com barra
  // dourada e a linha explicativa no estado recolhido).
  defaultOpen?: boolean;
  // Marcação de UM restaurante (especificação de Adelci,
  // 16–17/12/2026): só a página do destino passa — ela guarda a
  // seleção única do destino. Sem `marking`, os cartões seguem sem o
  // botão de marcar.
  marking?: {
    markedId: number | null;
    markedName: string | null;
    onMark: (estab: Estab) => void;
    onUnmark: () => void;
  };
  // Restaurante procurado pelo nome na caixa de busca (18/12/2026):
  // o servidor o devolve primeiro e o cartão ganha o realce de "o que
  // você procurou", como a casa do modo hotel. `excludeId` é o mesmo
  // restaurante quando ele já aparece no cartão de destaque dos
  // resultados — aí ele não se repete aqui.
  pinEstabId?: number | null;
  excludeId?: number | null;
}) {
  const estabs = useQuery({
    queryKey: ["estabs", destId, ticketBand, pinEstabId],
    queryFn: () => api.listEstablishments({ destId, ticketBand, pinEstabId }),
  });
  const list = (estabs.data?.establishments ?? []).filter((e) => e.id !== excludeId);

  return (
    <CollapsibleListSection
      className="mt-10"
      title="Restaurantes e bares no destino"
      count={estabs.data ? list.length : undefined}
      defaultOpen={defaultOpen}
      resetKey={destId}
      hint="Restaurantes e bares do destino, por faixa de gasto, com a nota de quem já foi."
    >
      <p className="mb-4 text-sm text-[var(--dim)]">
        Casas de {destName} ranqueadas pela Nota AXIS para a faixa de gasto escolhida, com cardápio publicado e reserva de mesa antecipada direto com a casa.
      </p>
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
          <RestaurantCard
            key={e.id}
            estab={e}
            token={token}
            destName={destName}
            onGoNow={onGoNow}
            pinned={e.id === pinEstabId}
            mark={
              marking
                ? {
                    marked: marking.markedId === e.id,
                    otherName: marking.markedId !== null && marking.markedId !== e.id ? marking.markedName : null,
                    onMark: () => marking.onMark(e),
                    onUnmark: marking.onUnmark,
                  }
                : undefined
            }
          />
        ))}
      </div>
    </CollapsibleListSection>
  );
}

export function RestaurantCard({
  estab,
  token,
  destName,
  onGoNow,
  alwaysNav,
  mark,
  pinned = false,
}: {
  estab: Estab & { distanceKm?: number; destName?: string };
  token: string | null;
  destName: string;
  onGoNow: GoNow;
  alwaysNav?: boolean;
  // Marcação única do destino (página do destino): ver
  // RestaurantsSection.
  mark?: MarkControl;
  // O restaurante que a pessoa procurou pelo nome (18/12/2026):
  // realce dourado + selo, como a casa procurada do modo hotel.
  pinned?: boolean;
}) {
  const [detailOpen, setDetailOpen] = useState(pinned);
  const [menuOpen, setMenuOpen] = useState(false);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("20:00");
  const [people, setPeople] = useState("2");
  const [record, setRecord] = useState<{ code: string; voucherCode: string } | null>(null);
  // Link wa.me final do contato por WhatsApp (mensagem pronta do
  // servidor): alimenta o botão dourado junto do registro, porque a
  // abertura automática pode ser bloqueada como pop-up (20/12/2026).
  const [waUrl, setWaUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const guestGate = useGuestGate();

  const reserve = useMutation({
    mutationFn: (vars: { channel: "whatsapp" | "site" | "telefone" | "email"; guest: GuestId | null }) =>
      api.registerTableReservation({
        token,
        establishmentId: estab.id,
        channel: vars.channel,
        date,
        time,
        people: Math.max(1, Number(people) || 1),
        guestName: vars.guest?.name ?? null,
        guestWhats: vars.guest?.whats ?? null,
        visitorKey: getVisitorKey(),
      }),
    onError: () => setError("Não consegui registrar a reserva agora. O contato continua disponível — tente de novo em instantes."),
  });

  const openContact = (channel: "whatsapp" | "site" | "telefone" | "email") => {
    if (!date) {
      setError("Escolha a data da reserva para a casa receber o pedido completo (data, horário e pessoas).");
      return;
    }
    // Logged in: linked by the server. Visitor: one light identification
    // ask before the first contact — never a gate (owner rule, 12/12/2026).
    if (token) {
      fireContact(channel, null);
      return;
    }
    guestGate.gate((guest) => fireContact(channel, guest), "o restaurante");
  };

  const fireContact = (channel: "whatsapp" | "site" | "telefone" | "email", guest: GuestId | null) => {
    reserve.mutate({ channel, guest }, {
      onSuccess: (res) => {
        if (!res.ok) {
          setError(res.error ?? "Não consegui registrar a reserva.");
          return;
        }
        setError(null);
        if (res.code && res.voucherCode) setRecord({ code: res.code, voucherCode: res.voucherCode });
        pixelEvent("Contact", { content_name: estab.name, content_category: "restaurante" });
        pixelEvent("Lead", { content_name: estab.name, content_category: "restaurante" });
        const message = res.message ?? "";
        let url: string | null = null;
        if (channel === "whatsapp" && estab.whats) url = `https://wa.me/${estab.whats}?text=${encodeURIComponent(message)}`;
        else if (channel === "site") url = estab.site;
        else if (channel === "telefone" && estab.tel) url = `tel:${estab.tel.replace(/[^+\d]/g, "")}`;
        else if (channel === "email" && estab.email)
          url = `mailto:${estab.email}?subject=${encodeURIComponent(`Reserva de mesa — vim pela Axis Viaje (${res.voucherCode ?? ""})`)}&body=${encodeURIComponent(message)}`;
        setWaUrl(channel === "whatsapp" ? url : null);
        if (url) openUrl(url);
      },
    });
  };

  const categories = [...new Set(estab.menu.map((m) => m.categoria ?? "Cardápio"))];

  // Capa do cartão — só nos destinos do piloto de fotos (Touros e Natal):
  // a foto verificada da própria casa quando ela existe; senão, a foto do
  // Google Places com o crédito do autor (PlacePhotoCover). Fora do
  // piloto, o cartão segue sem capa, exatamente como sempre foi.
  const ownCoverFoto = estab.media.find((m) => m.kind === "foto" && mediaSrc(m));
  const ownCoverSrc = ownCoverFoto ? mediaSrc(ownCoverFoto) : null;
  const showOwnCover = PHOTO_PILOT_DEST_IDS.has(estab.destId) && ownCoverSrc !== null;

  return (
    <article
      onClick={(e) => { if (cardClickOpens(e)) setDetailOpen(true); }}
      className={`cursor-pointer rounded-[var(--radius)] border bg-[var(--surface)] p-4 ${pinned || mark?.marked ? "border-[var(--accent)]" : "border-[var(--border)]"}`}
    >
      {showOwnCover && ownCoverFoto && ownCoverSrc && (
        <img
          src={ownCoverSrc}
          alt={ownCoverFoto.alt ?? `Foto real de ${estab.name}`}
          className="mb-3 h-40 w-full rounded-[10px] object-cover"
          loading="lazy"
        />
      )}
      {!showOwnCover && <PlacePhotoCover kind="estab" id={estab.id} destId={estab.destId} name={estab.name} />}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="font-display text-xl font-semibold">
            <button
              type="button"
              onClick={() => setDetailOpen(!detailOpen)}
              aria-expanded={detailOpen}
              className="text-left underline decoration-[var(--accent)] decoration-1 underline-offset-4"
            >
              {estab.name}
            </button>
          </h3>
          <p className="text-sm text-[var(--dim)]">
            {estab.tipo}
            {estab.ticket !== null ? ` · ticket médio ${fmtBRL(estab.ticket)}` : estab.ticketExt ? ` · ticket médio ${estab.ticketExt}` : " · ticket a confirmar"}
          </p>
          {pinned && <span className="mt-1 block w-fit whitespace-nowrap rounded-full bg-[var(--accent)] px-2 py-0.5 text-xs font-bold text-[var(--on-accent)]">O RESTAURANTE QUE VOCÊ PROCUROU</span>}
          {estab.distanceKm !== undefined && (
            <p className="text-sm font-medium text-[var(--accent-2)]">
              a {estab.distanceKm.toLocaleString("pt-BR", { maximumFractionDigits: 1 })} km de você
              {estab.destName ? ` · ${estab.destName}` : ""}
            </p>
          )}
          {estab.rExt !== null && (
            <p className="text-sm text-[var(--dim)]">
              Nota de quem já foi: {estab.rExt.toLocaleString("pt-BR")}/5
              {estab.nAval !== null ? ` em ${estab.nAval.toLocaleString("pt-BR")} avaliações` : ""}
              {estab.fonteNota ? ` (${estab.fonteNota})` : ""}
            </p>
          )}
          {estab.endereco && <p className="text-sm text-[var(--dim)]">{estab.endereco}</p>}
          {estab.horarioTxt && <p className="text-sm text-[var(--dim)]">Horário de funcionamento: {estab.horarioTxt}</p>}
          <button
            type="button"
            onClick={() => setDetailOpen(!detailOpen)}
            aria-expanded={detailOpen}
            className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-2)]"
          >
            {detailOpen ? "Fechar fotos e detalhes" : estab.media.length > 0 ? "Ver fotos e detalhes da casa" : "Ver detalhes da casa"}
            <InlineToggleChevron open={detailOpen} />
          </button>
        </div>
        <div className="shrink-0 text-right">
          {estab.notaAxis !== null ? (
            <p className="font-display text-3xl font-bold text-[var(--accent-2)]">{estab.notaAxis.toFixed(1)}</p>
          ) : (
            <p className="font-display text-xl font-bold text-[var(--accent-2)]">Em coleta</p>
          )}
          <p className="text-xs text-[var(--dim)]">Nota AXIS</p>
        </div>
      </div>
      {estab.avisoPerfil && (
        <p className="mt-2 text-xs text-[var(--dim)]">{estab.avisoPerfil}</p>
      )}
      {detailOpen &&
        (estab.media.length > 0 ? (
          <MediaGallery media={estab.media} title={estab.name} />
        ) : (
          <p className="mt-3 rounded-[10px] bg-[var(--surface-2)] px-3 py-2 text-sm text-[var(--dim)]">
            Ainda não temos fotos verificadas desta casa — a equipe Axis Viaje está coletando fotos reais do lugar. Cardápio, reserva e contato direto estão logo abaixo.
          </p>
        ))}
      {(detailOpen || alwaysNav) && (
        <NavButtons destName={estab.name} address={estab.endereco ?? destName} lat={estab.lat} lon={estab.lon} onGoNow={onGoNow} />
      )}
      {(detailOpen || alwaysNav) && (
        <RideButtons destName={estab.name} address={estab.endereco ?? destName} lat={estab.lat} lon={estab.lon} />
      )}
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
                              {m.preco !== null ? fmtBRL(m.preco) : m.precoExt ? m.precoExt : "sob consulta"}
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
          {/* Sem o `required` (nem minLength/maxLength) dos FIELDS no
              input renderizado (auditoria de UX, 18/12/2026): com eles,
              o campo vazio já nascia em estado de erro no navegador
              ("Data inválida" em vermelho antes de qualquer toque). A
              conferência da data é a do próprio cartão, no toque de
              reservar (openContact) — campo vazio inicial, sem erro; o
              erro some assim que a pessoa escolhe a data. */}
          <input
            name={FIELDS.registerTableReservation.date.name}
            className={inputCls}
            type="date"
            value={date}
            onChange={(e) => {
              setDate(e.target.value);
              if (e.target.value) setError(null);
            }}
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
      {mark && (
        <div className="mt-4 border-t border-[var(--border)] pt-3">
          <MarkChoiceControl control={mark} kindLabel="restaurante" itemName={estab.name} />
          {mark.marked && (
            <p className="mt-1 text-xs text-[var(--dim)]">
              Este é o seu restaurante marcado neste destino: ele entra com prioridade quando você montar o roteiro.
            </p>
          )}
        </div>
      )}
      {guestGate.prompt}
      <p className="mt-2 text-xs text-[var(--dim)]">
        Reserva antecipada direto com a casa: a mensagem já vai com restaurante, data, horário e número de pessoas.
      </p>
      {record && (
        <>
          <p role="status" className="mt-2 rounded-[10px] border border-[var(--ok)] px-3 py-2 text-sm text-[var(--ok)]">
            Reserva registrada: {record.code}. Ao falar com a casa, mencione o código {record.voucherCode}. A confirmação é da casa, na conversa direta.
          </p>
          {waUrl && <WhatsSendButton url={waUrl} />}
        </>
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

// ---------------------------------------------------------------------------
// Restaurantes perto de você: radius search around where the person is
// (GPS, "onde eu estou/minha localização", or a typed place), 5 km by
// default, adjustable to 2/5/10 km. The radius is RIGID (owner correction,
// 12/12/2026): only houses whose real distance is within the chosen radius
// appear, each card with its real distance; houses beyond the radius are
// NEVER rendered as options — when the result is empty or small, the
// section says how far the closest house is (text only) and offers
// "Ampliar para 5 km / 10 km" buttons that widen the search only when
// tapped. Every house with confirmed coordinates participates; houses
// without one never enter with an invented distance — the section says
// how many are still out.
//
// Location freshness (owner correction, 12/12/2026): a GPS fix is NEVER
// reused silently — before, the first fix of the session was kept in state
// and every later "perto de mim" search reused those coordinates without
// showing anywhere which location was in use, so after moving to another
// place the section kept answering for the old one. Now: opening the
// section already tries a fresh read, every GPS search and the "Atualizar
// minha localização" button force a NEW getCurrentPosition, and the
// obtained place name (reverse geocode, same api as the search origin) is
// shown in the section together with the time it was read.

export function NearbyRestaurantsSection({
  token,
  ticketBand,
  setTicketBand,
  onGoNow,
}: {
  token: string | null;
  ticketBand: number;
  setTicketBand: (band: number) => void;
  onGoNow: GoNow;
}) {
  const [placeText, setPlaceText] = useState("");
  const [radiusKm, setRadiusKm] = useState(5);
  // The GPS fix in use: coordinates + reverse-geocoded place name + when it
  // was read. It is displayed in the section ("Sua localização atual: ...")
  // so the person SEES which location the search is using.
  const [gps, setGps] = useState<{ lat: number; lon: number; label: string | null; at: number } | null>(null);
  const [gpsMsg, setGpsMsg] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);
  const locatingRef = useRef(false);

  const search = useMutation({
    mutationFn: (vars: { lat: number | null; lon: number | null; placeText: string; radiusKm: number }) =>
      api.nearbyRestaurants({ ...vars, ticketBand }),
    onSuccess: () => setShowAll(false),
    onError: () => {},
  });

  const reverse = useMutation({
    mutationFn: (pos: { lat: number; lon: number }) => api.reverseGeocode(pos),
    onError: () => {},
  });

  // Establishment at the GPS point: the "Sua localização atual" label names
  // the commerce the person is in when one is glued to the coordinates;
  // the radius search always uses the raw GPS coordinates (see
  // usePlaceHere in ui.tsx).
  const placeHere = usePlaceHere();

  // Fresh GPS read — ALWAYS a new getCurrentPosition (maximumAge: 0), never
  // a silent reuse of an earlier fix: the person may have moved since. On
  // success the place name is reverse-geocoded and shown in the section,
  // and with `thenSearch` the radius search is redone at once with the NEW
  // coordinates. On denial/unavailability the section explains in plain
  // language and points to the manual field — the section never gets stuck
  // and never searches from a stale position pretending it is current.
  const locate = (thenSearch: boolean, radius: number) => {
    if (locatingRef.current) return;
    if (!("geolocation" in navigator)) {
      setGpsMsg(
        "Este aparelho não oferece localização por GPS, então não consigo saber onde você está. Digite o bairro, a cidade ou o endereço no campo acima, que procuro ao redor dele.",
      );
      return;
    }
    locatingRef.current = true;
    placeHere.reset();
    setGpsMsg("Buscando onde você está…");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        locatingRef.current = false;
        const coords = { lat: pos.coords.latitude, lon: pos.coords.longitude };
        const finish = (label: string | null) => {
          setGps({ ...coords, label, at: Date.now() });
          setGpsMsg(null);
          if (thenSearch) {
            search.mutate({ lat: coords.lat, lon: coords.lon, placeText: "", radiusKm: radius });
          }
        };
        reverse.mutate(coords, {
          onSuccess: (res) => {
            void placeHere
              .identify(coords)
              .then((found) => finish(found ? placeHereLabel(found) : res.label));
          },
          onError: () => {
            void placeHere
              .identify(coords)
              .then((found) => finish(found ? placeHereLabel(found) : null));
          },
        });
      },
      () => {
        locatingRef.current = false;
        setGpsMsg(
          "Você não autorizou a localização, então não consigo saber onde você está. Para procurar perto de você, permita o acesso à localização quando o aparelho perguntar — ou digite o bairro, a cidade ou o endereço no campo acima.",
        );
      },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 0 },
    );
  };

  // Opening the section already tries to read the current position, so the
  // person sees where they are before searching (refresh stays one tap
  // away, in "Atualizar minha localização").
  const mountedRef = useRef(false);
  useEffect(() => {
    if (mountedRef.current) return;
    mountedRef.current = true;
    locate(false, 5);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Switching the establishment ("Está em outro lugar?") changes ONLY the
  // displayed label — the gps coordinates (and the radius search around
  // them) stay exactly as read from the device.
  const pickPlace = (candidate: PlaceHerePlace) => {
    const label = placeHere.pick(candidate);
    setGps((g) => (g ? { ...g, label } : g));
  };

  const runSearch = (radius: number) => {
    const typed = placeText.trim();
    if (!typed || isHereExpression(typed)) {
      // "Perto de mim" always starts with a FRESH GPS read — an earlier fix
      // is never reused silently as if it were the current location.
      locate(true, radius);
      return;
    }
    search.mutate({ lat: null, lon: null, placeText: typed, radiusKm: radius });
  };

  const data = search.data;
  const list: NearbyEstab[] = data?.ok ? data.restaurants : [];
  const highlights = list.slice(0, 3);
  const rest = list.slice(3);
  // Widening happens ONLY when the person taps: the next radii above the
  // current one (2 → 5 → 10 km). Nothing outside the chosen radius is ever
  // listed automatically.
  const nextRadii = data?.ok ? [5, 10].filter((r) => r > data.radiusKm) : [];
  const amplify = (r: number) => {
    setRadiusKm(r);
    runSearch(r);
  };

  return (
    <section className="mb-12">
      {/* Seção recolhível (padrão de 14/12/2026 — toda lista pode
          recuar): na home ela nasce FECHADA, só com o cabeçalho e a
          contagem, para não empurrar o "Ir agora" e o "Dentro do
          aeroporto" para longe. Aberta, o conteúdo rola na área
          limitada da seção, com "Fechar ✕" no cabeçalho e no fim. O
          estado da busca (GPS, raio, resultado) mora neste componente,
          não nos filhos — fechar e reabrir não perde a procura feita.
          A leitura de GPS ao abrir a página continua acontecendo com
          a seção montada, como antes. */}
      <CollapsibleListSection
        title="Restaurantes perto de você"
        count={data?.ok ? list.length : undefined}
        defaultOpen={false}
        hint="Restaurantes próximos de onde você está, com a nota de quem já foi."
      >
        <p className="mb-4 text-sm text-[var(--dim)]">
          Está num lugar e quer comer perto? Procuramos os restaurantes da base ao redor de onde você está — 5 km por padrão, do mais perto para o mais longe, com a Nota AXIS para ajudar a escolher. O raio que você escolhe é respeitado à risca: só entra casa que esteja de verdade dentro dele.
        </p>
        <div className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4">
        <Field
          label="Onde você está"
          hint="Deixe vazio ou escreva “onde eu estou” / “minha localização” para usar o GPS — ou digite bairro, cidade ou endereço. O lugar em uso aparece logo abaixo, em “Sua localização atual”."
        >
          <input
            {...FIELDS.nearbyRestaurants.placeText}
            className={inputCls}
            value={placeText}
            onChange={(e) => setPlaceText(e.target.value)}
            aria-label="Onde você está — bairro, cidade ou endereço"
            placeholder="Onde eu estou — ou digite bairro, cidade ou endereço"
          />
        </Field>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <p className="mb-2 text-sm font-medium">Raio de busca</p>
            <div className="flex gap-2" role="group" aria-label="Raio de busca em quilômetros">
              {[2, 5, 10].map((r) => (
                <button
                  key={r}
                  type="button"
                  aria-pressed={radiusKm === r}
                  onClick={() => {
                    setRadiusKm(r);
                    if (data?.ok) runSearch(r);
                  }}
                  className={`rounded-full px-4 py-2 text-sm font-medium ${radiusKm === r ? "bg-[var(--accent)] text-[var(--on-accent)]" : "border border-[var(--border)]"}`}
                >
                  {r} km
                </button>
              ))}
            </div>
          </div>
          <Field label="Faixa de gasto por pessoa">
            <select
              className={inputCls}
              value={ticketBand}
              onChange={(e) => setTicketBand(Number(e.target.value))}
              aria-label="Faixa de gasto por pessoa (perto de você)"
            >
              {TICKET_BANDS.map((t) => (
                <option key={t.id} value={t.id}>{t.label}</option>
              ))}
            </select>
          </Field>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <GoldButton onClick={() => runSearch(radiusKm)} disabled={search.isPending}>
            {search.isPending ? "Procurando…" : `Procurar restaurantes a até ${radiusKm} km`}
          </GoldButton>
          <GhostButton
            onClick={() => {
              setPlaceText("");
              locate(true, radiusKm);
            }}
          >
            Atualizar minha localização
          </GhostButton>
        </div>
        {gps && (
          <p className="mt-3 text-sm" role="status">
            Sua localização atual:{" "}
            <strong>{gps.label ?? "posição encontrada pelo GPS (sem o nome do lugar)"}</strong>
            <span className="text-[var(--dim)]">
              {" "}· atualizada às{" "}
              {new Date(gps.at).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}
              {" "}— mudou de lugar? Toque em “Atualizar minha localização”, que leio o GPS de novo e refaço a busca.
            </span>
          </p>
        )}
        {gps && (
          <PlaceSwitcher candidates={placeHere.candidates} current={placeHere.place} onPick={pickPlace} />
        )}
        {gpsMsg && <p className="mt-3 text-sm text-[var(--dim)]">{gpsMsg}</p>}
        {search.isError && (
          <p role="alert" className="mt-3 text-sm text-[var(--bad)]">
            A procura falhou. Confira a conexão e tente de novo.
          </p>
        )}
        {data && !data.ok && data.error && (
          <p role="alert" className="mt-3 text-sm text-[var(--bad)]">{data.error}</p>
        )}
      </div>

      {data?.ok && data.center && (
        <div className="mt-6">
          <h3 className="font-display text-xl font-semibold">
            Restaurantes a até {data.radiusKm} km de {data.center.label}
          </h3>
          <p className="mb-4 mt-1 text-sm text-[var(--dim)]">
            {list.length === 0
              ? `Nenhuma casa da base dentro de ${data.radiusKm} km. O raio é respeitado à risca: nenhuma casa de fora dele entra nesta lista.`
              : `${list.length} ${list.length === 1 ? "casa encontrada" : "casas encontradas"} — somente dentro de ${data.radiusKm} km, do mais perto para o mais longe, com a distância real em cada card. A Nota AXIS ajuda a escolher. Distância em linha reta; a rota com ruas está nos botões de cada card.`}
          </p>
          <p className="mb-4 text-sm text-[var(--dim)]">
            A Nota AXIS parte da reputação de quem já foi, ponderada pelo volume de avaliações. A distância aparece ao lado de cada uma: o deslocamento é por sua conta e não diminui a nota.
          </p>
          {list.length === 0 && data.nearest.length > 0 && data.nearest[0] && (
            <p className="mb-4 rounded-[10px] border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm">
              Fora deste raio, a casa cadastrada mais próxima é <strong>{data.nearest[0].name}</strong>, a{" "}
              {data.nearest[0].distanceKm.toLocaleString("pt-BR", { maximumFractionDigits: 1 })} km daqui (
              {data.nearest[0].destName}). Ela <strong>não</strong> entra na lista porque está fora dos{" "}
              {data.radiusKm} km escolhidos — para vê-la entre as opções, amplie o raio abaixo ou abra a lista
              completa na página do destino.
            </p>
          )}
          <div className="space-y-4">
            {highlights.map((e) => (
              <RestaurantCard key={e.id} estab={e} token={token} destName={e.destName} onGoNow={onGoNow} alwaysNav />
            ))}
          </div>
          {rest.length > 0 && !showAll && (
            <div className="mt-4">
              <GhostButton onClick={() => setShowAll(true)} aria-expanded={false}>
                Ver todas as opções ({list.length} casas neste raio)
              </GhostButton>
            </div>
          )}
          {rest.length > 0 && showAll && (
            <>
              <div className="mt-4 space-y-4">
                {rest.map((e) => (
                  <RestaurantCard key={e.id} estab={e} token={token} destName={e.destName} onGoNow={onGoNow} alwaysNav />
                ))}
              </div>
              <div className="mt-4">
                <GhostButton onClick={() => setShowAll(false)} aria-expanded={true}>
                  Mostrar só os destaques
                </GhostButton>
              </div>
            </>
          )}
          {nextRadii.length > 0 && (
            <div className="mt-5 rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-4">
              <p className="text-sm">
                {list.length === 0
                  ? "Nada dentro deste raio. Quer procurar mais longe?"
                  : "Quer mais opções? Amplie o raio de busca."}{" "}
                A ampliação só acontece se você tocar — e a nova lista continua mostrando somente as casas
                dentro do novo raio.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {nextRadii.map((r, i) =>
                  i === 0 ? (
                    <GoldButton key={r} onClick={() => amplify(r)}>
                      Ampliar para {r} km
                    </GoldButton>
                  ) : (
                    <GhostButton key={r} onClick={() => amplify(r)}>
                      Ampliar para {r} km
                    </GhostButton>
                  ),
                )}
              </div>
            </div>
          )}
          {data.semLocalizacao > 0 && (
            <p className="mt-4 text-xs text-[var(--dim)]">
              {data.semLocalizacao} {data.semLocalizacao === 1 ? "casa da base ainda não tem" : "casas da base ainda não têm"}{" "}
              localização confirmada e por isso não entram nesta procura — a equipe está confirmando os endereços.
              Elas continuam aparecendo na lista do destino.
            </p>
          )}
        </div>
      )}
      </CollapsibleListSection>
    </section>
  );
}

// Resumo da pesquisa que gerou este roteiro (parcelas DO GRUPO vindas
// da resposta do searchTrip): é a base do bloco FECHAMENTO DA VIAGEM —
// o somatório do roteiro precisa fechar com o total que a pesquisa
// mostrou, com cada diferença explicada (decisão de Adelci, 14/12/2026).
export type SearchSummary = {
  people: number;
  // Modo da pesquisa: de avião, o deslocamento NÃO entra no total
  // (preço de voo só no bloco oficial) e a linha do fechamento diz isso
  // sem valor; de carro, entra o custo do veículo.
  mode: string;
  transpGrupo: number;
  hospGrupo: number;
  alimGrupo: number;
  passeiosGrupo: number;
  taxasGrupo: number;
  totalGrupo: number;
  hospInfo: "incluida" | "sob-consulta";
};

export function ItinerarySection({
  destId,
  destName,
  nights,
  motivation,
  profile,
  teto,
  initialPeople,
  hotels,
  pinnedHotelId,
  token,
  searchSummary,
  printResult,
  printFoodMode,
  markedHotelId,
  markedHotelCheckin,
  markedTourId,
  markedRestId,
  markedTourName,
  markedRestName,
  showSignupCta,
  onSignupClick,
}: {
  destId: string;
  destName: string;
  nights: number;
  motivation: string;
  profile: string;
  teto: number;
  // Nº de pessoas vindo do formulário de pesquisa (13/12/2026): o
  // roteiro já nasce com ele; a pessoa ainda pode trocar aqui dentro.
  initialPeople?: number;
  hotels: Hotel[];
  pinnedHotelId: number | null;
  token: string | null;
  // ESCOLHAS MARCADAS NA PÁGINA DO DESTINO (especificação de Adelci,
  // 16–17/12/2026): o hotel marcado entra como a hospedagem do
  // roteiro (acima do pinnedHotelId — é a escolha mais recente e
  // explícita da pessoa) e o check-in marcado preenche a data de
  // início; o passeio e o restaurante marcados vão na chamada como
  // prefTourId/prefRestId (prioridade na montagem, no servidor). Só a
  // página do destino passa estes props.
  markedHotelId?: number | null;
  markedHotelCheckin?: string | null;
  markedTourId?: number | null;
  markedRestId?: number | null;
  markedTourName?: string | null;
  markedRestName?: string | null;
  // Cartão dourado de cadastro no fim do roteiro (ordem do proprietário,
  // 19/12/2026 — cadastro "precisa ficar visível"): só aparece para
  // visitante deslogado e só quando quem monta a tela passa o clique
  // (que rola até a seção de cadastro da home). Sem os dois props, nada
  // muda.
  showSignupCta?: boolean;
  onSignupClick?: () => void;
  // Componentes da pesquisa que gerou o roteiro (opcional): sem eles —
  // ou com nº de pessoas diferente do da pesquisa — o bloco de
  // fechamento não aparece (não inventar números).
  searchSummary?: SearchSummary | null;
  // Resultado da pesquisa que gerou o roteiro (opcional): é o cabeçalho
  // de curadoria (notas, selo, motivos, total) do PDF de impressão. Sem
  // ele, o PDF sai só com o roteiro.
  printResult?: TripResult | null;
  printFoodMode?: "restaurantes" | "lanches";
}) {
  const [people, setPeople] = useState(String(initialPeople ?? 2));
  // Data de início nasce do check-in do hotel MARCADO, quando há um
  // (as datas do cartão marcado são as datas da escolha).
  const [startDate, setStartDate] = useState(markedHotelCheckin ?? "");
  // Hospedagem inicial: o hotel MARCADO na página do destino manda;
  // sem marcação, vale o pinnedHotelId de sempre (a casa procurada).
  const [hotelId, setHotelId] = useState<string>(
    markedHotelId ? String(markedHotelId) : pinnedHotelId ? String(pinnedHotelId) : "",
  );
  // Lista de troca aberta dentro do bloco do hotel do roteiro já
  // montado (usabilidade, 16/12/2026 — ver applyHotel).
  const [showHotelPicker, setShowHotelPicker] = useState(false);
  const [data, setData] = useState<Itinerary | null>(null);
  // Contador de montagens: é o resetKey da seção recolhível do roteiro —
  // montar (ou remontar) reabre a seção mesmo se a pessoa a recolheu.
  const [buildCount, setBuildCount] = useState(0);
  const [items, setItems] = useState<ItineraryItem[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [savedCode, setSavedCode] = useState<string | null>(null);
  const [recordMsg, setRecordMsg] = useState<Record<string, string>>({});
  const guestGate = useGuestGate();

  const peopleNum = Math.max(1, Number(people) || 1);

  const build = useMutation({
    // hotelOverride: a troca de hospedagem com o roteiro já montado
    // passa o novo hotel direto na chamada (o estado hotelId pode ainda
    // não ter atualizado quando a remontagem dispara). Sem override,
    // usa o hotelId do estado — o caminho do formulário.
    mutationFn: (hotelOverride?: string) =>
      api.buildItinerary({
        destId,
        nights,
        motivation,
        profile,
        teto,
        people: peopleNum,
        hotelId: (hotelOverride ?? hotelId) ? Number(hotelOverride ?? hotelId) : null,
        // Prioridades das escolhas marcadas (página do destino): o
        // servidor as põe na frente da fila de rotação do seu tipo.
        prefTourId: markedTourId ?? null,
        prefRestId: markedRestId ?? null,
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
      setBuildCount((c) => c + 1);
    },
    onError: () => setError("Não consegui montar o roteiro agora. Tente de novo."),
  });

  // TROCA DE HOSPEDAGEM (usabilidade, 16/12/2026): o criador não achou
  // como trocar o hotel do roteiro — o seletor do formulário ficava
  // longe do bloco do hotel e mudar o seletor, sozinho, não aplicava
  // nada. Agora escolher outro hotel — no seletor do formulário ou na
  // lista dentro do bloco do hotel — REMONTA o roteiro na hora, pelo
  // mesmo caminho do botão "Remontar o roteiro": os totais e os dias
  // atualizam sem clique extra. Sem roteiro montado, só guarda a
  // escolha para a montagem. (Remontar sempre refez os itens a partir
  // da montagem — é a semântica que o "Remontar" já tinha.)
  const applyHotel = (next: string) => {
    setHotelId(next);
    if (data) build.mutate(next);
  };

  // Marcação feita com esta seção já montada (a pessoa marcou ou
  // desmarcou o hotel sem sair da página do destino): a hospedagem do
  // formulário acompanha — marcar adota o hotel marcado (e remonta na
  // hora, se já há roteiro, pelo mesmo applyHotel da troca manual);
  // desmarcar o hotel que estava escolhido aqui volta o seletor para
  // "a mesma da pesquisa".
  const prevMarkedHotelRef = useRef<number | null>(markedHotelId ?? null);
  useEffect(() => {
    const prev = prevMarkedHotelRef.current;
    const cur = markedHotelId ?? null;
    if (cur === prev) return;
    prevMarkedHotelRef.current = cur;
    if (cur !== null) applyHotel(String(cur));
    else if (prev !== null && hotelId === String(prev)) applyHotel("");
    // applyHotel/hotelId lidos do render atual de propósito: o gatilho
    // é só a mudança da marcação.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [markedHotelId]);

  const diaria = data?.hotel?.diaria ?? null;
  // Hospedagem por QUARTO (mesma convenção da pesquisa, 13/12/2026): um
  // quarto para cada 2 pessoas — o total é diária × noites × quartos.
  const hotelRooms = Math.ceil(peopleNum / 2);
  const hotelTotal = diaria !== null && data ? diaria * data.nights * hotelRooms : null;
  const itemsTotal = items.reduce((a, i) => a + (i.cost ?? 0), 0);
  const total = (hotelTotal ?? 0) + itemsTotal;
  const tetoTotal = data?.tetoTotal ?? teto * peopleNum;
  const hasUnknownCost = diaria === null || items.some((i) => i.cost === null);
  // NENHUM componente com preço computável (diária a confirmar e itens
  // todos sem preço em R$ — ex.: preços só em moeda estrangeira): o total
  // NÃO é R$ 0, é "a confirmar com as casas". Itens livres têm custo 0 e
  // não contam como preço.
  const hasAnyPrice = diaria !== null || items.some((i) => i.cost !== null && i.cost > 0);

  // FECHAMENTO DA VIAGEM (decisão de Adelci, 14/12/2026): o somatório
  // do roteiro fecha com o total da pesquisa. Total da viagem pelo
  // roteiro = total do roteiro (hospedagem + itens com preço, reagindo
  // às trocas e sugestões) + deslocamento da pesquisa + alimentação
  // estimada das refeições "a confirmar" + taxas da pesquisa. Refeição
  // com preço real entra pelo preço (já está no total do roteiro);
  // refeição "a confirmar" entra pela estimativa da pesquisa —
  // estimativa por refeição do grupo = alimGrupo ÷ (2 × diárias) —
  // sem dupla contagem. Sem NENHUM item de restaurante no roteiro mas
  // com alimGrupo > 0 (ex.: modo lanches), a alimentação entra inteira
  // pela estimativa. A diferença para a pesquisa é decomposta nas
  // causas presentes (passeios pelo preço real, refeições pelo preço
  // real, hospedagem diferente da pesquisa), cada uma nomeada em
  // linguagem simples. O bloco só existe com os componentes da
  // pesquisa no estado e o mesmo nº de pessoas dela — roteiro
  // reaberto sem esse contexto não mostra o bloco.
  const fechamento = (() => {
    if (!data || !searchSummary || !hasAnyPrice) return null;
    if (data.people !== searchSummary.people) return null;
    const restItems = items.filter((i) => i.kind === "restaurante");
    const pricedMeals = restItems.filter((i) => i.cost !== null);
    const unpricedMeals = restItems.length - pricedMeals.length;
    const estPorRefeicao = searchSummary.alimGrupo > 0 && data.nights > 0 ? searchSummary.alimGrupo / (2 * data.nights) : 0;
    let alimEstimada = 0;
    let alimLabel: string | null = null;
    if (restItems.length === 0) {
      if (searchSummary.alimGrupo > 0) {
        alimEstimada = searchSummary.alimGrupo;
        alimLabel = "Alimentação (estimativa da pesquisa)";
      }
    } else if (unpricedMeals > 0 && estPorRefeicao > 0) {
      alimEstimada = unpricedMeals * estPorRefeicao;
      alimLabel = `Alimentação estimada (${unpricedMeals} ${unpricedMeals === 1 ? "refeição" : "refeições"} a confirmar)`;
    }
    const taxas = searchSummary.taxasGrupo > 0 ? searchSummary.taxasGrupo : 0;
    const totalViagem = total + searchSummary.transpGrupo + alimEstimada + taxas;
    const pesquisaTotal = searchSummary.totalGrupo;
    const diferenca = totalViagem - pesquisaTotal;

    // Decomposição da diferença — só causas com |valor| ≥ R$ 1.
    const pricedTours = items.filter((i) => i.kind === "passeio" && i.cost !== null && i.cost > 0);
    const passeiosRoteiro = items.filter((i) => i.kind === "passeio").reduce((a, i) => a + (i.cost ?? 0), 0);
    const vPasseios = passeiosRoteiro - searchSummary.passeiosGrupo;
    const refeicoesPrecoReal = pricedMeals.reduce((a, i) => a + (i.cost ?? 0), 0);
    const vRefeicoes = refeicoesPrecoReal - pricedMeals.length * estPorRefeicao;
    const vHospedagem = (hotelTotal ?? 0) - searchSummary.hospGrupo;
    const vResto = diferenca - vPasseios - vRefeicoes - vHospedagem;

    const causas: { valor: number; texto: string }[] = [];
    if (Math.abs(vPasseios) >= 1) {
      let texto: string;
      if (vPasseios > 0 && searchSummary.passeiosGrupo === 0) {
        texto =
          pricedTours.length >= 1 && pricedTours.length <= 3
            ? `são os passeios com preço real (${pricedTours.map((t) => t.title).join(", ")}), que na pesquisa estavam “sob consulta”`
            : "são os passeios com preço real do roteiro, que na pesquisa estavam “sob consulta”";
      } else if (vPasseios > 0) {
        texto = "são os passeios do roteiro, que entraram pelos preços reais acima do que a pesquisa contou";
      } else {
        texto = "são os passeios do roteiro, que somaram menos que o que a pesquisa contou";
      }
      causas.push({ valor: vPasseios, texto });
    }
    if (Math.abs(vRefeicoes) >= 1) {
      let texto: string;
      if (vRefeicoes > 0) {
        texto =
          pricedMeals.length === 1
            ? `a refeição com preço real (${pricedMeals[0]?.title ?? ""}) entrou acima da estimativa da pesquisa`
            : "as refeições com preço real entraram acima da estimativa da pesquisa";
      } else {
        texto =
          pricedMeals.length === 1
            ? `a refeição com preço real (${pricedMeals[0]?.title ?? ""}) entrou abaixo da estimativa da pesquisa`
            : "as refeições com preço real entraram abaixo da estimativa da pesquisa";
      }
      causas.push({ valor: vRefeicoes, texto });
    }
    if (Math.abs(vHospedagem) >= 1) {
      let texto: string;
      if (vHospedagem > 0) {
        texto =
          searchSummary.hospInfo === "sob-consulta"
            ? "é a hospedagem do roteiro — na pesquisa ela estava sob consulta, fora do total"
            : "é a hospedagem do roteiro, acima da que a pesquisa contou";
      } else {
        texto =
          diaria === null
            ? "é a hospedagem, que ficou a confirmar no roteiro — na pesquisa ela entrava no total"
            : "é a hospedagem do roteiro, abaixo da que a pesquisa contou";
      }
      causas.push({ valor: vHospedagem, texto });
    }
    if (Math.abs(vResto) >= 1) {
      causas.push({
        valor: vResto,
        texto:
          vResto > 0
            ? "o roteiro tem refeições a mais do que a estimativa da pesquisa contava"
            : "o roteiro tem refeições a menos do que a estimativa da pesquisa contava",
      });
    }
    return { alimEstimada, alimLabel, taxas, totalViagem, pesquisaTotal, diferenca, causas };
  })();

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
        // As sugestões acima do perfil não vão no registro salvo: são
        // ajuda de montagem, não item escolhido — e esvaziá-las mantém
        // o JSON dentro do limite do servidor em roteiros longos.
        itemsJson: JSON.stringify({ hotel: data?.hotel ?? null, people: peopleNum, startDate: startDate || null, items: items.map((i) => ({ ...i, sugestoes: [] })) }),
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
      setItems(items.map((i) => (i.id === item.id ? { ...i, kind: "livre", refId: null, title: "Horário livre", subtitle: "Tempo seu, sem compromisso marcado.", desc: null, cost: 0, site: null, whats: null, tel: null, horarioTxt: null, horarioAviso: false, sugestoes: [] } : i)));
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
                desc: t.descricao ?? t.pq ?? null,
                cost: tourCost(t),
                site: t.site,
                whats: t.whats,
                tel: t.tel,
                horarioTxt: null,
                horarioAviso: false,
                sugestoes: [],
              }
            : i,
        ),
      );
    } else if (kind === "restaurante") {
      const r = data.restaurantPool.find((x) => x.id === id);
      if (!r) return;
      const label = item.slot === "noite" ? "Jantar" : item.slot === "tarde" ? "Almoço" : "Refeição";
      // Horário da casa trocada NESTE turno: mesma regra do servidor —
      // texto confirmado vai no item; sem texto e sem a flag do turno
      // confirmada, o item carrega o aviso de confirmar o horário.
      const flagTurno = item.slot === "noite" ? r.abreJantar : item.slot === "tarde" ? r.abreAlmoco : null;
      setItems(
        items.map((i) =>
          i.id === item.id
            ? {
                ...i,
                kind: "restaurante",
                refId: r.id,
                title: `${label} — ${r.name}`,
                subtitle: r.menu.length > 0 ? `Cardápio no app (${r.menu.length} pratos) · Nota AXIS ${r.notaAxis !== null ? r.notaAxis.toFixed(1) : "em coleta"}` : `Cardápio a confirmar com a casa · Nota AXIS ${r.notaAxis !== null ? r.notaAxis.toFixed(1) : "em coleta"}`,
                desc: r.pq ?? null,
                cost: r.ticket === null ? null : Math.round(r.ticket * peopleNum * 100) / 100,
                site: r.site,
                whats: r.whats,
                tel: r.tel,
                horarioTxt: r.horarioTxt,
                horarioAviso: r.horarioTxt === null && flagTurno === null,
                sugestoes: [],
              }
            : i,
        ),
      );
    }
  };

  // Sugestão acima do perfil (vem pronta do servidor): a troca usa o
  // CUSTO QUE O SERVIDOR ENVIOU — já calculado para o grupo e já
  // convertido pela cotação do dia — em vez de recalcular dos campos
  // brutos da ficha (a troca manual acima não converte moeda
  // estrangeira). Vale para restaurante no lugar de restaurante e
  // passeio no lugar de passeio (ou de turno de passeio livre).
  const applySugestao = (item: ItineraryItem, s: ItineraryItem["sugestoes"][number]) => {
    const kind = item.kind === "restaurante" ? "restaurante" : "passeio";
    const label = item.slot === "noite" ? "Jantar" : item.slot === "tarde" ? "Almoço" : "Refeição";
    // Horário da casa sugerida NESTE turno (só restaurante tem): mesma
    // regra do servidor e da troca manual acima.
    const flagTurno = item.slot === "noite" ? s.abreJantar : item.slot === "tarde" ? s.abreAlmoco : null;
    setItems(
      items.map((i) =>
        i.id === item.id
          ? {
              ...i,
              kind,
              refId: s.id,
              title: kind === "restaurante" ? `${label} — ${s.nome}` : s.nome,
              subtitle: s.subtitle,
              desc: s.desc ?? null,
              cost: s.custo,
              site: s.site,
              whats: s.whats,
              tel: s.tel,
              horarioTxt: kind === "restaurante" ? s.horarioTxt : null,
              horarioAviso: kind === "restaurante" && s.horarioTxt === null && flagTurno === null,
              sugestoes: [],
            }
          : i,
      ),
    );
  };

  const reserveItem = (item: ItineraryItem, channel: "whatsapp" | "site" | "telefone") => {
    if (item.refId === null) return;
    // Logged in: linked by the server. Visitor: one light identification
    // ask before the first contact — never a gate (owner rule, 12/12/2026).
    if (token) {
      void doReserveItem(item, channel, null);
      return;
    }
    guestGate.gate(
      (guest) => {
        void doReserveItem(item, channel, guest);
      },
      item.kind === "passeio" ? "a operadora" : "o restaurante",
    );
  };

  const doReserveItem = async (item: ItineraryItem, channel: "whatsapp" | "site" | "telefone", guest: GuestId | null) => {
    if (item.refId === null) return;
    const date = startDate ? addDays(startDate, item.day - 1) : null;
    try {
      if (item.kind === "passeio") {
        const res = await api.registerTourContact({
          token,
          tourId: item.refId,
          channel,
          date,
          people: peopleNum,
          guestName: guest?.name ?? null,
          guestWhats: guest?.whats ?? null,
        visitorKey: getVisitorKey(),
        });
        if (!res.ok) throw new Error(res.error ?? "falha");
        pixelEvent("Contact", { content_category: "passeio" });
        pixelEvent("Lead", { content_category: "passeio" });
        setRecordMsg({ ...recordMsg, [item.id]: `Contato registrado: ${res.code} · código ${res.voucherCode}` });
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
          guestName: guest?.name ?? null,
          guestWhats: guest?.whats ?? null,
        visitorKey: getVisitorKey(),
        });
        if (!res.ok) throw new Error(res.error ?? "falha");
        pixelEvent("Contact", { content_category: "restaurante" });
        pixelEvent("Lead", { content_category: "restaurante" });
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
      setError("Não consegui registrar o contato agora. Tente de novo em instantes.");
    }
  };

  const reserveHotel = (channel: "whatsapp" | "reserva" | "site" | "telefone") => {
    if (!data?.hotel) return;
    // Logged in: linked by the server. Visitor: one light identification
    // ask before the first contact — never a gate (owner rule, 12/12/2026).
    if (token) {
      void doReserveHotel(channel, null);
      return;
    }
    guestGate.gate((guest) => {
      void doReserveHotel(channel, guest);
    }, "a pousada");
  };

  const doReserveHotel = async (channel: "whatsapp" | "reserva" | "site" | "telefone", guest: GuestId | null) => {
    if (!data?.hotel) return;
    try {
      const res = await api.registerContact({
        token,
        hotelId: data.hotel.id,
        channel,
        checkin: startDate || null,
        checkout: startDate ? addDays(startDate, data.nights) : null,
        // O roteiro conhece o nº de pessoas: ele entra na frase de datas da
        // mensagem (o cartão do hotel não conhece e não passa — 16/12/2026).
        people: data.people,
        guestName: guest?.name ?? null,
        guestWhats: guest?.whats ?? null,
        visitorKey: getVisitorKey(),
      });
      if (!res.ok) throw new Error(res.error ?? "falha");
      pixelEvent("Contact", { content_name: data.hotel.name, content_category: "hospedagem" });
      pixelEvent("Lead", { content_name: data.hotel.name, content_category: "hospedagem" });
      setRecordMsg({ ...recordMsg, hotel: `Contato registrado: ${res.code} · código ${res.voucherCode}` });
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
      setError("Não consegui registrar o contato da hospedagem agora. Tente de novo.");
    }
  };

  const days = data ? Array.from({ length: data.nights }, (_, i) => i + 1) : [];

  // Opções do seletor de hospedagem: as 30 primeiras da lista + o
  // hotel MARCADO, se ele estiver além das 30 — o seletor precisa
  // mostrar a escolha que está valendo.
  const hotelOptions = (() => {
    const opts = hotels.slice(0, 30);
    const marked = markedHotelId ? hotels.find((h) => h.id === markedHotelId) : undefined;
    return marked && !opts.some((h) => h.id === marked.id) ? [...opts, marked] : opts;
  })();
  const markedHotelName = markedHotelId ? (hotels.find((h) => h.id === markedHotelId)?.name ?? null) : null;

  // PDF do roteiro (16/12/2026): monta o retrato do roteiro EXATAMENTE
  // como ele está na tela — itens já trocados incluídos, registros de
  // contato/reserva (onde mora o código do voucher) incluídos — e pede
  // a impressão do documento limpo (PrintDoc). Os textos de custo
  // replicam os da tela, para o papel nunca divergir do app.
  const printItinerary = () => {
    if (!data) return;
    const itin: AxisPrintItinerary = {
      hotel: data.hotel
        ? {
            name: data.hotel.name,
            notaAxis: data.hotel.notaAxis,
            diariaTxt:
              diaria !== null
                ? `${fmtBRL(diaria)} × ${data.nights} diárias${hotelRooms > 1 ? ` × ${hotelRooms} quartos` : ""} = ${fmtBRL(hotelTotal)}`
                : data.hotel.diariaExt
                  ? `diária ${data.hotel.diariaExt} — total a confirmar com a casa`
                  : "diária a confirmar com a casa",
            whats: data.hotel.whats,
            tel: data.hotel.tel,
            site: data.hotel.site,
            reserva: data.hotel.reserva,
            // Descrição curta da ficha da casa (PDF do roteiro).
            desc: data.hotel.pq ?? null,
          }
        : null,
      hotelRecord: recordMsg["hotel"] ?? null,
      nights: data.nights,
      people: peopleNum,
      startDate,
      days: days.map((day) => {
        const dayItems = items.filter((i) => i.day === day);
        const dayCost = (diaria ?? 0) + dayItems.reduce((a, i) => a + (i.cost ?? 0), 0);
        return {
          day,
          dateLabel: startDate ? addDays(startDate, day - 1).split("-").reverse().join("/") : null,
          costTxt: `Custo estimado do dia: ${fmtBRL(dayCost)}${
            diaria !== null ? ` (inclui a diária de ${fmtBRL(diaria)})` : " (sem a diária, a confirmar)"
          }`,
          items: dayItems.map((item) => ({
            slot: (SLOT_LABEL[item.slot] ?? item.slot).toUpperCase(),
            kind: item.kind === "passeio" ? "PASSEIO" : item.kind === "restaurante" ? "RESTAURANTE" : "LIVRE",
            title: item.title,
            subtitle: item.subtitle,
            desc: item.desc ?? null,
            costTxt: item.cost === null ? "a confirmar" : item.cost === 0 ? "—" : fmtBRL(item.cost),
            horarioTxt: item.kind === "restaurante" ? item.horarioTxt : null,
            record: recordMsg[item.id] ?? null,
          })),
        };
      }),
      total,
      totalLabel: hasAnyPrice ? fmtBRL(total) : "Total a confirmar com as casas",
      hasAnyPrice,
      hasUnknownCost,
      notes: data.notes,
      fechamento:
        fechamento && searchSummary
          ? {
              lines: [
                { label: "Total do roteiro", value: fmtBRL(total) },
                searchSummary.mode === "voo"
                  ? { label: "Voo", value: "preço oficial no bloco Voos — fora do total" }
                  : { label: "+ Deslocamento (da pesquisa)", value: fmtBRL(searchSummary.transpGrupo) },
                ...(fechamento.alimLabel && fechamento.alimEstimada > 0
                  ? [{ label: `+ ${fechamento.alimLabel}`, value: fmtBRL(fechamento.alimEstimada) }]
                  : []),
                ...(fechamento.taxas > 0
                  ? [{ label: "+ Taxas do destino (da pesquisa)", value: fmtBRL(fechamento.taxas) }]
                  : []),
              ],
              totalViagem: fechamento.totalViagem,
              pesquisaTotal: fechamento.pesquisaTotal,
              diferencaTxt:
                Math.abs(fechamento.diferenca) < 1
                  ? "Fecha com a pesquisa: o total da viagem pelo roteiro é o mesmo que a pesquisa mostrou."
                  : `Diferença para a pesquisa: ${fmtBRL(Math.abs(fechamento.diferenca))} ${fechamento.diferenca > 0 ? "a mais" : "a menos"}.`,
              causas: fechamento.causas.map(
                (c) => `${fmtBRL(Math.abs(c.valor))} ${c.valor > 0 ? "a mais" : "a menos"} — ${c.texto}.`,
              ),
            }
          : null,
    };
    requestAxisPrint({
      result: printResult ?? null,
      destName,
      foodMode: printFoodMode ?? "restaurantes",
      avaliadoLabel: null,
      itinerary: itin,
    });
  };

  return (
    <div className="mt-10">
      <SectionTitle sub={`O dia a dia da sua viagem a ${destName}: ${nights} ${nights === 1 ? "diária" : "diárias"}, na sua motivação${teto > 0 ? " e dentro do seu teto" : ""} — com hospedagem, passeios e restaurantes do catálogo, sem encher o dia. É uma sugestão editável: troque, remova e reserve direto em cada item.`}>
        Roteiro da viagem
      </SectionTitle>
      <form
        className="grid gap-4 sm:grid-cols-3"
        onSubmit={(e) => {
          e.preventDefault();
          build.mutate(undefined);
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
        <Field label="Hospedagem do roteiro" hint="Com o roteiro montado, trocar aqui remonta o roteiro na hora com o novo hotel.">
          <select className={inputCls} value={hotelId} onChange={(e) => applyHotel(e.target.value)} aria-label="Hospedagem do roteiro">
            <option value="">A mesma da pesquisa (mesmo valor)</option>
            {hotelOptions.map((h) => (
              <option key={h.id} value={h.id}>
                {h.name}
                {h.diaria !== null ? ` — ${fmtBRL(h.diaria)}/diária` : h.diariaExt ? ` — ${h.diariaExt}/diária` : ""}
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
      {(markedHotelId || markedTourId || markedRestId) && (
        <p className="mt-3 text-sm text-[var(--dim)]">
          Suas escolhas marcadas neste destino entram neste roteiro com prioridade
          {markedHotelName ? (
            <>
              : hotel <strong className="text-[var(--text)]">{markedHotelName}</strong>
            </>
          ) : (
            ""
          )}
          {markedTourName ? (
            <>
              {" · "}passeio <strong className="text-[var(--text)]">{markedTourName}</strong>
            </>
          ) : (
            ""
          )}
          {markedRestName ? (
            <>
              {" · "}restaurante <strong className="text-[var(--text)]">{markedRestName}</strong>
            </>
          ) : (
            ""
          )}
          .
        </p>
      )}
      {error && <p role="alert" className="mt-3 text-sm text-[var(--bad)]">{error}</p>}
      {guestGate.prompt}

      {data && (
        // Roteiro recolhível (ordem do proprietário, 14/12/2026 — toda
        // lista pode recuar, o roteiro também): nasce RECOLHIDO, mesmo
        // logo após montar ou remontar (regra geral de 14/12/2026
        // 20:29 — toda área recolhe, sem exceção para o roteiro);
        // aberto, fica em área limitada com rolagem própria e
        // "Fechar ✕" no cabeçalho e no fim. O cabeçalho recolhido
        // resume: dias + total, com a linha explicativa (hint).
        // keepMounted: fechar só OCULTA — itens trocados, sugestões
        // aplicadas, mensagens de reserva e o salvar NÃO se perdem ao
        // recolher e reabrir. Remontar (resetKey = buildCount) volta a
        // nascer recolhido.
        <CollapsibleListSection
          className="mt-6"
          title="Seu roteiro"
          count={data.nights}
          summary={`${data.nights} ${data.nights === 1 ? "dia" : "dias"} · ${hasAnyPrice ? `Total ${fmtBRL(total)}` : "Total a confirmar com as casas"}`}
          defaultOpen={false}
          keepMounted={true}
          resetKey={buildCount}
          hint="O seu roteiro dia a dia, com os itens de cada turno e o fechamento da viagem."
        >
          {data.hotel && (
            <article className="rounded-[var(--radius)] border border-[var(--accent)] bg-[var(--surface)] p-4">
              <p className="text-xs font-semibold tracking-wide text-[var(--accent-2)]">HOSPEDAGEM DO ROTEIRO</p>
              <div className="mt-1 flex flex-wrap items-end justify-between gap-2">
                <h3 className="font-display text-xl font-semibold">{data.hotel.name}</h3>
                <p className="text-sm text-[var(--dim)]">
                  Nota AXIS {data.hotel.notaAxis !== null ? data.hotel.notaAxis.toFixed(1) : "em coleta"} ·{" "}
                  {diaria !== null
                    ? hotelRooms > 1
                      ? `${fmtBRL(diaria)} × ${data.nights} diárias × ${hotelRooms} quartos = ${fmtBRL(hotelTotal)}`
                      : `${fmtBRL(diaria)} × ${data.nights} diárias = ${fmtBRL(hotelTotal)}`
                    : data.hotel.diariaExt
                      ? `diária ${data.hotel.diariaExt} — total a confirmar com a casa`
                      : "diária a confirmar com a casa"}
                </p>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {data.hotel.reserva && <GoldButton onClick={() => void reserveHotel("reserva")}>Reservar direto</GoldButton>}
                {data.hotel.whats && <GoldButton onClick={() => void reserveHotel("whatsapp")}>WhatsApp da casa</GoldButton>}
                {data.hotel.site && !data.hotel.reserva && <GhostButton onClick={() => void reserveHotel("site")}>Site oficial</GhostButton>}
                {data.hotel.tel && <GhostButton onClick={() => void reserveHotel("telefone")}>Ligar {data.hotel.tel}</GhostButton>}
                <GhostButton onClick={() => setShowHotelPicker((v) => !v)} aria-expanded={showHotelPicker}>
                  {showHotelPicker ? "Fechar a troca" : "Trocar hospedagem"}
                </GhostButton>
              </div>
              {showHotelPicker && (
                <div className="mt-3 rounded-[10px] border border-[var(--border)] bg-[var(--surface-2)] p-2">
                  <p className="px-2 pb-2 text-xs text-[var(--dim)]">
                    Toque numa hospedagem para trocar: o roteiro remonta na hora com o novo hotel e os totais atualizam.
                  </p>
                  <div className="max-h-72 space-y-1 overflow-y-auto">
                    <button
                      type="button"
                      disabled={build.isPending}
                      aria-pressed={hotelId === ""}
                      onClick={() => {
                        applyHotel("");
                        setShowHotelPicker(false);
                      }}
                      className={`block w-full rounded-[8px] border px-3 py-2 text-left ${hotelId === "" ? "border-[var(--accent)] bg-[var(--surface)]" : "border-transparent hover:border-[var(--border)]"}`}
                    >
                      <span className="block font-medium">
                        A mesma da pesquisa (mesmo valor)
                        {hotelId === "" && <span className="ml-2 text-xs font-semibold text-[var(--accent-2)]">NO ROTEIRO</span>}
                      </span>
                      <span className="block text-sm text-[var(--dim)]">
                        A hospedagem que a pesquisa contou{hotelId === "" ? ` — hoje, ${data.hotel.name}` : ""}
                      </span>
                    </button>
                    {hotels.slice(0, 30).map((h) => {
                      const selected = hotelId === String(h.id);
                      const isCurrent = selected || (hotelId === "" && h.id === data.hotel?.id);
                      return (
                        <button
                          key={h.id}
                          type="button"
                          disabled={build.isPending}
                          aria-pressed={selected}
                          onClick={() => {
                            applyHotel(String(h.id));
                            setShowHotelPicker(false);
                          }}
                          className={`block w-full rounded-[8px] border px-3 py-2 text-left ${isCurrent ? "border-[var(--accent)] bg-[var(--surface)]" : "border-transparent hover:border-[var(--border)]"}`}
                        >
                          <span className="block font-medium">
                            {h.name}
                            {isCurrent && <span className="ml-2 text-xs font-semibold text-[var(--accent-2)]">NO ROTEIRO</span>}
                          </span>
                          <span className="block text-sm text-[var(--dim)]">
                            Nota AXIS {h.notaAxis !== null ? h.notaAxis.toFixed(1) : "em coleta"} ·{" "}
                            {h.diaria !== null ? `${fmtBRL(h.diaria)}/diária` : h.diariaExt ? `${h.diariaExt}/diária` : "diária a confirmar com a casa"}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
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
                        {item.kind === "restaurante" && item.horarioTxt && (
                          <p className="mt-2 text-xs text-[var(--dim)]">Horário de funcionamento: {item.horarioTxt}</p>
                        )}
                        {item.kind === "restaurante" && item.horarioAviso && (
                          <p className="mt-2 text-xs font-medium text-[var(--warn)]">⚠ Confirmar o horário de funcionamento</p>
                        )}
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
                                    {r.ticket !== null ? ` — ticket ${fmtBRL(r.ticket)}` : r.ticketExt ? ` — ticket ${r.ticketExt}` : ""}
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
                        {item.sugestoes.length > 0 && (
                          <div className="mt-2 flex flex-wrap items-center gap-2">
                            <p className="text-xs text-[var(--dim)]">Acima do seu perfil, você pode escolher:</p>
                            {item.sugestoes.map((s) => (
                              <button
                                key={s.id}
                                type="button"
                                onClick={() => applySugestao(item, s)}
                                className="rounded-full border border-[var(--accent)] px-2.5 py-1 text-xs font-medium text-[var(--accent-2)]"
                                aria-label={`Trocar este item por ${s.nome}, por ${fmtBRL(s.custo)}`}
                              >
                                {s.nome} · {fmtBRL(s.custo)}
                              </button>
                            ))}
                          </div>
                        )}
                        {item.kind !== "livre" && <RideButtons destName={item.title} address={destName} />}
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
                {hasAnyPrice ? (
                  <p className="font-display text-3xl font-bold text-[var(--accent-2)]">{fmtBRL(total)}</p>
                ) : (
                  <p className="font-display text-3xl font-bold text-[var(--accent-2)]">Total a confirmar com as casas</p>
                )}
              </div>
              {tetoTotal > 0 ? (
                <p className="text-sm text-[var(--dim)]">
                  Seu teto: {fmtBRL(teto)} por pessoa · {fmtBRL(tetoTotal)} no total
                  <span className={`block font-medium ${total <= tetoTotal ? "text-[var(--ok)]" : "text-[var(--bad)]"}`}>
                    {total <= tetoTotal
                      ? `Dentro do teto, com ${fmtBRL(tetoTotal - total)} de folga`
                      : `Acima do teto em ${fmtBRL(total - tetoTotal)} — troque ou remova itens para caber`}
                  </span>
                </p>
              ) : (
                <p className="text-sm text-[var(--dim)]">
                  Sem teto definido nesta pesquisa
                  <span className="block font-medium text-[var(--accent-2)]">Vale o total estimado ao lado — monte o roteiro no seu ritmo</span>
                </p>
              )}
            </div>
            {tetoTotal > 0 && (
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-[var(--surface-2)]" aria-hidden="true">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${Math.min(100, (total / tetoTotal) * 100)}%`,
                    background: total <= tetoTotal ? "var(--ok)" : "var(--bad)",
                  }}
                />
              </div>
            )}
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
              <GhostButton onClick={printItinerary}>Imprimir / baixar PDF</GhostButton>
            </div>
            <p className="mt-2 text-xs text-[var(--dim)]">
              O PDF traz a curadoria completa — notas, motivos, total e o roteiro dia a dia com a hospedagem —
              para guardar no celular ou imprimir.
            </p>
            {savedCode && (
              <p role="status" className="mt-2 rounded-[10px] border border-[var(--ok)] px-3 py-2 text-sm text-[var(--ok)]">
                Roteiro salvo: {savedCode}. Ele fica registrado na Axis Viaje com os itens que você escolheu.
              </p>
            )}
          </div>

          {fechamento && (
            <div className="mt-4 rounded-[var(--radius)] border border-[var(--accent)] bg-[var(--surface)] p-4">
              <p className="text-xs font-semibold tracking-wide text-[var(--accent-2)]">FECHAMENTO DA VIAGEM</p>
              <div className="mt-3 space-y-1 text-sm">
                <div className="flex items-baseline justify-between gap-3">
                  <span>Total do roteiro</span>
                  <span className="font-medium">{fmtBRL(total)}</span>
                </div>
                <div className="flex items-baseline justify-between gap-3">
                  <span>{searchSummary?.mode === "voo" ? "Voo" : "+ Deslocamento (da pesquisa)"}</span>
                  <span className="font-medium">
                    {searchSummary?.mode === "voo"
                      ? "preço oficial no bloco Voos — fora do total"
                      : fmtBRL(searchSummary?.transpGrupo ?? 0)}
                  </span>
                </div>
                {fechamento.alimLabel && fechamento.alimEstimada > 0 && (
                  <div className="flex items-baseline justify-between gap-3">
                    <span>+ {fechamento.alimLabel}</span>
                    <span className="font-medium">{fmtBRL(fechamento.alimEstimada)}</span>
                  </div>
                )}
                {fechamento.taxas > 0 && (
                  <div className="flex items-baseline justify-between gap-3">
                    <span>+ Taxas do destino (da pesquisa)</span>
                    <span className="font-medium">{fmtBRL(fechamento.taxas)}</span>
                  </div>
                )}
                <div className="flex items-baseline justify-between gap-3 border-t border-[var(--border)] pt-2">
                  <span className="font-medium">Total da viagem pelo roteiro</span>
                  <span className="font-display text-xl font-bold text-[var(--accent-2)]">{fmtBRL(fechamento.totalViagem)}</span>
                </div>
                <div className="flex items-baseline justify-between gap-3 text-[var(--dim)]">
                  <span>Total que a pesquisa mostrou</span>
                  <span>{fmtBRL(fechamento.pesquisaTotal)}</span>
                </div>
              </div>
              {Math.abs(fechamento.diferenca) < 1 ? (
                <p className="mt-3 text-sm text-[var(--dim)]">
                  Fecha com a pesquisa: o total da viagem pelo roteiro é o mesmo que a pesquisa mostrou.
                </p>
              ) : (
                <div className="mt-3">
                  <p className="text-sm">
                    Diferença para a pesquisa:{" "}
                    <strong className="text-[var(--accent-2)]">
                      {fmtBRL(Math.abs(fechamento.diferenca))} {fechamento.diferenca > 0 ? "a mais" : "a menos"}
                    </strong>
                  </p>
                  {fechamento.causas.length > 0 && (
                    <ul className="mt-1 space-y-1">
                      {fechamento.causas.map((c) => (
                        <li key={c.texto} className="text-xs text-[var(--dim)]">
                          {fmtBRL(Math.abs(c.valor))} {c.valor > 0 ? "a mais" : "a menos"} — {c.texto}.
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>
          )}
          <ReferenceValuesNotice className="mt-3" />
          {printResult && printResult.hotelNightAlta != null && (
            <HighSeasonReferenceLine
              value={printResult.hotelNightAlta}
              note={printResult.hotelNightAltaNote}
              className="mt-3"
            />
          )}
        </CollapsibleListSection>
      )}
      {showSignupCta && onSignupClick && (
        <SignupCtaCard
          title="Guarde este roteiro — crie o seu cadastro"
          text="Com a conta criada, as suas pesquisas e reservas ficam registradas e você entra de qualquer aparelho. E quem é cadastrado tem condições especiais nas reservas diretas com as casas."
          onSignup={onSignupClick}
        />
      )}
    </div>
  );
}
