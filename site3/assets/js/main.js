/* Merit Group Inc. — Option 3 page behaviour. No dependencies. */
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const C = window.MERIT_CONFIG || {};
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* header: scroll state, progress bar, mobile menu */
  const hdr = $('#hdr'), bar = $('#progress');
  function onScroll() {
    hdr.classList.toggle('hdr--solid', scrollY > 24);
    const max = document.documentElement.scrollHeight - innerHeight;
    if (bar) bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const burger = $('#burger'), nav = $('#nav');
  burger.addEventListener('click', () => { const o = burger.getAttribute('aria-expanded') === 'true'; burger.setAttribute('aria-expanded', String(!o)); document.body.classList.toggle('menu-open', !o); });
  $$('#nav a').forEach((a) => a.addEventListener('click', () => { burger.setAttribute('aria-expanded', 'false'); document.body.classList.remove('menu-open'); }));
  addEventListener('keydown', (e) => { if (e.key === 'Escape') { burger.setAttribute('aria-expanded', 'false'); document.body.classList.remove('menu-open'); } });

  /* split headlines into words for the reveal */
  $$('.split').forEach((h) => {
    const words = h.textContent.trim().split(/\s+/);
    h.setAttribute('aria-label', h.textContent.trim());
    h.innerHTML = words.map((w, i) => `<span class="w" aria-hidden="true"><span style="--i:${i}">${w}</span></span>`).join(' ');
  });
  document.documentElement.classList.add('ready');
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.15, rootMargin: '0px 0px -6% 0px' });
  $$('.split, .rv, .step').forEach((el) => io.observe(el));
  // hero text is in view on load
  requestAnimationFrame(() => $$('.hero .split, .phero .split').forEach((el) => el.classList.add('in')));

  /* 3D scenes */
  const scenes = {};
  $$('canvas[data-scene]').forEach((cv) => { scenes[cv.dataset.scene + Math.random()] = window.MeritScene.mount(cv, cv.dataset.scene); });
  const uni = $('#universe');
  if (uni) {
    const api = window.MeritScene.mount(uni, 'universe');
    const journey = $('[data-journey]'), hero = $('#heroText'), s2 = $('#scene2'), cue = $('.cue');
    const upd = () => {
      const r = journey.getBoundingClientRect(), total = journey.offsetHeight - innerHeight;
      const p = Math.max(0, Math.min(1, -r.top / total));
      api.setProgress(p);
      hero.style.opacity = String(1 - Math.min(1, p / 0.28)); hero.style.transform = `translateY(${-p * 80}px)`; hero.style.pointerEvents = p > 0.25 ? 'none' : '';
      const a = Math.max(0, Math.min(1, (p - 0.34) / 0.18)); s2.style.opacity = String(a); s2.style.transform = `translateY(${(1 - a) * 28}px)`;
      s2.style.pointerEvents = a > 0.5 ? '' : 'none'; if (cue) cue.style.opacity = String(1 - Math.min(1, p / 0.12));
    };
    addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); upd();
  }

  /* world navigator: hover/focus changes the environment */
  const worlds = $('#worlds'), info = $('#orbitInfo');
  const blurbs = { tech: 'Technology: software, AI, data, cloud, cybersecurity, DevOps and QA talent.', pro: 'Professional: finance, supply chain, engineering, HR, sales and operations talent.', agri: 'Agriculture: agronomy, food science, agritech and sustainability talent.', bio: 'Biomedical: biotech, clinical research, regulatory and laboratory talent.' };
  $$('.island').forEach((a) => {
    const on = () => { worlds.dataset.active = a.dataset.k; if (info) info.textContent = blurbs[a.dataset.k]; };
    const off = () => { worlds.dataset.active = ''; if (info) info.textContent = 'Choose a world to see what we recruit for.'; };
    a.addEventListener('mouseenter', on); a.addEventListener('focus', on); a.addEventListener('mouseleave', off); a.addEventListener('blur', off);
  });

  /* services tabs (home) */
  const panel = $('#svcpanel');
  if (panel) {
    const data = JSON.parse(panel.dataset.services);
    $$('.svcbtn').forEach((b) => b.addEventListener('click', () => {
      $$('.svcbtn').forEach((x) => { x.classList.remove('on'); x.setAttribute('aria-selected', 'false'); });
      b.classList.add('on'); b.setAttribute('aria-selected', 'true');
      const i = +b.dataset.i; panel.style.setProperty('--c', getComputedStyle(b).getPropertyValue('--c'));
      $('#svcN').textContent = String(i + 1).padStart(2, '0'); $('#svcT').textContent = data[i][0]; $('#svcD').textContent = data[i][1]; $('#svcM').textContent = data[i][2];
      panel.classList.remove('pop'); void panel.offsetWidth; panel.classList.add('pop');
    }));
    const first = $('.svcbtn'); if (first) panel.style.setProperty('--c', getComputedStyle(first).getPropertyValue('--c'));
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
