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

function pinIcon(): L.DivIcon {
  return L.divIcon({
    className: "axis-map-pin",
    html: `<span style="display:block;width:14px;height:14px;border-radius:9999px;background:#c9a227;border:2px solid #0a1e33;box-shadow:0 1px 6px rgba(0,0,0,.5)"></span>`,
    iconSize: [14, 14],
    iconAnchor: [7, 7],
  });
}

export function MapViewer({ places, overlays, baseStyle, center, zoom, onUnavailable, className, style }: MapViewerProps): ReactElement {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layerRef = useRef<L.LayerGroup | null>(null);
  const liveMarkerRef = useRef<L.Marker | null>(null);
  const unavailableRef = useRef(onUnavailable);
  unavailableRef.current = onUnavailable;
  const centerRef = useRef(center);
  centerRef.current = center;
  // The live-position pin (the place labeled "Você", present while a
  // center is being followed) is NOT part of the static layer set: it
  // gets its own persistent marker that only moves, so GPS ticks never
  // redraw the route polyline or the fixed pins.
  const livePlace = center ? (places ?? []).find((p) => p.label === "Você") ?? null : null;
  const staticPlacesKey = JSON.stringify((places ?? []).filter((p) => p !== livePlace));
  const overlaysKey = JSON.stringify(overlays ?? []);
  const centerKey = center ? `${center.lat},${center.lng}` : "";
  const liveKey = livePlace ? `${livePlace.lat},${livePlace.lng}` : "";

  // Create the map once; live navigation updates markers/center in place
  // instead of recreating the whole map on every GPS tick.
  useEffect(() => {
    const el = containerRef.current;
    if (!el || mapRef.current) return;
    try {
      const map = L.map(el, { scrollWheelZoom: false, attributionControl: true });
      // Tiles: ALWAYS the standard OpenStreetMap layer, for every
      // baseStyle. The CARTO dark basemap used here until 14/12/2026
      // started answering with dark tiles watermarked "API KEY REQUIRED"
      // (it now demands an API key) — that watermark was the "API" text
      // the owner saw flickering behind the navigation map. Do not
      // reintroduce a keyed basemap without a configured key.
      void baseStyle;
      const tiles = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      });
      tiles.addTo(map);
      layerRef.current = L.layerGroup().addTo(map);
      map.setView([0, 0], 2);
      mapRef.current = map;
      const timer = setTimeout(() => map.invalidateSize(), 60);
      return () => {
        clearTimeout(timer);
        map.remove();
        mapRef.current = null;
        layerRef.current = null;
        liveMarkerRef.current = null;
      };
    } catch {
      unavailableRef.current();
      return;
    }
    // baseStyle is fixed for the life of this map instance.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Static content — route overlays and fixed pins — redraws ONLY when
  // the overlays or the fixed-place set actually change (never per GPS
  // tick, so the drawn route stays still on screen while navigating).
  useEffect(() => {
    const map = mapRef.current;
    const layer = layerRef.current;
    if (!map || !layer) return;
    try {
      const placesList = JSON.parse(staticPlacesKey) as MapViewerPlace[];
      const overlaysList = JSON.parse(overlaysKey) as OverlayShape[];
      layer.clearLayers();
      const bounds: L.LatLngExpression[] = [];
      for (const overlay of overlaysList) {
        const paint = overlay.layers?.[0]?.paint ?? {};
        const color = typeof paint["line-color"] === "string" ? paint["line-color"] : "#c9a227";
        const weight = typeof paint["line-width"] === "number" ? paint["line-width"] : 4;
        for (const feature of overlay.data?.features ?? []) {
          const coords = feature.geometry?.coordinates;
          if (feature.geometry?.type === "LineString" && coords && coords.length > 1) {
            const latLngs = coords.map(([lng, lat]) => [lat, lng] as [number, number]);
            L.polyline(latLngs, { color, weight }).addTo(layer);
            bounds.push(...latLngs);
          }
        }
      }
      for (const place of placesList) {
        L.marker([place.lat, place.lng], { icon: pinIcon() }).addTo(layer).bindTooltip(escapeHtml(place.label), { direction: "top", offset: [0, -10] });
        bounds.push([place.lat, place.lng]);
      }
      // Fitting the whole route is the non-navigating behavior; while a
      // center is being followed, the recentring effect owns the view.
      if (!centerRef.current && bounds.length > 0) {
        map.fitBounds(L.latLngBounds(bounds).pad(0.12));
      }
    } catch {
      unavailableRef.current();
    }
  }, [staticPlacesKey, overlaysKey]);

  // Live-position marker: created once, then only setLatLng per GPS tick.
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    try {
      if (!livePlace) {
        if (liveMarkerRef.current) {
          liveMarkerRef.current.remove();
          liveMarkerRef.current = null;
        }
        return;
      }
      const pos: L.LatLngExpression = [livePlace.lat, livePlace.lng];
      if (liveMarkerRef.current) {
        liveMarkerRef.current.setLatLng(pos);
      } else {
        liveMarkerRef.current = L.marker(pos, { icon: pinIcon() })
          .addTo(map)
          .bindTooltip(escapeHtml(livePlace.label), { direction: "top", offset: [0, -10] });
      }
    } catch {
      unavailableRef.current();
    }
    // liveKey tracks the live place by value; its identity changes often.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [liveKey]);

  // Recentring while following: only when the followed point has moved
  // more than ~25 m from the map's current center, and without animation
  // — no setView per GPS tick, so the map steps calmly instead of
  // shaking and the route does not flicker.
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !center) return;
    try {
      const target = L.latLng(center.lat, center.lng);
      if (map.distance(target, map.getCenter()) > 25) {
        map.setView(target, zoom ?? map.getZoom(), { animate: false });
      }
    } catch {
      unavailableRef.current();
    }
    // centerKey tracks center by value; center object identity changes often.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [centerKey, zoom]);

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
