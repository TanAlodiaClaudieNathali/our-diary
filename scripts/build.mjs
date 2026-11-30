import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sourceDir = path.join(projectRoot, "source");
const templatePath = path.join(sourceDir, "index-modular.html");
const cssPath = path.join(sourceDir, "v1.css");
const jsPath = path.join(sourceDir, "v1.js");
const outputPath = path.join(sourceDir, "index.html");
const distDir = path.join(projectRoot, "dist");
const productionAssets = [
  "manifest.webmanifest",
  "service-worker.js",
  "app-icon.svg",
  "app-icon-180.png",
  "app-icon-192.png",
  "app-icon-512.png"
];

const [template, css, javascript] = await Promise.all([
  readFile(templatePath, "utf8"),
  readFile(cssPath, "utf8"),
  readFile(jsPath, "utf8")
]);

if (css.includes("</style>")) throw new Error("v1.css contains a closing style tag");
if (javascript.includes("</script>")) throw new Error("v1.js contains a closing script tag");

const stylesheetTag = '  <link rel="stylesheet" href="v1.css">';
const scriptTag = '  <script src="v1.js"></script>';
if (!template.includes(stylesheetTag) || !template.includes(scriptTag)) {
  throw new Error("index-modular.html is missing the expected CSS or JavaScript marker");
}

const output = template
  .replace(
    stylesheetTag,
    `  <!-- Generated from index-modular.html + v1.css + v1.js. Do not edit directly. -->\n  <style>\n${css.trimEnd()}\n  </style>`
  )
  .replace(scriptTag, `  <script>\n${javascript.trimEnd()}\n  </script>`);

if (process.argv.includes("--check")) {
  const current = await readFile(outputPath, "utf8").catch(() => "");
  let valid = current === output;
  const expectedFiles = [["index.html", Buffer.from(output)], ...await Promise.all(productionAssets.map(async name => [name, await readFile(path.join(sourceDir, name))]))];
  for (const [name, expected] of expectedFiles) {
    const deployed = await readFile(path.join(distDir, name)).catch(() => null);
    if (!deployed || !deployed.equals(expected)) valid = false;
  }
  if (!valid) {
    console.error("The HTML bundle or dist package is out of date. Run: npm run build");
    process.exitCode = 1;
  } else {
    console.log("source/index.html and dist/ are up to date");
  }
} else {
  await writeFile(outputPath, output, "utf8");
  await rm(distDir, { recursive: true, force: true });
  await mkdir(distDir, { recursive: true });
  await writeFile(path.join(distDir, "index.html"), output, "utf8");
  await Promise.all(productionAssets.map(async name => writeFile(path.join(distDir, name), await readFile(path.join(sourceDir, name)))));
  console.log("Built source/index.html and the installable PWA package in dist/");
}
