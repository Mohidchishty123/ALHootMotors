# Ratwah Motors — Luxury & Exotic Automotive Showroom Prototype

Bilingual (English / Arabic with full RTL) static web prototype built for **Ratwah Motors** (`ratwah.net`), located on Al Urubah Rd, Al Raed, Riyadh.

## Tech Stack

- **Next.js** (App Router, static export via `output: "export"`)
- **TypeScript** & **Tailwind CSS**
- **Lucide React** icons
- **Static JSON Data**: `src/data/cars.json`

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Static Production Build

```bash
npm run build
```

This generates the static bundle in `out/`.

## Deploy to Vercel

1. Push `ratwah-web` to a Git repository (or run `npx vercel` inside `ratwah-web`).
2. Vercel auto-detects Next.js; because `next.config.ts` sets `output: "export"`, the site builds cleanly with zero backend or database dependencies.
3. Attach the custom domain `ratwah.net` in the Vercel project settings.
