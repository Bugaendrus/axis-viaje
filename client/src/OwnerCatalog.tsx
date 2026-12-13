// Owner-only catalog management: tours, restaurants and menus, registered
// and edited by the Axis Viaje team on behalf of the establishments (partners
// never edit their own listing in this phase).

import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { FIELDS } from "./fields";
import { api } from "./api";
import { Field, GhostButton, GoldButton, fmtBRL, inputCls, type OwnerData } from "./ui";


type OwnerTour = OwnerData["tours"][number];
type OwnerEstab = OwnerData["establishments"][number];

function numOrNull(v: string): number | null {
  const n = Number(v.replace(",", "."));
  return v.trim() === "" || Number.isNaN(n) ? null : n;
}
function strOrNull(v: string): string | null {
  return v.trim() === "" ? null : v.trim();
}

export function OwnerCatalog({ token, data }: { token: string; data: OwnerData }) {
  return (
    <div className="space-y-10">
      <MediaManager token={token} data={data} />
      <ToursManager token={token} data={data} />
      <EstablishmentsManager token={token} data={data} />
    </div>
  );
}

// ---------------------------------------------------------------------------
// Fotos e vídeos verificados: pendências de coleta + editor de hotel/destino.
// Passeios e restaurantes editam a mídia no próprio formulário, abaixo.

const MEDIA_HINT =
  "Uma foto ou vídeo por linha, no formato: foto | URL https ou arquivo | crédito (autor/licença) | fonte | URL da fonte | texto alternativo. Só foto/vídeo real do lugar: oficial da casa/operadora, próprio da equipe ou de licença livre. Sem crédito e fonte não salva. Em branco = pendência de coleta (o detalhe abre sem galeria).";

function MediaField({
  value,
  onChange,
  label,
  fields,
}: {
  value: string;
  onChange: (v: string) => void;
  label: string;
  fields: { maxLength?: number };
}) {
  return (
    <div className="sm:col-span-2">
      <Field label={label} hint={MEDIA_HINT}>
        <textarea
          className={inputCls}
          rows={3}
          maxLength={fields.maxLength}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-label={label}
          placeholder="foto | https://… | Nome do autor, CC BY-SA 4.0 | Wikimedia Commons | https://commons.wikimedia.org/… | Vista da praia ao entardecer"
        />
      </Field>
    </div>
  );
}

