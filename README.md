# Al Hoot Motors — Luxury & Exotic Automotive Showroom Prototype

Bilingual (English / Arabic with full RTL) static web prototype built for **Al Hoot Motors**, located at Showrooms No. 58 & 244, Souq Al Haraj, Sharjah, UAE.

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

1. Push the repository to Git (or run `npx vercel` inside the project root).
2. Vercel auto-detects Next.js; because `next.config.ts` sets `output: "export"`, the site builds cleanly with zero backend or database dependencies.
3. Attach the custom domain in the Vercel project settings.
