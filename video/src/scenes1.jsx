import React from 'react';
import { AbsoluteFill, interpolate, Img, staticFile } from 'remotion';
import { useLF as useCurrentFrame } from './lf.js';
import { C, jakarta, inter, ease, easeInOut, prog, rand } from './theme.js';
import { EV } from './timeline.js';
import { Caption, Footnote, Win, Cursor, Avatar, Pill, Btn, Logo, Icon } from './common.jsx';

/* =============== SCENE 1 · INTRO =============== */
const hex = (r, cx, cy, rot = 0) => Array.from({ length: 6 }, (_, i) => { const a = ((60 * i + 30 + rot) * Math.PI) / 180; return `${cx + r * Math.cos(a)},${cy + r * Math.sin(a)}`; }).join(' ');

export const Intro = () => {
  const f = useCurrentFrame();
  const push = 1 + f * 0.0011;
  const word = 'MERIT GROUP'.split('');
  const sweep = interpolate(f, [58, 112], [120, -20], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: easeInOut });
  const ring = prog(f, 4, 50);
  const tagP = prog(f, EV.intro.tag, 26);
  const ls = interpolate(f, [EV.intro.title, EV.intro.title + 46], [0.7, 0.05], { extrapolateRight: 'clamp', extrapolateLeft: 'clamp', easing: ease });
  return (
    <AbsoluteFill style={{ transform: `scale(${push})`, justifyContent: 'center', alignItems: 'center' }}>
      <svg width="1920" height="1080" style={{ position: 'absolute', inset: 0 }}>
        {[420, 330, 240].map((r, i) => (
          <polygon key={r} points={hex(r, 960, 520, f * (i % 2 ? -0.18 : 0.18))} fill="none" stroke={i === 1 ? C.teal : C.blue2} strokeWidth={i === 1 ? 1.8 : 1.2} strokeOpacity={0.55 - i * 0.1} strokeDasharray={2800} strokeDashoffset={2800 * (1 - ring)} />
        ))}
        {Array.from({ length: 6 }, (_, i) => { const a = ((60 * i + 30) * Math.PI) / 180, p = prog(f, 14 + i * 4, 30); return <line key={i} x1={960 + 240 * Math.cos(a)} y1={520 + 240 * Math.sin(a)} x2={960 + (240 + 180 * p) * Math.cos(a)} y2={520 + (240 + 180 * p) * Math.sin(a)} stroke={C.blue2} strokeOpacity=".5" strokeWidth="1.5" />; })}
      </svg>
      {/* flash on spark */}
      <div style={{ position: 'absolute', left: 960 - 500, top: 520 - 500, width: 1000, height: 1000, borderRadius: '50%', background: `radial-gradient(circle, rgba(91,141,255,${interpolate(f, [EV.intro.spark, EV.intro.spark + 6, EV.intro.spark + 30], [0, 0.5, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}), transparent 65%)` }} />
      <div style={{ position: 'absolute', top: 400, width: '100%', textAlign: 'center', fontFamily: jakarta, fontWeight: 800, fontSize: 168, letterSpacing: `${ls}em`, whiteSpace: 'nowrap', paddingLeft: `${ls}em` }}>
        {word.map((ch, i) => {
          const p = prog(f, EV.intro.title + i * 3, 26);
          return <span key={i} style={{ display: 'inline-block', width: ch === ' ' ? '0.35em' : undefined, opacity: p, transform: `translateY(${(1 - p) * 60}px) scale(${0.8 + 0.2 * p})`, filter: `blur(${(1 - p) * 14}px)`, backgroundImage: 'linear-gradient(105deg,#9db6ff 0%,#fff 32%,#fff 44%,#19D3C5 52%,#fff 60%,#fff 70%,#9db6ff 100%)', backgroundSize: '320% 100%', backgroundPosition: `${sweep}% 0`, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>{ch === ' ' ? '\u00A0' : ch}</span>;
        })}
      </div>
      <div style={{ position: 'absolute', top: 640, width: '100%', textAlign: 'center', fontFamily: inter, fontSize: 38, fontWeight: 500, color: 'rgba(255,255,255,.88)', letterSpacing: '.04em', opacity: tagP, transform: `translateY(${(1 - tagP) * 18}px)` }}>
        Connecting Talent. <span style={{ color: C.teal }}>Building Opportunities.</span>
      </div>
      <div style={{ position: 'absolute', top: 730, left: 960 - 120 * tagP, width: 240 * tagP, height: 2, background: `linear-gradient(90deg,transparent,${C.blue2},transparent)` }} />
    </AbsoluteFill>
  );
};

/* =============== SCENE 2 · WEBSITE =============== */
const SECTION_Y = [0, 564, 984, 1544, 2104];
const NAVS = ['Home', 'About', 'Services', 'Industries', 'Careers'];
const IND = [['Information Technology', 'f102345379', '#2F6BFF'], ['Professional Services', 'f189854780', '#F08A52'], ['Agriculture & Agritech', 'f197661', '#1FB67A'], ['Biomedical & Life Sciences', 'f147925165', '#19D3C5']];
const SERV = ['Permanent Staffing', 'Contract Staffing', 'Contract-to-Hire', 'Executive Search', 'Talent Acquisition / RPO', 'Career Consulting'];

const Site = ({ scroll, active }) => (
  <div style={{ position: 'absolute', inset: 0, fontFamily: jakarta, color: C.ink, background: '#fff' }}>
    <div style={{ position: 'absolute', inset: 0, transform: `translateY(${-scroll}px)` }}>
      {/* hero */}
      <div style={{ height: 640, padding: '150px 70px 0', display: 'flex', gap: 60, background: `linear-gradient(180deg, ${C.paper}, #fff)` }}>
        <div style={{ width: 720 }}>
          <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: '.18em', color: C.blue }}>MULTI-INDUSTRY STAFFING</div>
          <div style={{ fontSize: 76, fontWeight: 800, letterSpacing: '-.035em', lineHeight: 1.02, margin: '18px 0 22px' }}>Experience across <span style={{ color: C.blue }}>all industries.</span></div>
          <div style={{ fontFamily: inter, fontSize: 21, lineHeight: 1.55, color: C.mute, maxWidth: 600 }}>Merit Group Inc. connects organizations with exceptional professionals in technology, business, agriculture and life sciences.</div>
          <div style={{ display: 'flex', gap: 14, marginTop: 32 }}><Btn s={18}>Hire talent</Btn><Btn s={18} bg="#fff" color={C.ink} style={{ boxShadow: `inset 0 0 0 2px ${C.line}` }}>Explore careers</Btn></div>
        </div>
        <div style={{ position: 'relative', flex: 1 }}>
          <Img src={staticFile('img/photo-f146465733-500.jpg')} style={{ position: 'absolute', right: 0, top: 6, width: 560, height: 420, objectFit: 'cover', borderRadius: 24, boxShadow: '0 30px 60px -20px rgba(11,27,58,.4)' }} />
          <div style={{ position: 'absolute', left: -10, top: 340, padding: '16px 22px', borderRadius: 16, background: '#fff', boxShadow: '0 20px 40px -10px rgba(11,27,58,.3)', fontSize: 18, fontWeight: 700 }}>
            <div style={{ display: 'flex', gap: 6, marginBottom: 8 }}>{IND.map((x) => <i key={x[0]} style={{ width: 12, height: 12, borderRadius: '50%', background: x[2] }} />)}</div>4 industries · 1 partner
          </div>
        </div>
      </div>
      {/* intro */}
      <div style={{ height: 420, padding: '70px 70px 0', background: C.navy, color: '#fff' }}>
        <div style={{ fontSize: 14, fontWeight: 700, letterSpacing: '.18em', color: C.teal }}>ABOUT MERIT GROUP</div>
        <div style={{ fontSize: 50, fontWeight: 800, letterSpacing: '-.03em', lineHeight: 1.08, maxWidth: 900, margin: '14px 0 36px' }}>We believe the right connection can change everything.</div>
        <div style={{ display: 'flex', gap: 24 }}>
          {[['Industry-focused', 'Recruitment organised around four industries.'], ['People-first', 'Stronger teams and meaningful career growth.'], ['Transparent', 'Integrity and accountability in every step.']].map(([t, d]) => (
            <div key={t} style={{ flex: 1, padding: 26, borderRadius: 18, background: 'rgba(255,255,255,.07)', border: '1px solid rgba(255,255,255,.12)' }}><div style={{ fontSize: 22, fontWeight: 700 }}>{t}</div><div style={{ fontFamily: inter, fontSize: 17, color: 'rgba(255,255,255,.72)', marginTop: 8 }}>{d}</div></div>
          ))}
        </div>
      </div>
      {/* services */}
      <div style={{ height: 560, padding: '70px 70px 0', background: '#fff' }}>
        <div style={{ fontSize: 14, fontWeight: 700, letterSpacing: '.18em', color: C.blue }}>OUR SERVICES</div>
        <div style={{ fontSize: 46, fontWeight: 800, letterSpacing: '-.03em', margin: '12px 0 32px' }}>The right talent. The right solution.</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20 }}>
          {SERV.map((s, i) => <div key={s} style={{ padding: '28px 30px', borderRadius: 18, border: `1px solid ${C.line}`, background: C.paper }}><div style={{ fontSize: 14, fontWeight: 700, color: C.blue }}>{String(i + 1).padStart(2, '0')}</div><div style={{ fontSize: 25, fontWeight: 700, marginTop: 8 }}>{s}</div><div style={{ height: 8, width: 60 + (i % 3) * 20, borderRadius: 4, background: C.line, marginTop: 18 }} /></div>)}
        </div>
      </div>
      {/* industries */}
      <div style={{ height: 560, padding: '70px 70px 0', background: C.paper }}>
        <div style={{ fontSize: 14, fontWeight: 700, letterSpacing: '.18em', color: C.blue }}>INDUSTRIES WE SERVE</div>
        <div style={{ fontSize: 46, fontWeight: 800, letterSpacing: '-.03em', margin: '12px 0 32px' }}>Four industries. One connected partner.</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 20 }}>
          {IND.map(([n, id, c]) => (
            <div key={n} style={{ position: 'relative', height: 300, borderRadius: 20, overflow: 'hidden', boxShadow: '0 20px 40px -20px rgba(11,27,58,.5)' }}>
              <Img src={staticFile(`img/photo-${id}-500.jpg`)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(180deg,transparent 35%, ${C.navy}EE)` }} />
              <div style={{ position: 'absolute', left: 20, bottom: 20, right: 20, color: '#fff', fontSize: 23, fontWeight: 700, lineHeight: 1.15 }}><i style={{ display: 'block', width: 28, height: 4, borderRadius: 2, background: c, marginBottom: 10 }} />{n}</div>
            </div>
          ))}
        </div>
      </div>
      {/* careers */}
      <div style={{ height: 520, padding: '70px 70px 0', background: '#fff' }}>
        <div style={{ fontSize: 14, fontWeight: 700, letterSpacing: '.18em', color: C.blue }}>CAREERS</div>
        <div style={{ fontSize: 46, fontWeight: 800, letterSpacing: '-.03em', margin: '12px 0 28px' }}>Find your next opportunity.</div>
        {['Java Developer', 'Financial Analyst', 'Clinical Research Associate'].map((r, i) => (
          <div key={r} style={{ display: 'flex', alignItems: 'center', gap: 20, padding: '20px 26px', borderRadius: 16, border: `1px solid ${C.line}`, marginBottom: 14, background: i === 1 ? C.paper : '#fff' }}>
            <Avatar t={r[0]} s={46} c={IND[i][2]} /><div style={{ flex: 1, fontSize: 24, fontWeight: 700 }}>{r}<div style={{ fontFamily: inter, fontSize: 15, color: C.mute, fontWeight: 400 }}>{IND[i][0]}</div></div><Pill>View role</Pill>
          </div>
        ))}
      </div>
    </div>
    {/* sticky nav */}
    <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 76, background: 'rgba(255,255,255,.96)', boxShadow: `0 1px 0 ${C.line}`, display: 'flex', alignItems: 'center', padding: '0 40px', gap: 36 }}>
      <Logo s={40} />
      <div style={{ flex: 1 }} />
      {NAVS.map((n, i) => <div key={n} style={{ position: 'relative', fontSize: 17, fontWeight: 600, color: i === active ? C.blue : C.mute }}>{n}{i === active && <i style={{ position: 'absolute', left: 0, right: 0, bottom: -10, height: 3, borderRadius: 2, background: C.blue }} />}</div>)}
      <Btn s={15}>Contact Us</Btn>
    </div>
  </div>
);

export const SiteScene = () => {
  const f = useCurrentFrame();
  const s = EV.site.scroll;
  const scroll = interpolate(f, [s[0], s[0] + 22, s[1], s[1] + 22, s[2], s[2] + 22, s[3], s[3] + 22], [SECTION_Y[0], SECTION_Y[1], SECTION_Y[1], SECTION_Y[2], SECTION_Y[2], SECTION_Y[3], SECTION_Y[3], SECTION_Y[4]], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: easeInOut });
  const active = scroll < 300 ? 0 : scroll < 780 ? 1 : scroll < 1260 ? 2 : scroll < 1820 ? 3 : 4;
  const sideP = prog(f, 40, 30);
  return (
    <AbsoluteFill>
      <Caption n="01 · Website" text="A Powerful Digital Presence" />
      <Win f0={4} title="Merit Group Inc. · Home"><Site scroll={scroll} active={active} /></Win>
      {/* parallax chips */}
      {[['Company', 120, 330], ['Services', 80, 560], ['Industries', 130, 790]].map(([t, x, y], i) => (
        <div key={t} style={{ position: 'absolute', left: x - 100 + Math.sin(f / 30 + i) * 6, top: y + Math.cos(f / 36 + i) * 8, opacity: sideP * (active === i + 1 || (i === 0 && active === 1) ? 1 : 0.55), padding: '12px 20px', borderRadius: 14, background: 'rgba(16,42,92,.85)', border: '1px solid rgba(255,255,255,.18)', color: '#fff', fontFamily: jakarta, fontWeight: 700, fontSize: 18, transform: `translateX(${(1 - sideP) * -60}px)` }}>{t}</div>
      ))}
      <Footnote />
    </AbsoluteFill>
  );
};

/* =============== SCENE 3 · JOBS + APPLY =============== */
const JOBS = [
  ['Java Developer', 'Toronto, Canada', '5+ years', 'Design and maintain enterprise services in a collaborative engineering team.', '#2F6BFF'],
  ['Financial Analyst', 'London, UK', '3+ years', 'Support planning, reporting and analysis for a growing finance function.', '#F08A52'],
  ['Agronomist', 'Sydney, Australia', '4+ years', 'Advise on crop performance and sustainable field practices.', '#1FB67A'],
  ['Clinical Research Associate', 'Dubai, UAE', '2+ years', 'Coordinate and monitor clinical studies across multiple sites.', '#19D3C5'],
];
const typed = (s, f, a, b) => s.slice(0, Math.round(interpolate(f, [a, b], [0, s.length], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })));

export const JobsScene = () => {
  const f = useCurrentFrame();
  const E = EV.jobs;
  const formP = prog(f, E.form, 26);
  const hl = prog(f, E.click1 - 14, 10) * (1 - prog(f, E.form, 8));
  const up = interpolate(f, [E.upload, E.upload + 26], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const subP = prog(f, E.submit, 10);
  const Field = ({ label, v, y, active, w = 600 }) => (
    <div style={{ marginBottom: 20 }}>
      <div style={{ fontSize: 14, fontWeight: 700, color: C.ink, marginBottom: 6 }}>{label}</div>
      <div style={{ width: w, height: 52, borderRadius: 12, border: `2px solid ${active ? C.blue : C.line}`, background: '#fff', display: 'flex', alignItems: 'center', padding: '0 16px', fontFamily: inter, fontSize: 19, color: C.ink, boxShadow: active ? '0 0 0 5px rgba(47,107,255,.15)' : 'none' }}>{v}{active && f % 16 < 8 && <i style={{ width: 2, height: 24, background: C.blue, marginLeft: 2 }} />}</div>
    </div>
  );
  return (
    <AbsoluteFill>
      <Caption n="02 · Careers" text="Discover. Apply. Get Started." />
      <Win f0={2} title="Merit Group Inc. · Careers">
        <div style={{ position: 'absolute', inset: 0, fontFamily: jakarta, background: C.paper, color: C.ink }}>
          <div style={{ padding: '34px 40px 0', display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{ flex: 1 }}><div style={{ fontSize: 14, fontWeight: 700, letterSpacing: '.18em', color: C.blue }}>CAREERS</div><div style={{ fontSize: 40, fontWeight: 800, letterSpacing: '-.03em' }}>Open positions</div></div>
            {['All', 'Technology', 'Professional', 'Agriculture', 'Life Sciences'].map((c, i) => <Pill key={c} c={i ? C.mute : '#fff'} bg={i ? '#fff' : C.blue} s={15}>{c}</Pill>)}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '690px 690px', gap: 24, padding: '28px 40px' }}>
            {JOBS.map((j, i) => (
              <div key={j[0]} style={{ height: 250, padding: '24px 28px', borderRadius: 20, background: '#fff', border: `2px solid ${i === 1 ? `rgba(47,107,255,${0.15 + hl * 0.85})` : C.line}`, boxShadow: i === 1 ? `0 ${20 * hl + 6}px ${50 * hl + 20}px -16px rgba(47,107,255,${0.2 + hl * 0.3})` : '0 6px 20px -12px rgba(11,27,58,.2)', transform: `translateY(${-hl * 4}px)`, position: 'relative' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <div style={{ width: 8, height: 44, borderRadius: 4, background: j[4] }} />
                  <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: '-.02em' }}>{j[0]}</div>
                </div>
                <div style={{ display: 'flex', gap: 22, marginTop: 14, fontFamily: inter, fontSize: 16, color: C.mute }}>
                  <span style={{ display: 'flex', gap: 6, alignItems: 'center' }}><Icon n="pin" s={18} />{j[1]}</span><span style={{ display: 'flex', gap: 6, alignItems: 'center' }}><Icon n="brief" s={18} />{j[2]}</span>
                </div>
                <div style={{ fontFamily: inter, fontSize: 17, lineHeight: 1.5, color: C.ink, opacity: 0.8, marginTop: 14, maxWidth: 560 }}>{j[3]}</div>
                <div style={{ position: 'absolute', right: 26, bottom: 22 }}><Btn s={15} bg={i === 1 ? C.blue : C.ink}>APPLY NOW</Btn></div>
              </div>
            ))}
          </div>
          {/* application drawer */}
          <div style={{ position: 'absolute', inset: 0, background: `rgba(7,18,43,${0.5 * formP})` }} />
          <div style={{ position: 'absolute', top: 0, bottom: 0, right: 0, width: 760, background: '#fff', transform: `translateX(${(1 - formP) * 800}px)`, padding: '40px 50px', boxShadow: '-30px 0 80px rgba(0,0,0,.35)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}><Pill c={C.blue}>Financial Analyst</Pill><Pill c={C.mute} bg={C.paper}>London, UK</Pill></div>
            <div style={{ fontSize: 38, fontWeight: 800, letterSpacing: '-.03em', margin: '14px 0 24px' }}>Apply for this role</div>
            <Field label="Full name" v={typed('Jordan Lee', f, E.typeA, E.typeA + 14)} active={f >= E.typeA && f < E.typeB} />
            <Field label="Email address" v={typed('jordan.lee@email.com', f, E.typeB, E.typeB + 16)} active={f >= E.typeB && f < E.upload} />
            <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 6 }}>Resume</div>
            <div style={{ width: 600, height: 104, borderRadius: 14, border: `2px dashed ${up > 0 ? C.green : C.line}`, background: up > 0 ? '#F1FBF6' : C.paper, display: 'flex', alignItems: 'center', gap: 16, padding: '0 22px', fontFamily: inter }}>
              {up === 0 ? <><Icon n="upload" s={30} c={C.blue} /><div><b style={{ color: C.ink, fontSize: 18 }}>Upload your resume</b><div style={{ color: C.mute, fontSize: 15 }}>PDF, DOC or DOCX</div></div></> : <>
                <div style={{ width: 52, height: 62, borderRadius: 8, background: '#fff', border: `1px solid ${C.line}`, display: 'grid', placeItems: 'center', color: C.red }}><Icon n="doc" s={28} /></div>
                <div style={{ flex: 1 }}><div style={{ fontWeight: 600, color: C.ink, fontSize: 18 }}>Jordan_Lee_Resume.pdf</div><div style={{ height: 8, borderRadius: 4, background: C.line, marginTop: 10, overflow: 'hidden' }}><div style={{ width: `${up * 100}%`, height: '100%', background: C.green }} /></div></div>
                {up >= 1 && <Icon n="check" s={30} c={C.green} />}</>}
            </div>
            <div style={{ marginTop: 28, width: 600 }}><Btn s={19} bg={subP > 0.5 ? C.green : C.blue} style={{ width: 600, justifyContent: 'center', boxShadow: `0 14px 30px -10px ${C.blue}` }}>{subP > 0.5 ? <><Icon n="check" s={22} c="#fff" /> Application submitted</> : 'Submit application'}</Btn></div>
          </div>
        </div>
      </Win>
      <Cursor clicks={[E.click1, E.submit]} pts={[[E.cursorIn, 520, 520], [E.click1 - 6, 1340, 330], [E.click1 + 30, 1340, 330], [E.upload - 6, 1010, 460], [E.submit - 4, 1060, 626]]} />
      <Footnote />
    </AbsoluteFill>
  );
};

/* =============== SCENE 4 · CANDIDATE PORTAL =============== */
const STEPS5 = ['Applied', 'Screening', 'Interview', 'Selected', 'Onboarding'];
export const PortalScene = () => {
  const f = useCurrentFrame();
  const st = EV.portal.steps;
  const stepIdx = st.filter((s) => f >= s).length; // 0..5
  const fill = interpolate(f, [st[0], st[0] + 6, st[1], st[2], st[3], st[4]], [0, 0, 0.25, 0.5, 0.75, 1].map((v, i) => (i < 2 ? 0 : v)), { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease });
  const cur = Math.max(0, stepIdx - 1);
  const sideItems = [['grid', 'Dashboard'], ['doc', 'My applications'], ['cal', 'Interviews'], ['mail', 'Messages'], ['user', 'Profile']];
  const intP = prog(f, st[2] + 4, 24), offP = prog(f, st[3] + 4, 24);
  return (
    <AbsoluteFill>
      <Caption n="03 · Candidate portal" text="Your Entire Recruitment Journey. One Portal." />
      <Win f0={2} title="Merit Group Inc. · Candidate portal">
        <div style={{ position: 'absolute', inset: 0, display: 'flex', fontFamily: jakarta, background: C.paper, color: C.ink }}>
          <div style={{ width: 230, background: C.navy2, padding: '26px 18px', color: '#fff' }}>
            <Logo s={34} color="#fff" inc={false} />
            <div style={{ marginTop: 34 }}>{sideItems.map(([ic, t], i) => <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '13px 14px', borderRadius: 12, marginBottom: 4, background: i === 1 ? 'rgba(47,107,255,.35)' : 'transparent', fontWeight: 600, fontSize: 16, opacity: i === 1 ? 1 : 0.7 }}><Icon n={ic} s={20} />{t}</div>)}</div>
          </div>
          <div style={{ flex: 1, padding: '28px 36px', position: 'relative' }}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <div style={{ flex: 1 }}><div style={{ fontSize: 34, fontWeight: 800, letterSpacing: '-.03em' }}>Welcome back, Jordan</div><div style={{ fontFamily: inter, color: C.mute, fontSize: 17 }}>Here is where your application stands.</div></div>
              <div style={{ position: 'relative', color: C.ink }}><Icon n="bell" s={28} /><i style={{ position: 'absolute', right: -2, top: -2, width: 11, height: 11, borderRadius: '50%', background: C.red }} /></div>
              <div style={{ marginLeft: 20 }}><Avatar t="JL" s={46} /></div>
            </div>
            <div style={{ display: 'flex', gap: 22, marginTop: 24 }}>
              <div style={{ width: 380, padding: 26, borderRadius: 22, background: '#fff', border: `1px solid ${C.line}`, height: 230 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}><Avatar t="JL" s={64} /><div><div style={{ fontSize: 24, fontWeight: 800 }}>Jordan Lee</div><div style={{ fontFamily: inter, color: C.mute, fontSize: 16 }}>Financial Analyst</div></div></div>
                <div style={{ marginTop: 20, fontFamily: inter, fontSize: 15, color: C.mute }}>Application ID</div>
                <div style={{ fontSize: 24, fontWeight: 800, letterSpacing: '.02em' }}>MG-2026-00418</div>
                <div style={{ marginTop: 14 }}><Pill c={stepIdx >= 4 ? C.green : C.blue} s={16}>● {stepIdx === 0 ? 'Submitted' : STEPS5[cur]}</Pill></div>
              </div>
              <div style={{ flex: 1, padding: '26px 34px', borderRadius: 22, background: '#fff', border: `1px solid ${C.line}`, height: 230 }}>
                <div style={{ fontSize: 20, fontWeight: 800, marginBottom: 34 }}>Recruitment progress</div>
                <div style={{ position: 'relative', height: 90 }}>
                  <div style={{ position: 'absolute', left: 30, right: 30, top: 22, height: 6, borderRadius: 3, background: C.line }} />
                  <div style={{ position: 'absolute', left: 30, top: 22, height: 6, borderRadius: 3, width: `calc((100% - 60px) * ${fill})`, background: `linear-gradient(90deg, ${C.blue}, ${C.teal})` }} />
                  <div style={{ position: 'absolute', inset: 0, display: 'flex', justifyContent: 'space-between' }}>
                    {STEPS5.map((s, i) => { const done = stepIdx > i, p = prog(f, st[i], 14); return (
                      <div key={s} style={{ width: 60, textAlign: 'center' }}>
                        <div style={{ width: 50, height: 50, margin: '-3px auto 0', borderRadius: '50%', background: done ? `linear-gradient(135deg,${C.blue},${C.teal})` : '#fff', border: `3px solid ${done ? 'transparent' : C.line}`, display: 'grid', placeItems: 'center', color: '#fff', transform: `scale(${1 + 0.18 * Math.sin(Math.min(1, p) * Math.PI)})`, boxShadow: done ? `0 10px 24px -6px ${C.blue}` : 'none' }}>{done ? <Icon n="check" s={26} c="#fff" /> : <span style={{ color: C.mute, fontWeight: 700 }}>{i + 1}</span>}</div>
                        <div style={{ marginTop: 12, marginLeft: -20, width: 100, fontSize: 15, fontWeight: 700, color: done ? C.ink : C.mute }}>{s}</div>
                      </div> ); })}
                  </div>
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 22, marginTop: 22 }}>
              <div style={{ flex: 1, height: 250, padding: 26, borderRadius: 22, background: '#fff', border: `1px solid ${C.line}`, opacity: 0.35 + 0.65 * intP, transform: `translateY(${(1 - intP) * 20}px)` }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 20, fontWeight: 800 }}><Icon n="cal" s={24} c={C.blue} />Interview schedule</div>
                {intP > 0.05 ? <>
                  <div style={{ marginTop: 18, fontSize: 28, fontWeight: 800 }}>Tue, 14 Jul · 10:30 AM</div>
                  <div style={{ fontFamily: inter, color: C.mute, fontSize: 17, marginTop: 4 }}>Video interview · 45 minutes · with the hiring panel</div>
                  <div style={{ marginTop: 20, display: 'flex', alignItems: 'center', gap: 14, padding: '12px 16px', borderRadius: 14, background: C.paper }}><Icon n="video" s={26} c={C.blue} /><div style={{ flex: 1, fontFamily: inter, fontSize: 16, color: C.ink }}>Meeting link ready</div><Btn s={14}>Join meeting</Btn></div></> : <div style={{ marginTop: 24, fontFamily: inter, color: C.mute, fontSize: 17 }}>Your interview details will appear here.</div>}
              </div>
              <div style={{ flex: 1, height: 250, padding: 26, borderRadius: 22, background: '#fff', border: `1px solid ${offP > 0.05 ? 'rgba(31,182,122,.5)' : C.line}`, boxShadow: offP > 0.05 ? '0 20px 40px -20px rgba(31,182,122,.5)' : 'none' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 20, fontWeight: 800 }}><Icon n="doc" s={24} c={C.blue} />Offer letter</div>
                <div style={{ marginTop: 26, display: 'flex', alignItems: 'center', gap: 16, padding: 18, borderRadius: 16, background: offP > 0.05 ? '#F1FBF6' : C.paper }}>
                  <div style={{ width: 54, height: 66, borderRadius: 8, background: '#fff', border: `1px solid ${C.line}`, display: 'grid', placeItems: 'center', color: offP > 0.05 ? C.green : C.mute }}><Icon n={offP > 0.05 ? 'doc' : 'lock'} s={28} /></div>
                  <div style={{ flex: 1 }}><div style={{ fontWeight: 700, fontSize: 19 }}>{offP > 0.05 ? 'Offer_Letter_Jordan_Lee.pdf' : 'Offer letter'}</div><div style={{ fontFamily: inter, color: C.mute, fontSize: 15 }}>{offP > 0.05 ? 'Ready to review and sign' : 'Available once you are selected'}</div></div>
                  {offP > 0.05 && <Btn s={14} bg={C.green}>Download</Btn>}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Win>
      <Footnote />
    </AbsoluteFill>
  );
};
