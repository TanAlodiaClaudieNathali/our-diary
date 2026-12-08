import { copyFile, mkdir, readFile, readdir, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sourceDir = path.join(projectRoot, "source");
const templatePath = path.join(sourceDir, "scrapbook-mock.html");
const outputPath = path.join(sourceDir, "index.html");
const distDir = path.join(projectRoot, "dist");
const mediaDir = path.join(projectRoot, "media");
const productionAssets = [
  "manifest.webmanifest",
  "service-worker.js",
  "app-icon.svg",
  "app-icon-180.png",
  "app-icon-192.png",
  "app-icon-512.png"
];

const output = await readFile(templatePath, "utf8");

const mediaTypes = new Map([
  [".avif", "image/avif"], [".gif", "image/gif"], [".jpeg", "image/jpeg"],
  [".jpg", "image/jpeg"], [".png", "image/png"], [".webp", "image/webp"],
  [".m4v", "video/mp4"], [".mov", "video/quicktime"], [".mp4", "video/mp4"],
  [".webm", "video/webm"]
]);
const audioTypes = new Map([
  [".aac", "audio/aac"], [".m4a", "audio/mp4"], [".mp3", "audio/mpeg"],
  [".mpeg", "audio/mpeg"], [".mpga", "audio/mpeg"], [".ogg", "audio/ogg"],
  [".wav", "audio/wav"]
]);

async function buildMemories() {
  const months = {};
  const mediaFiles = [];
  let music = null;
  const files = (await readdir(mediaDir, { withFileTypes: true }).catch(() => []))
    .sort((a, b) => a.name.localeCompare(b.name));
  for (const file of files) {
    if (!file.isFile()) continue;
    const extension = path.extname(file.name).toLowerCase();
    const audioType = audioTypes.get(extension);
    if (audioType) {
      if (music) {
        console.warn(`Ignored additional background music: ${file.name}`);
        continue;
      }
      const relative = path.posix.join("media", file.name);
      music = { name: file.name, type: audioType, url: relative };
      mediaFiles.push({ source: path.join(mediaDir, file.name), relative });
      continue;
    }
    const type = mediaTypes.get(extension);
    if (!type) continue;
    const basename = file.name.slice(0, -extension.length);
    const dateMatch = basename.match(/^(\d{2})(0[1-9]|1[0-2])([0-2]\d|3[01])(?:_([1-9]\d*))?$/);
    if (!dateMatch) {
      console.warn(`Ignored media with invalid name: ${file.name}`);
      continue;
    }
    const year = 2000 + Number(dateMatch[1]);
    const month = Number(dateMatch[2]);
    const day = Number(dateMatch[3]);
    const sequence = Number(dateMatch[4] || 0);
    const date = new Date(year, month - 1, day);
    if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
      console.warn(`Ignored media with invalid date: ${file.name}`);
      continue;
    }
    const key = `${year}-${String(month).padStart(2, "0")}`;
    const relative = path.posix.join("media", file.name);
    if (!months[key]) months[key] = { items: [] };
    months[key].items.push({ name: file.name, type, url: relative, day, sequence });
    mediaFiles.push({ source: path.join(mediaDir, file.name), relative });
  }
  for (const month of Object.values(months)) {
    month.items.sort((a, b) => a.day - b.day || a.sequence - b.sequence || a.name.localeCompare(b.name));
  }
  return {
    manifest: Buffer.from(JSON.stringify({ version: 2, months, music }, null, 2) + "\n"),
    mediaFiles,
    music,
    galleryCount: Object.values(months).reduce((total, month) => total + month.items.length, 0)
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
  console.log(`Built source/index.html and dist/ with ${memoryBuild.galleryCount} gallery media file(s)${memoryBuild.music ? " and background music" : ""}`);
}
