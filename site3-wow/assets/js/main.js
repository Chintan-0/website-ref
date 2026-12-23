/* MERITVERSE LIVE: behaviour. No dependencies. */
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const D = window.MERIT_DATA, C = window.MERIT_CONFIG || {}, GL = window.MeritGL || { setWorld() {} };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const lerp = (a, b, t) => a + (b - a) * t;
  const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
  const mouse = { x: innerWidth * 0.7, y: innerHeight * 0.4 };
  addEventListener('pointermove', (e) => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });

  /* ---------- custom cursor ---------- */
  const cur = $('#cur');
  const curS = { x: mouse.x, y: mouse.y };
  if (fine && !reduce) {
    document.documentElement.classList.add('has-cur');
    const lab = $('span', cur);
    document.addEventListener('pointerover', (e) => {
      const t = e.target.closest('a,button,[data-cursor],input,select,textarea,.bub,label');
      cur.classList.toggle('hot', !!t);
      const l = t && t.closest('[data-cursor]');
      lab.textContent = l ? l.dataset.cursor : '';
      cur.classList.toggle('lab', !!l);
    });
    addEventListener('pointerdown', () => cur.classList.add('down'));
    addEventListener('pointerup', () => cur.classList.remove('down'));
  }

  /* ---------- magnetic buttons ---------- */
  const mags = $$('.mag');
  function magnet() {
    if (!fine || reduce) return;
    mags.forEach((el) => {
      const r = el.getBoundingClientRect(); if (r.bottom < -80 || r.top > innerHeight + 80) return;
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2, dx = mouse.x - cx, dy = mouse.y - cy, d = Math.hypot(dx, dy), R = Math.max(r.width, r.height) * 0.75 + 30;
      const k = d < R ? (1 - d / R) : 0;
      const tx = dx * 0.32 * k, ty = dy * 0.32 * k; const o = el.__m || (el.__m = { x: 0, y: 0 });
      o.x = lerp(o.x, tx, 0.18); o.y = lerp(o.y, ty, 0.18);
      el.style.translate = Math.abs(o.x) + Math.abs(o.y) < 0.05 ? '' : `${o.x.toFixed(1)}px ${o.y.toFixed(1)}px`;
    });
  }

  /* ---------- hero kinetic type ---------- */
  const letters = [];
  $$('#kin [data-l]').forEach((line, li) => {
    const words = line.textContent.split(' ');
    line.innerHTML = words.map((w) => `<span class="wd">${[...w].map((c) => `<span class="ch">${c}</span>`).join('')}</span>`).join(' ');
  });
  $$('#kin .ch').forEach((el, i) => { el.style.setProperty('--d', `${(i * 28 + Math.random() * 160).toFixed(0)}ms`); letters.push({ el, x: 0, y: 0, cx: 0, cy: 0, r: 0 }); });
  function cacheLetters() { letters.forEach((l) => { l.el.style.transform = ''; }); letters.forEach((l) => { const b = l.el.getBoundingClientRect(); l.cx = b.left + b.width / 2; l.cy = b.top + b.height / 2 + scrollY; }); }
  setTimeout(cacheLetters, 1400); addEventListener('resize', cacheLetters);
  requestAnimationFrame(() => document.documentElement.classList.add('ready'));
  function kinetic() {
    if (reduce || !fine || scrollY > innerHeight) return;
    for (const l of letters) {
      const dx = l.cx - mouse.x, dy = l.cy - scrollY - mouse.y, d = Math.hypot(dx, dy), R = 190;
      const k = d < R ? Math.pow(1 - d / R, 1.4) : 0;
      const tx = (dx / (d || 1)) * k * 70, ty = (dy / (d || 1)) * k * 50, tr = (dx / R) * k * 26;
      l.x = lerp(l.x, tx, 0.14); l.y = lerp(l.y, ty, 0.14); l.r = lerp(l.r, tr, 0.14);
      l.el.style.transform = Math.abs(l.x) + Math.abs(l.y) < 0.2 ? '' : `translate(${l.x.toFixed(1)}px,${l.y.toFixed(1)}px) rotate(${l.r.toFixed(1)}deg)`;
    }
  }

  /* ---------- sections, worlds, scroll scenes ---------- */
  const worldsSec = $('#worlds'), stages = $$('.wstage'), rail = $('#rail'), railA = $$('#rail a'), wprog = $$('.wprog i');
  const matchSec = $('#match'), procSec = $('#process'), ptrack = $('#ptrack'), pfill = $('#pfill');
  const secWorld = { top: -1, worlds: -1, match: 'sel', process: 3, services: 2, about: 1, paths: 0, connect: -2 };
  const secEls = Object.keys(secWorld).map((id) => ({ id, el: document.getElementById(id === 'top' ? 'top' : id) })).filter((s) => s.el);
  let selWorld = 0, lastY = scrollY, vel = 0, activeStage = -1;
  const marq = $$('.marq__row').map((el) => ({ el, x: 0, dir: +el.dataset.dir, w: 0 }));
  function measureMarq() { marq.forEach((m) => { m.w = m.el.firstElementChild.getBoundingClientRect().width; }); }
  addEventListener('load', measureMarq); addEventListener('resize', measureMarq);
  const topBar = $('#top-bar');
  function scrolling(now) {
    const y = scrollY, vh = innerHeight;
    vel = lerp(vel, y - lastY, 0.2); lastY = y;
    topBar.classList.toggle('solid', y > 40);
    // world pin
    let target = null;
    const wr = worldsSec.getBoundingClientRect(), total = worldsSec.offsetHeight - vh;
    const wp = clamp(-wr.top / total), inWorlds = wr.top < vh * 0.5 && wr.bottom > vh * 0.5;
    rail.classList.toggle('on', wr.top < vh * 0.6 && wr.bottom > vh * 0.4);
    if (inWorlds || wr.top <= 0 && wr.bottom > 0) {
      const f = wp * 4, i = Math.min(3, Math.floor(f)), loc = f - i;
      const w = i + (i < 3 ? smooth(0.7, 1, loc) : 0);
      target = w;
      const idx = Math.round(w); if (idx !== activeStage) { activeStage = idx; stages.forEach((s, k) => s.classList.toggle('on', k === idx)); railA.forEach((a, k) => a.classList.toggle('on', k === idx)); }
      wprog.forEach((p, k) => p.style.setProperty('--f', clamp(f - k).toFixed(3)));
    }
    // per-section worlds
    if (target === null) {
      const mid = y + vh * 0.5; let cur = 'top';
      for (const s of secEls) { const t = s.el.getBoundingClientRect().top + y; if (t <= mid) cur = s.id; }
      let v = secWorld[cur];
      if (v === 'sel') v = selWorld;
      if (v === -2 || v === -1 || v === undefined) v = 1.5 + 1.5 * Math.sin(now / 1000 * 0.16 - 1.2);
      target = v;
    }
    GL.setWorld(target);
    // process horizontal
    const pr = procSec.getBoundingClientRect();
    if (innerWidth > 900) {
      const ptot = procSec.offsetHeight - vh, pp = clamp(-pr.top / ptot);
      const maxX = Math.max(0, ptrack.scrollWidth - ptrack.parentElement.clientWidth);
      ptrack.style.transform = `translate3d(${(-pp * maxX).toFixed(1)}px,0,0)`; pfill.style.transform = `scaleX(${pp.toFixed(3)})`;
    } else { ptrack.style.transform = ''; pfill.style.transform = 'scaleX(1)'; }
    // marquee
    marq.forEach((m) => { m.x += (0.6 + Math.abs(vel) * 0.25) * m.dir; if (m.w) { if (m.x <= -m.w) m.x += m.w; if (m.x >= 0 && m.dir > 0) m.x -= m.w; } m.el.style.transform = `translate3d(${m.x.toFixed(1)}px,0,0)`; });
    // hero parallax
    const hero = $('.hero'); if (y < vh) hero.style.setProperty('--hp', (y / vh).toFixed(3));
  }

  /* ---------- reveals ---------- */
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.15 });
  $$('.sec__head, .mv article, .about__cols p, .path, .conn__big, .pcard, .sv').forEach((el) => { el.classList.add('rv'); io.observe(el); });

  /* ---------- menu ---------- */
  const menu = $('#menu'), menubtn = $('#menubtn');
  function setMenu(o) { menu.classList.toggle('open', o); menubtn.setAttribute('aria-expanded', String(o)); menu.setAttribute('aria-hidden', String(!o)); document.body.classList.toggle('menu-on', o); menu.inert = !o; }
  menu.inert = true;
  menubtn.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  function go(sel) { const el = $(sel); if (!el) return; setMenu(false); el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }); }
  document.addEventListener('click', (e) => {
    const s = e.target.closest('[data-scroll]'); if (s && !s.hasAttribute('data-route')) { e.preventDefault(); if (panelOpen) closePanel(true); go(s.getAttribute('href')); }
    const r = e.target.closest('[data-route]'); if (r) { e.preventDefault(); setMenu(false); openPanel(r.getAttribute('href').slice(2), e); }
    const o = e.target.closest('[data-open]'); if (o) { e.preventDefault(); setMenu(false); openPanel(o.dataset.open, e, o); }
    if (e.target.closest('[data-close]')) closePanel();
    const b = e.target.closest('.brand'); if (b) { e.preventDefault(); if (panelOpen) closePanel(true); go('#top'); }
  });

  /* ---------- panels (circle-reveal overlays with history) ---------- */
  let panelOpen = null, lastFocus = null;
  function applyPrefill(p, src) {
    if (!src) return;
    const ind = src.dataset.industry, brief = src.dataset.brief;
    if (ind) $$('select[name=industry]', p).forEach((s) => { [...s.options].forEach((o) => { if (o.text === ind) s.value = o.value || o.text; }); });
    if (brief) { const jd = $('#e-jd', p); if (jd && !jd.value) jd.value = brief; }
  }
  function openPanel(id, ev, src, fromRoute) {
    const p = document.getElementById('p-' + id); if (!p) return;
    if (panelOpen && panelOpen !== p) { panelOpen.classList.remove('open'); panelOpen.setAttribute('aria-hidden', 'true'); }
    const x = ev && ev.clientX ? ev.clientX : innerWidth / 2, y = ev && ev.clientY ? ev.clientY : innerHeight / 2;
    p.style.setProperty('--ox', x + 'px'); p.style.setProperty('--oy', y + 'px');
    if (!panelOpen) lastFocus = document.activeElement;
    p.classList.add('open'); p.setAttribute('aria-hidden', 'false'); p.scrollTop = 0;
    panelOpen = p; document.body.classList.add('lock'); $('#main').inert = true; $('#top-bar').inert = true;
    const idn = id.replace(/^world-/, ''); const wi = D.worlds.findIndex((w) => w.key === idn); if (wi >= 0) GL.setWorld(wi);
    applyPrefill(p, src);
    setTimeout(() => p.focus({ preventScroll: true }), 50);
    if (!fromRoute && location.hash !== '#/' + id) history.pushState(null, '', '#/' + id);
  }
  function closePanel(silent) {
    if (!panelOpen) return;
    panelOpen.classList.remove('open'); panelOpen.setAttribute('aria-hidden', 'true'); panelOpen = null;
    document.body.classList.remove('lock'); $('#main').inert = false; $('#top-bar').inert = false;
    if (!silent && location.hash.startsWith('#/')) history.pushState(null, '', location.pathname + location.search);
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  function route() {
    const h = location.hash;
    if (h.startsWith('#/')) openPanel(h.slice(2), null, null, true); else if (panelOpen) closePanel(true);
  }
  addEventListener('popstate', route); addEventListener('keydown', (e) => { if (e.key === 'Escape') { if (panelOpen) closePanel(); else setMenu(false); } });
  if (location.hash.startsWith('#/')) route();

  /* ---------- services hover card ---------- */
  const hov = $('#hov'), hovS = { x: 0, y: 0, on: false };
  $$('.sv').forEach((b) => {
    const i = +b.dataset.i, s = D.services[i];
    b.addEventListener('pointerenter', (e) => { if (e.pointerType !== 'mouse') return; $('#hovN').textContent = String(i + 1).padStart(2, '0'); $('#hovT').textContent = s[0]; $('#hovD').textContent = s[1]; hov.classList.add('on'); hovS.on = true; });
    b.addEventListener('pointerleave', () => { hov.classList.remove('on'); hovS.on = false; });
    b.addEventListener('click', () => { const li = b.closest('li'), o = !li.classList.contains('open'); $$('#svlist li').forEach((x) => { x.classList.remove('open'); $('.sv', x).setAttribute('aria-expanded', 'false'); }); li.classList.toggle('open', o); b.setAttribute('aria-expanded', String(o)); });
  });
  function hovMove() { if (!hovS.on) return; hovS.x = lerp(hovS.x, mouse.x + 24, 0.2); hovS.y = lerp(hovS.y, mouse.y + 24, 0.2); hov.style.transform = `translate3d(${Math.min(hovS.x, innerWidth - 340)}px,${Math.min(hovS.y, innerHeight - 220)}px,0)`; }

  /* ---------- matcher ---------- */
  const mchips = $('#mchips'), msum = $('#msum'), msend = $('#msend'), mcv = $('#mcv'), mctx = mcv.getContext('2d');
  const picked = new Set(); let nodes = [];
  function renderChips() {
    const w = D.worlds[selWorld]; mchips.innerHTML = w.chips.map((c) => `<button class="mc" aria-pressed="${picked.has(c)}" data-c="${c.replace(/"/g, '&quot;')}">${c}</button>`).join('');
    mchips.style.setProperty('--c', w.color);
  }
  function sync() {
    const arr = [...picked]; const w = D.worlds[selWorld];
    msum.textContent = arr.length ? `${arr.length} selected in ${w.name}: ${arr.join(', ')}.` : 'Nothing selected yet.';
    msend.dataset.industry = w.name; msend.dataset.brief = arr.length ? `Looking for: ${arr.join(', ')}.` : '';
    nodes = nodes.filter((n) => picked.has(n.t)); arr.forEach((t) => { if (!nodes.find((n) => n.t === t)) nodes.push({ t, s: 0, a: Math.random() * 6.28, r: 0 }); });
  }
  mchips.addEventListener('click', (e) => { const b = e.target.closest('.mc'); if (!b) return; const c = b.dataset.c; picked.has(c) ? picked.delete(c) : picked.add(c); b.setAttribute('aria-pressed', String(picked.has(c))); sync(); });
  $$('.mw').forEach((b) => b.addEventListener('click', () => { selWorld = +b.dataset.k; $$('.mw').forEach((x) => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', String(x === b)); }); picked.clear(); nodes = []; renderChips(); sync(); }));
  renderChips(); sync();
  function mSize() { const r = mcv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2); mcv.width = r.width * d; mcv.height = r.height * d; mctx.setTransform(d, 0, 0, d, 0, 0); }
  mSize(); addEventListener('resize', mSize);
  let mvis = false; new IntersectionObserver((e) => (mvis = e[0].isIntersecting)).observe(mcv);
  function matcher(now) {
    if (!mvis) return;
    const r = mcv.getBoundingClientRect(), w = r.width, h = r.height, cx = w / 2, cy = h / 2, t = now / 1000, col = D.worlds[selWorld].color;
    mctx.clearRect(0, 0, w, h);
    for (let k = 1; k <= 3; k++) { mctx.strokeStyle = col + '33'; mctx.setLineDash([4, 8]); mctx.lineWidth = 1; mctx.beginPath(); mctx.arc(cx, cy, Math.min(w, h) * (0.14 + k * 0.11), 0, 7); mctx.stroke(); }
    mctx.setLineDash([]);
    nodes.forEach((n, i) => {
      n.s = lerp(n.s, 1, 0.08); const R = Math.min(w, h) * (0.25 + (i % 3) * 0.11), a = n.a + t * (0.1 + (i % 3) * 0.04) * (i % 2 ? 1 : -1), x = cx + Math.cos(a) * R * n.s, y = cy + Math.sin(a) * R * 0.8 * n.s;
      mctx.strokeStyle = col + '88'; mctx.lineWidth = 1.5; mctx.beginPath(); mctx.moveTo(cx, cy); mctx.lineTo(x, y); mctx.stroke();
      const p = (t * 0.5 + i * 0.3) % 1; mctx.fillStyle = '#fff'; mctx.beginPath(); mctx.arc(lerp(cx, x, p), lerp(cy, y, p), 3, 0, 7); mctx.fill();
      mctx.fillStyle = col; mctx.shadowColor = col; mctx.shadowBlur = 18; mctx.beginPath(); mctx.arc(x, y, 9, 0, 7); mctx.fill(); mctx.shadowBlur = 0;
      mctx.font = '600 13px "Plus Jakarta Sans",system-ui,sans-serif'; mctx.textAlign = 'center'; mctx.fillStyle = '#fff'; mctx.fillText(n.t, x, y - 16);
    });
    mctx.fillStyle = '#fff'; mctx.shadowColor = col; mctx.shadowBlur = 40; mctx.beginPath(); mctx.arc(cx, cy, 34 + Math.sin(t * 2) * 2, 0, 7); mctx.fill(); mctx.shadowBlur = 0;
    mctx.fillStyle = '#0A192F'; mctx.font = '800 26px Manrope,system-ui,sans-serif'; mctx.textBaseline = 'middle'; mctx.fillText('M', cx, cy + 1); mctx.textBaseline = 'alphabetic';
    if (!nodes.length) { mctx.fillStyle = 'rgba(255,255,255,.6)'; mctx.font = '500 14px Inter,system-ui,sans-serif'; mctx.fillText('Tap skills to add them to your team', cx, h - 24); }
  }

  /* ---------- values physics ---------- */
  const arena = $('#arena'); const bubs = [];
  const PAL = ['#315CFF', '#7955F5', '#FF8752', '#19A878', '#31C8C4'];
  D.values.forEach((v, i) => {
    const el = document.createElement('div'); el.className = 'bub'; el.textContent = v; el.setAttribute('aria-hidden', 'true');
    const r = 46 + (v.length > 9 ? 12 : v.length > 6 ? 6 : 0) + (i % 3) * 3; el.style.cssText = `width:${r * 2}px;height:${r * 2}px;--c:${PAL[i % 5]}`;
    arena.appendChild(el); bubs.push({ el, r, x: 0, y: 0, vx: 0, vy: 0, drag: false });
  });
  let aw = 0, ah = 0, started = false, arenaVis = false;
  function aSize() { const r = arena.getBoundingClientRect(); aw = r.width; ah = r.height; }
  aSize(); addEventListener('resize', aSize);
  function startPhys() {
    started = true; aSize();
    bubs.forEach((b, i) => { b.x = b.r + Math.random() * Math.max(10, aw - b.r * 2); b.y = -b.r * 2 - i * 70; b.vx = (Math.random() - 0.5) * 300; b.vy = 0; });
    if (reduce) bubs.forEach((b, i) => { const cols = Math.max(2, Math.floor(aw / 130)); b.x = 70 + (i % cols) * 130; b.y = 70 + Math.floor(i / cols) * 130; b.el.style.transform = `translate(${b.x - b.r}px,${b.y - b.r}px)`; });
  }
  new IntersectionObserver((e) => { arenaVis = e[0].isIntersecting; if (arenaVis && !started) startPhys(); }, { threshold: 0.3 }).observe(arena);
  let drag = null;
  arena.addEventListener('pointerdown', (e) => { const r = arena.getBoundingClientRect(), px = e.clientX - r.left, py = e.clientY - r.top; const b = bubs.find((b) => Math.hypot(b.x - px, b.y - py) < b.r); if (b) { drag = b; b.drag = true; arena.setPointerCapture(e.pointerId); e.preventDefault(); } });
  arena.addEventListener('pointermove', (e) => { if (!drag) return; const r = arena.getBoundingClientRect(); drag.tx = e.clientX - r.left; drag.ty = e.clientY - r.top; });
  const endDrag = () => { if (drag) { drag.drag = false; drag = null; } }; arena.addEventListener('pointerup', endDrag); arena.addEventListener('pointercancel', endDrag);
  let lastT = performance.now();
  function physics(now) {
    const dt = Math.min(0.033, (now - lastT) / 1000); lastT = now;
    if (!started || !arenaVis || reduce) return;
    for (const b of bubs) {
      if (b.drag) { b.vx = clamp((b.tx - b.x) * 16, -2200, 2200); b.vy = clamp((b.ty - b.y) * 16, -2200, 2200); }
      else b.vy += 1500 * dt;
      b.x += b.vx * dt; b.y += b.vy * dt; b.vx *= 0.999;
      if (b.x < b.r) { b.x = b.r; b.vx *= -0.5; } if (b.x > aw - b.r) { b.x = aw - b.r; b.vx *= -0.5; }
      if (b.y > ah - b.r) { b.y = ah - b.r; b.vy *= -0.45; b.vx *= 0.985; if (Math.abs(b.vy) < 30) b.vy = 0; }
    }
    for (let k = 0; k < 2; k++) for (let i = 0; i < bubs.length; i++) for (let j = i + 1; j < bubs.length; j++) {
      const a = bubs[i], b = bubs[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy), m = a.r + b.r;
      if (d < m && d > 0.001) { const nx = dx / d, ny = dy / d, o = (m - d) / 2; a.x -= nx * o; a.y -= ny * o; b.x += nx * o; b.y += ny * o; const rv = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny; if (rv < 0) { const j2 = -(1.5) * rv / 2; a.vx -= j2 * nx; a.vy -= j2 * ny; b.vx += j2 * nx; b.vy += j2 * ny; } }
    }
    for (const b of bubs) b.el.style.transform = `translate(${(b.x - b.r).toFixed(1)}px,${(b.y - b.r).toFixed(1)}px)`;
  }

  /* ---------- filters (careers areas + insights topics) ---------- */
  function chipFilter(scope, items, key) {
    const root = $(scope); if (!root) return; const search = $('#topicSearch', root);
    $$('.fchip', root).forEach((c) => c.addEventListener('click', () => { $$('.fchip', root).forEach((x) => x.classList.remove('on')); c.classList.add('on'); apply(); }));
    if (search) search.addEventListener('input', apply);
    function apply() {
      const f = ($('.fchip.on', root) || {}).dataset?.f || 'all', q = search ? search.value.trim().toLowerCase() : ''; let n = 0;
      $$(items, root).forEach((el) => { const ok = (f === 'all' || el.dataset[key] === f) && (!q || (el.dataset.t || '').includes(q)); el.hidden = !ok; if (ok) n++; });
      const e = $('#topicEmpty', root); if (e) e.hidden = n > 0;
    }
  }
  chipFilter('#p-careers', '.areacard', 'ind'); chipFilter('#p-insights', '.topic', 'cat');
  $$('[data-cfg]').forEach((el) => { const v = C[el.dataset.cfg]; if (v) { if (el.hasAttribute('data-link')) el.innerHTML = `<a href="${v}">${v}</a>`; else el.textContent = v; } });

  /* ---------- forms ---------- */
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
    const fields = $$('input:not([type=hidden]), select, textarea', form).filter((el) => !el.closest('.hp'));
    fields.forEach((el) => el.addEventListener('blur', () => err(el, check(el))));
    form.addEventListener('submit', async (e) => {
      e.preventDefault(); say('', '');
      let first = null; fields.forEach((el) => { const m = check(el); err(el, m); if (m && !first) first = el; });
      if (first) { say('bad', 'Please fix the highlighted fields and send again.'); first.focus(); return; }
      if ($('.hp input', form).value || Date.now() - born < 2500) { say('bad', 'We could not verify this submission. Please wait a moment and try again.'); return; }
      if (C.DEMO_MODE) { form.reset(); say('ok', form.dataset.success + ' (Demo mode: this form is a preview and nothing was actually sent.)'); GL.click && GL.click(innerWidth / 2, innerHeight / 2); return; }
      const ep = C.FORM_ENDPOINT;
      if (!ep || !/^https:\/\//i.test(ep)) { say('bad', 'Your message has not been sent. This form is not yet connected to a receiving inbox, so nothing was delivered.' + (C.CONTACT_EMAIL ? ` Please email ${C.CONTACT_EMAIL}.` : '')); return; }
      submit.disabled = true;
      try { const fd = new FormData(form); fd.append('_form', form.dataset.form); const res = await fetch(ep, { method: 'POST', body: fd, headers: { Accept: 'application/json' } }); if (!res.ok) throw new Error(res.status); form.reset(); say('ok', form.dataset.success); }
      catch (x) { say('bad', 'Your message could not be sent. Check your connection and try again.'); } finally { submit.disabled = false; }
    });
  });

  /* ---------- one loop ---------- */
  function frame(now) {
    curS.x = lerp(curS.x, mouse.x, 0.2); curS.y = lerp(curS.y, mouse.y, 0.2);
    if (fine) { cur.style.setProperty('--x', mouse.x + 'px'); cur.style.setProperty('--y', mouse.y + 'px'); cur.style.setProperty('--rx', curS.x + 'px'); cur.style.setProperty('--ry', curS.y + 'px'); }
    magnet(); kinetic(); scrolling(now); hovMove(); matcher(now); physics(now);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
