// Run: node build.mjs             ->  writes the finished site to dist/
//      PREVIEW=1 node build.mjs   ->  writes a copy to preview/ that asks search engines not to list it
import { mkdirSync, writeFileSync, copyFileSync, rmSync, cpSync } from 'node:fs';
import { pages } from './src/pages.mjs';
import { layout } from './src/layout.mjs';
import { site } from './src/data.mjs';

const preview = !!process.env.PREVIEW;
const out = new URL(preview ? './preview/' : './dist/', import.meta.url);
rmSync(out, { recursive: true, force: true });
mkdirSync(new URL('assets/', out), { recursive: true });
for (const f of ['styles.css', 'main.js', 'favicon.svg']) copyFileSync(new URL(`./src/${f}`, import.meta.url), new URL(`assets/${f}`, out));

cpSync(new URL('./src/art/', import.meta.url), new URL('assets/art/', out), { recursive: true, filter: f => !/\/_|art\.json$/.test(f) });

for (const p of pages) {
  const root = p.slug ? '../' : './';
  if (p.slug) mkdirSync(new URL(`${p.slug}/`, out), { recursive: true });
  const html = layout({ ...p, root, body: p.body(root) });
  writeFileSync(new URL(`${p.slug ? p.slug + '/' : ''}index.html`, out), preview ? html.replace('</title>', '</title><meta name="robots" content="noindex">') : html);
}
writeFileSync(new URL('sitemap.xml', out), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map(p => `<url><loc>${site.origin}/${p.slug ? p.slug + '/' : ''}</loc></url>`).join('\n')}\n</urlset>\n`);
writeFileSync(new URL('robots.txt', out), `User-agent: *\nAllow: /\nSitemap: ${site.origin}/sitemap.xml\n`);
console.log(`Built ${pages.length} pages into ${preview ? 'preview' : 'dist'}/`);
