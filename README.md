# Ms. Pushpanjali Kumari — 3D Academic Portfolio (आधुनिक साहित्य)

An interactive **3D Bilingual (हिन्दी | English) Academic Portfolio** built for **Ms. Pushpanjali Kumari (सुश्री पुष्पांजलि कुमारी)**, Assistant Professor, Department of Hindi, **Shaheed Smarak Government PG College, Tigaon, Faridabad, Haryana**.

## Highlights
- **Option 1 Literary Aesthetic (“आधुनिक साहित्य”)** — Warm handmade-paper ivory, deep sindoor maroon, antique brass gold, and editorial Devanagari typography (`Rozha One`, `Noto Serif Devanagari`, `Cormorant Garamond`).
- **Interactive Three.js 3D Hero Scene** — Sculpted open manuscript book with gently turning curved pages, antique brass orbital rings, drifting Devanagari calligraphy glyphs, and warm golden dust responding to cursor & scroll depth.
- **Live Bilingual Toggle (`हिन्दी | EN`)** — Instant switching across every heading, bio, timeline, gallery caption, and contact form, saved in `localStorage`.
- **Polished WebP Photography** — Smartly cropped, white-balanced, warm-graded, and watermark-cleaned versions of all 8 curated photos inside `public/images/`.
- **Interactive 3D Tilt Cards & Lightbox Gallery** — Category-filtered gallery (`All`, `Academic`, `Milestones`, `Campus`) with keyboard navigation (`←`, `→`, `Esc`).
- **Zero-Backend Contact** — One-click Copy Email, LinkedIn link, and a pre-filled email draft composer.

## Local Development
```bash
npm install
npm run dev
```

## Re-polishing Photos
If you replace or add photos later, update `scripts/polish-photos.mjs` and run:
```bash
node scripts/polish-photos.mjs
```

## Updating Profile Content
All bilingual text, dates, links, and gallery items live in a single file: `src/data/profile.ts`.

## Deploy to Vercel
1. Push this repository to GitHub (`iampushpanjali1404-png/My-Portfolio`).
2. Import the repository in [Vercel](https://vercel.com/new).
3. Keep the default **Next.js** settings and click **Deploy**.
