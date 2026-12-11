// Minimal action runtime for the standalone AXIS Travel server.
//
// Replaces the Muse platform SDK with plain public building blocks:
// actions are zod-validated request/response contracts dispatched over
// HTTP (see server.ts), the database is Drizzle over PostgreSQL, and the
// price-refresh status lives in the settings table (same JSON shape the
// Owner Area already renders).

import { eq } from "drizzle-orm";
import type { PostgresJsDatabase } from "drizzle-orm/postgres-js";
import { z } from "zod";
import * as schema from "./schema";

export { z };

export type Db = PostgresJsDatabase<typeof schema>;

export interface Ctx {
  db<TSchema extends Record<string, unknown>>(): PostgresJsDatabase<TSchema>;
  invalidateQueries(): void;
}

export function makeCtx(db: Db): Ctx {
  return {
    db: <TSchema extends Record<string, unknown>>() => db as unknown as PostgresJsDatabase<TSchema>,
    invalidateQueries: () => {},
  };
}

export interface ActionDef<Req extends z.ZodType, Res extends z.ZodType> {
  description: string;
  request: Req;
  response: Res;
  handler: (ctx: Ctx, args: z.infer<Req>) => Promise<z.infer<Res>>;
}

export function defineAction<Req extends z.ZodType, Res extends z.ZodType>(def: ActionDef<Req, Res>): ActionDef<Req, Res> {
  return def;
}

export type ActionsModule = Record<string, ActionDef<z.ZodType, z.ZodType>>;

// ---------------------------------------------------------------------------
// Price-refresh status (stored in the settings table under `refresh:<key>`).

export interface RefreshItemStatus {
  asOf: string | null;
  error: string | null;
}

export interface RefreshStatus {
  key: string;
  asOf: string | null;
  attemptedAt: string | null;
  running: boolean;
  late: boolean;
  runningUntil: string | null;
  error: string | null;
  items: Record<string, RefreshItemStatus>;
}

export const refreshStatusSchema = z.object({
  key: z.string(),
  asOf: z.string().nullable(),
  attemptedAt: z.string().nullable(),
  running: z.boolean(),
  late: z.boolean(),
  runningUntil: z.string().nullable(),
  error: z.string().nullable(),
  items: z.record(
    z.string(),
    z.object({ asOf: z.string().nullable(), error: z.string().nullable() }),
  ),
});

const EMPTY_STATUS: Omit<RefreshStatus, "key"> = {
  asOf: null,
  attemptedAt: null,
  running: false,
  late: false,
  runningUntil: null,
  error: null,
  items: {},
};

async function readStatus(db: Db, key: string): Promise<RefreshStatus> {
  const rows = await db.select().from(schema.settings).where(eq(schema.settings.key, `refresh:${key}`));
  const raw = rows[0]?.value;
  if (!raw) return { key, ...EMPTY_STATUS };
  try {
    const parsed = refreshStatusSchema.parse({ ...JSON.parse(raw), key });
    // A run whose window has passed without a result reads as "late", never
    // as still running.
    if (parsed.running && parsed.runningUntil && Date.parse(parsed.runningUntil) < Date.now()) {
      return { ...parsed, running: false, late: true };
    }
    return parsed;
  } catch {
    return { key, ...EMPTY_STATUS };
  }
}

async function writeStatus(db: Db, status: RefreshStatus): Promise<void> {
  const value = JSON.stringify(status);
  await db
    .insert(schema.settings)
    .values({ key: `refresh:${status.key}`, value })
    .onConflictDoUpdate({ target: schema.settings.key, set: { value } });
}

export async function refreshStatus(ctx: Ctx, key: string): Promise<RefreshStatus> {
  return readStatus(ctx.db<typeof schema>(), key);
}

export interface BackgroundRefreshOptions {
  label: string;
  expectsAction: string;
  message: string;
  timeoutMs?: number;
}

/**
 * Standalone equivalent of the platform's background refresh: there is no
 * agent runtime inside this server, so the research message the owner
 * configured is kept in the status row and the run is marked as started;
 * the researcher (the owner's scheduled task) delivers results through
 * the save action named in `expectsAction`, which completes the run via
 * finishBackgroundRefresh. A run that never delivers reads as "late".
 */
export async function startBackgroundRefresh(
  ctx: Ctx,
  key: string,
  options: BackgroundRefreshOptions,
): Promise<RefreshStatus> {
  const db = ctx.db<typeof schema>();
  const previous = await readStatus(db, key);
  const now = new Date();
  const status: RefreshStatus = {
    ...previous,
    key,
    attemptedAt: now.toISOString(),
    running: true,
    late: false,
    runningUntil: new Date(now.getTime() + (options.timeoutMs ?? 5 * 60_000)).toISOString(),
    error: null,
  };
  await writeStatus(db, status);
  await db
    .insert(schema.settings)
    .values({ key: `refresh_task:${key}`, value: JSON.stringify({ expectsAction: options.expectsAction, message: options.message }) })
    .onConflictDoUpdate({
      target: schema.settings.key,
      set: { value: JSON.stringify({ expectsAction: options.expectsAction, message: options.message }) },
    });
  return status;
}

export interface FinishBackgroundRefreshOptions<T> {
  data: T;
  label: string;
  isEmpty?: (data: T) => boolean;
  save: (data: T) => Promise<void>;
}

function looksEmpty(data: unknown): boolean {
  if (data === null || data === undefined) return true;
  if (Array.isArray(data)) return data.length === 0;
  if (typeof data === "object") return Object.values(data as Record<string, unknown>).every((v) => looksEmpty(v));
  return false;
}

export async function finishBackgroundRefresh<T>(
  ctx: Ctx,
  key: string,
  options: FinishBackgroundRefreshOptions<T>,
): Promise<RefreshStatus> {
  const db = ctx.db<typeof schema>();
  const previous = await readStatus(db, key);
  const now = new Date().toISOString();
  const empty = options.isEmpty ? options.isEmpty(options.data) : looksEmpty(options.data);
  if (empty) {
    const status: RefreshStatus = {
      ...previous,
      key,
      attemptedAt: now,
      running: false,
      late: false,
      runningUntil: null,
      error: `A atualização de ${options.label} não retornou dados — os valores guardados foram mantidos.`,
    };
    await writeStatus(db, status);
    return status;
  }
  await options.save(options.data);
  const status: RefreshStatus = {
    ...previous,
    key,
    asOf: now,
    attemptedAt: now,
    running: false,
    late: false,
    runningUntil: null,
    error: null,
  };
  await writeStatus(db, status);
  return status;
}