function MediaManager({ token, data }: { token: string; data: OwnerData }) {
  const queryClient = useQueryClient();
  const invalidate = () => queryClient.invalidateQueries({ queryKey: ["ownerData"] });
  const [kind, setKind] = useState<"hotel" | "destino">("hotel");
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState<string>("");
  const [mediaText, setMediaText] = useState("");
  const [msg, setMsg] = useState<string | null>(null);

  const destName = (id: string) => data.destinations.find((d) => d.id === id)?.name ?? id;
  const pend = data.mediaPendencias;
  const totalPend = pend.tours.length + pend.establishments.length + pend.hotels.length + pend.destinations.length;

  const hotelOptions = data.hotelsMedia
    .filter((h) => !search.trim() || `${h.name} ${destName(h.destId)}`.toLowerCase().includes(search.trim().toLowerCase()))
    .slice(0, 40);

  const save = useMutation({
    mutationFn: () => api.ownerSaveMedia({ token, kind, id: selectedId, mediaText }),
    onSuccess: (res) => {
      if (!res.ok) {
        setMsg(res.error ?? "Não foi possível salvar as fotos.");
        return;
      }
      setMsg(mediaText.trim() ? "Fotos salvas — já aparecem no detalhe para o cliente, com crédito e fonte." : "Mídia limpa — o item voltou para as pendências de coleta.");
    },
    onError: () => setMsg("Não foi possível salvar as fotos agora. Confira o formato das linhas."),
    onSettled: invalidate,
  });

  const pick = (nextKind: "hotel" | "destino", id: string) => {
    setKind(nextKind);
    setSelectedId(id);
    setMsg(null);
    if (nextKind === "hotel") {
      setMediaText(data.hotelsMedia.find((h) => String(h.id) === id)?.mediaText ?? "");
    } else {
      setMediaText(data.destinations.find((d) => d.id === id)?.mediaText ?? "");
    }
  };

  const selectedName =
    kind === "hotel"
      ? data.hotelsMedia.find((h) => String(h.id) === selectedId)?.name
      : data.destinations.find((d) => d.id === selectedId)?.name;

  return (
    <div>
      <h3 className="font-display mb-3 text-xl font-semibold">Fotos e vídeos — pendências de coleta ({totalPend})</h3>
      <p className="mb-3 text-sm text-[var(--dim)]">
        Cada passeio, restaurante, hotel e destino abre um detalhe clicável para o cliente. Onde ainda não há foto verificada, o detalhe abre sem galeria — nada de imagem genérica — e o item fica nesta lista para a equipe coletar foto real (oficial, própria ou de licença livre), sempre com crédito e fonte.
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-[10px] border border-[var(--border)] bg-[var(--surface-2)] p-3 text-sm">
          <p className="font-semibold">Sem foto ainda</p>
          <ul className="mt-2 space-y-1 text-[var(--dim)]">
            <li>Passeios: {pend.tours.length} de {data.tours.length}</li>
            <li>Restaurantes: {pend.establishments.length} de {data.establishments.length}</li>
            <li>Hotéis/pousadas: {pend.hotels.length} de {data.hotelsMedia.length}</li>
            <li>Destinos: {pend.destinations.length} de {data.destinations.length}</li>
          </ul>
          {pend.tours.length > 0 && (
            <p className="mt-2 text-xs text-[var(--dim)]">
              Passeios pendentes: {pend.tours.map((t) => `${t.name} (${destName(t.destId)})`).join("; ")}. Edite no formulário do passeio, abaixo.
            </p>
          )}
          {pend.establishments.length > 0 && (
            <p className="mt-2 text-xs text-[var(--dim)]">
              Restaurantes pendentes: {pend.establishments.map((e) => `${e.name} (${destName(e.destId)})`).join("; ")}. Edite no formulário da casa, abaixo.
            </p>
          )}
          {pend.destinations.length > 0 && (
            <p className="mt-2 text-xs text-[var(--dim)]">
              Destinos pendentes: {pend.destinations.map((d) => d.name).join("; ")}.
            </p>
          )}
        </div>
        <div className="rounded-[10px] border border-[var(--accent)] p-3">
          <p className="mb-2 font-semibold">Cadastrar fotos de hotel ou destino</p>
          <div className="grid gap-3">
            <Field label="Tipo">
              <select
                className={inputCls}
                value={kind}
                onChange={(e) => pick(e.target.value as "hotel" | "destino", "")}
                aria-label="Tipo de item para cadastrar fotos"
              >
                <option value="hotel">Hotel / pousada</option>
                <option value="destino">Destino / cidade</option>
              </select>
            </Field>
            {kind === "hotel" ? (
              <>
                <Field label="Buscar a casa pelo nome ou destino">
                  <input
                    className={inputCls}
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    aria-label="Buscar hotel ou pousada pelo nome"
                    placeholder="Ex.: Bugaendrus, Tambaú, Pipa…"
                  />
                </Field>
                <Field label={`Casa (${hotelOptions.length} na lista${search.trim() ? " da busca" : ", refine pela busca"})`}>
                  <select
                    className={inputCls}
                    value={selectedId}
                    onChange={(e) => pick("hotel", e.target.value)}
                    aria-label="Escolher o hotel ou pousada"
                  >
                    <option value="">Escolha a casa…</option>
                    {hotelOptions.map((h) => (
                      <option key={h.id} value={String(h.id)}>
                        {h.name} — {destName(h.destId)}{h.hasFoto ? " · já tem foto" : " · sem foto"}
                      </option>
                    ))}
                  </select>
                </Field>
              </>
            ) : (
              <Field label="Destino">
                <select
                  className={inputCls}
                  value={selectedId}
                  onChange={(e) => pick("destino", e.target.value)}
                  aria-label="Escolher o destino"
                >
                  <option value="">Escolha o destino…</option>
                  {data.destinations.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name}{d.hasFoto ? " · já tem foto" : " · sem foto"}
                    </option>
                  ))}
                </select>
              </Field>
            )}
            {selectedId && (
              <form
                className="grid gap-3"
                onSubmit={(e) => {
                  e.preventDefault();
                  save.mutate();
                }}
              >
                <MediaField
                  label={`Fotos e vídeos de ${selectedName ?? "item escolhido"}`}
                  value={mediaText}
                  onChange={setMediaText}
                  fields={FIELDS.ownerSaveMedia.mediaText}
                />
                <div>
                  <GoldButton type="submit" disabled={save.isPending}>
                    {save.isPending ? "Salvando…" : "Salvar fotos"}
                  </GoldButton>
                </div>
              </form>
            )}
            {msg && <p role="status" className="text-sm text-[var(--dim)]">{msg}</p>}
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Passeios

const emptyTour = {
  id: null as number | null,
  destId: "tou",
  name: "",
  tipo: "",
  descricao: "",
  preco: "",
  precoTipo: "pessoa" as "pessoa" | "veiculo" | "entrada",
  duracao: "",
  horarioSaida: "",
  inclui: "",
  operadora: "",
  site: "",
  whats: "",
  tel: "",
  email: "",
  voucher: "",
  parceiro: false,
  rExt: "",
  nAval: "",
  fonteNota: "",
  fluxo: "",
  pq: "",
  fonte: "",
  fonteUrl: "",
  mediaText: "",
  ativo: true,
};

