import { site, img, strategies, people, faqs } from './data.mjs';
import { esc, arrow } from './layout.mjs';
import { group, tower, reports, gate, transfer, scaffold, mark } from './iso.mjs';
import { horizon } from './horizon.mjs';

const link = (href, text, cls = 'more') => `<a class="${cls}" href="${href}">${text} ${arrow}</a>`;
const GROUPS = [['pms', 'Portfolio Management Services'], ['equity', 'Fund of Funds, equity'], ['debt', 'Fund of Funds, debt']];
const ordered = GROUPS.flatMap(([g]) => strategies.filter(s => group(s) === g));
const bars = s => s.limits ? `<div class="lim"><h4>${s.limitsTitle || 'Portfolio composition limits'}</h4>${s.limits.map(([k, v]) => `<div class="lim-r"><span>${k}</span><i style="--v:${v / 100}"></i><b>up to ${v}%</b></div>`).join('')}</div>` : '';
const panel = (root, s, i) => `<article class="xp${i ? '' : ' on'}" id="x-${s.id}" role="tabpanel" aria-labelledby="t-${s.id}"><div class="xp-t">${tower(s)}<p><b>${s.horizon}</b>Investment horizon</p></div>
<div><h3>${esc(s.name)}</h3><p class="xp-o">${esc(s.holds)}</p><dl><div><dt>Benchmark</dt><dd>${esc(s.benchmark)}</dd></div><div><dt>Who it suits</dt><dd class="soft">${esc(s.suits)}</dd></div>${(s.rules || []).map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>${bars(s)}${link(`${root}${s.page}/#${s.id}`, 'Read the full strategy')}</div></article>`;
const ic = d => `<svg class="nd-i" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;

export const home = root => `
<section class="panel hero">${mark('m1')}<div class="wrap hero-in">
  <div class="hero-t"><h1>Portfolio management, backed by fundamentals.</h1><p>AcePro is a SEBI registered Portfolio Manager and the asset management arm of Sarthi Group. We manage equity and fund of funds portfolios from ₹50&nbsp;lakh.</p><div class="acts"><a class="btn light" href="${root}contact-us/">Talk to us ${arrow}</a><a class="more inv-l" href="#strategies">See the strategies</a></div></div>
  ${horizon(root)}
</div></section>
<div class="wrap"><dl class="creds"><div><dt>SEBI registration</dt><dd>${site.reg}</dd></div><div><dt>Incorporated</dt><dd>2010</dd></div><div><dt>Minimum investment</dt><dd>₹50 lakh</dd></div><div><dt>Custodian</dt><dd>Orbis Financial Corporation</dd></div></dl></div>

<section class="sec" id="strategies"><div class="wrap">
  <div class="sh"><h2>Look inside each strategy</h2><p>What it holds, what it is measured against, and how long it is meant to run.</p></div>
  <div class="x" data-in>
    <div class="xl"><div role="tablist" aria-label="Strategies" aria-orientation="vertical"><i class="xl-i" aria-hidden="true"></i>${GROUPS.map(([g, name]) => `<p role="presentation">${name}</p>${ordered.filter(s => group(s) === g).map(s => { const i = ordered.indexOf(s); return `<button role="tab" type="button" id="t-${s.id}" aria-controls="x-${s.id}" aria-selected="${!i}" tabindex="${i ? -1 : 0}">${esc(s.name)}</button>`; }).join('')}`).join('')}</div>
      <label class="xs">Strategy<select>${GROUPS.map(([g, name]) => `<optgroup label="${name}">${ordered.filter(s => group(s) === g).map(s => `<option value="${s.id}">${esc(s.name)}</option>`).join('')}</optgroup>`).join('')}</select></label></div>
    <div class="xps">${ordered.map((s, i) => panel(root, s, i)).join('')}</div>
  </div>
</div></section>

<section class="sec tinted" id="custody"><div class="wrap">
  <div class="sh"><h2>Your investments stay in your name</h2><p>We manage the portfolio. You own every security in it.</p></div>
  <div class="flow" data-in>
    <div class="nd">${ic('<path d="M3 17 12 8l9 9M3 11l9-9 9 9"/>')}<h3>AcePro</h3><p>Operates the demat account under a power of attorney in your PMS agreement.</p></div>
    <div class="ln"><span>Manages</span><i></i></div>
    <div class="nd main">${ic('<path d="M12 3l9 4.500-9 4.500-9-4.500zM3 12l9 4.500 9-4.500M3 16.500 12 21l9-4.500"/>')}<h3>Your demat account</h3><p>All investments are held here, in your name only. Orbis Financial Corporation is the custodian.</p></div>
    <div class="ln"><span>Income</span><i></i></div>
    <div class="nd">${ic('<path d="M3 9.500 12 4l9 5.500zM5.500 10v7M10 10v7M14 10v7M18.500 10v7M3 20h18"/>')}<h3>Your bank account</h3><p>Any income from the investments is credited to you directly.</p></div>
  </div>
</div></section>

