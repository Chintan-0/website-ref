import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame as useRaw, interpolate, Img, staticFile } from 'remotion';
import { useLF as useCurrentFrame, Off } from './lf.js';
import { C, jakarta, inter, ease, easeInOut, prog, rand } from './theme.js';
import { OV, W, H } from './timeline.js';

/* ---------- animated background: gradient, glow, particles, connection lines ---------- */
const N = 64;
const P = Array.from({ length: N }, (_, i) => ({ x: rand(i + 1) * W, y: rand(i + 77) * H, vx: (rand(i + 9) - 0.5) * 0.5, vy: (rand(i + 31) - 0.5) * 0.35, r: 1.2 + rand(i + 5) * 2.4, ph: rand(i + 13) * 6.28, teal: rand(i + 21) > 0.62 }));

export const Bg = ({ intensity = 1, hue = 0 }) => {
  const f = useCurrentFrame();
  const pts = P.map((p) => ({ ...p, X: (((p.x + p.vx * f * 2) % W) + W) % W, Y: (((p.y + p.vy * f * 2 + Math.sin(f / 40 + p.ph) * 14) % H) + H) % H }));
  const lines = [];
  for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
    const d = Math.hypot(pts[i].X - pts[j].X, pts[i].Y - pts[j].Y);
    if (d < 190) lines.push([i, j, 1 - d / 190]);
  }
  const gx = 960 + Math.sin(f / 90) * 360, gy = 480 + Math.cos(f / 110) * 200;
  return (
    <AbsoluteFill style={{ background: `radial-gradient(1400px 900px at ${gx}px ${gy}px, rgba(47,107,255,${0.22 * intensity}), transparent 60%), radial-gradient(1000px 700px at ${W - gx * 0.6}px ${H - gy * 0.5}px, rgba(25,211,197,${0.12 * intensity}), transparent 60%), linear-gradient(160deg, ${C.navy2}, ${C.navy} 60%)` }}>
      <svg width={W} height={H} style={{ position: 'absolute', inset: 0 }}>
        {lines.map(([i, j, o], k) => (
          <line key={k} x1={pts[i].X} y1={pts[i].Y} x2={pts[j].X} y2={pts[j].Y} stroke={C.blue2} strokeOpacity={o * 0.28 * intensity} strokeWidth="1" />
        ))}
        {pts.map((p, i) => (
          <circle key={i} cx={p.X} cy={p.Y} r={p.r * (1 + 0.25 * Math.sin(f / 18 + p.ph))} fill={p.teal ? C.teal : C.blue2} opacity={(0.45 + 0.35 * Math.sin(f / 25 + p.ph)) * intensity} />
        ))}
      </svg>
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse at center, transparent 55%, rgba(3,8,22,.55))' }} />
    </AbsoluteFill>
  );
};

/* ---------- scene wrapper with crossfade, soft scale and blur ---------- */
export const Scene = ({ from, dur, first, last, children }) => {
  const start = first ? from : from - OV;
  const len = dur + (first ? 0 : OV);
  return (
    <Sequence from={start} durationInFrames={len}>
      <SceneInner dur={len} first={first} last={last}>{children}</SceneInner>
    </Sequence>
  );
};
const SceneInner = ({ dur, first, last, children }) => {
  const f = useRaw();
  const fin = first ? 1 : interpolate(f, [0, OV + 4], [0, 1], { extrapolateRight: 'clamp', easing: ease });
  const fout = last ? 1 : interpolate(f, [dur - OV - 2, dur], [1, 0], { extrapolateLeft: 'clamp', easing: easeInOut });
  const sc = (first ? 1 : 0.97 + 0.03 * fin) * (last ? 1 : 1 + 0.03 * (1 - fout));
  return (
    <AbsoluteFill style={{ opacity: fin * fout, transform: `scale(${sc})`, filter: fout < 1 ? `blur(${(1 - fout) * 10}px)` : undefined }}>
      <Off.Provider value={first ? 0 : OV}>{children}</Off.Provider>
    </AbsoluteFill>
  );
};

