import type { ReactNode } from "react";
import { api, type ApiResponse } from "./api";

import heroImg from "./assets/hero.jpg";
import recifeImg from "./assets/recife.jpg";
import natalImg from "./assets/natal.jpg";
import pipaImg from "./assets/pipa.jpg";
import gostosoImg from "./assets/gostoso.jpg";
import tourosImg from "./assets/touros.jpg";
import maracajauImg from "./assets/maracajau.jpg";
import noronhaImg from "./assets/noronha.jpg";
import gramadoImg from "./assets/gramado.jpg";
import buenosairesImg from "./assets/buenosaires.jpg";
import lencoisImg from "./assets/lencois.jpg";
import rioImg from "./assets/rio.jpg";
import chapadaImg from "./assets/chapada.jpg";
import manausImg from "./assets/manaus.jpg";

export const IMAGES: Record<string, string> = {
  "hero.jpg": heroImg,
  "recife.jpg": recifeImg,
  "natal.jpg": natalImg,
  "pipa.jpg": pipaImg,
  "gostoso.jpg": gostosoImg,
  "touros.jpg": tourosImg,
  "maracajau.jpg": maracajauImg,
  "noronha.jpg": noronhaImg,
  "gramado.jpg": gramadoImg,
  "buenosaires.jpg": buenosairesImg,
  "lencois.jpg": lencoisImg,
  "rio.jpg": rioImg,
  "chapada.jpg": chapadaImg,
  "manaus.jpg": manausImg,
};

export type Catalog = ApiResponse<typeof api, "getCatalog">;
export type Client = NonNullable<ApiResponse<typeof api, "getSession">["client"]>;
export type TripResult = ApiResponse<typeof api, "searchTrip">["results"][number];
export type Hotel = ApiResponse<typeof api, "listHotels">["hotels"][number];
export type Estab = ApiResponse<typeof api, "listEstablishments">["establishments"][number];
export type Tour = ApiResponse<typeof api, "listTours">["tours"][number];
export type Itinerary = ApiResponse<typeof api, "buildItinerary">;
export type ItineraryItem = Itinerary["items"][number];
export type RouteData = ApiResponse<typeof api, "planRoute">;
export type OwnerData = ApiResponse<typeof api, "ownerData">;

export const MACROS: { id: string; label: string }[] = [
  { id: "nordeste", label: "Nordeste" },
  { id: "norte", label: "Norte" },
  { id: "centro-oeste", label: "Centro-Oeste" },
  { id: "sudeste", label: "Sudeste" },
  { id: "sul", label: "Sul" },
  { id: "internacional", label: "Internacional" },
];

export const PROFILES: { id: string; label: string }[] = [
  { id: "economica", label: "Econômico — diária até R$ 250" },
  { id: "intermediaria", label: "Intermediário — diária de R$ 250 a R$ 600" },
  { id: "premium", label: "Premium — diária acima de R$ 600" },
];

export const TRANSPORTS: { id: string; label: string }[] = [
  { id: "auto", label: "Melhor opção (avião ou terra)" },
  { id: "voo", label: "Avião" },
  { id: "carro", label: "Carro a combustão" },
  { id: "eletrico", label: "Carro elétrico" },
];

export const TICKET_BANDS: { id: number; label: string }[] = [
  { id: 0, label: "Até R$ 60 por pessoa" },
  { id: 1, label: "De R$ 60 a R$ 120 por pessoa" },
  { id: 2, label: "Acima de R$ 120 por pessoa" },
];

export function fmtBRL(v: number | null | undefined): string {
  if (v === null || v === undefined) return "a confirmar";
  return v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
}

export function fmtDateTime(iso: string): string {
  return new Date(iso).toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });
}

export function fmtDate(iso: string | null): string {
  if (!iso) return "—";
  const d = new Date(`${iso}T00:00:00`);
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleDateString("pt-BR");
}

export function getClientToken(): string | null {
  try {
    return localStorage.getItem("axis_client_token");
  } catch {
    return null;
  }
}
export function setClientToken(token: string | null) {
  try {
    if (token) localStorage.setItem("axis_client_token", token);
    else localStorage.removeItem("axis_client_token");
  } catch {
    /* armazenamento indisponível */
  }
}
export function getOwnerToken(): string | null {
  try {
    return sessionStorage.getItem("axis_owner_token");
  } catch {
    return null;
  }
}
export function setOwnerToken(token: string | null) {
  try {
    if (token) sessionStorage.setItem("axis_owner_token", token);
    else sessionStorage.removeItem("axis_owner_token");
  } catch {
    /* armazenamento indisponível */
  }
}

export const inputCls =
  "w-full rounded-[10px] border border-[var(--border)] bg-[var(--surface-2)] px-3 py-2.5 text-[var(--text)] placeholder:text-[var(--dim)] focus:border-[var(--accent)] focus:outline-none";

export function Field({ label, children, hint }: { label: string; children: ReactNode; hint?: string }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-[var(--text)]">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-xs text-[var(--dim)]">{hint}</span>}
    </label>
  );
}

export function GoldButton({
  children,
  onClick,
  disabled,
  type,
}: {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  type?: "button" | "submit";
}) {
  return (
    <button
      type={type ?? "button"}
      onClick={onClick}
      disabled={disabled}
      className="btn-like inline-flex items-center justify-center gap-2 rounded-[10px] bg-[var(--accent)] px-5 py-2.5 font-semibold text-[var(--on-accent)] transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
    >
      {children}
    </button>
  );
}

export function GhostButton({
  children,
  onClick,
  disabled,
}: {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="btn-like inline-flex items-center justify-center gap-2 rounded-[10px] border border-[var(--border)] bg-transparent px-4 py-2.5 font-medium text-[var(--text)] transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
    >
      {children}
    </button>
  );
}

export function StatusPill({ status }: { status: string }) {
  const color =
    status === "APROVADO" ? "var(--ok)" : status === "ALERTA" ? "var(--warn)" : "var(--bad)";
  return (
    <span
      className="inline-block rounded-full px-3 py-1 text-xs font-bold tracking-wide"
      style={{ color, border: `1.5px solid ${color}` }}
    >
      {status}
    </span>
  );
}

export function SectionTitle({ children, sub }: { children: ReactNode; sub?: string }) {
  return (
    <div className="mb-4">
      <h2 className="font-display text-2xl font-semibold text-[var(--text)]">{children}</h2>
      {sub && <p className="mt-1 text-sm text-[var(--dim)]">{sub}</p>}
      <div className="mt-3 h-px w-16 bg-[var(--accent)]" />
    </div>
  );
}
