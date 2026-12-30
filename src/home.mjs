import { site, img, strategies, people, faqs } from './data.mjs';
import { esc, arrow } from './layout.mjs';
import { district, pic, strategyPic, file } from './art.mjs';

const link = (href, text, cls = 'more') => `<a class="${cls}" href="${href}">${text} ${arrow}</a>`;
const GROUPS = [['pms', 'Portfolio Management Services', s => !s.group], ['eq', 'Fund of Funds, equity', s => s.group === 'Equity'], ['debt', 'Fund of Funds, debt', s => s.group === 'Debt']];
// "Up to 6 months" is stored as min 0.5, max null; every other open-ended one is "more than" its minimum
const span = s => s.min < 1 ? [0, s.min] : [s.min, s.max || ''];
const tile = (root, s) => { const [lo, hi] = span(s); return `<li><a class="tl" href="${root}${s.page}/#${s.id}" data-lo="${lo}" data-hi="${hi}">${strategyPic(root, s.id)}<b>${esc(s.name)}</b><span>${s.horizon}</span></a></li>`; };
// an illustration standing on a lane, its base resting at y = bottom
const mini = (root, k, top, bottom) => `<image href="${file(root, k)}" x="-64" y="${top}" width="150" height="${bottom - top}" preserveAspectRatio="xMidYMax meet"/>`;
const chips = [['', 'Any'], [.5, '6 months'], [1, '1 year'], [2, '2 years'], [3, '3 years'], [4, '4 years'], [5, '5 years']];

