import React from 'react';
import { AbsoluteFill, interpolate, Img, staticFile } from 'remotion';
import { useLF as useCurrentFrame } from './lf.js';
import { C, jakarta, inter, ease, easeInOut, prog } from './theme.js';
import { EV } from './timeline.js';
import { Caption, Footnote, Win, Cursor, Avatar, Pill, Btn, Logo, Icon } from './common.jsx';

const lerp = (a, b, t) => a + (b - a) * t;
const STAGE_C = { Applied: '#5B6B88', Screening: C.amber, Interview: C.blue, Selected: C.green };

/* =============== SCENE 5 · ADMIN DASHBOARD =============== */
const CANDS = [
  ['Priya Nair', 'Java Developer', 'Toronto', 'Applied', 'PN', '#2F6BFF'],
  ['Marcus Tate', 'Agronomist', 'Sydney', 'Applied', 'MT', '#1FB67A'],
  ['Elena Rossi', 'Research Associate', 'Dubai', 'Applied', 'ER', '#19D3C5'],
  ['Jordan Lee', 'Financial Analyst', 'London', 'Screening', 'JL', '#F08A52'],
  ['Daniel Okafor', 'Java Developer', 'Toronto', 'Interview', 'DO', '#2F6BFF'],
  ['Sofia Marin', 'Agronomist', 'Sydney', 'Selected', 'SM', '#1FB67A'],
];
const COLS = ['Applied', 'Screening', 'Interview', 'Selected'];
const colLeft = (i) => 24 + i * 219 + 12;
const slotTop = (s) => 168 + s * 120;

