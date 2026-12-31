import { useEffect, useRef, useState, type RefObject } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { SafeAreaTopScrim, MapViewer } from "./compat";
import { FIELDS } from "./fields";
import { api, type ApiResponse } from "./api";
import { pixelEvent } from "./pixel";
import {
AXIS_CONTACT_EMAIL, AXIS_WHATSAPP_RECEIVING,
AxisCreditSection,
AxisWhatsAppLink,
BrandFooter,
BrandHero,
CollapsibleListSection,
Field,
GhostButton,
GoldButton,
IMAGES,
MarkChoiceControl,
MediaGallery,
NavButtons,
cardClickOpens,
mediaSrc,
PlacePhotoCover,
PlaceSwitcher,
placeHereLabel,
PROFILES,
RideButtons,
SectionTitle,
SignupCtaCard,
ReferenceValuesNotice,
HighSeasonReferenceLine,
WhatsSendButton,
StatusPill,
ToggleChevron,
TRANSPORTS,
fmtBRL,
getClientToken,
getVisitorKey,
VoucherCard,
type ResearchVoucher,
isHereExpression,
isOwnerDevice,
inputCls,
setClientToken,
useGuestGate,
usePlaceHere,
type Catalog,
type Client,
type GoNow,
type GuestId,
type Hotel,
type MarkedChoice,
type MarkedHotelChoice,
type MediaItem,
type PlaceHerePlace,
type TripResult,
} from "./ui";
import { AIRPORT_CATEGORIES, AIRPORT_HUBS, airportShortName, airportSiteUrl, matchAirportHub, type AirportHub } from "./airports";
import { InstallAppSection } from "./pwa";
import { AssistantFab } from "./Assistant";
import { OwnerSection } from "./Owner";
import { PartnerSection } from "./Partner";
import { RadarSection } from "./Radar";
import {
  TempoConviteLinha,
  TempoGateProvider,
  useEhVisitanteTempo,
  useReivindicaConvite,
  useTempoAcesso,
} from "./tempo-gate";
import { CLIMA_SAZONAL } from "./clima-sazonal";
import { ItinerarySection, NearbyRestaurantsSection, RestaurantCard, RestaurantsSection, TourCard, ToursSection, type SearchSummary } from "./Modules";
import { PrintDocumentHost, curadoriaPrintPayload, requestAxisPrint } from "./PrintDoc";
import { suggestLocalidades } from "./localidades";
import {
  FLIGHT_AIRPORTS,
  flightSearchLinks,
  nearestFlightAirport,
  type FlightAirport,
} from "./flights";

const SNAPSHOT_NOTE =
  "Diárias: snapshot Agoda e fontes oficiais, consultados em 10/12/2026. O voo não entra estimado: o preço real da companhia é consultado no bloco Voos de cada destino.";

