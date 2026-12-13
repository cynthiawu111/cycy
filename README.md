# OFF/ROUTE — A journal for the curious

An original 3-page editorial travel journal for Italy, made as a web design final project. The design favors observation over checklists: custom illustrated cityscapes, quiet typography and an interactive city atlas. This is an independent student prototype, not a travel agency.

## Getting Started

1. Unzip the complete folder.
2. Open `index.html` in Chrome, Safari or Firefox. An internet connection enhances typography via Google Fonts, but the site has local fallback fonts.
3. Use **The journal**, **City atlas**, and **The project** links to explore all 3 pages.
4. No build step, framework, account, or payment integration is required.

## Full feature list

- Responsive editorial layouts using CSS Grid and Flexbox, with mobile navigation.
- Accessible navigation (skip link, ARIA labels/states, keyboard support).
- Four original SVG city illustrations in `images/` (Venice, Florence, Rome, Milan).
- City filters by mood and a saved shortlist using browser localStorage.
- A local-only postcard maker that previews a user-written travel reminder.
- Design-process overview with palette and rationale.
- Reduced-motion preference support and descriptive image alternative text.

## Project pages

- `index.html` — Journal / landing page.
- `atlas.html` — City atlas, filters and shortlist.
- `about.html` — Concept, design system and postcard maker.
- `css/style.css` — Original styling and responsive rules.
- `js/site.js` — Mobile menu and interactive behaviors.

## Publishing to NYU i6

1. Connect to NYU VPN and the i6 server via SFTP in FileZilla.
2. Create `/web/cw4818/offroute-final/` remotely.
3. Upload the **contents** of this folder into that remote directory (do not nest the project folder another level deep).
4. Visit `https://i6.cims.nyu.edu/~cw4818/offroute-final/` and test all three pages and interactive controls.
5. Upload the project ZIP to Brightspace and paste the public website URL.

## Design decisions

- **Palette:** deep ink `#172A2A`, paper `#F5F1E9`, terracotta `#BB654C`, sage `#BFCBC1`.
- **Typography:** Playfair Display (headlines) and DM Sans (body), both with system fallbacks.
- **Visual assets:** Custom-created original SVG illustrations; no stock photos, no prebuilt demo or template.
- **Audience:** Travelers interested in architecture, everyday visual culture and slower experiences.
- **Content:** Original editorial copy; subjective suggestions rather than promises about hours, prices or availability.

## Important notes

- The postcard preview stays in the browser and is not submitted to any server.
- Saved cities use local browser storage when available.
- Web fonts load from Google Fonts; if offline, system serif/sans-serif fallbacks are used.
- See `FEATURES.md` for implemented features, and `PROMPT_LOG.md` for recorded generation requests.