const KCard = ({ c, left, top, lift = 0, sel, extra }) => (
  <div style={{ position: 'absolute', left, top, width: 205, height: 108, padding: '14px 16px', borderRadius: 16, background: '#fff', border: `2px solid ${sel ? C.blue : C.line}`, boxShadow: sel || lift ? `0 ${14 + lift * 20}px ${30 + lift * 30}px -14px rgba(47,107,255,.45)` : '0 6px 16px -10px rgba(11,27,58,.3)', transform: `scale(${1 + lift * 0.05})`, zIndex: lift > 0 ? 5 : sel ? 3 : 1 }}>
    <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
      <Avatar t={c[4]} s={36} c={c[5]} />
      <div style={{ minWidth: 0 }}>
        <div style={{ fontWeight: 800, fontSize: 16, whiteSpace: 'nowrap' }}>{c[0]}</div>
        <div style={{ fontFamily: inter, fontSize: 13, color: C.mute, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: 120 }}>{c[1]}</div>
      </div>
    </div>
    <div style={{ marginTop: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <span style={{ display: 'flex', gap: 5, alignItems: 'center', fontFamily: inter, fontSize: 13, color: C.mute }}><Icon n="pin" s={15} />{c[2]}</span>
      {extra}
    </div>
  </div>
);

export const AdminScene = () => {
  const f = useCurrentFrame();
  const E = EV.admin;
  const tableOp = 1 - prog(f, E.tab, 12);
  const boardOp = prog(f, E.tab + 2, 14);
  const autoP = prog(f, E.auto, 24, easeInOut);
  const moveP = prog(f, E.move, 26, easeInOut);
  const panelP = prog(f, E.selClick + 2, 24);
  const selected = f >= E.selClick;
  const menuP = prog(f, E.dropClick, 10) * (1 - prog(f, E.optClick + 2, 8));
  const status = f >= E.move ? 'Interview' : 'Screening';
  const toastP = prog(f, E.toast, 14) * (1 - prog(f, E.toast + 40, 12));
  const counts = [3 - (f >= E.auto ? 1 : 0), 1 + (f >= E.auto ? 1 : 0) - (f >= E.move ? 1 : 0), 1 + (f >= E.move ? 1 : 0), 1];
  const side = [['grid', 'Dashboard', 0], ['users', 'Candidates', 128], ['doc', 'Pipeline', 0], ['brief', 'Jobs', 12], ['cal', 'Interviews', 4], ['gear', 'Settings', 0]];
  const activeSide = f < E.tab + 6 ? 1 : 2;

  const pos = (i) => {
    if (i === 1) return { left: lerp(colLeft(0), colLeft(1), autoP), top: slotTop(1), lift: Math.sin(autoP * Math.PI) };
    if (i === 3) return { left: lerp(colLeft(1), colLeft(2), moveP), top: lerp(slotTop(0), slotTop(1), moveP), lift: Math.sin(moveP * Math.PI) };
    const base = [[0, 0], null, [0, 2], null, [2, 0], [3, 0]][i];
    return { left: colLeft(base[0]), top: slotTop(base[1]), lift: 0 };
  };

  const rows = CANDS.concat([['Amira Haddad', 'Data Engineer', 'Dubai', 'Applied', 'AH', '#5B8DFF'], ['Liam Becker', 'Lab Technician', 'London', 'Screening', 'LB', '#19D3C5']]);
  return (
    <AbsoluteFill>
      <Caption n="04 · Recruitment management" text="Complete Recruitment Management" />
      <Win f0={2} title="Merit Group Inc. · Recruiter workspace">
        <div style={{ position: 'absolute', inset: 0, display: 'flex', fontFamily: jakarta, background: C.paper, color: C.ink }}>
          <div style={{ width: 200, background: C.navy2, padding: '24px 14px', color: '#fff', flex: 'none' }}>
            <Logo s={32} color="#fff" inc={false} />
            <div style={{ marginTop: 30 }}>{side.map(([ic, t, n], i) => (
              <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 11, padding: '12px 12px', borderRadius: 12, marginBottom: 3, background: i === activeSide ? 'rgba(47,107,255,.38)' : 'transparent', fontWeight: 600, fontSize: 15, opacity: i === activeSide ? 1 : 0.68 }}>
                <Icon n={ic} s={19} />{t}{n > 0 && <span style={{ marginLeft: 'auto', fontSize: 12, padding: '2px 8px', borderRadius: 9, background: 'rgba(255,255,255,.14)' }}>{n}</span>}
              </div>))}
            </div>
          </div>
          <div style={{ flex: 1, position: 'relative' }}>
            <div style={{ position: 'absolute', left: 24, right: 24, top: 22, display: 'flex', alignItems: 'center', gap: 14 }}>
              <div style={{ flex: 1, fontSize: 30, fontWeight: 800, letterSpacing: '-.03em' }}>{boardOp > 0.5 ? 'Recruitment pipeline' : 'Candidate database'}</div>
              <div style={{ width: 250, height: 42, borderRadius: 21, background: '#fff', border: `1px solid ${C.line}`, display: 'flex', alignItems: 'center', gap: 8, padding: '0 16px', color: C.mute, fontFamily: inter, fontSize: 15 }}><Icon n="search" s={18} />Search candidates</div>
              <Pill c={C.blue} s={15}>All open roles</Pill>
              <Btn s={14}>+ Add candidate</Btn>
            </div>
            {/* database table */}
            <div style={{ position: 'absolute', left: 24, top: 90, width: 1240, opacity: tableOp, display: tableOp <= 0 ? 'none' : 'block' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '2.1fr 1.7fr 1.2fr 1.2fr 1fr', padding: '0 20px 10px', fontSize: 13, fontWeight: 700, color: C.mute, letterSpacing: '.08em' }}>{['CANDIDATE', 'ROLE', 'LOCATION', 'STAGE', 'RESUME'].map((h) => <div key={h}>{h}</div>)}</div>
              {rows.map((c, i) => { const p = prog(f, 4 + i * 3, 14); return (
                <div key={c[0]} style={{ display: 'grid', gridTemplateColumns: '2.1fr 1.7fr 1.2fr 1.2fr 1fr', alignItems: 'center', height: 70, padding: '0 20px', marginBottom: 8, borderRadius: 14, background: '#fff', border: `1px solid ${C.line}`, opacity: p, transform: `translateY(${(1 - p) * 16}px)`, fontSize: 17, fontWeight: 600 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}><Avatar t={c[4]} s={38} c={c[5]} />{c[0]}</div>
                  <div style={{ fontFamily: inter, fontWeight: 500, color: C.mute }}>{c[1]}</div>
                  <div style={{ fontFamily: inter, fontWeight: 500, color: C.mute }}>{c[2]}</div>
                  <div><Pill c={STAGE_C[c[3]]} s={13}>{c[3]}</Pill></div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: C.blue, fontSize: 15 }}><Icon n="doc" s={19} />View</div>
                </div>); })}
            </div>
            {/* kanban */}
            <div style={{ position: 'absolute', inset: 0, opacity: boardOp, display: boardOp <= 0 ? 'none' : 'block' }}>
              {COLS.map((c, i) => (
                <div key={c}>
                  <div style={{ position: 'absolute', left: colLeft(i), top: 94, width: 205, display: 'flex', alignItems: 'center', gap: 8, fontSize: 15, fontWeight: 800 }}>
                    <i style={{ width: 10, height: 10, borderRadius: '50%', background: STAGE_C[c] }} />{c}<span style={{ marginLeft: 'auto', fontSize: 13, color: C.mute }}>{counts[i]}</span>
                  </div>
                  <div style={{ position: 'absolute', left: colLeft(i) - 12, top: 128, width: 229, height: 600, borderRadius: 18, background: 'rgba(11,27,58,.04)', zIndex: 0 }} />
                </div>
              ))}
              {CANDS.map((c, i) => {
                const p = pos(i);
                const isJ = i === 3;
                const ci = Math.min(3, Math.max(0, Math.round((p.left - colLeft(0)) / 219)));
                const extra = isJ && f >= E.move + 20 ? <Pill c={C.blue} s={12}>Interview set</Pill> : <Pill c={STAGE_C[COLS[ci]]} s={12}>{COLS[ci]}</Pill>;
                return <KCard key={c[0]} c={c} left={p.left} top={p.top} lift={p.lift} sel={isJ && selected} extra={extra} />;
              })}
            </div>
            {/* resume preview panel */}
            <div style={{ position: 'absolute', top: 0, bottom: 0, right: 0, width: 400, background: '#fff', transform: `translateX(${(1 - panelP) * 420}px)`, boxShadow: '-24px 0 60px -20px rgba(11,27,58,.35)', padding: '24px', zIndex: 10 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}><Avatar t="JL" s={58} c="#F08A52" /><div style={{ flex: 1 }}><div style={{ fontSize: 24, fontWeight: 800 }}>Jordan Lee</div><div style={{ fontFamily: inter, fontSize: 15, color: C.mute }}>Financial Analyst · London</div></div></div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 14, fontFamily: inter, fontSize: 14, color: C.mute }}>Application ID<b style={{ color: C.ink, fontFamily: jakarta }}>MG-2026-00418</b></div>
              <div style={{ marginTop: 18, fontSize: 13, fontWeight: 700, letterSpacing: '.08em', color: C.mute }}>APPLICATION STATUS</div>
              <div style={{ marginTop: 8, height: 50, borderRadius: 12, border: `2px solid ${menuP > 0.1 ? C.blue : C.line}`, display: 'flex', alignItems: 'center', padding: '0 14px', gap: 10, fontWeight: 700, fontSize: 17 }}>
                <i style={{ width: 11, height: 11, borderRadius: '50%', background: STAGE_C[status] }} />{status}<span style={{ marginLeft: 'auto', color: C.mute }}>▾</span>
              </div>
              <div style={{ marginTop: 18, borderRadius: 14, border: `1px solid ${C.line}`, background: C.paper, height: 330, padding: 20 }}>
                <div style={{ fontSize: 20, fontWeight: 800 }}>Jordan Lee</div>
                <div style={{ height: 6, width: 150, borderRadius: 3, background: C.line, margin: '8px 0 16px' }} />
                {['Experience', 'Education', 'Skills'].map((s, k) => (
                  <div key={s} style={{ marginBottom: 14 }}>
                    <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: '.1em', color: C.blue }}>{s.toUpperCase()}</div>
                    {[310, 270, k === 2 ? 0 : 220].map((w, q) => w > 0 && <div key={q} style={{ height: 6, width: w, borderRadius: 3, background: C.line, marginTop: 8 }} />)}
                    {k === 2 && <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>{['Excel', 'Modelling', 'Reporting'].map((t) => <Pill key={t} c={C.blue} s={12}>{t}</Pill>)}</div>}
                  </div>))}
              </div>
              <div style={{ position: 'absolute', left: 24, right: 24, bottom: 22, display: 'flex', gap: 10 }}><Btn s={15} style={{ flex: 1, justifyContent: 'center' }}><Icon n="cal" s={18} c="#fff" /> Schedule interview</Btn></div>
              {/* dropdown menu */}
              <div style={{ position: 'absolute', left: 24, right: 24, top: 212, opacity: menuP, transform: `translateY(${(1 - menuP) * -8}px)`, display: menuP <= 0 ? 'none' : 'block', background: '#fff', borderRadius: 14, boxShadow: '0 24px 50px -12px rgba(11,27,58,.4), 0 0 0 1px rgba(11,27,58,.08)', padding: 6, zIndex: 20 }}>
                {COLS.map((s, i) => (
                  <div key={s} style={{ height: 46, display: 'flex', alignItems: 'center', gap: 10, padding: '0 12px', borderRadius: 10, fontWeight: 700, fontSize: 16, background: s === 'Interview' && f >= E.optClick - 10 ? 'rgba(47,107,255,.12)' : 'transparent' }}>
                    <i style={{ width: 10, height: 10, borderRadius: '50%', background: STAGE_C[s] }} />{s}
                  </div>))}
              </div>
            </div>
            {/* toast */}
            <div style={{ position: 'absolute', left: 36, bottom: 30, opacity: toastP, transform: `translateY(${(1 - toastP) * 20}px)`, display: toastP <= 0 ? 'none' : 'flex', alignItems: 'center', gap: 14, padding: '16px 24px', borderRadius: 16, background: C.ink, color: '#fff', boxShadow: '0 24px 50px -10px rgba(0,0,0,.5)', zIndex: 30 }}>
              <div style={{ width: 36, height: 36, borderRadius: '50%', background: C.green, display: 'grid', placeItems: 'center' }}><Icon n="check" s={22} c="#fff" /></div>
              <div><div style={{ fontWeight: 800, fontSize: 17 }}>Status updated to Interview</div><div style={{ fontFamily: inter, fontSize: 14, opacity: 0.7 }}>Candidate notified by email</div></div>
            </div>
          </div>
        </div>
      </Win>
      <Cursor clicks={[E.selClick, E.dropClick, E.optClick]} pts={[[E.tab + 4, 900, 520], [E.selClick - 8, 540, 218], [E.selClick + 22, 540, 218], [E.dropClick - 8, 1290, 182], [E.optClick - 8, 1290, 335], [E.optClick + 36, 1290, 335], [E.toast + 30, 1150, 640]]} />
      <Footnote />
    </AbsoluteFill>
  );
};

