# AcePro website redesign, version 3

Static site, 13 pages, no dependencies. Same page addresses as the current acepro.in. Built around one illustrated world, the AcePro district, made in the brand colours.

- **Look at it:** open `dist/index.html`.
- **Change text, strategies, people, documents, FAQs:** edit `src/data.mjs`, then run `node build.mjs`.
- **Homepage:** `src/home.mjs`. **Other pages:** `src/pages.mjs`. **Header and footer:** `src/layout.mjs`. **Styles:** `src/styles.css`. **Menus, filter, tabs, form:** `src/main.js`.
- **Publish:** upload the contents of `dist/`.
- **Preview copy:** `PREVIEW=1 node build.mjs` writes `preview/`, which asks search engines not to list it.

## Illustrations

All artwork is original. It is modelled in Blender by the scripts in `art/` and saved to `src/art/` as WebP files, so the website itself loads only pictures.

- `art/kit.py`: colours, shapes, trees, vehicles, lighting. `art/town.py`: the district. `art/spots.py`: the small scenes. `art/strategies.py`: the twelve strategies.
- Render again: `blender -b -P art/render.py -- src/art spot:pms,st:galaxy,layer:hq,night`. Add `~` to a name for a quick draft.
- `src/art/art.json` is written by the renderer and tells the page where each layer sits.

Each strategy has its own scene in `art/strategies.py`, chosen from what it holds in `src/data.mjs`: a landmark tower for Large Cap, an observatory for Galaxy, a store for C3B Consumption, a container ship for Core Equity, a stopwatch at half a turn for Short Term Debt, a government building for Long Term Debt, and so on. None of them shows returns or performance.

## Motion

The district assembles once when the page opens, then traffic moves slowly through it. Visitors can pause it, and it rests when off screen. Nothing follows the scroll. Visitors who ask for reduced motion see everything in place.

## Before going live

1. Portraits, the award photo, QR codes and PDFs load from `acepro.in/wp-content/uploads/`. Keep that folder on the server, or copy the files into this project first.
2. The contact form opens the visitor's email app. To receive enquiries directly, set `formEndpoint` in `src/data.mjs`.
3. Have the text approved.
