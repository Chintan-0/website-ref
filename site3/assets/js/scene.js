/* MERITVERSE scene renderer.
   A small, dependency-free 3D engine on a 2D canvas: groups of lines, filled faces and points,
   rotated and perspective-projected each frame. Falls back to a still frame under reduced motion.
   Exposes window.MeritScene.mount(canvas, kind, opts). */
(function () {
  'use strict';
  const TAU = Math.PI * 2;
  const COL = { tech: '#315CFF', violet: '#7955F5', pro: '#FF8752', agri: '#19A878', bio: '#31C8C4', ink: '#17243B', navy: '#0A192F', gold: '#C4A46B' };
  const cache = {};
  function rgba(hex, a) {
    const k = hex + a; if (cache[k]) return cache[k];
    const n = parseInt(hex.slice(1), 16);
    return (cache[k] = `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`);
  }
  function rng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };

  class G {
    constructor(pos = [0, 0, 0]) { this.l = []; this.p = []; this.f = []; this.pos = pos; this.spin = 0; this.ph = 0; this.s = 1; }
    line(a, b, c, al = 0.5, w = 1) { this.l.push({ a, b, c, al, w }); return this; }
    pt(a, r, c, al = 1) { this.p.push({ a, r, c, al }); return this; }
    poly(pts, c, al = 0.14, st = 0.5) { this.f.push({ pts, c, al, st }); return this; }
    loop(pts, c, al, w) { for (let i = 0; i < pts.length; i++) this.line(pts[i], pts[(i + 1) % pts.length], c, al, w); return this; }
    box(cx, cy, cz, w, h, d, c, al = 0.1) {
      const x0 = cx - w / 2, x1 = cx + w / 2, y0 = cy, y1 = cy + h, z0 = cz - d / 2, z1 = cz + d / 2;
      const v = [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]];
      const F = [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]];
      F.forEach((f, i) => this.poly(f.map((k) => v[k]), c, i === 1 ? al * 2 : al, 0.55));
      return this;
    }
    hex(cx, cy, cz, r, h, c, al = 0.2) {
      const top = [], bot = [];
      for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU; top.push([cx + Math.cos(a) * r, cy, cz + Math.sin(a) * r]); bot.push([cx + Math.cos(a) * r * 0.55, cy - h, cz + Math.sin(a) * r * 0.55]); }
      for (let i = 0; i < 6; i++) this.poly([top[i], top[(i + 1) % 6], bot[(i + 1) % 6], bot[i]], c, al * 0.8, 0.5);
      this.poly(top, c, al * 1.6, 0.9);
      return this;
    }
  }

  function sphere(g, n, r, colors, al = 0.9, size = 1.6) {
    for (let i = 0; i < n; i++) {
      const y = 1 - (i / (n - 1)) * 2, rr = Math.sqrt(1 - y * y), th = i * 2.399963;
      const p = [Math.cos(th) * rr * r, y * r, Math.sin(th) * rr * r];
      g.pt(p, size, colors[i % colors.length], al);
    }
  }
  function circle(r, n, y = 0, tiltX = 0, tiltZ = 0) {
    const pts = [];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * TAU; let x = Math.cos(a) * r, yy = y, z = Math.sin(a) * r;
      let y2 = yy * Math.cos(tiltX) - z * Math.sin(tiltX), z2 = yy * Math.sin(tiltX) + z * Math.cos(tiltX);
      let x2 = x * Math.cos(tiltZ) - y2 * Math.sin(tiltZ), y3 = x * Math.sin(tiltZ) + y2 * Math.cos(tiltZ);
      pts.push([x2, y3, z2]);
    }
    return pts;
  }
  const bez = (a, b, c, t) => { const u = 1 - t; return [u * u * a[0] + 2 * u * t * b[0] + t * t * c[0], u * u * a[1] + 2 * u * t * b[1] + t * t * c[1], u * u * a[2] + 2 * u * t * b[2] + t * t * c[2]]; };

  /* ---------- themed island/world content ---------- */
  function techObj(g, c) {
    g.box(0, 0, 0, 0.5, 0.5, 0.5, c, 0.1).box(0.45, 0, 0.2, 0.32, 0.9, 0.32, COL.violet, 0.1).box(-0.4, 0, -0.2, 0.28, 0.3, 0.28, c, 0.1);
    for (let i = 0; i < 4; i++) g.line([-0.7, 0.05 + i * 0.05, 0.5], [0.8, 0.05 + i * 0.05, 0.5], c, 0.3, 1);
  }
  function proObj(g, c) {
    [[-0.45, 0.9, -0.1], [-0.05, 1.5, 0.05], [0.35, 1.1, -0.1], [0.05, 0.7, 0.4]].forEach(([x, h, z]) => g.box(x, 0, z, 0.32, h, 0.32, c, 0.1));
    g.line([-0.45, 0.9, -0.1], [-0.05, 1.5, 0.05], '#ffffff', 0.5, 1.2);
  }
  function agriObj(g, c) {
    for (let k = 0; k < 3; k++) { g.loop(circle(0.55 - k * 0.14, 20, k * 0.14), c, 0.5, 1); }
    [[-0.5, 0.2], [0.45, -0.3], [0.2, 0.55], [-0.2, -0.5]].forEach(([x, z]) => { g.line([x, 0, z], [x, 0.38, z], c, 0.8, 1.4); g.pt([x, 0.5, z], 5, c, 0.85); });
  }
  function bioObj(g, c) {
    for (let i = 0; i < 24; i++) {
      const y = i * 0.07, a = i * 0.5;
      const A = [Math.cos(a) * 0.3, y, Math.sin(a) * 0.3], B = [Math.cos(a + Math.PI) * 0.3, y, Math.sin(a + Math.PI) * 0.3];
      g.pt(A, 2.4, c, 0.95).pt(B, 2.4, COL.violet, 0.9);
      if (i % 2 === 0) g.line(A, B, c, 0.4, 1);
    }
  }
  const OBJ = { tech: techObj, pro: proObj, agri: agriObj, bio: bioObj };

  /* ---------- scene builders ---------- */
  function buildUniverse(low) {
    const S = { groups: [], paths: [], particles: [], islands: [], kind: 'universe' };
    const core = new G(); core.spin = 0.12;
    sphere(core, low ? 70 : 110, 0.9, [COL.tech, COL.violet, COL.pro, COL.agri, COL.bio], 0.95, 1.8);
    core.loop(circle(1.25, 64, 0, 0.5, 0), COL.tech, 0.7, 1.4).loop(circle(1.5, 64, 0, -0.9, 0.4), COL.violet, 0.6, 1.2).loop(circle(1.8, 64, 0, 0.2, 1.1), COL.pro, 0.5, 1.1);
    core.hex(0, -1.5, 0, 0.9, 0.18, COL.violet, 0.12);
    S.groups.push(core); S.core = core;
    const keys = ['tech', 'pro', 'agri', 'bio'], names = ['Technology', 'Professional', 'Agriculture', 'Biomedical'];
    keys.forEach((k, i) => {
      const g = new G(); g.spin = 0.25 + i * 0.03; g.ph = i; g.s = 0.72;
      g.hex(0, -0.1, 0, 0.9, 0.22, COL[k], 0.18);
      const o = new G(); OBJ[k](o, COL[k]); // build into the island group, lifted above the platform
      o.l.forEach((x) => g.l.push(x)); o.p.forEach((x) => g.p.push(x)); o.f.forEach((x) => g.f.push(x));
      S.groups.push(g); S.islands.push({ g, k, name: names[i], base: (i / 4) * TAU + 0.6 });
    });
    const r = rng(7), n = low ? 60 : 150;
    for (let i = 0; i < n; i++) S.particles.push({ p: [(r() - 0.5) * 16, (r() - 0.5) * 9, (r() - 0.5) * 12], v: 0.05 + r() * 0.12, c: [COL.tech, COL.violet, COL.pro, COL.agri, COL.bio][i % 5], s: 0.8 + r() * 1.6 });
    return S;
  }

  function buildWorld(kind, low) {
    const S = { groups: [], paths: [], particles: [], kind };
    const r = rng(kind.length * 31 + 5), c = COL[kind];
    const base = new G(); base.spin = 0.1; S.groups.push(base); S.base = base;
    const P = (a, b, cc, al) => S.paths.push({ a, b: b, c: cc, al });
    if (kind === 'tech') {
      base.hex(0, -1.2, 0, 2.6, 0.25, c, 0.1);
      for (let i = -4; i <= 4; i++) { base.line([i * 0.5, -1.2, -2], [i * 0.5, -1.2, 2], c, 0.25, 1); base.line([-2, -1.2, i * 0.5], [2, -1.2, i * 0.5], c, 0.25, 1); }
      const cubes = [];
      for (let i = 0; i < 9; i++) {
        const x = (r() - 0.5) * 4, z = (r() - 0.5) * 4, y = -0.6 + r() * 2.4, s = 0.3 + r() * 0.5;
        base.box(x, y, z, s, s, s, i % 3 === 0 ? COL.violet : c, 0.12); base.line([x, -1.2, z], [x, y, z], c, 0.3, 1);
        cubes.push([x, y + s / 2, z]);
      }
      for (let i = 0; i < cubes.length - 1; i++) { const a = cubes[i], b = cubes[i + 1]; P(a, [(a[0] + b[0]) / 2, Math.max(a[1], b[1]) + 0.7, (a[2] + b[2]) / 2], b, 1); }
    } else if (kind === 'pro') {
      base.hex(0, -1.2, 0, 2.7, 0.25, c, 0.12);
      const tops = [];
      for (let ix = -2; ix <= 2; ix++) for (let iz = -2; iz <= 2; iz++) {
        if ((ix + iz * 2 + 9) % 3 === 0) continue;
        const h = 0.6 + r() * 2.6; base.box(ix * 0.75, -1.2, iz * 0.75, 0.5, h, 0.5, (ix + iz) % 2 ? c : COL.violet, 0.09);
        tops.push([ix * 0.75, -1.2 + h, iz * 0.75]);
      }
      for (let i = 0; i < 9; i++) { const a = tops[Math.floor(r() * tops.length)], b = tops[Math.floor(r() * tops.length)]; if (a !== b) P(a, [(a[0] + b[0]) / 2, Math.max(a[1], b[1]) + 0.9, (a[2] + b[2]) / 2], b, 1); }
    } else if (kind === 'agri') {
      for (let k = 0; k < 4; k++) { base.loop(circle(2.6 - k * 0.55, 48, -1 + k * 0.45), c, 0.55, 1.4); base.hex(0, -1 + k * 0.45, 0, 2.6 - k * 0.55, 0.12, c, 0.1); }
      for (let row = -3; row <= 3; row++) for (let i = 0; i < 12; i++) base.pt([row * 0.32, -0.95, -1.6 + i * 0.28], 2.2, i % 3 ? c : COL.pro, 0.9);
      for (let i = 0; i < 10; i++) { const a = r() * TAU, d = 1.2 + r() * 1.2, x = Math.cos(a) * d, z = Math.sin(a) * d; base.line([x, -0.95, z], [x, -0.4, z], c, 0.9, 1.6); base.pt([x, -0.3, z], 6, c, 0.85); }
      P([-2.4, -0.9, 1.2], [0, 1.6, -1.4], [2.4, -0.4, 1.0], 1); P([-2, 0.4, -1.8], [0.4, 2.2, 0.5], [2.2, 0.8, -1.4], 1);
    } else {
      for (let i = 0; i < (low ? 36 : 56); i++) {
        const y = -2 + i * 0.075 * (56 / (low ? 36 : 56)) * 1, a = i * 0.34, rr = 0.85;
        const A = [Math.cos(a) * rr, y, Math.sin(a) * rr], B = [Math.cos(a + Math.PI) * rr, y, Math.sin(a + Math.PI) * rr];
        base.pt(A, 4, c, 0.95).pt(B, 4, COL.violet, 0.95); if (i % 2 === 0) base.line(A, B, '#17243B', 0.35, 1.2);
        if (i > 0) { const a0 = (i - 1) * 0.34, y0 = y - 0.075 * (56 / (low ? 36 : 56)); base.line([Math.cos(a0) * rr, y0, Math.sin(a0) * rr], A, c, 0.5, 1.4); base.line([Math.cos(a0 + Math.PI) * rr, y0, Math.sin(a0 + Math.PI) * rr], B, COL.violet, 0.5, 1.4); }
      }
      for (let m = 0; m < 6; m++) {
        const g = new G([(r() - 0.5) * 5.4, (r() - 0.5) * 3.4, (r() - 0.5) * 4]); g.spin = 0.3; g.ph = m;
        const cl = [c, COL.violet, COL.tech][m % 3]; const pts = [];
        for (let k = 0; k < 5; k++) { const p = [(r() - 0.5) * 0.9, (r() - 0.5) * 0.9, (r() - 0.5) * 0.9]; pts.push(p); g.pt(p, 5 + r() * 4, cl, 0.85); }
        for (let k = 1; k < pts.length; k++) g.line(pts[0], pts[k], cl, 0.5, 1.2);
        S.groups.push(g);
      }
    }
    const n = low ? 30 : 70;
    for (let i = 0; i < n; i++) S.particles.push({ p: [(r() - 0.5) * 9, (r() - 0.5) * 6, (r() - 0.5) * 7], v: 0.05 + r() * 0.1, c: i % 4 ? c : COL.violet, s: 0.8 + r() * 1.4 });
    return S;
  }

  /* ---------- renderer ---------- */
  function mount(canvas, kind, opts = {}) {
    const ctx = canvas.getContext('2d');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const low = (navigator.hardwareConcurrency || 4) <= 4 || innerWidth < 800;
    const isUni = kind === 'universe' || kind === 'universe-lite';
    const S = isUni ? buildUniverse(low) : buildWorld(kind, low);
    const lite = kind === 'universe-lite';
    const st = { yaw: 0.4, pitch: -0.28, mx: 0, my: 0, tx: 0, ty: 0, prog: 0, visible: true, t0: performance.now(), w: 0, h: 0, dpr: 1 };
    const api = { setProgress(p) { st.prog = p; if (reduce) draw(0); } };

    function size() {
      const r = canvas.getBoundingClientRect(); st.dpr = Math.min(devicePixelRatio || 1, low ? 1.5 : 2);
      st.w = r.width; st.h = r.height; canvas.width = Math.max(1, Math.round(r.width * st.dpr)); canvas.height = Math.max(1, Math.round(r.height * st.dpr));
    }
    function view(t) {
      const wide = st.w > 820;
      const zoom = smooth(0, 0.5, st.prog), sep = smooth(0.35, 1, st.prog);
      let dist, cxf = 0.5, cyf = 0.5, R;
      if (isUni) {
        dist = lite ? 9.5 : lerp(12.5, 9.4, zoom); R = lite ? 3 : lerp(2.9, 4.1, sep);
        if (!lite) { cxf = wide ? lerp(0.66, 0.5, sep) : 0.5; cyf = wide ? 0.52 : lerp(0.68, 0.55, sep); }
        else { cxf = wide ? 0.72 : 0.5; cyf = wide ? 0.5 : 0.62; }
      } else { dist = 9; R = 0; if (wide) { cxf = 0.74; } else { cxf = 0.5; cyf = 0.78; } }
      const spinY = t * 0.12;
      return { dist, R, cxf, cyf, sep, zoom, yaw: st.yaw + spinY * (isUni ? 0.5 : 1) + st.mx * 0.45 + (isUni && !lite ? st.prog * 1.4 : 0), pitch: st.pitch + st.my * 0.25 };
    }
    function xf(v, g, t, cam, F, cx, cy) {
      // model: scale, spin Y, translate; camera: yaw Y, pitch X, push back; project
      let x = v[0] * g.s, y = v[1] * g.s, z = v[2] * g.s;
      const a = g.ph + t * g.spin, ca = Math.cos(a), sa = Math.sin(a);
      let X = x * ca + z * sa, Z = -x * sa + z * ca, Y = y;
      X += g.pos[0]; Y += g.pos[1]; Z += g.pos[2];
      const cyw = Math.cos(cam.yaw), syw = Math.sin(cam.yaw);
      let X2 = X * cyw + Z * syw, Z2 = -X * syw + Z * cyw;
      const cp = Math.cos(cam.pitch), sp = Math.sin(cam.pitch);
      let Y2 = Y * cp - Z2 * sp, Z3 = Y * sp + Z2 * cp;
      Z3 += cam.dist;
      const s = F / Math.max(0.5, Z3);
      return [cx + X2 * s, cy - Y2 * s, Z3, s];
    }
    const ID = new G();
    function draw(t) {
      const { w, h } = st;
      ctx.setTransform(st.dpr, 0, 0, st.dpr, 0, 0); ctx.clearRect(0, 0, w, h);
      const cam = view(t); const F = Math.min(w, h) * (isUni && !lite ? 1.3 : 0.95) * (isUni && w > 820 && !lite ? 1.0 : 1);
      const cx = w * cam.cxf, cy = h * cam.cyf; const FF = (isUni && !lite && w <= 820) ? w * 1.75 : F;
      if (isUni) {
        S.islands.forEach((is, i) => {
          const a = is.base + t * 0.16 * (lite ? 0.6 : 1), R = cam.R;
          is.g.pos = [Math.cos(a) * R, Math.sin(t * 0.7 + i * 1.7) * 0.22 + (i % 2 ? 0.5 : -0.4), Math.sin(a) * R * 0.78];
        });
      }
      const polys = [], pts = [];
      const draws = (g) => {
        for (const f of g.f) { let zs = 0; const pp = f.pts.map((v) => { const q = xf(v, g, t, cam, FF, cx, cy); zs += q[2]; return q; }); polys.push({ z: zs / pp.length, pp, f }); }
        for (const l of g.l) { const a = xf(l.a, g, t, cam, FF, cx, cy), b = xf(l.b, g, t, cam, FF, cx, cy); ctx.strokeStyle = rgba(l.c, l.al); ctx.lineWidth = l.w; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
        for (const p of g.p) { const q = xf(p.a, g, t, cam, FF, cx, cy); pts.push({ z: q[2], x: q[0], y: q[1], r: p.r * q[3] / 120 * 1.6, c: p.c, al: p.al }); }
      };
      // far particles first (cheap background)
      for (const pa of S.particles) {
        const yy = ((pa.p[1] + t * pa.v + 5) % 10) - 5; ID.pos = [0, 0, 0]; ID.spin = 0; ID.ph = 0;
        const q = xf([pa.p[0], yy, pa.p[2]], ID, t, cam, FF, cx, cy); pts.push({ z: q[2] + 4, x: q[0], y: q[1], r: pa.s * q[3] / 120 * 1.3, c: pa.c, al: 0.55 });
      }
      // paths
      const dyn = new G(); const pathList = [];
      if (isUni) {
        const c0 = [0, 0, 0];
        S.islands.forEach((is, i) => {
          const p1 = is.g.pos, nx = S.islands[(i + 1) % 4].g.pos;
          pathList.push({ a: c0, b: [p1[0] * 0.5, p1[1] + 1.1, p1[2] * 0.5], c: p1, col: COL[is.k], al: 0.55 });
          pathList.push({ a: p1, b: [(p1[0] + nx[0]) / 2 * 1.15, Math.max(p1[1], nx[1]) + 0.9, (p1[2] + nx[2]) / 2 * 1.15], c: nx, col: COL.violet, al: 0.35 });
        });
      } else S.paths.forEach((p) => pathList.push({ a: p.a, b: p.b, c: p.c, col: c0col(), al: 0.5 }));
      function c0col() { return COL[kind] || COL.violet; }
      pathList.forEach((pa, i) => {
        let prev = pa.a;
        for (let k = 1; k <= 22; k++) { const q = bez(pa.a, pa.b, pa.c, k / 22); dyn.line(prev, q, pa.col, pa.al, 1.4); prev = q; }
        const tt = (t * 0.22 + i * 0.19) % 1; dyn.pt(bez(pa.a, pa.b, pa.c, tt), 7, '#ffffff', 1).pt(bez(pa.a, pa.b, pa.c, tt), 13, pa.col, 0.35);
      });
      ID.pos = [0, 0, 0]; ID.spin = 0; ID.ph = 0;
      draws(dyn);
      S.groups.forEach(draws);
      polys.sort((a, b) => b.z - a.z);
      for (const o of polys) {
        ctx.beginPath(); o.pp.forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]))); ctx.closePath();
        ctx.fillStyle = rgba(o.f.c, o.f.al); ctx.fill(); ctx.strokeStyle = rgba(o.f.c, Math.min(1, o.f.st)); ctx.lineWidth = 1; ctx.stroke();
      }
      pts.sort((a, b) => b.z - a.z);
      for (const p of pts) {
        const r = Math.max(0.8, p.r);
        if (r > 3) { ctx.fillStyle = rgba(p.c, p.al * 0.16); ctx.beginPath(); ctx.arc(p.x, p.y, r * 2.2, 0, TAU); ctx.fill(); }
        ctx.fillStyle = rgba(p.c, p.al); ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, TAU); ctx.fill();
      }
      if (isUni && !lite && w > 560) {
        ctx.font = '700 12px "Plus Jakarta Sans", system-ui, sans-serif'; ctx.textAlign = 'center';
        S.islands.forEach((is) => {
          const q = xf([0, 1.5, 0], is.g, 0, cam, F, cx, cy); const g2 = is.g;
          const q2 = xf([0, 0, 0], { pos: g2.pos, spin: 0, ph: 0, s: 1 }, 0, cam, F, cx, cy);
          const lbl = is.name.toUpperCase(); const wd = ctx.measureText(lbl).width + 18;
          const x = q2[0], y = q2[1] - 62 * q2[3] / 120 * 1.2 - 14;
          ctx.fillStyle = 'rgba(255,255,255,.92)'; ctx.beginPath(); ctx.roundRect(x - wd / 2, y - 12, wd, 22, 11); ctx.fill();
          ctx.fillStyle = COL[is.k]; ctx.fillText(lbl, x, y + 3);
        });
      }
    }

    let raf = 0, running = false;
    function loop(now) { if (!running) return; draw((now - st.t0) / 1000); raf = requestAnimationFrame(loop); }
    function start() { if (running || reduce) return; running = true; raf = requestAnimationFrame(loop); }
    function stop() { running = false; cancelAnimationFrame(raf); }
    size();
    new ResizeObserver(() => { size(); if (!running) draw((performance.now() - st.t0) / 1000); }).observe(canvas);
    new IntersectionObserver((e) => { st.visible = e[0].isIntersecting; st.visible ? start() : stop(); }, { rootMargin: '80px' }).observe(canvas);
    document.addEventListener('visibilitychange', () => (document.hidden ? stop() : st.visible && start()));
    // cursor / touch response
    const target = canvas.closest('section, .stage') || canvas;
    const move = (e) => { const r = target.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height; st.tx = x * 2 - 1; st.ty = y * 2 - 1; };
    target.addEventListener('pointermove', move, { passive: true });
    target.addEventListener('pointerleave', () => { st.tx = 0; st.ty = 0; });
    (function ease() { st.mx += (st.tx - st.mx) * 0.06; st.my += (st.ty - st.my) * 0.06; requestAnimationFrame(ease); })();
    draw(1.2);
    start();
    return api;
  }
  window.MeritScene = { mount };
})();