/* =============== SCENE 6 · AUTOMATED COMMUNICATION =============== */
const MAILS = [
  ['Application Received', 'Your application for Financial Analyst is in.', 'doc', C.blue],
  ['Screening Scheduled', 'A recruiter will review your profile.', 'search', C.amber],
  ['Interview Invitation', 'Tue 14 Jul · 10:30 AM · Video call', 'video', C.blue2],
  ["Congratulations! You're Selected", 'Welcome to the next step.', 'check', C.green],
  ['Your Offer Letter Is Ready', 'Review and sign in your portal.', 'mail', C.teal],
];
const P0 = [330, 600], D0 = [1620, 600];
const CX = 610, CW = 700, CH = 128;
const cardY = (i) => 236 + i * 142;
const bez = (a, b, c, d, t) => { const u = 1 - t; return [u * u * u * a[0] + 3 * u * u * t * b[0] + 3 * u * t * t * c[0] + t * t * t * d[0], u * u * u * a[1] + 3 * u * u * t * b[1] + 3 * u * t * t * c[1] + t * t * t * d[1]]; };
const leftPath = (i) => { const cy = cardY(i) + CH / 2; return [[P0[0] + 70, P0[1]], [P0[0] + 230, P0[1]], [CX - 120, cy], [CX, cy]]; };
const rightPath = (i) => { const cy = cardY(i) + CH / 2; return [[CX + CW, cy], [CX + CW + 120, cy], [D0[0] - 250, D0[1]], [D0[0] - 72, D0[1]]]; };
const d = (p) => `M${p[0][0]} ${p[0][1]} C${p[1][0]} ${p[1][1]}, ${p[2][0]} ${p[2][1]}, ${p[3][0]} ${p[3][1]}`;

