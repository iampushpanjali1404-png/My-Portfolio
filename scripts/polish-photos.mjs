import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, "public", "images");

fs.mkdirSync(OUT_DIR, { recursive: true });

// Subtle warm literary color grade matrix helpers
function warmMatrix(redBoost = 1.04, greenBoost = 1.01, blueScale = 0.94) {
  return [
    [redBoost, 0.015, 0.0],
    [0.0, greenBoost, 0.01],
    [0.0, 0.01, blueScale],
  ];
}

const JOBS = [
  {
    src: "Profile Photo.jpeg",
    out: "hero-jnu.webp",
    // Closer editorial framing on her maroon/ivory saree with JNU brick steps & Convention Centre banner
    extract: { left: 300, top: 470, width: 608, height: 810 },
    resize: { width: 1080, height: 1440 },
    modulate: { brightness: 1.0, saturation: 0.86, hue: 2 },
    linear: { a: 1.04, b: -4 },
    recomb: warmMatrix(1.03, 1.0, 0.94),
    sharpen: 0.7,
    quality: 84,
  },
  {
    src: "WhatsApp Image 2026-12-20 at 11.51.05.jpeg",
    out: "study-portrait.webp",
    // Crops out bottom-right sparkle watermark cleanly
    extract: { left: 24, top: 0, width: 810, height: 1080 },
    resize: { width: 1080, height: 1440 },
    modulate: { brightness: 1.03, saturation: 1.04 },
    linear: { a: 1.05, b: -4 },
    recomb: warmMatrix(1.04, 1.01, 0.95),
    sharpen: 1.0,
  },
  {
    src: "WhatsApp Image 2026-12-20 at 12.06.41.jpeg",
    out: "seminar-portrait.webp",
    extract: { left: 0, top: 45, width: 699, height: 932 },
    resize: { width: 960, height: 1280 },
    modulate: { brightness: 0.97, saturation: 1.03 },
    linear: { a: 1.03, b: -5 },
    recomb: warmMatrix(1.03, 1.01, 0.95),
    sharpen: 0.75,
    quality: 84,
  },
  {
    src: "WhatsApp Image 2026-12-20 at 11.33.21.jpeg",
    out: "tigaon-college.webp",
    // Keeps readable Shaheed Smarak Govt. P.G. College signboard & trims outer parking cars
    extract: { left: 820, top: 920, width: 1860, height: 2480 },
    resize: { width: 1080, height: 1440 },
    modulate: { brightness: 0.97, saturation: 1.05 },
    linear: { a: 1.06, b: -8 },
    recomb: warmMatrix(1.04, 1.0, 0.93),
    sharpen: 0.55,
    quality: 80,
  },
  {
    src: "WhatsApp Image 2026-12-20 at 11.30.11.jpeg",
    out: "campus-steps.webp",
    // Warms overcast lighting & removes empty foreground
    extract: { left: 320, top: 880, width: 2130, height: 2840 },
    resize: { width: 1080, height: 1440 },
    modulate: { brightness: 1.01, saturation: 1.06 },
    linear: { a: 1.06, b: -6 },
    recomb: warmMatrix(1.05, 1.01, 0.92),
    sharpen: 1.0,
  },
  {
    src: "WhatsApp Image 2026-12-20 at 12.01.50.jpeg",
    out: "hpsc-selection.webp",
    // Preserves full HPSC Panchkula signboard + full saree, trims edge vehicles
    extract: { left: 32, top: 0, width: 920, height: 1248 },
    resize: { width: 960, height: 1302 },
    modulate: { brightness: 0.99, saturation: 1.05 },
    linear: { a: 1.06, b: -6 },
    recomb: warmMatrix(1.04, 1.01, 0.94),
    sharpen: 1.0,
  },
  {
    src: "WhatsApp Image 2026-12-20 at 11.40.03.jpeg",
    out: "rpsc-interview.webp",
    // Crops tall screenshot ratio cleanly to 3:4, removes extra empty asphalt & sky
    extract: { left: 0, top: 240, width: 561, height: 748 },
    resize: { width: 840, height: 1120 },
    modulate: { brightness: 1.02, saturation: 1.05 },
    linear: { a: 1.05, b: -4 },
    recomb: warmMatrix(1.03, 1.01, 0.95),
    sharpen: 1.15,
  },
  {
    src: "WhatsApp Image 2026-12-20 at 11.54.52.jpeg",
    out: "jnu-felicitation.webp",
    // Neutralizes harsh blue/violet projector cast for warmer natural skin tones
    extract: { left: 0, top: 80, width: 853, height: 1137 },
    resize: { width: 960, height: 1280 },
    modulate: { brightness: 0.98, saturation: 0.95 },
    linear: { a: 1.05, b: -4 },
    recomb: warmMatrix(1.1, 1.02, 0.82),
    sharpen: 1.05,
  },
];

async function run() {
  for (const job of JOBS) {
    const inputPath = path.join(ROOT, job.src);
    const outputPath = path.join(OUT_DIR, job.out);

    const meta = await sharp(inputPath).metadata();
    const safeExtract = {
      left: Math.max(0, Math.min(job.extract.left, (meta.width ?? 0) - 1)),
      top: Math.max(0, Math.min(job.extract.top, (meta.height ?? 0) - 1)),
      width: Math.min(job.extract.width, (meta.width ?? 0) - job.extract.left),
      height: Math.min(job.extract.height, (meta.height ?? 0) - job.extract.top),
    };

    await sharp(inputPath)
      .rotate()
      .extract(safeExtract)
      .resize(job.resize.width, job.resize.height, { fit: "cover" })
      .recomb(job.recomb)
      .modulate(job.modulate)
      .linear(job.linear.a, job.linear.b)
      .sharpen(job.sharpen)
      .webp({ quality: job.quality ?? 84, effort: 5 })
      .toFile(outputPath);

    const stat = fs.statSync(outputPath);
    console.log(
      `✓ ${job.out} (${job.resize.width}x${job.resize.height}) — ${Math.round(
        stat.size / 1024
      )} KB`
    );
  }
}

run().catch((err) => {
  console.error("Photo polishing failed:", err);
  process.exit(1);
});
