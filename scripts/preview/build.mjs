/**
 * Harnais de prévisualisation (hors production).
 * Rend les VRAIES vues du site (src/) en HTML statique + hydratation React,
 * sans Next.js, pour pouvoir faire des captures dans un environnement hors-ligne.
 * next/link, next/navigation et next/font sont remplacés par de petits stubs.
 *
 * Usage : node scripts/preview/build.mjs   (nécessite esbuild, react, react-dom)
 */
import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const { build } = createRequire(import.meta.url)("esbuild");
const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "../..");
const out = join(here, "out");
const site = join(out, "site");
const nodePaths = (process.env.NODE_PATH ?? "").split(":").filter(Boolean);

rmSync(out, { recursive: true, force: true });
mkdirSync(site, { recursive: true });

const alias = {
  "next/link": join(here, "stubs/next-link.tsx"),
  "next/navigation": join(here, "stubs/next-navigation.ts"),
  "next/image": join(here, "stubs/next-image.tsx"),
  "@": join(root, "src"),
};

// Comme en production (lib/cv-file.ts) : le bouton « Télécharger » n'apparaît
// que si le PDF est dans public/cv/ (chemins : site.cvFile dans content/site.ts).
const cvFiles = {
  fr: existsSync(join(root, "public/cv/florent-santucci-cv.pdf")),
  en: existsSync(join(root, "public/cv/florent-santucci-resume.pdf")),
};

const common = {
  bundle: true,
  jsx: "automatic",
  alias,
  nodePaths,
  logLevel: "warning",
  define: {
    "process.env.NEXT_PUBLIC_SITE_URL": '"https://www.florentsantucci.ch"',
    "process.env.PREVIEW_CV": JSON.stringify(JSON.stringify(cvFiles)),
  },
  logOverride: { "unsupported-directive": "silent" },
};

// 1. Bundle serveur → rend chaque route en HTML
await build({
  ...common,
  entryPoints: [join(here, "render-entry.tsx")],
  outfile: join(out, "render.cjs"),
  platform: "node",
  format: "cjs",
  external: ["react", "react-dom", "react-dom/server"],
});

// 2. Bundle client → hydrate la page
await build({
  ...common,
  entryPoints: [join(here, "client-entry.tsx")],
  outfile: join(site, "client.js"),
  platform: "browser",
  format: "iife",
  minify: true,
  define: { ...common.define, "process.env.NODE_ENV": '"production"' },
});

// 3. CSS
await build({
  entryPoints: [join(root, "src/styles/index.css")],
  outfile: join(site, "styles.css"),
  bundle: true,
  logLevel: "warning",
});

// 4. Polices : les mêmes fichiers que le site (src/fonts/, voir src/lib/fonts.ts)
cpSync(join(root, "src/fonts"), join(site, "fonts"), { recursive: true });
writeFileSync(
  join(site, "fonts.css"),
  `
@font-face{font-family:"Archivo";src:url(/fonts/archivo-variable.woff2) format("woff2");font-weight:100 900;font-stretch:62% 125%}
@font-face{font-family:"Instrument Serif";src:url(/fonts/instrument-serif-400.woff2) format("woff2");font-style:normal}
@font-face{font-family:"Instrument Serif";src:url(/fonts/instrument-serif-400-italic.woff2) format("woff2");font-style:italic}
@font-face{font-family:"Instrument Sans";src:url(/fonts/instrument-sans-variable.woff2) format("woff2");font-weight:400 700}
@font-face{font-family:"IBM Plex Mono";src:url(/fonts/ibm-plex-mono-400.woff2) format("woff2");font-weight:400}
@font-face{font-family:"IBM Plex Mono";src:url(/fonts/ibm-plex-mono-500.woff2) format("woff2");font-weight:500 700}
:root{--font-display:"Archivo";--font-serif:"Instrument Serif";--font-sans:"Instrument Sans";--font-mono:"IBM Plex Mono"}
`,
);

// 4b. Fichiers publics (portrait, og…)
cpSync(join(root, "public"), site, { recursive: true });

// 5. Rendu
const require = createRequire(import.meta.url);
const { renderAll } = require(join(out, "render.cjs"));
const pages = renderAll();
for (const page of pages) {
  const dir = join(site, page.path);
  mkdirSync(dir, { recursive: true });
  writeFileSync(
    join(dir, "index.html"),
    `<!doctype html><html lang="${page.lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${page.title}</title><link rel="stylesheet" href="/fonts.css"><link rel="stylesheet" href="/styles.css"><script>${page.motionScript}</script></head><body><div id="root">${page.html}</div><script>window.__ROUTE__=${JSON.stringify(page.path)}</script><script src="/client.js"></script></body></html>`,
  );
}
console.log(`✓ ${pages.length} pages rendues dans ${site}`);
