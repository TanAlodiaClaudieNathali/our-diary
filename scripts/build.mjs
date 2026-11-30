import { copyFile, mkdir, readFile, readdir, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sourceDir = path.join(projectRoot, "source");
const templatePath = path.join(sourceDir, "index-modular.html");
const cssPath = path.join(sourceDir, "v1.css");
const jsPath = path.join(sourceDir, "v1.js");
const outputPath = path.join(sourceDir, "index.html");
const distDir = path.join(projectRoot, "dist");
const memoriesDir = path.join(projectRoot, "memories");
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

const mediaTypes = new Map([
  [".avif", "image/avif"], [".gif", "image/gif"], [".jpeg", "image/jpeg"],
  [".jpg", "image/jpeg"], [".png", "image/png"], [".webp", "image/webp"],
  [".m4v", "video/mp4"], [".mov", "video/quicktime"], [".mp4", "video/mp4"],
  [".webm", "video/webm"]
]);

async function buildMemories() {
  const months = {};
  const mediaFiles = [];
  const years = await readdir(memoriesDir, { withFileTypes: true }).catch(() => []);
  for (const yearEntry of years) {
    if (!yearEntry.isDirectory() || !/^\d{4}$/.test(yearEntry.name)) continue;
    const yearDir = path.join(memoriesDir, yearEntry.name);
    const monthEntries = await readdir(yearDir, { withFileTypes: true });
    for (const monthEntry of monthEntries) {
      if (!monthEntry.isDirectory() || !/^(0[1-9]|1[0-2])$/.test(monthEntry.name)) continue;
      const monthDir = path.join(yearDir, monthEntry.name);
      const key = `${yearEntry.name}-${monthEntry.name}`;
      const note = (await readFile(path.join(monthDir, "month.txt"), "utf8").catch(() => "")).trim();
      const files = await readdir(monthDir, { withFileTypes: true });
      const items = [];
      for (const file of files) {
        if (!file.isFile()) continue;
        const extension = path.extname(file.name).toLowerCase();
        const type = mediaTypes.get(extension);
        if (!type) continue;
        const basename = file.name.slice(0, -extension.length);
        const caption = (await readFile(path.join(monthDir, `${basename}.txt`), "utf8").catch(() => "")).trim();
        const relative = path.posix.join("memories", yearEntry.name, monthEntry.name, file.name);
        items.push({ name: file.name, type, url: relative, caption });
        mediaFiles.push({ source: path.join(monthDir, file.name), relative });
      }
      if (note || items.length) months[key] = { note, items };
    }
  }
  return {
    manifest: Buffer.from(JSON.stringify({ version: 1, months }, null, 2) + "\n"),
    mediaFiles
  };
}

const memoryBuild = await buildMemories();

if (process.argv.includes("--check")) {
  const current = await readFile(outputPath, "utf8").catch(() => "");
  let valid = current === output;
  const expectedFiles = [["index.html", Buffer.from(output)], ["memories-manifest.json", memoryBuild.manifest], ...await Promise.all(productionAssets.map(async name => [name, await readFile(path.join(sourceDir, name))]))];
  for (const [name, expected] of expectedFiles) {
    const deployed = await readFile(path.join(distDir, name)).catch(() => null);
    if (!deployed || !deployed.equals(expected)) valid = false;
  }
  for (const media of memoryBuild.mediaFiles) {
    const [sourceInfo, deployedInfo] = await Promise.all([stat(media.source), stat(path.join(distDir, media.relative)).catch(() => null)]);
    if (!deployedInfo || deployedInfo.size !== sourceInfo.size) valid = false;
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
  await writeFile(path.join(distDir, "memories-manifest.json"), memoryBuild.manifest);
  await Promise.all(productionAssets.map(async name => writeFile(path.join(distDir, name), await readFile(path.join(sourceDir, name)))));
  await Promise.all(memoryBuild.mediaFiles.map(async media => {
    const destination = path.join(distDir, media.relative);
    await mkdir(path.dirname(destination), { recursive: true });
    await copyFile(media.source, destination);
  }));
  console.log(`Built source/index.html and dist/ with ${memoryBuild.mediaFiles.length} scrapbook media file(s)`);
}
