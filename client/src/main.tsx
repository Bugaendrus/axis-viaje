import { MutationCache, QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import { installBrandIcons } from "./ui";
import { registerServiceWorker } from "./pwa";
import { initPixel } from "./pixel";

installBrandIcons();
registerServiceWorker();
initPixel();
import { FailureNotice, showFailureNotice } from "./compat";
import "./theme.css";

// Standard React Query client with conservative defaults: queries retry a
// couple of times and stay fresh for 30s; a successful mutation refreshes
// the page's queries (the same refresh the server used to trigger), and a
// failed mutation with no error handler of its own surfaces as a notice
// at the bottom of the page instead of failing silently.
const queryClient = new QueryClient({
  mutationCache: new MutationCache({
    onSuccess: (_data, _variables, _context, mutation) => {
      if (mutation.options.onSuccess === undefined && mutation.options.onSettled === undefined) {
        void queryClient.invalidateQueries();
      } else {
        void queryClient.invalidateQueries({ refetchType: "none" });
      }
    },
    onError: (error, _variables, _context, mutation) => {
      if (mutation.options.onError === undefined && mutation.options.onSettled === undefined) {
        showFailureNotice(error);
      }
    },
  }),
  defaultOptions: {
    queries: {
      retry: 2,
      staleTime: 30_000,
      refetchOnWindowFocus: false,
    },
  },
});

const rootEl = document.getElementById("root");
if (!rootEl) {
  throw new Error("missing root element");
}

createRoot(rootEl).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <div>
        <App />
        <FailureNotice />
      </div>
    </QueryClientProvider>
  </StrictMode>,
);
