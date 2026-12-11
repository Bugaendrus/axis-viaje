// Typed RPC client for the standalone server.
//
// Same call shape the page has always used (`api.searchTrip({...})`), now
// over plain fetch: every call POSTs { action, args } as JSON to the
// server's /actions endpoint and returns the action's typed response.
// A non-2xx answer becomes an Error carrying the server's readable
// message, which the page's mutation handlers show next to the control.
//
// `import type { Actions }` is type-only by design: the client bundle
// never pulls in any server runtime (database driver, file APIs, etc.).

import type { z } from "zod";
import type { Actions } from "../../server/src/actions";

type ActionClient<A> = {
  [K in keyof A]: A[K] extends { request: z.ZodType; response: z.ZodType }
    ? (args: z.infer<A[K]["request"]>) => Promise<z.infer<A[K]["response"]>>
    : never;
};

async function call(action: string, args: unknown): Promise<unknown> {
  let res: Response;
  try {
    res = await fetch("/actions", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ action, args: args ?? {} }),
    });
  } catch {
    throw new Error("Não foi possível falar com o servidor agora. Confira a conexão e tente de novo.");
  }
  const data = (await res.json().catch(() => null)) as { error?: string } | null;
  if (!res.ok) {
    throw new Error(data?.error ?? "O servidor não respondeu como esperado. Tente de novo.");
  }
  return data;
}

function createActionClient<A>(): ActionClient<A> {
  return new Proxy(
    {},
    {
      get(_target, prop) {
        if (typeof prop !== "string") return undefined;
        return (args: unknown) => call(prop, args);
      },
    },
  ) as ActionClient<A>;
}

export const api = createActionClient<typeof Actions>();

export type ApiRequest<
  C extends Record<string, (args: never) => Promise<unknown>>,
  K extends keyof C,
> = Parameters<C[K]>[0];

export type ApiResponse<
  C extends Record<string, (args: never) => Promise<unknown>>,
  K extends keyof C,
> = Awaited<ReturnType<C[K]>>;
