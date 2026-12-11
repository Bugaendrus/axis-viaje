// Client building blocks that replace the Muse platform SDK with public
// libraries, keeping the exact props the pages already use:
//
//   SafeAreaTopScrim  — fixed gradient over the phone status-bar inset.
//   RefreshStatusLine — one line saying where the price refresh stands.
//   MapViewer         — Leaflet + OpenStreetMap map with pins and the
//                       route line (gold polyline), drawn from the same
//                       places/overlays props the page passes.
//   FailureNotice     — bottom notice for a mutation that failed without
//                       its own error handler (wired in main.tsx).

import { useEffect, useRef, useState, type CSSProperties, type ReactElement } from "react";
import * as L from "leaflet";
import "leaflet/dist/leaflet.css";

// ---------------------------------------------------------------------------
// SafeAreaTopScrim

const TOP_SAFE_AREA_GRADIENT_MASK =
  "linear-gradient(to bottom, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0.99) 10%, rgba(0, 0, 0, 0.96) 20%, rgba(0, 0, 0, 0.90) 30%, rgba(0, 0, 0, 0.80) 40%, rgba(0, 0, 0, 0.67) 50%, rgba(0, 0, 0, 0.52) 60%, rgba(0, 0, 0, 0.36) 70%, rgba(0, 0, 0, 0.20) 80%, rgba(0, 0, 0, 0.08) 90%, rgba(0, 0, 0, 0) 100%)";

export interface SafeAreaTopScrimProps {
  variant?: "gradient" | "blur" | "solid";
  backgroundColor?: string;
  zIndex?: number;
  className?: string;
  style?: CSSProperties;
}

export function SafeAreaTopScrim({
  variant = "gradient",
  backgroundColor,
  zIndex = 40,
  className,
  style,
}: SafeAreaTopScrimProps): ReactElement {
  const inset = "env(safe-area-inset-top, 0px)";
  const resolved = backgroundColor ?? style?.backgroundColor ?? "var(--bg)";
  const managedStyle: CSSProperties = {
    ...style,
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    zIndex,
    pointerEvents: "none",
    height: variant === "gradient" ? `calc(${inset} + min(2rem, ${inset}))` : inset,
    backgroundColor: resolved,
  };
  if (variant === "gradient") {
    managedStyle.maskImage = TOP_SAFE_AREA_GRADIENT_MASK;
    managedStyle.WebkitMaskImage = TOP_SAFE_AREA_GRADIENT_MASK;
  } else if (variant === "blur") {
    managedStyle.backdropFilter = style?.backdropFilter ?? "blur(12px)";
    managedStyle.WebkitBackdropFilter = style?.WebkitBackdropFilter ?? "blur(12px)";
  }
  return <div aria-hidden className={className} style={managedStyle} />;
}

// ---------------------------------------------------------------------------
// RefreshStatusLine

export interface RefreshStatusLike {
  key: string;
  asOf: string | null;
  attemptedAt: string | null;
  running: boolean;
  late: boolean;
  runningUntil: string | null;
  error: string | null;
  items: Record<string, { asOf: string | null; error: string | null }>;
}

export interface RefreshStatusText {
  refreshing: string;
  updated: string;
  lastUpdated: string;
  failed: string;
  slow: string;
}

export interface RefreshStatusLineProps {
  status: RefreshStatusLike | null | undefined;
  mutation?: { isPending: boolean; error: unknown };
  className?: string;
  text?: Partial<RefreshStatusText>;
  locale?: string;
}

const ENGLISH_REFRESH_TEXT: RefreshStatusText = {
  refreshing: "Refreshing…",
  updated: "Updated",
  lastUpdated: "Last updated",
  failed: "",
  slow: "The refresh is taking longer than usual. The data shown is from the last successful refresh.",
};

function stamp(label: string, iso: string, locale?: string): string {
  const time = new Date(iso).toLocaleString(locale, { dateStyle: "medium", timeStyle: "short" });
  return label.includes("{time}") ? label.replace("{time}", time) : `${label} ${time}`;
}

export function RefreshStatusLine({ status, mutation, className, text, locale }: RefreshStatusLineProps): ReactElement | null {
  const t: RefreshStatusText = { ...ENGLISH_REFRESH_TEXT, ...text };
  const until = status?.running && status.runningUntil ? Date.parse(status.runningUntil) : null;
  const [expired, setExpired] = useState(false);
  const attempted = status?.attemptedAt ?? null;
  const [attemptedAtTap, setAttemptedAtTap] = useState<string | null | undefined>(undefined);
  const pending = mutation?.isPending === true;

  useEffect(() => {
    if (pending) setAttemptedAtTap(attempted);
  }, [pending]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    setExpired(false);
    if (until === null) return;
    const timer = setTimeout(() => setExpired(true), Math.max(0, until - Date.now()));
    return () => clearTimeout(timer);
  }, [until]);

  const updated = status?.asOf ? ` ${stamp(t.lastUpdated, status.asOf, locale)}` : "";
  if (pending || (status?.running && !expired)) {
    return (
      <p className={className} role="status">
        {t.refreshing}
      </p>
    );
  }
  const statusMovedOn = attemptedAtTap !== undefined && attempted !== attemptedAtTap;
  const tapError = mutation?.error instanceof Error && !statusMovedOn ? mutation.error.message : null;
  const failed = tapError ?? (status?.late ? null : status?.error);
  const error = failed ? t.failed || failed : expired || status?.late ? t.slow : null;
  if (error) {
    return (
      <p className={className} role="alert">
        {`${error}${updated}`}
      </p>
    );
  }
  if (status?.asOf) {
    return <p className={className}>{stamp(t.updated, status.asOf, locale)}</p>;
  }
  return null;
}

