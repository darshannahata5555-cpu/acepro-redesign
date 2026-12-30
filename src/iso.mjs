// Isometric line illustrations. A tower's solid floors = shortest horizon, glass = longest, open frame = no upper limit.
const C = .866, r = n => +n.toFixed(1);
const P = (x, y, z = 0) => [r((x - y) * C), r((x + y) * .5 - z)];
const pts = a => a.map(p => p.join(',')).join(' ');
export const group = s => s.kind === 'Fund of Funds' ? (s.group === 'Debt' ? 'debt' : 'equity') : 'pms';
export const floors = s => ({ solid: s.min, glass: s.max ? s.max - s.min : 0, open: !s.max && s.min >= 3 });

const cube = (x, y, w, d, z0, z1, cls, k = 0) => {
  const t = [P(x, y, z1), P(x + w, y, z1), P(x + w, y + d, z1), P(x, y + d, z1)], b = [P(x + w, y, z0), P(x + w, y + d, z0), P(x, y + d, z0)];
  return `<g class="cu ${cls}" style="--k:${k}"><polygon class="l" points="${pts([t[3], t[2], b[1], b[2]])}"/><polygon class="r" points="${pts([t[2], t[1], b[0], b[1]])}"/><polygon class="t" points="${pts(t)}"/></g>`;
};
const chev = (x, y, z, w, k) => `<polygon class="cv-m" style="--k:${k}" points="${pts([[.2, .2], [.8, .2], [.8, .42], [.42, .42], [.42, .8], [.2, .8]].map(([a, b]) => P(x + a * w, y + b * w, z)))}"/>`;
const wire = (x, y, w, z0, z1, k) => { const v = [[x, y], [x + w, y], [x + w, y + w], [x, y + w]]; return `<g class="cu wire" style="--k:${k}"><path d="${v.map(([a, b]) => `M${P(a, b, z0).join(' ')}L${P(a, b, z1).join(' ')}`).join('')}M${v.map(([a, b]) => P(a, b, z1).join(' ')).join('L')}Z"/></g>`; };

export function tower(s) {
  const { solid, glass, open } = floors(s), W = 100, F = 30, G = 4; let z = 10, o = cube(-14, -14, W + 28, W + 28, 0, 8, 'pad'), k = 0;
  const n = Math.ceil(solid), h = solid < 1 ? F / 2 : F;
  for (; k < n; k++) { o += cube(0, 0, W, W, z, z + h, 'g-' + group(s), k); z += h + G; }
  o += chev(0, 0, z - G, W, k);
  for (let i = 0; i < glass; i++, k++) { o += cube(0, 0, W, W, z, z + F, 'glass', k); z += F + G; }
  if (open) o += wire(0, 0, W, z - G, z + F, k);
  return `<svg class="tw" viewBox="-116 -178 232 302" role="img" aria-label="Tower showing a horizon of ${s.horizon.toLowerCase()}">${o}</svg>`;
}
// Flat five-floor glyph for lists and tables
export function glyph(s) {
  const { solid, glass, open } = floors(s); let o = '';
  for (let i = 0; i < 5; i++) { const c = i < solid ? (solid < 1 ? 'on half' : 'on') : i < solid + glass ? 'gl' : open && i === solid ? 'op' : ''; o = `<i class="${c}"></i>` + o; }
  return `<span class="gy ${group(s)}" aria-hidden="true">${o}</span>`;
}

// Four quarterly reports landing on a pile
export function reports() {
  let o = cube(-10, -10, 150, 190, -12, 0, 'pad');
  for (let q = 0; q < 4; q++) {
    const z = 10 + q * 34, l = (y, a, b, c) => `<path class="${c}" d="M${P(a, y, z + 5).join(' ')}L${P(b, y, z + 5).join(' ')}"/>`;
    o += `<g class="sheet" style="--k:${q}">${cube(0, 0, 130, 170, z, z + 5, 'paper')}${l(26, 16, 70, 'ln b')}${l(48, 16, 112, 'ln')}${l(66, 16, 112, 'ln')}${l(84, 16, 84, 'ln')}<text transform="matrix(.866 .5 -.866 .5 ${P(16, 148, z + 5).join(' ')})">Q${q + 1}</text></g>`;
  }
  return `<svg class="ill" viewBox="-176 -150 330 330" aria-hidden="true">${o}</svg>`;
}
// Two permitted routes reach the portfolio, two stop at the gate
export function gate() {
  const row = (y, t, ok) => `<g class="rt ${ok ? 'ok' : 'no'}" style="--k:${ok ? y / 62 : 1.5}"><path class="tr" d="M8 ${y + 19}H${ok ? 300 : 196}"/><g class="chip"><rect x="0" y="${y}" width="${t.length * 8 + 30}" height="38" rx="4"/><text x="15" y="${y + 24}">${t}</text></g></g>`;
  return `<svg class="ill gate" viewBox="-6 -14 360 262" aria-hidden="true"><path class="wall" d="M204 -6V52M204 0"/><path class="wall" d="M204 118V240"/><rect class="box" x="292" y="14" width="58" height="96" rx="4"/><path class="cvv" d="M304 76l17-17 17 17v11h-8l-9-9-9 9h-8z"/>${row(14, 'Listed shares', 1)}${row(68, 'Debt securities', 1)}${row(136, 'Intraday trades', 0)}${row(190, 'Futures and options', 0)}</svg>`;
}
// Existing shares move across to a new base
export function transfer() {
  let o = cube(-190, -10, 120, 120, -12, 0, 'pad ghosted') + cube(20, -10, 120, 120, -12, 0, 'pad');
  for (let k = 0; k < 4; k++) o += `<g class="mv" style="--k:${k}">${cube(30, 0, 100, 100, 6 + k * 27, 28 + k * 27, k === 3 ? 'g-equity' : 'g-pms')}</g>`;
  return `<svg class="ill" viewBox="-272 -190 400 330" aria-hidden="true">${o}</svg>`;
}
export const scaffold = () => { let o = cube(-14, -14, 128, 128, 0, 8, 'pad') + cube(0, 0, 100, 100, 10, 40, 'g-pms', 0); for (let k = 0; k < 4; k++) o += wire(0, 0, 100, 42 + k * 32, 74 + k * 32, k + 1); return `<svg class="tw" viewBox="-116 -178 232 302" aria-hidden="true">${o}</svg>`; };
export const mark = c => `<svg class="mark ${c || ''}" viewBox="0 0 900 560" aria-hidden="true"><path d="M450 0 900 450v110H790L450 220 110 560H0V450z"/></svg>`;
