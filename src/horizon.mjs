// Horizon chart: one bar per strategy on a 0 to 5.5 year axis, from the stated horizons in data.mjs.
import { strategies } from './data.mjs';
import { esc } from './layout.mjs';
export const MAX = 5.5, START = 4;
// "Up to 6 months" is stored as min 0.5, max null; every other open-ended one is "more than" its minimum
const span = s => s.min < 1 ? { lo: 0, hi: s.min } : { lo: s.min, hi: s.max };
const fits = ({ lo, hi }, v) => hi ? v >= lo && v <= hi : v > lo;
const row = (root, s, live) => { const r = span(s); return `<li><a class="hz-r${!live || fits(r, START) ? ' on' : ''}${r.hi ? '' : ' open'}" href="${root}${s.page}/#${s.id}" data-lo="${r.lo}" data-hi="${r.hi || ''}"><span class="hz-n">${esc(s.name)}</span><span class="hz-t"><i style="--a:${(r.lo / MAX * 100).toFixed(2)}%;--w:${(((r.hi || MAX) - r.lo) / MAX * 100).toFixed(2)}%"></i></span><span class="sr">, ${s.horizon}</span></a></li>`; };
const ticks = `<div class="hz-k" aria-hidden="true"><b>Years</b>${[0, 1, 2, 3, 4, 5].map(k => `<span style="left:${(k / MAX * 100).toFixed(2)}%">${k}</span>`).join('')}</div>`;
const sorted = list => [...list].sort((a, b) => span(a).lo - span(b).lo || (span(a).hi || 9) - (span(b).hi || 9));

export const horizon = root => { const n = strategies.filter(s => fits(span(s), START)).length; return `<div class="hz live" id="horizon" data-in>
  <div class="hz-h"><label for="hz">How long can you stay invested?</label><p class="hz-v" aria-live="polite"><b>${START} years</b><span>${n} of ${strategies.length} strategies</span></p></div>
  <div class="hz-b" style="--p:${START / MAX}"><ol>${sorted(strategies).map(s => row(root, s, true)).join('')}</ol><span class="hz-l" aria-hidden="true"></span>
    <div class="hz-s"><input id="hz" type="range" min="0" max="${MAX}" step="0.5" value="${START}" aria-valuetext="${START} years"></div>${ticks}</div>
  <p class="fine">Horizons as stated for each strategy. This is not a recommendation.</p></div>`; };
export const horizonCard = (root, list) => `<div class="hz" data-in><div class="hz-h"><p class="hz-c">Investment horizon by strategy</p></div><div class="hz-b"><ol>${sorted(list).map(s => row(root, s)).join('')}</ol>${ticks}</div></div>`;
