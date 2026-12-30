import { site, img, offices, strategies, people, faqs } from './data.mjs';
import { esc, arrow, ext } from './layout.mjs';
import { glyph, group, reports, gate, transfer, scaffold, mark } from './iso.mjs';

const link = (href, text, cls = 'more') => `<a class="${cls}" href="${href}">${text} ${arrow}</a>`;
const of = g => strategies.filter(s => group(s) === g);
const list = (root, g) => `<ul class="slist${g === 'pms' ? ' six' : ''}">${of(g).map(s => `<li><a href="${root}${s.page}/#${s.id}" data-t="${s.id}">${glyph(s)}<span><b>${esc(s.name)}</b><small>${s.horizon}</small></span></a></li>`).join('')}</ul>`;
const tag = (ch, s) => `<span class="lb" data-at="${ch}:${s.id}"><span>${esc(s.name)}</span></span>`;
const chap = (id, cls, body) => `<section class="chap ${cls}" id="${id}"><div class="chap-in"><div class="wrap">${body}</div></div></section>`;

export const home = root => `
<div class="story" data-scene="story">
  <div class="cv"><div class="cv-dark"></div>${mark('fallback')}<canvas aria-hidden="true"></canvas>
    <div class="labels" aria-hidden="true">
      <span class="lb grp" data-at="1:debt"><span>Fund of Funds, debt</span></span><span class="lb grp" data-at="1:equity"><span>Fund of Funds, equity</span></span><span class="lb grp" data-at="1:pms"><span>Portfolio Management Services</span></span>
      ${of('pms').map(s => tag(2, s)).join('')}${of('equity').map(s => tag(3, s)).join('')}${of('debt').map(s => tag(4, s)).join('')}
      <span class="lb" data-at="5:lid"><span>Demat account in your name</span></span><span class="lb below" data-at="5:base"><span>Custodian: Orbis Financial Corporation</span></span>
    </div>
    <nav class="rail" aria-label="Story chapters">${[['start', 'AcePro'], ['strategies', 'Twelve strategies'], ['pms', 'PMS'], ['fof-equity', 'Equity funds'], ['fof-debt', 'Debt funds'], ['custody', 'In your name']].map(([h, t]) => `<a href="#${h}"><span>${t}</span></a>`).join('')}</nav>
  </div>
  <div class="chaps">
    ${chap('start', 'hero', `<div class="hero-t"><h1 data-split>Portfolio management, backed by fundamentals.</h1><p>AcePro is a SEBI registered Portfolio Manager and the asset management arm of Sarthi Group. We manage equity and fund of funds portfolios from ₹50&nbsp;lakh.</p><div class="acts"><a class="btn" href="${root}contact-us/">Talk to us ${arrow}</a><a class="more" href="#strategies">See the strategies</a></div></div>
      <dl class="creds"><div><dt>SEBI registration</dt><dd>${site.reg}</dd></div><div><dt>Incorporated</dt><dd>2010</dd></div><div><dt>Minimum investment</dt><dd>₹50 lakh</dd></div><div><dt>Custodian</dt><dd>Orbis Financial Corporation</dd></div></dl>`)}
    ${chap('strategies', 'city', `<div class="city-t"><h2>Twelve strategies. One floor is one year.</h2><div><p>Each tower is an AcePro strategy, as tall as the investment horizon it suits.</p><ul class="legend"><li><i class="k1"></i>Shortest horizon</li><li><i class="k2"></i>Longest horizon</li><li><i class="k3"></i>No upper limit</li></ul></div></div>`)}
    ${chap('pms', 'side', `<h2>Six portfolios of listed shares</h2><p>Portfolio Management Services: direct equity, from large caps to emerging businesses, held in your own demat account.</p>${list(root, 'pms')}${link(root + 'portfolio-management-services/', 'Compare PMS strategies')}`)}
    ${chap('fof-equity', 'side', `<h2>Three ways into equity funds</h2><p>Fund of Funds: one portfolio spread across mutual fund schemes, led by large, mid or small caps.</p>${list(root, 'equity')}${link(root + 'fund-of-funds/', 'About Fund of Funds')}`)}
    ${chap('fof-debt', 'side', `<h2>Three strategies in debt funds</h2><p>For shorter horizons and steadier income, from a few months to more than three years.</p>${list(root, 'debt')}${link(root + 'fund-of-funds/', 'About Fund of Funds')}`)}
    ${chap('custody', 'side last', `<h2>Your investments stay in your name</h2><p>We manage the portfolio. You own every security in it.</p><ul class="plain-l"><li>Shares are held in a demat account opened in your name.</li><li>Income is credited to your own bank account.</li><li>AcePro operates the demat account under a power of attorney.</li></ul>`)}
  </div>
</div>

<section class="sec dark after"><div class="wrap">
  <div class="sh"><h2 data-split>What happens once you invest</h2></div>
  <div class="cards3">
    <article class="ic" data-in>${reports()}<h3>A report every 3 months</h3><p>SEBI requires it. You can also log in and see your portfolio statements online.</p></article>
    <article class="ic" data-in>${gate()}<h3>No intraday, futures or options</h3><p>We do not use client funds for intraday trading or derivatives.</p></article>
    <article class="ic" data-in>${transfer()}<h3>Bring what you already own</h3><p>An existing portfolio worth ₹50 lakh or more can be your investment.</p></article>
  </div>
</div></section>

<section class="sec inv"><div class="wrap">
  <div class="sh"><h2 data-split>Decide how involved you want to be</h2><p>PMS comes in three forms. The difference is who makes the final call.</p></div>
  <div class="inv-b" data-in>
    <div class="tabs" role="tablist" aria-label="Type of service">
      ${[['Discretionary', 'You set any specific needs, such as sector restrictions. We manage the rest.', '000'], ['Non-discretionary', 'You approve what is bought and sold, and when. We place the trades.', '010'], ['Advisory', 'You receive our ideas and act on them yourself.', '011']].map(([n, d, p], i) => `<button role="tab" type="button" id="tab${i}" aria-controls="lane" aria-selected="${!i}" tabindex="${i ? -1 : 0}" data-p="${p}"><b>${n}</b><span>${d}</span></button>`).join('')}
    </div>
    <div class="lane" id="lane" role="tabpanel" aria-labelledby="tab0"><svg viewBox="0 0 720 400" role="img" aria-label="Ideas: AcePro. Decision: AcePro. Trades: AcePro.">
      <rect class="lb-a" x="0" y="20" width="720" height="150" rx="4"/><rect class="lb-y" x="0" y="210" width="720" height="150" rx="4"/>
      <text class="ln-t" x="24" y="54">AcePro</text><text class="ln-t" x="24" y="244">You</text>
      <path class="way" d="M150 102 H630"/><circle class="run" r="7"/>
      ${[['Suggests ideas', 'Ideas'], ['Makes the decision', 'Decision'], ['Places the trades', 'Trades']].map(([t, short], i) => `<g class="st" data-i="${i}"><circle r="30"/>${['<path d="M-7 2a9 9 0 1 1 14 0c-2 3-3 4-3 7h-8c0-3-1-4-3-7zM-3 13h6"/>', '<path d="M-10 0l7 8L11-8"/>', '<path d="M-11 5h18M2 0l5 5-5 5M11-5H-7M-2-10l-5 5 5 5"/>'][i]}</g><text class="st-t" x="${150 + i * 240}" y="392"><tspan class="lg">${t}</tspan><tspan class="sm">${short}</tspan></text>`).join('')}
    </svg></div>
  </div>
</div></section>

<section class="sec aif"><div class="wrap"><div class="aif-in" data-in><div class="aif-p">${scaffold()}</div><div><h2>Coming next: Emerging Star Fund</h2><p>AcePro is the investment manager for Emerging Star Fund, registered with SEBI as an Alternative Investment Fund under Category I, SME Fund. The scheme is coming soon.</p>${link(root + 'alternative-investment-fund/', 'About the AIF')}</div></div></div></section>

<section class="sec founder-s"><div class="wrap founder">
  <figure class="ph" data-in><img data-px src="${people[0].photo}" alt="Deepak Sharma" loading="lazy"></figure>
  <div><h2 data-split>Led by Deepak Sharma</h2><p class="who-r">${people[0].role}</p>
    <dl class="facts"><div><dt>Experience</dt><dd>Almost 30 years in financial services</dd></div><div><dt>Last assignment</dt><dd>COO, IL&amp;FS Investsmart Limited, and Principal Officer for Portfolio Management Services</dd></div><div><dt>Expertise</dt><dd>Capital markets, corporate finance, investment banking and investment management</dd></div></dl>${link(root + 'founder/', 'Read the full profile')}</div>
  <div class="board"><h3>Advisory board</h3><ul>${people.slice(1).map(p => `<li data-in><a href="${root}advisory-board/#${p.id}"><span class="ph"><img src="${p.photo}" alt="" loading="lazy"></span><b>${p.name}</b><small>${p.short}</small></a></li>`).join('')}</ul></div>
</div></section>

<section class="sec award-s"><div class="wrap award">
  <div><p class="stars" data-in aria-hidden="true">${'<svg viewBox="0 0 24 24"><path d="M12 2.500l2.900 6.200 6.600.8-4.900 4.600 1.300 6.700L12 17.500l-5.900 3.300 1.300-6.700L2.500 9.500l6.600-.8z"/></svg>'.repeat(3)}</p><h2 data-split>Three stars for Large Cap in the FY&nbsp;21-22 PMS Ratings</h2><p>Awarded by PMS Bazaar in its Large Cap Funds category at the PMS &amp; AIF 5.0 summit, with ratings computed and powered by CRISIL.</p>${link(root + 'awards-accolades/', 'See the award')}</div>
  <figure class="ph" data-in><img data-px src="${img.awardFrame}" width="2560" height="1439" alt="Framed medal and certificate: PMS Bazaar PMS Ratings FY 21-22, Ace Pro Large Cap, three stars" loading="lazy"></figure>
</div></section>

<section class="sec"><div class="wrap split">
  <div class="sh stack"><h2 data-split>Questions investors ask first</h2>${link(root + 'faqs/', 'All questions')}</div>
  <div class="faq">${[faqs[1].items[0], faqs[1].items[3], faqs[1].items[5], faqs[2].items[0], faqs[2].items[3]].map(([q, a], i) => `<details name="hf"${i ? '' : ' open'}><summary>${esc(q)}</summary><div>${a.map(t => `<p>${esc(t)}</p>`).join('')}</div></details>`).join('')}</div>
</div></section>`;
