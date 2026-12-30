# AcePro website redesign

Static site, 13 pages. Same page addresses as the current acepro.in.

- **Look at it:** open `dist/index.html`.
- **Change text, strategies, people, documents, FAQs:** edit `src/data.mjs`, then run `node build.mjs`.
- **Homepage:** `src/home.mjs`. **Other pages:** `src/pages.mjs`. **Header and footer:** `src/layout.mjs`. **Styles:** `src/styles.css`.
- **Flat illustrations:** `src/iso.mjs`. **Menus, reveals, tabs, form:** `src/main.js`.
- **3D model:** `src/scene.src.js`. After editing it, run `node build-scene.mjs`, then `node build.mjs`.
- **Publish:** upload the contents of `dist/`.
- **Preview copy:** `PREVIEW=1 node build.mjs` writes `preview/`, which asks search engines not to list it. The `gh-pages` branch holds this copy.

## How the 3D model works

One floor is one year of investment horizon, taken from `src/data.mjs`. Solid floors are the shortest horizon, glass floors run up to the longest, and an open frame means no upper limit. It shows no returns or performance.

The finished model is saved as `src/scene.js`. Run `npm install` once before `build-scene.mjs`; nothing else needs it.

Visitors who ask for reduced motion get still views, and browsers without 3D get a flat AcePro chevron.

## Before going live

1. Images and PDFs load from `acepro.in/wp-content/uploads/`. Keep that folder on the server, or copy the files into this project first.
2. The contact form opens the visitor's email app. To receive enquiries directly, set `formEndpoint` in `src/data.mjs`.
3. Have the text approved.