export const MailScene = () => {
  const f = useCurrentFrame();
  const T = EV.mail.cards;
  const arrived = T.filter((t) => f >= t + 38).length;
  const Pulse = ({ p, t, c }) => {
    if (t <= 0 || t >= 1) return null;
    const [x, y] = bez(p[0], p[1], p[2], p[3], t);
    return <g><circle cx={x} cy={y} r="22" fill={c} opacity="0.18" /><circle cx={x} cy={y} r="9" fill={c} opacity="0.35" /><circle cx={x} cy={y} r="5" fill="#fff" /></g>;
  };
  const nodeIn = prog(f, 0, 24);
  const ping = (t) => { const p = prog(f, t, 26, (x) => x); return p > 0 && p < 1 ? p : null; };
  return (
    <AbsoluteFill>
      <Caption n="05 · Automated communication" text="Every Update. Automatically Delivered." />
      <svg width="1920" height="1080" style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <linearGradient id="lg" x1="0" x2="1"><stop offset="0" stopColor={C.blue2} /><stop offset="1" stopColor={C.teal} /></linearGradient>
        </defs>
        {MAILS.map((m, i) => {
          const on = f >= T[i];
          const lp = leftPath(i), rp = rightPath(i);
          return (
            <g key={i}>
              <path d={d(lp)} stroke="url(#lg)" strokeWidth="2" fill="none" strokeOpacity={on ? 0.75 : 0.16} strokeDasharray="6 10" strokeDashoffset={-f * 1.4} />
              <path d={d(rp)} stroke="url(#lg)" strokeWidth="2" fill="none" strokeOpacity={f >= T[i] + 22 ? 0.75 : 0.16} strokeDasharray="6 10" strokeDashoffset={-f * 1.4} />
              <Pulse p={lp} t={(f - T[i] + 12) / 14} c={C.blue2} />
              <Pulse p={rp} t={(f - T[i] - 22) / 16} c={C.teal} />
            </g>
          );
        })}
      </svg>
      {/* platform node */}
      <div style={{ position: 'absolute', left: P0[0] - 100, top: P0[1] - 100, width: 200, height: 200, opacity: nodeIn, transform: `scale(${0.8 + 0.2 * nodeIn})` }}>
        {[0, 1].map((k) => { const p = ((f + k * 45) % 90) / 90; return <i key={k} style={{ position: 'absolute', inset: -p * 70, borderRadius: '50%', border: `2px solid ${C.blue2}`, opacity: (1 - p) * 0.5 }} />; })}
        <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: 'linear-gradient(145deg,rgba(47,107,255,.35),rgba(10,27,61,.9))', border: '1.5px solid rgba(255,255,255,.3)', display: 'grid', placeItems: 'center', boxShadow: '0 0 80px rgba(47,107,255,.5)' }}>
          <Img src={staticFile('logo-mark-light.png')} style={{ width: 120, height: 'auto' }} />
        </div>
        <div style={{ position: 'absolute', top: 218, left: -40, right: -40, textAlign: 'center', fontFamily: jakarta, fontWeight: 700, fontSize: 22, color: '#fff' }}>Merit platform</div>
      </div>
      {/* candidate node */}
      <div style={{ position: 'absolute', left: D0[0] - 100, top: D0[1] - 100, width: 200, height: 200, opacity: nodeIn, transform: `scale(${0.8 + 0.2 * nodeIn})` }}>
        {T.map((t) => { const p = ping(t + 36); return p === null ? null : <i key={t} style={{ position: 'absolute', inset: -p * 80, borderRadius: '50%', border: `2px solid ${C.teal}`, opacity: (1 - p) * 0.7 }} />; })}
        <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: 'linear-gradient(145deg,rgba(25,211,197,.3),rgba(10,27,61,.9))', border: '1.5px solid rgba(255,255,255,.3)', display: 'grid', placeItems: 'center', boxShadow: '0 0 80px rgba(25,211,197,.4)', color: '#fff' }}><Icon n="mail" s={84} /></div>
        <div style={{ position: 'absolute', right: 8, top: 4, minWidth: 48, height: 48, borderRadius: 24, background: C.red, color: '#fff', display: 'grid', placeItems: 'center', fontFamily: jakarta, fontWeight: 800, fontSize: 24, transform: `scale(${arrived ? 1 + 0.25 * Math.max(0, 1 - ((f - T[arrived - 1] - 38) / 10)) : 0})` }}>{arrived}</div>
        <div style={{ position: 'absolute', top: 218, left: -40, right: -40, textAlign: 'center', fontFamily: jakarta, fontWeight: 700, fontSize: 22, color: '#fff' }}>Candidate inbox</div>
      </div>
      {/* notification cards */}
      {MAILS.map((m, i) => {
        const p = prog(f, T[i] + 10, 20);
        const settle = 1 + 0.04 * Math.sin(Math.min(1, prog(f, T[i] + 10, 20)) * Math.PI);
        return (
          <div key={m[0]} style={{ position: 'absolute', left: CX, top: cardY(i), width: CW, height: CH, opacity: p, transform: `translateX(${(1 - p) * -120}px) scale(${(0.92 + 0.08 * p) * settle})`, filter: `blur(${(1 - p) * 8}px)`, borderRadius: 22, background: 'rgba(255,255,255,.96)', boxShadow: `0 30px 60px -20px rgba(0,0,0,.6), 0 0 0 1px rgba(255,255,255,.2), 0 0 ${40 * (1 - prog(f, T[i] + 30, 20))}px ${m[3]}`, display: 'flex', alignItems: 'center', gap: 20, padding: '0 28px', fontFamily: jakarta, color: C.ink }}>
            <div style={{ width: 64, height: 64, borderRadius: 18, background: `${m[3]}22`, color: m[3], display: 'grid', placeItems: 'center', flex: 'none' }}><Icon n={m[2]} s={34} /></div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 26, fontWeight: 800, letterSpacing: "-.02em", whiteSpace: "nowrap" }}>{m[0]}</div>
              <div style={{ fontFamily: inter, fontSize: 17, color: C.mute, marginTop: 4, whiteSpace: 'nowrap' }}>{m[1]}</div>
            </div>
            <div style={{ textAlign: 'right', fontFamily: inter, fontSize: 14, color: C.mute, flex: 'none' }}><div style={{ fontWeight: 600, color: C.ink }}>Merit Group</div>now</div>
          </div>
        );
      })}
      <Footnote />
    </AbsoluteFill>
  );
};

