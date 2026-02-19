# User Manual — KJV & 흠정역 성령 설교 성경 구절

This manual describes how to use and customize the app.

---

## 1. What this app does

- **Shows Bible verses** that align with the Holy Spirit sermon: KJV (English) and 흠정역 한글성경전서 (Korean).
- **Organizes verses by category** (faith, Psalm 35, Holy Spirit, spirit/soul/body, creation, inner man vs flesh, Adam/fall/curse, body of Christ, resurrection, inheritance, fellowship, new heaven and earth, darkness/Satan, redemption, led by Spirit).
- **Displays each verse** in a table: **Reference** | **KJV** | **흠정역 (한글)**.
- **Uses only KJV** as the source for the English text; Korean is from 흠정역 한글성경전서.

---

## 2. Running the app

### Development (local)

```bash
npm install
npm run dev
```

Open **http://localhost:3000**. The page will auto-reload when you change code or data.

### Production build

```bash
npm run build
npm start
```

Then open the URL your server or host provides (e.g. http://localhost:3000).

---

## 3. Using the interface

- **Header**: Title and short description.
- **Category index**: List of category names (한글). Click one to scroll to that section.
- **Sections**: Each section has:
  - **Title** (English and 한글).
  - **Table** with columns: Reference, KJV, 흠정역 (한글).
- **Footer**: Short note about sources (KJV only, Korean from 흠정역).

You can scroll through all categories or use the index to jump.

---

## 4. Editing verses and categories

All content lives in **`src/data/verses.ts`**.

### Structure

- **`VerseRow`**: `ref` (e.g. `"James 1:8"`), `kjv` (KJV text), `krv` (흠정역 한글).
- **`Category`**: `id`, `title`, `titleKo`, `verses` (array of `VerseRow`).
- **`categories`**: Array of all categories; order = order on the page.

### Add a verse

1. Open `src/data/verses.ts`.
2. Find the right category in `categories`.
3. In that category’s `verses` array, add an object:
   ```ts
   { ref: "Book 1:2", kjv: "KJV text here.", krv: "흠정역 한글 여기." }
   ```
4. Save; the dev server will reload.

### Add a category

1. In `src/data/verses.ts`, add a new object to the `categories` array:
   ```ts
   {
     id: "unique-id",
     title: "Category name (English)",
     titleKo: "카테고리 이름 (한글)",
     verses: [
       { ref: "...", kjv: "...", krv: "..." },
       // ...
     ],
   }
   ```
2. Save. The new section and its table will appear on the page; the category index will include it automatically.

### Change KJV or 흠정역 text

- Edit the `kjv` or `krv` string of the corresponding row in `verses.ts` and save.

---

## 5. Tech stack (reference)

- **Next.js** (App Router)
- **TypeScript**
- **Tailwind CSS**

No database or external API; all verses are in `src/data/verses.ts`.

---

## 6. File layout

| Path | Role |
|------|------|
| `src/app/page.tsx` | Main page: header, category index, tables. |
| `src/app/layout.tsx` | Root layout and metadata. |
| `src/app/globals.css` | Global styles (Tailwind). |
| `src/data/verses.ts` | All categories and verse data. |
| `docs/MANUAL.md` | This manual. |
| `docs/TUTORIAL.md` | Step-by-step tutorial. |
| `docs/QUICKSTART.md` | Quick start. |

---

## 7. Troubleshooting

- **Page blank or error**: Run `npm install` and `npm run dev` again; check the terminal for errors.
- **Changes not showing**: Ensure you saved `verses.ts`; if using `npm run dev`, the page should hot-reload.
- **Build fails**: Run `npm run build` and read the error message; often it’s a typo or missing comma in `verses.ts`.

For a step-by-step walkthrough, see [Tutorial](TUTORIAL.md).
