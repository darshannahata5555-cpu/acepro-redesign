// Illustrations. The files in src/art are rendered from the Blender scripts in /art; art.json holds each one's size and place.
import { readFileSync } from 'node:fs';
const A = JSON.parse(readFileSync(new URL('./art/art.json', import.meta.url), 'utf8'));
const url = (root, k) => `${root}assets/art/${k}.webp`;
const one = (root, k, sizes) => { const a = A[k], half = Math.round(a.pw / 2); return `src="${url(root, k + '-50')}" srcset="${url(root, k + '-50')} ${half}w, ${url(root, k)} ${a.pw}w" sizes="${sizes}" width="${a.pw}" height="${a.ph}"`; };
export const file = (root, k) => url(root, k + '-50');
export const pic = (root, k, sizes, { cls = 'art', eager = false } = {}) => `<img class="${cls}" ${one(root, k, sizes)} alt="" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
export const strategyPic = (root, id) => `<img class="tw" src="${url(root, id)}" width="${A[id].pw}" height="${A[id].ph}" alt="" loading="lazy" decoding="async">`;

// The district: layers share one frame, so each is placed by its share of that frame.
const pct = v => (v * 100).toFixed(3) + '%';
const place = k => `left:${pct(A[k].x)};top:${pct(A[k].y)};width:${pct(A[k].w)}`;
const sceneSizes = w => `(max-width:620px) ${Math.round(940 * w)}px, (max-width:1180px) ${Math.round(128 * w)}vw, calc(min(100vw, 1560px) * ${w})`;
const layer = (root, k, cls, extra = '', load = '') => `<img class="${cls}" style="${place(k)}${extra}" ${one(root, k, sceneSizes(A[k].w))} alt="" ${load} decoding="async">`;
const car = (root, k, way, secs, from) => `<img class="car ${way}" style="${place(k)};animation-duration:${secs}s;animation-delay:-${from}s" src="${url(root, k)}" width="${A[k].pw}" height="${A[k].ph}" alt="" decoding="async">`;
const pin = (x, y, dir, href, b, s) => `<a class="pin ${dir}" style="left:${x}%;top:${y}%" href="${href}"><b>${b}</b><span>${s}</span></a>`;

export const district = (root, live) => `<div class="scene${live ? ' live' : ''}">${layer(root, 'base', 'ly ground', '', live ? 'fetchpriority="high"' : '')}
${live ? car(root, 'boat', 'sail', 90, 0) : ''}${['hq', 'vault', 'exchange'].map((k, i) => layer(root, k, 'ly', `;--k:${i}`)).join('')}
${live ? car(root, 'bus_out', 'out', 46, 21) + car(root, 'taxi_out', 'out', 34, 4) + car(root, 'car_out', 'out', 34, 23) + car(root, 'taxi_in', 'in', 36, 14) + car(root, 'car_in', 'in', 36, 27) + car(root, 'rick_in', 'in', 44, 3) : ''}
${['towers', 'pavilion', 'site', 'front'].map((k, i) => layer(root, k, k === 'front' ? 'ly ground' : 'ly', `;--k:${i + 3}`)).join('')}
${live ? `<div class="pins">${pin(37.2, 66, 'up', '#custody', 'Custody', 'Held in your name')}${pin(87.5, 73, 'up', '#strategies', 'Twelve strategies', 'Find yours by horizon')}${pin(59, 85, 'up', `${root}fund-of-funds/`, 'Fund of Funds', 'Many funds, one portfolio')}${pin(77, 87, 'up', `${root}alternative-investment-fund/`, 'Emerging Star Fund', 'Coming soon')}</div>` : ''}</div>`;
export const dusk = root => `<div class="scene night">${layer(root, 'night', 'ly ground', '', 'loading="lazy"')}</div>`;
