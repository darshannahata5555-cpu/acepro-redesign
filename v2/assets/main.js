(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Opened straight from a folder (file://), "founder/" must become "founder/index.html".
  if (location.protocol === 'file:') $$('a[href]').forEach(a => {
    const h = a.getAttribute('href');
    if (/^(\.{0,2}\/|[a-z0-9-]+\/)/.test(h)) a.setAttribute('href', h.replace(/\/(#.*)?$/, '/index.html$1'));
  });

  // Menus
  const nav = $('#nav'), burger = $('.burger'), groups = $$('.grp > button');
  const wide = matchMedia('(min-width:901px)');
  const closeAll = except => groups.forEach(b => b !== except && b.setAttribute('aria-expanded', 'false'));
  groups.forEach(b => {
    b.addEventListener('click', () => {
      const open = b.getAttribute('aria-expanded') === 'true';
      closeAll(b); b.setAttribute('aria-expanded', String(!open));
    });
  });
  document.addEventListener('click', e => { if (wide.matches && !e.target.closest('.grp')) closeAll(); });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    const open = groups.find(b => b.getAttribute('aria-expanded') === 'true');
    if (open) { closeAll(); open.focus(); } else if (nav.classList.contains('open')) { toggle(false); burger.focus(); }
  });
  const toggle = on => { nav.classList.toggle('open', on); $('.top').classList.toggle('open', on); burger.setAttribute('aria-expanded', String(on)); document.body.style.overflow = on ? 'hidden' : ''; };
  burger.addEventListener('click', () => toggle(!nav.classList.contains('open')));
  wide.addEventListener('change', () => { toggle(false); closeAll(); });

  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

  // Header gains a hairline once the page has moved. Watched with an observer: this site has no scroll handlers.
  const edge = document.createElement('i'); edge.className = 'edge'; edge.setAttribute('aria-hidden', 'true'); document.body.prepend(edge);
  new IntersectionObserver(([e]) => $('.top').classList.toggle('stuck', !e.isIntersecting)).observe(edge);

  // Blocks fade up once as they first appear
  $$('.sh,.terms>div,.cmp tbody tr,.svc tbody tr,.docs li,.steps li,.faq details,.strat-b,.notice,.prose,.contact>*,.qrs figure,.facts,.cta-in>*,.person>div,.toc').forEach(e => {
    if (e.closest('[data-in]')) return; e.classList.add('rv');
    e.style.setProperty('--n', Math.min([...e.parentNode.children].filter(c => c.classList.contains('rv')).indexOf(e), 5));
  });
  $$('.hz ol').forEach(o => [...o.children].forEach((li, i) => li.style.setProperty('--n', i)));
  const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); } }), { rootMargin: '0px 0px -7% 0px', threshold: .06 });
  requestAnimationFrame(() => requestAnimationFrame(() => $$('.rv,[data-in]').forEach(e => seen.observe(e))));

  const arrows = (list, pick) => list.forEach((b, i) => {
    b.addEventListener('click', () => pick(i));
    b.addEventListener('keydown', e => {
      const n = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: list.length - 1 }[e.key];
      if (n !== undefined) { e.preventDefault(); const j = (n + list.length) % list.length; pick(j); list[j].focus(); }
    });
  });
  const select = (list, i) => list.forEach((x, j) => { x.setAttribute('aria-selected', String(i === j)); x.tabIndex = i === j ? 0 : -1; });

  // Horizon chart: sweeps to four years once, then belongs to the visitor
  const hz = $('#horizon');
  if (hz) {
    const input = $('input', hz), box = $('.hz-b', hz), big = $('.hz-v b', hz), small = $('.hz-v span', hz), rows = $$('.hz-r', hz), MAX = +input.max;
    let shown = null, raf = 0;
    const words = v => v === .5 ? '6 months' : v === 1 ? '1 year' : `${v} years`;
    const line = v => box.style.setProperty('--p', v / MAX);
    const state = v => {
      if (v === shown) return; shown = v; let n = 0;
      rows.forEach(r => { const lo = +r.dataset.lo, hi = r.dataset.hi, on = hi ? v >= lo && v <= +hi : v > lo; r.classList.toggle('on', on); n += on; });
      big.textContent = words(v); small.textContent = `${n} of ${rows.length} strategies`; input.setAttribute('aria-valuetext', `${words(v)}, ${n} of ${rows.length} strategies`);
    };
    const snap = v => Math.min(5, Math.max(.5, Math.round(v * 2) / 2));
    input.addEventListener('input', () => { cancelAnimationFrame(raf); const v = snap(+input.value); if (+input.value !== v) input.value = v; line(v); state(v); });
    const end = +input.value;
    if (!calm) {
      const live = $('.hz-v', hz); live.removeAttribute('aria-live'); input.step = 'any';
      const put = v => { input.value = v; line(v); state(snap(v)); }; put(.5);
      let t0 = 0; const run = now => { t0 ||= now + 500; const k = Math.min(1, Math.max(0, (now - t0) / 1500)), e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; put(.5 + (end - .5) * e); if (k < 1) raf = requestAnimationFrame(run); else done(); };
      const done = () => { cancelAnimationFrame(raf); input.step = '0.5'; live.setAttribute('aria-live', 'polite'); };
      ['pointerdown', 'keydown', 'focus'].forEach(n => input.addEventListener(n, done, { once: true }));
      new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); raf = requestAnimationFrame(run); } }).observe(box);
    }
  }

  // Strategy explorer
  const x = $('.x');
  if (x) {
    const tabs = $$('[role=tab]', x), panels = $$('.xp', x), drop = $('select', x), mark = $('.xl-i', x);
    const place = () => { const b = tabs.find(t => t.getAttribute('aria-selected') === 'true'); mark.style.setProperty('--y', b.offsetTop + 'px'); mark.style.height = b.offsetHeight + 'px'; };
    const pick = i => { select(tabs, i); panels.forEach((p, j) => p.classList.toggle('on', i === j)); drop.selectedIndex = i; place(); };
    arrows(tabs, pick); drop.addEventListener('change', () => pick(drop.selectedIndex));
    pick(0); document.fonts?.ready.then(place); addEventListener('resize', place);
  }

  // Who decides: the path moves between AcePro's lane and yours
  const lane = $('.lane svg');
  if (lane) {
    const tabs = $$('.tabs button'), way = $('.way', lane), st = $$('.st', lane), X = [150, 390, 630], Y = [102, 292];
    let cur = [Y[0], Y[0], Y[0]], from = cur, to = cur, t0 = 0, raf = 0;
    const draw = now => {
      const k = calm ? 1 : Math.min(1, (now - t0) / 550), e = 1 - Math.pow(1 - k, 3); cur = from.map((f, i) => f + (to[i] - f) * e);
      way.setAttribute('d', `M${X[0]} ${cur[0]}C${X[0] + 120} ${cur[0]} ${X[1] - 120} ${cur[1]} ${X[1]} ${cur[1]}S${X[2] - 120} ${cur[2]} ${X[2]} ${cur[2]}`);
      st.forEach((g, i) => g.setAttribute('transform', `translate(${X[i]} ${cur[i]})`)); if (k < 1) raf = requestAnimationFrame(draw);
    };
    const pick = i => {
      select(tabs, i); $('#lane').setAttribute('aria-labelledby', tabs[i].id); const d = tabs[i].dataset.p, n = c => c === '1' ? 'You' : 'AcePro';
      from = cur; to = [...d].map(c => Y[+c]); t0 = performance.now(); cancelAnimationFrame(raf); draw(t0);
      lane.setAttribute('aria-label', `Ideas: ${n(d[0])}. Decision: ${n(d[1])}. Trades: ${n(d[2])}.`);
    };
    arrows(tabs, pick); pick(0);
  }

  // Enquiry form
  const form = $('#enquiry');
  if (form) {
    const msg = { name: 'Enter your name.', email: 'Enter an email address, like name@example.com.', phone: 'Enter a phone number we can call.', subject: 'Choose a subject.', message: 'Write a short message.' };
    const mark = el => {
      const bad = !el.checkValidity() || !el.value.trim(); let e = $('.err', el.parentNode);
      el.setAttribute('aria-invalid', String(bad));
      if (bad && !e) { e = document.createElement('p'); e.className = 'err'; e.id = el.id + '-e'; e.textContent = msg[el.name]; el.after(e); el.setAttribute('aria-describedby', e.id); }
      if (!bad && e) { e.remove(); el.removeAttribute('aria-describedby'); }
      return !bad;
    };
    const fields = $$('input,select,textarea', form);
    fields.forEach(f => f.addEventListener('blur', () => f.getAttribute('aria-invalid') && mark(f)));
    form.addEventListener('submit', e => {
      const bad = fields.filter(f => !mark(f));
      if (bad.length) { e.preventDefault(); bad[0].focus(); return; }
      if (form.getAttribute('action')) return;
      e.preventDefault();
      const v = Object.fromEntries(new FormData(form)), to = form.dataset.to;
      const body = `${v.message}\n\nName: ${v.name}\nEmail: ${v.email}\nPhone: ${v.phone}`;
      location.href = `mailto:${to}?subject=${encodeURIComponent('Website enquiry: ' + v.subject)}&body=${encodeURIComponent(body)}`;
      $('.status', form).textContent = `Your email app should now be open with the message filled in. Press send there to reach us. If nothing opened, write to ${to}.`;
    });
  }
})();
