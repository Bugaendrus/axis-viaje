import { useEffect, useRef, useState, type RefObject } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { SafeAreaTopScrim } from "@hatch/space-sdk/client";
import { MapViewer } from "@hatch/space-sdk/map";
import { actionFields } from "@hatch/space-sdk/fields" with { type: "macro" };
import type { Actions } from "../../server/src/actions";
import { api } from "./api";
import {
Field,
GhostButton,
GoldButton,
IMAGES,
MACROS,
PROFILES,
SectionTitle,
StatusPill,
TRANSPORTS,
TICKET_BANDS,
fmtBRL,
getClientToken,
inputCls,
setClientToken,
type Catalog,
type Client,
type Hotel,
type TripResult,
} from "./ui";
import { AIRPORTS } from "./airports";
import { OwnerSection } from "./Owner";

const FIELDS = actionFields<typeof Actions>();

const SNAPSHOT_NOTE =
  "Preços de voo com snapshot: Decolar, consultados em 10/12/2026 para a janela de 12–16/02/2027 saindo de Fortaleza. Diárias: snapshot Agoda e fontes oficiais, mesma consulta. Para outras origens, tempos e custos são estimados pela distância — confira sempre no contato direto.";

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

  const accountRef = useRef<HTMLDivElement>(null);
  const hotelsRef = useRef<HTMLDivElement>(null);

  const logout = useMutation({
    mutationFn: (t: string) => api.logoutClient({ token: t }),
    onError: () => {},
    onSettled: () => {
      setClientToken(null);
      setToken(null);
      queryClient.invalidateQueries({ queryKey: ["session"] });
    },
  });

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <SafeAreaTopScrim backgroundColor="var(--bg)" />
      <main className="mx-auto w-full max-w-3xl px-4 pb-16">
        {/* Account strip — no app-name header: the shell shows the title. */}
        <div className="flex flex-wrap items-center justify-between gap-2 py-4">
          {client ? (
            <>
              <p className="text-sm">
                Olá, <strong>{client.name.split(" ")[0]}</strong> · <span className="text-[var(--dim)]">{client.code}</span>
              </p>
              <div className="flex gap-2">
                <GhostButton onClick={() => accountRef.current?.scrollIntoView({ behavior: "smooth" })}>Meu cadastro</GhostButton>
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
              <p className="text-sm text-[var(--dim)]">Curadoria de viagens com score próprio e reserva direta, sem intermediário.</p>
              <GoldButton onClick={() => accountRef.current?.scrollIntoView({ behavior: "smooth" })}>Criar cadastro / Entrar</GoldButton>
            </>
          )}
        </div>

        <div ref={accountRef} className="scroll-mt-4">
          <AccountSection
            client={client}
            catalog={catalog.data}
            onAuth={(t) => {
              setClientToken(t);
              setToken(t);
            }}
          />
        </div>

        <SearchSection
          client={client}
          token={token}
          catalog={catalog.data}
          hotelsRef={hotelsRef}
        />

        <RouteSection />

        <AirportSection />

        <OwnerSection ownerConfigured={catalog.data?.ownerConfigured ?? false} />
      </main>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Account: register / login / profile. First step for the client.

