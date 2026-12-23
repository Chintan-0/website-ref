/* Merit Group Inc. — Option 4 page behaviour. No dependencies. */
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const C = window.MERIT_CONFIG || {};

  /* header: scroll state, mobile menu */
  const hdr = $('#hdr'), burger = $('#burger');
  const onScroll = () => hdr.classList.toggle('hdr--solid', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const closeMenu = () => { burger.setAttribute('aria-expanded', 'false'); document.body.classList.remove('menu-open'); };
  burger.addEventListener('click', () => { const o = burger.getAttribute('aria-expanded') === 'true'; burger.setAttribute('aria-expanded', String(!o)); document.body.classList.toggle('menu-open', !o); });
  $$('#nav a').forEach((a) => a.addEventListener('click', closeMenu));
  addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });

  /* reveal once as sections enter */
  document.documentElement.classList.add('ready');
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });
  $$('.rv, .tl').forEach((el) => io.observe(el));

  /* THE MERIT INDEX */
  const table = $('#table');
  if (table) {
    const cells = $$('.cell', table);
    cells.forEach((c, i) => c.style.setProperty('--i', i));
    new IntersectionObserver((es, o) => es.forEach((e) => { if (e.isIntersecting) { table.classList.add('in'); o.disconnect(); } }), { threshold: 0.15 }).observe(table);
    const card = $('#spec');
    const show = (c) => {
      cells.forEach((x) => x.classList.toggle('on', x === c));
      card.style.setProperty('--c', c.style.getPropertyValue('--c'));
      $('#sN').textContent = c.dataset.n; $('#sS').textContent = c.dataset.sym; $('#sT').textContent = c.dataset.name;
      $('#sI').lastChild.textContent = c.dataset.ind;
      $('#sG').textContent = c.dataset.g; $('#sH').href = c.dataset.hire; $('#sA').href = c.dataset.apply;
      card.classList.remove('swap'); void card.offsetWidth; card.classList.add('swap');
    };
    cells.forEach((c) => { c.addEventListener('click', () => show(c)); c.addEventListener('focus', () => show(c)); });
    show(cells[0]);
    $$('.lf').forEach((b) => b.addEventListener('click', () => {
      $$('.lf').forEach((x) => x.classList.toggle('on', x === b));
      const f = b.dataset.f; let first = null;
      cells.forEach((c) => { const hide = f !== 'all' && c.dataset.k !== f; c.classList.toggle('dim', hide); c.tabIndex = hide ? -1 : 0; if (!hide && !first) first = c; });
      if (first) show(first);
    }));
    if (matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)').matches) {
      let rects = [], raf = 0, mx = 0, my = 0;
      const measure = () => { rects = cells.map((c) => { const r = c.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2, r.width]; }); };
      const paint = () => { raf = 0; cells.forEach((c, i) => { const [x, y, w] = rects[i], d = Math.hypot(mx - x, my - y), s = c.classList.contains('dim') ? 1 : 1 + 0.55 * Math.max(0, 1 - d / (w * 2.6)); c.style.setProperty('--s', s.toFixed(3)); }); };
      table.addEventListener('pointerenter', measure);
      table.addEventListener('pointermove', (e) => { mx = e.clientX; my = e.clientY; if (!raf) raf = requestAnimationFrame(paint); });
      table.addEventListener('pointerleave', () => { cells.forEach((c) => c.style.removeProperty('--s')); });
    }
  }

  /* manifesto: words light up as you scroll */
  const mani = $('#mani');
  if (mani) {
    const ws = $$('span', mani);
    const upd = () => { const r = mani.getBoundingClientRect(), p = Math.min(1, Math.max(0, (innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.35))); const n = Math.round(p * ws.length); ws.forEach((w, i) => w.classList.toggle('on', i < n)); };
    addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); upd();
  }

  /* services page: learn more */
  $$('.svccard .more').forEach((b) => b.addEventListener('click', () => { const t = document.getElementById(b.getAttribute('aria-controls')); const o = b.getAttribute('aria-expanded') === 'true'; b.setAttribute('aria-expanded', String(!o)); t.hidden = o; }));

  /* filters: careers areas + insights topics */
  function chipFilter(sel, items, key) {
    $$(sel).forEach((c) => c.addEventListener('click', () => { $$(sel).forEach((x) => x.classList.remove('on')); c.classList.add('on'); apply(); }));
    const search = $('#topicSearch'); if (search) search.addEventListener('input', apply);
    function apply() {
      const f = ($(sel + '.on') || {}).dataset?.f || 'all', q = search ? search.value.trim().toLowerCase() : '';
      let n = 0; $$(items).forEach((el) => { const ok = (f === 'all' || el.dataset[key] === f) && (!q || (el.dataset.t || '').includes(q)); el.hidden = !ok; if (ok) n++; });
      const e = $('#topicEmpty'); if (e) e.hidden = n > 0;
    }
  }
  if ($('#areas')) chipFilter('.fchip', '#areas .areacard', 'ind');
  if ($('#topics')) chipFilter('.fchip', '#topics .topic', 'cat');

  /* configured contact details */
  $$('[data-cfg]').forEach((el) => { const v = C[el.dataset.cfg]; if (v) { if (el.hasAttribute('data-link')) el.innerHTML = `<a href="${v}">${v}</a>`; else el.textContent = v; } });
  const li = $('[data-linkedin]'); if (li && C.LINKEDIN_URL) { li.href = C.LINKEDIN_URL; li.textContent = 'LinkedIn'; }

  /* forms */
  const qr = new URLSearchParams(location.search).get('role');
  if (qr) $$('#e-role,#c-role').forEach((i) => { i.value = qr; });
  $$('select[name=industry]').forEach((s) => { const q = new URLSearchParams(location.search).get('industry'); if (q) [...s.options].forEach((o) => { if (o.value === q || o.text === q) s.value = o.value || o.text; }); });
  $$('form[data-form]').forEach((form) => {
    const born = Date.now(), status = $('[data-status]', form), submit = $('button[type=submit]', form);
    const say = (k, m) => { status.className = 'status fld--wide ' + k; status.textContent = m; };
    const err = (el, m) => { const p = document.getElementById(el.id + '-e'); if (!p) return; p.hidden = !m; p.textContent = m || ''; el.setAttribute('aria-invalid', m ? 'true' : 'false'); if (m) el.setAttribute('aria-describedby', p.id); };
    function check(el) {
      if (el.type === 'checkbox') return el.required && !el.checked ? 'Please confirm to continue.' : '';
      const v = el.value.trim();
      if (el.required && !v) return 'This field is required.';
      if (v && el.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return 'Enter an email address like name@company.com.';
      if (v && el.type === 'tel' && !/^[+()\d][\d\s().+-]{6,}$/.test(v)) return 'Enter a valid phone number.';
      if (v && el.type === 'url' && !/^https?:\/\/\S+\.\S+/.test(v)) return 'Enter a full link starting with https://';
      if (el.type === 'file' && el.files[0]) { const f = el.files[0]; if (!/\.(pdf|docx?)$/i.test(f.name)) return 'Upload a PDF, DOC or DOCX file.'; if (f.size > 5 * 1024 * 1024) return 'The file must be 5 MB or smaller.'; }
      return '';
    }
    const fields = $$('input:not([type=hidden]):not(.hp input), select, textarea', form);
    fields.forEach((el) => el.addEventListener('blur', () => err(el, check(el))));
    form.addEventListener('submit', async (e) => {
      e.preventDefault(); say('', '');
      let first = null; fields.forEach((el) => { const m = check(el); err(el, m); if (m && !first) first = el; });
      if (first) { say('bad', 'Please fix the highlighted fields and send again.'); first.focus(); return; }
      if ($('.hp input', form).value || Date.now() - born < 2500) { say('bad', 'We could not verify this submission. Please wait a moment and try again.'); return; }
      if (C.DEMO_MODE) { form.reset(); say('ok', form.dataset.success + ' (Demo mode: this form is a preview and nothing was actually sent.)'); return; }
      const ep = C.FORM_ENDPOINT;
      if (!ep || !/^https:\/\//i.test(ep)) { say('bad', 'Your message has not been sent. This form is not yet connected to a receiving inbox, so nothing was delivered.' + (C.CONTACT_EMAIL ? ` Please email ${C.CONTACT_EMAIL}.` : '')); return; }
      submit.disabled = true;
      try {
        const fd = new FormData(form); fd.append('_form', form.dataset.form); fd.append('_page', location.pathname);
        const res = await fetch(ep, { method: 'POST', body: fd, headers: { Accept: 'application/json' } });
        if (!res.ok) throw new Error(res.status);
        form.reset(); say('ok', form.dataset.success);
      } catch (x) { say('bad', 'Your message could not be sent. Check your connection and try again.'); }
      finally { submit.disabled = false; }
    });
  });
})();
