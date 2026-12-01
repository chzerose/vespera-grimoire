# Vespera — The Personal Grimoire

A responsive, browser-based tarot learning and reflection app. Built with plain HTML, CSS, and JavaScript; no build tools, backend, account, or paid API required.

## Run it

1. Extract the ZIP.
2. Open `index.html` in a modern browser, or use VS Code's Live Server extension.
3. Your learning progress, favorites, readings, theme choice, and journal entries are saved in that browser using `localStorage`.

## Included

- Dark **Nocturne** and light **Enchanted** themes, with saved theme preference.
- A guided beginner curriculum with lesson completion and XP.
- A 78-card reference library with upright/reversed meanings, suit/element associations, reflection prompts, and favorites.
- Daily card, one-card and three-card practice readings, optional reversals, first-impression reflection, and saving readings.
- Personal Book of Shadows journal.
- Beginner knowledge quiz with explanations.
- XP ranks from Witchling to Keeper of the Arcana.
- Responsive layout for phone and desktop.

## Notes and next steps

- Card artwork: your supplied deck (78 cards + card back) is in `assets/cards/`, optimized to WebP and named by card id (`m0`–`m21`, `wands0`–`wands13`, etc.). A missing image falls back to the card back. The meanings use traditional tarot associations as a learning starting point; interpretation varies by reader and context.
- This first version stores data locally in the browser. Clearing browser data can erase it. Use **Export backup / Restore backup** on the Book of Shadows page to move or protect your data. There is no cloud sync.
- Tarot is presented as a reflective and educational practice, not a guaranteed prediction or substitute for professional advice.
- Google Fonts are loaded online; system serif/sans-serif fallbacks are provided if offline.

## Files

- `index.html` — app structure
- `style.css` — responsive styling and both themes
- `app.js` — card data, lessons, navigation, readings, journal, quiz, and local persistence

## Motion & theme layer
- `magic.css` / `magic.js` add the fonts, day/night toggle (top bar, works on mobile), SVG icons, ambient particles, card shuffle/deal/flip, and page transitions. Both respect `prefers-reduced-motion`.
- Fonts load from Google Fonts (Cinzel, Cormorant Garamond, Crimson Pro, Caveat) and need an internet connection; serif fallbacks are built in.

## Pages
- `index.html` — sanctuary (home, lessons, archives, reading room, journal, trials) · `profile.html` — name, birth date, Birth/Soul/Year cards, Daily Omen linked to your chart, Book of Questions · `cosmos.html` — moon, zodiac, planets, elements, numbers · `card.html?id=…` — a full chapter for each of the 78 cards.
- Shared code: `cards-data.js` (cards, lessons, ranks), `cosmos-data.js` (correspondences, moon, birth-card maths), `core.js` + `shell.js` (state and layout for the extra pages).
- Birth/Soul/Year cards use Mary K. Greer's numerology method; zodiac and planet correspondences follow the Golden Dawn tradition with modern outer planets. Moon phase is computed from the date, and the drawing is approximate.

## The Reading Room (`reading-room.html`)
12 fictional clients, 7 spreads (one-card to Celtic Cross), a real Fisher–Yates shuffle (crypto-random) with riffle and cut animations, face-down draws, interpret-before-reveal, spread synthesis, a final reading, a heuristic evaluation across 8 categories, client replies, one clarifier, history and a Mistake Journal. Feedback is rule-based and local — no AI or API. `grimoire.js` is a hook: `GRIM[cardId]={love,career,money,growth,shadow,advice,mistakes}` entries appear in the reference panel automatically.

## Structure notes
- **One shell for every page:** `shell.js` builds the sidebar, top bar and footer. To change navigation, edit the `N` list in `shell.js` only. Pages contain just their own `<section class="page">`.
- Book of Shadows and the original one-card Reading Room were removed. Backup & restore now lives on the Profile page; the question log (Book of Questions) is on Profile; card notes live on each card chapter.
- `familiar.js` (Nox) and `magic.js` (theme, particles, icons) load on every page.
- `grimoire.js` holds the Vespera grimoire text (all 78 cards). Entries override the built-in card text everywhere automatically.

## The Academy (`academy.html`, `lesson.html`)
- `academy-data.js` holds the curriculum (103 lessons across Chapters I–VI) and the quiz generator. Card lessons and quizzes are built from the grimoire text (`GRIM`), so each of the 78 cards has a lesson, and every attempt gets freshly randomized questions.
- Rules: every lesson ends in a 5–10 question quiz (multiple choice, true/false, matching, card recognition, scenarios, comparisons); 80% passes; unlimited retries; explanations after every answer. A lesson is complete only when its quiz is passed. First pass awards XP (25, +10 for a perfect score).
- Missed questions go to the Mistake Journal (on the Academy page) with an explanation, and can be practised; correct answers clear them.
- Chapters V (Becoming a Reader) and VI (Advanced Practice) are included, with the grimoire's 40 gradable practice questions as a quiz bank (10 drawn per attempt).