function AccountSection({
  client,
  catalog,
  onAuth,
}: {
  client: Client | null;
  catalog: Catalog | undefined;
  onAuth: (token: string) => void;
}) {
  const motivations = catalog?.motivations ?? [];
  const [mode, setMode] = useState<"register" | "login">("register");
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", email: "", whatsapp: "", homeCity: "", motivation: "descanso", profile: "intermediaria", password: "", confirm: "" });
  const [login, setLogin] = useState({ email: "", password: "" });
  const [editing, setEditing] = useState(false);
  const [editForm, setEditForm] = useState({ name: "", whatsapp: "", homeCity: "", motivation: "descanso", profile: "intermediaria" });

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
    return (
      <section className="mb-10 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-5">
        <SectionTitle sub="A sua conta fica guardada no servidor: entre de qualquer aparelho com e-mail e senha. A cidade do cadastro é só a origem padrão — em cada pesquisa você pode trocar a origem, inclusive para o exterior.">
          Meu cadastro
        </SectionTitle>
        {!editing ? (
          <div className="space-y-1.5 text-sm">
            <p><strong>{client.name}</strong> · {client.code}</p>
            <p className="text-[var(--dim)]">{client.email} · WhatsApp {client.whatsapp}</p>
            <p className="text-[var(--dim)]">
              Cidade de origem padrão: {client.homeCity} · Motivação: {motivations.find((m) => m.id === client.motivation)?.label ?? client.motivation} · Perfil: {PROFILES.find((p) => p.id === client.profile)?.label ?? client.profile}
            </p>
            <div className="pt-3">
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
      </section>
    );
  }

  return (
    <section className="mb-10 rounded-[var(--radius)] border border-[var(--accent)] bg-[var(--surface)] p-5">
      <SectionTitle sub="Primeiro passo: com a conta criada, as suas pesquisas e indicações ficam registradas e você entra de qualquer aparelho. Para a equipe interna da AXIS, o acesso é direto pela Área do Proprietário, no fim da página.">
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
      {error && <p role="alert" className="mt-3 text-sm text-[var(--bad)]">{error}</p>}
    </section>
  );
}

// ---------------------------------------------------------------------------
// Trip search + verdict + lodging.

interface GpsState {
  lat: number;
  lon: number;
  label: string | null;
}

function SearchSection({
  client,
  token,
  catalog,
  hotelsRef,
}: {
  client: Client | null;
  token: string | null;
  catalog: Catalog | undefined;
  hotelsRef: RefObject<HTMLDivElement | null>;
}) {
  const origins = catalog?.origins ?? [];
  const motivations = catalog?.motivations ?? [];
  const [originMode, setOriginMode] = useState<"listed" | "gps" | "text">("listed");
  const [originId, setOriginId] = useState("for");
  const [originText, setOriginText] = useState("");
  const [gps, setGps] = useState<GpsState | null>(null);
  const [gpsMsg, setGpsMsg] = useState<string | null>(null);
  const [macro, setMacro] = useState("nordeste");
  const [microText, setMicroText] = useState("Rio Grande do Norte – Litoral Norte");
  const [teto, setTeto] = useState("6000");
  const [diarias, setDiarias] = useState("4");
  const [motivation, setMotivation] = useState("descanso");
  const [profile, setProfile] = useState("intermediaria");
  const [transport, setTransport] = useState("auto");
  const [evRange, setEvRange] = useState("300");
  const [evConsumption, setEvConsumption] = useState("15");
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<TripResult[] | null>(null);
  const [bestId, setBestId] = useState<string | null>(null);
  const [microNote, setMicroNote] = useState<string | null>(null);
  const [selectedDest, setSelectedDest] = useState<string | null>(null);
  const [searchedProfile, setSearchedProfile] = useState("intermediaria");
  const [pinHotelId, setPinHotelId] = useState<number | null>(null);
  const [hotelQuery, setHotelQuery] = useState("");
  const [hotelMatches, setHotelMatches] = useState<{ hotelId: number; destId: string; destName: string; name: string; tipo: string | null }[]>([]);
  const [hotelSearchMsg, setHotelSearchMsg] = useState<string | null>(null);
  const [ticketBand, setTicketBand] = useState(1);

  // Defaults from the client account (home city is only the default origin).
  useEffect(() => {
    if (!client || origins.length === 0) return;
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

  const locate = () => {
    if (!("geolocation" in navigator)) {
      setGpsMsg("Este aparelho não oferece localização por GPS. Escolha a cidade na lista ou digite a origem.");
      return;
    }
    setGpsMsg("Buscando a sua posição…");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const coords = { lat: pos.coords.latitude, lon: pos.coords.longitude };
        setGps({ ...coords, label: null });
        setOriginMode("gps");
        reverse.mutate(coords, {
          onSuccess: (res) => {
            setGps({ ...coords, label: res.label });
            setGpsMsg(
              res.label
                ? `Você está em: ${res.label}. As pesquisas passam a sair deste ponto exato.`
                : "Posição encontrada. As pesquisas passam a sair deste ponto exato.",
            );
          },
          onError: () => setGpsMsg("Posição encontrada. As pesquisas passam a sair deste ponto exato."),
        });
      },
      () => {
        setGpsMsg(
          "Não consegui acessar o GPS. Sem a localização ativada, o app não sabe onde você está e usa a cidade de origem escolhida nesta pesquisa (ou a do seu cadastro) como ponto de partida para distâncias, tempos e preços. Para usar o ponto exato, toque em localizar e permita o acesso à localização.",
        );
      },
      { enableHighAccuracy: true, timeout: 12000 },
    );
  };

  const search = useMutation({
    mutationFn: () => {
      const listed = origins.find((o) => o.id === originId);
      return api.searchTrip({
        token,
        originId: originMode === "listed" ? originId : null,
        originLabel:
          originMode === "gps" ? (gps?.label ?? "Minha localização") : originMode === "text" ? originText : (listed?.nome ?? originId),
        originLat: originMode === "gps" ? (gps?.lat ?? null) : null,
        originLon: originMode === "gps" ? (gps?.lon ?? null) : null,
        macro,
        microText,
        teto: Number(teto) || 0,
        diarias: Number(diarias) || 0,
        motivation,
        profile,
        transport,
        evRange: Number(evRange) || 300,
        evConsumption: Number(evConsumption) || 15,
      });
    },
    onSuccess: (res) => {
      if (!res.ok) {
        setError(res.error);
        setResults(null);
        return;
      }
      setError(null);
      setResults(res.results);
      setBestId(res.bestId);
      setMicroNote(res.microNote);
      setSearchedProfile(profile);
      setPinHotelId(null);
      const best = res.results.find((r) => r.destId === res.bestId) ?? res.results.find((r) => r.inScope) ?? res.results[0];
      setSelectedDest(best?.destId ?? null);
    },
    onError: () => setError("A pesquisa falhou. Confira a conexão e tente de novo."),
  });

  const hotelSearch = useMutation({
    mutationFn: (q: string) => api.searchHotels({ query: q }),
    onSuccess: (res) => {
      setHotelMatches(res.matches);
      setHotelSearchMsg(
        res.matches.length === 0
          ? "Nenhuma casa da base combina com esse nome. Confira a grafia ou pesquise pela região — a base cresce a cada coleta."
          : null,
      );
    },
    onError: () => setHotelSearchMsg("A busca de hospedagem falhou. Tente de novo."),
  });

  const hotels = useQuery({
    queryKey: ["hotels", selectedDest, searchedProfile, pinHotelId],
    queryFn: () => api.listHotels({ destId: selectedDest ?? "", profile: searchedProfile, pinHotelId }),
    enabled: selectedDest !== null,
  });
  const estabs = useQuery({
    queryKey: ["estabs", selectedDest, ticketBand],
    queryFn: () => api.listEstablishments({ destId: selectedDest ?? "", ticketBand }),
    enabled: selectedDest !== null,
  });

  const best = results?.find((r) => r.destId === bestId) ?? null;
  const selected = results?.find((r) => r.destId === selectedDest) ?? null;

  return (
    <section className="mb-12">
      <SectionTitle sub="Escolha a macrorregião e digite a microrregião ou a cidade — por exemplo, Nordeste e “Rio Grande do Norte – Litoral Norte”. O veredito aponta o destino mais viável dentro da região escolhida.">
        Pesquisar a viagem
      </SectionTitle>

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
          <Field label="Cidade de origem (qualquer cidade, inclusive no exterior)">
            <input {...FIELDS.searchTrip.originLabel} className={inputCls} placeholder="Ex.: Nova York, Lisboa, Natal…" value={originText} onChange={(e) => setOriginText(e.target.value)} />
          </Field>
        )}
        {originMode === "gps" && (
          <div>
            <GoldButton onClick={locate}>Localizar-me agora</GoldButton>
            {gpsMsg && <p className="mt-2 text-sm text-[var(--dim)]">{gpsMsg}</p>}
            {!gpsMsg && (
              <p className="mt-2 text-sm text-[var(--dim)]">
                Sem o GPS ativado, o app não sabe onde você está e usa a cidade de origem da pesquisa como ponto de partida. Tocando em localizar e permitindo o acesso, tudo passa a ser calculado do lugar exato onde você está.
              </p>
            )}
          </div>
        )}
      </div>

      <form
        className="grid gap-4 sm:grid-cols-2"
        onSubmit={(e) => {
          e.preventDefault();
          if (originMode === "text" && originText.trim().length < 2) {
            setError("Digite a cidade de origem para pesquisar.");
            return;
          }
          if (originMode === "gps" && !gps) {
            setError("Toque em “Localizar-me agora” antes de pesquisar, ou escolha a cidade na lista.");
            return;
          }
          if (!(Number(teto) >= 300)) {
            setError("Informe um teto de pelo menos R$ 300 para a viagem.");
            return;
          }
          search.mutate();
        }}
      >
        <Field label="Macrorregião">
          <select className={inputCls} value={macro} onChange={(e) => setMacro(e.target.value)} aria-label="Macrorregião">
            {MACROS.map((m) => (
              <option key={m.id} value={m.id}>{m.label}</option>
            ))}
          </select>
        </Field>
        <Field label="Microrregião ou cidade" hint="Texto livre: ex. “Pernambuco – região de Porto de Galinhas”.">
          <input {...FIELDS.searchTrip.microText} className={inputCls} value={microText} onChange={(e) => setMicroText(e.target.value)} />
        </Field>
        <Field label="Teto da viagem (R$, por pessoa)">
          <input {...FIELDS.searchTrip.teto} className={inputCls} type="number" inputMode="numeric" value={teto} onChange={(e) => setTeto(e.target.value)} />
        </Field>
        <Field label="Diárias">
          <input {...FIELDS.searchTrip.diarias} className={inputCls} type="number" inputMode="numeric" value={diarias} onChange={(e) => setDiarias(e.target.value)} />
        </Field>
        <Field label="Motivação">
          <select className={inputCls} value={motivation} onChange={(e) => setMotivation(e.target.value)} aria-label="Motivação">
            {motivations.map((m) => (
              <option key={m.id} value={m.id}>{m.label}</option>
            ))}
          </select>
        </Field>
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
      {error && <p role="alert" className="mt-3 text-sm text-[var(--bad)]">{error}</p>}

      <form
        className="mt-6 flex flex-wrap items-end gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          if (hotelQuery.trim().length >= 2) hotelSearch.mutate(hotelQuery.trim());
        }}
      >
        <div className="min-w-56 flex-1">
          <Field label="Procurando uma casa específica? Digite o nome do hotel ou da pousada" hint="Pode digitar com erro — ex.: “Buganha Paradise” acha a Pousada Bugaendrus. A casa encontrada aparece primeiro no leque.">
            <input {...FIELDS.searchHotels.query} className={inputCls} value={hotelQuery} onChange={(e) => setHotelQuery(e.target.value)} aria-label="Nome do hotel ou pousada" placeholder="Ex.: Siri Paraíso Hotel" />
          </Field>
        </div>
        <GoldButton type="submit" disabled={hotelSearch.isPending}>Buscar casa</GoldButton>
      </form>
      {hotelSearchMsg && <p className="mt-2 text-sm text-[var(--dim)]">{hotelSearchMsg}</p>}
      {hotelMatches.length > 0 && (
        <ul className="mt-2 space-y-2">
          {hotelMatches.map((m) => (
            <li key={m.hotelId}>
              <button
                type="button"
                className="w-full rounded-[10px] border border-[var(--accent)] bg-[var(--surface)] px-4 py-3 text-left"
                onClick={() => {
                  setSelectedDest(m.destId);
                  setPinHotelId(m.hotelId);
                  setSearchedProfile(profile);
                  hotelsRef.current?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                <strong>{m.name}</strong>
                <span className="block text-sm text-[var(--dim)]">{m.tipo ?? ""} · {m.destName} — tocar para ver primeiro no leque</span>
              </button>
            </li>
          ))}
        </ul>
      )}

      {results && (
        <div className="mt-8">
          {microNote && <p className="mb-4 rounded-[10px] border border-[var(--warn)] px-4 py-3 text-sm text-[var(--warn)]">{microNote}</p>}
          {best && <VerdictCard result={best} />}
          <div className="mt-6 space-y-3">
            {results.map((r) => (
              <DestinationRow
                key={r.destId}
                result={r}
                isBest={r.destId === bestId}
                isSelected={r.destId === selectedDest}
                onSelect={() => {
                  setSelectedDest(r.destId);
                  setPinHotelId(null);
                }}
              />
            ))}
          </div>
          <p className="mt-4 text-xs text-[var(--dim)]">{SNAPSHOT_NOTE}</p>
        </div>
      )}

      {selectedDest && (
        <div ref={hotelsRef} className="mt-10 scroll-mt-4">
          <SectionTitle sub={selected ? `Leque de ${selected.name} — reserva direta com a casa, sem passar por OTA. Ao tocar num contato, a sua indicação fica registrada com o código da casa.` : undefined}>
            Hospedagens
          </SectionTitle>
          {hotels.isPending && <p className="text-sm text-[var(--dim)]">Carregando o leque…</p>}
          {hotels.error && <p className="text-sm text-[var(--bad)]">Não consegui carregar o leque agora. Tente de novo.</p>}
          {hotels.data && hotels.data.hotels.length > 0 && (
            <p className="mb-4 text-sm text-[var(--dim)]">
              A base curada da AXIS tem <strong className="text-[var(--text)]">{hotels.data.hotels.length} {hotels.data.hotels.length === 1 ? "opção" : "opções"}</strong>
              {selected ? <> para {selected.name}</> : null} — todas estão no leque abaixo, ranqueadas pela Nota AXIS. Achou pouco? Peça mais opções no quadro logo depois do leque: o pedido fica registrado e é ele que manda a equipe ampliar a base deste destino.
            </p>
          )}
          <div className="space-y-4">
            {hotels.data?.hotels.map((h) => (
              <HotelCard key={h.id} hotel={h} token={token} pinned={h.id === pinHotelId} />
            ))}
          </div>
          {hotels.data && hotels.data.hotels.length === 0 && (
            <p className="text-sm text-[var(--dim)]">Ainda não há hospedagens coletadas para este destino.</p>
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

          {(estabs.data?.establishments.length ?? 0) > 0 && (
            <div className="mt-10">
              <SectionTitle sub="Para usar já no destino: casas ranqueadas pela Nota AXIS para a faixa de gasto escolhida.">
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
              <div className="space-y-3">
                {estabs.data?.establishments.map((e) => (
                  <article key={e.id} className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-semibold">{e.name}</h3>
                        <p className="text-sm text-[var(--dim)]">{e.tipo} · ticket médio {fmtBRL(e.ticket)}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-display text-2xl font-bold text-[var(--accent-2)]">{e.notaAxis.toFixed(1)}</p>
                        <p className="text-xs text-[var(--dim)]">Nota AXIS</p>
                      </div>
                    </div>
                    {e.pq && <p className="mt-2 text-sm text-[var(--dim)]">{e.pq}</p>}
                    {e.ressalvas.length > 0 && (
                      <ul className="mt-2 space-y-1">
                        {e.ressalvas.map((r) => (
                          <li key={r} className="text-xs text-[var(--warn)]">Ressalva: {r}</li>
                        ))}
                      </ul>
                    )}
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}

function VerdictCard({ result }: { result: TripResult }) {
  const img = result.img ? IMAGES[result.img] : undefined;
  return (
    <article className="overflow-hidden rounded-[var(--radius)] border border-[var(--accent)] bg-[var(--surface)]">
      {img && <img src={img} alt={result.alt ?? ""} className="h-44 w-full object-cover sm:h-56" />}
      <div className="p-5">
        <p className="text-xs font-semibold tracking-wide text-[var(--accent-2)]">DESTINO MAIS VIÁVEL DA REGIÃO</p>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
          <h3 className="font-display text-3xl font-bold">{result.name}</h3>
          <div className="text-right">
            <p className="font-display text-5xl font-extrabold text-[var(--accent-2)]">{result.iamx.toFixed(2)}</p>
            <p className="text-xs text-[var(--dim)]">Score AXIS (0 a 1)</p>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <StatusPill status={result.status} />
          <span className="text-sm text-[var(--dim)]">{result.microLabel}</span>
          <span className="text-sm text-[var(--dim)]">
            Custo estimado {fmtBRL(result.custo)} · {result.mode === "voo" ? "de avião" : result.mode === "carro" ? "de carro" : "de carro elétrico"} · ~{result.tempo.toLocaleString("pt-BR")}h porta a porta
          </span>
        </div>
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
        {result.flight && (
          <p className="mt-3 text-sm text-[var(--dim)]">
            Voo do snapshot: {result.flight.cia}, {fmtBRL(result.flight.preco)} ida e volta — ida {result.flight.idaTxt}; volta {result.flight.voltaTxt}.
          </p>
        )}
        {result.snapUsed && result.snapNote && <p className="mt-2 text-sm text-[var(--dim)]">{result.snapNote}</p>}
      </div>
    </article>
  );
}

function DestinationRow({
  result,
  isBest,
  isSelected,
  onSelect,
}: {
  result: TripResult;
  isBest: boolean;
  isSelected: boolean;
  onSelect: () => void;
}) {
  const img = result.img ? IMAGES[result.img] : undefined;
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`flex w-full items-center gap-4 rounded-[var(--radius)] border bg-[var(--surface)] p-3 text-left ${isSelected ? "border-[var(--accent)]" : "border-[var(--border)]"}`}
      aria-pressed={isSelected}
    >
      {img && <img src={img} alt={result.alt ?? ""} className="h-16 w-20 shrink-0 rounded-[8px] object-cover" />}
      <span className="min-w-0 flex-1">
        <span className="flex flex-wrap items-center gap-2">
          <strong>{result.name}</strong>
          {isBest && <span className="rounded-full bg-[var(--accent)] px-2 py-0.5 text-xs font-bold text-[var(--on-accent)]">MAIS VIÁVEL</span>}
          {!result.inScope && <span className="text-xs text-[var(--dim)]">fora da microrregião digitada</span>}
        </span>
        <span className="mt-0.5 block text-sm text-[var(--dim)]">
          {fmtBRL(result.custo)} · {result.mode === "voo" ? "avião" : result.mode === "carro" ? "carro" : "elétrico"} · ~{result.tempo.toLocaleString("pt-BR")}h
          {result.carImpossible ? " · sem estrada viável: foi de avião" : ""}
        </span>
      </span>
      <span className="shrink-0 text-right">
        <span className="font-display block text-2xl font-bold text-[var(--accent-2)]">{result.iamx.toFixed(2)}</span>
        <StatusPill status={result.status} />
      </span>
    </button>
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
        Hoje o leque vem da base curada da AXIS — é por isso que alguns destinos ainda têm poucas casas. Com as APIs de hospedagem contratadas, essa base passa a ser alimentada automaticamente e o leque cresce muito. Até lá — e também depois — é aqui que você pede: toque no botão, diga o que procura, e o pedido fica registrado no servidor para a equipe ampliar a base deste destino. É esse registro que mostra onde a demanda está.
      </p>
      {done ? (
        <p role="status" className="mt-3 rounded-[10px] border border-[var(--ok)] px-3 py-2 text-sm text-[var(--ok)]">
          Pedido registrado: {done}. A equipe da AXIS foi avisada e vai ampliar o leque de {destName}. Quando as novas casas entrarem na base, elas aparecem aqui, ranqueadas pela Nota AXIS.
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

function HotelCard({ hotel, token, pinned }: { hotel: Hotel; token: string | null; pinned: boolean }) {
  const [checkin, setCheckin] = useState("");
  const [checkout, setCheckout] = useState("");
  const [record, setRecord] = useState<{ code: string; voucherCode: string } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const contact = useMutation({
    mutationFn: (channel: "whatsapp" | "reserva" | "site" | "telefone" | "email") =>
      api.registerContact({ token, hotelId: hotel.id, channel, checkin: checkin || null, checkout: checkout || null }),
    onError: () => setError("Não consegui registrar a indicação agora. O contato continua disponível — tente de novo em instantes."),
  });

  const openContact = (channel: "whatsapp" | "reserva" | "site" | "telefone" | "email") => {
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
        if (channel === "whatsapp" && hotel.whats) url = `https://wa.me/${hotel.whats}?text=${encodeURIComponent(message)}`;
        else if (channel === "reserva") url = hotel.reserva;
        else if (channel === "site") url = hotel.site;
        else if (channel === "telefone" && hotel.tel) url = `tel:${hotel.tel.replace(/[^+\d]/g, "")}`;
        else if (channel === "email" && hotel.email)
          url = `mailto:${hotel.email}?subject=${encodeURIComponent(`Reserva — vim pela AXIS Travel (${res.voucherCode ?? ""})`)}&body=${encodeURIComponent(message)}`;
        if (url) window.open(url, "_blank", "noopener");
      },
    });
  };

  const bandLabel = hotel.band === 0 ? "Econômica" : hotel.band === 1 ? "Intermediária" : hotel.band === 2 ? "Premium" : null;

  return (
    <article className={`rounded-[var(--radius)] border bg-[var(--surface)] p-4 ${pinned ? "border-[var(--accent)]" : "border-[var(--border)]"}`}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="font-display text-xl font-semibold">
            {hotel.name}
            {pinned && <span className="ml-2 align-middle rounded-full bg-[var(--accent)] px-2 py-0.5 text-xs font-bold text-[var(--on-accent)]">A CASA QUE VOCÊ PROCUROU</span>}
          </h3>
          <p className="text-sm text-[var(--dim)]">{hotel.tipo}</p>
          {hotel.endereco && <p className="text-sm text-[var(--dim)]">{hotel.endereco}</p>}
        </div>
        <div className="shrink-0 text-right">
          <p className="font-display text-3xl font-bold text-[var(--accent-2)]">{hotel.notaAxis.toFixed(1)}</p>
          <p className="text-xs text-[var(--dim)]">Nota AXIS</p>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
        <span>
          Diária: <strong>{hotel.diaria !== null ? fmtBRL(hotel.diaria) : "a confirmar com a casa"}</strong>
          {bandLabel ? <span className="text-[var(--dim)]"> · faixa {bandLabel}</span> : null}
        </span>
        {hotel.nota !== null && (
          <span className="text-[var(--dim)]">
            Nota de quem já foi: {hotel.nota.toLocaleString("pt-BR")}/10{hotel.aval !== null ? ` em ${hotel.aval} avaliações` : ""}
            {hotel.fonteNota ? ` (${hotel.fonteNota})` : ""}
          </span>
        )}
      </div>

      {hotel.pq && <p className="mt-2 text-sm text-[var(--dim)]">{hotel.pq}</p>}
      {hotel.ressalvas.length > 0 && (
        <ul className="mt-2 space-y-1">
          {hotel.ressalvas.map((r) => (
            <li key={r} className="text-xs text-[var(--warn)]">Ressalva: {r}</li>
          ))}
        </ul>
      )}

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <Field label="Check-in (opcional)">
          <input className={inputCls} type="date" value={checkin} onChange={(e) => setCheckin(e.target.value)} aria-label={`Check-in em ${hotel.name}`} />
        </Field>
        <Field label="Check-out (opcional)">
          <input className={inputCls} type="date" value={checkout} onChange={(e) => setCheckout(e.target.value)} aria-label={`Check-out em ${hotel.name}`} />
        </Field>
      </div>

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
      <p className="mt-2 text-xs text-[var(--dim)]">
        Reserva direta com a casa — ao tocar num contato, a AXIS registra a sua indicação com o código da casa para a gestão interna.
      </p>
      {record && (
        <p role="status" className="mt-2 rounded-[10px] border border-[var(--ok)] px-3 py-2 text-sm text-[var(--ok)]">
          Indicação registrada: {record.code} · código da casa {record.voucherCode}. Apresente o código ao falar com a casa.
        </p>
      )}
      {error && <p role="alert" className="mt-2 text-sm text-[var(--bad)]">{error}</p>}
    </article>
  );
}

// ---------------------------------------------------------------------------
// Ir agora: live navigation with map + route.

function RouteSection() {
  const [originText, setOriginText] = useState("");
  const [destText, setDestText] = useState("");
  const [mode, setMode] = useState<"driving" | "walking">("driving");
  const [gps, setGps] = useState<{ lat: number; lon: number } | null>(null);
  const [gpsLabel, setGpsLabel] = useState<string | null>(null);
  const [gpsMsg, setGpsMsg] = useState<string | null>(null);
  const [mapFailed, setMapFailed] = useState(false);

  const route = useMutation({
    mutationFn: (vars: { originText: string; originLat: number | null; originLon: number | null; destText: string }) =>
      api.planRoute({
        originText: vars.originText,
        originLat: vars.originLat,
        originLon: vars.originLon,
        destText: vars.destText,
        destLat: null,
        destLon: null,
        mode,
      }),
    onError: () => {},
  });

  const reverse = useMutation({
    mutationFn: (pos: { lat: number; lon: number }) => api.reverseGeocode(pos),
    onError: () => {},
  });

  const runRoute = (originOverride?: { text: string; lat: number | null; lon: number | null }) => {
    const o = originOverride ?? {
      text: gps ? (gpsLabel ?? "Minha localização") : originText,
      lat: gps?.lat ?? null,
      lon: gps?.lon ?? null,
    };
    if (destText.trim().length < 2) return;
    setMapFailed(false);
    route.mutate({ originText: o.text, originLat: o.lat, originLon: o.lon, destText: destText.trim() });
  };

  const locate = () => {
    if (!("geolocation" in navigator)) {
      setGpsMsg("Este aparelho não oferece GPS. Digite a origem no campo ao lado.");
      return;
    }
    setGpsMsg("Buscando a sua posição…");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const coords = { lat: pos.coords.latitude, lon: pos.coords.longitude };
        setGps(coords);
        reverse.mutate(coords, {
          onSuccess: (res) => {
            setGpsLabel(res.label);
            setGpsMsg(res.label ? `Você está em: ${res.label}.` : "Posição encontrada.");
            // With a destination already typed, draw the route right away.
            if (destText.trim().length >= 2) {
              setMapFailed(false);
              route.mutate({
                originText: res.label ?? "Minha localização",
                originLat: coords.lat,
                originLon: coords.lon,
                destText: destText.trim(),
              });
            }
          },
          onError: () => setGpsMsg("Posição encontrada."),
        });
      },
      () => setGpsMsg("Não consegui acessar o GPS. Sem a localização, digite a origem no campo ao lado — a rota é calculada do endereço digitado."),
      { enableHighAccuracy: true, timeout: 12000 },
    );
  };

  const data = route.data;
  const showMap = data?.ok && data.origin && data.dest && !mapFailed;

  return (
    <section className="mb-12">
      <SectionTitle sub="Navegação do dia a dia, com ou sem viagem: atualize a sua localização, diga o destino e a rota aparece desenhada no mapa, com o passo a passo.">
        Ir agora
      </SectionTitle>
      <div className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <GoldButton onClick={locate}>Atualizar minha localização</GoldButton>
          {gpsLabel && <span className="text-sm text-[var(--dim)]">{gpsLabel}</span>}
        </div>
        {gpsMsg && <p className="mb-3 text-sm text-[var(--dim)]">{gpsMsg}</p>}
        <form
          className="grid gap-4 sm:grid-cols-2"
          onSubmit={(e) => {
            e.preventDefault();
            runRoute();
          }}
        >
          <Field label="Origem" hint={gps ? "Usando a sua posição atual (GPS). Digite um endereço para sair de outro ponto." : undefined}>
            <input
              {...FIELDS.planRoute.originText}
              className={inputCls}
              placeholder={gps ? (gpsLabel ?? "Minha localização") : "Ex.: Praia de Ponta Negra, Natal"}
              value={originText}
              onChange={(e) => {
                setOriginText(e.target.value);
                if (e.target.value.trim()) setGps(null);
              }}
            />
          </Field>
          <Field label="Destino">
            <input
              {...FIELDS.planRoute.destText}
              className={inputCls}
              placeholder="Ex.: Praia dos Artistas, Natal"
              value={destText}
              onChange={(e) => setDestText(e.target.value)}
            />
          </Field>
          <Field label="Como vai?">
            <select className={inputCls} value={mode} onChange={(e) => setMode(e.target.value as "driving" | "walking")} aria-label="Modo de deslocamento">
              <option value="driving">De carro</option>
              <option value="walking">A pé</option>
            </select>
          </Field>
          <div className="flex items-end">
            <GoldButton type="submit" disabled={route.isPending || destText.trim().length < 2}>
              {route.isPending ? "Traçando…" : "Traçar a rota"}
            </GoldButton>
          </div>
        </form>

        {route.isPending && <p className="mt-3 text-sm text-[var(--dim)]">Buscando endereços e calculando a rota…</p>}
        {data && !data.ok && (
          <div className="mt-4 rounded-[10px] border border-[var(--bad)] px-4 py-3">
            <p role="alert" className="text-sm text-[var(--bad)]">{data.error}</p>
            <a className="btn-like mt-2 inline-flex items-center rounded-[10px] bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--on-accent)]" href={data.mapsUrl} target="_blank" rel="noopener">
              Abrir a rota no Google Maps
            </a>
          </div>
        )}
        {data?.ok && (
          <div className="mt-4">
            <p className="text-sm">
              <strong>{data.distanceKm?.toLocaleString("pt-BR")} km</strong> · cerca de <strong>{data.durationMin} min</strong>
              <span className="text-[var(--dim)]"> · de {data.originLabel} até {data.destLabel}</span>
            </p>
            {showMap && data.origin && data.dest ? (
              <div className="mt-3 overflow-hidden rounded-[10px]">
                <MapViewer
                  places={[
                    { label: "Origem", lat: data.origin.lat, lng: data.origin.lon },
                    { label: "Destino", lat: data.dest.lat, lng: data.dest.lon },
                  ]}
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
            <ol className="mt-4 space-y-2">
              {data.steps.map((s, i) => (
                <li key={`${i}-${s.text}`} className="flex gap-3 text-sm">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--surface-2)] text-xs font-bold text-[var(--accent-2)]">{i + 1}</span>
                  <span>
                    {s.text}
                    {s.distanceM > 0 && <span className="text-[var(--dim)]"> · {s.distanceM >= 1000 ? `${(s.distanceM / 1000).toLocaleString("pt-BR", { maximumFractionDigits: 1 })} km` : `${s.distanceM} m`}</span>}
                  </span>
                </li>
              ))}
            </ol>
            <a className="btn-like mt-4 inline-flex items-center rounded-[10px] bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-[var(--on-accent)]" href={data.mapsUrl} target="_blank" rel="noopener">
              Navegar no Google Maps
            </a>
          </div>
        )}
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Airport orientation.

function AirportSection() {
  const [airportId, setAirportId] = useState("gru");
  const airport = AIRPORTS.find((a) => a.id === airportId) ?? AIRPORTS[0];
  const [spotId, setSpotId] = useState<string>("");
  const spot = airport?.spots.find((s) => s.id === spotId) ?? airport?.spots[0];

  return (
    <section className="mb-12">
      <SectionTitle sub="Em aeroportos grandes, ache o caminho até o portão, a sala VIP ou a praça de alimentação a partir de onde você entra no terminal.">
        Dentro do aeroporto
      </SectionTitle>
      <div className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Aeroporto">
            <select
              className={inputCls}
              value={airportId}
              onChange={(e) => {
                setAirportId(e.target.value);
                setSpotId("");
              }}
              aria-label="Aeroporto"
            >
              {AIRPORTS.map((a) => (
                <option key={a.id} value={a.id}>{a.name}</option>
              ))}
            </select>
          </Field>
          <Field label="O que você procura?">
            <select className={inputCls} value={spot?.id ?? ""} onChange={(e) => setSpotId(e.target.value)} aria-label="O que você procura no aeroporto">
              {airport?.spots.map((s) => (
                <option key={s.id} value={s.id}>{s.label}</option>
              ))}
            </select>
          </Field>
        </div>
        {spot && (
          <ol className="mt-5 space-y-3">
            {spot.steps.map((step, i) => (
              <li key={step} className="flex gap-3 text-sm">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--surface-2)] text-xs font-bold text-[var(--accent-2)]">{i + 1}</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        )}
        <p className="mt-4 text-xs text-[var(--dim)]">
          Orientação geral do terminal: portões e salas mudam — confirme sempre nos painéis do aeroporto e no app da companhia.{" "}
          {airport && (
            <a className="underline" href={airport.mapUrl} target="_blank" rel="noopener">
              Mapa oficial do aeroporto
            </a>
          )}
        </p>
      </div>
    </section>
  );
}
