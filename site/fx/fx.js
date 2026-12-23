(() => {
  'use strict';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  const bar = document.createElement('div'); bar.className = 'fx-progress'; bar.setAttribute('aria-hidden', 'true'); document.body.appendChild(bar);
  const veil = document.createElement('div'); veil.className = 'fx-veil'; veil.setAttribute('aria-hidden', 'true'); document.body.appendChild(veil);
  addEventListener('pageshow', e => { if (e.persisted) veil.classList.remove('on'); });
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a || reduce || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button || (a.target && a.target !== '_self')) return;
    const u = new URL(a.href, location.href);
    if (u.origin !== location.origin || u.protocol === 'mailto:' || (u.pathname === location.pathname && u.hash) || a.hasAttribute('download')) return;
    e.preventDefault(); veil.classList.add('on'); setTimeout(() => { location.href = a.href; }, 430);
  });

  if (reduce) {
    const p = () => { const h = root.scrollHeight - innerHeight; bar.style.transform = `scaleX(${h > 0 ? clamp(scrollY / h, 0, 1) : 0})`; };
    addEventListener('scroll', p, { passive: true }); return;
  }
  root.classList.add('fx-on');

  let n = 0;
  const split = node => [...node.childNodes].forEach(c => {
    if (c.nodeType === 3) {
      const f = document.createDocumentFragment();
      c.textContent.split(/(\s+)/).forEach(p => {
        if (!p) return;
        if (/^\s+$/.test(p)) { f.appendChild(document.createTextNode(' ')); return; }
        const w = document.createElement('span'); w.className = 'fx-w'; w.setAttribute('aria-hidden', 'true');
        const i = document.createElement('span'); i.textContent = p; i.style.setProperty('--i', n++); w.appendChild(i); f.appendChild(w);
      });
      c.replaceWith(f);
    } else if (c.nodeType === 1 && c.tagName !== 'BR') split(c);
  });
  const heads = $$('main h1, main h2, footer h2');
  heads.forEach(h => { const label = h.textContent.trim().replace(/\s+/g, ' '); n = 0; split(h); h.setAttribute('aria-label', label); h.classList.add('fx-split'); });

  const rv = $$('main p, main .rows > li, main .btn-row, footer .closing__links, footer .closing__cta .btn, main dl > div').filter(el => !el.closest('.fx-split'));
  rv.forEach(el => el.classList.add('fx-rv'));
  const imgs = $$('main figure, main .frame, main .cover, main .hero__media').filter(el => el.querySelector('img'));
  imgs.forEach(el => el.classList.add('fx-img'));

  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('fx-in'); io.unobserve(e.target); } }), { threshold: .12, rootMargin: '0px 0px -5% 0px' });
  [...heads, ...rv, ...imgs].forEach(el => {
    if (el.closest('.hero')) setTimeout(() => el.classList.add('fx-in'), el.matches('h1') ? 150 : 450);
    else io.observe(el);
  });
  $$('main .rows').forEach(ul => $$(':scope > li', ul).forEach((li, i) => li.style.setProperty('--d', Math.min(i, 8) * 60 + 'ms')));

  const par = imgs.map(el => el.querySelector('img'));

  const hero = document.querySelector('.hero');
  if (hero && matchMedia('(min-width:720px)').matches) {
    const cv = document.createElement('canvas'); cv.className = 'fx-hero-canvas'; cv.setAttribute('aria-hidden', 'true'); hero.prepend(cv);
    const ctx = cv.getContext('2d'); let W = 0, H = 0, nodes = [], vis = true, raf = 0;
    const size = () => {
      const r = hero.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
      W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0);
      nodes = Array.from({ length: Math.round(W / 38) }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .22, vy: (Math.random() - .5) * .22 }));
    };
    const step = () => {
      raf = 0; ctx.clearRect(0, 0, W, H);
      nodes.forEach(p => { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1; });
      for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i], b = nodes[j], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 150) { ctx.strokeStyle = `rgba(196,164,107,${.28 * (1 - d / 150)})`; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
      }
      nodes.forEach(p => { ctx.fillStyle = 'rgba(196,164,107,.55)'; ctx.beginPath(); ctx.arc(p.x, p.y, 1.8, 0, 6.283); ctx.fill(); });
      if (vis) raf = requestAnimationFrame(step);
    };
    size(); addEventListener('resize', size);
    new IntersectionObserver(es => { vis = es[0].isIntersecting; if (vis && !raf) raf = requestAnimationFrame(step); }).observe(hero);
  }

  let tick = false;
  const frame = () => {
    tick = false;
    const h = root.scrollHeight - innerHeight; bar.style.transform = `scaleX(${h > 0 ? clamp(scrollY / h, 0, 1) : 0})`;
    const vh = innerHeight;
    par.forEach(img => {
      const box = img.parentElement.getBoundingClientRect(); if (box.bottom < -50 || box.top > vh + 50) return;
      const off = (box.top + box.height / 2 - vh / 2) * -.06; img.style.translate = `0 ${clamp(off, -26, 26).toFixed(1)}px`;
    });
  };
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(frame); } }, { passive: true });
  frame();
})();