<section class="sec inv"><div class="wrap">
  <div class="sh"><h2>Decide how involved you want to be</h2><p>PMS comes in three forms. The difference is who makes the final call.</p></div>
  <div class="inv-b" data-in>
    <div class="tabs" role="tablist" aria-label="Type of service" aria-orientation="vertical">
      ${[['Discretionary', 'You set any specific needs, such as sector restrictions. We manage the rest.', '000'], ['Non-discretionary', 'You approve what is bought and sold, and when. We place the trades.', '010'], ['Advisory', 'You receive our ideas and act on them yourself.', '011']].map(([n, d, p], i) => `<button role="tab" type="button" id="tab${i}" aria-controls="lane" aria-selected="${!i}" tabindex="${i ? -1 : 0}" data-p="${p}"><b>${n}</b><span><span>${d}</span></span></button>`).join('')}
    </div>
    <div class="lane" id="lane" role="tabpanel" aria-labelledby="tab0"><svg viewBox="0 0 720 400" role="img" aria-label="Ideas: AcePro. Decision: AcePro. Trades: AcePro.">
      <rect class="lb-a" x="0" y="20" width="720" height="150" rx="4"/><rect class="lb-y" x="0" y="210" width="720" height="150" rx="4"/>
      <text class="ln-t" x="24" y="54">AcePro</text><text class="ln-t" x="24" y="244">You</text>
      <path class="way" d="M150 102 H630"/>
      ${[['Suggests ideas', 'Ideas'], ['Makes the decision', 'Decision'], ['Places the trades', 'Trades']].map(([t, short], i) => `<g class="st" data-i="${i}" transform="translate(${150 + i * 240} 102)"><circle r="30"/>${['<path d="M-7 2a9 9 0 1 1 14 0c-2 3-3 4-3 7h-8c0-3-1-4-3-7zM-3 13h6"/>', '<path d="M-10 0l7 8L11-8"/>', '<path d="M-11 5h18M2 0l5 5-5 5M11-5H-7M-2-10l-5 5 5 5"/>'][i]}</g><text class="st-t" x="${150 + i * 240}" y="392"><tspan class="lg">${t}</tspan><tspan class="sm">${short}</tspan></text>`).join('')}
    </svg></div>
  </div>
</div></section>

<section class="sec rule"><div class="wrap">
  <div class="sh"><h2>What happens once you invest</h2></div>
  <div class="cards3">
    <article class="ic" data-in><div class="ic-f">${reports()}</div><h3>A report every 3 months</h3><p>SEBI requires it. You can also log in and see your portfolio statements online.</p></article>
    <article class="ic" data-in><div class="ic-f">${gate()}</div><h3>No intraday, futures or options</h3><p>We do not use client funds for intraday trading or derivatives.</p></article>
    <article class="ic" data-in><div class="ic-f">${transfer()}</div><h3>Bring what you already own</h3><p>An existing portfolio worth ₹50 lakh or more can be your investment.</p></article>
  </div>
</div></section>

<section class="sec tight1"><div class="wrap"><div class="aif-in" data-in><div class="aif-p">${scaffold()}</div><div><h2>Coming next: Emerging Star Fund</h2><p>AcePro is the investment manager for Emerging Star Fund, registered with SEBI as an Alternative Investment Fund under Category I, SME Fund. The scheme is coming soon.</p>${link(root + 'alternative-investment-fund/', 'About the AIF')}</div></div></div></section>

<section class="sec"><div class="wrap founder">
  <figure class="ph" data-in><img src="${people[0].photo}" width="400" height="400" alt="Deepak Sharma" loading="lazy"></figure>
  <div><h2>Led by Deepak Sharma</h2><p class="who-r">${people[0].role}</p>
    <dl class="facts"><div><dt>Experience</dt><dd>Almost 30 years in financial services</dd></div><div><dt>Last assignment</dt><dd>COO, IL&amp;FS Investsmart Limited, and Principal Officer for Portfolio Management Services</dd></div><div><dt>Expertise</dt><dd>Capital markets, corporate finance, investment banking and investment management</dd></div></dl>${link(root + 'founder/', 'Read the full profile')}</div>
  <div class="board"><h3>Advisory board</h3><ul>${people.slice(1).map(p => `<li data-in><a href="${root}advisory-board/#${p.id}"><span class="ph"><img src="${p.photo}" alt="" loading="lazy"></span><span><b>${p.name}</b><small>${p.short}</small></span></a></li>`).join('')}</ul></div>
</div></section>

<section class="sec tinted"><div class="wrap award">
  <div><p class="stars" aria-hidden="true">${'<svg viewBox="0 0 24 24"><path d="M12 2.500l2.900 6.200 6.600.8-4.900 4.600 1.300 6.700L12 17.500l-5.900 3.300 1.300-6.700L2.500 9.500l6.600-.8z"/></svg>'.repeat(3)}</p><h2>Three stars for Large Cap in the FY&nbsp;21-22 PMS Ratings</h2><p>Awarded by PMS Bazaar in its Large Cap Funds category at the PMS &amp; AIF 5.0 summit, with ratings computed and powered by CRISIL. A past rating does not indicate future performance.</p>${link(root + 'awards-accolades/', 'See the award')}</div>
  <figure class="ph" data-in><img src="${img.awardFrame}" width="2560" height="1439" alt="Framed medal and certificate: PMS Bazaar PMS Ratings FY 21-22, Ace Pro Large Cap, three stars" loading="lazy"></figure>
</div></section>

<section class="sec"><div class="wrap split">
  <div class="sh stack"><h2>Questions investors ask first</h2>${link(root + 'faqs/', 'All questions')}</div>
  <div class="faq">${[faqs[1].items[0], faqs[1].items[3], faqs[1].items[5], faqs[2].items[0], faqs[2].items[3]].map(([q, a], i) => `<details name="hf"${i ? '' : ' open'}><summary>${esc(q)}</summary><div>${a.map(t => `<p>${esc(t)}</p>`).join('')}</div></details>`).join('')}</div>
</div></section>`;
