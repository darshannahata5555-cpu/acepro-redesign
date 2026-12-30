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
  $$('.sh,.h-w,.creds>div,.find,.terms>div,.cmp tbody tr,.svc tbody tr,.docs li,.steps li,.faq details,.strat-b,.notice,.prose,.contact>*,.qrs figure,.facts,.cta-t>*,.person>div,.toc').forEach(e => {
    if (e.closest('[data-in]')) return; e.classList.add('rv');
    e.style.setProperty('--n', Math.min([...e.parentNode.children].filter(c => c.classList.contains('rv')).indexOf(e), 5));
  });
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

  // The district: buildings rise once their pictures are ready, then traffic loops slowly. It rests when off screen or paused.
  const live = $('.scene.live');
  if (live) {
    const go = () => live.classList.add('ready');
    Promise.race([Promise.all($$('.ly', live).map(i => i.decode().catch(() => {}))), new Promise(r => setTimeout(r, 3500))]).then(go);
    if (!calm) {
      const hold = $('.hold'); let held = false, seen = true; hold.hidden = false;
      const set = () => live.classList.toggle('still', held || !seen);
      hold.addEventListener('click', () => { held = !held; hold.setAttribute('aria-pressed', String(held)); set(); });
      new IntersectionObserver(([e]) => { seen = e.isIntersecting; set(); }).observe(live);
    }
  }

  // Strategy finder: pick a horizon, and strategies that do not fit step back
  const street = $('.street');
  if (street) {
    const tiles = $$('.tl', street), btns = $$('.chips button'), cnt = $('.cnt');
    tiles.forEach((t, i) => t.style.setProperty('--n', i % 6));
    new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); street.classList.add('in'); setTimeout(() => street.classList.add('set'), 1300); } }, { threshold: .12 }).observe(street);
    btns.forEach(b => b.addEventListener('click', () => {
      btns.forEach(x => x.setAttribute('aria-pressed', String(x === b))); const any = b.dataset.v === '', v = +b.dataset.v; let n = 0;
      tiles.forEach(t => { const lo = +t.dataset.lo, hi = t.dataset.hi, ok = any || (hi ? v >= lo && v <= +hi : v > lo); t.classList.toggle('off', !ok); n += ok; });
      cnt.textContent = any ? `All ${tiles.length} strategies` : `${n} of ${tiles.length} ${n === 1 ? 'fits' : 'fit'}`;
      $$('ul', street).forEach(u => { const f = $('.tl:not(.off)', u); if (f && u.scrollWidth > u.clientWidth) u.scrollTo({ left: f.parentNode.offsetLeft - u.firstElementChild.offsetLeft, behavior: calm ? 'auto' : 'smooth' }); });
    }));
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
