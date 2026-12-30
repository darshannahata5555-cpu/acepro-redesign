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

  // Header: out of the way going down, back going up
  const top = $('.top'); let y0 = scrollY;
  addEventListener('scroll', () => {
    const y = scrollY; if (Math.abs(y - y0) < 6) return;
    top.classList.toggle('up', y > y0 && y > 220 && !nav.classList.contains('open') && !top.contains(document.activeElement)); if (y > y0 && wide.matches) closeAll(); y0 = y;
  }, { passive: true });
  top.addEventListener('focusin', () => top.classList.remove('up'));

  // Headlines rise word by word
  $$('[data-split]').forEach(h => {
    let n = 0; const words = h.textContent.trim().split(/[ \n\t]+/);
    h.setAttribute('aria-label', words.join(' ')); if (!/^H\d$/.test(h.tagName)) h.setAttribute('role', 'text');
    h.innerHTML = words.map(w => `<span class="w" aria-hidden="true"><span style="--n:${n++}">${w.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</span></span>`).join(' ');
    h.classList.add('sp');
  });
  // Quiet fade for supporting blocks
  $$('.sh>p,.sh>.more,.sh.stack p,.sh.stack .more,.lede,.phead .btn,.cmp tbody tr,.terms>div,.docs li,.steps li,.svc tbody tr,.facts>div,.prose p,.ic,.tabs button,.faq details,.strat-b,.notice,.cta-in>div,.contact>*,.qrs figure').forEach(e => { if (!e.closest('.chap')) { e.classList.add('fd'); const p = [...e.parentNode.children].filter(c => c.classList.contains('fd')); e.style.setProperty('--n', Math.min(p.indexOf(e), 6)); } });
  const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); } }), { rootMargin: '0px 0px -9% 0px', threshold: .08 });
  // A clipped photo reports no visible area, so watch its parent instead
  const watch = new Map(), ph = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { (watch.get(e.target) || []).forEach(x => x.classList.add('in')); ph.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
  requestAnimationFrame(() => requestAnimationFrame(() => {
    $$('.sp,.fd,[data-in]:not(.ph)').forEach(e => seen.observe(e));
    $$('.ph[data-in]').forEach(e => { const p = e.parentNode; watch.set(p, [...(watch.get(p) || []), e]); ph.observe(p); });
  }));

  // Parallax on photos and the closing chevrons
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, px = $$('[data-px]'), cta = $('.cta');
  if (!calm && (px.length || cta)) {
    let q = 0; const run = () => { q = 0; const vh = innerHeight;
      px.forEach(i => { const r = i.parentNode.getBoundingClientRect(); if (r.bottom > 0 && r.top < vh) i.style.setProperty('--px', ((r.top + r.height / 2 - vh / 2) / vh * -5).toFixed(2) + '%'); });
      if (cta) { const r = cta.getBoundingClientRect(); if (r.bottom > 0 && r.top < vh) cta.style.setProperty('--sy', ((r.top - vh) / vh * -190).toFixed(1)); } };
    addEventListener('scroll', () => { q ||= requestAnimationFrame(run); }, { passive: true }); run();
  }

  // Who decides: the path moves between AcePro's lane and yours
  const lane = $('.lane svg');
  if (lane) {
    const tabs = $$('.tabs button'), way = $('.way', lane), dot = $('.run', lane), st = $$('.st', lane), X = [150, 390, 630], Y = [102, 292];
    let cur = [Y[0], Y[0], Y[0]], from = cur, to = cur, t0 = 0, raf = 0, on = false;
    const draw = now => {
      const k = calm ? 1 : Math.min(1, (now - t0) / 800), e = 1 - Math.pow(1 - k, 4); cur = from.map((f, i) => f + (to[i] - f) * e);
      way.setAttribute('d', `M${X[0]} ${cur[0]}C${X[0] + 120} ${cur[0]} ${X[1] - 120} ${cur[1]} ${X[1]} ${cur[1]}S${X[2] - 120} ${cur[2]} ${X[2]} ${cur[2]}`);
      st.forEach((g, i) => g.setAttribute('transform', `translate(${X[i]} ${cur[i]})`));
      const L = way.getTotalLength(), p = way.getPointAtLength(calm ? L / 2 : L * ((now / 3400) % 1)); dot.setAttribute('cx', p.x); dot.setAttribute('cy', p.y);
      raf = on && !calm ? requestAnimationFrame(draw) : 0;
    };
    const pick = (b, focus) => {
      tabs.forEach(x => { x.setAttribute('aria-selected', String(x === b)); x.tabIndex = x === b ? 0 : -1; }); $('#lane').setAttribute('aria-labelledby', b.id);
      from = cur; to = [...b.dataset.p].map(c => Y[+c]); t0 = performance.now(); const n = c => c === '1' ? 'You' : 'AcePro', d = b.dataset.p;
      lane.setAttribute('aria-label', `Ideas: ${n(d[0])}. Decision: ${n(d[1])}. Trades: ${n(d[2])}.`); if (focus) b.focus(); if (!raf) draw(performance.now());
    };
    tabs.forEach((b, i) => { b.addEventListener('click', () => pick(b)); b.addEventListener('keydown', e => { const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); pick(tabs[(i + d + 3) % 3], true); } }); });
    new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on && !raf) raf = requestAnimationFrame(draw); }).observe(lane);
    pick(tabs[0]);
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
