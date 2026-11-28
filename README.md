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

- Card artwork is original symbolic placeholder artwork generated with CSS and Unicode symbols. No copyrighted Rider–Waite–Smith card scans are bundled. The meanings use traditional tarot associations as a learning starting point; interpretation varies by reader and context.
- This first version stores data locally in the browser. Clearing browser data can erase it. Export/import backup and cloud sync are sensible future additions.
- Tarot is presented as a reflective and educational practice, not a guaranteed prediction or substitute for professional advice.
- Google Fonts are loaded online; system serif/sans-serif fallbacks are provided if offline.

## Files

- `index.html` — app structure
- `style.css` — responsive styling and both themes
- `app.js` — card data, lessons, navigation, readings, journal, quiz, and local persistence
