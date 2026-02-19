# Tutorial — KJV & 흠정역 성령 설교 구절

Step-by-step guide: run the app, view verses, and add or edit content.

---

## Step 1: Get the project and install

1. Ensure you have **Node.js** (v18+ recommended) and **npm**.
2. Open a terminal in the project folder.
3. Run:
   ```bash
   npm install
   ```
   Wait until dependencies finish installing.

---

## Step 2: Run the app and open the page

1. In the same folder, run:
   ```bash
   npm run dev
   ```
2. In your browser, go to **http://localhost:3000**.
3. You should see the title, category index, and tables of verses (Reference | KJV | 흠정역).

---

## Step 3: Navigate by category

1. At the top, find the **category index** (한글 labels).
2. Click any category name.
3. The page will scroll to that section and show its table.
4. Scroll down to see all categories in order.

---

## Step 4: Edit an existing verse

1. Open **`src/data/verses.ts`** in your editor.
2. Find a category, e.g. `"faith-double-minded"`.
3. Inside `verses`, find a row, e.g. `James 1:8`.
4. Change `krv` (Korean) or `kjv` (KJV) to your desired text. Example:
   ```ts
   { ref: "James 1:8", kjv: "A double minded man is unstable in all his ways.", krv: "두 마음을 품은 사람은 그 모든 행실에 정함이 없느니라" }
   ```
5. Save the file. If `npm run dev` is running, the page will reload with your change.

---

## Step 5: Add a new verse to a category

1. In **`src/data/verses.ts`**, go to the category you want (e.g. `"psalm-35-persecution"`).
2. In that category’s `verses` array, add a new object after an existing one. Example:
   ```ts
   {
     ref: "Psalm 35:28",
     kjv: "And my tongue shall speak of thy righteousness and of thy praise all the day long.",
     krv: "내 혀가 종일토록 주의 의와 주의 찬송을 말하리이다",
   }
   ```
3. Save. The new row will appear in that category’s table.

---

## Step 6: Add a new category

1. In **`src/data/verses.ts`**, find the `categories` array.
2. Add a new object (e.g. after the last category). Use a unique `id` (e.g. `"my-new-category"`):
   ```ts
   {
     id: "my-new-category",
     title: "My new category",
     titleKo: "새 카테고리",
     verses: [
       { ref: "John 3:16", kjv: "For God so loved the world...", krv: "하나님이 세상을 이처럼 사랑하사..." },
     ],
   }
   ```
3. Save. A new section and table will appear on the page, and the category index will include it.

---

## Step 7: Build for production

1. Stop the dev server (Ctrl+C in the terminal).
2. Run:
   ```bash
   npm run build
   npm start
   ```
3. Open **http://localhost:3000** (or your host URL). The app is now running in production mode.

---

## Summary

| Goal | Where | Action |
|------|--------|--------|
| Run locally | Terminal | `npm install` → `npm run dev` → open localhost:3000 |
| Jump to a section | Page | Click a category in the index |
| Change a verse | `src/data/verses.ts` | Edit `kjv` or `krv` in the right row |
| Add a verse | `src/data/verses.ts` | Add `{ ref, kjv, krv }` to a category’s `verses` |
| Add a category | `src/data/verses.ts` | Add `{ id, title, titleKo, verses }` to `categories` |
| Production run | Terminal | `npm run build` → `npm start` |

For more detail, see [Manual](MANUAL.md). For the shortest path, see [Quickstarter](QUICKSTART.md).