/* ---------- caption (top of frame) ---------- */
export const Caption = ({ n, text, delay = 10 }) => {
  const f = useCurrentFrame();
  const words = text.split(' ');
  const lab = prog(f, delay - 4, 16);
  return (
    <div style={{ position: 'absolute', top: 54, left: 0, right: 0, textAlign: 'center', fontFamily: jakarta }}>
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12, color: C.teal, fontSize: 18, fontWeight: 700, letterSpacing: '.22em', textTransform: 'uppercase', opacity: lab, transform: `translateY(${(1 - lab) * 10}px)` }}>
        <span style={{ width: 36 * lab, height: 2, background: C.teal }} />{n}<span style={{ width: 36 * lab, height: 2, background: C.teal }} />
      </div>
      <div style={{ marginTop: 12, fontSize: 62, fontWeight: 800, color: C.white, letterSpacing: '-.025em', lineHeight: 1.05, textShadow: '0 8px 40px rgba(0,0,0,.45)' }}>
        {words.map((w, i) => {
          const p = prog(f, delay + i * 4, 18);
          return <span key={i} style={{ display: 'inline-block', marginRight: '.28em', opacity: p, transform: `translateY(${(1 - p) * 26}px)`, filter: `blur(${(1 - p) * 6}px)` }}>{w}</span>;
        })}
      </div>
    </div>
  );
};

export const Footnote = ({ text = 'Illustrative interface · sample data' }) => (
  <div style={{ position: 'absolute', bottom: 22, left: 0, right: 0, textAlign: 'center', fontFamily: inter, fontSize: 15, color: 'rgba(255,255,255,.5)', letterSpacing: '.04em' }}>{text}</div>
);

/* ---------- browser / app window ---------- */
export const Win = ({ x = 210, y = 200, w = 1500, h = 830, f0 = 0, children, title = 'Merit Group Inc.', dark = false }) => {
  const f = useCurrentFrame();
  const p = prog(f, f0, 34);
  const float = Math.sin(f / 34) * 5;
  return (
    <div style={{ position: 'absolute', left: x, top: y + (1 - p) * 90 + float, width: w, height: h, opacity: p, transform: `perspective(2200px) rotateX(${(1 - p) * 14}deg) scale(${0.94 + 0.06 * p})`, transformOrigin: '50% 100%', borderRadius: 22, overflow: 'hidden', background: dark ? C.navy2 : C.white, boxShadow: '0 60px 120px -30px rgba(0,0,0,.65), 0 0 0 1px rgba(255,255,255,.14), 0 0 120px rgba(47,107,255,.18)' }}>
      <div style={{ height: 52, background: dark ? '#0D2147' : '#EEF2F9', display: 'flex', alignItems: 'center', padding: '0 20px', gap: 10, borderBottom: `1px solid ${dark ? 'rgba(255,255,255,.08)' : C.line}` }}>
        {['#FF5F57', '#FEBC2E', '#28C840'].map((c) => <i key={c} style={{ width: 13, height: 13, borderRadius: '50%', background: c }} />)}
        <div style={{ flex: 1, margin: '0 60px', height: 30, borderRadius: 15, background: dark ? 'rgba(255,255,255,.07)' : '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, fontFamily: inter, fontSize: 14, color: C.mute, boxShadow: dark ? 'none' : `inset 0 0 0 1px ${C.line}` }}>
          <svg width="12" height="12" viewBox="0 0 12 12"><rect x="2" y="5.5" width="8" height="5.5" rx="1.2" fill={C.green} /><path d="M3.8 5.5V4a2.2 2.2 0 014.4 0v1.5" fill="none" stroke={C.green} strokeWidth="1.3" /></svg>
          {title}
        </div>
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 52, bottom: 0, overflow: 'hidden' }}>{children}</div>
    </div>
  );
};