function ToursManager({ token, data }: { token: string; data: OwnerData }) {
  const queryClient = useQueryClient();
  const invalidate = () => queryClient.invalidateQueries({ queryKey: ["ownerData"] });
  const [form, setForm] = useState(emptyTour);
  const [open, setOpen] = useState(false);
  const [filterDest, setFilterDest] = useState("");
  const [msg, setMsg] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<number | null>(null);

  const save = useMutation({
    mutationFn: () =>
      api.ownerSaveTour({
        token,
        id: form.id,
        destId: form.destId,
        name: form.name,
        tipo: strOrNull(form.tipo),
        descricao: strOrNull(form.descricao),
        preco: numOrNull(form.preco),
        precoTipo: form.precoTipo,
        duracao: strOrNull(form.duracao),
        horarioSaida: strOrNull(form.horarioSaida),
        inclui: strOrNull(form.inclui),
        operadora: strOrNull(form.operadora),
        site: strOrNull(form.site),
        whats: strOrNull(form.whats),
        tel: strOrNull(form.tel),
        email: strOrNull(form.email),
        voucher: strOrNull(form.voucher),
        parceiro: form.parceiro,
        rExt: numOrNull(form.rExt),
        nAval: numOrNull(form.nAval) === null ? null : Math.round(numOrNull(form.nAval) ?? 0),
        fonteNota: strOrNull(form.fonteNota),
        fluxo: numOrNull(form.fluxo),
        pq: strOrNull(form.pq),
        fonte: strOrNull(form.fonte),
        fonteUrl: strOrNull(form.fonteUrl),
        mediaText: form.mediaText,
        ativo: form.ativo,
      }),
    onSuccess: (res) => {
      if (!res.ok) {
        setMsg(res.error ?? "Não foi possível salvar o passeio.");
        return;
      }
      setMsg(form.id ? "Passeio atualizado." : "Passeio cadastrado.");
      setForm(emptyTour);
      setOpen(false);
    },
    onError: () => setMsg("Não foi possível salvar o passeio agora. Confira os campos."),
    onSettled: invalidate,
  });

  const remove = useMutation({
    mutationFn: (id: number) => api.ownerDeleteTour({ token, id }),
    onSuccess: () => setMsg("Passeio removido do catálogo."),
    onError: () => setMsg("Não foi possível remover o passeio agora."),
    onSettled: invalidate,
  });

  const edit = (t: OwnerTour) => {
    setForm({
      id: t.id,
      destId: t.destId,
      name: t.name,
      tipo: t.tipo ?? "",
      descricao: t.descricao ?? "",
      preco: t.preco === null ? "" : String(t.preco),
      precoTipo: (t.precoTipo as "pessoa" | "veiculo" | "entrada") ?? "pessoa",
      duracao: t.duracao ?? "",
      horarioSaida: t.horarioSaida ?? "",
      inclui: t.inclui ?? "",
      operadora: t.operadora ?? "",
      site: t.site ?? "",
      whats: t.whats ?? "",
      tel: t.tel ?? "",
      email: t.email ?? "",
      voucher: t.voucher ?? "",
      parceiro: t.parceiro,
      rExt: t.rExt === null ? "" : String(t.rExt),
      nAval: t.nAval === null ? "" : String(t.nAval),
      fonteNota: t.fonteNota ?? "",
      fluxo: t.fluxo === null ? "" : String(t.fluxo),
      pq: t.pq ?? "",
      fonte: t.fonte ?? "",
      fonteUrl: t.fonteUrl ?? "",
      mediaText: t.mediaText,
      ativo: t.ativo,
    });
    setOpen(true);
  };

  const destName = (id: string) => data.destinations.find((d) => d.id === id)?.name ?? id;
  const list = data.tours.filter((t) => !filterDest || t.destId === filterDest);

  return (
    <div>
      <h3 className="font-display mb-3 text-xl font-semibold">Catálogo de passeios ({data.tours.length})</h3>
      <p className="mb-3 text-sm text-[var(--dim)]">
        A equipe cadastra e edita os passeios pelos estabelecimentos. Preço só o publicado pela operadora (por pessoa, por veículo ou entrada); sem preço publicado, deixe em branco — o app mostra “sob consulta”, nunca uma estimativa.
      </p>
      <div className="mb-4 flex flex-wrap items-end gap-2">
        <div className="min-w-52">
          <Field label="Filtrar por destino">
            <select className={inputCls} value={filterDest} onChange={(e) => setFilterDest(e.target.value)} aria-label="Filtrar passeios por destino">
              <option value="">Todos os destinos</option>
              {data.destinations.map((d) => (
                <option key={d.id} value={d.id}>{d.name}</option>
              ))}
            </select>
          </Field>
        </div>
        <GoldButton
          onClick={() => {
            setForm(emptyTour);
            setOpen(!open);
          }}
        >
          {open ? "Fechar o formulário" : "Cadastrar passeio"}
        </GoldButton>
      </div>
      {msg && <p role="status" className="mb-3 text-sm text-[var(--dim)]">{msg}</p>}

      {open && (
        <form
          className="mb-5 grid gap-4 rounded-[10px] border border-[var(--accent)] p-4 sm:grid-cols-2"
          onSubmit={(e) => {
            e.preventDefault();
            if (form.name.trim().length < 3) {
              setMsg("Informe o nome do passeio.");
              return;
            }
            save.mutate();
          }}
        >
          <p className="font-semibold sm:col-span-2">{form.id ? "Editar passeio" : "Novo passeio"}</p>
          <Field label="Destino">
            <select className={inputCls} value={form.destId} onChange={(e) => setForm({ ...form, destId: e.target.value })} aria-label="Destino do passeio">
              {data.destinations.map((d) => (
                <option key={d.id} value={d.id}>{d.name}</option>
              ))}
            </select>
          </Field>
          <Field label="Nome do passeio">
            <input {...FIELDS.ownerSaveTour.name} className={inputCls} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </Field>
          <Field label="Tipo (ex.: Buggy · Touros)">
            <input {...FIELDS.ownerSaveTour.tipo} className={inputCls} value={form.tipo} onChange={(e) => setForm({ ...form, tipo: e.target.value })} />
          </Field>
          <Field label="Operadora">
            <input {...FIELDS.ownerSaveTour.operadora} className={inputCls} value={form.operadora} onChange={(e) => setForm({ ...form, operadora: e.target.value })} />
          </Field>
          <Field label="Preço publicado (R$) — em branco = sob consulta">
            <input {...FIELDS.ownerSaveTour.preco} className={inputCls} type="number" inputMode="decimal" value={form.preco} onChange={(e) => setForm({ ...form, preco: e.target.value })} aria-label="Preço publicado do passeio" />
          </Field>
          <Field label="O preço é por">
            <select className={inputCls} value={form.precoTipo} onChange={(e) => setForm({ ...form, precoTipo: e.target.value as typeof form.precoTipo })} aria-label="Tipo do preço do passeio">
              <option value="pessoa">Pessoa</option>
              <option value="veiculo">Veículo</option>
              <option value="entrada">Entrada</option>
            </select>
          </Field>
          <Field label="Duração">
            <input {...FIELDS.ownerSaveTour.duracao} className={inputCls} value={form.duracao} onChange={(e) => setForm({ ...form, duracao: e.target.value })} />
          </Field>
          <Field label="Horário de saída">
            <input {...FIELDS.ownerSaveTour.horarioSaida} className={inputCls} value={form.horarioSaida} onChange={(e) => setForm({ ...form, horarioSaida: e.target.value })} />
          </Field>
          <Field label="Descrição curta">
            <input {...FIELDS.ownerSaveTour.descricao} className={inputCls} value={form.descricao} onChange={(e) => setForm({ ...form, descricao: e.target.value })} />
          </Field>
          <Field label="O que inclui">
            <input {...FIELDS.ownerSaveTour.inclui} className={inputCls} value={form.inclui} onChange={(e) => setForm({ ...form, inclui: e.target.value })} />
          </Field>
          <Field label="Site oficial">
            <input {...FIELDS.ownerSaveTour.site} className={inputCls} value={form.site} onChange={(e) => setForm({ ...form, site: e.target.value })} />
          </Field>
          <Field label="WhatsApp (só números, com DDI e DDD)">
            <input {...FIELDS.ownerSaveTour.whats} className={inputCls} value={form.whats} onChange={(e) => setForm({ ...form, whats: e.target.value })} />
          </Field>
          <Field label="Telefone">
            <input {...FIELDS.ownerSaveTour.tel} className={inputCls} value={form.tel} onChange={(e) => setForm({ ...form, tel: e.target.value })} />
          </Field>
          <Field label="E-mail">
            <input {...FIELDS.ownerSaveTour.email} className={inputCls} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </Field>
          <Field label="Código voucher AXIS">
            <input {...FIELDS.ownerSaveTour.voucher} className={inputCls} value={form.voucher} onChange={(e) => setForm({ ...form, voucher: e.target.value })} />
          </Field>
          <Field label="Nota externa (0 a 5) — em branco = não coletada">
            <input {...FIELDS.ownerSaveTour.rExt} className={inputCls} type="number" inputMode="decimal" value={form.rExt} onChange={(e) => setForm({ ...form, rExt: e.target.value })} aria-label="Nota externa do passeio" />
          </Field>
          <Field label="Nº de avaliações externas">
            <input {...FIELDS.ownerSaveTour.nAval} className={inputCls} type="number" inputMode="numeric" value={form.nAval} onChange={(e) => setForm({ ...form, nAval: e.target.value })} aria-label="Número de avaliações do passeio" />
          </Field>
          <Field label="Fonte da nota">
            <input {...FIELDS.ownerSaveTour.fonteNota} className={inputCls} value={form.fonteNota} onChange={(e) => setForm({ ...form, fonteNota: e.target.value })} />
          </Field>
          <Field label="Fluxo/proximidade ao roteiro (0 a 10)">
            <input {...FIELDS.ownerSaveTour.fluxo} className={inputCls} type="number" inputMode="decimal" value={form.fluxo} onChange={(e) => setForm({ ...form, fluxo: e.target.value })} aria-label="Fluxo do passeio" />
          </Field>
          <Field label="Observação / ressalva (pq)">
            <input {...FIELDS.ownerSaveTour.pq} className={inputCls} value={form.pq} onChange={(e) => setForm({ ...form, pq: e.target.value })} />
          </Field>
          <Field label="Fonte do cadastro (com data)">
            <input {...FIELDS.ownerSaveTour.fonte} className={inputCls} value={form.fonte} onChange={(e) => setForm({ ...form, fonte: e.target.value })} />
          </Field>
          <Field label="URL da fonte">
            <input {...FIELDS.ownerSaveTour.fonteUrl} className={inputCls} value={form.fonteUrl} onChange={(e) => setForm({ ...form, fonteUrl: e.target.value })} />
          </Field>
          <MediaField label="Fotos e vídeos do passeio" value={form.mediaText} onChange={(v) => setForm({ ...form, mediaText: v })} fields={FIELDS.ownerSaveTour.mediaText} />
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={form.parceiro} onChange={(e) => setForm({ ...form, parceiro: e.target.checked })} />
            Parceiro Axis Viaje (comissão acordada)
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={form.ativo} onChange={(e) => setForm({ ...form, ativo: e.target.checked })} />
            Ativo no app
          </label>
          <div className="flex gap-2 sm:col-span-2">
            <GoldButton type="submit" disabled={save.isPending}>{form.id ? "Salvar alterações" : "Cadastrar passeio"}</GoldButton>
            <GhostButton onClick={() => setOpen(false)}>Cancelar</GhostButton>
          </div>
        </form>
      )}

      {list.length === 0 ? (
        <p className="text-sm text-[var(--dim)]">Nenhum passeio neste filtro ainda.</p>
      ) : (
        <ul className="space-y-2">
          {list.map((t) => (
            <li key={t.id} className="rounded-[10px] border border-[var(--border)] bg-[var(--surface-2)] p-3 text-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <strong>{t.name}</strong>
                <span className="text-[var(--dim)]">Nota AXIS {t.notaAxis !== null ? t.notaAxis.toFixed(1) : "em coleta"}{t.ativo ? "" : " · inativo"}{t.parceiro ? " · parceiro" : ""}{t.media.length > 0 ? " · com foto" : " · sem foto (pendência)"}</span>
              </div>
              <p className="mt-1 text-[var(--dim)]">
                {destName(t.destId)} · {t.operadora ?? "sem operadora"} ·{" "}
                {t.preco === null ? (t.precoExt ? `${t.precoExt} por ${t.precoTipo === "veiculo" ? "veículo" : t.precoTipo === "entrada" ? "entrada" : "pessoa"}` : "preço sob consulta") : `${fmtBRL(t.preco)} por ${t.precoTipo === "veiculo" ? "veículo" : t.precoTipo === "entrada" ? "entrada" : "pessoa"}`}
                {t.duracao ? ` · ${t.duracao}` : ""}
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                <GhostButton onClick={() => edit(t)}>Editar</GhostButton>
                {confirmDelete === t.id ? (
                  <>
                    <GoldButton
                      onClick={() => {
                        remove.mutate(t.id);
                        setConfirmDelete(null);
                      }}
                    >
                      Confirmar remoção
                    </GoldButton>
                    <GhostButton onClick={() => setConfirmDelete(null)}>Manter</GhostButton>
                  </>
                ) : (
                  <GhostButton onClick={() => setConfirmDelete(t.id)}>Remover</GhostButton>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Restaurantes + cardápios

const emptyEstab = {
  id: null as number | null,
  destId: "tou",
  name: "",
  tipo: "",
  rExt: "",
  nAval: "",
  fonteNota: "",
  ticket: "",
  parceiro: false,
  voucher: "",
  fluxo: "",
  pq: "",
  site: "",
  whats: "",
  tel: "",
  email: "",
  endereco: "",
  lat: "",
  lon: "",
  cardapioFonte: "",
  cardapioUrl: "",
  mediaText: "",
};

function EstablishmentsManager({ token, data }: { token: string; data: OwnerData }) {
  const queryClient = useQueryClient();
  const invalidate = () => queryClient.invalidateQueries({ queryKey: ["ownerData"] });
  const [form, setForm] = useState(emptyEstab);
  const [open, setOpen] = useState(false);
  const [filterDest, setFilterDest] = useState("");
  const [msg, setMsg] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<number | null>(null);
  const [menuFor, setMenuFor] = useState<number | null>(null);

  const save = useMutation({
    mutationFn: () =>
      api.ownerSaveEstablishment({
        token,
        id: form.id,
        destId: form.destId,
        name: form.name,
        tipo: strOrNull(form.tipo),
        rExt: numOrNull(form.rExt),
        nAval: numOrNull(form.nAval) === null ? null : Math.round(numOrNull(form.nAval) ?? 0),
        fonteNota: strOrNull(form.fonteNota),
        ticket: numOrNull(form.ticket),
        parceiro: form.parceiro,
        voucher: strOrNull(form.voucher),
        fluxo: numOrNull(form.fluxo),
        pq: strOrNull(form.pq),
        site: strOrNull(form.site),
        whats: strOrNull(form.whats),
        tel: strOrNull(form.tel),
        email: strOrNull(form.email),
        endereco: strOrNull(form.endereco),
        lat: numOrNull(form.lat),
        lon: numOrNull(form.lon),
        cardapioFonte: strOrNull(form.cardapioFonte),
        cardapioUrl: strOrNull(form.cardapioUrl),
        mediaText: form.mediaText,
      }),
    onSuccess: (res) => {
      if (!res.ok) {
        setMsg(res.error ?? "Não foi possível salvar o restaurante.");
        return;
      }
      setMsg(form.id ? "Restaurante atualizado." : "Restaurante cadastrado. Agora cadastre o cardápio dele na lista abaixo.");
      setForm(emptyEstab);
      setOpen(false);
    },
    onError: () => setMsg("Não foi possível salvar o restaurante agora. Confira os campos."),
    onSettled: invalidate,
  });

  const remove = useMutation({
    mutationFn: (id: number) => api.ownerDeleteEstablishment({ token, id }),
    onSuccess: () => setMsg("Restaurante e cardápio removidos do catálogo."),
    onError: () => setMsg("Não foi possível remover o restaurante agora."),
    onSettled: invalidate,
  });

  const edit = (e: OwnerEstab) => {
    setForm({
      id: e.id,
      destId: e.destId,
      name: e.name,
      tipo: e.tipo ?? "",
      rExt: e.rExt === null ? "" : String(e.rExt),
      nAval: e.nAval === null ? "" : String(e.nAval),
      fonteNota: e.fonteNota ?? "",
      ticket: e.ticket === null ? "" : String(e.ticket),
      parceiro: e.parceiro,
      voucher: e.voucher ?? "",
      fluxo: e.fluxo === null ? "" : String(e.fluxo),
      pq: e.pq ?? "",
      site: e.site ?? "",
      whats: e.whats ?? "",
      tel: e.tel ?? "",
      email: e.email ?? "",
      endereco: e.endereco ?? "",
      lat: e.lat === null ? "" : String(e.lat),
      lon: e.lon === null ? "" : String(e.lon),
      cardapioFonte: e.cardapioFonte ?? "",
      cardapioUrl: e.cardapioUrl ?? "",
      mediaText: e.mediaText,
    });
    setOpen(true);
  };

  const destName = (id: string) => data.destinations.find((d) => d.id === id)?.name ?? id;
  const list = data.establishments.filter((e) => !filterDest || e.destId === filterDest);

  return (
    <div>
      <h3 className="font-display mb-3 text-xl font-semibold">Restaurantes, bares e cardápios ({data.establishments.length})</h3>
      <p className="mb-3 text-sm text-[var(--dim)]">
        A equipe cadastra a casa e o cardápio publicado por ela (prato, descrição e preço; sem preço publicado, deixe em branco). Onde não houver cardápio coletado, o app mostra “cardápio a confirmar com a casa” com o motivo registrado na fonte do cardápio.
      </p>
      <div className="mb-4 flex flex-wrap items-end gap-2">
        <div className="min-w-52">
          <Field label="Filtrar por destino">
            <select className={inputCls} value={filterDest} onChange={(e) => setFilterDest(e.target.value)} aria-label="Filtrar restaurantes por destino">
              <option value="">Todos os destinos</option>
              {data.destinations.map((d) => (
                <option key={d.id} value={d.id}>{d.name}</option>
              ))}
            </select>
          </Field>
        </div>
        <GoldButton
          onClick={() => {
            setForm(emptyEstab);
            setOpen(!open);
          }}
        >
          {open ? "Fechar o formulário" : "Cadastrar restaurante"}
        </GoldButton>
      </div>
      {msg && <p role="status" className="mb-3 text-sm text-[var(--dim)]">{msg}</p>}

      {open && (
        <form
          className="mb-5 grid gap-4 rounded-[10px] border border-[var(--accent)] p-4 sm:grid-cols-2"
          onSubmit={(e) => {
            e.preventDefault();
            if (form.name.trim().length < 2) {
              setMsg("Informe o nome do restaurante.");
              return;
            }
            save.mutate();
          }}
        >
          <p className="font-semibold sm:col-span-2">{form.id ? "Editar restaurante" : "Novo restaurante"}</p>
          <Field label="Destino">
            <select className={inputCls} value={form.destId} onChange={(e) => setForm({ ...form, destId: e.target.value })} aria-label="Destino do restaurante">
              {data.destinations.map((d) => (
                <option key={d.id} value={d.id}>{d.name}</option>
              ))}
            </select>
          </Field>
          <Field label="Nome da casa">
            <input {...FIELDS.ownerSaveEstablishment.name} className={inputCls} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </Field>
          <Field label="Tipo (ex.: Restaurante · Ponta Negra)">
            <input {...FIELDS.ownerSaveEstablishment.tipo} className={inputCls} value={form.tipo} onChange={(e) => setForm({ ...form, tipo: e.target.value })} />
          </Field>
          <Field label="Endereço">
            <input {...FIELDS.ownerSaveEstablishment.endereco} className={inputCls} value={form.endereco} onChange={(e) => setForm({ ...form, endereco: e.target.value })} />
          </Field>
          <Field label="Ticket médio por pessoa (R$)">
            <input {...FIELDS.ownerSaveEstablishment.ticket} className={inputCls} type="number" inputMode="decimal" value={form.ticket} onChange={(e) => setForm({ ...form, ticket: e.target.value })} aria-label="Ticket médio do restaurante" />
          </Field>
          <Field label="Nota externa (0 a 5) — em branco = não coletada">
            <input {...FIELDS.ownerSaveEstablishment.rExt} className={inputCls} type="number" inputMode="decimal" value={form.rExt} onChange={(e) => setForm({ ...form, rExt: e.target.value })} aria-label="Nota externa do restaurante" />
          </Field>
          <Field label="Nº de avaliações externas">
            <input {...FIELDS.ownerSaveEstablishment.nAval} className={inputCls} type="number" inputMode="numeric" value={form.nAval} onChange={(e) => setForm({ ...form, nAval: e.target.value })} aria-label="Número de avaliações do restaurante" />
          </Field>
          <Field label="Fonte da nota externa (ex.: TripAdvisor, 11/12/2026)">
            <input {...FIELDS.ownerSaveEstablishment.fonteNota} className={inputCls} value={form.fonteNota} onChange={(e) => setForm({ ...form, fonteNota: e.target.value })} aria-label="Fonte da nota externa do restaurante" />
          </Field>
          <Field label="Fluxo/proximidade ao roteiro (0 a 10) — não pesa mais na nota">
            <input {...FIELDS.ownerSaveEstablishment.fluxo} className={inputCls} type="number" inputMode="decimal" value={form.fluxo} onChange={(e) => setForm({ ...form, fluxo: e.target.value })} aria-label="Fluxo do restaurante" />
          </Field>
          <Field label="Site oficial">
            <input {...FIELDS.ownerSaveEstablishment.site} className={inputCls} value={form.site} onChange={(e) => setForm({ ...form, site: e.target.value })} />
          </Field>
          <Field label="WhatsApp (só números, com DDI e DDD)">
            <input {...FIELDS.ownerSaveEstablishment.whats} className={inputCls} value={form.whats} onChange={(e) => setForm({ ...form, whats: e.target.value })} />
          </Field>
          <Field label="Telefone">
            <input {...FIELDS.ownerSaveEstablishment.tel} className={inputCls} value={form.tel} onChange={(e) => setForm({ ...form, tel: e.target.value })} />
          </Field>
          <Field label="E-mail">
            <input {...FIELDS.ownerSaveEstablishment.email} className={inputCls} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </Field>
          <Field label="Código voucher AXIS">
            <input {...FIELDS.ownerSaveEstablishment.voucher} className={inputCls} value={form.voucher} onChange={(e) => setForm({ ...form, voucher: e.target.value })} />
          </Field>
          <Field label="Observação / ressalva (pq)">
            <input {...FIELDS.ownerSaveEstablishment.pq} className={inputCls} value={form.pq} onChange={(e) => setForm({ ...form, pq: e.target.value })} />
          </Field>
          <Field label="Latitude (localização confirmada — entra na busca por raio)">
            <input {...FIELDS.ownerSaveEstablishment.lat} className={inputCls} type="number" inputMode="decimal" step="any" value={form.lat} onChange={(e) => setForm({ ...form, lat: e.target.value })} aria-label="Latitude do restaurante" />
          </Field>
          <Field label="Longitude">
            <input {...FIELDS.ownerSaveEstablishment.lon} className={inputCls} type="number" inputMode="decimal" step="any" value={form.lon} onChange={(e) => setForm({ ...form, lon: e.target.value })} aria-label="Longitude do restaurante" />
          </Field>
          <Field label="Fonte do cardápio (com data) ou motivo de não haver">
            <input {...FIELDS.ownerSaveEstablishment.cardapioFonte} className={inputCls} value={form.cardapioFonte} onChange={(e) => setForm({ ...form, cardapioFonte: e.target.value })} />
          </Field>
          <Field label="URL do cardápio">
            <input {...FIELDS.ownerSaveEstablishment.cardapioUrl} className={inputCls} value={form.cardapioUrl} onChange={(e) => setForm({ ...form, cardapioUrl: e.target.value })} />
          </Field>
          <MediaField label="Fotos e vídeos da casa" value={form.mediaText} onChange={(v) => setForm({ ...form, mediaText: v })} fields={FIELDS.ownerSaveEstablishment.mediaText} />
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={form.parceiro} onChange={(e) => setForm({ ...form, parceiro: e.target.checked })} />
            Parceiro Axis Viaje (comissão acordada)
          </label>
          <div className="flex gap-2 sm:col-span-2">
            <GoldButton type="submit" disabled={save.isPending}>{form.id ? "Salvar alterações" : "Cadastrar restaurante"}</GoldButton>
            <GhostButton onClick={() => setOpen(false)}>Cancelar</GhostButton>
          </div>
        </form>
      )}

      {list.length === 0 ? (
        <p className="text-sm text-[var(--dim)]">Nenhum restaurante neste filtro ainda.</p>
      ) : (
        <ul className="space-y-2">
          {list.map((e) => (
            <li key={e.id} className="rounded-[10px] border border-[var(--border)] bg-[var(--surface-2)] p-3 text-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <strong>{e.name}</strong>
                <span className="text-[var(--dim)]">
                  Nota AXIS {e.notaAxis !== null ? e.notaAxis.toFixed(1) : "em coleta"} · cardápio: {e.menu.length} {e.menu.length === 1 ? "prato" : "pratos"}
                  {e.parceiro ? " · parceiro" : ""}{e.media.length > 0 ? " · com foto" : " · sem foto (pendência)"}
                </span>
              </div>
              <p className="mt-1 text-[var(--dim)]">
                {destName(e.destId)} · {e.tipo ?? ""}
                {e.ticket !== null ? ` · ticket ${fmtBRL(e.ticket)}` : e.ticketExt ? ` · ticket ${e.ticketExt}` : " · ticket a confirmar"}
                {e.whats ? " · WhatsApp cadastrado" : e.tel ? ` · tel. ${e.tel}` : " · sem contato direto"}
                {" · "}ficha de contato: {e.completudeContato}/10 (interno)
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                <GhostButton onClick={() => edit(e)}>Editar casa</GhostButton>
                <GhostButton onClick={() => setMenuFor(menuFor === e.id ? null : e.id)}>
                  {menuFor === e.id ? "Fechar o cardápio" : "Editar cardápio"}
                </GhostButton>
                {confirmDelete === e.id ? (
                  <>
                    <GoldButton
                      onClick={() => {
                        remove.mutate(e.id);
                        setConfirmDelete(null);
                      }}
                    >
                      Confirmar remoção
                    </GoldButton>
                    <GhostButton onClick={() => setConfirmDelete(null)}>Manter</GhostButton>
                  </>
                ) : (
                  <GhostButton onClick={() => setConfirmDelete(e.id)}>Remover</GhostButton>
                )}
              </div>
              {menuFor === e.id && <MenuEditor token={token} estab={e} />}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function MenuEditor({ token, estab }: { token: string; estab: OwnerEstab }) {
  const queryClient = useQueryClient();
  const invalidate = () => queryClient.invalidateQueries({ queryKey: ["ownerData"] });
  const [form, setForm] = useState({ id: null as number | null, nome: "", descricao: "", preco: "", categoria: "", ordem: "0" });
  const [msg, setMsg] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<number | null>(null);

  const save = useMutation({
    mutationFn: () =>
      api.ownerSaveMenuItem({
        token,
        id: form.id,
        establishmentId: estab.id,
        nome: form.nome,
        descricao: strOrNull(form.descricao),
        preco: numOrNull(form.preco),
        categoria: strOrNull(form.categoria),
        ordem: Math.max(0, Math.round(numOrNull(form.ordem) ?? 0)),
      }),
    onSuccess: (res) => {
      if (!res.ok) {
        setMsg(res.error ?? "Não foi possível salvar o prato.");
        return;
      }
      setMsg(form.id ? "Prato atualizado." : "Prato adicionado ao cardápio.");
      setForm({ id: null, nome: "", descricao: "", preco: "", categoria: form.categoria, ordem: String(estab.menu.length + 1) });
    },
    onError: () => setMsg("Não foi possível salvar o prato agora. Confira os campos."),
    onSettled: invalidate,
  });

  const remove = useMutation({
    mutationFn: (id: number) => api.ownerDeleteMenuItem({ token, id }),
    onSuccess: () => setMsg("Prato removido do cardápio."),
    onError: () => setMsg("Não foi possível remover o prato agora."),
    onSettled: invalidate,
  });

  return (
    <div className="mt-3 rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-3">
      <p className="mb-2 font-medium">Cardápio de {estab.name}</p>
      {estab.cardapioFonte && <p className="mb-2 text-xs text-[var(--dim)]">Fonte registrada: {estab.cardapioFonte}</p>}
      {estab.menu.length === 0 ? (
        <p className="mb-3 text-sm text-[var(--dim)]">Nenhum prato cadastrado — no app aparece “cardápio a confirmar com a casa”.</p>
      ) : (
        <ul className="mb-3 space-y-1.5">
          {estab.menu.map((m) => (
            <li key={m.id} className="flex flex-wrap items-center justify-between gap-2 text-sm">
              <span>
                <strong>{m.nome}</strong>
                {m.categoria ? <span className="text-[var(--dim)]"> · {m.categoria}</span> : null}
                {m.descricao ? <span className="block text-xs text-[var(--dim)]">{m.descricao}</span> : null}
              </span>
              <span className="flex items-center gap-2">
                <span className="font-medium text-[var(--accent-2)]">{m.preco !== null ? fmtBRL(m.preco) : m.precoExt ? m.precoExt : "sem preço"}</span>
                <GhostButton
                  onClick={() =>
                    setForm({
                      id: m.id,
                      nome: m.nome,
                      descricao: m.descricao ?? "",
                      preco: m.preco === null ? "" : String(m.preco),
                      categoria: m.categoria ?? "",
                      ordem: "0",
                    })
                  }
                >
                  Editar
                </GhostButton>
                {confirmDelete === m.id ? (
                  <GoldButton
                    onClick={() => {
                      remove.mutate(m.id);
                      setConfirmDelete(null);
                    }}
                  >
                    Confirmar
                  </GoldButton>
                ) : (
                  <GhostButton onClick={() => setConfirmDelete(m.id)}>Remover</GhostButton>
                )}
              </span>
            </li>
          ))}
        </ul>
      )}
      <form
        className="grid gap-3 sm:grid-cols-2"
        onSubmit={(e) => {
          e.preventDefault();
          if (form.nome.trim().length < 2) {
            setMsg("Informe o nome do prato.");
            return;
          }
          save.mutate();
        }}
      >
        <Field label="Nome do prato">
          <input {...FIELDS.ownerSaveMenuItem.nome} className={inputCls} value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} />
        </Field>
        <Field label="Preço publicado (R$) — em branco = sem preço">
          <input {...FIELDS.ownerSaveMenuItem.preco} className={inputCls} type="number" inputMode="decimal" value={form.preco} onChange={(e) => setForm({ ...form, preco: e.target.value })} aria-label="Preço do prato" />
        </Field>
        <Field label="Descrição curta">
          <input {...FIELDS.ownerSaveMenuItem.descricao} className={inputCls} value={form.descricao} onChange={(e) => setForm({ ...form, descricao: e.target.value })} />
        </Field>
        <Field label="Categoria (ex.: Entradas, Pratos)">
          <input {...FIELDS.ownerSaveMenuItem.categoria} className={inputCls} value={form.categoria} onChange={(e) => setForm({ ...form, categoria: e.target.value })} />
        </Field>
        <Field label="Ordem no cardápio">
          <input {...FIELDS.ownerSaveMenuItem.ordem} className={inputCls} type="number" inputMode="numeric" value={form.ordem} onChange={(e) => setForm({ ...form, ordem: e.target.value })} aria-label="Ordem do prato no cardápio" />
        </Field>
        <div className="flex items-end gap-2">
          <GoldButton type="submit" disabled={save.isPending}>{form.id ? "Salvar prato" : "Adicionar prato"}</GoldButton>
          {form.id !== null && (
            <GhostButton onClick={() => setForm({ id: null, nome: "", descricao: "", preco: "", categoria: "", ordem: "0" })}>Cancelar edição</GhostButton>
          )}
        </div>
      </form>
      {msg && <p role="status" className="mt-2 text-sm text-[var(--dim)]">{msg}</p>}
    </div>
  );
}