/* =============== SCENE 7 · TECHNOLOGY & SECURITY =============== */
const Ic = ({ n, s = 36, c = 'currentColor' }) => {
  const p = {
    cloud: 'M7 18a4.500 4.500 0 01-.500-8.970A6 6 0 0118 9.500 4 4 0 0117.500 18z',
    db: 'M4 6c0-1.700 3.600-3 8-3s8 1.300 8 3-3.600 3-8 3-8-1.300-8-3zM4 6v6c0 1.700 3.600 3 8 3s8-1.300 8-3V6M4 12v6c0 1.700 3.600 3 8 3s8-1.300 8-3v-6',
    shield: 'M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6zM8.500 12l2.500 2.500L15.500 10',
    monitor: 'M3 5h18v12H3zM8 21h8M12 17v4M6 12l3-3 3 3 4-5',
  };
  if (!p[n]) return <Icon n={n} s={s} c={c} />;
  return <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={p[n]} /></svg>;
};
const LAYERS = [['cloud', 'Secure cloud hosting', C.blue2], ['db', 'Database infrastructure', C.teal], ['shield', 'Website security', C.blue2], ['lock', 'Data protection', C.teal], ['monitor', 'Monitoring & backups', C.blue2]];
const BX = 170, BW = 640, BH = 100, by = (i) => 290 + i * 128;
const SC0 = [1310, 580];
const tPath = (i) => [[BX + BW, by(i) + BH / 2], [BX + BW + 150, by(i) + BH / 2], [1010, 430 + i * 38], [1112, 430 + i * 38]];