export function App() {
  const queryClient = useQueryClient();
  const [token, setToken] = useState<string | null>(() => getClientToken());
  const catalog = useQuery({ queryKey: ["catalog"], queryFn: () => api.getCatalog({}) });
  const session = useQuery({
    queryKey: ["session", token],
    queryFn: () => api.getSession({ token: token ?? "" }),
    enabled: token !== null,
  });
  const client: Client | null = session.data?.client ?? null;

  // Persistent login: the stored session token is revalidated on every
  // opening, so the client stays signed in across visits. If the server no
  // longer accepts it (30 days without use, or revoked by the owner), drop
  // it locally so the person lands cleanly on the login form instead of a
  // half-signed-in state.
  useEffect(() => {
    if (token && session.data && !session.data.client) {
      setClientToken(null);
      setToken(null);
    }
  }, [token, session.data]);

  // Aggregate access counter for the owner's statistics: one count per app
  // opening (per browser session), timestamp only on the server.
  useEffect(() => {
    try {
      if (sessionStorage.getItem("axis-viaje-acesso-contado")) return;
      sessionStorage.setItem("axis-viaje-acesso-contado", "1");
    } catch {
      // storage unavailable: still count this opening
    }
    api.trackAccess({}).catch(() => {});
  }, []);

  const accountRef = useRef<HTMLDivElement>(null);
  // Sinal para o botão "Meu cadastro" do topo EXPANDIR a seção de conta
  // (que nasce recolhida quando há cliente conectado): cada clique
  // incrementa o contador, e o AccountSection abre ao recebê-lo.
  const [accountExpandSignal, setAccountExpandSignal] = useState(0);
  const hotelsRef = useRef<HTMLDivElement>(null);
  const routeRef = useRef<HTMLDivElement>(null);

  // Discreet owner route (owner decision, 12/12/2026): the Owner Area has NO
  // visible entry point anywhere in the public interface — no button, link
  // or mention. It renders only when the app is opened with the hash
  // #/interno-axis; the owner password and all server-side protections stay
  // exactly as they were. Closing it also clears the hash from the address.
  const [internoAxis, setInternoAxis] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    if (window.location.hash === "#/interno-axis") return true;
    // Atalho da tela inicial (29/12/2026): o PWA abre pelo start_url e
    // perde o #/interno-axis do atalho. No aparelho onde o proprietário
    // já entrou com a senha (marca axis_owner_device, ver ui.tsx), a
    // abertura SEM rota explícita vai direto para a Área do
    // Proprietário. Rota explícita (#/radar etc.) nunca é desviada,
    // visitante sem a marca não vê nada, e fechar a área na sessão
    // volta para a home sem redirecionar de novo (só a abertura conta).
    const hash = window.location.hash;
    // Correção 31/12/2026: abertura automática SÓ pelo atalho instalado
    // (PWA standalone). Navegador comum — mesmo no aparelho do
    // proprietário — abre a home pública; a área interna só pelo link
    // #/interno-axis. Visitante nunca vê a Área do Proprietário.
    const standalone =
      window.matchMedia?.("(display-mode: standalone)").matches ||
      (navigator as { standalone?: boolean }).standalone === true;
    if ((hash === "" || hash === "#/") && standalone && isOwnerDevice()) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search + "#/interno-axis");
      return true;
    }
    return false;
  });
  useEffect(() => {
    const onHash = () => setInternoAxis(window.location.hash === "#/interno-axis");
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  const closeInternoAxis = () => {
    setInternoAxis(false);
    window.history.replaceState(null, "", window.location.pathname + window.location.search);
  };
  // Public Radar page (#/radar): editorial content of the platform — the
  // opposite of the owner route above, this one HAS visible entry points
  // (a card on the home screen, approved 25/12/2026, plus the brand
  // footer link) because it is meant to be read and shared.
  // While it is open it replaces the home sections between the brand hero
  // and the footer; closing it returns home and clears the hash.
  const [radar, setRadar] = useState<boolean>(
    () => typeof window !== "undefined" && window.location.hash === "#/radar",
  );
  useEffect(() => {
    const onHash = () => {
      const open = window.location.hash === "#/radar";
      setRadar(open);
      if (open) window.scrollTo({ top: 0 });
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  const closeRadar = () => {
    setRadar(false);
    window.history.replaceState(null, "", window.location.pathname + window.location.search);
  };
  // Área do Parceiro (#/parceiro, 29/12/2026): rota discreta, sem entrada
  // pública — o link vai direto para a casa parceira, que entra com o
  // login criado pelo proprietário. Substitui as seções da home entre o
  // herói e o rodapé, como o Radar; fechar limpa o hash.
  const [parceiro, setParceiro] = useState<boolean>(
    () => typeof window !== "undefined" && window.location.hash === "#/parceiro",
  );
  useEffect(() => {
    const onHash = () => {
      const open = window.location.hash === "#/parceiro";
      setParceiro(open);
      if (open) window.scrollTo({ top: 0 });
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  const closeParceiro = () => {
    setParceiro(false);
    window.history.replaceState(null, "", window.location.pathname + window.location.search);
  };
  // Destino tocado na lista de clima sazonal do Radar (26/12/2026):
  // fecha o Radar e entrega o nome à SearchSection, que carrega o
  // destino na caixa e pesquisa na hora — o mesmo comportamento do
  // toque numa sugestão. O pedido é consumido uma única vez (a
  // SearchSection avisa e o estado limpa), para reabrir/fechar o Radar
  // depois não repetir a pesquisa.
  const [radarDestRequest, setRadarDestRequest] = useState<{ name: string; nonce: number } | null>(null);
  const openDestinationFromRadar = (name: string) => {
    closeRadar();
    setRadarDestRequest({ name, nonce: Date.now() });
  };
  // Entrada "Voos" da tela inicial (aprovada por Adelci, 25/12/2026):
  // o cartão abre a pesquisa de voos oficiais na própria home, sem
  // exigir antes uma pesquisa de destino. A seção nasce fechada para
  // não poluir a tela inicial; o toque no cartão abre e rola até ela.
  // O modelo é o mesmo do bloco Voos de cada destino: preço real da
  // companhia via fonte oficial, nada de estimativa — enquanto a fonte
  // não liga, a consulta responde "em ativação", sem preço nenhum.
  const flightsRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);
  // Acolhida em espanhol (31/12/2026): quem chega da campanha ES
  // (Argentina/Uruguai) ou com o aparelho em espanhol encontra a
  // promessa do anúncio na própria língua, sem traduzir o app inteiro.
  const entradaEspanhol = (() => {
    try {
      const q = new URLSearchParams(window.location.search);
      const utm = `${q.get("utm_campaign") ?? ""} ${q.get("utm_content") ?? ""} ${q.get("utm_source") ?? ""}`;
      return utm.includes("anonovo_es") || (navigator.language ?? "").toLowerCase().startsWith("es");
    } catch { return false; }
  })();
  const [flightsOpen, setFlightsOpen] = useState(false);
  const openFlights = () => {
    setFlightsOpen(true);
    window.setTimeout(
      () => flightsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }),
      60,
    );
  };
  // "Ir agora" from any card: prefill the route destination and scroll to it.
  const [goNowRequest, setGoNowRequest] = useState<{
    text: string;
    lat: number | null;
    lon: number | null;
    nonce: number;
  } | null>(null);
  const [nearbyTicketBand, setNearbyTicketBand] = useState(1);
  const onGoNow: GoNow = (dest) => {
    setGoNowRequest({ ...dest, nonce: Date.now() });
    window.setTimeout(() => routeRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
  };

  // "Dentro do aeroporto" shortcuts from the "Ir agora" airport card:
  // scroll to the airport section with that hub (and category, when the
  // tap was on a category) already selected. A null iata only scrolls —
  // the typed airport matched no hub, so the person picks it in the
  // section's own selector.
  const airportRef = useRef<HTMLDivElement>(null);
  const [airportPick, setAirportPick] = useState<{
    iata: string | null;
    category: string | null;
    nonce: number;
  } | null>(null);
  const onAirportPick = (iata: string | null, category: string | null) => {
    setAirportPick({ iata, category, nonce: Date.now() });
    window.setTimeout(() => airportRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
  };

  const logout = useMutation({
    mutationFn: (t: string) => api.logoutClient({ token: t }),
    onError: () => {},
    onSettled: () => {
      setClientToken(null);
      setToken(null);
      queryClient.invalidateQueries({ queryKey: ["session"] });
    },
  });

  // Área do tempo (26/12/2026): cadastrado livre sempre; visitante vê uma
  // vez e depois encontra o convite ao cadastro gratuito (tempo-gate.tsx).
  // Sessão ainda conferindo = null, para não consumir a visita grátis de
  // quem já é cadastrado nem mostrar convite a ele. O convite leva à seção
  // de cadastro — fechando o Radar antes, se ele estiver aberto.
  const tempoCadastrado: boolean | null = client ? true : token && session.isPending ? null : false;
  const goSignupFromTempo = () => {
    if (radar) closeRadar();
    window.setTimeout(() => accountRef.current?.scrollIntoView({ behavior: "smooth" }), 60);
  };

  return (
    <TempoGateProvider cadastrado={tempoCadastrado} onGoSignup={goSignupFromTempo}>
    {/* axis-screen-root: é o que some na impressão do PDF do roteiro —
        o documento limpo (PrintDocumentHost, irmão desta raiz) é o que
        sai no papel/PDF. Sem pedido de impressão, nada muda. */}
    <div className="axis-screen-root min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <SafeAreaTopScrim backgroundColor="var(--bg)" />
      <main className="mx-auto w-full max-w-3xl px-4 pb-28">
        <BrandHero />
        {internoAxis ? (
          <OwnerSection
            ownerConfigured={catalog.data?.ownerConfigured ?? null}
            ownerStatusError={catalog.isError}
            onRetryOwnerStatus={() => void catalog.refetch()}
            onClose={closeInternoAxis}
          />
        ) : parceiro ? (
          <PartnerSection onClose={closeParceiro} />
        ) : radar ? (
          <RadarSection
            onClose={closeRadar}
            destinations={catalog.data?.destinations}
            onOpenDestination={openDestinationFromRadar}
          />
        ) : (
          <>
        {/* Account strip below the brand hero. */}
        <div className="flex flex-wrap items-center justify-between gap-2 py-4">
          {client ? (
            <>
              <p className="text-sm">
                Olá, <strong>{client.name.split(" ")[0]}</strong>
              </p>
              <div className="flex gap-2">
                <GhostButton
                  onClick={() => {
                    setAccountExpandSignal((n) => n + 1);
                    accountRef.current?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Meu cadastro
                </GhostButton>
                <GhostButton
                  onClick={() => {
                    if (token) logout.mutate(token);
                  }}
                >
                  Sair
                </GhostButton>
              </div>
            </>
          ) : (
            <>
              <p className="text-sm text-[var(--dim)]">
                <strong className="text-[var(--text)]">Faça sua pesquisa gratuita, sem cadastro.</strong>{" "}
                Curadoria de viagens com reserva direta, sem intermediário. Cadastre-se grátis e ganhe cashback Axis nas suas viagens.
              </p>
              {/* Rótulo sem ambiguidade para quem está deslogado (ordem do
                  proprietário, 19/12/2026 — o cadastro "precisa ficar
                  visível": ele mesmo não o achou com o rótulo antigo
                  "Criar cadastro / Entrar"). O botão dourado manda para a
                  seção de cadastro; o "Entrar" leva à mesma seção, onde a
                  aba "Já tenho conta" faz o login. */}
              <div className="flex flex-wrap gap-2">
                <GoldButton onClick={() => searchRef.current?.scrollIntoView({ behavior: "smooth" })}>Pesquisar grátis</GoldButton>
                <GhostButton onClick={() => accountRef.current?.scrollIntoView({ behavior: "smooth" })}>Entrar</GhostButton>
              </div>
            </>
          )}
        </div>

        {entradaEspanhol && !client && (
          <div lang="es" className="mb-6 rounded-[var(--radius)] border border-[var(--accent)] bg-[var(--surface)] p-4">
            <p className="font-display text-xl font-semibold">¡Bienvenido a Axis Viaje!</p>
            <p className="mt-1 text-sm leading-relaxed text-[var(--dim)]">
              Buscá gratis, sin registrarte: elegí tu destino acá abajo y mirá las notas y los precios de referencia.
              Registrate gratis y ganá cashback Axis en tus viajes.
            </p>
          </div>
        )}

        <div ref={searchRef} className="scroll-mt-4">
        <SearchSection
          client={client}
          token={token}
          catalog={catalog.data}
          hotelsRef={hotelsRef}
          onGoNow={onGoNow}
          onGoSignup={() => accountRef.current?.scrollIntoView({ behavior: "smooth" })}
          destRequest={radarDestRequest}
          onDestRequestConsumed={() => setRadarDestRequest(null)}
        />

        </div>

        <div ref={accountRef} className="scroll-mt-4">
          <AccountSection
            client={client}
            expandSignal={accountExpandSignal}
            sessionExpiresAt={session.data?.sessionExpiresAt ?? null}
            catalog={catalog.data}
            onAuth={(t) => {
              // Voucher gerado antes do cadastro gruda na conta (29/12/2026).
              try {
                const pending = localStorage.getItem("axis_pending_voucher");
                if (pending) void api.claimVoucher({ token: t, code: pending }).catch(() => undefined);
              } catch { /* sem armazenamento */ }
              setClientToken(t);
              setToken(t);
            }}
            onLogout={() => {
              if (token) logout.mutate(token);
            }}
          />
        </div>

        <NearbyRestaurantsSection
          token={token}
          ticketBand={nearbyTicketBand}
          setTicketBand={setNearbyTicketBand}
          onGoNow={onGoNow}
        />

        <div ref={routeRef} className="scroll-mt-4">
          <RouteSection goNowRequest={goNowRequest} onAirportPick={onAirportPick} />
        </div>

        <div ref={airportRef} className="scroll-mt-4">
          <AirportSection onGoNow={onGoNow} pick={airportPick} />
        </div>

        <InstallAppSection />


        {/* Radar e Voos no final da home (decisão de Adelci,
            31/12/2026): a entrada é a pesquisa gratuita sem cadastro;
            quem tiver interesse rola até aqui. */}
        <nav aria-label="Radar e voos da Axis Viaje" className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <a
            href="#/radar"
            className="block min-h-28 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4 transition-colors hover:border-[var(--accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[var(--accent-2)]">
              Radar Axis Viaje
            </span>
            <span className="font-display mt-2 block text-xl font-semibold leading-snug">
              Para onde o Brasil quer viajar
            </span>
            <span className="mt-1 block text-sm leading-relaxed text-[var(--dim)]">
              Destinos em alta, feriados e pontes, festas e eventos, clima e maré e preço honesto —
              escolha o tema, sem poluir a leitura.
            </span>
            <span className="mt-3 block text-sm font-semibold text-[var(--accent-2)]">Abrir o Radar →</span>
          </a>
          <button
            type="button"
            onClick={openFlights}
            aria-expanded={flightsOpen}
            aria-controls="voos-oficiais-home"
            className="min-h-28 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4 text-left transition-colors hover:border-[var(--accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[var(--accent-2)]">
              Voos oficiais
            </span>
            <span className="font-display mt-2 block text-xl font-semibold leading-snug">
              Preço real da companhia
            </span>
            <span className="mt-1 block text-sm leading-relaxed text-[var(--dim)]">
              Pesquise a rota e as datas: nada de preço estimado — só o valor oficial, com compra
              direto no site da companhia.
            </span>
            <span className="mt-3 block text-sm font-semibold text-[var(--accent-2)]">Pesquisar voos →</span>
          </button>
        </nav>

        {flightsOpen && (
          <div ref={flightsRef} id="voos-oficiais-home" className="scroll-mt-4">
            <HomeFlightsSection onClose={() => setFlightsOpen(false)} />
          </div>
        )}

          </>
        )}

        <BrandFooter />
      </main>
      {/* Public entry to the Assistente Axis (owner decision, 15/12/2026):
          fixed gold button in the bottom corner of the whole public app.
          Hidden while the Owner Area is open — the owner has the same chat
          as a test bench inside the panel, next to the audit log. */}
      {!internoAxis && !parceiro && <AssistantFab />}
    </div>
    <PrintDocumentHost />
    </TempoGateProvider>
  );
}

// ---------------------------------------------------------------------------
// Account: register / login / profile. First step for the client.

function AccountSection({
  client,
  sessionExpiresAt,
  catalog,
  onAuth,
  onLogout,
  expandSignal,
}: {
  client: Client | null;
  sessionExpiresAt: string | null;
  catalog: Catalog | undefined;
  onAuth: (token: string) => void;
  onLogout: () => void;
  expandSignal?: number;
}) {
  const motivations = catalog?.motivations ?? [];
  const [mode, setMode] = useState<"register" | "login">("register");
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", email: "", whatsapp: "", homeCity: "", motivation: "descanso", profile: "intermediaria", password: "", confirm: "" });
  const [login, setLogin] = useState({ email: "", password: "" });
  const [editing, setEditing] = useState(false);
  const [editForm, setEditForm] = useState({ name: "", whatsapp: "", homeCity: "", motivation: "descanso", profile: "intermediaria" });
  // Visão de conectado recolhida por padrão (ordem do proprietário,
  // 14/12/2026): a seção nasce só com o cabeçalho-resumo e o corpo fica
  // montado, apenas oculto (keepMounted). Editar força a seção aberta,
  // e o botão "Meu cadastro" do topo a expande via expandSignal.
  const [cadastroOpen, setCadastroOpen] = useState(false);
  useEffect(() => {
    if (expandSignal) setCadastroOpen(true);
  }, [expandSignal]);
  const cadastroAberto = cadastroOpen || editing;

  const register = useMutation({
    mutationFn: () =>
      api.registerClient({
        name: form.name,
        email: form.email,
        whatsapp: form.whatsapp,
        homeCity: form.homeCity,
        motivation: form.motivation,
        profile: form.profile,
        password: form.password,
      }),
    onSuccess: (res) => {
      if (!res.ok || !res.token) {
        setError(res.error ?? "Não foi possível criar o cadastro.");
        return;
      }
      setError(null);
      pixelEvent("CompleteRegistration");
      onAuth(res.token);
    },
    onError: () => setError("Não foi possível criar o cadastro agora. Confira os campos e tente de novo."),
  });

  const loginMut = useMutation({
    mutationFn: () => api.loginClient({ email: login.email, password: login.password }),
    onSuccess: (res) => {
      if (!res.ok || !res.token) {
        setError(res.error ?? "Não foi possível entrar.");
        return;
      }
      setError(null);
      onAuth(res.token);
    },
    onError: () => setError("Não foi possível entrar agora. Tente de novo."),
  });

  const update = useMutation({
    mutationFn: () => {
      const t = getClientToken();
      if (!t) throw new Error("sem sessão");
      return api.updateClientProfile({ token: t, ...editForm });
    },
    onSuccess: (res) => {
      if (!res.ok) {
        setError(res.error ?? "Não foi possível salvar.");
        return;
      }
      setError(null);
      setEditing(false);
    },
    onError: () => setError("Não foi possível salvar agora. Tente de novo."),
  });

  if (client) {
    const firstName = client.name.split(" ")[0];
    return (
      <section className="mb-10 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-5">
        {/* Cabeçalho recolhível no padrão das demais seções (14/12/2026):
            conectado, a área nasce fechada só com o resumo; o corpo fica
            montado e apenas oculto, e editar força a abertura. */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => {
              if (!editing) setCadastroOpen((value) => !value);
            }}
            aria-expanded={cadastroAberto}
            className="flex min-w-0 flex-1 items-center justify-between gap-3 text-left"
          >
            <span className="font-display text-2xl font-semibold text-[var(--text)]">
              {cadastroAberto ? (
                "Meu cadastro"
              ) : (
                <>Meu cadastro — {firstName} · toque para ver ou corrigir seus dados</>
              )}
            </span>
            <ToggleChevron open={cadastroAberto} />
          </button>
          {cadastroAberto && !editing && (
            <GhostButton onClick={() => setCadastroOpen(false)} aria-expanded={true}>
              Fechar ✕
            </GhostButton>
          )}
        </div>
        <div className="mt-3 h-px w-16 bg-[var(--accent)]" />
        <div className={cadastroAberto ? "mt-4" : "hidden"} aria-hidden={!cadastroAberto || undefined}>
          <p className="mb-4 text-sm text-[var(--dim)]">
            A sua conta fica guardada no servidor: entre de qualquer aparelho com e-mail e senha. A cidade do cadastro é só a origem padrão — em cada pesquisa você pode trocar a origem, inclusive para o exterior.
          </p>
          <AxisCreditSection />
          {!editing ? (
          <div className="space-y-1.5 text-sm">
            <p><strong>{client.name}</strong></p>
            <p className="text-[var(--dim)]">{client.email} · WhatsApp {client.whatsapp}</p>
            <p className="text-[var(--dim)]">
              Cidade de origem padrão: {client.homeCity} · Motivação: {motivations.find((m) => m.id === client.motivation)?.label ?? client.motivation} · Perfil: {PROFILES.find((p) => p.id === client.profile)?.label ?? client.profile}
            </p>
            <p className="text-[var(--dim)]">
              Você está conectado neste aparelho: o login é persistente, dura 30 dias e se renova a cada uso
              {sessionExpiresAt ? <> — validade atual até {new Date(sessionExpiresAt).toLocaleDateString("pt-BR")}</> : ""}.
              Não é preciso digitar e-mail e senha a cada visita. Para encerrar a sessão neste aparelho, use o botão Sair.
            </p>
            <div className="flex flex-wrap gap-2 pt-3">
              <GhostButton
                onClick={() => {
                  setEditForm({
                    name: client.name,
                    whatsapp: client.whatsapp,
                    homeCity: client.homeCity,
                    motivation: client.motivation,
                    profile: client.profile,
                  });
                  setEditing(true);
                }}
              >
                Corrigir meus dados
              </GhostButton>
              <GhostButton onClick={onLogout}>Sair</GhostButton>
            </div>
          </div>
        ) : (
          <form
            className="grid gap-4 sm:grid-cols-2"
            onSubmit={(e) => {
              e.preventDefault();
              update.mutate();
            }}
          >
            <Field label="Nome completo">
              <input {...FIELDS.updateClientProfile.name} className={inputCls} value={editForm.name} onChange={(e) => setEditForm({ ...editForm, name: e.target.value })} />
            </Field>
            <Field label="WhatsApp">
              <input {...FIELDS.updateClientProfile.whatsapp} className={inputCls} value={editForm.whatsapp} onChange={(e) => setEditForm({ ...editForm, whatsapp: e.target.value })} />
            </Field>
            <Field label="Cidade onde mora (origem padrão)">
              <input {...FIELDS.updateClientProfile.homeCity} className={inputCls} value={editForm.homeCity} onChange={(e) => setEditForm({ ...editForm, homeCity: e.target.value })} />
            </Field>
            <Field label="Motivação de viagem">
              <select className={inputCls} value={editForm.motivation} onChange={(e) => setEditForm({ ...editForm, motivation: e.target.value })}>
                {motivations.map((m) => (
                  <option key={m.id} value={m.id}>{m.label}</option>
                ))}
              </select>
            </Field>
            <Field label="Perfil de hospedagem">
              <select className={inputCls} value={editForm.profile} onChange={(e) => setEditForm({ ...editForm, profile: e.target.value })}>
                {PROFILES.map((p) => (
                  <option key={p.id} value={p.id}>{p.label}</option>
                ))}
              </select>
            </Field>
            <div className="flex items-end gap-2">
              <GoldButton type="submit" disabled={update.isPending}>Salvar</GoldButton>
              <GhostButton onClick={() => setEditing(false)}>Cancelar</GhostButton>
            </div>
          </form>
          )}
          {error && <p role="alert" className="mt-3 text-sm text-[var(--bad)]">{error}</p>}
        </div>
      </section>
    );
  }

  return (
    <section className="mb-10 rounded-[var(--radius)] border border-[var(--accent)] bg-[var(--surface)] p-5">
      <SectionTitle sub="A pesquisa é gratuita e sem cadastro. Com a conta criada — também grátis — você ganha cashback Axis nas suas viagens e as suas pesquisas e reservas ficam registradas.">
        Crie o seu cadastro
      </SectionTitle>
      <div className="mb-4 flex gap-2">
        <button
          type="button"
          onClick={() => setMode("register")}
          className={`rounded-full px-4 py-2 text-sm font-semibold ${mode === "register" ? "bg-[var(--accent)] text-[var(--on-accent)]" : "border border-[var(--border)] text-[var(--text)]"}`}
        >
          Criar cadastro
        </button>
        <button
          type="button"
          onClick={() => setMode("login")}
          className={`rounded-full px-4 py-2 text-sm font-semibold ${mode === "login" ? "bg-[var(--accent)] text-[var(--on-accent)]" : "border border-[var(--border)] text-[var(--text)]"}`}
        >
          Já tenho conta
        </button>
      </div>

      {mode === "register" ? (
        <form
          className="grid gap-4 sm:grid-cols-2"
          onSubmit={(e) => {
            e.preventDefault();
            if (form.password !== form.confirm) {
              setError("A confirmação da senha não confere com a senha.");
              return;
            }
            register.mutate();
          }}
        >
          <Field label="Nome completo">
            <input {...FIELDS.registerClient.name} className={inputCls} autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </Field>
          <Field label="E-mail">
            <input {...FIELDS.registerClient.email} className={inputCls} autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </Field>
          <Field label="WhatsApp">
            <input {...FIELDS.registerClient.whatsapp} className={inputCls} autoComplete="tel" placeholder="(84) 99999-9999" value={form.whatsapp} onChange={(e) => setForm({ ...form, whatsapp: e.target.value })} />
          </Field>
          <Field label="Cidade onde mora" hint="É só a origem padrão: dá para trocar a cada pesquisa.">
            <input {...FIELDS.registerClient.homeCity} className={inputCls} autoComplete="address-level2" placeholder="Ex.: Natal (RN)" value={form.homeCity} onChange={(e) => setForm({ ...form, homeCity: e.target.value })} />
          </Field>
          <Field label="Motivação de viagem">
            <select className={inputCls} value={form.motivation} onChange={(e) => setForm({ ...form, motivation: e.target.value })}>
              {motivations.map((m) => (
                <option key={m.id} value={m.id}>{m.label}</option>
              ))}
            </select>
          </Field>
          <Field label="Perfil de hospedagem">
            <select className={inputCls} value={form.profile} onChange={(e) => setForm({ ...form, profile: e.target.value })}>
              {PROFILES.map((p) => (
                <option key={p.id} value={p.id}>{p.label}</option>
              ))}
            </select>
          </Field>
          <Field label="Crie uma senha">
            <input {...FIELDS.registerClient.password} className={inputCls} type="password" autoComplete="new-password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          </Field>
          <Field label="Confirme a senha">
            <input className={inputCls} type="password" autoComplete="new-password" aria-label="Confirme a senha" value={form.confirm} onChange={(e) => setForm({ ...form, confirm: e.target.value })} />
          </Field>
          <div className="sm:col-span-2">
            <GoldButton type="submit" disabled={register.isPending}>Criar meu cadastro</GoldButton>
          </div>
        </form>
      ) : (
        <form
          className="grid gap-4 sm:grid-cols-2"
          onSubmit={(e) => {
            e.preventDefault();
            loginMut.mutate();
          }}
        >
          <Field label="E-mail">
            <input {...FIELDS.loginClient.email} className={inputCls} autoComplete="email" value={login.email} onChange={(e) => setLogin({ ...login, email: e.target.value })} />
          </Field>
          <Field label="Senha">
            <input {...FIELDS.loginClient.password} className={inputCls} type="password" autoComplete="current-password" value={login.password} onChange={(e) => setLogin({ ...login, password: e.target.value })} />
          </Field>
          <div className="sm:col-span-2">
            <GoldButton type="submit" disabled={loginMut.isPending}>Entrar</GoldButton>
          </div>
        </form>
      )}
      <p className="mt-4 text-sm text-[var(--dim)]">
        Depois de entrar, você continua conectado neste aparelho por até 30 dias, com renovação automática a cada uso — sem digitar e-mail e senha a cada visita.
        A senha nunca fica guardada no aparelho: só um código de sessão protegido, que o servidor pode encerrar a qualquer momento. Para sair, use o botão “Sair” na sua conta.
      </p>
      {error && <p role="alert" className="mt-3 text-sm text-[var(--bad)]">{error}</p>}
    </section>
  );
}

// ---------------------------------------------------------------------------
// Trip search + verdict + lodging.

// Destinations are organized in tabs by state/region in "Ver todas as
// opções", so a Pipa (RN) search never mixes Recife (PE) into the first
// screen: the searched state is the first tab, the other states follow in
// the order of their best Nota AXIS, and only the active tab is on screen.
const STATE_GROUP_LABELS: Record<string, string> = {
  AC: "Acre (AC)",
  AL: "Alagoas (AL)",
  AP: "Amapá (AP)",
  AM: "Amazonas (AM)",
  BA: "Bahia (BA)",
  CE: "Ceará (CE)",
  DF: "Distrito Federal (DF)",
  ES: "Espírito Santo (ES)",
  GO: "Goiás (GO)",
  MA: "Maranhão (MA)",
  MT: "Mato Grosso (MT)",
  MS: "Mato Grosso do Sul (MS)",
  MG: "Minas Gerais (MG)",
  PA: "Pará (PA)",
  PB: "Paraíba (PB)",
  PR: "Paraná (PR)",
  PE: "Pernambuco (PE)",
  PI: "Piauí (PI)",
  RJ: "Rio de Janeiro (RJ)",
  RN: "Rio Grande do Norte (RN)",
  RS: "Rio Grande do Sul (RS)",
  RO: "Rondônia (RO)",
  RR: "Roraima (RR)",
  SC: "Santa Catarina (SC)",
  SP: "São Paulo (SP)",
  SE: "Sergipe (SE)",
  TO: "Tocantins (TO)",
  AR: "Argentina",
};

// Fonte confiável do estado: o prefixo do micro (todo micro brasileiro
// começa com a UF em minúsculas — "go-cavalcante", "pa-...", "rn-natal").
// Agrupar pelo sufixo "(UF)" do NOME quebrava fora do Nordeste (a maioria
// dos nomes não tem sufixo) e caía para o microLabel, gerando grupos
// duplicados ("Goiás · 9" + "Goiás (GO) · 1") e abas de microrregião com
// 1 destino ("Pará — Ilha do Combu · 1") em vez de ~27 abas de estado.
function stateGroupFromMicro(micro: string): string | null {
  const uf = micro.split("-")[0]?.toUpperCase() ?? "";
  return STATE_GROUP_LABELS[uf] ?? null;
}

function destinationGroup(result: TripResult): string {
  const byMicro = stateGroupFromMicro(result.micro);
  if (byMicro) return byMicro;
  const uf = result.name.match(/\(([A-Z]{2})\)\s*$/)?.[1];
  return uf ? (STATE_GROUP_LABELS[uf] ?? uf) : result.microLabel;
}

// Casamento do texto da caixa de destino com um destino do CATÁLOGO
// (adequação, 13/12/2026): quando a caixa traz exatamente o nome de um
// destino da base (com ou sem o sufixo "(UF)"), o formulário sabe QUAL é
// o destino casado — e o campo de motivação passa a trabalhar com a
// vocação e as adequadas DELE (o servidor confirma o casamento na
// busca; aqui é a prévia que organiza o formulário).
function normNameText(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function destBaseName(name: string): string {
  return name.replace(/\s*\([^()]*\)\s*$/, "");
}

type CatalogDest = NonNullable<Catalog["destinations"]>[number];

function matchCatalogDest(
  destinations: CatalogDest[],
  text: string,
): CatalogDest | null {
  const q = normNameText(text);
  if (q.length < 3) return null;
  return (
    destinations.find(
      (d) => normNameText(d.name) === q || normNameText(destBaseName(d.name)) === q,
    ) ?? null
  );
}

// Sugestões do CATÁLOGO para a caixa de destino (correção pós-verificação
// ao vivo, 13/12/2026): os destinos da base entram PRIMEIRO na lista de
// sugestões — antes das localidades embutidas e das remotas
// (Nominatim/Places). Sem isso, digitar "Buenos Aires" só trazia
// homônimos brasileiros das outras fontes e a Buenos Aires (AR) do
// catálogo nunca aparecia; idem Montevidéu (UY). Além de esconder o
// destino certo, a lista induzia ao toque errado e impedia o pick que
// já acerta a vocação. Casamento pelo nome-base normalizado (tolerante
// a acento/caixa): nome exato > começo do nome > começo de alguma
// palavra > trecho do nome. O rótulo é o nome-base e o detalhe é o
// sufixo do nome do catálogo — UF no Brasil, código do país no
// Internacional ("Buenos Aires · AR", "Montevidéu · UY", "Gramado · RS").
function catalogDestSuggestions(
  destinations: CatalogDest[],
  text: string,
): { label: string; detail: string | null; destId: string }[] {
  const q = normNameText(text);
  if (q.length < 2) return [];
  const ranked: { id: string; base: string; detail: string | null; rank: number }[] = [];
  for (const d of destinations) {
    const base = destBaseName(d.name);
    const nb = normNameText(base);
    let rank = -1;
    if (nb === q) rank = 0;
    else if (nb.startsWith(q)) rank = 1;
    else if (nb.split(" ").some((w) => w.startsWith(q))) rank = 2;
    else if (nb.includes(q)) rank = 3;
    if (rank < 0) continue;
    ranked.push({ id: d.id, base, detail: d.name.match(/\(([^()]*)\)\s*$/)?.[1] ?? null, rank });
  }
  ranked.sort((a, b) => a.rank - b.rank || a.base.localeCompare(b.base, "pt-BR"));
  // Sem repetição do mesmo destino (auditoria de UX, 18/12/2026): o
  // catálogo pode trazer o mesmo nome-base duas vezes e a sugestão
  // aparecia duplicada, idêntica ("Praia da Pipa" × 2). Vale a primeira
  // ocorrência — a de melhor rank, pela ordenação acima.
  const seen = new Set<string>();
  return ranked
    .filter(({ base, detail }) => {
      const key = `${normNameText(base)}|${normNameText(detail ?? "")}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .slice(0, 5)
    .map(({ id, base, detail }) => ({ label: base, detail, destId: id }));
}

// Para qual destino do catálogo um rótulo de sugestão aponta? (auditoria
// de UX, 18/12/2026 — rodada 2). A desduplicação da rodada 1 era por
// TEXTO (rótulo + detalhe) e não uniu "Praia da Pipa / Tibau do Sul" (o
// destino) com "Praia da Pipa" (localidade/remota que resolve para o
// MESMO destino): os textos diferem, o destino é um só. Aqui o rótulo
// resolve para um destino quando é, normalizado: o nome completo dele,
// o nome-base (sem o "(UF)") ou UM DOS TRECHOS do nome-base separados
// por "/" — cada lado de "Praia da Pipa / Tibau do Sul" é um co-nome do
// mesmo destino (é assim que o servidor casa a busca: os dois trechos
// são aliases do destino pip). Casamento por identidade, sem fuzzy: se
// DOIS destinos reivindicam o mesmo rótulo, é ambíguo e não resolve
// (null) — uma localidade que é destino diferente de verdade nunca é
// fundida por engano.
function resolveSuggestionDestId(destinations: CatalogDest[], label: string): string | null {
  const q = normNameText(destBaseName(label));
  if (q.length < 3) return null;
  let found: string | null = null;
  for (const d of destinations) {
    const base = destBaseName(d.name);
    const names = new Set<string>([
      normNameText(d.name),
      normNameText(base),
      ...base.split("/").map((seg) => normNameText(seg)),
    ]);
    if (!names.has(q)) continue;
    if (found !== null && found !== d.id) return null;
    found = d.id;
  }
  return found;
}

// Sugestões de ORIGEM ao digitar (16/12/2026): a caixa "Digitar outra
// cidade" não mostrava sugestão nenhuma — quem digitava "Touros" não
// via "Touros (RN)" para escolher, embora a origem já estivesse no
// catálogo inteiro. Mesma régua de casamento da caixa de destino
// (exato > começo > começo de palavra > trecho), sobre a lista de
// origens; tocar numa sugestão escolhe a origem da lista, com as
// coordenadas dela — sem geocodificar texto livre. Cidade fora do
// catálogo continua valendo como texto livre, como antes.
function originSuggestions(
  origins: { id: string; nome: string }[],
  text: string,
): { id: string; nome: string }[] {
  const q = normNameText(text);
  if (q.length < 2) return [];
  const ranked: { id: string; nome: string; rank: number }[] = [];
  for (const o of origins) {
    const nb = normNameText(destBaseName(o.nome));
    let rank = -1;
    if (nb === q) rank = 0;
    else if (nb.startsWith(q)) rank = 1;
    else if (nb.split(" ").some((w) => w.startsWith(q))) rank = 2;
    else if (nb.includes(q)) rank = 3;
    if (rank < 0) continue;
    ranked.push({ id: o.id, nome: o.nome, rank });
  }
  ranked.sort((a, b) => a.rank - b.rank || a.nome.localeCompare(b.nome, "pt-BR"));
  return ranked.slice(0, 6).map(({ id, nome }) => ({ id, nome }));
}

// Agrupamento do catálogo cru (tela inicial, sem busca — painel "Explore
// outros destinos" antes da pesquisa): a MESMA regra de destinationGroup
// para o Brasil (prefixo do micro via STATE_GROUP_LABELS; fallbacks:
// sufixo "(UF)" do nome, senão o começo do rótulo do micro — o estado,
// em "Pernambuco — Recife"); no Internacional o grupo é o país (o
// começo do rótulo do micro, em "Argentina — Bariloche").
// Macrorregião derivada da ORIGEM (decisão de Adelci, 13/12/2026): a
// caixa "Macrorregião" saiu do formulário. Quem manda na pesquisa é o
// texto digitado (estado/destino/casa); a macrorregião só serve de
// fallback quando a caixa de destino fica VAZIA — e aí ela passa a ser a
// região da própria origem do viajante, não mais uma escolha à parte.
// Origem da lista: deriva aqui mesmo, da UF do nome ("Fortaleza (CE)").
// Origem por GPS ou texto livre (ou origem da lista sem UF brasileira,
// ex.: "Buenos Aires (Argentina)"): o cliente manda o sentinela "origem"
// e o SERVIDOR deriva das coordenadas resolvidas (cidade de origem
// listada mais próxima → UF → este mesmo mapa).
const UF_MACRO: Record<string, string> = {
  RN: "nordeste", PB: "nordeste", PE: "nordeste", MA: "nordeste", PI: "nordeste",
  CE: "nordeste", AL: "nordeste", SE: "nordeste", BA: "nordeste",
  AC: "norte", AM: "norte", AP: "norte", PA: "norte", RO: "norte", RR: "norte", TO: "norte",
  DF: "centro-oeste", GO: "centro-oeste", MT: "centro-oeste", MS: "centro-oeste",
  ES: "sudeste", MG: "sudeste", RJ: "sudeste", SP: "sudeste",
  PR: "sul", RS: "sul", SC: "sul",
};

function macroFromOriginName(nome: string | null | undefined): string | null {
  if (!nome) return null;
  const uf = nome.match(/\(([A-Z]{2})\)\s*$/)?.[1];
  return uf ? (UF_MACRO[uf] ?? null) : null;
}

function catalogGroupLabel(name: string, micro: string, microLabel: string, isIntl: boolean): string {
  if (isIntl) return microLabel.split(" — ")[0] ?? microLabel;
  const byMicro = stateGroupFromMicro(micro);
  if (byMicro) return byMicro;
  const uf = name.match(/\(([A-Z]{2})\)\s*$/)?.[1];
  return uf ? (STATE_GROUP_LABELS[uf] ?? uf) : (microLabel.split(" — ")[0] ?? microLabel);
}

type CityTab = "geral" | "hospedagem" | "restaurantes" | "passeios" | "roteiro";

interface GpsState {
  lat: number;
  lon: number;
  label: string | null;
}

// Parcelas DO GRUPO de um resultado da pesquisa, no formato que o
// roteiro consome para o bloco FECHAMENTO DA VIAGEM (o total da
// pesquisa é o custoGrupo do resultado).
function searchSummaryOf(r: TripResult): SearchSummary {
  return {
    people: r.people,
    mode: r.mode,
    transpGrupo: r.transpGrupo,
    hospGrupo: r.hospGrupo,
    alimGrupo: r.alimGrupo,
    passeiosGrupo: r.passeiosGrupo,
    taxasGrupo: r.taxasGrupo,
    totalGrupo: r.custoGrupo,
    hospInfo: r.hospInfo,
  };
}

// Última pesquisa da home guardada NA SESSÃO (decisão do Adelci,
// 20/12/2026): com o app aberto, a pessoa vai a outra tela (mandar um
// WhatsApp, abrir o Radar) e volta — a pesquisa continua lá; se FECHOU
// o app, ao abrir de novo começa do zero. Por isso sessionStorage: ele
// sobrevive ao recarregamento da página dentro da mesma sessão/aba (o
// Android descarta e recarrega a página ao voltar) e morre sozinho
// quando o app é fechado. Guarda os PARÂMETROS (o suficiente para
// repetir a pesquisa), nunca o resultado.
const LAST_SEARCH_KEY = "axis_last_search_v1";

interface LastSearchSave {
  v: 1;
  originMode: "listed" | "gps" | "text";
  originId: string;
  originText: string;
  gps: GpsState | null;
  destMode: "regiao" | "destino";
  microText: string;
  pickedDestText: string | null;
  budgetMode: "orcamento" | "destino";
  teto: string;
  diarias: string;
  people: string;
  motivation: string;
  profile: string;
  transport: string;
  includeTours: boolean;
  foodMode: "restaurantes" | "lanches";
  evRange: string;
  evConsumption: string;
}

function saveLastSearch(save: LastSearchSave) {
  try {
    sessionStorage.setItem(LAST_SEARCH_KEY, JSON.stringify(save));
  } catch {
    // sessionStorage indisponível (modo privado etc.): a persistência
    // da sessão é conveniência — nunca pode quebrar a pesquisa.
  }
}

function loadLastSearch(): LastSearchSave | null {
  try {
    const raw = sessionStorage.getItem(LAST_SEARCH_KEY);
    if (!raw) return null;
    const p = JSON.parse(raw) as Partial<LastSearchSave>;
    if (p.v !== 1) return null;
    if (p.originMode !== "listed" && p.originMode !== "gps" && p.originMode !== "text") return null;
    if (p.destMode !== "regiao" && p.destMode !== "destino") return null;
    if (p.budgetMode !== "orcamento" && p.budgetMode !== "destino") return null;
    if (p.foodMode !== "restaurantes" && p.foodMode !== "lanches") return null;
    if (typeof p.includeTours !== "boolean") return null;
    const strings = [
      p.originId,
      p.originText,
      p.microText,
      p.teto,
      p.diarias,
      p.people,
      p.motivation,
      p.profile,
      p.transport,
      p.evRange,
      p.evConsumption,
    ];
    if (strings.some((s) => typeof s !== "string")) return null;
    if (p.pickedDestText !== null && typeof p.pickedDestText !== "string") return null;
    if (p.gps === undefined) return null;
    if (p.gps !== null) {
      const g = p.gps as Partial<GpsState>;
      if (typeof g.lat !== "number" || typeof g.lon !== "number") return null;
      if (g.label !== null && typeof g.label !== "string") return null;
    }
    // Origem por GPS sem posição guardada não tem como ser repetida.
    if (p.originMode === "gps" && p.gps === null) return null;
    return p as LastSearchSave;
  } catch {
    // Save corrompido: ignora — a abertura segue do zero, sem quebrar.
    return null;
  }
}

function SearchSection({
  client,
  token,
  catalog,
  hotelsRef,
  onGoNow,
  onGoSignup,
  destRequest,
  onDestRequestConsumed,
}: {
  client: Client | null;
  token: string | null;
  catalog: Catalog | undefined;
  hotelsRef: RefObject<HTMLDivElement | null>;
  onGoNow: GoNow;
  // Clique dos cartões dourados de cadastro (fim dos resultados e fim
  // do roteiro): rola até a seção de cadastro da home — o mesmo
  // mecanismo do botão do topo.
  onGoSignup: () => void;
  // Destino vindo da lista de clima sazonal do Radar (26/12/2026):
  // carrega na caixa como pick explícito e pesquisa na hora.
  destRequest?: { name: string; nonce: number } | null;
  onDestRequestConsumed?: () => void;
}) {
  const origins = catalog?.origins ?? [];
  const motivations = catalog?.motivations ?? [];
  const [originMode, setOriginMode] = useState<"listed" | "gps" | "text">("listed");
  const [originId, setOriginId] = useState("for");
  const [originText, setOriginText] = useState("");
  const [originSuggestOpen, setOriginSuggestOpen] = useState(false);
  const typedOriginSuggestions = originSuggestions(origins, originText);
  const [gps, setGps] = useState<GpsState | null>(null);
  const [gpsMsg, setGpsMsg] = useState<string | null>(null);
  // One destination box, two modes: "regiao" (only knows the state/region)
  // or "destino" (already knows the destination or the hotel/pousada). The
  // toggle only guides the examples — the same box understands both ways.
  const [destMode, setDestMode] = useState<"regiao" | "destino">("regiao");
  const [microText, setMicroText] = useState("");
  // Label of the destination suggestion the client clicked, kept only while
  // the box still shows exactly that label: the search then sends it as an
  // explicit pick (pickedText), resolved by exact destination name.
  const [pickedDestText, setPickedDestText] = useState<string | null>(null);
  const [teto, setTeto] = useState("6000");
  const [diarias, setDiarias] = useState("4");
  // Quantas pessoas viajam (13/12/2026): 1–8, padrão 2. No modo
  // orçamento o teto é o TOTAL do grupo; no modo destino a resposta
  // mostra por pessoa E o total do grupo. Muda só custos e o sinal de
  // orçamento — nunca as notas.
  const [people, setPeople] = useState("2");
  const [motivation, setMotivation] = useState("descanso");
  const [profile, setProfile] = useState("intermediaria");
  const [transport, setTransport] = useState("auto");
  // Dois modos de busca (13/12/2026): "orcamento" (tenho um teto — ele vira
  // o sinal ao lado do selo) ou "destino" ("quero ir para X, quanto
  // preciso?" — sem teto; a resposta destaca o total discriminado).
  const [budgetMode, setBudgetMode] = useState<"orcamento" | "destino">("orcamento");
  // "Monte sua viagem": o que entra na conta. Muda só o custo, nunca a nota.
  const [includeTours, setIncludeTours] = useState(true);
  const [foodMode, setFoodMode] = useState<"restaurantes" | "lanches">("restaurantes");
  const [evRange, setEvRange] = useState("300");
  const [evConsumption, setEvConsumption] = useState("15");
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<TripResult[] | null>(null);
  const [researchVoucher, setResearchVoucher] = useState<ResearchVoucher | null>(null);
  const [bestId, setBestId] = useState<string | null>(null);
  const [microNote, setMicroNote] = useState<string | null>(null);
  const [selectedDest, setSelectedDest] = useState<string | null>(null);
  const [searchedProfile, setSearchedProfile] = useState("intermediaria");
  const [searchedParams, setSearchedParams] = useState<{
    nights: number;
    motivation: string;
    teto: number;
    mode: "orcamento" | "destino";
    includeTours: boolean;
    foodMode: "restaurantes" | "lanches";
    people: number;
    // Teto POR PESSOA (o teto digitado é o total do grupo): é o que o
    // roteiro recebe, porque lá o teto sempre foi por pessoa.
    tetoPessoa: number;
    // Os campos de origem exatamente como foram enviados ao searchTrip:
    // a seção de eletropostos (viagem de carro elétrico) os reenvia à
    // ação routeChargingStations para amostrar o corredor da rota.
    origin: EvOriginArgs | null;
  }>({ nights: 4, motivation: "descanso", teto: 6000, mode: "orcamento", includeTours: true, foodMode: "restaurantes", people: 2, tetoPessoa: 3000, origin: null });
  const [pinHotelId, setPinHotelId] = useState<number | null>(null);
  // A ficha (restaurante/passeio) que a caixa nomeou (modo "ficha",
  // 18/12/2026): fixada em destaque no destino dono, como a casa do
  // modo "hotel".
  const [pinEstabId, setPinEstabId] = useState<number | null>(null);
  const [pinTourId, setPinTourId] = useState<number | null>(null);
  // Resumo da ÚLTIMA pesquisa concluída (regra geral de áreas
  // recolhidas, 14/12/2026): com resultado na tela, a área da pesquisa
  // (origem + formulário) recolhe para uma barrinha montada com estes
  // valores — os EFETIVAMENTE pesquisados, fotografados no onSuccess da
  // busca, nunca os campos ainda sendo editados.
  const [searchedSummary, setSearchedSummary] = useState<{
    originLabel: string;
    destLabel: string;
    people: number;
    nights: number;
    profile: string;
  } | null>(null);
  // A pessoa tocou na barrinha para alterar a pesquisa: o formulário
  // reabre inteiro, com todos os valores preservados — a área nunca é
  // desmontada, só fica oculta (keepMounted). Nova pesquisa concluída
  // volta a recolher (o onSuccess zera esta flag).
  const [searchFormOpen, setSearchFormOpen] = useState(false);
  // Restauração da última pesquisa da sessão (20/12/2026): as refs
  // garantem UMA tentativa de restauração por montagem da seção e
  // impedem que os padrões da conta passem por cima dos valores
  // restaurados; restorePending marca que os campos já foram
  // aplicados e a pesquisa deve ser refeita (efeito após o catálogo).
  const restoreAttemptedRef = useRef(false);
  const restoredSearchRef = useRef(false);
  const [restorePending, setRestorePending] = useState(false);
  const [searchInfo, setSearchInfo] = useState<{
    mode: "regiao" | "destino" | "hotel" | "ficha" | "localidade" | "geral";
    scopeLabel: string | null;
    focusDestId: string | null;
    focusLabel: string | null;
    focusPlace: { label: string; lat: number | null; lon: number | null; pedidoCode: string | null } | null;
  } | null>(null);
  const [ticketBand, setTicketBand] = useState(1);
  // Página da cidade: clicar numa cidade abre a página dela (galeria +
  // abas Hospedagem / Restaurantes / Passeios / Roteiro daquela cidade).
  const [cityPage, setCityPage] = useState<{ destId: string; tab: CityTab } | null>(null);
  const cityPageRef = useRef<HTMLDivElement>(null);
  // Clean first screen: only the main highlights; everything else waits
  // behind "Ver todas as opções", grouped by state (other states closed).
  const [showAllOptions, setShowAllOptions] = useState(false);
  // Áreas do catálogo (13/12/2026): Brasil (padrão — abas por estado,
  // como sempre) × Internacional (abas por PAÍS). A pesquisa atravessa
  // as duas áreas: se o destino encontrado for internacional, a área
  // abre já na Internacional.
  const [areaTab, setAreaTab] = useState<"brasil" | "internacional">("brasil");
  // Painel inicial "Explore outros destinos" (correção de 13/12/2026):
  // estados PRÓPRIOS, distintos dos do painel dos resultados — na tela
  // inicial (antes de qualquer busca) não existia NENHUMA área "Ver
  // todas as opções" para escolher Nacional x Internacional (verificado
  // no aparelho do proprietário: 0 ocorrências de "Ver todas as opções",
  // "Brasil" e "Nacional" na tela limpa). Este painel nasce do catálogo
  // (catalog.destinations + catalog.micros), sem notas — nota só existe
  // depois da pesquisa.
  const [showCatalogHome, setShowCatalogHome] = useState(false);
  const [catalogAreaTab, setCatalogAreaTab] = useState<"brasil" | "internacional">("brasil");
  const [catalogGroup, setCatalogGroup] = useState<string | null>(null);
  const searchFormRef = useRef<HTMLFormElement>(null);
  // Autocomplete while typing in the destination box: embedded Brazilian
  // localities immediately, merged with Google Places suggestions when the
  // owner's key is configured (suggestLocalities). Typing is never blocked.
  const [suggestOpen, setSuggestOpen] = useState(false);
  const [remoteSuggestions, setRemoteSuggestions] = useState<{ label: string; detail: string | null }[]>([]);
  useEffect(() => {
    const q = microText.trim();
    if (q.length < 2 || !suggestOpen) {
      setRemoteSuggestions([]);
      return;
    }
    const timer = window.setTimeout(() => {
      api
        .suggestLocalities({ query: q })
        .then((res) => setRemoteSuggestions(res.suggestions))
        .catch(() => setRemoteSuggestions([]));
    }, 350);
    return () => window.clearTimeout(timer);
  }, [microText, suggestOpen]);
  const localSuggestions = suggestLocalidades(microText);
  // Catálogo primeiro (correção de 13/12/2026): os destinos da base
  // lideram a lista e desduplicam as outras fontes pelo nome — um
  // "Gramado" de localidade embutida não repete o Gramado do catálogo.
  const catalogSuggestions = catalogDestSuggestions(catalog?.destinations ?? [], microText);
  const catalogSuggestionNames = new Set(catalogSuggestions.map((s) => normNameText(s.label)));
  const mergedSuggestions: { label: string; detail: string | null; destId?: string }[] = [
    ...catalogSuggestions,
    ...remoteSuggestions.filter((r) => !catalogSuggestionNames.has(normNameText(r.label))),
    ...localSuggestions.filter(
      (l) =>
        !catalogSuggestionNames.has(normNameText(l.label)) &&
        !remoteSuggestions.some((r) => r.label.toLowerCase() === l.label.toLowerCase()),
    ),
  ];
  // Última passada de desduplicação (auditoria de UX, 18/12/2026 —
  // rodada 2): a chave é o DESTINO RESOLVIDO, não o texto. A rodada 1
  // desduplicava por rótulo + detalhe e não uniu "Praia da Pipa /
  // Tibau do Sul" (o destino, rótulo completo) com "Praia da Pipa"
  // (localidade/remota que resolve para o mesmo destino pip). Vale UMA
  // sugestão por destino: a primeira da fila — o catálogo lidera a
  // mesclagem, então quem fica é a sugestão do próprio destino, de
  // rótulo mais completo. Sugestão que não resolve para destino nenhum
  // continua desduplicada por rótulo + detalhe, como na rodada 1.
  const allCatalogDests = catalog?.destinations ?? [];
  const seenDestIds = new Set<string>();
  const seenSuggestions = new Set<string>();
  const suggestions = mergedSuggestions
    .filter((s) => {
      const destId = s.destId ?? resolveSuggestionDestId(allCatalogDests, s.label);
      if (destId) {
        if (seenDestIds.has(destId)) return false;
        seenDestIds.add(destId);
        return true;
      }
      const key = `${normNameText(s.label)}|${normNameText(s.detail ?? "")}`;
      if (seenSuggestions.has(key)) return false;
      seenSuggestions.add(key);
      return true;
    })
    .slice(0, 8);
  // "Ver todas as opções" is organized in tabs, one per state/region: only
  // the active tab's destinations are on screen — never one long queue.
  const [activeGroup, setActiveGroup] = useState<string | null>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  // Defaults from the client account (home city is only the default origin).
  useEffect(() => {
    if (!client || origins.length === 0) return;
    // Com uma pesquisa da sessão restaurada, os valores dela mandam —
    // os padrões da conta não passam por cima (20/12/2026).
    if (restoredSearchRef.current) return;
    setMotivation(client.motivation);
    setProfile(client.profile);
    const wanted = client.homeCity
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
    const found = origins.find((o) =>
      o.nome
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .split(" (")[0]
        ?.trim()
        .startsWith(wanted.split(" (")[0]?.trim() ?? "---"),
    );
    if (found) setOriginId(found.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [client?.id]);

  const reverse = useMutation({
    mutationFn: (pos: { lat: number; lon: number }) => api.reverseGeocode(pos),
    onError: () => {},
  });

  // Establishment at the GPS point ("Você está em: Pousada ... — Touros/RN"):
  // names the label when a commerce is glued to the coordinates; the
  // coordinates themselves never change (see usePlaceHere in ui.tsx).
  const placeHere = usePlaceHere();

  const locatingRef = useRef(false);
  // "Onde eu estou" / "minha localização" typed as the origin means: use the
  // GPS position, show the place name, and (when the client already pressed
  // Pesquisar) run the search as soon as the position arrives.
  const locate = (
    onReady?: (found: { lat: number; lon: number; label: string | null }) => void,
    onDenied?: (message: string) => void,
  ) => {
    if (locatingRef.current) return;
    if (!("geolocation" in navigator)) {
      const message =
        "Este aparelho não oferece localização por GPS, então não consigo saber onde você está. Escolha a cidade na lista ou digite a cidade de origem.";
      setGpsMsg(message);
      onDenied?.(message);
      return;
    }
    locatingRef.current = true;
    placeHere.reset();
    setOriginMode("gps");
    setGpsMsg("Buscando onde você está…");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        locatingRef.current = false;
        const coords = { lat: pos.coords.latitude, lon: pos.coords.longitude };
        setGps({ ...coords, label: null });
        const applyLabel = (label: string | null) => {
          setGps({ ...coords, label });
          setGpsMsg(
            label
              ? `Você está em: ${label}. As pesquisas passam a sair deste ponto exato.`
              : "Posição encontrada. As pesquisas passam a sair deste ponto exato.",
          );
          onReady?.({ ...coords, label });
        };
        reverse.mutate(coords, {
          onSuccess: (res) => {
            void placeHere
              .identify(coords)
              .then((found) => applyLabel(found ? placeHereLabel(found) : res.label));
          },
          onError: () => {
            void placeHere
              .identify(coords)
              .then((found) => applyLabel(found ? placeHereLabel(found) : null));
          },
        });
      },
      () => {
        locatingRef.current = false;
        const message =
          "Você não autorizou a localização, então não consigo saber onde você está. Para sair de “onde eu estou”, permita o acesso à localização quando o aparelho perguntar — ou escolha/digite a cidade de origem, que a pesquisa sai dela.";
        setGpsMsg(message);
        onDenied?.(message);
      },
      { enableHighAccuracy: true, timeout: 12000 },
    );
  };

  // Switching the establishment ("Está em outro lugar?") changes ONLY the
  // displayed origin label — the gps state keeps the exact coordinates read
  // from the device, so every search still departs from the GPS point.
  const pickPlace = (candidate: PlaceHerePlace) => {
    const label = placeHere.pick(candidate);
    setGps((g) => (g ? { ...g, label } : g));
    setGpsMsg(`Você está em: ${label}. As pesquisas passam a sair deste ponto exato.`);
  };

  const search = useMutation({
    // vars: GPS recém-lido e/ou texto da sugestão clicada — clicar numa
    // sugestão JÁ pesquisa com o rótulo dela (24/12/2026: só preencher
    // a caixa deixava a pessoa sem saber que faltava tocar em
    // Pesquisar, e o lugar "não localizava").
    mutationFn: (vars?: {
      gps?: { lat: number; lon: number; label: string | null };
      microText?: string;
      pickedText?: string | null;
    }) => {
      const gpsOverride = vars?.gps;
      const effMicroText = vars?.microText ?? microText;
      const effPickedText =
        vars?.pickedText !== undefined
          ? vars.pickedText
          : pickedDestText !== null && microText === pickedDestText
            ? pickedDestText
            : null;
      const listed = origins.find((o) => o.id === originId);
      // Sem caixa "Macrorregião": a macro enviada é DERIVADA da origem —
      // da lista, pela UF do nome; GPS/texto, o sentinela "origem" para o
      // servidor derivar das coordenadas (ver macroFromOriginName).
      const macro =
        !gpsOverride && originMode === "listed"
          ? (macroFromOriginName(listed?.nome) ?? "origem")
          : "origem";
      return api.searchTrip({
        token,
        originId: !gpsOverride && originMode === "listed" ? originId : null,
        originLabel: gpsOverride
          ? (gpsOverride.label ?? "Minha localização")
          : originMode === "gps"
            ? (gps?.label ?? "Minha localização")
            : originMode === "text"
              ? originText
              : (listed?.nome ?? originId),
        originLat: gpsOverride ? gpsOverride.lat : originMode === "gps" ? (gps?.lat ?? null) : null,
        originLon: gpsOverride ? gpsOverride.lon : originMode === "gps" ? (gps?.lon ?? null) : null,
        macro,
        microText: effMicroText,
        pickedText: effPickedText,
        mode: budgetMode,
        // No modo destino não há teto: vai null, e o servidor responde com
        // o total discriminado ("você precisa de R$ X"), sem sinal.
        teto: budgetMode === "destino" ? null : Number(teto) || 0,
        diarias: Number(diarias) || 0,
        motivation,
        profile,
        transport,
        evRange: Number(evRange) || 300,
        evConsumption: Number(evConsumption) || 15,
        includeTours,
        foodMode,
        people: Number(people) || 2,
      });
    },
    onSuccess: (res, vars) => {
      const gpsOverride = vars?.gps;
      const effMicroText = vars?.microText ?? microText;
      const effPickedText =
        vars?.pickedText !== undefined
          ? vars.pickedText
          : pickedDestText !== null && microText === pickedDestText
            ? pickedDestText
            : null;
      if (!res.ok) {
        setError(res.error);
        setResults(null);
        return;
      }
      // A origem DESTA busca, nos mesmos termos enviados ao searchTrip —
      // guardada para a seção de eletropostos do resultado elétrico.
      const listedForOrigin = origins.find((o) => o.id === originId);
      const originArgs: EvOriginArgs = {
        originId: !gpsOverride && originMode === "listed" ? originId : null,
        originLabel: gpsOverride
          ? (gpsOverride.label ?? "Minha localização")
          : originMode === "gps"
            ? (gps?.label ?? "Minha localização")
            : originMode === "text"
              ? originText
              : (listedForOrigin?.nome ?? originId),
        originLat:
          gpsOverride ? gpsOverride.lat : originMode === "gps" ? (gps?.lat ?? null) : (listedForOrigin?.lat ?? null),
        originLon:
          gpsOverride ? gpsOverride.lon : originMode === "gps" ? (gps?.lon ?? null) : (listedForOrigin?.lon ?? null),
      };
      setError(null);
      pixelEvent("Search", { search_string: res.focusLabel ?? res.scopeLabel ?? "destino" });
      setResults(res.results);
      setBestId(res.bestId);
      setMicroNote(res.microNote);
      setSearchInfo({
        mode: res.mode,
        scopeLabel: res.scopeLabel,
        focusDestId: res.focusDestId,
        focusLabel: res.focusLabel,
        focusPlace: res.focusPlace,
      });
      setSearchedProfile(profile);
      setSearchedParams({
        nights: Number(diarias) || 4,
        // A motivação que vale para o destino em foco DAQUI em diante
        // (roteiro, abas) é a AVALIADA nele — no modo destino, a vocação
        // ou a adequada escolhida; no redirecionamento, a vocação. Sem
        // foco identificado, fica a que foi enviada.
        motivation:
          (res.focusDestId
            ? res.results.find((r) => r.destId === res.focusDestId)?.motivacaoAvaliada
            : undefined) ?? motivation,
        teto: budgetMode === "destino" ? 0 : Number(teto) || 6000,
        mode: budgetMode,
        includeTours,
        foodMode,
        people: Number(people) || 2,
        tetoPessoa: budgetMode === "destino" ? 0 : (Number(teto) || 6000) / (Number(people) || 2),
        origin: originArgs,
      });
      // Regra geral de áreas recolhidas (14/12/2026): pesquisa
      // concluída recolhe a área da pesquisa para a barrinha-resumo.
      // A flag de reabertura manual zera e o resumo fotografa os
      // valores EFETIVAMENTE pesquisados: a origem enviada ao
      // searchTrip, o destino/escopo resolvido pelo servidor (a casa
      // ou o destino pedido; sem destino, o escopo/região avaliado),
      // pessoas, diárias e o perfil enviado.
      setSearchFormOpen(false);
      setSearchedSummary({
        originLabel: originArgs.originLabel,
        destLabel:
          res.focusLabel ?? res.scopeLabel ?? (effMicroText.trim() || "destinos da região da origem"),
        people: Number(people) || 2,
        nights: Number(diarias) || 4,
        profile,
      });
      // Guarda os parâmetros DESTA pesquisa na sessão (20/12/2026):
      // se a seção remontar com o app aberto (outra tela e volta, ou
      // recarregamento da página), ela é refeita como estava. Só no
      // sucesso — pesquisa que falhou nunca sobrescreve a guardada.
      saveLastSearch({
        v: 1,
        originMode: gpsOverride ? "gps" : originMode,
        originId,
        originText,
        gps: gpsOverride
          ? { lat: gpsOverride.lat, lon: gpsOverride.lon, label: gpsOverride.label }
          : gps,
        destMode,
        microText: effMicroText,
        pickedDestText: effPickedText,
        budgetMode,
        teto,
        diarias,
        people,
        motivation,
        profile,
        transport,
        includeTours,
        foodMode,
        evRange,
        evConsumption,
      });
      // The house the client named in the box comes first in the leque.
      setPinHotelId(res.focusHotelId);
      // Idem para a ficha (restaurante/passeio) nomeada na caixa.
      setPinEstabId(res.focusEstabId);
      setPinTourId(res.focusTourId);
      // Voucher na pesquisa (29/12/2026): nasce do destino/casa em foco,
      // sem exigir cadastro; falha aqui nunca quebra a pesquisa.
      setResearchVoucher(null);
      void api.generateResearchVoucher({
        token,
        visitorKey: getVisitorKey(),
        destId: res.focusDestId,
        hotelId: res.focusHotelId,
        establishmentId: res.focusEstabId,
        tourId: res.focusTourId,
      }).then((v) => { if (v.ok) setResearchVoucher(v); }).catch(() => undefined);
      const focus =
        res.results.find((r) => r.destId === res.focusDestId) ??
        res.results.find((r) => r.destId === res.bestId) ??
        res.results[0];
      setSelectedDest(focus?.destId ?? null);
      setCityPage(null);
      // Every new search starts clean: highlights only, and in "Ver todas
      // as opções" the active tab is the searched/main state. A área
      // acompanha o destino em foco: destino internacional abre a área
      // Internacional (aba do país dele); brasileiro, a área Brasil.
      setShowAllOptions(false);
      if (focus) {
        const focusMacro = catalog?.micros.find((m) => m.id === focus.micro)?.macro;
        const focusIntl = focusMacro === "internacional";
        setAreaTab(focusIntl ? "internacional" : "brasil");
        setActiveGroup(
          focusIntl ? (focus.microLabel.split(" — ")[0] ?? focus.microLabel) : destinationGroup(focus),
        );
      } else {
        setAreaTab("brasil");
        setActiveGroup(null);
      }
      window.setTimeout(() => resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
    },
    onError: () => setError("A pesquisa falhou. Confira a conexão e tente de novo."),
  });

  const hotels = useQuery({
    queryKey: ["hotels", selectedDest, searchedProfile, pinHotelId],
    queryFn: () => api.listHotels({ destId: selectedDest ?? "", profile: searchedProfile, pinHotelId }),
    enabled: selectedDest !== null,
  });
  // A ficha nomeada na caixa (modo "ficha", 18/12/2026): as listas do
  // destino em foco, só para pescar o cartão dela no destaque dos
  // resultados — as mesmas chaves das seções do destino, então o cache
  // é compartilhado e nada é buscado duas vezes.
  const fichaEstabs = useQuery({
    queryKey: ["estabs", searchInfo?.focusDestId, ticketBand, pinEstabId],
    queryFn: () => api.listEstablishments({ destId: searchInfo?.focusDestId ?? "", ticketBand, pinEstabId }),
    enabled: searchInfo?.mode === "ficha" && pinEstabId !== null && searchInfo?.focusDestId !== null,
  });
  const fichaTours = useQuery({
    queryKey: ["tours", searchInfo?.focusDestId, ticketBand, pinTourId],
    queryFn: () => api.listTours({ destId: searchInfo?.focusDestId ?? "", ticketBand, pinTourId }),
    enabled: searchInfo?.mode === "ficha" && pinTourId !== null && searchInfo?.focusDestId !== null,
  });
  const best = results?.find((r) => r.destId === bestId) ?? null;
  const focus = results?.find((r) => r.destId === searchInfo?.focusDestId) ?? null;
  const selected = results?.find((r) => r.destId === selectedDest) ?? null;
  const verdict = focus ?? best;
  // Chip "Avaliado para ..." do cartão do veredito (o "Você pediu X"): o
  // servidor só preenche avaliadoLabel quando a motivação avaliada
  // difere da intenção digitada nesta busca — para o destino pedido,
  // avaliado na motivação que a pessoa escolheu (em geral a vocação
  // dele), o campo vinha null e o cartão ficava sem o rótulo da régua
  // (verificação ao vivo de 13/12/2026: os cartões de destaque exibiam o
  // chip; o do pedido, não). A transparência aprovada é o cartão do
  // veredito SEMPRE nomear a motivação da avaliação: usa o avaliadoLabel
  // quando ele vem e, na falta dele, o rótulo da motivacaoAvaliada que
  // o payload já traz em todo resultado.
  // Vocação dupla (15/12/2026): quando o veredito avalia o destino pela
  // vocação principal dele e ele tem co-vocação, o chip nomeia as duas
  // ("Avaliado para Praias paradisíacas + Gastronomia"). Quando o
  // servidor já compôs o avaliadoLabel, ele já vem com a dupla.
  const verdictVoc = verdict?.vocacao ?? null;
  const verdictCoVoc = verdict?.coVocacao ?? null;
  const verdictAvaliadoLabel = verdict
    ? (verdict.avaliadoLabel ??
      (verdictVoc && verdictCoVoc && verdict.motivacaoAvaliada === verdictVoc.id
        ? `${verdictVoc.label} + ${verdictCoVoc.label}`
        : (motivations.find((m) => m.id === verdict.motivacaoAvaliada)?.label ?? null)))
    : null;
  // Presentation order is a product rule, enforced here as well as on the
  // server: what the client searched for (destination or house) is always
  // the first presentation, even when another destination scores better.
  // The remaining destinations follow as alternatives, in ranked order.
  const orderedResults = results
    ? searchInfo?.focusDestId
      ? [
          ...results.filter((r) => r.destId === searchInfo.focusDestId),
          ...results.filter((r) => r.destId !== searchInfo.focusDestId),
        ]
      : results
    : null;
  const pinnedHotel =
    pinHotelId !== null && selectedDest !== null && selectedDest === searchInfo?.focusDestId
      ? (hotels.data?.hotels.find((h) => h.id === pinHotelId) ?? null)
      : null;
  // A searched house is shown in destaque right after the verdict, before
  // the alternative destinations — and then not repeated in the leque.
  const showPinnedEarly = searchInfo?.mode === "hotel" && pinnedHotel !== null;
  // Idem para a ficha nomeada (restaurante/passeio): destaque logo após
  // o veredito e fora da seção do destino, para não repetir.
  const pinnedEstab =
    pinEstabId !== null && searchInfo?.mode === "ficha"
      ? (fichaEstabs.data?.establishments.find((e) => e.id === pinEstabId) ?? null)
      : null;
  const pinnedTour =
    pinTourId !== null && searchInfo?.mode === "ficha"
      ? (fichaTours.data?.tours.find((t) => t.id === pinTourId) ?? null)
      : null;
  const showPinnedFichaEarly = searchInfo?.mode === "ficha" && (pinnedEstab !== null || pinnedTour !== null);
  const lequeHotels = (hotels.data?.hotels ?? []).filter(
    (h) => !showPinnedEarly || h.id !== pinHotelId,
  );
  // Clean presentation: the first screen shows only the main highlights of
  // the searched scope (searched destination first, then the best-ranked
  // alternatives of the same state/region). Everything else — the rest of
  // the scope and the other states of the macroregion — waits behind
  // "Ver todas as opções", grouped by state, other states closed.
  const scopeResults = (orderedResults ?? []).filter((r) => r.inScope);
  const highlightResults = scopeResults.slice(0, 3);
  const hiddenCount = (orderedResults?.length ?? 0) - highlightResults.length;
  // Área de cada resultado: a macro do micro no catálogo. Internacional
  // agrupa POR PAÍS (o país é o começo do rótulo do micro: "Argentina —
  // Bariloche" → "Argentina"); o Brasil segue agrupando por estado.
  const microMacroById = new Map((catalog?.micros ?? []).map((m) => [m.id, m.macro]));
  const areaOf = (r: TripResult): "brasil" | "internacional" =>
    microMacroById.get(r.micro) === "internacional" ? "internacional" : "brasil";
  const groupLabelFor = (r: TripResult): string =>
    areaOf(r) === "internacional" ? (r.microLabel.split(" — ")[0] ?? r.microLabel) : destinationGroup(r);
  const mainGroup = verdict ? groupLabelFor(verdict) : null;
  const groupedResults: [string, TripResult[]][] = [];
  for (const r of (orderedResults ?? []).filter((r) => areaOf(r) === areaTab)) {
    const label = groupLabelFor(r);
    const group = groupedResults.find(([l]) => l === label);
    if (group) group[1].push(r);
    else groupedResults.push([label, [r]]);
  }
  // Tab order: the searched state/region first; the other states follow in
  // the order of their best Nota AXIS in this search (best state first).
  const groupBestScore = (items: TripResult[]) =>
    items.reduce((max, r) => Math.max(max, r.iamx), 0);
  groupedResults.sort(([a, itemsA], [b, itemsB]) =>
    a === mainGroup
      ? -1
      : b === mainGroup
        ? 1
        : groupBestScore(itemsB) - groupBestScore(itemsA) || a.localeCompare(b, "pt-BR"),
  );
  const activeTabLabel =
    activeGroup && groupedResults.some(([label]) => label === activeGroup)
      ? activeGroup
      : (groupedResults[0]?.[0] ?? null);
  // Primeira aba DA ÁREA ABERTA (groupedResults é da areaTab corrente) e
  // se ela é de fato o grupo do veredito NESTA área — correção de
  // 13/12/2026: o parágrafo explicativo citava mainGroup (o grupo do
  // veredito) como "a primeira" aba das DUAS áreas, e numa busca
  // brasileira a área Internacional dizia que a primeira aba de país era
  // "Rio Grande do Norte (RN)", um estado. Cada área cita a primeira aba
  // DELA; a cláusula "onde fica..." só entra quando ela é o grupo do
  // veredito naquela área.
  const firstGroupOfArea = groupedResults[0]?.[0] ?? null;
  const firstGroupIsVerdictGroup =
    firstGroupOfArea !== null &&
    verdict !== null &&
    areaOf(verdict) === areaTab &&
    firstGroupOfArea === mainGroup;
  // Painel inicial (sem busca): contagens e agrupamento vindos SÓ do
  // catálogo — macro "internacional" no micro ⇒ Internacional; qualquer
  // outra ⇒ Brasil/Nacional. Grupos em ordem alfabética (não há nota de
  // viagem antes da pesquisa para ordenar).
  const catalogDestinations = catalog?.destinations ?? [];
  const catalogMicroById = new Map((catalog?.micros ?? []).map((m) => [m.id, m]));
  const catalogAreaOf = (d: (typeof catalogDestinations)[number]): "brasil" | "internacional" =>
    catalogMicroById.get(d.micro)?.macro === "internacional" ? "internacional" : "brasil";
  const catalogBrasilCount = catalogDestinations.filter((d) => catalogAreaOf(d) === "brasil").length;
  const catalogIntlCount = catalogDestinations.filter((d) => catalogAreaOf(d) === "internacional").length;
  const groupedCatalogHome: [string, typeof catalogDestinations][] = [];
  for (const d of catalogDestinations.filter((d) => catalogAreaOf(d) === catalogAreaTab)) {
    const microLabel = catalogMicroById.get(d.micro)?.label ?? d.micro;
    const label = catalogGroupLabel(d.name, d.micro, microLabel, catalogAreaTab === "internacional");
    const group = groupedCatalogHome.find(([l]) => l === label);
    if (group) group[1].push(d);
    else groupedCatalogHome.push([label, [d]]);
  }
  groupedCatalogHome.sort(([a], [b]) => a.localeCompare(b, "pt-BR"));
  const activeCatalogGroupLabel =
    catalogGroup && groupedCatalogHome.some(([label]) => label === catalogGroup)
      ? catalogGroup
      : (groupedCatalogHome[0]?.[0] ?? null);
  // Tocar num destino do painel inicial: ele entra na caixa de destino
  // como destino escolhido (pick explícito), o painel recolhe e a tela
  // volta ao formulário para a pessoa pesquisar e ver as três notas.
  const pickCatalogDestination = (name: string) => {
    setMicroText(name);
    setPickedDestText(name);
    setDestMode("destino");
    // Destino carregado na caixa: o formulário precisa estar ABERTO
    // para a pessoa ver a caixa preenchida e apertar Pesquisar (regra
    // geral de áreas recolhidas, 14/12/2026).
    setSearchFormOpen(true);
    // Adequação (13/12/2026): destino escolhido explicitamente abre a
    // busca já avaliado na VOCAÇÃO dele — é o padrão do modo destino.
    const picked = catalogDestinations.find((d) => d.name === name);
    if (picked?.vocacao) setMotivation(picked.vocacao.id);
    setShowCatalogHome(false);
    window.setTimeout(
      () => searchFormRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }),
      80,
    );
  };
  // Destino casado com o texto atual da caixa (prévia do formulário para
  // a adequação): com ele, o campo de motivação mostra SÓ as adequadas
  // DELE e marca a vocação; sem ele, o leque é o completo.
  const matchedDest = matchCatalogDest(catalogDestinations, microText);
  // Decisão de Adelci (13/12/2026, 21h16): motivação que não se alinha
  // com o destino NÃO fica visível no campo — e também não pode ficar
  // selecionada. Duas regras guardam a seleção:
  //  1. TROCA DE DESTINO (correção pós-verificação ao vivo, 13/12/2026):
  //     quando o destino casado MUDA (id diferente do último casado), a
  //     motivação VOLTA para a vocação do destino novo — mesmo que a
  //     motivação herdada seja adequada para ele. Sem isso, buscar
  //     Gramado (vocação hotel) e depois digitar "Buenos Aires" avaliava
  //     a capital em HOTEL (Destino 5,9), por herança, quando a vocação
  //     dela é gastronomia (8,9) — e o próprio texto sob o campo já
  //     anunciava "a avaliação abre pela vocação do destino". Trocas
  //     manuais posteriores para outra motivação adequada do MESMO
  //     destino continuam valendo até o destino mudar de novo.
  //  2. MESMO DESTINO: se a motivação atual (escolhida na exploração ou
  //     vinda do perfil salvo) não é adequada para ele, a seleção cai
  //     para a VOCAÇÃO dele. Pelo formulário, a avaliação nunca sai em
  //     motivação inadequada; o redirecionamento do servidor (sem selo)
  //     continua existindo, mas só para motivações que cheguem por fora
  //     deste campo (ex.: perfil salvo aplicado direto numa busca).
  const lastMatchedDestIdRef = useRef<string | null>(null);
  useEffect(() => {
    if (!matchedDest) return;
    const vocId = matchedDest.vocacao?.id ?? matchedDest.motivacoesAdequadas[0];
    if (lastMatchedDestIdRef.current !== matchedDest.id) {
      lastMatchedDestIdRef.current = matchedDest.id;
      if (vocId && vocId !== motivation) setMotivation(vocId);
      return;
    }
    if (matchedDest.motivacoesAdequadas.includes(motivation)) return;
    if (vocId) setMotivation(vocId);
  }, [matchedDest, motivation]);

  // Restauração da última pesquisa da sessão (20/12/2026): com o
  // catálogo carregado, se há pesquisa guardada nesta sessão e nada
  // foi pesquisado desde que a seção montou, os campos voltam como
  // estavam e a pesquisa é refeita — a pessoa reencontra o resultado,
  // recolhido na barrinha "Pesquisa atual", e dali altera ou faz uma
  // nova quando quiser. App fechado = sessão nova = nada guardado:
  // abre do zero, como o proprietário definiu.
  useEffect(() => {
    if (restoreAttemptedRef.current) return;
    if (!catalog || catalog.origins.length === 0) return;
    restoreAttemptedRef.current = true;
    // Destino vindo do Radar manda nesta montagem: a restauração da
    // última pesquisa não passa por cima do toque da pessoa.
    if (destRequest) return;
    if (results !== null) return;
    const saved = loadLastSearch();
    if (!saved) return;
    setOriginMode(saved.originMode);
    setOriginId(saved.originId);
    setOriginText(saved.originText);
    setGps(saved.gps);
    if (saved.originMode === "gps" && saved.gps) {
      setGpsMsg(
        saved.gps.label
          ? `Você está em: ${saved.gps.label}. As pesquisas passam a sair deste ponto exato.`
          : "Posição encontrada. As pesquisas passam a sair deste ponto exato.",
      );
    }
    setDestMode(saved.destMode);
    setMicroText(saved.microText);
    setPickedDestText(saved.pickedDestText);
    setBudgetMode(saved.budgetMode);
    setTeto(saved.teto);
    setDiarias(saved.diarias);
    setPeople(saved.people);
    setMotivation(saved.motivation);
    setProfile(saved.profile);
    setTransport(saved.transport);
    setIncludeTours(saved.includeTours);
    setFoodMode(saved.foodMode);
    setEvRange(saved.evRange);
    setEvConsumption(saved.evConsumption);
    // A guarda de adequação acima trata o destino restaurado como o
    // MESMO destino (não como troca): sem isto, ela resetaria a
    // motivação guardada para a vocação do destino antes de a
    // pesquisa restaurada rodar.
    const matched = matchCatalogDest(catalog.destinations ?? [], saved.microText);
    lastMatchedDestIdRef.current = matched?.id ?? null;
    restoredSearchRef.current = true;
    setRestorePending(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [catalog]);

  // Com os campos restaurados já aplicados nesta renderização, refaz
  // a pesquisa guardada — uma única vez por montagem.
  useEffect(() => {
    if (!restorePending) return;
    setRestorePending(false);
    search.mutate(undefined);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [restorePending]);

  // Destino tocado na lista de clima sazonal do Radar (26/12/2026):
  // mesmo comportamento do toque numa sugestão — destino na caixa como
  // pick explícito, vocação dele e pesquisa na hora, sem segundo toque.
  const destRequestNonceRef = useRef<number | null>(null);
  useEffect(() => {
    if (!destRequest || destRequestNonceRef.current === destRequest.nonce) return;
    destRequestNonceRef.current = destRequest.nonce;
    const name = destRequest.name;
    setMicroText(name);
    setPickedDestText(name);
    setDestMode("destino");
    setSearchFormOpen(true);
    const picked = (catalog?.destinations ?? []).find((d) => d.name === name);
    if (picked?.vocacao) setMotivation(picked.vocacao.id);
    onDestRequestConsumed?.();
    search.mutate({ microText: name, pickedText: name });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [destRequest]);

  const cityResult = cityPage ? (results?.find((r) => r.destId === cityPage.destId) ?? null) : null;
  const openCity = (destId: string, tab: CityTab = "geral") => {
    setSelectedDest(destId);
    if (destId !== searchInfo?.focusDestId) setPinHotelId(null);
    setCityPage({ destId, tab });
    window.setTimeout(
      () => cityPageRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }),
      80,
    );
  };
  const showHotelsFor = (destId: string) => openCity(destId, "hospedagem");
  // "Pesquisar este destino" nas linhas do painel de resultados
  // (correção de 13/12/2026, relato do Adelci): no painel INICIAL,
  // tocar num destino o coloca na caixa de pesquisa (pickCatalog-
  // Destination); no painel dos RESULTADOS, o toque abria a página da
  // cidade e a caixa continuava com o destino anterior — ele tentou
  // sair de Bariloche para Maceió clicando no cartão e a caixa não
  // mudou "para mandar pesquisar". O botão faz aqui o mesmo que o
  // painel inicial: carrega o destino na caixa, na vocação dele, e
  // volta ao formulário para a pessoa pesquisar.
  const pickDestinationFromResults = (r: TripResult) => {
    const d = catalogDestinations.find((x) => x.id === r.destId);
    const name = d?.name ?? r.name;
    setMicroText(name);
    setPickedDestText(name);
    setDestMode("destino");
    if (d?.vocacao) setMotivation(d.vocacao.id);
    setShowAllOptions(false);
    // Idem ao painel inicial: destino carregado na caixa reabre o
    // formulário (regra geral de áreas recolhidas, 14/12/2026).
    setSearchFormOpen(true);
    window.setTimeout(
      () => searchFormRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }),
      80,
    );
  };
  const renderDestinationRow = (r: TripResult) => (
    <DestinationRow
      key={r.destId}
      result={r}
      isBest={r.destId === bestId}
      isFocus={r.destId === searchInfo?.focusDestId}
      isSelected={r.destId === selectedDest}
      onShowHotels={() => showHotelsFor(r.destId)}
      onOpenCity={() => openCity(r.destId, "geral")}
      onPickDestination={() => pickDestinationFromResults(r)}
    />
  );

  // Reabrir a área da pesquisa a partir da barrinha-resumo: todos os
  // valores continuam nos estados (a área só estava oculta), então a
  // pessoa altera só o que quiser e pesquisa de novo.
  const openSearchForm = () => {
    setSearchFormOpen(true);
    window.setTimeout(
      () => searchFormRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }),
      80,
    );
  };
  // Regra geral de áreas recolhidas (14/12/2026): com resultado na tela
  // e nenhuma edição em curso, a área da pesquisa fica recolhida na
  // barrinha. Pesquisa em andamento (isPending) ou com erro mantém o
  // formulário aberto — a pessoa precisa ver o que corrigir.
  const searchAreaCollapsed =
    results !== null && searchedSummary !== null && !searchFormOpen && !search.isPending && !error;
  const searchSummaryProfile = searchedSummary
    ? (PROFILES.find((p) => p.id === searchedSummary.profile)?.label.split(" — ")[0] ??
      searchedSummary.profile)
    : null;
  const searchSummaryText = searchedSummary
    ? `${searchedSummary.originLabel} → ${searchedSummary.destLabel} · ${searchedSummary.people} ${searchedSummary.people === 1 ? "pessoa" : "pessoas"} · ${searchedSummary.nights} ${searchedSummary.nights === 1 ? "diária" : "diárias"} · ${searchSummaryProfile}`
    : null;

  return (
    <section className="mb-12">
      <SectionTitle sub="Pesquisa gratuita, sem cadastro. Uma caixa só para dizer para onde você quer ir, de dois jeitos: se você só sabe o estado ou a região, mostramos todas as opções de lá; se já sabe a localidade — ou já tem um hotel ou pousada em mente —, digite na mesma caixa e vamos direto para lá, com o que você procurou em primeiro lugar.">
        Pesquisar a viagem
      </SectionTitle>

      {searchAreaCollapsed && searchSummaryText && (
        <button
          type="button"
          onClick={openSearchForm}
          aria-expanded={false}
          aria-label={`Pesquisa atual: ${searchSummaryText}. Toque para alterar a pesquisa.`}
          className="mb-5 flex w-full items-center justify-between gap-3 rounded-[var(--radius)] border border-[var(--accent)] bg-[var(--surface)] px-4 py-3 text-left"
        >
          <span className="min-w-0 text-sm">
            <span className="font-medium">{searchSummaryText}</span>{" "}
            <span className="text-[var(--dim)]">— toque para alterar a pesquisa</span>
          </span>
          <ToggleChevron open={false} />
        </button>
      )}

      {/* Área da pesquisa (origem + formulário): NUNCA desmonta — com
          a barrinha-resumo na tela ela só fica oculta (keepMounted),
          para nenhum valor, sugestão ou estado local se perder ao
          recolher e reabrir. */}
      <div className={searchAreaCollapsed ? "hidden" : undefined}>

      <div className="mb-5 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4">
        <p className="mb-2 text-sm font-medium">De onde você sai?</p>
        <div className="mb-3 flex flex-wrap gap-2">
          {(
            [
              ["listed", "Cidade da lista"],
              ["gps", "Minha localização (GPS)"],
              ["text", "Digitar outra cidade"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setOriginMode(id)}
              className={`rounded-full px-3 py-2 text-sm font-medium ${originMode === id ? "bg-[var(--accent)] text-[var(--on-accent)]" : "border border-[var(--border)]"}`}
            >
              {label}
            </button>
          ))}
        </div>
        {originMode === "listed" && (
          <Field label="Cidade de origem" hint="A cidade do cadastro é só o padrão — troque a cada pesquisa, inclusive para cidades do exterior.">
            <select className={inputCls} value={originId} onChange={(e) => setOriginId(e.target.value)} aria-label="Cidade de origem">
              {origins.map((o) => (
                <option key={o.id} value={o.id}>{o.nome}</option>
              ))}
            </select>
          </Field>
        )}
        {originMode === "text" && (
          <Field
            label="Cidade de origem (qualquer cidade, inclusive no exterior)"
            hint="Não precisa digitar o endereço onde você está: escreva “onde eu estou” ou “minha localização” que usamos a sua posição atual."
          >
            <span className="relative block">
              <input
                {...FIELDS.searchTrip.originLabel}
                className={inputCls}
                placeholder="Ex.: Touros, Nova York, Lisboa — ou “onde eu estou”"
                value={originText}
                onChange={(e) => {
                  setOriginText(e.target.value);
                  setOriginSuggestOpen(true);
                  if (isHereExpression(e.target.value)) locate();
                }}
                onFocus={() => setOriginSuggestOpen(true)}
                onBlur={() => window.setTimeout(() => setOriginSuggestOpen(false), 180)}
                aria-label="Cidade de origem — digite e escolha na lista, ou escreva qualquer cidade"
                aria-expanded={originSuggestOpen && typedOriginSuggestions.length > 0}
                autoComplete="off"
              />
              {originSuggestOpen && typedOriginSuggestions.length > 0 && (
                <span className="absolute inset-x-0 top-full z-20 mt-1 block overflow-hidden rounded-[10px] border border-[var(--border)] bg-[var(--surface)] shadow-[0_18px_50px_rgba(0,0,0,0.45)]">
                  {typedOriginSuggestions.map((sg) => (
                    <button
                      key={sg.id}
                      type="button"
                      className="block w-full px-3 py-2.5 text-left text-sm hover:bg-[var(--surface-2)]"
                      aria-label={`Sair de ${sg.nome}`}
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => {
                        setOriginId(sg.id);
                        setOriginText(sg.nome);
                        setOriginMode("listed");
                        setOriginSuggestOpen(false);
                      }}
                    >
                      <span className="font-medium">{destBaseName(sg.nome)}</span>
                      {sg.nome.match(/\(([^()]*)\)\s*$/)?.[1] ? (
                        <span className="text-[var(--dim)]"> · {sg.nome.match(/\(([^()]*)\)\s*$/)?.[1]}</span>
                      ) : null}
                    </button>
                  ))}
                </span>
              )}
            </span>
          </Field>
        )}
        {originMode === "gps" && (
          <div>
            <GoldButton onClick={() => locate()}>Localizar-me agora</GoldButton>
            {gpsMsg && <p className="mt-2 text-sm text-[var(--dim)]">{gpsMsg}</p>}
            {gps && (
              <PlaceSwitcher candidates={placeHere.candidates} current={placeHere.place} onPick={pickPlace} />
            )}
            {!gpsMsg && (
              <p className="mt-2 text-sm text-[var(--dim)]">
                Sem o GPS ativado, o app não sabe onde você está e usa a cidade de origem da pesquisa como ponto de partida. Tocando em localizar e permitindo o acesso, tudo passa a ser calculado do lugar exato onde você está — sem digitar endereço nenhum. O mesmo vale escrevendo “onde eu estou” no campo de origem digitada.
              </p>
            )}
          </div>
        )}
      </div>

      <form
        ref={searchFormRef}
        className="grid gap-4 sm:grid-cols-2 scroll-mt-4"
        onSubmit={(e) => {
          e.preventDefault();
          if (budgetMode === "orcamento" && !(Number(teto) >= 300)) {
            setError("Informe um teto de pelo menos R$ 300 para a viagem — ou troque para “Quero ir para um destino”, que não pede teto.");
            return;
          }
          if (originMode === "text" && isHereExpression(originText)) {
            // "Onde eu estou": find the position, then search from it.
            setError(null);
            locate(
              (found) => search.mutate({ gps: found }),
              (message) => setError(message),
            );
            return;
          }
          if (originMode === "text" && originText.trim().length < 2) {
            setError("Digite a cidade de origem para pesquisar — ou escreva “onde eu estou”.");
            return;
          }
          if (originMode === "gps" && !gps) {
            setError(null);
            locate(
              (found) => search.mutate({ gps: found }),
              (message) => setError(message),
            );
            return;
          }
          search.mutate(undefined);
        }}
      >
        <div className="sm:col-span-2">
          <p className="mb-2 text-sm font-medium">Como você quer pesquisar?</p>
          <div className="mb-3 grid grid-cols-2 gap-2" role="group" aria-label="Modo da pesquisa">
            <button
              type="button"
              aria-pressed={budgetMode === "orcamento"}
              onClick={() => setBudgetMode("orcamento")}
              className={`rounded-[10px] px-3 py-2.5 text-left ${budgetMode === "orcamento" ? "bg-[var(--accent)] text-[var(--on-accent)]" : "border border-[var(--border)]"}`}
            >
              <span className="block text-sm font-semibold">Tenho um orçamento</span>
              <span className={`block text-xs ${budgetMode === "orcamento" ? "" : "text-[var(--dim)]"}`}>Digo o teto e vejo o que cabe nele</span>
            </button>
            <button
              type="button"
              aria-pressed={budgetMode === "destino"}
              onClick={() => setBudgetMode("destino")}
              className={`rounded-[10px] px-3 py-2.5 text-left ${budgetMode === "destino" ? "bg-[var(--accent)] text-[var(--on-accent)]" : "border border-[var(--border)]"}`}
            >
              <span className="block text-sm font-semibold">Quero ir para um destino</span>
              <span className={`block text-xs ${budgetMode === "destino" ? "" : "text-[var(--dim)]"}`}>Escolho o lugar e descubro quanto preciso</span>
            </button>
          </div>
          <p className="text-xs leading-relaxed text-[var(--dim)]">
            {budgetMode === "orcamento"
              ? "Com o teto informado, cada destino mostra ao lado do veredito se o custo cabe com folga, fica no limite ou passa do teto — o orçamento não muda a nota da viagem, que mede só a experiência."
              : "Sem teto: você escolhe o destino e a resposta mostra quanto precisa, com o total discriminado — deslocamento, hospedagem, refeições e passeios. A nota da viagem mede só a experiência, nos dois modos."}
          </p>
        </div>
        <div className="sm:col-span-2">
          <p className="mb-2 text-sm font-medium">Para onde você quer ir?</p>
          <div className="mb-3 grid grid-cols-2 gap-2" role="group" aria-label="Jeito de dizer o destino">
            <button
              type="button"
              aria-pressed={destMode === "regiao"}
              onClick={() => setDestMode("regiao")}
              className={`rounded-[10px] px-3 py-2.5 text-left ${destMode === "regiao" ? "bg-[var(--accent)] text-[var(--on-accent)]" : "border border-[var(--border)]"}`}
            >
              <span className="block text-sm font-semibold">Ainda não sei para onde ir</span>
              <span className={`block text-xs ${destMode === "regiao" ? "" : "text-[var(--dim)]"}`}>Só sei o estado ou a região</span>
            </button>
            <button
              type="button"
              aria-pressed={destMode === "destino"}
              onClick={() => setDestMode("destino")}
              className={`rounded-[10px] px-3 py-2.5 text-left ${destMode === "destino" ? "bg-[var(--accent)] text-[var(--on-accent)]" : "border border-[var(--border)]"}`}
            >
              <span className="block text-sm font-semibold">Já sei para onde vou</span>
              <span className={`block text-xs ${destMode === "destino" ? "" : "text-[var(--dim)]"}`}>Hotel, pousada ou localidade</span>
            </button>
          </div>
          <Field
            label={destMode === "regiao" ? "Estado, região ou localidade" : "Hotel, pousada ou localidade"}
            hint={
              destMode === "regiao"
                ? "Digite só o estado ou a região: mostramos todas as opções de lá, da mais viável para a menos viável, com o veredito da melhor. Se já souber a localidade (ex.: Pipa) ou o hotel/pousada, pode digitar aqui também — ele vem primeiro."
                : "Digite o nome do hotel ou da pousada — ou só a localidade/destino (ex.: Pipa). Pode errar a grafia, a gente entende. Vamos direto para lá: o que você procurou aparece primeiro, e as outras opções vêm depois, para comparar."
            }
          >
            <span className="relative block">
              <input
                {...FIELDS.searchTrip.microText}
                // ITEM SEPARADO (correção de 13/12/2026, verificado no
                // aparelho do proprietário): FIELDS traz required:true
                // para microText, e a validação do navegador bloqueava
                // "Pesquisar" com a caixa VAZIA ("Preencha este campo")
                // — embora a caixa vazia tenha destino definido no
                // servidor (fallback: a macrorregião da própria origem,
                // derivada desde 13/12/2026, quando a caixa
                // "Macrorregião" saiu do formulário). A caixa é
                // OPCIONAL: sobrescrevemos a obrigatoriedade AQUI, depois
                // do spread (sem editar a definição gerada em fields.ts).
                // Conferido: nenhum outro campo bloqueia esse cenário —
                // teto (só no modo orçamento) e diárias têm valor padrão,
                // e os demais são selects com valor.
                required={false}
                className={inputCls}
                value={microText}
                onChange={(e) => {
                  setMicroText(e.target.value);
                  setPickedDestText(null);
                  setSuggestOpen(true);
                }}
                onFocus={() => setSuggestOpen(true)}
                onBlur={() => window.setTimeout(() => setSuggestOpen(false), 180)}
                aria-label="Hotel, pousada ou localidade — também aceita estado e região"
                aria-expanded={suggestOpen && suggestions.length > 0}
                autoComplete="off"
                placeholder={destMode === "regiao" ? "Ex.: Rio Grande do Norte — ou Pipa" : "Ex.: Pipa — ou Pousada Bugaendrus"}
              />
              {suggestOpen && suggestions.length > 0 && (
                <span className="absolute inset-x-0 top-full z-20 mt-1 block overflow-hidden rounded-[10px] border border-[var(--border)] bg-[var(--surface)] shadow-[0_18px_50px_rgba(0,0,0,0.45)]">
                  {suggestions.map((sg) => (
                    <button
                      key={`${sg.label}-${sg.detail ?? ""}`}
                      type="button"
                      className="block w-full px-3 py-2.5 text-left text-sm hover:bg-[var(--surface-2)]"
                      aria-label={`Usar a sugestão ${sg.label}`}
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => {
                        setMicroText(sg.label);
                        setPickedDestText(sg.label);
                        setSuggestOpen(false);
                        // Sugestão que é um destino da base: a busca já
                        // nasce na vocação dele (padrão do modo destino).
                        const sugDest = matchCatalogDest(catalogDestinations, sg.label);
                        if (sugDest?.vocacao) setMotivation(sugDest.vocacao.id);
                        // Clicar na sugestão abre o lugar (24/12/2026):
                        // pesquisa na hora com o rótulo clicado — a
                        // ficha/destino vem em destaque, com fotos e
                        // rota, sem exigir um segundo toque.
                        search.mutate({ microText: sg.label, pickedText: sg.label });
                      }}
                    >
                      <span className="font-medium">{sg.label}</span>
                      {sg.detail ? <span className="text-[var(--dim)]"> · {sg.detail}</span> : null}
                    </button>
                  ))}
                </span>
              )}
            </span>
          </Field>
          <div className="mt-2 flex flex-wrap gap-2">
            {(destMode === "regiao"
              ? ["Rio Grande do Norte", "Paraíba", "Pernambuco", "Litoral Norte do RN"]
              : ["Pipa", "João Pessoa", "Pousada Bugaendrus", "Siri Paraíso Hotel"]
            ).map((example) => (
              <button
                key={example}
                type="button"
                onClick={() => setMicroText(example)}
                className="rounded-full border border-[var(--border)] px-3 py-1.5 text-xs text-[var(--dim)]"
              >
                {example}
              </button>
            ))}
          </div>
        </div>
        {budgetMode === "orcamento" && (
          <Field
            label={`Teto da viagem (R$, para ${Number(people) || 2} ${(Number(people) || 2) === 1 ? "pessoa" : "pessoas"})`}
            hint={
              (Number(people) || 2) > 1
                ? `É o total do grupo inteiro: dá ${fmtBRL((Number(teto) || 0) / (Number(people) || 2))} por pessoa. O sinal ao lado do veredito compara o custo total do grupo com este teto.`
                : "É o total para 1 pessoa. O sinal ao lado do veredito compara o custo com este teto."
            }
          >
            <input {...FIELDS.searchTrip.teto} className={inputCls} type="number" inputMode="numeric" value={teto} onChange={(e) => setTeto(e.target.value)} />
          </Field>
        )}
        <div className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4 sm:col-span-2">
          <p className="mb-1 text-sm font-semibold">Monte sua viagem</p>
          <p className="mb-3 text-xs leading-relaxed text-[var(--dim)]">
            Escolha o que entra na conta. Desligar passeios ou trocar restaurantes por lanches derruba o total —
            e não muda a nota da viagem, que mede só a experiência.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <label className="flex cursor-pointer items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={includeTours}
                onChange={(e) => setIncludeTours(e.target.checked)}
                className="h-4 w-4 accent-[var(--accent)]"
              />
              Incluir passeios
            </label>
            <div className="flex items-center gap-2">
              <span className="text-sm text-[var(--dim)]">Alimentação:</span>
              <div className="flex gap-1" role="group" aria-label="Tipo de alimentação">
                {(
                  [
                    ["restaurantes", "Restaurantes"],
                    ["lanches", "Lanches e padaria"],
                  ] as const
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={foodMode === id}
                    onClick={() => setFoodMode(id)}
                    className={`rounded-full px-3 py-1.5 text-xs font-medium ${foodMode === id ? "bg-[var(--accent)] text-[var(--on-accent)]" : "border border-[var(--border)]"}`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-[var(--dim)]">
            Entra um passeio: o passeio-destaque do destino com preço publicado (atração gratuita entra como
            grátis); onde nenhum preço foi publicado, ele fica “sob consulta”, fora do total. Lanches e padaria
            são estimados em 40% do custo de restaurantes.
          </p>
        </div>
        <Field label="Diárias">
          <input {...FIELDS.searchTrip.diarias} className={inputCls} type="number" inputMode="numeric" value={diarias} onChange={(e) => setDiarias(e.target.value)} />
        </Field>
        <Field
          label="Quantas pessoas?"
          hint="Vale para os custos: a hospedagem é calculada na base de 2 pessoas (1 quarto), a alimentação é por pessoa e passeio com preço por veículo entra uma vez para o grupo. As notas não mudam com o nº de pessoas."
        >
          <select className={inputCls} value={people} onChange={(e) => setPeople(e.target.value)} aria-label="Quantas pessoas viajam">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <option key={n} value={n}>{n} {n === 1 ? "pessoa" : "pessoas"}</option>
            ))}
          </select>
        </Field>
        {matchedDest ? (
          <Field
            label="Motivação"
            hint={`Para ${matchedDest.name}, a avaliação abre pela vocação do destino${matchedDest.vocacao ? ` (${matchedDest.vocacao.label})` : ""} e o campo mostra só as motivações adequadas dele: motivação que não combina com o destino nem aparece na lista (decisão de 13/12/2026).`}
          >
            <select className={inputCls} value={motivation} onChange={(e) => setMotivation(e.target.value)} aria-label="Motivação">
              <optgroup label={`Motivações de ${destBaseName(matchedDest.name)}`}>
                {motivations
                  .filter((m) => matchedDest.motivacoesAdequadas.includes(m.id))
                  .map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.label}
                      {matchedDest.vocacao?.id === m.id ? " — vocação do destino" : ""}
                    </option>
                  ))}
              </optgroup>
            </select>
          </Field>
        ) : (
          <Field label="Motivação">
            <select className={inputCls} value={motivation} onChange={(e) => setMotivation(e.target.value)} aria-label="Motivação">
              {motivations.map((m) => (
                <option key={m.id} value={m.id}>{m.label}</option>
              ))}
            </select>
          </Field>
        )}
        <Field label="Perfil de hospedagem">
          <select className={inputCls} value={profile} onChange={(e) => setProfile(e.target.value)} aria-label="Perfil de hospedagem">
            {PROFILES.map((p) => (
              <option key={p.id} value={p.id}>{p.label}</option>
            ))}
          </select>
        </Field>
        <Field label="Como você vai?">
          <select className={inputCls} value={transport} onChange={(e) => setTransport(e.target.value)} aria-label="Meio de transporte">
            {TRANSPORTS.map((t) => (
              <option key={t.id} value={t.id}>{t.label}</option>
            ))}
          </select>
        </Field>
        {transport === "eletrico" && (
          <>
            <Field label="Autonomia do elétrico (km)">
              <input {...FIELDS.searchTrip.evRange} className={inputCls} type="number" inputMode="numeric" value={evRange} onChange={(e) => setEvRange(e.target.value)} />
            </Field>
            <Field label="Consumo (kWh/100 km)">
              <input {...FIELDS.searchTrip.evConsumption} className={inputCls} type="number" inputMode="decimal" value={evConsumption} onChange={(e) => setEvConsumption(e.target.value)} />
            </Field>
          </>
        )}
        <div className="flex items-end">
          <GoldButton type="submit" disabled={search.isPending}>
            {search.isPending ? "Pesquisando…" : "Pesquisar"}
          </GoldButton>
        </div>
      </form>
      </div>
      {error && <p role="alert" className="mt-3 text-sm text-[var(--bad)]">{error}</p>}

      {/* Painel inicial "Explore outros destinos" (correção de
          13/12/2026): visível ANTES de qualquer pesquisa, logo abaixo do
          formulário — é o acesso direto à escolha Nacional x
          Internacional que não existia na tela inicial. Com resultados na
          tela, some: quem assume é o painel dos resultados. Sem notas
          aqui (nota é da pesquisa); tocar num destino só o coloca na
          caixa de destino, para a pessoa pesquisar e ver as três notas. */}
      {!results && catalogDestinations.length > 0 && (
        <div className="mt-6 rounded-[var(--radius)] border border-[var(--accent)] bg-[#0B1D33] p-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-display text-xl font-semibold text-[var(--accent-2)]">Explore outros destinos</h3>
            {showCatalogHome && (
              <GhostButton onClick={() => setShowCatalogHome(false)} aria-expanded={true}>
                Fechar ✕
              </GhostButton>
            )}
          </div>
          <p className="mb-3 text-sm text-[var(--dim)]">
            {showCatalogHome ? (
              <>
                Todos os destinos da base, sem precisar pesquisar antes: no <strong className="text-[var(--text)]">Nacional (Brasil)</strong>, em abas por estado; no{" "}
                <strong className="text-[var(--text)]">Internacional</strong>, em abas por país. Toque num destino e ele entra na pesquisa acima — aí você vê as três notas dele para a sua viagem.
              </>
            ) : (
              "Todos os destinos do catálogo, por estado e por país, para comparar e pesquisar outro destino."
            )}
          </p>
          {!showCatalogHome ? (
            <GhostButton onClick={() => setShowCatalogHome(true)} aria-expanded={false}>
              Ver todas as opções ({catalogDestinations.length} destinos — Nacional em abas por estado, Internacional por país)
            </GhostButton>
          ) : (
            <>
              {/* Correção de 14/12/2026 (relato do Adelci): a lista aberta
                  dominava a página e o botão de fechar ficava longe, no
                  topo — fechar era difícil e a rolagem da página sofria.
                  Agora a lista rola DENTRO de uma área com altura máxima:
                  o cabeçalho com o "Fechar ✕" nunca sai da tela, há outro
                  "Fechar ✕" no fim da lista, e escolher um destino já
                  recolhe o painel sozinho (pickCatalogDestination). */}
              <div className="max-h-[62vh] overflow-y-auto pr-1">
              <div className="mb-4 flex gap-2" role="group" aria-label="Área do catálogo">
                {(
                  [
                    ["brasil", "Nacional (Brasil)"],
                    ["internacional", "Internacional"],
                  ] as const
                ).map(([id, label]) => {
                  const count = id === "brasil" ? catalogBrasilCount : catalogIntlCount;
                  return (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={catalogAreaTab === id}
                      onClick={() => setCatalogAreaTab(id)}
                      className={`rounded-full px-4 py-2 text-sm font-semibold ${catalogAreaTab === id ? "bg-[var(--accent)] text-[var(--on-accent)]" : "border border-[var(--border)] bg-[var(--surface)] text-[var(--text)]"}`}
                    >
                      {label} · {count} {count === 1 ? "destino" : "destinos"}
                    </button>
                  );
                })}
              </div>
              <p className="mb-4 text-sm text-[var(--dim)]">
                {catalogAreaTab === "brasil" ? (
                  <>
                    Uma aba por estado: a primeira é {groupedCatalogHome[0]?.[0] ?? "—"}; as seguintes são os outros estados, em ordem alfabética. Toque numa aba para ver só os destinos daquele estado e toque num destino para colocá-lo na pesquisa e ver as três notas dele.
                  </>
                ) : (
                  <>
                    Uma aba por país: a primeira é {groupedCatalogHome[0]?.[0] ?? "—"}; as seguintes são os outros países, em ordem alfabética. Toque numa aba para ver só os destinos daquele país e toque num destino para colocá-lo na pesquisa e ver as três notas dele.
                  </>
                )}
              </p>
              <div role="tablist" aria-label={catalogAreaTab === "brasil" ? "Destinos por estado ou região" : "Destinos por país"} className="flex flex-wrap gap-2">
                {groupedCatalogHome.map(([label, items]) => {
                  const active = label === activeCatalogGroupLabel;
                  return (
                    <button
                      key={label}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-label={`Ver os destinos de ${label}`}
                      onClick={() => setCatalogGroup(label)}
                      className={`rounded-full px-4 py-2 text-sm font-semibold ${active ? "bg-[var(--accent)] text-[var(--on-accent)]" : "border border-[var(--border)] bg-[var(--surface)] text-[var(--text)]"}`}
                    >
                      {label} · {items.length} {items.length === 1 ? "destino" : "destinos"}
                    </button>
                  );
                })}
              </div>
              {groupedCatalogHome
                .filter(([label]) => label === activeCatalogGroupLabel)
                .map(([label, items]) => (
                  <section
                    key={label}
                    role="tabpanel"
                    aria-label={`Destinos de ${label}`}
                    className="mt-4 rounded-[var(--radius)] border border-[var(--border)] p-3"
                  >
                    <h4 className="font-display text-lg font-semibold text-[var(--accent-2)]">{label}</h4>
                    <p className="mb-3 mt-1 text-sm text-[var(--dim)]">
                      {items.length} {items.length === 1 ? "destino" : "destinos"}. Toque num destino para colocá-lo na caixa de destino da pesquisa — as três notas aparecem quando você pesquisar.
                    </p>
                    <div className="space-y-3">
                      {items.map((d) => {
                        const src = d.img ? IMAGES[d.img] : undefined;
                        return (
                          <button
                            key={d.id}
                            type="button"
                            onClick={() => pickCatalogDestination(d.name)}
                            aria-label={`Colocar ${d.name} na pesquisa`}
                            className="flex w-full items-center gap-4 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-3 text-left"
                          >
                            {src && <img src={src} alt={d.alt ?? ""} className="h-16 w-20 shrink-0 rounded-[8px] object-cover" />}
                            <span className="min-w-0 flex-1">
                              <strong className="underline decoration-[var(--accent)] decoration-2 underline-offset-4">{d.name}</strong>
                              <span className="mt-0.5 block text-xs font-medium text-[var(--accent-2)]">
                                {d.vocacao ? (
                                  <>
                                    Vocação: {d.vocacao.label}
                                    {d.coVocacao ? <> + {d.coVocacao.label} (co-vocação)</> : null} ·{" "}
                                  </>
                                ) : null}
                                Toque para colocar na pesquisa e ver as três notas
                              </span>
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </section>
                ))}
              <div className="mt-4 text-center">
                <GhostButton onClick={() => setShowCatalogHome(false)}>Fechar ✕</GhostButton>
              </div>
              </div>
            </>
          )}
        </div>
      )}

      {results && cityPage && cityResult ? (
        <div ref={cityPageRef} className="mt-8 scroll-mt-4">
          <CityPage
            result={cityResult}
            isBest={cityResult.destId === bestId}
            token={token}
            clientProfile={client?.profile ?? null}
            initialTab={cityPage.tab}
            searchedProfile={searchedProfile}
            searchedParams={searchedParams}
            pinHotelId={cityResult.destId === searchInfo?.focusDestId ? pinHotelId : null}
            pinEstabId={cityResult.destId === searchInfo?.focusDestId ? pinEstabId : null}
            pinTourId={cityResult.destId === searchInfo?.focusDestId ? pinTourId : null}
            onBack={() => setCityPage(null)}
            onGoNow={onGoNow}
            showSignupCta={!client}
            onGoSignup={onGoSignup}
          />
        </div>
      ) : null}
      {results && !cityPage && (
        <div ref={resultsRef} className="mt-8 scroll-mt-4">
          {researchVoucher && <VoucherCard voucher={researchVoucher} onGoSignup={onGoSignup} />}
          {microNote && <p className="mb-4 rounded-[10px] border border-[var(--warn)] px-4 py-3 text-sm text-[var(--warn)]">{microNote}</p>}
          <p className="mb-4 text-sm text-[var(--dim)]">
            Cada destino tem <strong className="text-[var(--text)]">três notas</strong>, de 0 a 10: a <strong className="text-[var(--text)]">Nota do Mercado</strong>, a <strong className="text-[var(--text)]">Nota do Destino</strong> e a <strong className="text-[var(--text)]">Nota da Viagem</strong>. {NOTES_EXPLAINER}
          </p>
          {searchInfo?.mode === "regiao" && (
            <div className="mb-4">
              <h3 className="font-display text-xl font-semibold">Destaques de {searchInfo.scopeLabel}</h3>
              <p className="mt-1 text-sm text-[var(--dim)]">
                {scopeResults.length} {scopeResults.length === 1 ? "destino" : "destinos"} na base. Para não poluir a tela, mostramos primeiro o veredito do mais viável e os principais destaques — o restante fica em “Ver todas as opções”, em abas por estado. Toque numa cidade para abrir a página dela, com as fotos do lugar e as abas de hospedagem, restaurantes e passeios daquela cidade.
              </p>
            </div>
          )}
          {searchInfo?.mode === "destino" && focus && (
            <div className="mb-4">
              <h3 className="font-display text-xl font-semibold">Você pediu {focus.name}</h3>
              <p className="mt-1 text-sm text-[var(--dim)]">
                Fomos direto para lá: ele vem primeiro, com o veredito dele para esta viagem
                {focus.destId === bestId ? " — e é também o destino mais viável da região." : "."}{" "}
                Depois vêm só os principais destaques de {searchInfo.scopeLabel} para comparar; o restante fica em “Ver todas as opções”, em abas por estado — sem misturar outros estados aqui.
              </p>
            </div>
          )}
          {searchInfo?.mode === "localidade" && searchInfo.focusPlace && (
            <div className="mb-4 rounded-[var(--radius)] border border-[var(--accent)] bg-[var(--surface)] p-4">
              <p className="text-xs font-semibold tracking-wide text-[var(--accent-2)]">O DESTINO QUE VOCÊ PEDIU</p>
              <div className="mt-2 flex flex-wrap items-center gap-3">
                <h3 className="font-display text-xl font-semibold">Você pediu {searchInfo.focusPlace.label}</h3>
                <StatusPill status="ALERTA" />
              </div>
              <p className="mt-2 text-sm text-[var(--dim)]">
                Seu destino é <strong className="text-[var(--text)]">{searchInfo.focusPlace.label}</strong> mesmo —
                aprovado com reservas, e a decisão é sua. A reserva é esta: a base curada da Axis Viaje ainda não
                cobre hospedagens, restaurantes e passeios de lá, então registramos o seu pedido
                {searchInfo.focusPlace.pedidoCode ? (
                  <>
                    {" "}
                    (<strong className="text-[var(--text)]">{searchInfo.focusPlace.pedidoCode}</strong>)
                  </>
                ) : null}{" "}
                para a equipe ampliar a base para esta localidade. As opções da base logo abaixo são só
                alternativas perto de lá, para comparar — nenhuma delas entra no lugar do seu destino. Toque em
                qualquer uma para ver hospedagens, passeios e restaurantes dela.
              </p>
            </div>
          )}
          {searchInfo?.mode === "hotel" && focus && (
            <div className="mb-4">
              <h3 className="font-display text-xl font-semibold">Você procurou {searchInfo.focusLabel}</h3>
              <p className="mt-1 text-sm text-[var(--dim)]">
                A casa fica em {focus.name} e vem em destaque logo abaixo, antes das outras opções. Aqui está o veredito do destino para esta viagem; depois vêm só os principais destaques de {searchInfo.scopeLabel}, e o restante fica em “Ver todas as opções”, em abas por estado.
              </p>
            </div>
          )}
          {searchInfo?.mode === "ficha" && focus && (
            <div className="mb-4">
              <h3 className="font-display text-xl font-semibold">Você procurou {searchInfo.focusLabel}</h3>
              <p className="mt-1 text-sm text-[var(--dim)]">
                {pinEstabId !== null ? "O restaurante" : "O passeio"} fica em {focus.name} e vem em destaque logo abaixo, antes das outras opções. Aqui está o veredito do destino para esta viagem; depois vêm só os principais destaques de {searchInfo.scopeLabel}, e o restante fica em “Ver todas as opções”, em abas por estado.
              </p>
            </div>
          )}
          {verdict && (
            <VerdictCard
              result={verdict}
              avaliadoLabel={verdictAvaliadoLabel}
              onOpenCity={() => openCity(verdict.destId, "geral")}
              searchMode={searchedParams.mode}
              foodMode={searchedParams.foodMode}
              evOrigin={searchedParams.origin}
              nights={searchedParams.nights}
              people={searchedParams.people}
              chosen={searchInfo?.mode === "destino" || searchInfo?.mode === "hotel" || searchInfo?.mode === "ficha"}
              chosenLabel={searchInfo?.mode === "hotel" || searchInfo?.mode === "ficha" ? searchInfo.focusLabel : null}
              kicker={
                searchInfo?.mode === "destino"
                  ? "O DESTINO QUE VOCÊ PEDIU"
                  : searchInfo?.mode === "hotel"
                    ? "A CASA QUE VOCÊ PROCUROU FICA AQUI"
                    : searchInfo?.mode === "ficha"
                      ? "O QUE VOCÊ PROCUROU FICA AQUI"
                      : searchInfo?.mode === "regiao"
                      ? `DESTINO MAIS VIÁVEL DE ${(searchInfo.scopeLabel ?? "").toUpperCase()}`
                      : searchInfo?.mode === "localidade"
                        ? "ALTERNATIVA DA BASE MAIS VIÁVEL PERTO DE LÁ — PARA COMPARAR"
                        : "DESTINO MAIS VIÁVEL DA MACRORREGIÃO"
              }
            />
          )}
          {searchInfo?.mode === "hotel" && (
            <div className="mt-6">
              <h3 className="font-display mb-3 text-xl font-semibold">A casa que você procurou</h3>
              {showPinnedEarly && pinnedHotel ? (
                <HotelCard hotel={pinnedHotel} token={token} pinned onGoNow={onGoNow} destMedia={hotels.data?.destMedia} destName={hotels.data?.destName} />
              ) : (
                <p className="text-sm text-[var(--dim)]">
                  {hotels.isPending
                    ? "Carregando a casa que você procurou…"
                    : "A casa que você procurou vem primeiro no leque de hospedagens, logo abaixo."}
                </p>
              )}
            </div>
          )}
          {searchInfo?.mode === "ficha" && (
            <div className="mt-6">
              <h3 className="font-display mb-3 text-xl font-semibold">{pinEstabId !== null ? "O restaurante que você procurou" : "O passeio que você procurou"}</h3>
              {pinnedEstab ? (
                <RestaurantCard estab={pinnedEstab} token={token} destName={focus?.name ?? ""} onGoNow={onGoNow} pinned alwaysNav />
              ) : pinnedTour ? (
                <TourCard tour={pinnedTour} token={token} destName={focus?.name ?? ""} onGoNow={onGoNow} pinned />
              ) : (
                <p className="text-sm text-[var(--dim)]">
                  {fichaEstabs.isPending || fichaTours.isPending
                    ? "Carregando o que você procurou…"
                    : `O que você procurou vem primeiro na seção de ${pinEstabId !== null ? "restaurantes" : "passeios"} do destino, logo abaixo.`}
                </p>
              )}
            </div>
          )}
          {!showAllOptions ? (
            <div className="mt-6">
              <h3 className="font-display text-xl font-semibold">Principais destaques</h3>
              <p className="mb-3 mt-1 text-sm text-[var(--dim)]">
                {searchInfo?.mode === "destino" || searchInfo?.mode === "hotel" || searchInfo?.mode === "ficha"
                  ? `O que você procurou primeiro, e os destaques de ${searchInfo.scopeLabel} para comparar. Nada de outros estados misturados aqui.`
                  : searchInfo?.mode === "localidade"
                    ? `Alternativas da base perto de ${searchInfo.focusPlace?.label ?? "lá"}, da mais viável para a menos viável. O seu destino continua sendo ${searchInfo.focusPlace?.label ?? "o que você pediu"} — estas opções são só para comparar.`
                    : "Os destinos mais viáveis para esta viagem. O restante fica guardado, em abas por estado."}
              </p>
              <div className="space-y-3">{highlightResults.map(renderDestinationRow)}</div>
              {hiddenCount > 0 && (
                <div className="mt-4 rounded-[var(--radius)] border border-[var(--accent)] bg-[#0B1D33] p-4">
                  <h4 className="font-display text-lg font-semibold text-[var(--accent-2)]">Explore outros destinos</h4>
                  <p className="mb-3 mt-1 text-sm text-[var(--dim)]">
                    Todos os destinos do catálogo, por estado e por país, para comparar e pesquisar outro destino.
                  </p>
                  <GhostButton onClick={() => setShowAllOptions(true)} aria-expanded={false}>
                    Ver todas as opções ({orderedResults?.length ?? 0} destinos — Brasil em abas por estado, Internacional por país)
                  </GhostButton>
                </div>
              )}
            </div>
          ) : (
            <div className="mt-6 rounded-[var(--radius)] border border-[var(--accent)] bg-[#0B1D33] p-4">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-display text-xl font-semibold text-[var(--accent-2)]">Explore outros destinos</h3>
                <GhostButton onClick={() => setShowAllOptions(false)} aria-expanded={true}>
                  Fechar ✕
                </GhostButton>
              </div>
              <p className="mb-2 text-sm text-[var(--dim)]">
                Duas áreas: no <strong className="text-[var(--text)]">Brasil</strong>, os destinos se agrupam por estado; no{" "}
                <strong className="text-[var(--text)]">Internacional</strong>, por país. Toque numa área e num grupo para abrir.
                Cada grupo vira uma aba, na ordem da melhor Nota AXIS dele nesta pesquisa
                {mainGroup
                  ? `; o grupo do destino em destaque — ${mainGroup} — vem primeiro na área dele`
                  : ""}
                . Você abre uma aba de cada vez — nada de uma fila única com tudo.
              </p>
              {/* Mesmo ajuste do painel inicial (14/12/2026): lista em
                  área de rolagem própria com altura máxima, cabeçalho e
                  "Fechar ✕" sempre visíveis e outro fechar no fim. */}
              <div className="max-h-[62vh] overflow-y-auto pr-1">
              <div className="mb-4 flex gap-2" role="group" aria-label="Área do catálogo">
                {(
                  [
                    ["brasil", "Brasil"],
                    ["internacional", "Internacional"],
                  ] as const
                ).map(([id, label]) => {
                  const count = (orderedResults ?? []).filter((r) => areaOf(r) === id).length;
                  return (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={areaTab === id}
                      onClick={() => setAreaTab(id)}
                      className={`rounded-full px-4 py-2 text-sm font-semibold ${areaTab === id ? "bg-[var(--accent)] text-[var(--on-accent)]" : "border border-[var(--border)] bg-[var(--surface)] text-[var(--text)]"}`}
                    >
                      {label} · {count} {count === 1 ? "destino" : "destinos"}
                    </button>
                  );
                })}
              </div>
              <p className="mb-4 text-sm text-[var(--dim)]">
                {areaTab === "brasil" ? (
                  <>
                    Uma aba por estado: a primeira é {firstGroupOfArea}
                    {firstGroupIsVerdictGroup
                      ? searchInfo?.mode === "destino" || searchInfo?.mode === "hotel"
                        ? ", onde fica o que você procurou"
                        : ", onde fica o destino mais viável"
                      : ""}
                    ; as seguintes são os outros estados, na ordem da melhor Nota AXIS de cada um nesta pesquisa. Toque numa aba para ver só os destinos daquele estado — e, dentro dela, toque no nome de um destino para ver as fotos dele, ou em “Ver hospedagens” para consultar as pousadas e hotéis dele.
                  </>
                ) : (
                  <>
                    Uma aba por país: a primeira é {firstGroupOfArea}
                    {firstGroupIsVerdictGroup
                      ? searchInfo?.mode === "destino" || searchInfo?.mode === "hotel"
                        ? ", onde fica o que você procurou"
                        : ", onde fica o destino mais viável"
                      : ""}
                    ; os preços das fichas internacionais aparecem na moeda publicada (US$, ARS), sem conversão. Toque numa aba para ver só os destinos daquele país.
                  </>
                )}
              </p>
              <div role="tablist" aria-label={areaTab === "brasil" ? "Destinos por estado ou região" : "Destinos por país"} className="flex flex-wrap gap-2">
                {groupedResults.map(([label, items]) => {
                  const active = label === activeTabLabel;
                  return (
                    <button
                      key={label}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-label={`Ver os destinos de ${label}`}
                      onClick={() => setActiveGroup(label)}
                      className={`rounded-full px-4 py-2 text-sm font-semibold ${active ? "bg-[var(--accent)] text-[var(--on-accent)]" : "border border-[var(--border)] bg-[var(--surface)] text-[var(--text)]"}`}
                    >
                      {label} · {items.length} {items.length === 1 ? "destino" : "destinos"} · melhor nota de viagem {fmtNota10(groupBestScore(items) * 10)}
                    </button>
                  );
                })}
              </div>
              {groupedResults
                .filter(([label]) => label === activeTabLabel)
                .map(([label, items]) => (
                  <section
                    key={label}
                    role="tabpanel"
                    aria-label={`Destinos de ${label}`}
                    className="mt-4 rounded-[var(--radius)] border border-[var(--border)] p-3"
                  >
                    <h4 className="font-display text-lg font-semibold text-[var(--accent-2)]">{label}</h4>
                    <p className="mb-3 mt-1 text-sm text-[var(--dim)]">
                      {items.length} {items.length === 1 ? "destino" : "destinos"}, do melhor para o menos viável nesta viagem. Toque no nome ou na foto de um destino para abrir as fotos reais dele — ou em “Pesquisar este destino” para colocá-lo na caixa de pesquisa, lá em cima, e pesquisar a sua viagem para ele.
                    </p>
                    <div className="space-y-3">{items.map(renderDestinationRow)}</div>
                  </section>
                ))}
              <div className="mt-4 text-center">
                <GhostButton onClick={() => setShowAllOptions(false)}>Fechar ✕</GhostButton>
              </div>
              </div>
            </div>
          )}
          <p className="mt-4 text-xs text-[var(--dim)]">{SNAPSHOT_NOTE}</p>
          {/* Cartão dourado de cadastro no fim dos resultados (ordem do
              proprietário, 19/12/2026 — cadastro "precisa ficar
              visível"): só para quem está deslogado. */}
          {!client && (
            <SignupCtaCard
              title="Guarde esta viagem — crie o seu cadastro"
              text="Com a conta criada, as suas pesquisas e reservas ficam registradas e você entra de qualquer aparelho. E quem é cadastrado tem condições especiais nas reservas diretas com as casas."
              onSignup={onGoSignup}
            />
          )}
        </div>
      )}

      {selectedDest && !cityPage && (
        <div ref={hotelsRef} className="mt-10 scroll-mt-4">
          {/* Leque recolhido nos resultados (padrão de 14/12/2026): nasce
              só com o cabeçalho e a contagem; aberto, rola em área
              própria com Fechar no cabeçalho e no fim da lista. */}
          <CollapsibleListSection
            title={selected ? `Hospedagens em ${selected.name}` : "Hospedagens"}
            count={hotels.data ? hotels.data.hotels.length : undefined}
            defaultOpen={false}
            resetKey={selectedDest}
            hint="As hospedagens do destino, da melhor nota para a menor, com reserva direta na casa."
          >
            {selected && (
              <p className="mb-4 text-sm text-[var(--dim)]">
                {showPinnedEarly
                  ? `Demais opções de ${selected.name}, ranqueadas pela Nota AXIS — a casa que você procurou já apareceu em destaque acima. Reserva direta com a casa, sem passar por OTA.`
                  : pinHotelId !== null && selectedDest === searchInfo?.focusDestId
                    ? `Leque de ${selected.name} — a casa que você procurou vem primeiro; as demais seguem ranqueadas pela Nota AXIS. Reserva direta com a casa, sem passar por OTA.`
                    : `Leque de ${selected.name} — reserva direta com a casa, sem passar por OTA.`}
              </p>
            )}
            {hotels.isPending && <p className="text-sm text-[var(--dim)]">Carregando o leque…</p>}
            {hotels.error && <p className="text-sm text-[var(--bad)]">Não consegui carregar o leque agora. Tente de novo.</p>}
            {hotels.data && hotels.data.hotels.length > 0 && (
              <p className="mb-4 text-sm text-[var(--dim)]">
                A base curada da Axis Viaje tem <strong className="text-[var(--text)]">{hotels.data.hotels.length} {hotels.data.hotels.length === 1 ? "opção" : "opções"}</strong>
                {selected ? <> para {selected.name}</> : null}
                {showPinnedEarly
                  ? " — a casa que você procurou já veio em destaque acima; as demais estão no leque abaixo, ranqueadas pela Nota AXIS."
                  : " — todas estão no leque abaixo, ranqueadas pela Nota AXIS."}{" "}
                Achou pouco? Peça mais opções no quadro logo depois do leque: o pedido fica registrado e é ele que manda a equipe ampliar a base deste destino.
              </p>
            )}
            <div className="space-y-4">
              {lequeHotels.map((h) => (
                <HotelCard key={h.id} hotel={h} token={token} onGoNow={onGoNow} pinned={h.id === pinHotelId} destMedia={hotels.data?.destMedia} destName={hotels.data?.destName} />
              ))}
            </div>
            {hotels.data && hotels.data.hotels.length === 0 && (
              <p className="text-sm text-[var(--dim)]">Ainda não há hospedagens coletadas para este destino.</p>
            )}
            {showPinnedEarly && lequeHotels.length === 0 && (
              <p className="text-sm text-[var(--dim)]">Por enquanto, a casa em destaque acima é a única opção coletada para este destino.</p>
            )}
            {hotels.data && selectedDest && (
              <MoreOptionsRequest
                key={selectedDest}
                destId={selectedDest}
                destName={selected?.name ?? selectedDest}
                profile={searchedProfile}
                token={token}
              />
            )}
          </CollapsibleListSection>

          <ToursSection
            key={`tours-${selectedDest}`}
            destId={selectedDest}
            destName={selected?.name ?? selectedDest}
            ticketBand={ticketBand}
            token={token}
            onGoNow={onGoNow}
            defaultOpen={false}
            pinTourId={selectedDest === searchInfo?.focusDestId ? pinTourId : null}
            excludeId={showPinnedFichaEarly ? pinTourId : null}
          />
          <RestaurantsSection
            key={`rest-${selectedDest}`}
            destId={selectedDest}
            destName={selected?.name ?? selectedDest}
            ticketBand={ticketBand}
            setTicketBand={setTicketBand}
            token={token}
            onGoNow={onGoNow}
            defaultOpen={false}
            pinEstabId={selectedDest === searchInfo?.focusDestId ? pinEstabId : null}
            excludeId={showPinnedFichaEarly ? pinEstabId : null}
          />
          <ItinerarySection
            key={`itin-${selectedDest}-${searchedParams.nights}-${searchedParams.motivation}-${searchedParams.people}`}
            destId={selectedDest}
            destName={selected?.name ?? selectedDest}
            nights={searchedParams.nights}
            motivation={searchedParams.motivation}
            profile={searchedProfile}
            teto={searchedParams.tetoPessoa}
            initialPeople={searchedParams.people}
            hotels={hotels.data?.hotels ?? []}
            pinnedHotelId={pinHotelId}
            token={token}
            searchSummary={selected ? searchSummaryOf(selected) : null}
            printResult={selected}
            printFoodMode={searchedParams.foodMode}
            showSignupCta={!client}
            onSignupClick={onGoSignup}
          />
        </div>
      )}
    </section>
  );
}

// ---------------------------------------------------------------------------
// Apresentação em três notas (decisão do proprietário, 12/12/2026): todo
// destino mostra a Nota do Mercado — a reputação média das hospedagens, a
// avaliação de quem já foi —, a Nota do Destino — a nota do lugar, que não
// muda com a origem — e a Nota da Viagem — a desta pesquisa, com o caminho
// incluído. As três na escala de 0 a 10, uma casa decimal, em formato
// pt-BR ("8,4"). A Nota da Viagem continua sendo o iamx da pesquisa
// (0 a 1), aqui só reescalonada para a mesma régua das outras duas; o
// score 0–1 em si NÃO aparece nas telas públicas (fica na Área do
// Proprietário).

function fmtNota10(v: number): string {
  return v.toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
}

const NOTES_EXPLAINER =
  "A Nota do Mercado é a avaliação de quem já foi: hospedagens e atrações. A nossa Nota do Destino mede o lugar NA VOCAÇÃO dele — aquilo que ele faz de melhor (descanso, praia, cultura, gastronomia...) — lendo o tamanho da cidade e o movimento do jeito certo para essa vocação: o que é agito para descansar é oferta de programas para quem vai por cultura. A Nota da Viagem soma o caminho: não o tempo puro, mas a proporção entre o deslocamento e os dias de permanência — e, quando a permanência é curta para a viagem, ela recomenda o mínimo e o ideal de dias. O selo (aprovado, aprovado com reserva ou rejeitado) nasce da Nota do Destino: um lugar bom na vocação dele não é reprovado só por ficar longe. Com as três notas, você tem mais elementos para decidir o que pesa mais para você.";

function NotesLine({ result, className }: { result: TripResult; className?: string }) {
  // Nomes SEMPRE na forma completa aprovada (auditoria de UX,
  // 18/12/2026): "Nota do Mercado / Nota do Destino / Nota da Viagem" —
  // as formas curtas ("Mercado / Destino / Sua viagem") variavam entre
  // telas e confundiam. Valores e motivos não mudam.
  return (
    <p className={className ?? "text-sm"}>
      <span className="text-[var(--dim)]">Nota do Mercado </span>
      <strong className="text-[var(--accent-2)]">
        {result.notaMercado !== null ? fmtNota10(result.notaMercado) : "em coleta"}
      </strong>
      <span className="text-[var(--dim)]"> · Nota do Destino </span>
      <strong className="text-[var(--accent-2)]">
        {result.notaDestino !== null ? fmtNota10(result.notaDestino) : "em coleta"}
      </strong>
      <span className="text-[var(--dim)]"> · Nota da Viagem </span>
      <strong className="text-[var(--accent-2)]">{fmtNota10(result.iamx * 10)}</strong>
    </p>
  );
}


// Observação sazonal de clima (26/12/2026, decisão de Adelci): a nota NÃO
// muda — o efeito do mês aparece como observação ao lado dela, só quando
// |valor| ≥ 0,2, uma casa decimal, sempre "tende" e mês nomeado. É
// tendência histórica do mês (2015–2025), nunca promessa de um dia.
// Mês de referência = mês corrente, sem seletor de período.
const MESES_CLIMA = ["janeiro","fevereiro","março","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"];
function ClimaObs({ destId, notaDestino, className }: { destId: string; notaDestino?: number | null; className?: string }) {
  const serie = CLIMA_SAZONAL[destId];
  const mes = new Date().getMonth();
  const v = serie?.[mes];
  const relevante = v !== undefined && Math.abs(v) >= 0.2;
  // Área do tempo (26/12/2026): a observação sazonal entra no mesmo
  // portão da caixa "Clima e maré" do Radar — cadastrado livre, visitante
  // vê uma vez e depois encontra o convite ao cadastro gratuito. Só o
  // primeiro cartão da tela mostra o convite; os demais somem em silêncio
  // para não repetir o mesmo convite cartão a cartão. A pesquisa e o
  // resto do cartão não mudam nada.
  const acesso = useTempoAcesso(relevante);
  const visitante = useEhVisitanteTempo() === true;
  const mostraConvite = useReivindicaConvite(relevante && visitante);
  if (!relevante || acesso === "aguardando") return null;
  if (acesso === "convite") return mostraConvite ? <TempoConviteLinha /> : null;
  const mag = Math.abs(v).toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  return (
    <>
      <p className={className ?? "mt-1 text-xs text-[var(--dim)]"}>
        {notaDestino != null ? <>Nota do Destino {fmtNota10(notaDestino)} · em {MESES_CLIMA[mes]}, pelo clima, tende a render como {fmtNota10(notaDestino + v)} ({v > 0 ? "+" : "−"}{mag}); a nota não muda (tendência histórica, 2015–2025).</> : <>Em {MESES_CLIMA[mes]}, o clima tende a {v > 0 ? "somar" : "tirar"} ~{mag} da Nota do Destino; a nota não muda (tendência histórica, 2015–2025).</>}
      </p>
      {mostraConvite ? <TempoConviteLinha suave /> : null}
    </>
  );
}

// ---------------------------------------------------------------------------
// Sinal de orçamento (13/12/2026): o chip que anda INSEPARÁVEL do selo no
// modo orçamento. Desde que o orçamento saiu da nota, é ele quem diz se a
// viagem cabe no teto — um APROVADO nunca aparece sem ele ao lado. No modo
// destino o servidor devolve budgetSignal null e não há chip: quem manda
// é o total discriminado ("Você precisa de R$ X").
function BudgetChip({ result }: { result: TripResult }) {
  const signal = result.budgetSignal;
  if (!signal) return null;
  const label =
    signal === "acima"
      ? `Acima do teto em ${fmtBRL(result.budgetOverBy ?? 0)}`
      : signal === "limite"
        ? "No limite do teto"
        : "Cabe com folga";
  const color = signal === "acima" ? "var(--bad)" : signal === "limite" ? "var(--warn)" : "var(--ok)";
  return (
    <span
      className="inline-block rounded-full px-3 py-1 text-xs font-bold tracking-wide"
      style={{ color, border: `1.5px solid ${color}` }}
    >
      {label}
    </span>
  );
}

// Total discriminado da viagem (modelo definitivo de totais,
// 13/12/2026): as parcelas exibidas são as DO GRUPO — o que de fato se
// paga: deslocamento (o carro entra uma vez; o voo, por todas as
// passagens), hospedagem (mediana da categoria escolhida × diárias ×
// 1 quarto), alimentação de todos, UM passeio (o destaque do destino,
// nomeado na linha) e taxas de todos. Os totais fecham com o total do
// grupo e o por-pessoa. Correção de 13/12/2026 (relato do Adelci): as
// linhas eram a fatia POR PESSOA e a hospedagem de Maceió (5 noites,
// Conforto) lia "R$ 845" — metade de um quarto de R$ 1.690 —
// induzindo o planejamento ao erro. Parcela sem preço publicado fica
// "sob consulta — fora do total", nunca inventada.
function CostBreakdown({
  result,
  foodMode,
  className,
}: {
  result: TripResult;
  foodMode: "restaurantes" | "lanches";
  className?: string;
}) {
  const line = (label: string, value: string, strong = false) => (
    <div className="flex items-baseline justify-between gap-4">
      <span className="text-[var(--dim)]">{label}</span>
      <span className={strong ? "font-display text-base font-bold text-[var(--accent-2)]" : "font-medium"}>{value}</span>
    </div>
  );
  return (
    <div className={`space-y-1.5 text-sm ${className ?? ""}`}>
      {line(
        result.mode === "voo" ? "Voo" : "Deslocamento",
        result.mode === "voo"
          ? "preço oficial no bloco Voos — fora do total"
          : fmtBRL(result.transpGrupo),
      )}
      {line(
        "Hospedagem",
        result.hospInfo === "sob-consulta" ? "sob consulta — fora do total" : fmtBRL(result.hospGrupo),
      )}
      {line(
        foodMode === "lanches" ? "Alimentação: lanches e padaria (estimativa)" : "Alimentação (restaurantes)",
        fmtBRL(result.alimGrupo),
      )}
      {line(
        result.passeiosInfo === "incluidos" && result.passeiosNome
          ? `Passeio incluído: ${result.passeiosNome}`
          : "Passeios",
        result.passeiosInfo === "incluidos"
          ? result.passeiosGrupo === 0
            ? "grátis"
            : fmtBRL(result.passeiosGrupo)
          : result.passeiosInfo === "nao-incluidos"
            ? "não incluídos"
            : "sob consulta — fora do total",
      )}
      {line("Taxas do destino", fmtBRL(result.taxasGrupo))}
      <div className="border-t border-[var(--border)] pt-1.5">
        {line(
          result.people > 1 ? `Total estimado para ${result.people} pessoas` : "Total estimado",
          fmtBRL(result.custoGrupo),
          true,
        )}
      </div>
      {result.people > 1 && line("Total estimado por pessoa", fmtBRL(result.custo), true)}
      {result.hospGrupoAviso && (
        <p className="pt-1 text-xs leading-relaxed text-[var(--dim)]">
          A hospedagem foi calculada para 2 pessoas (1 quarto). Viajando em {result.people} pessoas, confirme o
          valor da hospedagem de todo o grupo direto com o hotel: quartos triplos ou quádruplos podem sair mais
          baratos do que dois quartos duplos.
        </p>
      )}
      <ReferenceValuesNotice className="pt-1" />
      {result.hotelNightAlta != null && (
        <HighSeasonReferenceLine value={result.hotelNightAlta} note={result.hotelNightAltaNote} className="pt-1" />
      )}
    </div>
  );
}

// SEM linha de parcelas (correção do proprietário, 13/12/2026): a Axis
// Viaje não vende nem financia nada — cada parte da viagem é paga direto
// a cada estabelecimento, nas condições dele. O total aparece seco, sem
// nenhuma promessa de parcelamento.

// ---------------------------------------------------------------------------
// Eletropostos no caminho (pedido do proprietário, 12/12/2026): quando a
// viagem é de CARRO ELÉTRICO, a seção da viagem mostra os pontos de
// recarga ao longo do corredor da rota, para planejar as paradas. A
// lista vem da ação preguiçosa routeChargingStations (Google Places no
// servidor, amostrando a rota) — a seção só pede quando é exibida, e
// qualquer falha degrada para a linha honesta de "nenhum encontrado":
// a pesquisa e o cartão nunca dependem dela.

type EvOriginArgs = {
  originId: string | null;
  originLabel: string;
  originLat: number | null;
  originLon: number | null;
};

type EvStationsData = ApiResponse<typeof api, "routeChargingStations">;
type NearbyEvStationsData = ApiResponse<typeof api, "nearbyChargingStations">;

type EvConnectorView = { label: string; count: number | null; maxKw: number | null };

function fmtEvKm(km: number): string {
  return km.toLocaleString("pt-BR", { maximumFractionDigits: km < 10 ? 1 : 0 });
}

function evConnectorText(c: EvConnectorView): string {
  return `${c.count ? `${c.count} × ` : ""}${c.label}${c.maxKw ? ` (até ${c.maxKw.toLocaleString("pt-BR")} kW)` : ""}`;
}

/** Linha de uma estação de recarga — a MESMA nas duas listas de
 * eletropostos (a do caminho da rota e a de perto de você); muda só o
 * texto da distância, que chega pronto em `distanceText`. */
function EvStationRow({
  name,
  endereco,
  lat,
  lng,
  distanceText,
  connectors,
}: {
  name: string;
  endereco: string | null;
  lat: number;
  lng: number;
  distanceText: string;
  connectors: EvConnectorView[];
}) {
  return (
    <li className="text-sm">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <span className="font-medium">{name}</span>
        <span className="font-medium text-[var(--accent-2)]">{distanceText}</span>
      </div>
      {endereco && <p className="mt-0.5 text-[var(--dim)]">{endereco}</p>}
      {connectors.length > 0 && (
        <p className="mt-0.5 text-[var(--dim)]">{connectors.map(evConnectorText).join(" · ")}</p>
      )}
      <a
        className="mt-1.5 inline-flex items-center justify-center rounded-[10px] border border-[var(--accent)] px-3 py-1.5 text-xs font-semibold text-[var(--accent-2)]"
        href={`https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}&travelmode=driving`}
        target="_blank"
        rel="noreferrer"
        aria-label={`Guiar até ${name} no Google Maps`}
      >
        Guiar até lá
      </a>
    </li>
  );
}

const EV_LIMITS_TEXT =
  "Lista da base do Google, que pode estar incompleta — e o Google não informa se o carregador está livre ou funcionando agora. Confirme a parada no aplicativo da rede de recarga antes de sair.";

function ChargingStationsSection({
  origin,
  destLat,
  destLon,
}: {
  origin: EvOriginArgs;
  destLat: number;
  destLon: number;
}) {
  const [data, setData] = useState<EvStationsData | null>(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    let alive = true;
    setOpen(false);
    setData(null);
    api
      .routeChargingStations({ ...origin, destLat, destLon })
      .then((res) => {
        if (alive) setData(res);
      })
      .catch(() => {
        if (alive) setData({ aviso: null, routeKm: null, stations: [] });
      });
    return () => {
      alive = false;
    };
  }, [origin, destLat, destLon]);

  const stationCount = data?.stations.length;

  return (
    <div className="mt-4 overflow-hidden rounded-[10px] border border-[var(--border)] bg-[var(--surface-2)]">
      <div className="flex flex-wrap items-center gap-3 bg-[var(--accent)] px-4 py-3">
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          className="flex min-w-0 flex-1 items-center justify-between gap-3 text-left text-sm font-semibold text-[var(--on-accent)]"
        >
          <span>
            ⚡ Eletropostos no caminho ({stationCount ?? "…"}){open ? "" : " — toque para ver"}
          </span>
          <ToggleChevron open={open} onGold />
        </button>
        {open && (
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-expanded={true}
            className="btn-like inline-flex items-center justify-center gap-2 rounded-[10px] border border-[var(--on-accent)] bg-transparent px-4 py-2.5 font-medium text-[var(--on-accent)] transition-opacity"
          >
            Fechar ✕
          </button>
        )}
      </div>
      {!open && (
        <p className="px-4 py-3 text-sm text-[var(--dim)]">
          Postos de recarga para carro elétrico perto de você, no caminho ou num endereço.
        </p>
      )}
      {open && (
        <div className="max-h-[62vh] overflow-y-auto px-4 py-3">
          {data === null ? (
            <p className="text-sm text-[var(--dim)]">Procurando eletropostos no caminho…</p>
          ) : data.aviso ? (
            <p className="text-sm text-[var(--dim)]">{data.aviso}</p>
          ) : data.stations.length === 0 ? (
            <p className="text-sm text-[var(--dim)]">
              Nenhum eletroposto encontrado neste corredor na base do Google. A cobertura pode estar incompleta:
              vale confirmar as paradas de recarga num aplicativo de rede de recarga antes de sair.
            </p>
          ) : (
            <>
              <ul className="space-y-3">
                {data.stations.map((s) => (
                  <EvStationRow
                    key={`${s.name}-${s.lat}-${s.lng}`}
                    name={s.name}
                    endereco={s.endereco}
                    lat={s.lat}
                    lng={s.lng}
                    distanceText={`a ~${fmtEvKm(s.kmFromOrigin)} km da origem`}
                    connectors={s.connectors}
                  />
                ))}
              </ul>
              <p className="mt-3 text-xs leading-relaxed text-[var(--dim)]">{EV_LIMITS_TEXT}</p>
            </>
          )}
          <div className="mt-4 text-center">
            <GhostButton onClick={() => setOpen(false)}>Fechar ✕</GhostButton>
          </div>
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Eletropostos perto de você (pedido do proprietário, 13/12/2026): no
// "Ir agora", a pessoa busca os postos de recarga ao redor da posição
// atual do GPS — mesmo no centro da cidade, sem viagem nenhuma. A lista
// vem da ação preguiçosa nearbyChargingStations (Google Places no
// servidor, raio urbano de ~10 km) e usa as mesmas linhas de estação da
// seção do caminho; qualquer falha degrada para a linha honesta de
// "nenhum encontrado" — o Ir agora nunca depende dela.
//
// Origem digitável (pedido do proprietário, 13/12/2026): a busca também
// pode girar em torno de um ENDEREÇO digitado no campo "Perto de
// onde?" — a pessoa está em Touros, mas quer os eletropostos de Natal
// perto de um endereço, sem estar lá. Nesse modo a referência exibida
// é o endereço resolvido pelo servidor (que ecoa em `center`) e as
// distâncias são "deste endereço", nunca "de você".

type EvNearbyTarget =
  | { kind: "gps"; lat: number; lon: number }
  | { kind: "texto"; text: string };

function NearbyChargingStationsSection({ target }: { target: EvNearbyTarget }) {
  const [data, setData] = useState<NearbyEvStationsData | null>(null);
  // Recolhível como a seção-irmã do caminho (padrão de 14/12/2026 —
  // toda lista pode recuar): nasce fechada, só com o título e a
  // contagem; cada nova busca (novo alvo) volta a nascer fechada.
  const [open, setOpen] = useState(false);
  const requestKey =
    target.kind === "gps" ? `gps:${target.lat},${target.lon}` : `texto:${target.text}`;
  useEffect(() => {
    let alive = true;
    setOpen(false);
    setData(null);
    const promise =
      target.kind === "gps"
        ? api.nearbyChargingStations({ lat: target.lat, lon: target.lon, originText: null })
        : api.nearbyChargingStations({ lat: null, lon: null, originText: target.text });
    promise
      .then((res) => {
        if (alive) setData(res);
      })
      .catch(() => {
        if (alive) setData({ aviso: null, center: null, stations: [] });
      });
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [requestKey]);

  const isGps = target.kind === "gps";
  const refLabel =
    data?.center?.label ?? (target.kind === "texto" ? target.text : null);

  return (
    <div className="mt-4 rounded-[10px] border border-[var(--border)] bg-[var(--surface-2)] px-4 py-3">
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          className="flex min-w-0 flex-1 items-center justify-between gap-3 text-left"
        >
          <span className="text-xs font-semibold tracking-wide text-[var(--dim)]">
            {isGps ? "ELETROPOSTOS PERTO DE VOCÊ" : "ELETROPOSTOS PERTO DESTE ENDEREÇO"} ({data ? data.stations.length : "…"}){open ? "" : " — toque para ver"}
          </span>
          <ToggleChevron open={open} />
        </button>
        {open && (
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-expanded={true}
            className="btn-like inline-flex items-center justify-center rounded-[8px] border border-[var(--border)] px-3 py-1.5 text-xs font-medium"
          >
            Fechar ✕
          </button>
        )}
      </div>
      {!open && (
        <p className="mt-2 text-sm text-[var(--dim)]">
          Postos de recarga para carro elétrico perto de você, no caminho ou num endereço.
        </p>
      )}
      {open && (
        <div className="mt-3 max-h-[62vh] overflow-y-auto pr-1">
          {!isGps && refLabel && (
            <p className="mb-2 text-sm text-[var(--dim)]">
              Perto de: <strong className="text-[var(--text)]">{refLabel}</strong>
            </p>
          )}
          {data === null ? (
        <p className="text-sm text-[var(--dim)]">
          {isGps
            ? "Procurando eletropostos perto de você…"
            : "Procurando eletropostos perto deste endereço…"}
        </p>
      ) : data.aviso ? (
        <p className="text-sm text-[var(--dim)]">{data.aviso}</p>
      ) : data.stations.length === 0 ? (
        <p className="text-sm text-[var(--dim)]">
          {isGps
            ? "Nenhum eletroposto encontrado por perto na base do Google. A cobertura pode estar incompleta: vale procurar os postos de recarga num aplicativo de rede de recarga."
            : "Nenhum eletroposto encontrado perto deste endereço na base do Google. A cobertura pode estar incompleta: vale procurar os postos de recarga num aplicativo de rede de recarga."}
        </p>
      ) : (
        <>
          <ul className="space-y-3">
            {data.stations.map((s) => (
              <EvStationRow
                key={`${s.name}-${s.lat}-${s.lng}`}
                name={s.name}
                endereco={s.endereco}
                lat={s.lat}
                lng={s.lng}
                distanceText={
                  isGps
                    ? `a ~${fmtEvKm(s.kmFromYou)} km de você`
                    : `a ~${fmtEvKm(s.kmFromYou)} km deste endereço`
                }
                connectors={s.connectors}
              />
            ))}
          </ul>
          <p className="mt-3 text-xs leading-relaxed text-[var(--dim)]">{EV_LIMITS_TEXT}</p>
          </>
          )}
          <div className="mt-4 text-center">
            <GhostButton onClick={() => setOpen(false)}>Fechar ✕</GhostButton>
          </div>
        </div>
      )}
    </div>
  );
}

// Bloco "Voos" (decisão de Adelci, 24/12/2026): voos oficiais via
// Duffel, consulta sob demanda no servidor (searchFlights, com cache e
// teto diário). Nada de preço estimado: sem chave Duffel configurada,
// o bloco mostra "voos oficiais em ativação", sem preço nenhum, e
// oferece os links interinos de busca preenchida (companhias no site
// oficial; comparador/agência só referência — aprovado em 25/12/2026).
// As datas vivem só dentro do bloco, pré-preenchidas a
// +30 dias com as diárias da pesquisa; o total da pesquisa não muda
// com elas. A compra é encaminhada ao site oficial da companhia.
// O mesmo bloco serve ao destino pesquisado (FlightsSection, aeroportos
// resolvidos por proximidade) e à entrada "Voos" da tela inicial
// (HomeFlightsSection, aeroportos escolhidos pela pessoa) — uma regra
// só, sem preço inventado em nenhuma das duas portas.
function useFlightDates(nights: number) {
  const isoPlus = (days: number) => {
    const d = new Date();
    d.setDate(d.getDate() + days);
    return d.toISOString().slice(0, 10);
  };
  const [depart, setDepart] = useState(() => isoPlus(30));
  const [ret, setRet] = useState(() => isoPlus(30 + Math.max(1, nights)));
  return { depart, setDepart, ret, setRet };
}

function FlightsSection({
  result,
  origin,
  nights,
  people,
}: {
  result: TripResult;
  origin: EvOriginArgs | null;
  nights: number;
  people: number;
}) {
  const dates = useFlightDates(nights);
  if (!origin || origin.originLat === null || origin.originLon === null) return null;
  const from = nearestFlightAirport(origin.originLat, origin.originLon);
  const to = nearestFlightAirport(result.lat, result.lon);
  if (from.airport.iata === to.airport.iata) return null;
  return (
    <FlightsOfficialSearch
      fromAirport={from.airport}
      toAirport={to.airport}
      people={people}
      dates={dates}
      arrivalNote={
        to.km > 40
          ? `o aeroporto de chegada fica a cerca de ${to.km} km de ${result.name}`
          : null
      }
    />
  );
}

// Entrada "Voos" da tela inicial (aprovada por Adelci, 25/12/2026):
// a pessoa escolhe os aeroportos, as datas e os passageiros sem antes
// pesquisar um destino. A consulta é a mesma do bloco de cada destino
// (searchFlights no servidor): enquanto a fonte oficial não liga, a
// resposta é "voos oficiais em ativação", sem preço nenhum — nunca
// estimativa; os links interinos de busca preenchida ficam no bloco.
function HomeFlightsSection({ onClose }: { onClose: () => void }) {
  const airports = [...FLIGHT_AIRPORTS].sort((a, b) => a.city.localeCompare(b.city, "pt-BR"));
  const [fromIata, setFromIata] = useState("FOR");
  const [toIata, setToIata] = useState("NAT");
  const [people, setPeople] = useState(2);
  // Datas próprias da pesquisa standalone: trocar aeroporto ou
  // passageiros não apaga as datas já escolhidas (só limpa o
  // resultado anterior, via key do bloco de consulta).
  const dates = useFlightDates(4);
  const fromAirport = airports.find((a) => a.iata === fromIata) ?? airports[0]!;
  const toAirport = airports.find((a) => a.iata === toIata) ?? airports[1]!;
  const swap = () => {
    setFromIata(toIata);
    setToIata(fromIata);
  };
  const airportOptions = airports.map((a) => (
    <option key={a.iata} value={a.iata}>
      {a.city} ({a.iata})
    </option>
  ));
  return (
    <section
      aria-label="Pesquisa de voos oficiais"
      className="mb-10 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-5"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <SectionTitle sub="Preço real da companhia, consultado na hora — nada de estimativa. A compra é direto no site oficial dela, sem intermediário.">
          Voos oficiais
        </SectionTitle>
        <GhostButton onClick={onClose}>Fechar ✕</GhostButton>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_auto_1fr]">
        <Field label="De onde">
          <select
            className={inputCls}
            value={fromIata}
            onChange={(e) => setFromIata(e.target.value)}
            aria-label="Aeroporto de origem"
          >
            {airportOptions}
          </select>
        </Field>
        <div className="flex items-end justify-center pb-1">
          <GhostButton onClick={swap}>⇄ Trocar</GhostButton>
        </div>
        <Field label="Para onde">
          <select
            className={inputCls}
            value={toIata}
            onChange={(e) => setToIata(e.target.value)}
            aria-label="Aeroporto de destino"
          >
            {airportOptions}
          </select>
        </Field>
      </div>
      <div className="mt-3 max-w-44">
        <Field label="Passageiros">
          <select
            className={inputCls}
            value={people}
            onChange={(e) => setPeople(Number(e.target.value))}
            aria-label="Número de passageiros"
          >
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
              <option key={n} value={n}>
                {n} {n > 1 ? "passageiros" : "passageiro"}
              </option>
            ))}
          </select>
        </Field>
      </div>
      {fromIata === toIata ? (
        <p className="mt-4 text-sm text-[var(--dim)]">
          Escolha aeroportos diferentes para pesquisar a rota.
        </p>
      ) : (
        <FlightsOfficialSearch
          key={`${fromIata}-${toIata}-${people}`}
          fromAirport={fromAirport}
          toAirport={toAirport}
          people={people}
          dates={dates}
          arrivalNote={null}
        />
      )}
    </section>
  );
}

function FlightsOfficialSearch({
  fromAirport,
  toAirport,
  people,
  dates,
  arrivalNote,
}: {
  fromAirport: FlightAirport;
  toAirport: FlightAirport;
  people: number;
  dates: ReturnType<typeof useFlightDates>;
  arrivalNote: string | null;
}) {
  const { depart, setDepart, ret, setRet } = dates;
  const search = useMutation({
    mutationFn: () =>
      api.searchFlights({
        fromIata: fromAirport.iata,
        toIata: toAirport.iata,
        depart,
        ret: ret >= depart ? ret : depart,
        adults: people,
      }),
  });
  const data = search.data;
  const fmtHora = (iso: string) =>
    new Date(iso).toLocaleString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  const stopsTxt = (n: number) => (n === 0 ? "direto" : n === 1 ? "1 escala" : `${n} escalas`);
  return (
    <section
      aria-label={`Voos de ${fromAirport.city} para ${toAirport.city}`}
      className="mt-4 rounded-[10px] border border-[var(--accent)] bg-[var(--surface-2)] px-4 py-3"
    >
      <p className="text-xs font-semibold tracking-wide text-[var(--accent-2)]">VOOS OFICIAIS · PREÇO REAL DA COMPANHIA</p>
      <p className="mt-1 text-sm">
        De <strong>{fromAirport.city} ({fromAirport.iata})</strong> para{" "}
        <strong>{toAirport.city} ({toAirport.iata})</strong>
        {arrivalNote ? <> — {arrivalNote}</> : null}.
        Preço real da companhia, consultado na hora:
      </p>
      <div className="mt-3 flex flex-wrap items-end gap-3">
        <label className="text-sm">
          <span className="mb-1 block text-xs font-semibold text-[var(--dim)]">Ida</span>
          <input type="date" className={inputCls} value={depart} onChange={(e) => setDepart(e.target.value)} />
        </label>
        <label className="text-sm">
          <span className="mb-1 block text-xs font-semibold text-[var(--dim)]">Volta</span>
          <input type="date" className={inputCls} value={ret} min={depart} onChange={(e) => setRet(e.target.value)} />
        </label>
        <span className="pb-2 text-sm text-[var(--dim)]">
          {people} {people > 1 ? "passageiros" : "passageiro"}
        </span>
        <GoldButton disabled={search.isPending} onClick={() => search.mutate()}>
          {search.isPending ? "Consultando as companhias…" : "Ver voos oficiais"}
        </GoldButton>
      </div>
      {search.isError && (
        <p className="mt-2 text-sm text-[var(--dim)]">
          Não foi possível consultar agora. Tente de novo em alguns minutos.
        </p>
      )}
      {data?.status === "ativacao" && (
        <p className="mt-2 text-sm">
          <strong>Voos oficiais em ativação.</strong> Estamos ligando a consulta direta às companhias —
          em breve apresentaremos aqui as melhores condições, com o preço real consultado na hora,
          sem estimativa. Enquanto isso, pesquise pelos links abaixo: o preço aparece lá.
        </p>
      )}
      {/* Interino aprovado por Adelci (25/12/2026): links de busca
          preenchida das companhias e de comparador/agência como
          referência, enquanto a fonte oficial não liga. Nenhum preço
          no app; compra sempre orientada ao site oficial. */}
      {data?.status !== "ok" && (
        <div className="mt-3">
          <p className="text-sm font-semibold">Pesquisar agora</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {flightSearchLinks(fromAirport.iata, toAirport.iata, depart, ret, people).map((l) => (
              <a
                key={l.label}
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-sm font-semibold text-[var(--accent-2)] underline-offset-2 hover:border-[var(--accent)] hover:underline"
              >
                {l.label} ↗
              </a>
            ))}
          </div>
          <p className="mt-2 text-xs text-[var(--dim)]">
            Busca já preenchida com a rota, as datas e os passageiros (na GOL, preencha no site
            dela). Comparador e agência são só referência de preço — para comprar, prefira o site
            oficial da companhia. Em breve, as melhores condições aparecem aqui no app.
          </p>
        </div>
      )}
      {data?.status === "vazio" && (
        <p className="mt-2 text-sm">Nenhum voo encontrado para essas datas. Experimente outras datas.</p>
      )}
      {data?.status === "limite" && (
        <p className="mt-2 text-sm">
          As consultas de voo de hoje se esgotaram. Tente de novo amanhã.
        </p>
      )}
      {data?.status === "erro" && (
        <p className="mt-2 text-sm">A consulta às companhias falhou agora. Tente de novo em alguns minutos.</p>
      )}
      {data?.status === "ok" && (
        <div className="mt-3 space-y-2">
          {data.offers.map((o) => (
            <div
              key={`${o.tag}-${o.airlineIata}-${o.outDepart}`}
              className="flex flex-wrap items-center justify-between gap-3 rounded-[10px] border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm"
            >
              <div>
                <p>
                  <strong>{o.tag}</strong> · {o.airline}
                </p>
                <p className="text-[var(--dim)]">
                  Ida {fmtHora(o.outDepart)} → {fmtHora(o.outArrive)} ({stopsTxt(o.outStops)}) · Volta{" "}
                  {fmtHora(o.backDepart)} → {fmtHora(o.backArrive)} ({stopsTxt(o.backStops)})
                </p>
              </div>
              <div className="text-right">
                <p className="font-display text-lg font-bold text-[var(--accent-2)]">
                  {o.currency === "BRL" ? fmtBRL(o.price) : `${o.currency} ${o.price.toFixed(2)}`}
                </p>
                {o.buyUrl && (
                  <a
                    href={o.buyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[var(--accent-2)] underline underline-offset-2"
                  >
                    Comprar no site oficial da {o.airline}
                  </a>
                )}
              </div>
            </div>
          ))}
          {data.consultedAt && (
            <p className="text-xs text-[var(--dim)]">
              Preços oficiais consultados em {fmtHora(data.consultedAt)}, para {people}{" "}
              {people > 1 ? "passageiros" : "passageiro"}, ida e volta. Confira bagagem e regras da tarifa
              no site da companhia antes de fechar — a compra é direto com ela, sem intermediário.
            </p>
          )}
        </div>
      )}
    </section>
  );
}

function VerdictCard({
  result,
  avaliadoLabel,
  kicker,
  chosen,
  chosenLabel,
  onOpenCity,
  searchMode,
  foodMode,
  evOrigin,
  nights,
  people,
}: {
  result: TripResult;
  // Rótulo da motivação avaliada, resolvido por quem monta o cartão do
  // veredito (ver verdictAvaliadoLabel): o avaliadoLabel do resultado só
  // vem quando a avaliação difere da intenção digitada; a prop garante
  // o chip também no caso comum, em que o destino pedido foi avaliado
  // na motivação escolhida (a vocação dele). Sem a prop, vale o campo
  // do resultado, como antes.
  avaliadoLabel?: string | null;
  kicker: string;
  chosen?: boolean;
  chosenLabel?: string | null;
  onOpenCity: () => void;
  searchMode: "orcamento" | "destino";
  foodMode: "restaurantes" | "lanches";
  evOrigin: EvOriginArgs | null;
  nights: number;
  people: number;
}) {
  const avaliadoChip = avaliadoLabel !== undefined ? avaliadoLabel : result.avaliadoLabel;
  const img = result.img ? IMAGES[result.img] : undefined;
  return (
    <article
      onClick={(e) => { if (cardClickOpens(e)) onOpenCity(); }}
      className="cursor-pointer overflow-hidden rounded-[var(--radius)] border border-[var(--accent)] bg-[var(--surface)]"
    >
      {img && (
        <button
          type="button"
          onClick={onOpenCity}
          aria-label={`Abrir a página de ${result.name} — fotos da cidade, hospedagem, restaurantes e passeios`}
          className="block w-full"
        >
          <img src={img} alt={result.alt ?? ""} className="h-44 w-full object-cover sm:h-56" />
        </button>
      )}
      <div className="p-5">
        <p className="text-xs font-semibold tracking-wide text-[var(--accent-2)]">{kicker}</p>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
          <h3 className="font-display text-3xl font-bold">
            <button
              type="button"
              onClick={onOpenCity}
              aria-label={`Abrir a página de ${result.name}`}
              className="text-left underline decoration-[var(--accent)] decoration-2 underline-offset-4"
            >
              {result.name}
            </button>
          </h3>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          {result.status ? <StatusPill status={result.status} /> : null}
          {result.redirect ? (
            <span
              className="inline-block rounded-full px-3 py-1 text-xs font-bold tracking-wide"
              style={{ color: "var(--warn)", border: "1.5px solid var(--warn)" }}
            >
              FORA DA VOCAÇÃO — SEM SELO
            </span>
          ) : null}
          {avaliadoChip ? (
            <span className="rounded-full border border-[var(--border)] px-2 py-0.5 text-xs font-medium text-[var(--dim)]">
              Avaliado para {avaliadoChip}
            </span>
          ) : null}
          <BudgetChip result={result} />
          <span className="text-sm text-[var(--dim)]">{result.microLabel}</span>
          <span className="text-sm text-[var(--dim)]">
            Custo estimado {fmtBRL(result.custo)}{result.people > 1 ? " por pessoa" : ""} · {result.mode === "voo" ? "de avião" : result.mode === "carro" ? "de carro" : "de carro elétrico"} · ~{result.tempo.toLocaleString("pt-BR")}h porta a porta
          </span>
        </div>
        <NotesLine result={result} className="mt-3 text-sm" />
        <ClimaObs destId={result.destId} notaDestino={result.notaDestino} />
        {result.redirect ? (
          <div className="mt-4 rounded-[10px] border border-[var(--warn)] bg-[var(--surface-2)] px-4 py-3 text-sm">
            <p className="mb-1 text-xs font-semibold tracking-wide text-[var(--warn)]">
              ESTE DESTINO NÃO É DESSA MOTIVAÇÃO
            </p>
            <p>{result.redirect.text}</p>
          </div>
        ) : null}
        {searchMode === "destino" ? (
          <div className="mt-4 rounded-[10px] border border-[var(--accent)] bg-[var(--surface-2)] px-4 py-3">
            <p className="text-sm">
              Você precisa de{" "}
              <strong className="font-display text-2xl font-bold text-[var(--accent-2)]">{fmtBRL(result.custo)}</strong>
              {result.people > 1 ? (
                <>
                  {" "}por pessoa ·{" "}
                  <strong className="font-display text-2xl font-bold text-[var(--accent-2)]">{fmtBRL(result.custoGrupo)}</strong>{" "}
                  para {result.people} pessoas
                </>
              ) : null}{" "}
              para esta viagem — é o total, discriminado:
            </p>
            <CostBreakdown result={result} foodMode={foodMode} className="mt-3" />
          </div>
        ) : (
          <div className="mt-4 rounded-[10px] border border-[var(--border)] bg-[var(--surface-2)] px-4 py-3">
            <p className="mb-2 text-xs font-semibold tracking-wide text-[var(--dim)]">
              {result.people > 1 ? `COMO O CUSTO SE DIVIDE — TOTAL PARA ${result.people} PESSOAS` : "COMO O CUSTO SE DIVIDE"}
            </p>
            <CostBreakdown result={result} foodMode={foodMode} />
          </div>
        )}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <GoldButton onClick={() => requestAxisPrint(curadoriaPrintPayload(result, foodMode, avaliadoChip))}>
            Imprimir / baixar PDF
          </GoldButton>
          <span className="text-xs text-[var(--dim)]">
            A curadoria completa desta viagem — notas, motivos e o total — num documento para salvar ou
            imprimir.
          </span>
        </div>
        {result.mode === "carro-eletrico" && evOrigin && (
          <ChargingStationsSection origin={evOrigin} destLat={result.lat} destLon={result.lon} />
        )}
        {chosen && !result.redirect && (
          <div className="mt-4 rounded-[10px] border border-[var(--accent)] bg-[var(--surface-2)] px-4 py-3 text-sm">
            {result.status === "APROVADO" ? (
              <p>
                Seu destino é <strong>{chosenLabel ?? result.name}</strong> mesmo — aprovado para esta viagem.
                Toque em “Abrir a página” para ver as fotos da cidade e as abas de hospedagem, restaurantes e passeios dela.
              </p>
            ) : result.status === "ALERTA" ? (
              <p>
                Seu destino é <strong>{chosenLabel ?? result.name}</strong> mesmo — aprovado com reservas. A
                decisão é sua: não escondemos nem trocamos o seu destino. Toque em “Abrir a página” para ver as
                fotos da cidade e as abas de hospedagem, restaurantes e passeios dele. As reservas são estas:
              </p>
            ) : (
              <p>
                Seu destino é <strong>{chosenLabel ?? result.name}</strong> mesmo — a decisão é sua: não
                escondemos nem trocamos o seu destino. Mas, pela régua da Axis Viaje, nesta avaliação ele fica{" "}
                <strong>REJEITADO</strong>. Toque em “Abrir a página” para ver as fotos da cidade e as abas de
                hospedagem, restaurantes e passeios dele. Os motivos são estes:
              </p>
            )}
          </div>
        )}
        <ul className="mt-4 space-y-2">
          {result.reasons.map((r) => (
            <li key={r.text} className="flex gap-2 text-sm">
              <span aria-hidden="true" style={{ color: r.kind === "negativo" ? "var(--bad)" : r.kind === "positivo" ? "var(--ok)" : "var(--dim)" }}>
                {r.kind === "negativo" ? "▼" : r.kind === "positivo" ? "▲" : "•"}
              </span>
              <span>{r.text}</span>
            </li>
          ))}
        </ul>
        <FlightsSection result={result} origin={evOrigin} nights={nights} people={people} />
        <div className="mt-4 flex flex-wrap gap-2">
          <GoldButton onClick={onOpenCity}>Abrir a página de {result.name}</GoldButton>
          <GhostButton onClick={onOpenCity}>Ver fotos, hospedagem, restaurantes e passeios</GhostButton>
          <AxisWhatsAppLink />
        </div>
        <p className="mt-2 text-xs text-[var(--dim)]">
          Dúvidas sobre esta viagem?{" "}
          {AXIS_WHATSAPP_RECEIVING
            ? "Fale com a equipe da Axis Viaje no WhatsApp — atendimento manual da nossa equipe."
            : `Fale com a equipe da Axis Viaje pelo e-mail ${AXIS_CONTACT_EMAIL} ou no Instagram @axisviaje — atendimento manual da nossa equipe.`}
        </p>
        <RideButtons destName={result.name} address={result.microLabel} lat={result.lat} lon={result.lon} />
      </div>
    </article>
  );
}

function DestinationRow({
  result,
  isBest,
  isFocus,
  isSelected,
  onShowHotels,
  onOpenCity,
  onPickDestination,
}: {
  result: TripResult;
  isBest: boolean;
  isFocus: boolean;
  isSelected: boolean;
  onShowHotels: () => void;
  onOpenCity: () => void;
  onPickDestination?: () => void;
}) {
  const img = result.img ? IMAGES[result.img] : undefined;
  // Nome e foto são a porta da PÁGINA DA CIDADE: tocar abre a página dela,
  // com a galeria de fotos reais e as abas Hospedagem / Restaurantes /
  // Passeios daquela cidade. "Ver hospedagens" abre a mesma página já na
  // aba Hospedagem.
  return (
    <div
      onClick={(e) => { if (cardClickOpens(e)) onOpenCity(); }}
      className={`cursor-pointer rounded-[var(--radius)] border bg-[var(--surface)] p-3 ${isSelected ? "border-[var(--accent)]" : "border-[var(--border)]"}`}
    >
      <div className="flex w-full items-start gap-4">
        {img && (
          <button
            type="button"
            onClick={onOpenCity}
            aria-label={`Abrir a página de ${result.name} — fotos da cidade, hospedagem, restaurantes e passeios`}
            className="shrink-0"
          >
            <img src={img} alt={result.alt ?? ""} className="h-16 w-20 rounded-[8px] object-cover" />
          </button>
        )}
        <div className="min-w-0 flex-1">
          <button
            type="button"
            onClick={onOpenCity}
            aria-label={`Abrir a página de ${result.name}`}
            className="w-full text-left"
          >
            <span className="flex flex-wrap items-center gap-2">
              <strong className="underline decoration-[var(--accent)] decoration-2 underline-offset-4">{result.name}</strong>
              {isFocus && <span className="rounded-full bg-[var(--accent)] px-2 py-0.5 text-xs font-bold text-[var(--on-accent)]">VOCÊ PEDIU</span>}
              {isBest && !result.redirect && <span className="rounded-full border border-[var(--accent)] px-2 py-0.5 text-xs font-bold text-[var(--accent-2)]">MAIS VIÁVEL</span>}
            </span>
            <span className="mt-0.5 block text-sm text-[var(--dim)]">
              {fmtBRL(result.custo)}{result.people > 1 ? " por pessoa" : ""} · {result.mode === "voo" ? "avião" : result.mode === "carro" ? "carro" : "elétrico"} · ~{result.tempo.toLocaleString("pt-BR")}h
              {result.carImpossible ? " · sem estrada viável: foi de avião" : ""}
            </span>
            <span className="mt-0.5 block text-xs font-medium text-[var(--accent-2)]">
              Toque no cartão para abrir a página da cidade — fotos, hospedagem, restaurantes, passeios e rota
            </span>
          </button>
        </div>
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-3">
        {result.status ? <StatusPill status={result.status} /> : null}
        {result.redirect ? (
          <span
            className="inline-block rounded-full px-3 py-1 text-xs font-bold tracking-wide"
            style={{ color: "var(--warn)", border: "1.5px solid var(--warn)" }}
          >
            FORA DA VOCAÇÃO — SEM SELO
          </span>
        ) : null}
        {result.avaliadoLabel ? (
          <span className="rounded-full border border-[var(--border)] px-2 py-0.5 text-xs font-medium text-[var(--dim)]">
            Avaliado para {result.avaliadoLabel}
          </span>
        ) : null}
        <BudgetChip result={result} />
      </div>
      <NotesLine result={result} className="mt-1.5 text-xs" />
      <ClimaObs destId={result.destId} notaDestino={result.notaDestino} />
      <div className="mt-2 flex flex-wrap gap-2">
        <GoldButton onClick={onOpenCity}>Abrir a página de {result.name}</GoldButton>
        <GhostButton onClick={onShowHotels}>Ver hospedagens de {result.name}</GhostButton>
        {onPickDestination ? (
          <GhostButton onClick={onPickDestination}>Pesquisar este destino</GhostButton>
        ) : null}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Página da cidade: o destino como página própria. Abre com a galeria de
// fotos reais verificadas da localidade (cidade, pontos turísticos e
// praias) e organiza tudo daquela cidade em abas — Hospedagem,
// Restaurantes, Passeios e Roteiro. Dentro de cada aba, a lista é só
// daquela cidade; tocar num estabelecimento abre o detalhe dele, com
// informações completas e fotos (ou o aviso de coleta pendente).

const CITY_TABS: { id: CityTab; label: string }[] = [
  { id: "geral", label: "Visão geral e fotos" },
  { id: "hospedagem", label: "Hospedagem" },
  { id: "restaurantes", label: "Restaurantes" },
  { id: "passeios", label: "Passeios" },
  { id: "roteiro", label: "Roteiro" },
];

// Filtro por faixa de diária da aba Hospedagem (pedido do Adelci,
// 12/12/2026): caixas clicáveis acima da lista. A faixa de cada casa é o
// campo `band` já exibido nos cartões (0 = Aconchego, 1 = Conforto,
// 2 = Premium, calculado no servidor a partir da diária publicada;
// band null = diária sob consulta, aparece só em "Todos").
const BAND_FILTERS: { id: number | null; label: string; detail: string | null }[] = [
  { id: null, label: "Todos", detail: null },
  { id: 0, label: "Aconchego", detail: "até R$ 250" },
  { id: 1, label: "Conforto", detail: "R$ 251 a R$ 600" },
  { id: 2, label: "Premium", detail: "acima de R$ 600" },
];

// Data de campo date (aaaa-mm-dd) → dd/mm/aaaa, por fatiamento — sem
// passar por Date, para fuso nenhum virar o dia.
function fmtDataCampo(iso: string): string {
  const [y, m, d] = iso.split("-");
  return y && m && d ? `${d}/${m}/${y}` : iso;
}

// Perfil de hospedagem do cliente (PROFILES: economica/intermediaria/
// premium) → faixa do filtro. Sem login ou sem perfil conhecido: null
// ("Todos").
function bandFromProfile(profile: string | null): number | null {
  if (profile === "economica") return 0;
  if (profile === "intermediaria") return 1;
  if (profile === "premium") return 2;
  return null;
}

function CityPage({
  result,
  isBest,
  token,
  clientProfile,
  initialTab,
  searchedProfile,
  searchedParams,
  pinHotelId,
  pinEstabId,
  pinTourId,
  onBack,
  onGoNow,
  showSignupCta,
  onGoSignup,
}: {
  result: TripResult;
  isBest: boolean;
  token: string | null;
  clientProfile: string | null;
  initialTab: CityTab;
  searchedProfile: string;
  searchedParams: {
    nights: number;
    motivation: string;
    teto: number;
    mode: "orcamento" | "destino";
    includeTours: boolean;
    foodMode: "restaurantes" | "lanches";
    people: number;
    tetoPessoa: number;
    origin: EvOriginArgs | null;
  };
  pinHotelId: number | null;
  pinEstabId: number | null;
  pinTourId: number | null;
  onBack: () => void;
  onGoNow: GoNow;
  // Repassados ao roteiro da página do destino: o cartão dourado de
  // cadastro no fim dele (mesma ordem de 19/12/2026). Opcionais — sem
  // eles, o roteiro da página fica como estava.
  showSignupCta?: boolean;
  onGoSignup?: () => void;
}) {
  // Quem chegou pela busca de uma ficha (18/12/2026) abre a página já
  // na aba da ficha — restaurantes ou passeios — com ela fixada em
  // destaque. Só vale para a abertura "geral": um toque explícito numa
  // aba (pelo cartão do destino) continua mandando. (A casa do modo
  // hotel não muda de aba: o comportamento dela é o de sempre.)
  const effectiveInitialTab: CityTab =
    initialTab === "geral"
      ? pinEstabId !== null
        ? "restaurantes"
        : pinTourId !== null
          ? "passeios"
          : initialTab
      : initialTab;
  const [tab, setTab] = useState<CityTab>(effectiveInitialTab);
  useEffect(() => {
    setTab(effectiveInitialTab);
  }, [result.destId, effectiveInitialTab]);
  const [ticketBand, setTicketBand] = useState(1);
  const hotels = useQuery({
    queryKey: ["hotels", result.destId, searchedProfile, pinHotelId],
    queryFn: () => api.listHotels({ destId: result.destId, profile: searchedProfile, pinHotelId }),
  });
  const hotelList = hotels.data?.hotels ?? [];
  // Filtro por faixa de diária: abre (e reabre, ao trocar de cidade/aba)
  // na faixa do perfil do cliente logado; sem login/perfil, em "Todos".
  const [bandFilter, setBandFilter] = useState<number | null>(() => bandFromProfile(clientProfile));
  useEffect(() => {
    setBandFilter(bandFromProfile(clientProfile));
  }, [result.destId, initialTab, clientProfile]);
  // ESCOLHAS MARCADAS (especificação de Adelci, 16/12/2026 23:49 +
  // 17/12/2026 00:01): seleção ÚNICA por tipo neste destino — um
  // hotel (com as datas de check-in/check-out do cartão dele), um
  // passeio e um restaurante. A troca de um marcado por outro pede
  // confirmação no próprio cartão (MarkChoiceControl, em ui.tsx) —
  // nunca é silenciosa. Trocar de destino zera as três marcações: a
  // escolha é do contexto desta página. Sem persistência no servidor:
  // as escolhas vivem nesta página e alimentam a aba Roteiro daqui.
  const [markedHotel, setMarkedHotel] = useState<MarkedHotelChoice | null>(null);
  const [markedTour, setMarkedTour] = useState<MarkedChoice | null>(null);
  const [markedRest, setMarkedRest] = useState<MarkedChoice | null>(null);
  useEffect(() => {
    setMarkedHotel(null);
    setMarkedTour(null);
    setMarkedRest(null);
  }, [result.destId]);
  const bandCounts = [0, 1, 2].map((b) => hotelList.filter((h) => h.band === b).length);
  const visibleHotels = bandFilter === null ? hotelList : hotelList.filter((h) => h.band === bandFilter);
  const img = result.img ? IMAGES[result.img] : undefined;
  // Vocação dupla (15/12/2026): a avaliação padrão desta página é a da
  // vocação principal; quando o destino tem co-vocação, o chip a nomeia
  // junto ("Avaliado para X + Y") e a caixa das notas mostra a nota
  // dela ao lado — sem selo próprio: o selo é só da principal.
  const avaliacaoPadrao =
    result.vocacao !== null && result.motivacaoAvaliada === result.vocacao.id;
  const avaliadoChip = result.avaliadoLabel
    ?? (avaliacaoPadrao && result.coVocacao && result.vocacao
      ? `${result.vocacao.label} + ${result.coVocacao.label}`
      : null);

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <GhostButton onClick={onBack}>← Voltar aos resultados</GhostButton>
        <span className="text-sm text-[var(--dim)]">Página da cidade</span>
      </div>

      <article className="overflow-hidden rounded-[var(--radius)] border border-[var(--accent)] bg-[var(--surface)]">
        {img && <img src={img} alt={result.alt ?? ""} className="h-52 w-full object-cover sm:h-64" />}
        <div className="p-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="font-display text-3xl font-bold">{result.name}</h2>
              <p className="mt-1 text-sm text-[var(--dim)]">{result.microLabel}</p>
            </div>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            {result.status ? <StatusPill status={result.status} /> : null}
            {result.redirect ? (
              <span
                className="inline-block rounded-full px-3 py-1 text-xs font-bold tracking-wide"
                style={{ color: "var(--warn)", border: "1.5px solid var(--warn)" }}
              >
                FORA DA VOCAÇÃO — SEM SELO
              </span>
            ) : null}
            {avaliadoChip ? (
              <span className="rounded-full border border-[var(--border)] px-2 py-0.5 text-xs font-medium text-[var(--dim)]">
                Avaliado para {avaliadoChip}
              </span>
            ) : null}
            <BudgetChip result={result} />
            {isBest && !result.redirect && <span className="rounded-full border border-[var(--accent)] px-2 py-0.5 text-xs font-bold text-[var(--accent-2)]">MAIS VIÁVEL</span>}
            <span className="text-sm text-[var(--dim)]">
              Custo estimado {fmtBRL(result.custo)}{result.people > 1 ? " por pessoa" : ""} · {result.mode === "voo" ? "de avião" : result.mode === "carro" ? "de carro" : "de carro elétrico"} · ~{result.tempo.toLocaleString("pt-BR")}h porta a porta
            </span>
          </div>
          {result.redirect ? (
            <div className="mt-4 rounded-[10px] border border-[var(--warn)] bg-[var(--surface-2)] px-4 py-3 text-sm">
              <p className="mb-1 text-xs font-semibold tracking-wide text-[var(--warn)]">
                ESTE DESTINO NÃO É DESSA MOTIVAÇÃO
              </p>
              <p>{result.redirect.text}</p>
            </div>
          ) : null}
          <div className="mt-4 rounded-[10px] border border-[var(--border)] bg-[var(--surface-2)] px-4 py-3">
            <p className="mb-2 text-xs font-semibold tracking-wide text-[var(--dim)]">
              {searchedParams.mode === "destino"
                ? result.people > 1
                  ? `VOCÊ PRECISA DE ${fmtBRL(result.custo)} POR PESSOA · ${fmtBRL(result.custoGrupo)} PARA ${result.people} PESSOAS — COMO O TOTAL SE DIVIDE`
                  : `VOCÊ PRECISA DE ${fmtBRL(result.custo)} — COMO O TOTAL SE DIVIDE`
                : result.people > 1
                  ? `COMO O CUSTO SE DIVIDE — TOTAL PARA ${result.people} PESSOAS`
                  : "COMO O CUSTO SE DIVIDE"}
            </p>
            <CostBreakdown result={result} foodMode={searchedParams.foodMode} />
          </div>
          {result.mode === "carro-eletrico" && searchedParams.origin && (
            <ChargingStationsSection origin={searchedParams.origin} destLat={result.lat} destLon={result.lon} />
          )}
          <div className="mt-4 rounded-[10px] border border-[var(--border)] bg-[var(--surface-2)] px-4 py-3">
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              <p className="text-sm">
                Nota do Mercado:{" "}
                {result.notaMercado !== null ? (
                  <strong className="font-display text-xl font-bold text-[var(--accent-2)]">{fmtNota10(result.notaMercado)}</strong>
                ) : (
                  <strong className="text-[var(--accent-2)]">em coleta</strong>
                )}
              </p>
              <p className="text-sm">
                Nota do Destino:{" "}
                {result.notaDestino !== null ? (
                  <strong className="font-display text-xl font-bold text-[var(--accent-2)]">{fmtNota10(result.notaDestino)}</strong>
                ) : (
                  <strong className="text-[var(--accent-2)]">em coleta</strong>
                )}
              </p>
              {avaliacaoPadrao && result.coVocacao ? (
                <p className="text-sm">
                  Nota do Destino na co-vocação ({result.coVocacao.label}):{" "}
                  {result.coVocacao.nota !== null ? (
                    <strong className="font-display text-xl font-bold text-[var(--accent-2)]">{fmtNota10(result.coVocacao.nota)}</strong>
                  ) : (
                    <strong className="text-[var(--accent-2)]">em coleta</strong>
                  )}
                </p>
              ) : null}
              <p className="text-sm">
                Nota da Viagem:{" "}
                <strong className="font-display text-xl font-bold text-[var(--accent-2)]">{fmtNota10(result.iamx * 10)}</strong>
              </p>
            </div>
            <ClimaObs destId={result.destId} notaDestino={result.notaDestino} className="mt-2 text-sm text-[var(--dim)]" />
            <p className="mt-2 text-xs leading-relaxed text-[var(--dim)]">{NOTES_EXPLAINER}</p>
            {avaliacaoPadrao && result.coVocacao && result.vocacao ? (
              <p className="mt-2 text-xs leading-relaxed text-[var(--dim)]">
                {result.name} tem duas vocações: {result.vocacao.label}, a principal — é dela o selo desta página —, e{" "}
                {result.coVocacao.label}, a co-vocação, que entra com a nota dela ao lado, sem selo próprio.
              </p>
            ) : null}
          </div>
          <p className="mt-3 text-sm text-[var(--dim)]">
            Esta é a página de {result.name}: fotos reais da cidade, das praias e dos pontos turísticos — e, nas abas abaixo, só o que é desta cidade: hospedagem, restaurantes e passeios, cada um com a sua Nota AXIS. Toque num estabelecimento para abrir o detalhe dele, com as informações completas e as fotos.
          </p>
        </div>
      </article>

      <div role="tablist" aria-label={`Seções de ${result.name}`} className="mt-5 flex flex-wrap gap-2">
        {CITY_TABS.map((t) => {
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={active}
              aria-label={t.id === "geral" ? `Visão geral e fotos de ${result.name}` : `${t.label} em ${result.name}`}
              onClick={() => setTab(t.id)}
              className={`rounded-full px-4 py-2 text-sm font-semibold ${active ? "bg-[var(--accent)] text-[var(--on-accent)]" : "border border-[var(--border)] text-[var(--text)]"}`}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      {/* SUAS ESCOLHAS (16–17/12/2026): o resumo das marcações deste
          destino — hotel com as datas, passeio e restaurante — sempre
          visível acima das abas, nascendo recolhido atrás da barra
          dourada (regra geral de interface), com o atalho para montar
          o roteiro já com as escolhas. */}
      <CollapsibleListSection
        className="mt-5"
        title="Suas escolhas"
        defaultOpen={false}
        resetKey={result.destId}
        hint="O hotel, o passeio e o restaurante que você marcar nas abas entram no seu roteiro com prioridade."
      >
        <ul className="space-y-3 text-sm">
          <li>
            <span className="font-semibold">Hotel: </span>
            {markedHotel ? (
              <>
                {markedHotel.name}
                {markedHotel.checkin || markedHotel.checkout ? (
                  <span className="text-[var(--dim)]">
                    {" "}· check-in {markedHotel.checkin ? fmtDataCampo(markedHotel.checkin) : "a definir"} · check-out{" "}
                    {markedHotel.checkout ? fmtDataCampo(markedHotel.checkout) : "a definir"}
                  </span>
                ) : (
                  <span className="text-[var(--dim)]"> · datas a definir no cartão da casa</span>
                )}{" "}
                <button type="button" onClick={() => setMarkedHotel(null)} className="font-medium text-[var(--accent-2)] underline underline-offset-2">
                  desmarcar
                </button>
              </>
            ) : (
              <span className="text-[var(--dim)]">
                nenhum marcado — na aba Hospedagem, toque em “Escolher este hotel” no cartão da casa.
              </span>
            )}
          </li>
          <li>
            <span className="font-semibold">Passeio: </span>
            {markedTour ? (
              <>
                {markedTour.name}{" "}
                <button type="button" onClick={() => setMarkedTour(null)} className="font-medium text-[var(--accent-2)] underline underline-offset-2">
                  desmarcar
                </button>
              </>
            ) : (
              <span className="text-[var(--dim)]">
                nenhum marcado — na aba Passeios, toque em “Escolher este passeio” no cartão do passeio.
              </span>
            )}
          </li>
          <li>
            <span className="font-semibold">Restaurante: </span>
            {markedRest ? (
              <>
                {markedRest.name}{" "}
                <button type="button" onClick={() => setMarkedRest(null)} className="font-medium text-[var(--accent-2)] underline underline-offset-2">
                  desmarcar
                </button>
              </>
            ) : (
              <span className="text-[var(--dim)]">
                nenhum marcado — na aba Restaurantes, toque em “Escolher este restaurante” no cartão da casa.
              </span>
            )}
          </li>
        </ul>
        <div className="mt-4 flex flex-wrap gap-2">
          <GoldButton onClick={() => setTab("roteiro")}>Montar o roteiro com as minhas escolhas</GoldButton>
          {!markedHotel && <GhostButton onClick={() => setTab("hospedagem")}>Escolher o hotel</GhostButton>}
          {!markedTour && <GhostButton onClick={() => setTab("passeios")}>Escolher o passeio</GhostButton>}
          {!markedRest && <GhostButton onClick={() => setTab("restaurantes")}>Escolher o restaurante</GhostButton>}
        </div>
      </CollapsibleListSection>

      {tab === "geral" && (
        <section role="tabpanel" aria-label={`Fotos e visão geral de ${result.name}`} className="mt-5">
          <SectionTitle sub={`Fotos reais verificadas de ${result.name} — cidade, pontos turísticos e praias, cada uma com crédito e fonte.`}>
            Fotos de {result.name}
          </SectionTitle>
          {result.media.length > 0 ? (
            <MediaGallery media={result.media} title={result.name} />
          ) : (
            <p className="rounded-[10px] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--dim)]">
              Ainda não temos fotos verificadas de {result.name} na base — a equipe está coletando fotos reais da cidade, das praias e dos pontos turísticos, com fonte e crédito.
            </p>
          )}
          <ul className="mt-5 space-y-2">
            {result.reasons.map((r) => (
              <li key={r.text} className="flex gap-2 text-sm">
                <span aria-hidden="true" style={{ color: r.kind === "negativo" ? "var(--bad)" : r.kind === "positivo" ? "var(--ok)" : "var(--dim)" }}>
                  {r.kind === "negativo" ? "▼" : r.kind === "positivo" ? "▲" : "•"}
                </span>
                <span>{r.text}</span>
              </li>
            ))}
          </ul>
          <FlightsSection
            result={result}
            origin={searchedParams.origin}
            nights={searchedParams.nights}
            people={searchedParams.people}
          />
          <div className="mt-5 flex flex-wrap gap-2">
            <GoldButton
              onClick={() =>
                requestAxisPrint(
                  curadoriaPrintPayload(result, searchedParams.foodMode, avaliadoChip, {
                    hospedagem: hotelList
                      .slice(0, 5)
                      .map((h) => ({ name: h.name, notaAxis: h.notaAxis })),
                  }),
                )
              }
            >
              Imprimir / baixar PDF
            </GoldButton>
            <GoldButton onClick={() => setTab("hospedagem")}>Ver hospedagem em {result.name}</GoldButton>
            <GhostButton onClick={() => setTab("restaurantes")}>Ver restaurantes</GhostButton>
            <GhostButton onClick={() => setTab("passeios")}>Ver passeios</GhostButton>
          </div>
          <p className="mt-2 text-xs text-[var(--dim)]">
            O PDF traz a folha de curadoria de {result.name}: as notas do destino, os motivos e os destaques
            de hospedagem, com a data de geração.
          </p>
          <RideButtons destName={result.name} address={result.microLabel} lat={result.lat} lon={result.lon} />
        </section>
      )}

      {tab === "hospedagem" && (
        <section role="tabpanel" aria-label={`Hospedagem em ${result.name}`} className="mt-5">
          {/* Aba escolhida de propósito, mas a lista nasce RECOLHIDA
              dentro da aba (regra geral de 14/12/2026 20:29 — toda
              área recolhe, com barra dourada e a linha explicativa);
              aberta, rola em área própria (62vh) com Fechar no
              cabeçalho e no fim. */}
          <CollapsibleListSection
            title={`Hospedagem em ${result.name}`}
            count={hotels.data ? hotelList.length : undefined}
            defaultOpen={false}
            resetKey={result.destId}
            hint="As hospedagens do destino, da melhor nota para a menor, com reserva direta na casa."
          >
            <p className="mb-4 text-sm text-[var(--dim)]">
              Estabelecimentos de {result.name}, ranqueados pela Nota AXIS. Toque no nome de uma casa para abrir o detalhe dela: informações completas, fotos reais verificadas (ou o aviso de coleta pendente) e reserva direta com a casa, sem intermediário.
            </p>
            {hotels.isPending && <p className="text-sm text-[var(--dim)]">Carregando as hospedagens de {result.name}…</p>}
            {hotels.error && <p className="text-sm text-[var(--bad)]">Não consegui carregar as hospedagens agora. Tente de novo.</p>}
            {hotels.data && hotelList.length > 0 && (
              <p className="mb-4 text-sm text-[var(--dim)]">
                A base curada da Axis Viaje tem <strong className="text-[var(--text)]">{hotelList.length} {hotelList.length === 1 ? "opção" : "opções"}</strong> para {result.name}, ranqueadas pela Nota AXIS.
              </p>
            )}
            {hotels.data && hotelList.length > 0 && (
              <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label={`Filtrar hospedagem de ${result.name} por faixa de diária`}>
                {BAND_FILTERS.map((f) => {
                  const count = f.id === null ? hotelList.length : (bandCounts[f.id] ?? 0);
                  const active = bandFilter === f.id;
                  const empty = count === 0 && !active;
                  return (
                    <button
                      key={f.label}
                      type="button"
                      aria-pressed={active}
                      disabled={empty}
                      onClick={() => setBandFilter(f.id)}
                      className={`rounded-full px-4 py-2 text-sm font-semibold ${active ? "bg-[var(--accent)] text-[var(--on-accent)]" : "border border-[var(--border)] text-[var(--text)]"}${empty ? " cursor-not-allowed opacity-50" : ""}`}
                    >
                      {f.label}
                      {f.detail ? ` · ${f.detail}` : ""} ({count})
                    </button>
                  );
                })}
              </div>
            )}
            <div className="space-y-4">
              {visibleHotels.map((h) => (
                <HotelCard
                  key={h.id}
                  onGoNow={onGoNow}
                  hotel={h}
                  token={token}
                  pinned={h.id === pinHotelId}
                  destMedia={hotels.data?.destMedia}
                  destName={hotels.data?.destName}
                  markHotel={{
                    marked: markedHotel?.id === h.id,
                    otherName: markedHotel && markedHotel.id !== h.id ? markedHotel.name : null,
                    selCheckin: markedHotel && markedHotel.id === h.id ? markedHotel.checkin : "",
                    selCheckout: markedHotel && markedHotel.id === h.id ? markedHotel.checkout : "",
                    onMark: (ci, co) => setMarkedHotel({ id: h.id, name: h.name, checkin: ci, checkout: co }),
                    onUnmark: () => setMarkedHotel(null),
                    onDatesChange: (ci, co) =>
                      setMarkedHotel((cur) => (cur && cur.id === h.id ? { ...cur, checkin: ci, checkout: co } : cur)),
                  }}
                />
              ))}
            </div>
            {hotels.data && hotelList.length > 0 && visibleHotels.length === 0 && (
              <p className="text-sm text-[var(--dim)]">Nenhuma opção nesta faixa por aqui — veja as outras faixas ou peça mais opções.</p>
            )}
            {hotels.data && hotelList.length === 0 && (
              <p className="text-sm text-[var(--dim)]">Ainda não há hospedagens coletadas para este destino.</p>
            )}
            {hotels.data && (
              <MoreOptionsRequest
                key={result.destId}
                destId={result.destId}
                destName={result.name}
                profile={searchedProfile}
                token={token}
              />
            )}
          </CollapsibleListSection>
        </section>
      )}

      {tab === "restaurantes" && (
        <section role="tabpanel" aria-label={`Restaurantes em ${result.name}`}>
          <RestaurantsSection
            key={`city-rest-${result.destId}`}
            destId={result.destId}
            destName={result.name}
            ticketBand={ticketBand}
            setTicketBand={setTicketBand}
            token={token}
            onGoNow={onGoNow}
            defaultOpen={false}
            pinEstabId={pinEstabId}
            marking={{
              markedId: markedRest?.id ?? null,
              markedName: markedRest?.name ?? null,
              onMark: (e) => setMarkedRest({ id: e.id, name: e.name }),
              onUnmark: () => setMarkedRest(null),
            }}
          />
        </section>
      )}

      {tab === "passeios" && (
        <section role="tabpanel" aria-label={`Passeios em ${result.name}`}>
          <ToursSection
            key={`city-tours-${result.destId}`}
            destId={result.destId}
            destName={result.name}
            ticketBand={ticketBand}
            token={token}
            onGoNow={onGoNow}
            defaultOpen={false}
            pinTourId={pinTourId}
            marking={{
              markedId: markedTour?.id ?? null,
              markedName: markedTour?.name ?? null,
              onMark: (t) => setMarkedTour({ id: t.id, name: t.name }),
              onUnmark: () => setMarkedTour(null),
            }}
          />
        </section>
      )}

      {tab === "roteiro" && (
        <section role="tabpanel" aria-label={`Roteiro em ${result.name}`}>
          <ItinerarySection
            key={`city-itin-${result.destId}-${searchedParams.nights}-${searchedParams.motivation}-${searchedParams.people}`}
            destId={result.destId}
            destName={result.name}
            nights={searchedParams.nights}
            motivation={searchedParams.motivation}
            profile={searchedProfile}
            teto={searchedParams.tetoPessoa}
            initialPeople={searchedParams.people}
            hotels={hotelList}
            pinnedHotelId={pinHotelId}
            token={token}
            printResult={result}
            printFoodMode={searchedParams.foodMode}
            searchSummary={searchSummaryOf(result)}
            markedHotelId={markedHotel?.id ?? null}
            markedHotelCheckin={markedHotel?.checkin || null}
            markedTourId={markedTour?.id ?? null}
            markedRestId={markedRest?.id ?? null}
            markedTourName={markedTour?.name ?? null}
            markedRestName={markedRest?.name ?? null}
            showSignupCta={showSignupCta}
            onSignupClick={onGoSignup}
          />
        </section>
      )}

      <p className="mt-6 text-xs text-[var(--dim)]">{SNAPSHOT_NOTE}</p>
      <div className="mt-4">
        <GhostButton onClick={onBack}>← Voltar aos resultados</GhostButton>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// "Pedir mais opções": the client asks for a wider lodging range at the
// destination; the request is recorded on the server and drives the base
// expansion (owner sees every request in the Owner Area).

function MoreOptionsRequest({
  destId,
  destName,
  profile,
  token,
}: {
  destId: string;
  destName: string;
  profile: string;
  token: string | null;
}) {
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState("");
  const [done, setDone] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const request = useMutation({
    mutationFn: () => api.requestMoreOptions({ token, destId, profile, note: note.trim() ? note.trim() : null }),
    onSuccess: (res) => {
      if (!res.ok || !res.code) {
        setError(res.error ?? "Não consegui registrar o pedido agora.");
        return;
      }
      setError(null);
      setDone(res.code);
    },
    onError: () => setError("Não consegui registrar o pedido agora. Tente de novo em instantes."),
  });

  return (
    <div className="mt-6 rounded-[var(--radius)] border border-[var(--accent)] bg-[var(--surface)] p-4">
      <h3 className="font-display text-lg font-semibold">Quer mais opções em {destName}?</h3>
      <p className="mt-1 text-sm text-[var(--dim)]">
        Hoje o leque vem da base curada da Axis Viaje — é por isso que alguns destinos ainda têm poucas casas. Com as APIs de hospedagem contratadas, essa base passa a ser alimentada automaticamente e o leque cresce muito. Até lá — e também depois — é aqui que você pede: toque no botão, diga o que procura, e o pedido fica registrado no servidor para a equipe ampliar a base deste destino. É esse registro que mostra onde a demanda está.
      </p>
      {done ? (
        <p role="status" className="mt-3 rounded-[10px] border border-[var(--ok)] px-3 py-2 text-sm text-[var(--ok)]">
          Pedido registrado: {done}. A equipe da Axis Viaje foi avisada e vai ampliar o leque de {destName}. Quando as novas casas entrarem na base, elas aparecem aqui, ranqueadas pela Nota AXIS.
        </p>
      ) : !open ? (
        <div className="mt-3">
          <GoldButton onClick={() => setOpen(true)}>Pedir mais opções para {destName}</GoldButton>
        </div>
      ) : (
        <form
          className="mt-3 grid gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            request.mutate();
          }}
        >
          <Field label="O que você procura? (opcional)" hint="Ex.: pousada pé na areia, hotel com piscina, quarto para família, faixa de diária…">
            <input
              {...FIELDS.requestMoreOptions.note}
              className={inputCls}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              aria-label="O que você procura em mais opções"
              placeholder="Conte em poucas palavras o tipo de casa que faltou"
            />
          </Field>
          <div className="flex flex-wrap gap-2">
            <GoldButton type="submit" disabled={request.isPending}>
              {request.isPending ? "Registrando…" : "Enviar o pedido"}
            </GoldButton>
            <GhostButton onClick={() => setOpen(false)}>Cancelar</GhostButton>
          </div>
        </form>
      )}
      {error && <p role="alert" className="mt-2 text-sm text-[var(--bad)]">{error}</p>}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Hotel card with direct-booking contact registration.

function HotelCard({
  hotel,
  token,
  pinned,
  onGoNow,
  destMedia,
  destName,
  markHotel,
}: {
  hotel: Hotel;
  token: string | null;
  pinned: boolean;
  onGoNow?: GoNow;
  // Galeria do DESTINO da casa (vem do listHotels, 16/12/2026): a ficha
  // mostra as fotos do destino numa faixa separada e rotulada "O
  // destino", sem misturar com as fotos da casa. Sem galeria no destino,
  // a faixa não aparece.
  destMedia?: MediaItem[];
  destName?: string | null;
  // Marcação única de hotel da página do destino (especificação de
  // Adelci, 16–17/12/2026): só a página do destino passa — ela guarda
  // a seleção. `marked` = ESTE cartão é o hotel marcado (e as datas
  // dele nascem das datas guardadas na seleção); `otherName` = nome
  // do hotel marcado quando é OUTRO (a troca pede confirmação no
  // MarkChoiceControl). Sem `markHotel`, o cartão segue como sempre.
  markHotel?: {
    marked: boolean;
    otherName: string | null;
    selCheckin: string;
    selCheckout: string;
    onMark: (checkin: string, checkout: string) => void;
    onUnmark: () => void;
    onDatesChange: (checkin: string, checkout: string) => void;
  };
}) {
  const [checkin, setCheckin] = useState(markHotel?.marked ? markHotel.selCheckin : "");
  const [checkout, setCheckout] = useState(markHotel?.marked ? markHotel.selCheckout : "");
  const [record, setRecord] = useState<{ code: string; voucherCode: string } | null>(null);
  // Link wa.me final do contato por WhatsApp (mensagem pronta do
  // servidor): alimenta o botão dourado junto do registro, porque a
  // abertura automática pode ser bloqueada como pop-up (20/12/2026).
  const [waUrl, setWaUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showDetail, setShowDetail] = useState(pinned);

  const guestGate = useGuestGate();

  const contact = useMutation({
    mutationFn: (vars: { channel: "whatsapp" | "reserva" | "site" | "telefone" | "email"; guest: GuestId | null }) =>
      api.registerContact({
        token,
        hotelId: hotel.id,
        channel: vars.channel,
        checkin: checkin || null,
        checkout: checkout || null,
        guestName: vars.guest?.name ?? null,
        guestWhats: vars.guest?.whats ?? null,
        visitorKey: getVisitorKey(),
      }),
    onError: () => setError("Não consegui registrar o contato agora. Ele continua disponível — tente de novo em instantes."),
  });

  const openContact = (channel: "whatsapp" | "reserva" | "site" | "telefone" | "email") => {
    // Logged in: the server links the record to the account by itself.
    // Visitor: one light identification ask (name + WhatsApp) before the
    // first contact — never a gate; declining registers as a visitor.
    if (token) {
      fireContact(channel, null);
      return;
    }
    guestGate.gate((guest) => fireContact(channel, guest), "a pousada");
  };

  const fireContact = (channel: "whatsapp" | "reserva" | "site" | "telefone" | "email", guest: GuestId | null) => {
    contact.mutate({ channel, guest }, {
      onSuccess: (res) => {
        if (!res.ok) {
          setError(res.error ?? "Não consegui registrar o contato.");
          return;
        }
        setError(null);
        if (res.code && res.voucherCode) setRecord({ code: res.code, voucherCode: res.voucherCode });
        pixelEvent("Contact", { content_name: hotel.name, content_category: "hospedagem" });
        pixelEvent("Lead", { content_name: hotel.name, content_category: "hospedagem" });
        const message = res.message ?? "";
        let url: string | null = null;
        if (channel === "whatsapp" && hotel.whats) url = `https://wa.me/${hotel.whats}?text=${encodeURIComponent(message)}`;
        else if (channel === "reserva") url = hotel.reserva;
        else if (channel === "site") url = hotel.site;
        else if (channel === "telefone" && hotel.tel) url = `tel:${hotel.tel.replace(/[^+\d]/g, "")}`;
        else if (channel === "email" && hotel.email)
          url = `mailto:${hotel.email}?subject=${encodeURIComponent(`Reserva — vim pela Axis Viaje (${res.voucherCode ?? ""})`)}&body=${encodeURIComponent(message)}`;
        setWaUrl(channel === "whatsapp" ? url : null);
        if (url) window.open(url, "_blank", "noopener");
      },
    });
  };

  const bandLabel = hotel.band === 0 ? "Aconchego" : hotel.band === 1 ? "Conforto" : hotel.band === 2 ? "Premium" : null;
  const coverFoto = hotel.media.find((m) => m.kind === "foto" && mediaSrc(m));
  const coverSrc = coverFoto ? mediaSrc(coverFoto) : null;
  const destFotos = (destMedia ?? []).filter((m) => m.kind === "foto" && mediaSrc(m));

  return (
    <article
      onClick={(e) => { if (cardClickOpens(e)) setShowDetail(true); }}
      className={`cursor-pointer rounded-[var(--radius)] border bg-[var(--surface)] p-4 ${pinned || markHotel?.marked ? "border-[var(--accent)]" : "border-[var(--border)]"}`}
    >
      {coverSrc && coverFoto && (
        <button
          type="button"
          onClick={() => setShowDetail((v) => !v)}
          aria-expanded={showDetail}
          aria-label={`Ver fotos de ${hotel.name} — fachada, piscina, quarto e vista`}
          className="mb-3 block w-full"
        >
          <img src={coverSrc} alt={coverFoto.alt ?? `Foto real de ${hotel.name}`} className="h-40 w-full rounded-[10px] object-cover" loading="lazy" />
        </button>
      )}
      {/* Sem foto verificada própria: nos destinos do piloto (Touros e
          Natal), o topo do cartão mostra a foto do Google Places da casa,
          com o crédito do autor — exibida via API, nunca baixada para o
          nosso acervo. Fora do piloto ou sem foto, nada aparece. */}
      {!coverSrc && <PlacePhotoCover kind="hotel" id={hotel.id} destId={hotel.destId} name={hotel.name} />}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="font-display text-xl font-semibold">
            <button
              type="button"
              onClick={() => setShowDetail((v) => !v)}
              aria-expanded={showDetail}
              className="text-left underline decoration-[var(--accent)] decoration-2 underline-offset-4"
            >
              {hotel.name}
            </button>
            {pinned && <span className="mt-1 block w-fit whitespace-nowrap rounded-full bg-[var(--accent)] px-2 py-0.5 text-xs font-bold text-[var(--on-accent)]">A CASA QUE VOCÊ PROCUROU</span>}
          </h3>
          <p className="text-sm text-[var(--dim)]">{hotel.tipo}</p>
          {hotel.endereco && <p className="text-sm text-[var(--dim)]">{hotel.endereco}</p>}
        </div>
        <div className="shrink-0 text-right">
          {hotel.notaAxis !== null ? (
            <p className="font-display text-3xl font-bold text-[var(--accent-2)]">{fmtNota10(hotel.notaAxis)}</p>
          ) : (
            <p className="font-display text-xl font-bold text-[var(--accent-2)]">Em coleta</p>
          )}
          <p className="text-xs text-[var(--dim)]">Nota AXIS</p>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
        <span>
          Diária: <strong>{hotel.diaria !== null ? fmtBRL(hotel.diaria) : hotel.diariaExt ? hotel.diariaExt : "a confirmar com a casa"}</strong>
          {/* Contexto da diária já no cartão (auditoria de UX,
              18/12/2026): a diária da base é por noite, para 2 pessoas
              (1 quarto) — a mesma base do cálculo da hospedagem. Só
              entra com o valor numérico da base; o texto externo
              (diariaExt) e o "a confirmar" ficam como estão. */}
          {hotel.diaria !== null ? <span className="text-[var(--dim)]"> por noite · para 2 pessoas</span> : null}
          {bandLabel ? <span className="text-[var(--dim)]"> · faixa {bandLabel}</span> : null}
        </span>
        {hotel.nota !== null && (
          <span className="text-[var(--dim)]">
            Nota do Mercado: {fmtNota10(hotel.nota)}/10{hotel.aval !== null ? ` em ${hotel.aval} avaliações` : ""}
            {hotel.fonteNota ? ` (${hotel.fonteNota})` : ""}
          </span>
        )}
      </div>

      {hotel.pq && <p className="mt-2 text-sm text-[var(--dim)]">{hotel.pq}</p>}
      <div className="mt-3">
        <GhostButton onClick={() => setShowDetail((v) => !v)} aria-expanded={showDetail}>
          {showDetail
            ? `Fechar os detalhes de ${hotel.name}`
            : hotel.media.length > 0 || destFotos.length > 0
              ? `Ver fotos e detalhes de ${hotel.name}`
              : `Ver detalhes de ${hotel.name}`}
        </GhostButton>
      </div>
      {showDetail && (
        <div>
          {hotel.media.length > 0 ? (
            <MediaGallery media={hotel.media} title={hotel.name} />
          ) : (
            <p className="mt-3 text-sm text-[var(--dim)]">
              Ainda não temos fotos verificadas desta casa na base — a equipe está coletando fotos reais do local (fachada, piscina, quarto e vista), com fonte e crédito. Enquanto isso, peça fotos atuais no contato direto abaixo.
            </p>
          )}
          {destFotos.length > 0 && (
            <div className="mt-6">
              <p className="font-display text-lg font-semibold text-[var(--text)]">
                O destino{destName ? ` — ${destName}` : ""}
              </p>
              <div className="mt-2 h-px w-16 bg-[var(--accent)]" />
              <p className="mt-2 text-xs text-[var(--dim)]">
                Fotos de {destName ?? "o destino"} — o lugar onde a casa fica, para você viajar pelas fotos antes de ir. As fotos da casa, quando coletadas, aparecem acima, separadas destas.
              </p>
              <MediaGallery media={destMedia ?? []} title={destName ?? "O destino"} />
            </div>
          )}
          {onGoNow && (
            <NavButtons destName={hotel.name} address={hotel.endereco ?? destName ?? hotel.name} lat={hotel.lat} lon={hotel.lon} onGoNow={onGoNow} />
          )}
          <RideButtons destName={hotel.name} address={hotel.endereco} lat={hotel.lat} lon={hotel.lon} />
        </div>
      )}
      {hotel.ressalvas.length > 0 && (
        <ul className="mt-2 space-y-1">
          {hotel.ressalvas.map((r) => (
            <li key={r} className="text-xs text-[var(--warn)]">Ressalva: {r}</li>
          ))}
        </ul>
      )}

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <Field label="Check-in (opcional)">
          <input
            className={inputCls}
            type="date"
            value={checkin}
            onChange={(e) => {
              setCheckin(e.target.value);
              // Cartão marcado: as datas dele SÃO as datas da escolha —
              // mudar a data aqui atualiza a seleção na hora.
              if (markHotel?.marked) markHotel.onDatesChange(e.target.value, checkout);
            }}
            aria-label={`Check-in em ${hotel.name}`}
          />
        </Field>
        <Field label="Check-out (opcional)">
          <input
            className={inputCls}
            type="date"
            value={checkout}
            onChange={(e) => {
              setCheckout(e.target.value);
              if (markHotel?.marked) markHotel.onDatesChange(checkin, e.target.value);
            }}
            aria-label={`Check-out em ${hotel.name}`}
          />
        </Field>
      </div>
      <p className="mt-2 text-xs leading-relaxed text-[var(--dim)]">
        A casa confirma o valor exato destas datas na resposta.
      </p>

      {markHotel && (
        <div className="mt-3">
          <MarkChoiceControl
            kindLabel="hotel"
            itemName={hotel.name}
            control={{
              marked: markHotel.marked,
              otherName: markHotel.otherName,
              // A marcação carrega as datas digitadas NESTE cartão.
              onMark: () => markHotel.onMark(checkin, checkout),
              onUnmark: markHotel.onUnmark,
            }}
          />
          {markHotel.marked && (
            <p className="mt-1 text-xs text-[var(--dim)]">
              Este é o seu hotel marcado neste destino: ele é a hospedagem do seu roteiro, com as datas de check-in e check-out acima.
            </p>
          )}
        </div>
      )}

      <div className="mt-4 flex flex-wrap gap-2">
        {hotel.reserva && (
          <GoldButton onClick={() => openContact("reserva")} disabled={contact.isPending}>
            Reservar direto
          </GoldButton>
        )}
        {hotel.whats && (
          <GoldButton onClick={() => openContact("whatsapp")} disabled={contact.isPending}>
            WhatsApp da casa
          </GoldButton>
        )}
        {hotel.site && !hotel.reserva && (
          <GhostButton onClick={() => openContact("site")} disabled={contact.isPending}>
            Site oficial
          </GhostButton>
        )}
        {hotel.tel && (
          <GhostButton onClick={() => openContact("telefone")} disabled={contact.isPending}>
            Ligar {hotel.tel}
          </GhostButton>
        )}
        {hotel.email && (
          <GhostButton onClick={() => openContact("email")} disabled={contact.isPending}>
            E-mail de reservas
          </GhostButton>
        )}
        {hotel.agoda && (
          <a
            className="btn-like inline-flex items-center justify-center rounded-[10px] border border-[var(--border)] px-4 py-2.5 text-sm font-medium text-[var(--dim)]"
            href={hotel.agoda}
            target="_blank"
            rel="noopener"
          >
            Referência de preço (Agoda)
          </a>
        )}
      </div>
      {guestGate.prompt}
      <p className="mt-2 text-xs text-[var(--dim)]">
        Reserva direta com a casa, sem intermediário.
      </p>
      {record && (
        <>
          <p role="status" className="mt-2 rounded-[10px] border border-[var(--ok)] px-3 py-2 text-sm text-[var(--ok)]">
            Contato registrado: {record.code}. Ao falar com a casa, mencione o código {record.voucherCode}.
          </p>
          {waUrl && <WhatsSendButton url={waUrl} />}
        </>
      )}
      {error && <p role="alert" className="mt-2 text-sm text-[var(--bad)]">{error}</p>}
    </article>
  );
}

// ---------------------------------------------------------------------------
// Ir agora: live navigation with map + route.

// Live navigation helpers ("Ir agora" -> "Iniciar navegação"): plain-language
// distances/times and great-circle distance between two GPS points.
function haversineM(a: { lat: number; lon: number }, b: { lat: number; lon: number }): number {
  const R = 6371000;
  const dla = ((b.lat - a.lat) * Math.PI) / 180;
  const dlo = ((b.lon - a.lon) * Math.PI) / 180;
  const h =
    Math.sin(dla / 2) ** 2 +
    Math.cos((a.lat * Math.PI) / 180) * Math.cos((b.lat * Math.PI) / 180) * Math.sin(dlo / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

function fmtDistM(m: number): string {
  if (m < 1000) return `${Math.max(10, Math.round(m / 10) * 10)} m`;
  return `${(m / 1000).toLocaleString("pt-BR", { maximumFractionDigits: 1 })} km`;
}

function fmtRemainingMin(min: number): string {
  if (min < 60) return `${Math.max(1, Math.round(min))} min`;
  const h = Math.floor(min / 60);
  const rest = Math.round(min % 60);
  return rest > 0 ? `${h}h${String(rest).padStart(2, "0")}` : `${h}h`;
}

// Projects a GPS point onto the route polyline — point-to-SEGMENT, not
// point-to-vertex. Returns the distance already travelled along the path
// at the closest projection and the perpendicular distance to the path.
// A local equirectangular scale (meters per degree around the point's
// latitude) keeps the projection honest: the path is thinned to ~300
// vertices, so on long/rural routes the nearest VERTEX can sit far from
// the road being driven, which used to produce false "off route" flags
// and step jumps.
function projectOntoPath(
  p: { lat: number; lon: number },
  pts: { lat: number; lon: number }[],
  cum: number[],
): { progressM: number; distM: number } {
  const mPerDegLat = (Math.PI / 180) * 6371000;
  const mPerDegLon = mPerDegLat * Math.cos((p.lat * Math.PI) / 180);
  let bestDist = Number.POSITIVE_INFINITY;
  let bestProgress = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i];
    const b = pts[i + 1];
    if (!a || !b) continue;
    // Local frame with P at the origin; A and B in meters.
    const ax = (a.lon - p.lon) * mPerDegLon;
    const ay = (a.lat - p.lat) * mPerDegLat;
    const abx = (b.lon - a.lon) * mPerDegLon;
    const aby = (b.lat - a.lat) * mPerDegLat;
    const lenSq = abx * abx + aby * aby;
    const t = lenSq > 0 ? Math.min(1, Math.max(0, -(ax * abx + ay * aby) / lenSq)) : 0;
    const cx = ax + t * abx;
    const cy = ay + t * aby;
    const d = Math.hypot(cx, cy);
    if (d < bestDist) {
      bestDist = d;
      bestProgress = (cum[i] ?? 0) + t * ((cum[i + 1] ?? 0) - (cum[i] ?? 0));
    }
  }
  return { progressM: bestProgress, distM: bestDist };
}

// Voice guidance for live navigation: pt-BR text-to-speech, always
// best-effort. A device without TTS (or a blocked engine) must fail
// silently and never break the navigation UI.
function speakPt(text: string): void {
  try {
    const synth = window.speechSynthesis;
    if (!synth || typeof SpeechSynthesisUtterance === "undefined") return;
    synth.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "pt-BR";
    utterance.rate = 1.05;
    synth.speak(utterance);
  } catch {
    // Sem voz neste aparelho: a navegação segue só com o painel visual.
  }
}

function cancelSpeech(): void {
  try {
    window.speechSynthesis?.cancel();
  } catch {
    // Aparelho sem TTS: nada a cancelar.
  }
}

function vibrateNav(pattern: number): void {
  try {
    navigator.vibrate?.(pattern);
  } catch {
    // Aparelho sem vibração: segue sem.
  }
}

function RouteSection({
  goNowRequest,
  onAirportPick,
}: {
  goNowRequest: { text: string; lat: number | null; lon: number | null; nonce: number } | null;
  onAirportPick: (iata: string | null, category: string | null) => void;
}) {
  // Seção inteira recolhível (correção pedida por Adelci, 27/12/2026 —
  // o "Ir agora" era a única área da tela inicial sem como recolher):
  // nasce FECHADA atrás da barra dourada, igual ao Aeroporto e aos
  // Restaurantes perto de você; o atalho externo ("Ir agora" de um
  // cartão) abre a seção, para o toque não cair numa área fechada.
  // Todo o estado (origem, destino, rota, navegação) mora neste
  // componente — fechar e reabrir não perde nada.
  const [sectionOpen, setSectionOpen] = useState(false);
  const [originText, setOriginText] = useState("");
  const [destText, setDestText] = useState("");
  const [destCoords, setDestCoords] = useState<{ lat: number; lon: number } | null>(null);
  // Destination autocomplete: same mechanism as the main search box —
  // embedded Brazilian localities immediately, merged with Google Places
  // suggestions (suggestLocalities) when the owner's key is configured.
  // Typing is never blocked: any free text is accepted as the destination.
  const [destSuggestOpen, setDestSuggestOpen] = useState(false);
  const [destRemoteSuggestions, setDestRemoteSuggestions] = useState<{ label: string; detail: string | null }[]>([]);
  useEffect(() => {
    const q = destText.trim();
    if (q.length < 2 || !destSuggestOpen) {
      setDestRemoteSuggestions([]);
      return;
    }
    const timer = window.setTimeout(() => {
      api
        .suggestLocalities({ query: q })
        .then((res) => setDestRemoteSuggestions(res.suggestions))
        .catch(() => setDestRemoteSuggestions([]));
    }, 350);
    return () => window.clearTimeout(timer);
  }, [destText, destSuggestOpen]);
  const destSuggestions = [
    ...destRemoteSuggestions,
    ...suggestLocalidades(destText).filter(
      (l) => !destRemoteSuggestions.some((r) => r.label.toLowerCase() === l.label.toLowerCase()),
    ),
  ].slice(0, 8);
  const [mode, setMode] = useState<"driving" | "walking">("driving");
  const [gps, setGps] = useState<{ lat: number; lon: number } | null>(null);
  const [gpsLabel, setGpsLabel] = useState<string | null>(null);
  const [gpsMsg, setGpsMsg] = useState<string | null>(null);
  const [mapFailed, setMapFailed] = useState(false);
  // "Eletropostos perto de mim" (pedido do proprietário, 13/12/2026): a
  // posição usada é um retrato do GPS no momento do toque — a busca não
  // fica re-pedindo a cada atualização da navegação.
  const [evOpen, setEvOpen] = useState(false);
  const [evPos, setEvPos] = useState<{ lat: number; lon: number } | null>(null);
  // Origem digitável dos eletropostos (pedido do proprietário,
  // 13/12/2026): o campo "Perto de onde?" — `evTextInput` é o que a
  // pessoa está digitando; `evTextQuery` é o endereço confirmado, que
  // vira a referência da busca no lugar do GPS (null = modo GPS).
  const [evTextInput, setEvTextInput] = useState("");
  const [evTextQuery, setEvTextQuery] = useState<string | null>(null);
  // Live navigation: watchPosition follows the client along the drawn route.
  const [navOn, setNavOn] = useState(false);
  const [navPos, setNavPos] = useState<{ lat: number; lon: number; speedKmh: number | null } | null>(null);
  const [navMsg, setNavMsg] = useState<string | null>(null);
  const watchIdRef = useRef<number | null>(null);
  const wakeLockRef = useRef<{ release: () => Promise<void> } | null>(null);
  const lastNavRef = useRef<{ lat: number; lon: number; at: number } | null>(null);
  const progressRef = useRef<{ sig: string; value: number }>({ sig: "", value: 0 });
  // Voice guidance (dono, 14/12/2026): on by default, toggle in the nav
  // panel. voiceStateRef tracks what was already announced — step index,
  // distance bands per step ("idx:500" / "idx:150"), radar bands per
  // radar ("distM:600" / "distM:200"), arrival, off-route — so each
  // announcement fires exactly once; reset on start and whenever the
  // route itself changes (e.g. after an off-route recalculation).
  const [voiceOn, setVoiceOn] = useState(true);
  const voiceStateRef = useRef<{
    stepIdx: number;
    bands: Set<string>;
    radarBands: Set<string>;
    arrived: boolean;
    offRoute: boolean;
  }>({
    stepIdx: -1,
    bands: new Set<string>(),
    radarBands: new Set<string>(),
    arrived: false,
    offRoute: false,
  });
  const voiceRouteRef = useRef("");

  const route = useMutation({
    mutationFn: (vars: {
      originText: string;
      originLat: number | null;
      originLon: number | null;
      destText: string;
      destLat?: number | null;
      destLon?: number | null;
    }) =>
      api.planRoute({
        originText: vars.originText,
        originLat: vars.originLat,
        originLon: vars.originLon,
        destText: vars.destText,
        destLat: vars.destLat ?? destCoords?.lat ?? null,
        destLon: vars.destLon ?? destCoords?.lon ?? null,
        mode,
      }),
    onError: () => {},
  });

  const reverse = useMutation({
    mutationFn: (pos: { lat: number; lon: number }) => api.reverseGeocode(pos),
    onError: () => {},
  });

  // Establishment at the GPS point: names the origin label when a
  // commerce is glued to the coordinates; routes always depart from the
  // raw GPS coordinates (see usePlaceHere in ui.tsx).
  const placeHere = usePlaceHere();

  const locatingRef = useRef(false);

  const runRoute = (originOverride?: { text: string; lat: number | null; lon: number | null }) => {
    // "Onde eu estou" / "minha localização" in the origin field: use the GPS
    // position instead of geocoding the phrase as an address.
    if (!originOverride && !gps && isHereExpression(originText)) {
      locate();
      return;
    }
    const o = originOverride ?? {
      text: gps ? (gpsLabel ?? "Minha localização") : originText,
      lat: gps?.lat ?? null,
      lon: gps?.lon ?? null,
    };
    if (destText.trim().length < 2) return;
    setMapFailed(false);
    route.mutate({ originText: o.text, originLat: o.lat, originLon: o.lon, destText: destText.trim() });
  };

  const locate = (destOverride?: { text: string; lat: number | null; lon: number | null }) => {
    if (locatingRef.current) return;
    if (!("geolocation" in navigator)) {
      setGpsMsg(
        "Este aparelho não oferece localização por GPS, então não consigo saber onde você está. Digite o endereço de origem no campo abaixo, que a rota sai dele.",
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
        setGps(coords);
        const finish = (label: string | null) => {
          setGpsLabel(label);
          // Show the place name in the origin field — no address to type.
          setOriginText(label ?? "Minha localização");
          setGpsMsg(
            label
              ? `Você está em: ${label}. A rota sai daqui.`
              : "Posição encontrada. A rota sai daqui.",
          );
          // With a destination already typed (or sent by "Ir agora"), draw
          // the route right away.
          const dest = destOverride ?? (destText.trim().length >= 2 ? { text: destText.trim(), lat: destCoords?.lat ?? null, lon: destCoords?.lon ?? null } : null);
          if (dest) {
            setMapFailed(false);
            route.mutate({
              originText: label ?? "Minha localização",
              originLat: coords.lat,
              originLon: coords.lon,
              destText: dest.text,
              destLat: dest.lat,
              destLon: dest.lon,
            });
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
        setGps(null);
        setGpsMsg(
          "Você não autorizou a localização, então não consigo saber onde você está. Para sair de “onde eu estou”, permita o acesso à localização quando o aparelho perguntar — ou digite o endereço de origem no campo abaixo, que a rota sai dele.",
        );
      },
      { enableHighAccuracy: true, timeout: 12000 },
    );
  };


  // Switching the establishment ("Está em outro lugar?") changes ONLY the
  // displayed origin label — the route keeps departing from the exact GPS
  // coordinates already in use.
  const pickPlace = (candidate: PlaceHerePlace) => {
    const label = placeHere.pick(candidate);
    setGpsLabel(label);
    setOriginText(label);
    setGpsMsg(`Você está em: ${label}. A rota sai daqui.`);
  };

  // "Eletropostos perto de mim": com o GPS conhecido, a busca sai da
  // posição atual; sem ele, primeiro localiza — e o tratamento de GPS
  // negado é o mesmo do Ir agora (a mensagem padrão do locate explica).
  // Tocar no botão de novo volta sempre ao modo GPS, mesmo que um
  // endereço digitado estivesse ativo.
  const findNearbyCharging = () => {
    setEvOpen(true);
    setEvTextQuery(null);
    setEvTextInput("");
    if (gps) {
      setEvPos({ lat: gps.lat, lon: gps.lon });
    } else {
      locate();
    }
  };

  // Campo "Perto de onde?": confirmar um endereço troca a referência da
  // busca para ele (o servidor geocodifica e devolve o rótulo
  // resolvido); "onde eu estou" e expressões irmãs voltam para o GPS.
  const searchChargingAtText = () => {
    const text = evTextInput.trim();
    if (text.length < 3) return;
    setEvOpen(true);
    if (isHereExpression(text)) {
      useMyLocationForCharging();
      return;
    }
    setEvTextQuery(text);
  };

  // Um toque para voltar ao GPS como referência dos eletropostos.
  const useMyLocationForCharging = () => {
    setEvOpen(true);
    setEvTextQuery(null);
    setEvTextInput("");
    if (gps) {
      setEvPos({ lat: gps.lat, lon: gps.lon });
    } else {
      locate();
    }
  };

  // Se a localização chegou depois do toque (o locate acima), a busca
  // usa a posição assim que ela existir — mas nunca por cima de um
  // endereço digitado que a pessoa confirmou.
  useEffect(() => {
    if (evOpen && gps && !evPos && !evTextQuery) setEvPos({ lat: gps.lat, lon: gps.lon });
  }, [evOpen, gps, evPos, evTextQuery]);

  // "Ir agora" from a restaurant/tour card: destination prefilled here; if
  // the GPS position is already known the route draws immediately, otherwise
  // we locate first ("onde eu estou") and then draw it.
  const goNowNonceRef = useRef(0);
  useEffect(() => {
    if (!goNowRequest || goNowRequest.nonce === goNowNonceRef.current) return;
    goNowNonceRef.current = goNowRequest.nonce;
    // Atalho externo: abre a seção recolhida antes de preencher.
    setSectionOpen(true);
    setDestText(goNowRequest.text);
    setDestCoords(
      goNowRequest.lat !== null && goNowRequest.lon !== null
        ? { lat: goNowRequest.lat, lon: goNowRequest.lon }
        : null,
    );
    setMapFailed(false);
    if (gps) {
      route.mutate({
        originText: gpsLabel ?? "Minha localização",
        originLat: gps.lat,
        originLon: gps.lon,
        destText: goNowRequest.text,
        destLat: goNowRequest.lat,
        destLon: goNowRequest.lon,
      });
    } else if (originText.trim().length >= 2 && !isHereExpression(originText)) {
      route.mutate({
        originText: originText.trim(),
        originLat: null,
        originLon: null,
        destText: goNowRequest.text,
        destLat: goNowRequest.lat,
        destLon: goNowRequest.lon,
      });
    } else {
      locate(goNowRequest);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [goNowRequest]);

  const stopNavigation = (message?: string) => {
    if (watchIdRef.current !== null && "geolocation" in navigator) {
      navigator.geolocation.clearWatch(watchIdRef.current);
    }
    watchIdRef.current = null;
    wakeLockRef.current?.release().catch(() => {});
    wakeLockRef.current = null;
    cancelSpeech();
    setNavOn(false);
    if (message) setNavMsg(message);
  };

  const toggleVoice = () => {
    setVoiceOn((on) => {
      // Turning voice off mid-sentence silences the current utterance.
      if (on) cancelSpeech();
      return !on;
    });
  };

  const startNavigation = () => {
    if (!("geolocation" in navigator)) {
      setNavMsg(
        "Este aparelho não oferece localização por GPS, então não consigo acompanhar você na rota aqui dentro. A rota traçada e o passo a passo continuam abaixo — ou navegue pelo Google Maps ou pelo Waze nos botões.",
      );
      return;
    }
    setNavMsg(null);
    setNavOn(true);
    progressRef.current = { sig: "", value: 0 };
    voiceStateRef.current = {
      stepIdx: -1,
      bands: new Set<string>(),
      radarBands: new Set<string>(),
      arrived: false,
      offRoute: false,
    };
    voiceRouteRef.current = "";
    lastNavRef.current = null;
    // Keep the screen awake while navigating, when the device allows it.
    const nav = navigator as Navigator & {
      wakeLock?: { request: (type: "screen") => Promise<{ release: () => Promise<void> }> };
    };
    nav.wakeLock?.request("screen").then((lock) => { wakeLockRef.current = lock; }).catch(() => {});
    watchIdRef.current = navigator.geolocation.watchPosition(
      (pos) => {
        const coords = { lat: pos.coords.latitude, lon: pos.coords.longitude };
        setGps(coords);
        const now = Date.now();
        const last = lastNavRef.current;
        // Throttle map redraws: update after moving ~8 m or every 4 s.
        if (last && haversineM(last, coords) < 8 && now - last.at < 4000) return;
        lastNavRef.current = { ...coords, at: now };
        setNavPos({
          ...coords,
          speedKmh: pos.coords.speed !== null && pos.coords.speed >= 0 ? pos.coords.speed * 3.6 : null,
        });
      },
      () => {
        stopNavigation(
          "Você não autorizou a localização, então não consigo acompanhar você na rota aqui dentro. Para navegar no app, permita o acesso à localização quando o aparelho perguntar. A rota traçada e o passo a passo continuam abaixo — ou navegue pelo Google Maps ou pelo Waze nos botões.",
        );
      },
      { enableHighAccuracy: true, maximumAge: 2000, timeout: 20000 },
    );
  };

  // Stop following when the section unmounts.
  useEffect(() => {
    return () => {
      if (watchIdRef.current !== null && "geolocation" in navigator) {
        navigator.geolocation.clearWatch(watchIdRef.current);
      }
      wakeLockRef.current?.release().catch(() => {});
      cancelSpeech();
    };
  }, []);

  const data = route.data;
  const showMap = data?.ok && data.origin && data.dest && !mapFailed;

  // Where the client is along the route: projection onto the path segments
  // (progress never goes backwards), remaining distance/time, next
  // maneuver, off-route flag.
  const navInfo = (() => {
    if (!data?.ok || !navPos || data.path.length < 2) return null;
    const pts = data.path
      .map(([lat, lon]) => (lat !== undefined && lon !== undefined ? { lat, lon } : null))
      .filter((pt): pt is { lat: number; lon: number } => pt !== null);
    if (pts.length < 2) return null;
    const cum: number[] = [0];
    for (let i = 1; i < pts.length; i++) {
      cum.push((cum[i - 1] ?? 0) + haversineM(pts[i - 1] ?? navPos, pts[i] ?? navPos));
    }
    const totalPath = cum[cum.length - 1] ?? 0;
    // Progress and off-route come from the point-to-SEGMENT projection
    // onto the polyline (see projectOntoPath): the thinned vertex set is
    // too sparse on long/rural routes for nearest-vertex distance.
    const proj = projectOntoPath(navPos, pts, cum);
    const sig = `${data.origin?.lat},${data.origin?.lon}->${data.dest?.lat},${data.dest?.lon}:${pts.length}`;
    if (progressRef.current.sig !== sig) progressRef.current = { sig, value: 0 };
    const progress = Math.max(progressRef.current.value, proj.progressM);
    progressRef.current = { sig, value: progress };
    const remainingM = Math.max(0, totalPath - progress);
    const remainingMin =
      totalPath > 0 && data.durationMin !== null
        ? (data.durationMin * remainingM) / totalPath
        : null;
    // Current/next step from cumulative step distances (scaled to the path).
    const stepsTotal = data.steps.reduce((acc, st) => acc + st.distanceM, 0);
    const scaledProgress = totalPath > 0 ? (progress / totalPath) * stepsTotal : 0;
    let stepCum = 0;
    let currentIdx = data.steps.length - 1;
    for (let i = 0; i < data.steps.length; i++) {
      stepCum += data.steps[i]?.distanceM ?? 0;
      if (scaledProgress < stepCum - 10) {
        currentIdx = i;
        break;
      }
    }
    const distToNextM = Math.max(
      0,
      totalPath > 0 ? ((stepCum - scaledProgress) / Math.max(stepsTotal, 1)) * totalPath : 0,
    );
    const nextStep = data.steps[currentIdx + 1] ?? null;
    const distToDestM = data.dest ? haversineM(navPos, data.dest) : remainingM;
    return {
      remainingM,
      remainingMin,
      totalPathM: totalPath,
      currentIdx,
      nextStep,
      distToNextM,
      offRoute: proj.distM > (mode === "driving" ? 90 : 60),
      arrived: distToDestM < 60 || remainingM < 50,
    };
  })();

  // Fixed radars on this route (crossed server-side from the DNIT /
  // MapaRadar bases): the summary counts feed the line under the route
  // info, and the next radar ahead of the live progress feeds the nav
  // panel line and the voice announcements. Progress along the route
  // is the total path length minus what is still remaining.
  const radares = data?.ok ? data.radares : [];
  const dnitRadarCount = radares.filter((r) => r.fonte === "DNIT").length;
  const mapaRadarCount = radares.length - dnitRadarCount;
  const radarCountsText = [
    ...(dnitRadarCount > 0 ? [`${dnitRadarCount} do DNIT, fonte oficial`] : []),
    ...(mapaRadarCount > 0 ? [`${mapaRadarCount} do MapaRadar, fonte comunitária`] : []),
  ].join(" · ");
  const navProgressM = navInfo ? navInfo.totalPathM - navInfo.remainingM : null;
  const nextRadar = (() => {
    if (navProgressM === null) return null;
    const r = radares.find((x) => x.distM > navProgressM - 50);
    return r ? { radar: r, distToM: Math.max(0, r.distM - navProgressM) } : null;
  })();

  // Voice announcements, driven by the navInfo primitives above so each
  // one fires exactly once: the next maneuver when the step changes (the
  // same sentence the panel shows), again when the distance to it crosses
  // ~500 m and ~150 m within the step, the arrival, and the first
  // off-route detection of each excursion. Voice off — or a device with
  // no TTS — fails silently; the visual panel is untouched.
  const navStepIdx = navInfo?.currentIdx ?? null;
  const navDistToNextM = navInfo?.distToNextM ?? null;
  const navNextStepText = navInfo?.nextStep?.text ?? null;
  const navArrivedFlag = navInfo?.arrived ?? false;
  const navOffRouteFlag = navInfo?.offRoute ?? false;
  const navRadarDistM = nextRadar?.radar.distM ?? null;
  const navRadarDistToM = nextRadar?.distToM ?? null;
  const navRadarVel = nextRadar?.radar.vel ?? null;
  const navRouteKey = data?.ok ? `${data.originLabel}->${data.destLabel}:${data.distanceKm ?? ""}` : "";
  useEffect(() => {
    if (!navOn || !voiceOn) return;
    const st = voiceStateRef.current;
    if (voiceRouteRef.current !== navRouteKey) {
      voiceRouteRef.current = navRouteKey;
      st.stepIdx = -1;
      st.bands = new Set<string>();
      st.radarBands = new Set<string>();
      st.arrived = false;
      st.offRoute = false;
    }
    if (navArrivedFlag) {
      if (!st.arrived) {
        st.arrived = true;
        speakPt("Você chegou ao destino.");
        vibrateNav(200);
      }
      return;
    }
    if (navOffRouteFlag) {
      if (!st.offRoute) {
        st.offRoute = true;
        speakPt("Você saiu da rota traçada.");
      }
    } else if (st.offRoute) {
      st.offRoute = false;
    }
    // Fixed-radar announcements: bands at ~600 m and ~200 m ahead of
    // each radar, once per band per radar. A radar announcement wins
    // the cycle — the maneuver state below is left untouched, so the
    // maneuver still speaks on the next cycle through its own
    // triggers (and stays on the panel throughout).
    if (navRadarDistM !== null && navRadarDistToM !== null) {
      const crossed = [600, 200].filter(
        (band) => navRadarDistToM <= band && !st.radarBands.has(`${navRadarDistM}:${band}`),
      );
      if (crossed.length > 0) {
        for (const band of crossed) st.radarBands.add(`${navRadarDistM}:${band}`);
        const band = Math.min(...crossed);
        speakPt(`Radar em ${band} metros${navRadarVel !== null ? `, limite de ${navRadarVel}` : ""}.`);
        return;
      }
    }
    if (navStepIdx === null) return;
    const maneuver =
      navNextStepText !== null && navDistToNextM !== null
        ? `Em ${fmtDistM(navDistToNextM)}: ${navNextStepText}`
        : null;
    if (st.stepIdx !== navStepIdx) {
      st.stepIdx = navStepIdx;
      if (maneuver) {
        speakPt(maneuver);
        vibrateNav(150);
        // The step-change announcement already names the maneuver at the
        // current distance: bands at or below it count as announced.
        if (navDistToNextM !== null) {
          for (const band of [500, 150]) {
            if (navDistToNextM <= band) st.bands.add(`${navStepIdx}:${band}`);
          }
        }
      }
      return;
    }
    if (maneuver && navDistToNextM !== null) {
      for (const band of [500, 150]) {
        const key = `${navStepIdx}:${band}`;
        if (navDistToNextM <= band && !st.bands.has(key)) {
          st.bands.add(key);
          speakPt(maneuver);
          break;
        }
      }
    }
  }, [
    navOn,
    voiceOn,
    navRouteKey,
    navStepIdx,
    navDistToNextM,
    navNextStepText,
    navArrivedFlag,
    navOffRouteFlag,
    navRadarDistM,
    navRadarDistToM,
    navRadarVel,
  ]);

  // "Dentro do aeroporto": when the origin or the destination is an airport
  // (typed, or picked from a suggestion), offer the in-app airport guide —
  // the street route ends at the terminal door, and the category shortcuts
  // below scroll to the "Dentro do aeroporto" section with that airport
  // (matched from the typed text) and category already selected, so the
  // person stays inside the Axis Viaje ecosystem.
  const airportNames = [originText, destText]
    .map((t) => t.trim())
    .filter(
      (t) =>
        t.length >= 2 &&
        t
          .toLowerCase()
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
          .includes("aeroporto"),
    )
    .filter((t, i, arr) => arr.indexOf(t) === i);

  return (
    <section className="mb-12">
      {/* Barra dourada da seção (mesmo visual do Aeroporto: título +
          seta + filete dourado + "Fechar ✕" quando aberta), com a
          linha explicativa visível no estado recolhido. O conteúdo só
          monta quando a seção abre — o estado mora neste componente,
          então fechar e reabrir não perde origem, destino nem rota. */}
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => setSectionOpen((value) => !value)}
          aria-expanded={sectionOpen}
          className="flex min-w-0 flex-1 items-center justify-between gap-3 text-left"
        >
          <span className="font-display text-2xl font-semibold text-[var(--text)]">
            Ir agora{sectionOpen ? "" : " — toque para ver"}
          </span>
          <ToggleChevron open={sectionOpen} />
        </button>
        {sectionOpen && (
          <GhostButton onClick={() => setSectionOpen(false)} aria-expanded={true}>
            Fechar ✕
          </GhostButton>
        )}
      </div>
      {!sectionOpen && (
        <p className="mt-1 text-sm text-[var(--dim)]">
          Navegação do dia a dia, com ou sem viagem: diga o destino e a rota aparece desenhada no mapa, aqui dentro do app.
        </p>
      )}
      <div className="mt-3 h-px w-16 bg-[var(--accent)]" />
      {sectionOpen && (
      <div className="mt-4 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4">
        <p className="mb-4 text-sm text-[var(--dim)]">
          Na origem, não precisa digitar o endereço onde você está — escreva “onde eu estou” ou “minha localização”, diga o destino e a rota aparece desenhada no mapa. Depois é só tocar em “Iniciar navegação” e acompanhar aqui dentro do app — ou navegar pelo Google Maps ou pelo Waze, nos botões ao lado da rota.
        </p>
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <GoldButton onClick={locate}>Atualizar minha localização</GoldButton>
          <button
            type="button"
            onClick={findNearbyCharging}
            className="btn-like inline-flex items-center justify-center rounded-[10px] border border-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-2)]"
            aria-label="Buscar eletropostos perto de mim"
          >
            Eletropostos perto de mim
          </button>
          {gpsLabel && <span className="text-sm text-[var(--dim)]">{gpsLabel}</span>}
        </div>
        {gpsMsg && <p className="mb-3 text-sm text-[var(--dim)]">{gpsMsg}</p>}
        {gps && (
          <div className="mb-3">
            <PlaceSwitcher candidates={placeHere.candidates} current={placeHere.place} onPick={pickPlace} />
          </div>
        )}
        {evOpen && (
          <div className="mb-3">
            <div className="rounded-[10px] border border-[var(--border)] bg-[var(--surface-2)] px-4 py-3">
              <p className="mb-2 text-xs font-semibold tracking-wide text-[var(--dim)]">PERTO DE ONDE?</p>
              <form
                className="flex flex-wrap items-center gap-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  searchChargingAtText();
                }}
              >
                <input
                  className={`${inputCls} min-w-52 flex-1`}
                  value={evTextInput}
                  onChange={(e) => setEvTextInput(e.target.value)}
                  placeholder="Ex.: Av. Hermes da Fonseca, Natal"
                  aria-label="Perto de onde? Digite o endereço ou lugar para buscar eletropostos"
                  autoComplete="off"
                />
                <button
                  type="submit"
                  disabled={evTextInput.trim().length < 3}
                  className="btn-like inline-flex items-center justify-center rounded-[10px] border border-[var(--accent)] px-3 py-2 text-sm font-semibold text-[var(--accent-2)] disabled:opacity-50"
                >
                  Buscar neste endereço
                </button>
                <button
                  type="button"
                  onClick={useMyLocationForCharging}
                  aria-pressed={evTextQuery === null}
                  className={`btn-like inline-flex items-center justify-center rounded-full px-3 py-1.5 text-xs font-semibold ${evTextQuery === null ? "bg-[var(--accent)] text-[var(--on-accent)]" : "border border-[var(--border)] text-[var(--text)]"}`}
                >
                  Usar minha localização
                </button>
              </form>
              <p className="mt-2 text-xs leading-relaxed text-[var(--dim)]">
                {evTextQuery
                  ? `Buscando perto de: ${evTextQuery} — as distâncias são medidas a partir deste endereço, não de você.`
                  : "Buscando pela sua localização (GPS). Para ver os eletropostos de outro lugar — outra cidade, outro bairro —, digite o endereço acima: você não precisa estar lá."}
              </p>
            </div>
            {evTextQuery ? (
              <NearbyChargingStationsSection target={{ kind: "texto", text: evTextQuery }} />
            ) : evPos ? (
              <NearbyChargingStationsSection target={{ kind: "gps", lat: evPos.lat, lon: evPos.lon }} />
            ) : (
              <div className="mt-4 rounded-[10px] border border-[var(--border)] bg-[var(--surface-2)] px-4 py-3">
                <p className="mb-2 text-xs font-semibold tracking-wide text-[var(--dim)]">ELETROPOSTOS PERTO DE VOCÊ</p>
                <p className="text-sm text-[var(--dim)]">
                  Para mostrar os eletropostos perto de você, preciso da sua localização: toque em “Atualizar
                  minha localização” e permita o acesso quando o aparelho perguntar. Se preferir, digite um
                  endereço no campo “Perto de onde?”, logo acima, que a busca sai dele.
                </p>
              </div>
            )}
          </div>
        )}
        <form
          className="grid gap-4 sm:grid-cols-2"
          onSubmit={(e) => {
            e.preventDefault();
            setDestSuggestOpen(false);
            runRoute();
          }}
        >
          <Field
            label="Origem"
            hint={
              gps
                ? "Usando a sua posição atual (GPS). Digite um endereço para sair de outro ponto."
                : "Não precisa digitar o endereço onde você está: escreva “onde eu estou”, “minha localização” ou “aqui”."
            }
          >
            <input
              {...FIELDS.planRoute.originText}
              className={inputCls}
              aria-label="Origem: endereço ou onde eu estou"
              placeholder={gps ? (gpsLabel ?? "Minha localização") : "Ex.: onde eu estou — ou Praia de Ponta Negra, Natal"}
              value={originText}
              onChange={(e) => {
                setOriginText(e.target.value);
                if (isHereExpression(e.target.value)) {
                  // Recognized: turn on the location right away.
                  locate();
                } else if (e.target.value.trim()) {
                  setGps(null);
                  setGpsLabel(null);
                }
              }}
            />
          </Field>
          <Field
            label="Para onde você quer ir?"
            hint="Escreva o endereço, o bairro, a cidade ou o nome do lugar — ou toque numa sugestão. Depois toque no botão “Traçar a rota”."
          >
            <span className="relative block">
              <input
                {...FIELDS.planRoute.destText}
                className={inputCls}
                placeholder="Ex.: Praia dos Artistas, Natal"
                value={destText}
                onChange={(e) => {
                  setDestText(e.target.value);
                  setDestCoords(null);
                  setDestSuggestOpen(true);
                }}
                onFocus={() => setDestSuggestOpen(true)}
                onBlur={() => window.setTimeout(() => setDestSuggestOpen(false), 180)}
                aria-label="Para onde você quer ir: endereço, bairro, cidade ou nome do lugar"
                aria-expanded={destSuggestOpen && destSuggestions.length > 0}
                autoComplete="off"
              />
              {destSuggestOpen && destSuggestions.length > 0 && (
                <span className="absolute inset-x-0 top-full z-20 mt-1 block overflow-hidden rounded-[10px] border border-[var(--border)] bg-[var(--surface)] shadow-[0_18px_50px_rgba(0,0,0,0.45)]">
                  {destSuggestions.map((sg) => (
                    <button
                      key={`${sg.label}-${sg.detail ?? ""}`}
                      type="button"
                      className="block w-full px-3 py-2.5 text-left text-sm hover:bg-[var(--surface-2)]"
                      aria-label={`Ir para ${sg.label}`}
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => {
                        setDestText(sg.label);
                        setDestCoords(null);
                        setDestSuggestOpen(false);
                      }}
                    >
                      <span className="font-medium">{sg.label}</span>
                      {sg.detail ? <span className="text-[var(--dim)]"> · {sg.detail}</span> : null}
                    </button>
                  ))}
                </span>
              )}
            </span>
          </Field>
          <Field label="Como vai?">
            <select className={inputCls} value={mode} onChange={(e) => setMode(e.target.value as "driving" | "walking")} aria-label="Modo de deslocamento">
              <option value="driving">De carro</option>
              <option value="walking">A pé</option>
            </select>
          </Field>
          <div className="sm:col-span-2">
            <button
              type="submit"
              disabled={route.isPending || destText.trim().length < 2}
              className="btn-like inline-flex w-full items-center justify-center rounded-[10px] bg-[var(--accent)] px-5 py-3 text-base font-bold text-[var(--on-accent)] transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
            >
              {route.isPending ? "Traçando a rota…" : "Traçar a rota — como chegar"}
            </button>
            <p className="mt-2 text-center text-xs text-[var(--dim)]">
              A rota aparece desenhada no mapa logo abaixo, com o passo a passo — e, se preferir, os botões do Google Maps e do Waze ficam ao lado dela.
            </p>
          </div>
        </form>

        {airportNames.length > 0 && (
          <div className="mt-4 rounded-[10px] border border-[var(--border)] bg-[var(--surface-2)] p-4">
            <h3 className="font-display text-lg font-semibold">Dentro do aeroporto</h3>
            <p className="mt-1 text-sm text-[var(--dim)]">
              A rota do app leva até o aeroporto. Lá dentro, toque no que você procura: a Axis Viaje mostra as
              opções aqui mesmo e traça a rota até lá no mapa do app, sem sair para outro site.
            </p>
            <div className="mt-3 space-y-4">
              {airportNames.map((name) => {
                const hub = matchAirportHub(name);
                return (
                  <div key={name}>
                    <p className="text-sm font-medium">{name}</p>
                    {hub ? (
                      <div className="mt-2 grid gap-2 sm:grid-cols-2">
                        {AIRPORT_CATEGORIES.map((c) => (
                          <button
                            key={c.id}
                            type="button"
                            className="btn-like inline-flex items-center justify-center rounded-[10px] border border-[var(--accent)] px-4 py-2.5 text-center text-sm font-semibold text-[var(--accent-2)]"
                            onClick={() => onAirportPick(hub.iata, c.id)}
                            aria-label={`${c.label} no aeroporto ${hub.name} (${hub.iata}) — ver no guia Dentro do aeroporto`}
                          >
                            {c.label}
                          </button>
                        ))}
                      </div>
                    ) : (
                      <button
                        type="button"
                        className="btn-like mt-2 inline-flex items-center justify-center rounded-[10px] bg-[var(--accent)] px-4 py-2.5 text-center text-sm font-semibold text-[var(--on-accent)]"
                        onClick={() => onAirportPick(null, null)}
                      >
                        Abrir o guia “Dentro do aeroporto”
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
            <p className="mt-3 text-xs text-[var(--dim)]">
              O portão exato aparece no seu cartão de embarque e pode mudar; confira também os painéis do aeroporto.
            </p>
          </div>
        )}

        {route.isPending && <p className="mt-3 text-sm text-[var(--dim)]">Buscando endereços e calculando a rota…</p>}
        {data && !data.ok && (
          <div className="mt-4 rounded-[10px] border border-[var(--bad)] px-4 py-3">
            <p role="alert" className="text-sm text-[var(--bad)]">{data.error}</p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <a className="btn-like inline-flex items-center justify-center rounded-[10px] bg-[var(--accent)] px-4 py-2.5 text-center text-sm font-semibold text-[var(--on-accent)]" href={data.mapsUrl} target="_blank" rel="noopener">
                Navegar no Google Maps
              </a>
              <a className="btn-like inline-flex items-center justify-center rounded-[10px] bg-[var(--accent)] px-4 py-2.5 text-center text-sm font-semibold text-[var(--on-accent)]" href={data.wazeUrl} target="_blank" rel="noopener">
                Navegar no Waze
              </a>
            </div>
            {destText.trim() && <RideButtons destName={destText.trim()} lat={data.dest?.lat} lon={data.dest?.lon} />}
          </div>
        )}
        {data?.ok && (
          <div className="mt-4">
            <p className="text-sm">
              <strong>{data.distanceKm?.toLocaleString("pt-BR")} km</strong> · cerca de <strong>{data.durationMin} min</strong>
              <span className="text-[var(--dim)]"> · de {data.originLabel} até {data.destLabel}</span>
            </p>
            <p className="mt-2 text-sm text-[var(--dim)]">
              {radares.length > 0 ? (
                <>
                  <strong className="text-[var(--text)]">
                    {radares.length === 1 ? "1 radar fixo neste trajeto" : `${radares.length} radares fixos neste trajeto`}
                  </strong>{" "}
                  ({radarCountsText}). A base pode não ter todos os radares — vale sempre a placa da via.
                </>
              ) : (
                "Nenhum radar fixo conhecido neste trajeto nas bases do DNIT e do MapaRadar — isso não garante que não haja fiscalização no caminho."
              )}
            </p>
            <div className="mt-4 grid gap-2">
              {!navOn ? (
                <button
                  type="button"
                  onClick={startNavigation}
                  className="btn-like inline-flex w-full items-center justify-center rounded-[10px] bg-[var(--accent)] px-5 py-3 text-base font-bold text-[var(--on-accent)]"
                >
                  Iniciar navegação
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => stopNavigation("Navegação encerrada. A rota traçada e o passo a passo continuam aqui embaixo.")}
                  className="btn-like inline-flex w-full items-center justify-center rounded-[10px] border border-[var(--bad)] px-5 py-3 text-base font-bold text-[var(--bad)]"
                >
                  Encerrar navegação
                </button>
              )}
              <div className="grid grid-cols-2 gap-2">
                <a className="btn-like inline-flex items-center justify-center rounded-[10px] border border-[var(--accent)] px-4 py-2.5 text-center text-sm font-semibold text-[var(--accent-2)]" href={data.mapsUrl} target="_blank" rel="noopener">
                  Navegar no Google Maps
                </a>
                <a className="btn-like inline-flex items-center justify-center rounded-[10px] border border-[var(--accent)] px-4 py-2.5 text-center text-sm font-semibold text-[var(--accent-2)]" href={data.wazeUrl} target="_blank" rel="noopener">
                  Navegar no Waze
                </a>
              </div>
              <p className="text-xs text-[var(--dim)]">
                “Iniciar navegação” acompanha você aqui dentro do app. No celular, os botões do Google Maps e do Waze abrem o aplicativo correspondente, se estiver instalado; no computador, abrem a versão web. No Waze, a navegação sai de onde você estiver quando ele abrir. Prefere ir de carro de aplicativo? Chame o Uber ou a 99 aqui mesmo:
              </p>
              <RideButtons destName={data.destLabel ?? destText.trim()} lat={data.dest?.lat} lon={data.dest?.lon} />
            </div>
            {(navOn || navMsg) && (
              <div className="mt-4 rounded-[10px] border border-[var(--accent)] bg-[var(--surface-2)] px-4 py-3" aria-live="polite">
                {navOn && !navPos && (
                  <p className="text-base font-semibold">Buscando a sua posição para navegar… permita o acesso à localização quando o aparelho perguntar.</p>
                )}
                {navOn && navPos && navInfo?.arrived && (
                  <>
                    <p className="font-display text-2xl font-bold text-[var(--accent-2)]">Você chegou ao destino</p>
                    <p className="mt-1 text-sm text-[var(--dim)]">{data.destLabel}. Toque em “Encerrar navegação” quando quiser parar o acompanhamento.</p>
                  </>
                )}
                {navOn && navPos && navInfo && !navInfo.arrived && (
                  <>
                    <p className="font-display text-2xl font-bold leading-snug">
                      {navInfo.nextStep
                        ? `Em ${fmtDistM(navInfo.distToNextM)}: ${navInfo.nextStep.text}`
                        : `Siga até ${data.destLabel}`}
                    </p>
                    {nextRadar && nextRadar.distToM <= 1000 && (
                      <p className="mt-1 text-base font-semibold text-[var(--warn)]">
                        Radar em {fmtDistM(nextRadar.distToM)} —{" "}
                        {nextRadar.radar.via ? `${nextRadar.radar.via} · ` : ""}
                        {nextRadar.radar.fonte === "DNIT" ? "DNIT (oficial)" : "MapaRadar (comunitário)"}
                        {nextRadar.radar.vel !== null && <> · limite de {nextRadar.radar.vel} km/h</>}
                      </p>
                    )}
                    <p className="mt-1 text-sm text-[var(--dim)]">
                      Faltam <strong className="text-[var(--text)]">{fmtDistM(navInfo.remainingM)}</strong>
                      {navInfo.remainingMin !== null && <> · cerca de <strong className="text-[var(--text)]">{fmtRemainingMin(navInfo.remainingMin)}</strong></>}
                    </p>
                    {navPos.speedKmh !== null && (
                      <p className="mt-2 font-display text-3xl font-bold leading-none" aria-label={`Você está a ${Math.round(navPos.speedKmh)} quilômetros por hora`}>
                        {Math.round(navPos.speedKmh)} <span className="text-base font-semibold text-[var(--dim)]">km/h</span>
                      </p>
                    )}
                    {navInfo.offRoute && (
                      <div className="mt-3">
                        <p className="text-sm text-[var(--warn)]">Você saiu da rota traçada. Quer que eu recalcule o caminho de onde você está agora?</p>
                        <div className="mt-2">
                          <GoldButton
                            onClick={() => {
                              setMapFailed(false);
                              route.mutate({
                                originText: "Minha localização",
                                originLat: navPos.lat,
                                originLon: navPos.lon,
                                destText: destText.trim().length >= 2 ? destText.trim() : data.destLabel,
                              });
                            }}
                            disabled={route.isPending}
                          >
                            {route.isPending ? "Recalculando…" : "Recalcular a rota daqui"}
                          </GoldButton>
                        </div>
                      </div>
                    )}
                  </>
                )}
                {navOn && (
                  <button
                    type="button"
                    onClick={toggleVoice}
                    aria-pressed={voiceOn}
                    className="btn-like mt-3 inline-flex items-center gap-2 rounded-[8px] border border-[var(--border)] px-3 py-2 text-sm font-semibold"
                  >
                    {voiceOn ? "🔊 Voz ligada" : "🔇 Voz desligada"}
                  </button>
                )}
                {navMsg && <p className="text-sm">{navMsg}</p>}
              </div>
            )}
            {showMap && data.origin && data.dest ? (
              <div className="mt-3 overflow-hidden rounded-[10px]">
                <MapViewer
                  places={[
                    ...(navOn && navPos ? [{ label: "Você", lat: navPos.lat, lng: navPos.lon }] : [{ label: "Origem", lat: data.origin.lat, lng: data.origin.lon }]),
                    { label: "Destino", lat: data.dest.lat, lng: data.dest.lon },
                  ]}
                  center={navOn && navPos ? { lat: navPos.lat, lng: navPos.lon } : undefined}
                  zoom={navOn && navPos ? 16 : undefined}
                  overlays={[
                    {
                      id: "rota",
                      data: {
                        type: "FeatureCollection",
                        features: [
                          {
                            type: "Feature",
                            properties: {},
                            geometry: {
                              type: "LineString",
                              coordinates: data.path.map(([lat, lon]) => [lon, lat]),
                            },
                          },
                        ],
                      },
                      layers: [
                        {
                          id: "rota-linha",
                          type: "line",
                          source: "rota",
                          paint: { "line-color": "#c9a227", "line-width": 4 },
                        },
                      ],
                    },
                  ]}
                  baseStyle="dark"
                  onUnavailable={() => setMapFailed(true)}
                  style={{ height: 320, width: "100%" }}
                />
              </div>
            ) : (
              <p className="mt-3 text-sm text-[var(--dim)]">
                O mapa não pôde ser exibido neste aparelho — a rota, a distância e o passo a passo estão logo abaixo.
              </p>
            )}
            {/* Passo a passo recolhível (padrão de 14/12/2026): a lista
                de instruções pode passar de 40 itens numa rota longa —
                nasce RECOLHIDA (regra geral de 14/12/2026 20:29 — toda
                área recolhe, com a linha explicativa no cabeçalho);
                aberta, fica em área limitada com rolagem própria e
                "Fechar ✕" no cabeçalho e no fim. Rota nova volta a
                nascer recolhida (resetKey). O destaque do passo atual
                na navegação é só visual — nada de estado mora dentro
                da lista. */}
            <CollapsibleListSection
              className="mt-4"
              title="Passo a passo da rota"
              count={data.steps.length}
              defaultOpen={false}
              resetKey={`${data.originLabel}->${data.destLabel}:${data.distanceKm ?? ""}`}
              hint="As instruções da rota, virada a virada, até chegar ao destino."
            >
            <ol className="space-y-2">
              {data.steps.map((s, i) => (
                <li
                  key={`${i}-${s.text}`}
                  aria-current={navOn && navInfo && i === navInfo.currentIdx ? "step" : undefined}
                  className={`flex gap-3 rounded-[8px] px-2 py-1.5 text-sm ${navOn && navInfo && i === navInfo.currentIdx ? "bg-[var(--surface-2)] font-semibold" : ""}`}
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--surface-2)] text-xs font-bold text-[var(--accent-2)]">{i + 1}</span>
                  <span>
                    {s.text}
                    {s.distanceM > 0 && <span className="text-[var(--dim)]"> · {s.distanceM >= 1000 ? `${(s.distanceM / 1000).toLocaleString("pt-BR", { maximumFractionDigits: 1 })} km` : `${s.distanceM} m`}</span>}
                  </span>
                </li>
              ))}
            </ol>
            </CollapsibleListSection>
          </div>
        )}
        {/* "Fechar ✕" também no fim (padrão das áreas recolhíveis):
            quem desceu até o passo a passo recolhe sem voltar ao topo. */}
        <div className="mt-4 text-center">
          <GhostButton onClick={() => setSectionOpen(false)}>Fechar ✕</GhostButton>
        </div>
      </div>
      )}
    </section>
  );
}

// ---------------------------------------------------------------------------
// Airport orientation — an IN-APP guide (owner correction, Dec/2026): pick
// the airport (or let GPS detect it), tap a category, and the places of
// that airport in that category appear right here as cards, served by the
// `airportPlaces` server action (Google Places around the hub's point).
// Each card's "Guiar até lá" reuses the "Ir agora" route flow (onGoNow →
// planRoute + MapViewer inside the app). Nothing in this section sends
// the traveller to another site; the only external link is the discreet
// official-site link in the footer.

type AirportPlace = {
  name: string;
  notaAxis: number | null;
  rExt: number | null;
  rExt10: number | null;
  nAval: number | null;
  endereco: string | null;
  openNow: boolean | null;
  lat: number;
  lng: number;
  distanceKm: number;
};

function AirportPlaceCard({
  place,
  hub,
  userPos,
  onGoNow,
}: {
  place: AirportPlace;
  hub: AirportHub;
  userPos: { lat: number; lon: number } | null;
  onGoNow: GoNow;
}) {
  const distUserM = userPos ? haversineM(userPos, { lat: place.lat, lon: place.lng }) : null;
  return (
    <article className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="font-display text-xl font-semibold">{place.name}</h3>
          {place.rExt10 !== null && (
            <p className="text-sm text-[var(--dim)]">
              Nota de quem já foi: {place.rExt10.toLocaleString("pt-BR")}/10
              {place.nAval !== null ? ` em ${place.nAval.toLocaleString("pt-BR")} avaliações` : ""}
            </p>
          )}
          {place.endereco && <p className="text-sm text-[var(--dim)]">{place.endereco}</p>}
          {place.openNow !== null && (
            <p className={`text-sm font-medium ${place.openNow ? "text-[var(--ok)]" : "text-[var(--bad)]"}`}>
              {place.openNow ? "Aberto agora" : "Fechado agora"}
            </p>
          )}
          {distUserM !== null && (
            <p className="text-sm font-medium text-[var(--accent-2)]">
              {distUserM < 1000
                ? `a ${Math.max(10, Math.round(distUserM / 10) * 10)} m de você`
                : `a ${(distUserM / 1000).toLocaleString("pt-BR", { maximumFractionDigits: 1 })} km de você`}
            </p>
          )}
        </div>
        <div className="shrink-0 text-right">
          {place.notaAxis !== null ? (
            <p className="font-display text-3xl font-bold text-[var(--accent-2)]">{place.notaAxis.toFixed(1)}</p>
          ) : (
            <p className="font-display text-xl font-bold text-[var(--accent-2)]">Em coleta</p>
          )}
          <p className="text-xs text-[var(--dim)]">Nota AXIS</p>
        </div>
      </div>
      <button
        type="button"
        className="btn-like mt-3 inline-flex w-full items-center justify-center rounded-[10px] bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-[var(--on-accent)]"
        onClick={() =>
          onGoNow({
            text: place.endereco ? `${place.name}, ${place.endereco}` : `${place.name} — Aeroporto ${hub.mapsName} (${hub.iata})`,
            lat: place.lat,
            lon: place.lng,
          })
        }
        aria-label={`Guiar até ${place.name} (rota dentro da Axis Viaje)`}
      >
        Guiar até lá
      </button>
    </article>
  );
}

function AirportSection({
  onGoNow,
  pick,
}: {
  onGoNow: GoNow;
  pick: { iata: string | null; category: string | null; nonce: number } | null;
}) {
  const [hubIata, setHubIata] = useState("GRU");
  const [detected, setDetected] = useState<string | null>(null);
  const [userPos, setUserPos] = useState<{ lat: number; lon: number } | null>(null);
  const [category, setCategory] = useState<string | null>(null);
  // Seção inteira recolhível (regra geral de 14/12/2026 20:29 — toda
  // área recolhe): a seção nasce FECHADA atrás da barra dourada
  // "Aeroporto", com a linha explicativa; o atalho externo (pick do
  // "Ir agora") abre a seção, para o toque não cair numa área fechada.
  const [sectionOpen, setSectionOpen] = useState(false);
  // Lista de lugares recolhível (padrão de 14/12/2026): nasce FECHADA
  // também — mesmo depois de tocar numa categoria, a lista espera o
  // toque no cabeçalho dela; aberta, fica em área limitada com
  // rolagem própria e "Fechar ✕" no cabeçalho e no fim.
  const [resultsOpen, setResultsOpen] = useState(false);
  const hub = AIRPORT_HUBS.find((h) => h.iata === hubIata) ?? AIRPORT_HUBS[0];

  const search = useMutation({
    mutationFn: (vars: { hub: AirportHub; category: string }) =>
      api.airportPlaces({
        iata: vars.hub.iata,
        mapsName: vars.hub.mapsName,
        lat: vars.hub.lat,
        lng: vars.hub.lng,
        category: vars.category as "gates" | "vip" | "food" | "shops" | "parking",
      }),
    onError: () => {},
  });

  const runCategory = (target: AirportHub, categoryId: string) => {
    setCategory(categoryId);
    search.mutate({ hub: target, category: categoryId });
  };

  // GPS detection when the section opens: if the traveller is within
  // ~3 km of one of the 20 hubs, preselect it and say where they are.
  // Silent on denial/unavailability — the manual selector always works,
  // and the position is reused only to show the distance on each card.
  useEffect(() => {
    if (!("geolocation" in navigator)) return;
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const coords = { lat: pos.coords.latitude, lon: pos.coords.longitude };
        setUserPos(coords);
        let best: { hub: AirportHub; distM: number } | null = null;
        for (const h of AIRPORT_HUBS) {
          const distM = haversineM(coords, { lat: h.lat, lon: h.lng });
          if (distM <= 3000 && (best === null || distM < best.distM)) best = { hub: h, distM };
        }
        if (best) {
          setHubIata(best.hub.iata);
          setDetected(`Você está em: Aeroporto de ${airportShortName(best.hub)} (${best.hub.iata})`);
        }
      },
      () => {},
      { enableHighAccuracy: false, timeout: 8000, maximumAge: 60000 },
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Shortcuts from the "Ir agora" airport card: land here with the hub
  // (and the category, when the tap was on one) already selected.
  const pickNonceRef = useRef(0);
  useEffect(() => {
    if (!pick || pick.nonce === pickNonceRef.current) return;
    pickNonceRef.current = pick.nonce;
    const fallback = AIRPORT_HUBS.find((h) => h.iata === hubIata) ?? AIRPORT_HUBS[0];
    const target = (pick.iata ? AIRPORT_HUBS.find((h) => h.iata === pick.iata) : undefined) ?? fallback;
    if (!target) return;
    // Atalho externo: a pessoa tocou num cartão de aeroporto fora
    // daqui — a seção ABRE (e a lista também, quando veio categoria),
    // senão o toque cairia numa barra fechada, sem mostrar nada.
    setSectionOpen(true);
    if (pick.iata) {
      setHubIata(target.iata);
      setDetected(null);
    }
    if (pick.category) {
      setResultsOpen(true);
      runCategory(target, pick.category);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pick]);

  if (!hub) return null;
  const data = search.data;
  const categoryLabel = AIRPORT_CATEGORIES.find((c) => c.id === category)?.label ?? null;
  const showResults = category !== null && (search.isPending || search.isError || data !== undefined);

  return (
    <section className="mb-12">
      {/* Barra dourada da seção (regra geral de 14/12/2026 20:29 —
          toda área recolhe): mesmo visual do CollapsibleListSection
          (título + seta + filete dourado + "Fechar ✕" quando aberta),
          com a linha explicativa visível no estado recolhido. O
          conteúdo (seletor, categorias, resultados e o rodapé) só
          monta quando a seção abre — todo o estado mora neste
          componente, então fechar e reabrir não perde nada. */}
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => setSectionOpen((value) => !value)}
          aria-expanded={sectionOpen}
          className="flex min-w-0 flex-1 items-center justify-between gap-3 text-left"
        >
          <span className="font-display text-2xl font-semibold text-[var(--text)]">
            Aeroporto{sectionOpen ? "" : " — toque para ver"}
          </span>
          <ToggleChevron open={sectionOpen} />
        </button>
        {sectionOpen && (
          <GhostButton onClick={() => setSectionOpen(false)} aria-expanded={true}>
            Fechar ✕
          </GhostButton>
        )}
      </div>
      {!sectionOpen && (
        <p className="mt-1 text-sm text-[var(--dim)]">
          Orientações de embarque e desembarque e lugares para comer, esperar e resolver imprevistos dentro do aeroporto.
        </p>
      )}
      <div className="mt-3 h-px w-16 bg-[var(--accent)]" />
      {sectionOpen && (
      <div className="mt-4 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4">
        <p className="mb-4 text-sm text-[var(--dim)]">
          Escolha o aeroporto e o que você procura: a Axis Viaje mostra as opções aqui dentro e traça a rota no mapa do app.
        </p>
        <Field label="Aeroporto">
          <select
            className={inputCls}
            value={hubIata}
            onChange={(e) => {
              setHubIata(e.target.value);
              setDetected(null);
              setCategory(null);
              search.reset();
            }}
            aria-label="Aeroporto"
          >
            {AIRPORT_HUBS.map((h) => (
              <option key={h.iata} value={h.iata}>
                {h.name} ({h.iata})
              </option>
            ))}
          </select>
        </Field>
        {detected && <p className="mt-2 text-sm font-medium text-[var(--accent-2)]">{detected}</p>}
        <p className="mt-4 text-sm font-medium">O que você procura lá dentro?</p>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          {AIRPORT_CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              className={
                category === c.id
                  ? "btn-like inline-flex items-center justify-center rounded-[10px] bg-[var(--accent)] px-4 py-3 text-center text-sm font-bold text-[var(--on-accent)]"
                  : "btn-like inline-flex items-center justify-center rounded-[10px] border border-[var(--accent)] px-4 py-3 text-center text-sm font-semibold text-[var(--accent-2)]"
              }
              onClick={() => runCategory(hub, c.id)}
              aria-label={`${c.label} no aeroporto ${hub.name} (${hub.iata})`}
              aria-pressed={category === c.id}
            >
              {c.label}
            </button>
          ))}
        </div>

        {showResults && (
          <div className="mt-4">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setResultsOpen((value) => !value)}
                aria-expanded={resultsOpen}
                className="flex min-w-0 flex-1 items-center justify-between gap-3 text-left"
              >
                <span className="font-display text-lg font-semibold">
                  {categoryLabel ?? "Lugares"} no aeroporto ({data ? data.places.length : "…"}){resultsOpen ? "" : " — toque para ver"}
                </span>
                <ToggleChevron open={resultsOpen} />
              </button>
              {resultsOpen && (
                <GhostButton onClick={() => setResultsOpen(false)} aria-expanded={true}>
                  Fechar ✕
                </GhostButton>
              )}
            </div>
            {resultsOpen && (
              <div className="mt-3 max-h-[62vh] overflow-y-auto pr-1">
                {search.isPending && <p className="text-sm text-[var(--dim)]">Procurando dentro do aeroporto…</p>}
                {search.isError && (
                  <p className="text-sm text-[var(--bad)]">
                    Não consegui consultar os lugares do aeroporto agora. Confira a conexão e toque na categoria de novo.
                  </p>
                )}
                {data && data.places.length === 0 && data.aviso && <p className="text-sm text-[var(--dim)]">{data.aviso}</p>}
                {data && data.places.length > 0 && (
                  <div className="space-y-4">
                    {data.places.map((p) => (
                      <AirportPlaceCard key={`${p.name}-${p.lat}-${p.lng}`} place={p} hub={hub} userPos={userPos} onGoNow={onGoNow} />
                    ))}
                  </div>
                )}
                <div className="mt-4 text-center">
                  <GhostButton onClick={() => setResultsOpen(false)}>Fechar ✕</GhostButton>
                </div>
              </div>
            )}
          </div>
        )}

        <div className="mt-4 border-t border-[var(--border)] pt-3">
          <a
            className="text-sm font-medium text-[var(--accent-2)] underline decoration-[var(--accent)] underline-offset-4"
            href={airportSiteUrl(hub)}
            target="_blank"
            rel="noopener"
            aria-label={`Site oficial do aeroporto ${hub.name} (${hub.iata})`}
          >
            Site oficial do aeroporto
          </a>
          <p className="mt-2 text-xs text-[var(--dim)]">
            Portões e salas mudam: confirme o seu portão no cartão de embarque e nos painéis do aeroporto.
          </p>
        </div>
        <div className="mt-4 text-center">
          <GhostButton onClick={() => setSectionOpen(false)}>Fechar ✕</GhostButton>
        </div>
      </div>
      )}
    </section>
  );
}
