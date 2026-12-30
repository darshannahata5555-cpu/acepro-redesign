import { site, img, offices, strategies, people, documents, faqs } from './data.mjs';
import { esc, arrow, ext } from './layout.mjs';
import { pic, strategyPic, district, dusk } from './art.mjs';
import { home } from './home.mjs';

const pms = strategies.filter(s => s.page === 'portfolio-management-services');
const fof = strategies.filter(s => s.page === 'fund-of-funds');
const ps = a => a.map(t => `<p>${esc(t)}</p>`).join('');
const link = (href, text, cls = 'more') => `<a class="${cls}" href="${href}">${text} ${arrow}</a>`;
const faqItem = ([q, a], open) => `<details${open ? ' open' : ''}><summary>${esc(q)}</summary><div>${ps(a)}</div></details>`;

// Inner page header: a title with an illustration, or with the district itself
const pageHead = (title, intro, aside = '', visual = '') => `<section class="phead${visual.includes('scene') ? ' wide' : ''}"><div class="wrap phead-in"><div class="phead-t"><h1>${title}</h1>${intro ? `<p class="lede">${intro}</p>` : ''}${aside}</div>${visual.includes('scene') ? '' : visual}</div>${visual.includes('scene') ? visual : ''}</section>`;
const art = (root, k) => pic(root, k, '(max-width:900px) 80vw, 520px', { cls: 'art ph-art', eager: true });
const town = root => `<div class="stage">${district(root)}</div>`;

const cta = root => `<section class="cta"><div class="wrap"><div class="cta-t"><h2>Talk to our team about your portfolio</h2><p>Tell us your goals and horizon, and we’ll explain which strategies are built for them.</p><div class="acts"><a class="btn light" href="${root}contact-us/">Send an enquiry ${arrow}</a><a class="tel" href="${offices[0].href}">${offices[0].tel}</a></div></div></div><div class="stage">${dusk(root)}</div></section>`;

const holdsRow = root => s => `<tr><th scope="row"><a href="${root}${s.page}/#${s.id}">${esc(s.name)}</a></th><td>${esc(s.holds)}</td><td>${esc(s.benchmark)}</td><td class="nw">${s.horizon}</td></tr>`;
const table = (root, list, cap) => `<div class="scroll"><table class="cmp"><caption class="sr">${cap}</caption><thead><tr><th scope="col">Strategy</th><th scope="col">Portfolio</th><th scope="col">Benchmark</th><th scope="col">Horizon</th></tr></thead><tbody>${list.map(holdsRow(root)).join('')}</tbody></table></div>`;

// ---------- service types ----------
const who = (w) => `<td><span class="who ${w === 'You' ? 'you' : 'us'}">${w}</span></td>`;
const services = `<div class="scroll"><table class="svc"><caption class="sr">Who decides under each type of service</caption><thead><tr><td></td><th scope="col">Suggests ideas</th><th scope="col">Makes the decision</th><th scope="col">Places the trades</th></tr></thead><tbody>
<tr><th scope="row">Discretionary<small>You set any specific needs, such as sector restrictions. We manage the rest.</small></th>${who('AcePro')}${who('AcePro')}${who('AcePro')}</tr>
<tr><th scope="row">Non-discretionary<small>You approve what is bought and sold, and when.</small></th>${who('AcePro')}${who('You')}${who('AcePro')}</tr>
<tr><th scope="row">Advisory<small>You receive our ideas and act on them yourself.</small></th>${who('AcePro')}${who('You')}${who('You')}</tr></tbody></table></div>`;