export const TechScene = () => {
  const f = useCurrentFrame();
  const L = EV.tech.layers, sh = EV.tech.shield;
  const shP = prog(f, sh, 34);
  const draw = prog(f, sh + 8, 40);
  return (
    <AbsoluteFill>
      <Caption n="06 · Technology & security" text="Secure. Reliable. Built to Scale." />
      <svg width="1920" height="1080" style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <linearGradient id="sg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={C.blue} stopOpacity=".9" /><stop offset="1" stopColor={C.teal} stopOpacity=".9" /></linearGradient>
          <linearGradient id="tl" x1="0" x2="1"><stop offset="0" stopColor={C.blue2} /><stop offset="1" stopColor={C.teal} /></linearGradient>
        </defs>
        {LAYERS.map((l, i) => {
          const p = tPath(i), on = prog(f, L[i] + 8, 16);
          const t = ((f - L[i] - 10 + i * 9) % 56) / 56;
          const [x, y] = bez(p[0], p[1], p[2], p[3], Math.max(0, t));
          return (
            <g key={i} opacity={on}>
              <path d={`M${p[0][0]} ${p[0][1]} C${p[1][0]} ${p[1][1]}, ${p[2][0]} ${p[2][1]}, ${p[3][0]} ${p[3][1]}`} stroke="url(#tl)" strokeWidth="2" fill="none" strokeOpacity=".55" strokeDasharray="6 9" strokeDashoffset={-f * 1.2} />
              {t >= 0 && <><circle cx={x} cy={y} r="14" fill={C.teal} opacity=".22" /><circle cx={x} cy={y} r="4.500" fill="#fff" /></>}
            </g>
          );
        })}
        {/* orbit ring */}
        <g opacity={shP} transform={`translate(${SC0[0]} ${SC0[1]}) rotate(${f * 0.5})`}>
          <circle r="300" fill="none" stroke={C.blue2} strokeOpacity=".35" strokeWidth="1.5" strokeDasharray="3 12" />
          {[0, 1, 2, 3, 4].map((k) => { const a = (k / 5) * Math.PI * 2; return <g key={k}><circle cx={300 * Math.cos(a)} cy={300 * Math.sin(a)} r="9" fill={C.navy2} stroke={k % 2 ? C.teal : C.blue2} strokeWidth="2.500" /></g>; })}
        </g>
        <g opacity={shP}>{[0, 1, 2].map((k) => { const p = ((f - sh + k * 30) % 90) / 90; return p > 0 ? <circle key={k} cx={SC0[0]} cy={SC0[1]} r={200 + p * 150} fill="none" stroke={C.teal} strokeOpacity={(1 - p) * 0.4} strokeWidth="2" /> : null; })}</g>
        {/* shield */}
        <g transform={`translate(${SC0[0] - 200} ${SC0[1] - 240 + (1 - shP) * 40}) scale(2)`} opacity={shP} style={{ filter: 'drop-shadow(0 0 40px rgba(47,107,255,.7))' }}>
          <path d="M100 8 L184 40 V118 C184 172 148 208 100 232 C52 208 16 172 16 118 V40 Z" fill="url(#sg)" fillOpacity=".18" stroke="url(#sg)" strokeWidth="3.500" />
          <path d="M100 30 L164 54 V118 C164 160 136 190 100 208 C64 190 36 160 36 118 V54 Z" fill="none" stroke="#fff" strokeOpacity=".18" strokeWidth="1.500" />
          <path d="M66 122 l24 24 l46 -54" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="140" strokeDashoffset={140 * (1 - draw)} />
        </g>
        {/* cloud above */}
        <g transform={`translate(${SC0[0] - 52} ${SC0[1] - 330}) scale(4.300)`} opacity={prog(f, sh + 22, 24)} fill="none" stroke={C.blue2} strokeWidth="1.300" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7 18a4.500 4.500 0 01-.500-8.970A6 6 0 0118 9.500 4 4 0 0117.500 18z" fill="rgba(47,107,255,.15)" />
        </g>
      </svg>
      {LAYERS.map((l, i) => {
        const p = prog(f, L[i], 22);
        return (
          <div key={l[1]} style={{ position: 'absolute', left: BX, top: by(i), width: BW, height: BH, opacity: p, transform: `translateX(${(1 - p) * -90}px)`, borderRadius: 22, background: 'linear-gradient(135deg,rgba(255,255,255,.14),rgba(255,255,255,.05))', border: '1px solid rgba(255,255,255,.22)', boxShadow: `0 30px 60px -24px rgba(0,0,0,.6), inset 0 1px 0 rgba(255,255,255,.2)`, backdropFilter: 'blur(14px)', display: 'flex', alignItems: 'center', gap: 22, padding: '0 28px', fontFamily: jakarta, color: '#fff' }}>
            <div style={{ width: 62, height: 62, borderRadius: 18, background: `${l[2]}2E`, color: l[2], display: 'grid', placeItems: 'center', border: `1px solid ${l[2]}66` }}><Ic n={l[0]} s={34} /></div>
            <div style={{ flex: 1, fontSize: 30, fontWeight: 700, letterSpacing: '-.015em' }}>{l[1]}</div>
            <Pill c={C.teal} bg="rgba(25,211,197,.14)" s={15}><i style={{ width: 8, height: 8, borderRadius: '50%', background: C.teal, opacity: 0.5 + 0.5 * Math.sin(f / 6 + i) }} />Active</Pill>
          </div>
        );
      })}
      <Footnote text="Illustrative architecture overview" />
    </AbsoluteFill>
  );
};