// ---------------------------------------------------------------------------
// MapViewer (Leaflet / OpenStreetMap)

export interface MapViewerPlace {
  label: string;
  lat: number;
  lng: number;
}

export interface MapViewerProps {
  places?: MapViewerPlace[];
  overlays?: unknown[];
  baseStyle?: "light" | "dark" | "grayscale";
  center?: { lat: number; lng: number };
  zoom?: number;
  onUnavailable: () => void;
  className?: string;
  style?: CSSProperties;
}

interface OverlayShape {
  data?: {
    features?: {
      geometry?: { type?: string; coordinates?: [number, number][] };
    }[];
  };
  layers?: { paint?: Record<string, unknown> }[];
}

function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] ?? c);
}

export function MapViewer({ places, overlays, baseStyle, center, zoom, onUnavailable, className, style }: MapViewerProps): ReactElement {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const unavailableRef = useRef(onUnavailable);
  unavailableRef.current = onUnavailable;
  const placesKey = JSON.stringify(places ?? []);
  const overlaysKey = JSON.stringify(overlays ?? []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    let map: L.Map | null = null;
    try {
      const placesList = JSON.parse(placesKey) as MapViewerPlace[];
      const overlaysList = JSON.parse(overlaysKey) as OverlayShape[];
      map = L.map(el, { scrollWheelZoom: false, attributionControl: true });
      const tiles =
        baseStyle === "dark"
          ? L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
              maxZoom: 19,
              attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
            })
          : L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
              maxZoom: 19,
              attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
            });
      tiles.addTo(map);

      const bounds: L.LatLngExpression[] = [];
      for (const overlay of overlaysList) {
        const paint = overlay.layers?.[0]?.paint ?? {};
        const color = typeof paint["line-color"] === "string" ? paint["line-color"] : "#c9a227";
        const weight = typeof paint["line-width"] === "number" ? paint["line-width"] : 4;
        for (const feature of overlay.data?.features ?? []) {
          const coords = feature.geometry?.coordinates;
          if (feature.geometry?.type === "LineString" && coords && coords.length > 1) {
            const latLngs = coords.map(([lng, lat]) => [lat, lng] as [number, number]);
            L.polyline(latLngs, { color, weight }).addTo(map);
            bounds.push(...latLngs);
          }
        }
      }
      for (const place of placesList) {
        const icon = L.divIcon({
          className: "axis-map-pin",
          html: `<span style="display:block;width:14px;height:14px;border-radius:9999px;background:#c9a227;border:2px solid #0a1e33;box-shadow:0 1px 6px rgba(0,0,0,.5)"></span>`,
          iconSize: [14, 14],
          iconAnchor: [7, 7],
        });
        L.marker([place.lat, place.lng], { icon }).addTo(map).bindTooltip(escapeHtml(place.label), { direction: "top", offset: [0, -10] });
        bounds.push([place.lat, place.lng]);
      }

      if (bounds.length > 0) {
        map.fitBounds(L.latLngBounds(bounds).pad(0.12));
      } else if (center) {
        map.setView([center.lat, center.lng], zoom ?? 13);
      } else {
        map.setView([0, 0], 2);
      }
      // Leaflet measures the container on init; re-measure once laid out.
      const timer = setTimeout(() => map?.invalidateSize(), 60);
      return () => {
        clearTimeout(timer);
        map?.remove();
      };
    } catch {
      map?.remove();
      unavailableRef.current();
      return;
    }
  }, [placesKey, overlaysKey, baseStyle, center, zoom]);

  return <div ref={containerRef} className={className} style={style} role="img" aria-label="Mapa da rota" />;
}

// ---------------------------------------------------------------------------
// FailureNotice: shown by main.tsx's mutation cache when a mutation fails
// and the page gave it no error handler of its own.

let failureListener: ((message: string | null) => void) | null = null;
let failureTimer: ReturnType<typeof setTimeout> | null = null;

export function showFailureNotice(error: unknown): void {
  const message =
    error instanceof Error ? error.message : "Algo não saiu como esperado. Tente de novo.";
  failureListener?.(message);
  if (failureTimer) clearTimeout(failureTimer);
  failureTimer = setTimeout(() => failureListener?.(null), 6000);
}

export function FailureNotice(): ReactElement | null {
  const [message, setMessage] = useState<string | null>(null);
  useEffect(() => {
    failureListener = setMessage;
    return () => {
      failureListener = null;
    };
  }, []);
  if (!message) return null;
  return (
    <div
      role="alert"
      className="pb-safe fixed inset-x-4 bottom-4 z-50 mx-auto max-w-md rounded-[10px] border border-[var(--bad)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--text)] shadow-lg"
    >
      {message}
    </div>
  );
}
