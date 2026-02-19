# KJV & 흠정역 — 성령 설교 성경 구절

A Next.js app that collects **KJV-only** Bible verses aligned with the Holy Spirit sermon content, presents them in **tables by category**, with each verse shown in **KJV** followed by **흠정역 한글성경전서** (Korean).

---

## Quickstarter (5 minutes)

1. **Clone or download** the project, then in the project folder run:
   ```bash
   npm install
   npm run dev
   ```
2. Open **http://localhost:3000** in your browser.
3. Use the **category links** at the top to jump to any section; each table shows **Reference | KJV | 흠정역 (한글)**.
4. To **edit verses**: open `src/data/verses.ts`, change `ref`, `kjv`, or `krv` as needed, save — the page will hot-reload.

**Docs:** [Manual](docs/MANUAL.md) · [Tutorial](docs/TUTORIAL.md) · [Quickstarter](docs/QUICKSTART.md) · [Ad copy (Facebook, Instagram, blog, email, etc.)](docs/ads/README.md)

---

## Purpose

- Collect all Bible verses that align with the sermon (faith, Psalm 35, Holy Spirit, spirit/soul/body, creation, inner man vs flesh, Adam/fall/curse, one new man, resurrection, inheritance, fellowship, new heaven and earth, darkness/Satan, redemption, led by Spirit).
- **Source for verses: KJV Bible only.** No other sources used for verse selection or English text.
- Korean column: **흠정역 한글성경전서** only.
- List by category, no redundancy or omissions within the defined categories.

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Data

- **`src/data/verses.ts`** — Categories and verse rows. Each row: `ref`, `kjv`, `krv` (흠정역 한글). Edit here to add verses or correct Korean from 흠정역 한글성경전서.

## GitHub link (bottom-right)

Set your repo URL so the floating "GitHub" button points to your repository:

```bash
# .env.local
NEXT_PUBLIC_GITHUB_URL=https://github.com/your-username/kjv-rd-holyspirit
```

If unset, the button links to `https://github.com`.

## Tech

- Next.js (App Router), TypeScript, Tailwind CSS.
