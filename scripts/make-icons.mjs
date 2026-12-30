import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const SRC = path.join(ROOT, "public", "images", "seminar-portrait.webp");
const APP_DIR = path.join(ROOT, "src", "app");

// Build a standard ICO file wrapping a 48x48 PNG buffer
function pngToIco(pngBuffer, size = 48) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type = 1 (icon)
  header.writeUInt16LE(1, 4); // count = 1 image

  const entry = Buffer.alloc(16);
  entry.writeUInt8(size >= 256 ? 0 : size, 0); // width
  entry.writeUInt8(size >= 256 ? 0 : size, 1); // height
  entry.writeUInt8(0, 2); // palette colors
  entry.writeUInt8(0, 3); // reserved
  entry.writeUInt16LE(1, 4); // color planes
  entry.writeUInt16LE(32, 6); // bits per pixel
  entry.writeUInt32LE(pngBuffer.length, 8); // image size
  entry.writeUInt32LE(22, 12); // image offset (6 + 16)

  return Buffer.concat([header, entry, pngBuffer]);
}

async function run() {
  // 960x1280 source -> square portrait centered on her face & saree neckline
  const squareExtract = { left: 170, top: 65, width: 620, height: 620 };
  const PUBLIC_DIR = path.join(ROOT, "public");

  for (const [size, dest] of [
    [192, path.join(APP_DIR, "icon.png")],
    [180, path.join(APP_DIR, "apple-icon.png")],
    [48, path.join(PUBLIC_DIR, "favicon-48x48.png")],
    [96, path.join(PUBLIC_DIR, "favicon-96x96.png")],
    [192, path.join(PUBLIC_DIR, "favicon-192x192.png")],
  ]) {
    await sharp(SRC)
      .extract(squareExtract)
      .resize(size, size, { fit: "cover" })
      .png({ quality: 92 })
      .toFile(dest);
  }

  const png48 = await sharp(SRC)
    .extract(squareExtract)
    .resize(48, 48, { fit: "cover" })
    .png({ quality: 95 })
    .toBuffer();

  const ico = pngToIco(png48, 48);
  fs.writeFileSync(path.join(APP_DIR, "favicon.ico"), ico);
  fs.writeFileSync(path.join(PUBLIC_DIR, "favicon.ico"), ico);

  console.log("✓ Generated icon.png, apple-icon.png, favicon.ico, and static /favicon-{48,96,192}.png");
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