// ---------- strategy detail ----------
const limits = s => s.limits ? `<div class="lim" data-in><h4>${s.limitsTitle || 'Portfolio composition limits'}</h4>${s.limits.map(([k, v]) => `<div class="lim-r"><span>${k}</span><i style="--v:${v / 100}"></i><b>up to ${v}%</b></div>`).join('')}${s.page === 'fund-of-funds' ? '<p class="fine">Exposure to a single underlying mutual fund scheme will not exceed 20%.</p>' : ''}</div>` : '';
const detail = root => s => `<article class="strat" id="${s.id}"><header><div class="tw-p" data-in>${strategyPic(root, s.id)}<p><b>${s.horizon}</b>Investment horizon</p></div><dl><div><dt>Benchmark</dt><dd>${esc(s.benchmark)}</dd></div>${(s.rules || []).map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></header>
<div class="strat-b"><h3>${esc(s.name)}</h3><p class="obj">${esc(s.objective)}</p><h4>Approach</h4>${ps(s.approach)}${s.points ? `<ul>${s.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul>` : ''}${s.composition ? `<h4>Portfolio</h4>${ps(s.composition)}` : ''}${limits(s)}<h4>Who it suits</h4><p>${esc(s.suits)}</p>${s.pdf ? `<a class="more" href="${s.pdf[0]}" target="_blank" rel="noopener">${s.pdf[1]} (PDF) ${ext}</a>` : ''}</div></article>`;

const terms = (rows) => `<dl class="terms">${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;

// ---------- pages ----------
const org = { '@context': 'https://schema.org', '@type': 'FinancialService', name: site.legal, alternateName: 'AcePro', url: site.origin, logo: img.logo, foundingDate: '2010', email: site.email, telephone: '+91-22-26528671', parentOrganization: { '@type': 'Organization', name: 'Sarthi Group', url: 'https://www.sarthi.in/' }, address: { '@type': 'PostalAddress', streetAddress: '401, 4th Floor, Manek Plaza, 167, Vidya Nagari Marg, Kalina, Santacruz (East)', addressLocality: 'Mumbai', postalCode: '400098', addressCountry: 'IN' } };

const person = (p, big) => `<article class="person${big ? ' big' : ''}" id="${p.id}"><figure class="ph" data-in><img src="${p.photo}" alt="${p.name}"></figure><div><h2>${p.name}</h2><p class="role">${p.role}</p><p class="quals">${p.quals}</p>${ps(p.bio)}</div></article>`;

const complaint = `<ol class="steps">
<li><h3>Write to us</h3><p>Email <a href="mailto:${site.email}">${site.email}</a> or write to the Investor Relation Officer at our office address. We acknowledge emails within 2 working days.</p></li>
<li><h3>Compliance reviews it</h3><p>Every complaint is escalated to the Compliance Department immediately on receipt. If it was caused by a procedural lapse or another identifiable reason, corrective steps are taken immediately.</p></li>
<li><h3>We resolve it within 30 days</h3><p>Complaints are generally resolved within 30 days of receipt. Any complaint pending for longer is escalated to senior management.</p></li>
<li><h3>Go to SEBI if you need to</h3><p>You can also register your complaint with SEBI on <a href="https://scores.sebi.gov.in/" target="_blank" rel="noopener">SCORES</a>, or use the <a href="https://smartodr.in/" target="_blank" rel="noopener">SMART ODR</a> portal for online dispute resolution.</p></li></ol>`;

export const pages = [
  { slug: '', title: 'AcePro | SEBI registered Portfolio Manager', desc: 'AcePro is a SEBI registered Portfolio Manager (INP000004854) and the asset management arm of Sarthi Group. PMS and Fund of Funds portfolios from ₹50 lakh.', ld: org, body: r => home(r) + cta(r) },

  { slug: 'portfolio-management-services', title: 'Portfolio Management Services (PMS) | AcePro', desc: 'Six AcePro PMS strategies compared by portfolio, benchmark and horizon. Minimum investment ₹50 lakh.', body: r => `
${pageHead('Portfolio Management Services', 'Customised equity portfolios, managed by a SEBI registered portfolio manager and held in your own demat account.', '', art(r, 'pms'))}
<section class="sec tight"><div class="wrap">${terms([['Minimum investment', '₹50 lakh'], ['Mode of payment', 'Fund transfer, cheque and / or stock transfer'], ['Realignment of strategies', 'Once in a quarter'], ['Servicing', 'Web access to portfolio reports']])}</div></section>
<section class="sec tight0"><div class="wrap"><div class="sh"><h2>Compare the six strategies</h2><p>Choose by your return and risk appetite. Select a name to read the full strategy.</p></div>${table(r, pms, 'PMS strategies compared')}</div></section>
<section class="sec rule"><div class="wrap strats">${pms.map(detail(r)).join('')}</div></section>
<section class="sec rule"><div class="wrap split"><div class="sh stack"><h2>Three types of service</h2><p>The difference is who makes the final call.</p></div>${services}</div></section>${cta(r)}` },

  { slug: 'fund-of-funds', title: 'Fund of Funds (FoF) | AcePro', desc: 'Six AcePro Fund of Funds strategies: three equity and three debt, each investing across multiple mutual fund schemes.', body: r => `
${pageHead('Fund of Funds', 'One portfolio that invests across multiple mutual fund schemes, giving you a wider range of securities, sectors, geographies and asset classes and potentially reducing the concentration risk of any single fund.', `<a class="btn" href="${documents[4].url}" target="_blank" rel="noopener">Strategy presentation (PDF) ${ext}</a>`, art(r, 'fof'))}
<section class="sec tight"><div class="wrap">${terms([['Minimum investment', '₹50 lakh'], ['Mode of payment', 'Fund transfer, cheque or stock transfer'], ['Realignment of strategies', 'At the discretion of the fund manager'], ['Servicing', 'Web access to portfolio reports']])}</div></section>
<section class="sec tight0"><div class="wrap"><div class="sh"><h2>Compare the six strategies</h2><p>Three invest through equity funds and three through debt funds.</p></div>${table(r, fof, 'Fund of Funds strategies compared')}</div></section>
<section class="sec rule"><div class="wrap strats">${fof.map(detail(r)).join('')}</div></section>${cta(r)}` },

  { slug: 'alternative-investment-fund', title: 'Alternative Investment Fund (AIF) | AcePro', desc: 'AcePro is the investment manager for Emerging Star Fund, a SEBI registered Category I AIF (SME Fund).', body: r => `
${pageHead('Alternative Investment Fund', 'A privately pooled fund that invests in line with the categories specified by SEBI, as an alternative to stocks, bonds and cash.', '', art(r, 'aif'))}
<section class="sec"><div class="wrap split"><div class="notice"><h2>Emerging Star Fund</h2><dl><div><dt>Category</dt><dd>Category I AIF, SME Fund</dd></div><div><dt>Registered as</dt><dd>Emerging Star Fund Trust, with SEBI</dd></div><div><dt>Investment manager</dt><dd>${site.legal}</dd></div><div><dt>Scheme</dt><dd>Coming soon</dd></div></dl>${link(r + 'contact-us/', 'Ask to be told when it opens')}</div>
<div class="prose"><h2>How an AIF works</h2><p>An Alternative Investment Fund differs from conventional investment instruments. It collects funds from investors and invests them under the categories specified by the Securities and Exchange Board of India (SEBI), for the benefit of those investors.</p><p>AIFs can invest in private equity, venture capital, hedge funds, managed funds and similar assets. Investors use them to diversify.</p><p>Generally, institutions and high net worth individuals invest in AIFs, as substantial investments are required.</p></div></div></section>${cta(r)}` },

  { slug: 'about-us-2', title: 'About AcePro | A Sarthi Group Enterprise', desc: 'Acepro Advisors Private Limited, incorporated in 2010, is a SEBI registered Portfolio Manager and the asset management arm of Sarthi Group.', body: r => `
${pageHead('The asset management arm of Sarthi Group', `${site.legal} was incorporated in 2010 and is a SEBI registered Portfolio Manager.`, '', art(r, 'about'))}
<section class="sec"><div class="wrap split"><div class="sh stack"><h2>What we work towards</h2></div><div class="prose big"><p>Our main objective is wealth maximisation for clients while maintaining the basic tenets of investment: safety, liquidity and returns.</p><p>Everything we do is backed by fundamentals and puts the client’s needs first. The rich and diverse experience of our founder and our teams, and their in-depth knowledge, is what lets us meet the unique needs of each client.</p><p>We observe high standards of integrity and fairness in all our dealings with clients. We believe in value creation, integrity and transparency.</p></div></div></section>
<section class="sec rule"><div class="wrap split"><div class="sh stack"><h2>Part of a wider group</h2></div><div class="prose"><p>Sarthi Group is a diversified financial services conglomerate providing a complete range of customised financial solutions to individuals and corporates under one roof. AcePro offers Portfolio Management Services to the group’s existing clients and to new ones.</p><p><a class="more" href="https://www.sarthi.in/" target="_blank" rel="noopener">Visit Sarthi Group ${ext}</a></p></div></div></section>
<section class="sec rule"><div class="wrap"><div class="sh"><h2>The people behind AcePro</h2></div><ul class="team">${people.map(p => `<li data-in><a href="${r}${p === people[0] ? 'founder/' : `advisory-board/#${p.id}`}"><img src="${p.photo}" alt="" loading="lazy"><b>${p.name}</b><span>${p === people[0] ? 'Founder' : p.role}</span></a></li>`).join('')}</ul></div></section>${cta(r)}` },

  { slug: 'founder', title: 'Deepak Sharma, Founder | AcePro', desc: 'Deepak Sharma is the Founder and Group Managing Director of Sarthi Group, with almost 30 years of experience in financial services.', body: r => `
${pageHead('Founder', '', '', town(r))}<section class="sec"><div class="wrap">${person(people[0], true)}</div></section>
<section class="sec rule"><div class="wrap split"><div class="sh stack"><h2>Advisory board</h2>${link(r + 'advisory-board/', 'Read their profiles')}</div><ul class="team three">${people.slice(1).map(p => `<li><a href="${r}advisory-board/#${p.id}"><img src="${p.photo}" alt="" loading="lazy"><b>${p.name}</b><span>${p.quals}</span></a></li>`).join('')}</ul></div></section>${cta(r)}` },

  { slug: 'advisory-board', title: 'Advisory board | AcePro', desc: 'The advisory board of AcePro: Deepak Sharma, Sachin Shridhar, Vineet Sharma and Rajesh Kumar.', body: r => `
${pageHead('Advisory board', 'Experience across capital markets, corporate finance, public service, law and research.', '', town(r))}<section class="sec"><div class="wrap persons">${people.map(p => person(p)).join('')}</div></section>${cta(r)}` },

  { slug: 'awards-accolades', title: 'Awards and accolades | AcePro', desc: 'AcePro Large Cap received three stars in the PMS Bazaar PMS Ratings FY 21-22.', body: r => `
${pageHead('Awards and accolades', '', '', town(r))}<section class="sec"><div class="wrap awards"><div class="sh"><h2>PMS Ratings FY 21-22: three stars for Large Cap</h2><p>Awarded by PMS Bazaar in its Large Cap Funds category at the PMS &amp; AIF 5.0 summit. Ratings computed and powered by CRISIL.</p></div>
<figure><img src="${img.award}" width="2560" height="1440" alt="The AcePro team receiving the PMS Bazaar award on stage, beside the rating card showing three stars for Ace Pro Large Cap"><figcaption>Receiving the award at PMS &amp; AIF 5.0</figcaption></figure><figure><img src="${img.awardFrame}" width="2560" height="1439" alt="Framed medal and certificate for Ace Pro Large Cap, three stars" loading="lazy"><figcaption>The medal and certificate</figcaption></figure>
<p class="fine">A past rating does not indicate future performance.</p></div></section>${cta(r)}` },

  { slug: 'investors-corner', title: 'Investor’s corner | AcePro', desc: 'Disclosure document, investor charter, complaints data and market reviews from AcePro.', body: r => `
${pageHead('Investor’s corner', 'Disclosures, reports and the documents to read before you invest.', '', art(r, 'docs'))}
<section class="sec"><div class="wrap"><ul class="docs">${documents.map(d => `<li><a href="${d.url}" target="_blank" rel="noopener"><h2>${d.name}</h2><p>${d.text}</p><span class="date">${d.date}</span><span class="pdf">PDF ${ext}</span></a></li>`).join('')}</ul></div></section>
<section class="sec rule"><div class="wrap split"><div class="sh stack"><h2>Have a complaint?</h2><p>Write to <a href="mailto:${site.investorEmail}">${site.investorEmail}</a>.</p></div><div class="prose"><p>We acknowledge emails within 2 working days and generally resolve complaints within 30 days. You can also take a complaint to SEBI.</p>${link(r + 'grievance-redressal/', 'How grievance redressal works')}</div></div></section>` },

  { slug: 'faqs', title: 'FAQs | AcePro', desc: 'Answers on PMS, minimum investment, fees, custody, risk and NRI investing with AcePro.', ld: { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.flatMap(g => g.items).map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a.join(' ') } })) }, body: r => `
${pageHead('Frequently asked questions', 'On investing, fees, custody, risk and NRI accounts.', '', art(r, 'faq'))}<section class="sec"><div class="wrap faqs"><nav class="toc" aria-label="Question topics"><ul>${faqs.map(g => `<li><a href="#${g.id}">${g.group}</a></li>`).join('')}</ul></nav><div>${faqs.map((g, i) => `<section id="${g.id}"><h2>${g.group}</h2><div class="faq">${g.items.map((f, j) => faqItem(f, !i && !j)).join('')}</div></section>`).join('')}</div></div></section>${cta(r)}` },

  { slug: 'grievance-redressal', title: 'Grievance redressal | AcePro', desc: 'How to raise a complaint with AcePro, our response times, and how to escalate to SEBI SCORES or SMART ODR.', body: r => `
${pageHead('Grievance redressal', 'If you have a grievance about our service standards or reporting, this is how we handle it.', '', art(r, 'help'))}<section class="sec"><div class="wrap">${complaint}</div></section>` },

  { slug: 'privacy-policy-2', title: 'Privacy policy | AcePro', desc: 'How AcePro handles client information.', body: r => `
${pageHead('Privacy policy', '', '', art(r, 'custody'))}<section class="sec"><div class="wrap"><div class="prose big"><p>Client confidentiality is of utmost importance to AcePro. All the client information that we collect is solely for the purpose of understanding client needs and for legal compliance. We do not share the client’s identity or personal information with any third parties for any commercial reasons.</p><p>We may, if required by applicable law or regulations, disclose the identity of the client to the issuer of securities held as part of the assets or to the agents of such issuer upon request of such issuer, or to any government or regulatory body, without further consent from the client.</p></div></div></section>` },

  { slug: 'contact-us', title: 'Contact AcePro | Mumbai and New Delhi', desc: 'Contact AcePro in Mumbai on +91 22 2652 8671 / 72 or New Delhi on +91 11 2373 9426 / 27.', body: r => `
${pageHead('Talk to us', 'Ask about a strategy, an existing account or how to get started.', '', art(r, 'contact'))}
<section class="sec"><div class="wrap contact"><form id="enquiry" data-to="${site.email}"${site.formEndpoint ? ` action="${site.formEndpoint}" method="post"` : ''} novalidate>
<div class="f"><label for="name">Name</label><input id="name" name="name" autocomplete="name" required></div>
<div class="f half"><label for="email">Email</label><input id="email" name="email" type="email" autocomplete="email" required></div>
<div class="f half"><label for="phone">Phone</label><input id="phone" name="phone" type="tel" autocomplete="tel" required></div>
<div class="f"><label for="subject">Subject</label><select id="subject" name="subject" required><option value="">Choose one</option><option>Portfolio Management Services</option><option>Fund of Funds</option><option>Alternative Investment Fund</option><option>My existing account</option><option>Something else</option></select></div>
<div class="f"><label for="message">Message</label><textarea id="message" name="message" rows="5" required></textarea></div>
<button class="btn" type="submit">${site.formEndpoint ? 'Send message' : 'Continue in email'} ${arrow}</button><p class="fine">${site.formEndpoint ? '' : 'This opens your email app with the message filled in. '}See our <a href="${r}privacy-policy-2/">privacy policy</a>.</p><p class="status" role="status"></p></form>
<div class="where">${offices.map(o => `<address><h2>${o.city}</h2><p class="note">${o.note}</p><p>${o.lines.join('<br>')}</p><p><a href="${o.href}">${o.tel}</a><br><span>Fax ${o.fax}</span></p></address>`).join('')}<div><h2>Email</h2><p><a href="mailto:${site.email}">${site.email}</a></p></div></div></div></section>
<section class="sec rule"><div class="wrap split"><div class="sh stack"><h2>Pay by UPI</h2><p>For investments in Large Cap and Galaxy only. Check that your UPI app shows the same ID as the one printed under the code before you pay.</p></div><div class="qrs"><figure><img src="${img.qrLarge}" width="370" height="438" alt="UPI QR code for AcePro Large Cap, acepro.largecap.pms@validibl" loading="lazy"></figure><figure><img src="${img.qrGalaxy}" width="448" height="440" alt="UPI QR code for AcePro Galaxy, acepro.galaxy.pms@validibl" loading="lazy"></figure></div></div></section>` },
];
