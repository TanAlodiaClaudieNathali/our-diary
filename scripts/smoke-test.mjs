import { access, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sourceDir = path.join(projectRoot, "source");
const distDir = path.join(projectRoot, "dist");
const readSource = name => readFile(path.join(sourceDir, name), "utf8");
const [html, manifestText, serviceWorker] = await Promise.all([
  readSource("scrapbook-mock.html"),
  readSource("manifest.webmanifest"),
  readSource("service-worker.js")
]);
const manifest = JSON.parse(manifestText);
const inlineScript = html.match(/<script>([\s\S]*?)<\/script>/);
if (!inlineScript) throw new Error("Missing scrapbook JavaScript");
new Function(inlineScript[1]);

const requiredIds = [
  "cover-screen",
  "open-book",
  "cover-total",
  "contents-screen",
  "open-reader",
  "open-calendar",
  "reader-screen",
  "reader-spread",
  "previous-page",
  "next-page",
  "music-toggle",
  "background-music",
  "library-screen",
  "together-days",
  "gallery-year",
  "months",
  "month-dialog",
  "date-grid",
  "all-media",
  "day-memories",
  "media-detail-dialog",
  "detail-media"
];
for (const id of requiredIds) {
  if (!html.includes(`id="${id}"`)) throw new Error(`Missing required UI element #${id}`);
}

const requiredBehaviors = [
  "function renderMonths",
  "function renderCalendar",
  "function renderReader",
  "function showScreen",
  "function configureMusic",
  "function playBackgroundMusic",
  "const memoryCards=",
  "fetch(\"memories-manifest.json\")",
  "navigator.serviceWorker.register",
  "data-month=",
  "data-day=",
  "data-media-url="
];
for (const marker of requiredBehaviors) {
  if (!html.includes(marker)) throw new Error(`Missing behavior marker: ${marker}`);
}

if (manifest.start_url !== "./index.html" || manifest.display !== "standalone") throw new Error("PWA manifest must use the built entry point in standalone mode");
for (const size of ["192x192", "512x512"]) {
  if (!manifest.icons.some(icon => icon.sizes === size && icon.type === "image/png")) throw new Error(`Missing required ${size} PNG icon`);
}
const shellMatch = serviceWorker.match(/const APP_SHELL = \[([\s\S]*?)\];/);
if (!shellMatch) throw new Error("Could not find service worker application shell");
const shellFiles = [...shellMatch[1].matchAll(/"\.\/(.*?)"/g)].map(match => match[1]).filter(Boolean);
for (const file of shellFiles) await access(path.join(sourceDir, file)).catch(() => access(path.join(distDir, file)));

console.log(`Smoke checks passed (${requiredIds.length} UI elements, ${requiredBehaviors.length} behaviors)`);
