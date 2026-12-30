# AcePro website redesign, version 2

Static site, 13 pages, no dependencies. Same page addresses as the current acepro.in.

- **Look at it:** open `dist/index.html`.
- **Change text, strategies, people, documents, FAQs:** edit `src/data.mjs`, then run `node build.mjs`.
- **Homepage:** `src/home.mjs`. **Other pages:** `src/pages.mjs`. **Header and footer:** `src/layout.mjs`. **Styles:** `src/styles.css`.
- **Horizon chart:** `src/horizon.mjs`. **Illustrations:** `src/iso.mjs`. **Menus, slider, tabs, form:** `src/main.js`.
- **Publish:** upload the contents of `dist/`.
- **Preview copy:** `PREVIEW=1 node build.mjs` writes `preview/`, which asks search engines not to list it.

## Motion

Animations are short and play once. Nothing follows the scroll: there are no scroll handlers, pinned sections or parallax. Visitors who ask for reduced motion see everything in place.

The horizon chart is drawn from the stated horizons in `src/data.mjs`. It shows no returns or performance.

## Before going live

1. Images and PDFs load from `acepro.in/wp-content/uploads/`. Keep that folder on the server, or copy the files into this project first.
2. The contact form opens the visitor's email app. To receive enquiries directly, set `formEndpoint` in `src/data.mjs`.
3. Have the text approved.
