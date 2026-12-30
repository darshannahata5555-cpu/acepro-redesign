import { site, img, nav, offices, strategies } from './data.mjs';
import { group, floors } from './iso.mjs';
const sceneData = JSON.stringify(strategies.map(s => ({ id: s.id, g: group(s), ...floors(s) })));
export const esc = s => String(s).replace(/&(?!\w+;)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const arrow = '<svg class="ar" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.500 8h11M9 3.500 13.500 8 9 12.500"/></svg>';
export const ext = '<svg class="ar" viewBox="0 0 16 16" aria-hidden="true"><path d="M4.500 11.500l7-7M5.500 4.500h6v6"/></svg>';
const caret = '<svg class="caret" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.500 4.500 6 8l3.500-3.500"/></svg>';

const header = (root, slug) => `
<a class="skip" href="#main">Skip to content</a>
<header class="top"><div class="bar">
  <a class="logo" href="${root}"><img src="${img.logo}" width="720" height="234" alt="AcePro, a Sarthi Group Enterprise"></a>
  <nav id="nav" aria-label="Main">
    ${nav.map((g, i) => `<div class="grp"><button type="button" class="${g.items.some(x => x[0] === slug) ? 'on' : ''}" aria-expanded="false" aria-controls="m${i}">${g.label}${caret}</button><ul id="m${i}">${g.items.map(([s, t, d]) => `<li><a href="${root}${s}/"${s === slug ? ' aria-current="page"' : ''}><b>${t}</b><span>${d}</span></a></li>`).join('')}</ul></div>`).join('')}
    <a class="plain${slug === 'contact-us' ? ' on' : ''}" href="${root}contact-us/">Contact</a>
    <a class="plain login" href="${site.login}" target="_blank" rel="noopener">Client / distributor login ${ext}</a>
  </nav>
  <a class="btn small" href="${root}contact-us/">Talk to us</a>
  <button class="burger" type="button" aria-expanded="false" aria-controls="nav"><span class="sr">Menu</span><i></i><i></i></button>
</div></header>`;

const footer = root => `
<footer class="foot"><div class="wrap">
  <div class="foot-top">
    <div class="foot-id"><span class="tile"><img src="${img.logo}" width="720" height="234" alt="AcePro" loading="lazy"></span>
      <p>${site.legal} is the asset management arm of <a href="https://www.sarthi.in/" target="_blank" rel="noopener">Sarthi Group</a>, incorporated in 2010.</p>
      <p class="reg">SEBI registered Portfolio Manager<b>${site.reg}</b></p></div>
    ${nav.map(g => `<div><h2>${g.label}</h2><ul>${g.items.map(([s, t]) => `<li><a href="${root}${s}/">${t}</a></li>`).join('')}</ul></div>`).join('')}
  </div>
  <div class="foot-mid">
    ${offices.map(o => `<address><h2>${o.city}${o.note === 'Office' ? '' : ` <span>${o.note}</span>`}</h2>${o.lines.join('<br>')}<br><a href="${o.href}">${o.tel}</a></address>`).join('')}
    <div><h2>Write to us</h2><a href="mailto:${site.email}">${site.email}</a><br><span>Complaints:</span> <a href="mailto:${site.investorEmail}">${site.investorEmail}</a><br><a href="${site.login}" target="_blank" rel="noopener">Client / distributor login</a></div>
    <div><h2>Regulators and exchanges</h2><p class="inline"><a href="https://www.sebi.gov.in/" target="_blank" rel="noopener">SEBI</a><a href="https://www.nseindia.com/" target="_blank" rel="noopener">NSE</a><a href="https://www.bseindia.com/" target="_blank" rel="noopener">BSE</a><a href="https://scores.sebi.gov.in/" target="_blank" rel="noopener">SCORES</a></p>
      <a class="odr" href="https://smartodr.in/" target="_blank" rel="noopener"><img src="${img.odr}" width="516" height="98" alt="SMART ODR, the securities market dispute resolution portal" loading="lazy"></a></div>
  </div>
  <div class="foot-legal"><p>Investments in the securities market are subject to market risks. Read all the related documents carefully before investing. There is no assurance or guarantee that the objective of any strategy will be achieved. Past performance does not indicate future performance.</p><p>© 2026 ${site.legal}. All rights reserved.</p></div>
</div></footer>`;

export function layout({ slug, title, desc, body, root, ld }) {
  const url = `${site.origin}/${slug ? slug + '/' : ''}`;
  return `<!doctype html>
<html lang="en-IN" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<script>document.documentElement.className="js"</script>
<link rel="canonical" href="${url}">
<meta property="og:type" content="website"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${img.logo}">
<meta name="theme-color" content="#ffffff">
<link rel="icon" href="${root}assets/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400..700&display=swap">
<link rel="stylesheet" href="${root}assets/styles.css">
${ld ? `<script type="application/ld+json">${JSON.stringify(ld)}</script>` : ''}
</head>
<body>${header(root, slug)}
<main id="main">${body}</main>${footer(root)}
${body.includes("data-scene=") ? `<script type="application/json" id="scenedata">${sceneData}</script><script src="${root}assets/scene.js" defer></script>` : ""}<script src="${root}assets/main.js" defer></script>
</body>
</html>
`;
}
