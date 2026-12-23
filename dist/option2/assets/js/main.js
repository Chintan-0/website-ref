/* Merit Group Inc. — interaction layer. No dependencies. */
(() => {
  'use strict';
  const C = window.MERIT_CONFIG || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const small = () => innerWidth < 800;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  document.documentElement.classList.add('js');

  /* ---------- config-driven bits ---------- */
  $$('[data-linkedin]').forEach(a => {
    if (C.LINKEDIN_URL) { a.href = C.LINKEDIN_URL; a.target = '_blank'; a.rel = 'noopener'; }
    else { a.addEventListener('click', e => e.preventDefault()); a.title = 'LinkedIn link to be added once the company page is confirmed'; }
  });
  $$('[data-email]').forEach(el => { if (C.CONTACT_EMAIL) { el.textContent = C.CONTACT_EMAIL; el.classList.remove('ph'); } });
  $$('[data-phone]').forEach(el => { if (C.CONTACT_PHONE) { el.textContent = C.CONTACT_PHONE; el.classList.remove('ph'); } });
  if (C.ANALYTICS_SRC && /^https:\/\//.test(C.ANALYTICS_SRC)) { const s = document.createElement('script'); s.defer = true; s.src = C.ANALYTICS_SRC; document.head.appendChild(s); }

  /* ---------- loader + page transitions ---------- */
  const loader = $('.loader');
  const veil = $('.veil');
  const seen = sessionStorage.getItem('merit-seen');
  let startDelay = 60;
  if (loader && !seen && !reduce) {
    startDelay = 1250;
    setTimeout(() => loader.classList.add('done'), 1150);
  } else if (loader) loader.classList.add('done');
  try { sessionStorage.setItem('merit-seen', '1'); } catch (e) {}
  addEventListener('pageshow', e => { if (e.persisted && veil) veil.classList.remove('on'); });
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    if (a.target && a.target !== '_self') return;
    const u = new URL(a.href, location.href);
    if (u.origin !== location.origin || u.pathname === location.pathname && u.hash || a.hasAttribute('download')) return;
    if (u.protocol === 'mailto:' || reduce || !veil) return;
    e.preventDefault();
    veil.classList.add('on');
    setTimeout(() => { location.href = a.href; }, 430);
  });

  /* ---------- nav ---------- */
  const nav = $('.nav');
  const btn = $('.menu-btn');
  const menu = $('.menu');
  const onScroll = () => { nav && nav.classList.toggle('solid', scrollY > 40); };
  if (btn && menu) {
    const set = o => { btn.setAttribute('aria-expanded', o); menu.classList.toggle('open', o); document.body.style.overflow = o ? 'hidden' : ''; };
    btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
    menu.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
    addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
  }

  /* ---------- progress bar ---------- */
  const bar = $('.progress');
  const progress = () => {
    if (!bar) return;
    const h = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${h > 0 ? clamp(scrollY / h, 0, 1) : 0})`;
  };

  /* ---------- split text ---------- */
  let wi = 0;
  const splitNode = node => {
    [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(p => {
          if (!p) return;
          if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(' ')); return; }
          const w = document.createElement('span'); w.className = 'w';
          const i = document.createElement('span'); i.textContent = p; i.style.setProperty('--i', wi++);
          w.appendChild(i); frag.appendChild(w);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && n.tagName !== 'BR') splitNode(n);
    });
  };
  $$('[data-split]').forEach(el => { const label = el.textContent.trim().replace(/\s+/g, ' '); wi = 0; splitNode(el); el.setAttribute('aria-label', label); $$('.w', el).forEach(w => w.setAttribute('aria-hidden', 'true')); });

  /* ---------- reveals ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15, rootMargin: '0px 0px -6% 0px' });
  const startReveals = () => {
    $$('[data-split],.rv,.rv-img').forEach(el => {
      if (el.closest('.hero')) setTimeout(() => el.classList.add('in'), startDelay + (+el.dataset.delay || 0));
      else io.observe(el);
    });
  };

  /* ---------- parallax ---------- */
  const pars = $$('[data-par]');
  const parallax = () => {
    if (reduce) return;
    const vh = innerHeight;
    pars.forEach(el => {
      const r = el.parentElement.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100) return;
      const off = (r.top + r.height / 2 - vh / 2);
      const k = parseFloat(el.dataset.par);
      let y = -off * k;
      if (el.tagName === 'IMG') { const m = r.height * .055; y = clamp(y, -m, m); }
      if (small()) y *= .4;
      el.style.transform = `translate3d(0,${y.toFixed(1)}px,0)`;
    });
    const hero = $('.hero');
    if (hero) {
      const p = clamp(scrollY / (hero.offsetHeight * .8), 0, 1);
      const c = $('.hero .wrap'); if (c) { c.style.opacity = 1 - p * 1.1; c.style.transform = `translate3d(0,${p * -40}px,0)`; }
    }
  };
  let tick = false;
  const onFrame = () => { tick = false; onScroll(); progress(); parallax(); };
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(onFrame); } }, { passive: true });
  addEventListener('resize', onFrame);

  /* ---------- canvas motifs ---------- */
  const tintOf = c => { const v = getComputedStyle(c).getPropertyValue('--tint').trim() || '#C4A46B'; return v; };
  const hex2rgb = h => { h = h.replace('#', ''); if (h.length === 3) h = [...h].map(x => x + x).join(''); const n = parseInt(h, 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
  const rnd = (a, b) => a + Math.random() * (b - a);
  const rot = (p, a, tl) => {
    const x1 = p[0] * Math.cos(a) + p[2] * Math.sin(a), z1 = -p[0] * Math.sin(a) + p[2] * Math.cos(a), y1 = p[1];
    return [x1, y1 * Math.cos(tl) - z1 * Math.sin(tl), y1 * Math.sin(tl) + z1 * Math.cos(tl)];
  };
  const GOLD = [196, 164, 107];

  const motifs = {
    globe(cv, ctx) {
      const N = small() ? 380 : 760, pts = [], hubs = [], arcs = [], parts = [];
      for (let i = 0; i < N; i++) { const y = 1 - 2 * (i + .5) / N, r = Math.sqrt(1 - y * y), th = Math.PI * (3 - Math.sqrt(5)) * i; pts.push([Math.cos(th) * r, y, Math.sin(th) * r]); }
      const sph = () => { const y = rnd(-.85, .85), r = Math.sqrt(1 - y * y), th = rnd(0, 6.283); return [Math.cos(th) * r, y, Math.sin(th) * r]; };
      for (let i = 0; i < 16; i++) hubs.push(sph());
      const slerp = (a, b, t) => { const d = clamp(a[0] * b[0] + a[1] * b[1] + a[2] * b[2], -1, 1), om = Math.acos(d), s = Math.sin(om) || 1; const k1 = Math.sin((1 - t) * om) / s, k2 = Math.sin(t * om) / s; return [a[0] * k1 + b[0] * k2, a[1] * k1 + b[1] * k2, a[2] * k1 + b[2] * k2]; };
      const newArc = (now) => { const a = hubs[Math.floor(Math.random() * hubs.length)]; let b; do { b = hubs[Math.floor(Math.random() * hubs.length)]; } while (b === a); return { a, b, t0: now + rnd(0, 2500), dur: rnd(2600, 4600) }; };
      for (let i = 0; i < (small() ? 5 : 9); i++) arcs.push(newArc(0));
      for (let i = 0; i < (small() ? 30 : 70); i++) parts.push({ x: Math.random(), y: Math.random(), s: rnd(.4, 1.5), v: rnd(.00001, .00005), a: rnd(.15, .6) });
      const cxf = +cv.dataset.cx || .68, cyf = +cv.dataset.cy || .5, rf = +cv.dataset.r || .42;
      return (t, w, h) => {
        const mob = w < 800;
        const cx = (mob ? .5 : cxf) * w, cy = (mob ? Math.min(cyf, .42) : cyf) * h, R = Math.min(w, h) * (mob ? rf * .85 : rf);
        const a = t * .00011, tl = .38;
        const g = ctx.createRadialGradient(cx, cy, R * .7, cx, cy, R * 1.55);
        g.addColorStop(0, 'rgba(196,164,107,.16)'); g.addColorStop(.5, 'rgba(60,110,190,.07)'); g.addColorStop(1, 'rgba(10,25,47,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R * 1.55, 0, 6.283); ctx.fill();
        const sg = ctx.createRadialGradient(cx - R * .3, cy - R * .35, R * .1, cx, cy, R);
        sg.addColorStop(0, 'rgba(24,52,92,.55)'); sg.addColorStop(1, 'rgba(6,17,31,.25)');
        ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.283); ctx.fill();
        parts.forEach(p => { p.y -= p.v * 16; if (p.y < 0) { p.y = 1; p.x = Math.random(); } ctx.fillStyle = `rgba(196,164,107,${p.a * (.6 + .4 * Math.sin(t * .001 + p.x * 9))})`; ctx.fillRect(p.x * w, p.y * h, p.s, p.s); });
        // graticule
        ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(245,247,250,.07)';
        const line = fn => { ctx.beginPath(); let pen = false; for (let i = 0; i <= 72; i++) { const q = rot(fn(i / 72), a, tl); if (q[2] < 0) { pen = false; continue; } const x = cx + q[0] * R, y = cy - q[1] * R; pen ? ctx.lineTo(x, y) : ctx.moveTo(x, y); pen = true; } ctx.stroke(); };
        for (let la = -60; la <= 60; la += 30) { const ph = la * Math.PI / 180; line(u => [Math.cos(u * 6.283) * Math.cos(ph), Math.sin(ph), Math.sin(u * 6.283) * Math.cos(ph)]); }
        for (let m = 0; m < 8; m++) { const th = m * Math.PI / 8; line(u => { const p = u * 6.283; return [Math.cos(p) * Math.cos(th), Math.sin(p), Math.cos(p) * Math.sin(th)]; }); }
        // dots
        for (const p of pts) { const q = rot(p, a, tl), f = (q[2] + 1) / 2; if (q[2] < -.05) { ctx.fillStyle = 'rgba(245,247,250,.05)'; ctx.fillRect(cx + q[0] * R, cy - q[1] * R, 1, 1); continue; } ctx.fillStyle = `rgba(214,226,245,${.12 + f * .62})`; const s = .7 + f * 1.1; ctx.fillRect(cx + q[0] * R - s / 2, cy - q[1] * R - s / 2, s, s); }
        // arcs
        arcs.forEach((ar, i) => {
          const k = (t - ar.t0) / ar.dur; if (k < 0) return; if (k > 1.25) { arcs[i] = newArc(t); return; }
          const head = clamp(k, 0, 1), tail = clamp(k - .45, 0, 1), seg = 36;
          ctx.beginPath(); let pen = false;
          for (let s = 0; s <= seg; s++) { const u = tail + (head - tail) * s / seg, p = slerp(ar.a, ar.b, u), lift = 1 + .24 * Math.sin(Math.PI * u), q = rot([p[0] * lift, p[1] * lift, p[2] * lift], a, tl); if (q[2] < -.1) { pen = false; continue; } const x = cx + q[0] * R, y = cy - q[1] * R; pen ? ctx.lineTo(x, y) : ctx.moveTo(x, y); pen = true; }
          ctx.strokeStyle = `rgba(196,164,107,${.75 * (1 - clamp(k - 1, 0, .25) * 4)})`; ctx.lineWidth = 1.2; ctx.stroke();
        });
        hubs.forEach((hp, i) => {
          const q = rot(hp, a, tl); if (q[2] < 0) return; const x = cx + q[0] * R, y = cy - q[1] * R, pu = (Math.sin(t * .002 + i * 1.7) + 1) / 2;
          ctx.fillStyle = 'rgba(196,164,107,1)'; ctx.beginPath(); ctx.arc(x, y, 2.4, 0, 6.283); ctx.fill();
          ctx.strokeStyle = `rgba(196,164,107,${.5 * (1 - pu)})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(x, y, 3 + pu * 12, 0, 6.283); ctx.stroke();
        });
        // rim
        ctx.strokeStyle = 'rgba(196,164,107,.22)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.283); ctx.stroke();
      };
    },

    network(cv, ctx) {
      const n = small() ? 34 : 72, nodes = [];
      for (let i = 0; i < n; i++) nodes.push({ x: rnd(.3, 1), y: rnd(0, 1), vx: rnd(-1, 1) * 2e-5, vy: rnd(-1, 1) * 2e-5, r: rnd(1, 2.6) });
      const tint = hex2rgb(tintOf(cv)); const pulses = [];
      return (t, w, h, dt) => {
        const D = Math.min(w, h) * .26;
        nodes.forEach(p => { p.x += p.vx * dt; p.y += p.vy * dt; if (p.x < .28 || p.x > 1) p.vx *= -1; if (p.y < 0 || p.y > 1) p.vy *= -1; });
        for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
          const a = nodes[i], b = nodes[j], d = Math.hypot((a.x - b.x) * w, (a.y - b.y) * h);
          if (d < D) { ctx.strokeStyle = `rgba(${tint},${.28 * (1 - d / D)})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x * w, a.y * h); ctx.lineTo(b.x * w, b.y * h); ctx.stroke(); if (Math.random() < .0009) pulses.push({ a, b, t: 0 }); }
        }
        nodes.forEach(p => { ctx.fillStyle = `rgba(${tint},.85)`; ctx.beginPath(); ctx.arc(p.x * w, p.y * h, p.r, 0, 6.283); ctx.fill(); });
        for (let i = pulses.length - 1; i >= 0; i--) { const u = pulses[i]; u.t += dt / 900; if (u.t > 1) { pulses.splice(i, 1); continue; } const x = (u.a.x + (u.b.x - u.a.x) * u.t) * w, y = (u.a.y + (u.b.y - u.a.y) * u.t) * h; ctx.fillStyle = 'rgba(245,247,250,.95)'; ctx.beginPath(); ctx.arc(x, y, 2.4, 0, 6.283); ctx.fill(); }
      };
    },

    bars(cv, ctx) {
      const tint = hex2rgb(tintOf(cv));
      return (t, w, h) => {
        const x0 = w * (w < 800 ? .08 : .46), x1 = w * .96, base = h * .78, n = w < 800 ? 20 : 34, bw = (x1 - x0) / n;
        ctx.strokeStyle = 'rgba(245,247,250,.06)'; ctx.lineWidth = 1;
        for (let i = 0; i < 6; i++) { const y = base - i * h * .11; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke(); }
        const line = [];
        for (let i = 0; i < n; i++) {
          const k = i / n, hh = h * (.08 + .42 * k) * (.72 + .28 * Math.sin(t * .0009 + i * .7)) + h * .04 * Math.sin(i * 1.9);
          const x = x0 + i * bw, g = ctx.createLinearGradient(0, base - hh, 0, base);
          g.addColorStop(0, `rgba(${tint},.55)`); g.addColorStop(1, `rgba(${tint},.02)`);
          ctx.fillStyle = g; ctx.fillRect(x + 3, base - hh, bw - 6, hh);
          ctx.fillStyle = `rgba(${tint},.95)`; ctx.fillRect(x + 3, base - hh, bw - 6, 1.5);
          line.push([x + bw / 2, base - hh - h * .06 - k * h * .12]);
        }
        ctx.strokeStyle = 'rgba(245,247,250,.8)'; ctx.lineWidth = 1.5; ctx.beginPath(); line.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke();
        const m = Math.floor((t * .006) % n), p = line[m]; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(p[0], p[1], 4, 0, 6.283); ctx.fill();
        ctx.strokeStyle = `rgba(${tint},.5)`; ctx.beginPath(); ctx.arc(p[0], p[1], 10 + 4 * Math.sin(t * .004), 0, 6.283); ctx.stroke();
      };
    },

    field(cv, ctx) {
      const tint = hex2rgb(tintOf(cv)); const seeds = [];
      for (let i = 0; i < 50; i++) seeds.push({ x: rnd(.3, 1), y: Math.random(), v: rnd(.00002, .00008), s: rnd(1, 2.4) });
      return (t, w, h) => {
        const rows = 15, hor = h * .42, x0 = w * (w < 800 ? 0 : .32);
        for (let r = 0; r < rows; r++) {
          const k = r / (rows - 1), y0 = hor + (h - hor) * Math.pow(k, 1.7), amp = 6 + k * 34, fr = .006 - k * .0032;
          ctx.strokeStyle = `rgba(${tint},${.08 + k * .42})`; ctx.lineWidth = .8 + k * 1.1; ctx.beginPath();
          for (let x = x0; x <= w + 10; x += 14) { const y = y0 + Math.sin(x * fr + t * .0004 + r * .8) * amp * (.4 + (x - x0) / w * .8); x === x0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
          ctx.stroke();
        }
        seeds.forEach(s => { s.y -= s.v * 16; if (s.y < .05) { s.y = 1; s.x = rnd(.3, 1); } ctx.fillStyle = `rgba(${tint},${.2 + .6 * s.y})`; ctx.beginPath(); ctx.arc(s.x * w, s.y * h, s.s, 0, 6.283); ctx.fill(); });
      };
    },

    helix(cv, ctx) {
      const tint = hex2rgb(tintOf(cv));
      return (t, w, h) => {
        const cx = w * (w < 800 ? .5 : .72), n = 30, len = h * .86, top = h * .08, amp = Math.min(w, h) * .17, a = t * .0007;
        for (let i = 0; i < n; i++) {
          const k = i / (n - 1), y = top + k * len, ph = k * 9 + a, x1 = Math.sin(ph) * amp, x2 = -x1, z1 = Math.cos(ph), z2 = -z1;
          ctx.strokeStyle = `rgba(245,247,250,${.12 + .1 * Math.abs(z1)})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(cx + x1, y); ctx.lineTo(cx + x2, y); ctx.stroke();
          [[x1, z1, 1], [x2, z2, 0]].forEach(([x, z, g]) => { const al = .3 + .7 * (z + 1) / 2; ctx.fillStyle = g ? `rgba(${tint},${al})` : `rgba(196,164,107,${al})`; ctx.beginPath(); ctx.arc(cx + x, y, 2.5 + 3 * (z + 1) / 2, 0, 6.283); ctx.fill(); });
        }
      };
    },

    verticals(cv, ctx) {
      const cols = [[110, 168, 254], [196, 164, 107], [143, 191, 143], [92, 200, 192]];
      const mesh = []; for (let i = 0; i < 46; i++) mesh.push({ x: Math.random(), y: Math.random(), vx: rnd(-1, 1) * 1e-5, vy: rnd(-1, 1) * 1e-5 });
      return (t, w, h, dt) => {
        const sec = cv.parentElement.getBoundingClientRect(), vis = clamp((innerHeight - sec.top) / (innerHeight * .8), 0, 1);
        mesh.forEach(p => { p.x = (p.x + p.vx * dt + 1) % 1; p.y = (p.y + p.vy * dt + 1) % 1; });
        for (let i = 0; i < mesh.length; i++) for (let j = i + 1; j < mesh.length; j++) { const a = mesh[i], b = mesh[j], d = Math.hypot((a.x - b.x) * w, (a.y - b.y) * h); if (d < 170) { ctx.strokeStyle = `rgba(245,247,250,${.07 * (1 - d / 170) * vis})`; ctx.beginPath(); ctx.moveTo(a.x * w, a.y * h); ctx.lineTo(b.x * w, b.y * h); ctx.stroke(); } }
        mesh.forEach(p => { ctx.fillStyle = `rgba(245,247,250,${.35 * vis})`; ctx.fillRect(p.x * w, p.y * h, 1.6, 1.6); });
        const cx = w * .5, cy = h * .2, pos = [[.12, .1], [.38, .06], [.64, .06], [.88, .1]];
        pos.forEach((p, i) => {
          const x = p[0] * w, y = p[1] * h, c = cols[i], k = clamp(vis * 1.6 - i * .2, 0, 1);
          ctx.strokeStyle = `rgba(${c},${.55 * k})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.quadraticCurveTo((cx + x) / 2, cy - 60, cx + (x - cx) * k, cy + (y - cy) * k); ctx.stroke();
          const u = ((t * .0004) + i * .25) % 1; ctx.fillStyle = `rgba(${c},${k})`; ctx.beginPath(); ctx.arc(cx + (x - cx) * u * k, cy + (y - cy) * u * k - Math.sin(u * Math.PI) * 30 * k, 2.4, 0, 6.283); ctx.fill();
          ctx.fillStyle = `rgba(${c},${k})`; ctx.beginPath(); ctx.arc(x, y, 5, 0, 6.283); ctx.fill();
          ctx.strokeStyle = `rgba(${c},${.4 * k})`; ctx.beginPath(); ctx.arc(x, y, 9 + 5 * Math.sin(t * .003 + i), 0, 6.283); ctx.stroke();
        });
        ctx.fillStyle = `rgba(196,164,107,${vis})`; ctx.beginPath(); ctx.arc(cx, cy, 6, 0, 6.283); ctx.fill();
      };
    }
  };

  $$('canvas.fx').forEach(cv => {
    const kind = cv.dataset.motif || 'globe', make = motifs[kind];
    if (!make) return;
    const ctx = cv.getContext('2d');
    let w = 0, h = 0, draw, vis = true, last = 0, raf = 0;
    const size = () => {
      const dpr = Math.min(devicePixelRatio || 1, small() ? 1.5 : 2), r = cv.getBoundingClientRect();
      w = r.width; h = r.height; cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); draw = make(cv, ctx);
    };
    const frame = t => {
      raf = 0; const dt = Math.min(48, t - last || 16); last = t;
      ctx.clearRect(0, 0, w, h); draw(t, w, h, dt);
      if (!reduce && vis) raf = requestAnimationFrame(frame);
    };
    const kick = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } };
    size();
    new ResizeObserver(() => { size(); if (reduce) frame(4000); }).observe(cv);
    new IntersectionObserver(es => { vis = es[0].isIntersecting; if (vis) kick(); }).observe(cv);
    if (reduce) frame(4000); else kick();
  });

  /* ---------- industry accordion ---------- */
  const acc = $('.acc');
  if (acc) {
    const items = $$('.acc__item', acc);
    const open = it => items.forEach(x => { const on = x === it; x.classList.toggle('on', on); $('.acc__toggle', x).setAttribute('aria-expanded', on); });
    items.forEach(it => {
      $('.acc__toggle', it).addEventListener('click', () => open(it));
      $('.acc__toggle', it).addEventListener('focus', () => open(it));
      it.addEventListener('mouseenter', () => { if (matchMedia('(hover:hover) and (min-width:901px)').matches) open(it); });
    });
    open(items[0]);
  }

  /* ---------- process timeline ---------- */
  const tl = $('.tl');
  if (tl) {
    const steps = $$('.tl__steps button', tl), fill = $('.tl__fill', tl), panel = $('.tl__panel', tl);
    const pick = i => {
      steps.forEach((s, k) => { s.setAttribute('aria-selected', k === i); s.classList.toggle('past', k < i); s.tabIndex = k === i ? 0 : -1; });
      const s = steps[i]; $('b', panel).textContent = String(i + 1).padStart(2, '0'); $('h3', panel).textContent = s.dataset.title; $('p', panel).textContent = s.dataset.text;
      const vert = getComputedStyle(tl.querySelector('.tl__steps')).gridTemplateColumns.split(' ').length === 1;
      const pct = ((i + .5) / steps.length) * 100;
      if (vert) { fill.style.width = ''; fill.style.height = ((steps[i].offsetTop + 20) / tl.querySelector('.tl__steps').offsetHeight * 100) + '%'; }
      else { fill.style.height = ''; fill.style.width = (i / (steps.length - 1) * (100 - 100 / steps.length) + 0) + '%'; fill.style.width = `calc(${(i / (steps.length - 1)) * 100}% - ${(i / (steps.length - 1)) * 40}px + 20px)`; }
    };
    steps.forEach((s, i) => {
      s.addEventListener('click', () => pick(i));
      s.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (d) { e.preventDefault(); const n = clamp(i + d, 0, steps.length - 1); pick(n); steps[n].focus(); } });
    });
    pick(0);
    addEventListener('resize', () => pick(steps.findIndex(s => s.getAttribute('aria-selected') === 'true')));
  }

  /* ---------- specialization explorer (tabs) ---------- */
  $$('.explorer').forEach(ex => {
    const tabs = $$('[role=tab]', ex), panel = $('[role=tabpanel]', ex);
    const pick = i => {
      tabs.forEach((t, k) => { t.setAttribute('aria-selected', k === i); t.tabIndex = k === i ? 0 : -1; });
      const t = tabs[i]; panel.setAttribute('aria-labelledby', t.id);
      $('h3', panel).textContent = t.dataset.name; $('.pn', panel).textContent = String(i + 1).padStart(2, '0');
      const ul = $('.roles', panel); ul.innerHTML = ''; t.dataset.roles.split('|').forEach(r => { const li = document.createElement('li'); li.textContent = r; ul.appendChild(li); });
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => pick(i));
      t.addEventListener('keydown', e => { const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); const n = (i + d + tabs.length) % tabs.length; pick(n); tabs[n].focus(); } });
    });
    pick(0);
  });

  /* ---------- forms ---------- */
  const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, PHONE = /^[+\d][\d\s().-]{6,}$/;
  $$('form[data-form]').forEach(form => {
    const status = $('.status', form), submit = $('button[type=submit]', form), born = Date.now();
    if (C.TURNSTILE_SITEKEY) {
      const d = document.createElement('div'); d.className = 'cf-turnstile full'; d.dataset.sitekey = C.TURNSTILE_SITEKEY; submit.parentElement.insertBefore(d, submit);
      const s = document.createElement('script'); s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js'; s.async = true; document.head.appendChild(s);
    }
    const setErr = (el, msg) => {
      const e = $('#' + el.id + '-err'); if (!e) return;
      e.textContent = msg || ''; if (msg) { el.setAttribute('aria-invalid', 'true'); el.setAttribute('aria-describedby', e.id); } else { el.removeAttribute('aria-invalid'); el.removeAttribute('aria-describedby'); }
    };
    const check = el => {
      const v = (el.type === 'checkbox' ? el.checked : el.value.trim()), label = (el.dataset.label || 'This field');
      if (el.required && !v) return el.type === 'checkbox' ? 'Please confirm your consent to continue.' : (el.tagName === 'SELECT' ? `Please choose an option for ${label.toLowerCase()}.` : `${label} is required.`);
      if (!v) return '';
      if (el.type === 'email' && !EMAIL.test(v)) return 'Enter a valid email address, for example name@company.com.';
      if (el.type === 'tel' && !PHONE.test(v)) return 'Enter a valid phone number, digits only with an optional + and spaces.';
      if (el.type === 'url') { try { const u = new URL(v); if (!/^https?:$/.test(u.protocol)) throw 0; } catch (e) { return 'Enter a full link starting with https://.'; } }
      if (el.type === 'file' && el.files[0]) { const f = el.files[0]; if (!/\.(pdf|docx?|rtf)$/i.test(f.name)) return 'Upload a PDF, DOC or DOCX file.'; if (f.size > 5 * 1048576) return 'The file is larger than 5 MB. Upload a smaller version.'; }
      if (el.minLength > 0 && v.length < el.minLength) return `${label} needs at least ${el.minLength} characters.`;
      return '';
    };
    const fields = $$('input:not([type=hidden]):not(.hp input),select,textarea', form).filter(el => el.id && !el.closest('.hp'));
    fields.forEach(el => { el.addEventListener('blur', () => setErr(el, check(el))); el.addEventListener('input', () => { if (el.getAttribute('aria-invalid')) setErr(el, check(el)); }); });
    const say = (kind, msg) => { status.className = 'status full ' + kind; status.textContent = msg; status.focus(); };
    form.addEventListener('submit', async e => {
      e.preventDefault(); status.className = 'status full'; status.textContent = '';
      let first = null; fields.forEach(el => { const m = check(el); setErr(el, m); if (m && !first) first = el; });
      if (first) { say('bad', 'Please fix the highlighted fields and send again.'); first.focus(); return; }
      if ($('.hp input', form).value || Date.now() - born < 2500) { say('bad', 'We could not verify this submission. Please wait a moment and try again.'); return; }
      if (C.DEMO_MODE) { form.reset(); say('ok', (form.dataset.success || 'Thank you.') + ' (Demo mode: this form is a preview and nothing was actually sent.)'); return; }
      const ep = C.FORM_ENDPOINT;
      if (!ep || !/^https:\/\//i.test(ep)) { say('bad', 'Your message has not been sent. This form is not yet connected to a receiving inbox, so nothing was delivered.' + (C.CONTACT_EMAIL ? ` Please email ${C.CONTACT_EMAIL} instead.` : ' Please try again once the company contact details are confirmed.')); return; }
      submit.disabled = true; const label = submit.textContent; submit.textContent = 'Sending…';
      try {
        const fd = new FormData(form); fd.append('_form', form.dataset.form); fd.append('_page', location.pathname);
        const res = await fetch(ep, { method: 'POST', body: fd, headers: { Accept: 'application/json' } });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        form.reset(); say('ok', form.dataset.success || 'Thank you. Your message has been received.');
      } catch (err) {
        say('bad', 'Your message could not be sent. Check your connection and try again' + (C.CONTACT_EMAIL ? `, or email ${C.CONTACT_EMAIL}.` : '.'));
      } finally { submit.disabled = false; submit.textContent = label; }
    });
  });
  $$('select[data-prefill]').forEach(s => { const q = new URLSearchParams(location.search).get('industry'); if (q) [...s.options].forEach(o => { if (o.value === q) s.value = q; }); });

  /* ---------- go ---------- */
  startReveals(); onFrame();
})();
