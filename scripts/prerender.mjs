// Build step: render "/" to static HTML so the hero paints before any JS runs.
// dist/index.html → pre-rendered landing page (hydrated by main.tsx)
// dist/app.html   → empty shell for every other route (vercel.json rewrites to it)
import { readFileSync, writeFileSync, readdirSync, rmSync } from "node:fs";

const shell = readFileSync("dist/index.html", "utf8");
writeFileSync("dist/app.html", shell);

const now = Date.now();
globalThis.__PRERENDER_NOW = now; // same clock for server render and hydration
const { render } = await import("../dist-ssr/entry-server.js");
const html = render();

// Preload the font files the first screen uses (hashed names from the build)
const fonts = readdirSync("dist/assets").filter((f) => /^plus-jakarta-sans-latin-(500|700|800)-normal-.*\.woff2$/.test(f));
const preloads = fonts.map((f) => `<link rel="preload" as="font" type="font/woff2" href="/assets/${f}" crossorigin />`).join("\n    ");

const out = shell
  .replace("</head>", `    ${preloads}\n    <script>window.__PRERENDER_NOW=${now}</script>\n  </head>`)
  .replace('<div id="root"></div>', `<div id="root">${html}</div>`);
if (out === shell) throw new Error("prerender: nothing injected");
writeFileSync("dist/index.html", out);
rmSync("dist-ssr", { recursive: true, force: true });
console.log(`prerender: / → ${Math.round(html.length / 1024)} KB HTML, ${fonts.length} font preloads`);
