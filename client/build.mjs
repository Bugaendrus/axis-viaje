// Client bundle for the standalone Axis Viaje app.
//
// Plain Bun.build() with the public bun-plugin-tailwind: bundles
// client/index.html (React + Tailwind) into client/dist/ in production
// mode. Imported assets (photos, Leaflet images) are emitted under
// assets/ and their URLs in the emitted JS/CSS/HTML are re-prefixed to
// match, exactly like the bundle layout the server serves.

import { basename } from "node:path";
import { cp, rm } from "node:fs/promises";
import tailwindPlugin from "bun-plugin-tailwind";

const ENTRY = "./client/index.html";
const OUTDIR = "./client/dist";

await rm(OUTDIR, { force: true, recursive: true });

const result = await Bun.build({
  entrypoints: [ENTRY],
  outdir: OUTDIR,
  minify: true,
  define: {
    "process.env.NODE_ENV": JSON.stringify("production"),
  },
  naming: {
    asset: "assets/[name]-[hash].[ext]",
    chunk: "assets/[name]-[hash].[ext]",
    entry: "[name].[ext]",
  },
  plugins: [tailwindPlugin],
});

if (!result.success) {
  for (const log of result.logs) {
    console.error(log);
  }
  throw new Error("buildClient() failed; see logged diagnostics");
}

// Bun writes imported assets to `assets/<name>-<hash>.<ext>` but emits the
// import URL as a bare `./<name>-<hash>.<ext>`; re-prefix those URLs so
// they resolve against the served /assets/ directory.
const assetFiles = result.outputs
  .filter((output) => output.kind === "asset")
  .map((output) => basename(output.path));

for (const output of result.outputs) {
  if (!/\.(js|css|html)$/.test(output.path)) continue;
  let text = await output.text();
  let changed = false;
  for (const name of assetFiles) {
    const bare = `./${name}`;
    if (text.includes(bare)) {
      text = text.split(bare).join(`./assets/${name}`);
      changed = true;
    }
  }
  if (changed) {
    await Bun.write(output.path, text);
  }
}

// PWA files (manifest, service worker, icons) are served from the site root
// with stable names — copy client/public/ into dist/ as-is.
await cp("./client/public", OUTDIR, { recursive: true });

console.log(`Cliente compilado em ${OUTDIR} (${result.outputs.length} arquivos + PWA).`);