/* =============== SCENE 8 · OUTRO =============== */
export const OutroScene = () => {
  const f = useCurrentFrame();
  const E = EV.outro;
  const lp = prog(f, E.logo, 36);
  const ring = prog(f, E.logo, 56);
  const tp = prog(f, E.tag, 28);
  const sweep = interpolate(f, [E.text + 10, E.text + 70], [130, -30], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: easeInOut });
  const fade = prog(f, E.fade, 22, easeInOut);
  const ls = interpolate(f, [E.text, E.text + 40], [0.5, 0.06], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease });
  const glow = prog(f, E.tag + 14, 30);
  const hexP = (r, rot) => Array.from({ length: 6 }, (_, i) => { const a = ((60 * i + 30 + rot) * Math.PI) / 180; return `${960 + r * Math.cos(a)},${360 + r * Math.sin(a)}`; }).join(' ');
  return (
    <AbsoluteFill>
      <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(800px 500px at 960px 560px, rgba(47,107,255,${0.28 * glow}), transparent 70%)` }} />
      <svg width="1920" height="1080" style={{ position: 'absolute', inset: 0 }}>
        {[200, 270].map((r, i) => <polygon key={r} points={hexP(r, f * (i ? -0.12 : 0.12))} fill="none" stroke={i ? C.teal : C.blue2} strokeOpacity={0.5 - i * 0.12} strokeWidth="1.500" strokeDasharray="2400" strokeDashoffset={2400 * (1 - ring)} />)}
      </svg>
      <div style={{ position: 'absolute', left: 960 - 150, top: 360 - 150, width: 300, height: 300, display: 'grid', placeItems: 'center', opacity: lp, transform: `scale(${0.7 + 0.3 * lp})`, filter: `blur(${(1 - lp) * 12}px) drop-shadow(0 0 ${40 * glow}px rgba(91,141,255,.7))` }}>
        <Img src={staticFile('logo-mark-light.png')} style={{ width: 300, height: 'auto' }} />
      </div>
      <div style={{ position: 'absolute', top: 530, width: '100%', textAlign: 'center', fontFamily: jakarta, fontWeight: 800, fontSize: 132, whiteSpace: 'nowrap', letterSpacing: `${ls}em`, paddingLeft: `${ls}em` }}>
        {'MERIT GROUP'.split('').map((ch, i) => { const p = prog(f, E.text + i * 2.600, 24); return <span key={i} style={{ display: 'inline-block', opacity: p, transform: `translateY(${(1 - p) * 44}px)`, filter: `blur(${(1 - p) * 10}px)`, backgroundImage: 'linear-gradient(105deg,#9db6ff 0%,#fff 32%,#fff 44%,#19D3C5 52%,#fff 60%,#fff 70%,#9db6ff 100%)', backgroundSize: '320% 100%', backgroundPosition: `${sweep}% 0`, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>{ch === ' ' ? '\u00A0' : ch}</span>; })}
      </div>
      <div style={{ position: 'absolute', top: 712, left: 960 - 360 * tp, width: 720 * tp, height: 2, background: `linear-gradient(90deg,transparent,${C.teal},transparent)` }} />
      <div style={{ position: 'absolute', top: 750, width: '100%', textAlign: 'center', fontFamily: inter, fontSize: 40, fontWeight: 500, color: 'rgba(255,255,255,.9)', letterSpacing: '.02em', opacity: tp, transform: `translateY(${(1 - tp) * 18}px)` }}>
        One Platform. <span style={{ color: C.teal }}>Smarter Recruitment.</span> Better Connections.
      </div>
      <div style={{ position: 'absolute', inset: 0, background: '#030814', opacity: fade }} />
    </AbsoluteFill>
  );
};
