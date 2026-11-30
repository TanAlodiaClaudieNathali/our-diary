import { deflateSync } from "node:zlib";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sourceDir = path.join(projectRoot, "source");
const sizes = [180, 192, 512];

function crc32(buffer) {
  let crc = 0xffffffff;
  for (const byte of buffer) {
    crc ^= byte;
    for (let bit = 0; bit < 8; bit++) crc = (crc >>> 1) ^ (0xedb88320 & -(crc & 1));
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const name = Buffer.from(type);
  const size = Buffer.alloc(4);
  size.writeUInt32BE(data.length);
  const checksum = Buffer.alloc(4);
  checksum.writeUInt32BE(crc32(Buffer.concat([name, data])));
  return Buffer.concat([size, name, data, checksum]);
}

function icon(size) {
  const pixels = Buffer.alloc(size * size * 4);
  const set = (x, y, color) => {
    const offset = (y * size + x) * 4;
    pixels[offset] = color[0];
    pixels[offset + 1] = color[1];
    pixels[offset + 2] = color[2];
    pixels[offset + 3] = 255;
  };
  const ivory = [244, 237, 227];
  const rose = [156, 93, 98];
  const white = [255, 250, 244];

  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const dx = (x + 0.5 - size / 2) / size;
    const dy = (y + 0.5 - size / 2) / size;
    set(x, y, dx * dx + dy * dy <= 0.34 * 0.34 ? rose : ivory);
  }

  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const hx = (x + 0.5 - size / 2) / (size * 0.19);
    const hy = -(y + 0.5 - size * 0.49) / (size * 0.19);
    const heart = Math.pow(hx * hx + hy * hy - 1, 3) - hx * hx * Math.pow(hy, 3);
    if (heart <= 0) set(x, y, white);
  }

  const line = (left, right, centerY) => {
    const radius = Math.max(2, Math.round(size * 0.016));
    for (let y = centerY - radius; y <= centerY + radius; y++) for (let x = left; x <= right; x++) {
      const nearLeft = x < left + radius;
      const nearRight = x > right - radius;
      const cx = nearLeft ? left + radius : nearRight ? right - radius : x;
      if ((x - cx) ** 2 + (y - centerY) ** 2 <= radius ** 2 || (!nearLeft && !nearRight)) set(x, y, rose);
    }
  };
  line(Math.round(size * 0.40), Math.round(size * 0.60), Math.round(size * 0.43));
  line(Math.round(size * 0.40), Math.round(size * 0.60), Math.round(size * 0.50));
  line(Math.round(size * 0.40), Math.round(size * 0.54), Math.round(size * 0.57));

  const scanlines = Buffer.alloc((size * 4 + 1) * size);
  for (let y = 0; y < size; y++) {
    const row = y * (size * 4 + 1);
    scanlines[row] = 0;
    pixels.copy(scanlines, row + 1, y * size * 4, (y + 1) * size * 4);
  }
  const header = Buffer.alloc(13);
  header.writeUInt32BE(size, 0);
  header.writeUInt32BE(size, 4);
  header[8] = 8;
  header[9] = 6;
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk("IHDR", header),
    chunk("IDAT", deflateSync(scanlines, { level: 9 })),
    chunk("IEND", Buffer.alloc(0))
  ]);
}

let changed = false;
for (const size of sizes) {
  const output = icon(size);
  const file = path.join(sourceDir, `app-icon-${size}.png`);
  if (process.argv.includes("--check")) {
    const current = await readFile(file).catch(() => null);
    if (!current || !current.equals(output)) changed = true;
  } else {
    await writeFile(file, output);
  }
}

if (process.argv.includes("--check")) {
  if (changed) {
    console.error("Generated PNG icons are out of date. Run: npm run icons");
    process.exitCode = 1;
  } else console.log("Generated PNG icons are up to date");
} else console.log(`Generated ${sizes.length} PWA icons`);