/* ---------- cursor with click ripple ---------- */
export const Cursor = ({ pts, clicks = [], offset = { x: 210, y: 252 } }) => {
  const f = useCurrentFrame();
  const fr = pts.map((p) => p[0]);
  const x = interpolate(f, fr, pts.map((p) => p[1]), { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: easeInOut });
  const y = interpolate(f, fr, pts.map((p) => p[2]), { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: easeInOut });
  const vis = interpolate(f, [fr[0], fr[0] + 8], [0, 1], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' });
  const press = clicks.reduce((m, c) => Math.max(m, f >= c && f < c + 8 ? 1 - Math.abs(f - c - 3) / 5 : 0), 0);
  return (
    <div style={{ position: 'absolute', left: 0, top: 0, pointerEvents: 'none', opacity: vis }}>
      {clicks.map((c) => { const p = prog(f, c, 22); return p > 0 && p < 1 ? <i key={c} style={{ position: 'absolute', left: x + offset.x - 30 * p - 4, top: y + offset.y - 30 * p - 4, width: 60 * p, height: 60 * p, borderRadius: '50%', border: `3px solid ${C.blue2}`, opacity: 1 - p }} /> : null; })}
      <svg width="34" height="40" viewBox="0 0 34 40" style={{ position: 'absolute', left: x + offset.x - 3, top: y + offset.y - 2, transform: `scale(${1 - press * 0.14})`, filter: 'drop-shadow(0 6px 10px rgba(0,0,0,.45))' }}>
        <path d="M4 2l24 18-11 2.4 6.5 12.6-5 2.6L12 25l-8 8z" fill="#fff" stroke="#0B1B3A" strokeWidth="2.2" strokeLinejoin="round" />
      </svg>
    </div>
  );
};

/* ---------- small UI bits ---------- */
export const Avatar = ({ t, s = 40, c = C.blue }) => (
  <div style={{ width: s, height: s, borderRadius: '50%', background: `linear-gradient(135deg, ${c}, ${C.teal})`, color: '#fff', display: 'grid', placeItems: 'center', fontFamily: jakarta, fontWeight: 700, fontSize: s * 0.38, flex: 'none' }}>{t}</div>
);
export const Pill = ({ children, c = C.blue, bg, s = 14 }) => (
  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: `${s * 0.36}px ${s * 0.85}px`, borderRadius: 99, fontFamily: jakarta, fontWeight: 700, fontSize: s, color: c, background: bg || `${c}1A`, whiteSpace: 'nowrap' }}>{children}</span>
);
export const Btn = ({ children, bg = C.blue, color = '#fff', s = 16, style }) => (
  <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: `${s * 0.7}px ${s * 1.4}px`, borderRadius: 99, background: bg, color, fontFamily: jakarta, fontWeight: 700, fontSize: s, ...style }}>{children}</div>
);
export const Logo = ({ s = 36, color = C.ink, inc = true }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontFamily: jakarta, fontWeight: 800, fontSize: s * 0.52, color, whiteSpace: 'nowrap' }}>
    <Img src={staticFile(color === '#fff' ? 'logo-mark-light.png' : 'logo-mark.png')} style={{ height: s, width: 'auto' }} />Merit Group {inc && <span style={{ fontWeight: 500, opacity: 0.6 }}>Inc.</span>}
  </div>
);
export const Icon = ({ n, s = 20, c = 'currentColor' }) => {
  const d = {
    pin: 'M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0113 0c0 5.400-6.500 11-6.500 11zM12 12.200a2.200 2.200 0 100-4.400 2.200 2.200 0 000 4.400z',
    brief: 'M4 8h16v11H4zM9 8V5.500h6V8M4 13h16',
    check: 'M5 12.500l4.500 4.500L19 7.500',
    doc: 'M7 3h7l4 4v14H7zM14 3v4h4M9.500 12h5M9.500 16h5',
    cal: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',
    bell: 'M6 16V11a6 6 0 0112 0v5l1.500 2h-15zM10 20.500a2 2 0 004 0',
    mail: 'M3 6h18v12H3zM3 7l9 6.500L21 7',
    user: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4.500 21c.6-4 3.500-6.500 7.500-6.500s6.900 2.500 7.500 6.500',
    grid: 'M4 4h6.500v6.500H4zM13.500 4H20v6.500h-6.500zM4 13.500h6.500V20H4zM13.500 13.500H20V20h-6.500z',
    video: 'M3 7h12v10H3zM15 11l6-3.500v9L15 13z',
    search: 'M11 18a7 7 0 100-14 7 7 0 000 14zM20.500 20.500L16 16',
    upload: 'M12 16V5M7.500 9.500L12 5l4.500 4.500M4.500 19.500h15',
    lock: 'M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 017 0v3',
    arrow: 'M4 12h15M13 6l6 6-6 6',
    users: 'M9 11a3.500 3.500 0 100-7 3.500 3.500 0 000 7zM2.500 20c.5-3.500 3-5.500 6.500-5.500S15 16.500 15.500 20M16 5a3 3 0 010 6M18 14.500c2 .6 3.200 2.300 3.500 5.500',
    gear: 'M12 15a3 3 0 100-6 3 3 0 000 6zM19 12l2 1.200-1.600 2.800-2.300-.6a7 7 0 01-1.600.9L15 18.700h-3.200l-.5-2.400a7 7 0 01-1.600-.9l-2.300.6L5.800 13.200 7.800 12a7 7 0 010-1.800L5.800 9 7.400 6.200l2.300.6c.5-.4 1-.7 1.600-.9L11.800 3.500H15l.5 2.400c.6.2 1.100.5 1.600.9l2.300-.6L21 9l-2 1.200a7 7 0 010 1.800z',
  };
  return <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={d[n]} /></svg>;
};
