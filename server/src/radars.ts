// Fixed speed-camera ("radar fixo") data for the "Ir agora" navigation.
//
// Compiled by the Bunda de Urso project (CC BY 4.0) from the primary
// sources, preserving the origin of every point: f = "DNIT" (the
// official federal PNCV database) or "MapaRadar" (community source).
// The user-facing source label is always the point's own source.
// radars-data.json is inlined by the bun bundle, so the crossing below
// runs fully offline at route-planning time.

import radarsJson from "./radars-data.json";

export interface RadarPoint {
  lat: number;
  lon: number;
  f: "DNIT" | "MapaRadar";
  via: string | null;
  km: number | null;
  mun: string | null;
  uf: string | null;
  vel: number | null;
}

export interface RadarHit {
  distM: number;
  fonte: string;
  via: string | null;
  km: number | null;
  vel: number | null;
}

const RADARS = radarsJson as unknown as RadarPoint[];

// Great-circle distance between two GPS points (same formula the
// client uses for its live-navigation helpers).
function haversineM(a: { lat: number; lon: number }, b: { lat: number; lon: number }): number {
  const R = 6371000;
  const dla = ((b.lat - a.lat) * Math.PI) / 180;
  const dlo = ((b.lon - a.lon) * Math.PI) / 180;
  const h =
    Math.sin(dla / 2) ** 2 +
    Math.cos((a.lat * Math.PI) / 180) * Math.cos((b.lat * Math.PI) / 180) * Math.sin(dlo / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

// Projects a point onto the route polyline — point-to-SEGMENT, not
// point-to-vertex (same approach as the client's projectOntoPath).
// Returns the distance travelled along the path at the closest
// projection and the perpendicular distance to the path, using a local
// equirectangular scale (meters per degree around the point's
// latitude).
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

const BBOX_MARGIN_DEG = 0.003;
const MAX_PERP_M = 150;
const DEDUPE_ALONG_M = 300;
const MAX_HITS = 50;

/**
 * Crosses the fixed-radar base with a full OSRM route geometry
 * (GeoJSON coordinates: [lon, lat] pairs, BEFORE any thinning).
 * A radar counts when its point-to-segment distance to the route is
 * at most 150 m; distM is the distance travelled along the route up
 * to the projection. Hits closer than 300 m to each other along the
 * route are deduplicated (first one wins, DNIT preferred on a tie).
 * Sorted by distM, capped at 50.
 */
export function crossRadars(geometry: [number, number][]): RadarHit[] {
  const pts: { lat: number; lon: number }[] = [];
  for (const c of geometry) {
    const lon = c?.[0];
    const lat = c?.[1];
    if (typeof lat === "number" && typeof lon === "number") pts.push({ lat, lon });
  }
  if (pts.length < 2) return [];

  const cum: number[] = [0];
  for (let i = 1; i < pts.length; i++) {
    const prev = pts[i - 1];
    const cur = pts[i];
    cum.push(prev && cur ? (cum[i - 1] ?? 0) + haversineM(prev, cur) : (cum[i - 1] ?? 0));
  }

  let minLat = Number.POSITIVE_INFINITY;
  let maxLat = Number.NEGATIVE_INFINITY;
  let minLon = Number.POSITIVE_INFINITY;
  let maxLon = Number.NEGATIVE_INFINITY;
  for (const p of pts) {
    if (p.lat < minLat) minLat = p.lat;
    if (p.lat > maxLat) maxLat = p.lat;
    if (p.lon < minLon) minLon = p.lon;
    if (p.lon > maxLon) maxLon = p.lon;
  }
  minLat -= BBOX_MARGIN_DEG;
  maxLat += BBOX_MARGIN_DEG;
  minLon -= BBOX_MARGIN_DEG;
  maxLon += BBOX_MARGIN_DEG;

  const hits: RadarHit[] = [];
  for (const r of RADARS) {
    if (r.lat < minLat || r.lat > maxLat || r.lon < minLon || r.lon > maxLon) continue;
    const proj = projectOntoPath(r, pts, cum);
    if (proj.distM > MAX_PERP_M) continue;
    hits.push({
      distM: Math.round(proj.progressM),
      fonte: r.f,
      via: r.via ?? null,
      km: r.km ?? null,
      vel: r.vel ?? null,
    });
  }
  hits.sort((a, b) => a.distM - b.distM);

  const kept: RadarHit[] = [];
  for (const hit of hits) {
    const last = kept[kept.length - 1];
    if (last && hit.distM - last.distM < DEDUPE_ALONG_M) {
      // Same spot along the route: keep the first, unless the official
      // DNIT point shows up after a community one at the same position.
      if (last.fonte !== "DNIT" && hit.fonte === "DNIT") kept[kept.length - 1] = hit;
      continue;
    }
    kept.push(hit);
    if (kept.length >= MAX_HITS) break;
  }
  return kept;
}