export const home = root => `
<section class="hero"><div class="wrap"><div class="hero-t"><h1>Portfolio management, backed by fundamentals.</h1><p>AcePro is a SEBI registered Portfolio Manager and the asset management arm of Sarthi Group.</p><div class="acts"><a class="btn" href="${root}contact-us/">Talk to us ${arrow}</a><a class="more" href="#strategies">See the strategies</a></div></div></div>
  <div class="stage">${district(root, true)}</div>
  <button class="hold" type="button" aria-pressed="false" hidden><svg viewBox="0 0 16 16" aria-hidden="true"><path class="pa" d="M5 3v10M11 3v10"/><path class="pl" d="M5 3l8 5-8 5z"/></svg><span class="sr">Pause the moving picture</span></button>
</section>
<div class="wrap"><dl class="creds"><div><dt>SEBI registration</dt><dd>${site.reg}</dd></div><div><dt>Incorporated</dt><dd>2010</dd></div><div><dt>Minimum investment</dt><dd>₹50 lakh</dd></div><div><dt>Custodian</dt><dd>Orbis Financial Corporation</dd></div></dl></div>

<section class="sec"><div class="wrap">
  <h2 class="h-w">Three ways to invest with AcePro</h2>
  <div class="bento">
    <a class="bt b1" data-in href="${root}portfolio-management-services/"><div><h3>Portfolio Management Services</h3><p>Six equity strategies, from large caps to emerging businesses. You own every share directly, in your own demat account.</p><span class="go">Explore PMS ${arrow}</span></div>${pic(root, 'pms', '(max-width:900px) 90vw, 640px')}</a>
    <a class="bt b2" data-in href="${root}fund-of-funds/"><div><h3>Fund of Funds</h3><p>Several mutual fund schemes under one roof. Three equity and three debt strategies.</p><span class="go">Explore Fund of Funds ${arrow}</span></div>${pic(root, 'fof', '(max-width:900px) 80vw, 340px')}</a>
    <a class="bt b3" data-in href="${root}alternative-investment-fund/"><div><h3>Alternative Investment Fund</h3><p>Emerging Star Fund, a Category I SME Fund registered with SEBI. The scheme is coming soon.</p><span class="go">About the AIF ${arrow}</span></div>${pic(root, 'aif', '(max-width:900px) 80vw, 340px')}</a>
  </div>
</div></section>

<section class="sec sky" id="strategies"><div class="wrap">
  <div class="sh"><h2>How long can you stay invested?</h2><p>Every strategy states its own horizon. Pick yours to see which ones fit.</p></div>
  <div class="find"><div class="chips" role="group" aria-label="Investment horizon">${chips.map(([v, t], i) => `<button type="button" data-v="${v}" aria-pressed="${!i}">${t}</button>`).join('')}</div><p class="cnt" role="status">All ${strategies.length} strategies</p></div>
  <div class="street">${GROUPS.map(([g, name, f]) => `<section class="row-${g}"><h3>${name}</h3><ul>${strategies.filter(f).map(s => tile(root, s)).join('')}</ul></section>`).join('')}</div>
  <p class="fine note">Horizons as stated for each strategy. This is not a recommendation.</p>
</div></section>

<section class="deep" id="custody"><div class="wrap deep-in">
  <div class="deep-i" data-in>${pic(root, 'custody', '(max-width:900px) 92vw, 620px')}</div>
  <div><h2>Your investments stay in your name</h2><p class="deep-p">We manage the portfolio. You own every security in it.</p>
    <dl><div data-in><dt>Your demat account</dt><dd>Opened in your name, and every investment is held there. AcePro operates it under a power of attorney in your PMS agreement.</dd></div><div data-in><dt>A separate custodian</dt><dd>Orbis Financial Corporation Limited is the custodian and a Depository Participant of NSDL.</dd></div><div data-in><dt>Your bank account</dt><dd>Any income from the investments is credited to you directly.</dd></div></dl></div>
</div></section>

<section class="sec"><div class="wrap">
  <h2 class="h-w">What to expect once you invest</h2>
  <div class="three">
    <article data-in>${pic(root, 'reports', '(max-width:900px) 80vw, 400px')}<h3>A report every 3 months</h3><p>SEBI requires it. You can also log in and see your portfolio statements online.</p></article>
    <article data-in>${pic(root, 'gate', '(max-width:900px) 80vw, 400px')}<h3>No intraday, futures or options</h3><p>We do not use client funds for intraday trading or derivatives.</p></article>
    <article data-in>${pic(root, 'transfer', '(max-width:900px) 80vw, 400px')}<h3>Bring what you already own</h3><p>An existing portfolio worth ₹50 lakh or more can be your investment.</p></article>
  </div>
</div></section>

<section class="sec sky"><div class="wrap inv-b">
  <div><h2>Decide how involved you want to be</h2><p class="lead">PMS comes in three forms. The difference is who makes the final call.</p>
    <div class="tabs" role="tablist" aria-label="Type of service" aria-orientation="vertical">
      ${[['Discretionary', 'You set any specific needs, such as sector restrictions. We manage the rest.', '000'], ['Non-discretionary', 'You approve what is bought and sold, and when. We place the trades.', '010'], ['Advisory', 'You receive our ideas and act on them yourself.', '011']].map(([n, d, p], i) => `<button role="tab" type="button" id="tab${i}" aria-controls="lane" aria-selected="${!i}" tabindex="${i ? -1 : 0}" data-p="${p}"><b>${n}</b><span><span>${d}</span></span></button>`).join('')}
    </div></div>
    <div class="lane" id="lane" role="tabpanel" aria-labelledby="tab0" data-in><svg viewBox="-130 0 850 400" role="img" aria-label="Ideas: AcePro. Decision: AcePro. Trades: AcePro.">
      <path class="lb-a" d="M-122 20H712a8 8 0 0 1 8 8V126a44 44 0 0 1-44 44H-122a8 8 0 0 1-8-8V28a8 8 0 0 1 8-8z"/><path class="lb-y" d="M-122 210H712a8 8 0 0 1 8 8V316a44 44 0 0 1-44 44H-122a8 8 0 0 1-8-8V218a8 8 0 0 1 8-8z"/>
      ${mini(root, 'about', 30, 156)}${mini(root, 'house', 220, 346)}<text class="ln-t" x="-106" y="52">AcePro</text><text class="ln-t" x="-106" y="242">You</text>
      <path class="way" d="M150 102 H630"/>
      ${[['Suggests ideas', 'Ideas'], ['Makes the decision', 'Decision'], ['Places the trades', 'Trades']].map(([t, short], i) => `<g class="st" data-i="${i}" transform="translate(${150 + i * 240} 102)"><circle r="30"/>${['<path d="M-7 2a9 9 0 1 1 14 0c-2 3-3 4-3 7h-8c0-3-1-4-3-7zM-3 13h6"/>', '<path d="M-10 0l7 8L11-8"/>', '<path d="M-11 5h18M2 0l5 5-5 5M11-5H-7M-2-10l-5 5 5 5"/>'][i]}</g><text class="st-t" x="${150 + i * 240}" y="392"><tspan class="lg">${t}</tspan><tspan class="sm">${short}</tspan></text>`).join('')}
    </svg></div>
</div></section>

<section class="sec"><div class="wrap founder">
  <figure class="ph" data-in><img src="${people[0].photo}" width="400" height="400" alt="Deepak Sharma" loading="lazy"></figure>
  <div><h2>Led by Deepak Sharma</h2><p class="who-r">${people[0].role}</p>
    <dl class="facts"><div><dt>Experience</dt><dd>Almost 30 years in financial services</dd></div><div><dt>Last assignment</dt><dd>COO, IL&amp;FS Investsmart Limited, and Principal Officer for Portfolio Management Services</dd></div><div><dt>Expertise</dt><dd>Capital markets, corporate finance, investment banking and investment management</dd></div></dl>${link(root + 'founder/', 'Read the full profile')}</div>
  <div class="board"><h3>Advisory board</h3><ul>${people.slice(1).map(p => `<li data-in><a href="${root}advisory-board/#${p.id}"><span class="ph"><img src="${p.photo}" alt="" loading="lazy"></span><span><b>${p.name}</b><small>${p.short}</small></span></a></li>`).join('')}</ul></div>
</div></section>

<section class="sec rule"><div class="wrap award">
  <div><p class="stars" aria-hidden="true">${'<svg viewBox="0 0 24 24"><path d="M12 2.500l2.900 6.200 6.600.8-4.900 4.600 1.300 6.700L12 17.500l-5.900 3.300 1.300-6.700L2.500 9.500l6.600-.8z"/></svg>'.repeat(3)}</p><h2>Three stars for Large Cap in the FY&nbsp;21-22 PMS Ratings</h2><p>Awarded by PMS Bazaar in its Large Cap Funds category at the PMS &amp; AIF 5.0 summit, with ratings computed and powered by CRISIL. A past rating does not indicate future performance.</p>${link(root + 'awards-accolades/', 'See the award')}</div>
  <figure class="ph" data-in><img src="${img.awardFrame}" width="2560" height="1439" alt="Framed medal and certificate: PMS Bazaar PMS Ratings FY 21-22, Ace Pro Large Cap, three stars" loading="lazy"></figure>
</div></section>

<section class="sec sky"><div class="wrap split ask">
  <div class="sh stack"><h2>Questions investors ask first</h2>${link(root + 'faqs/', 'All questions')}${pic(root, 'faq', '(max-width:900px) 1px, 380px')}</div>
  <div class="faq">${[faqs[1].items[0], faqs[1].items[3], faqs[1].items[5], faqs[2].items[0], faqs[2].items[3]].map(([q, a], i) => `<details name="hf"${i ? '' : ' open'}><summary>${esc(q)}</summary><div>${a.map(t => `<p>${esc(t)}</p>`).join('')}</div></details>`).join('')}</div>
</div></section>`;
