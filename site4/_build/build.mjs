// Option 4 – professional corporate-modern. Run: node _build/build.mjs  (from site4/)
import fs from 'node:fs';
import path from 'node:path';
import { WORLDS, SERVICES, STEPS, VALUES, TOPICS, COLORS } from './data.mjs';

const ROOT = path.resolve(import.meta.dirname, '..');
const credits = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/img/credits.json'), 'utf8')).photos;
const photoFile = (id) => `assets/img/photo-${id}-960.jpg`;
const ARROW = '<svg class="arr" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 3.5 13.5 8 9 12.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const W = (k) => WORLDS.find((w) => w.key === k);

const NAV = [
  ['Home', ''], ['About Us', 'about/'], ['Our Services', 'services/'], ['Industries', 'industries/'],
  ['For Employers', 'employers/'], ['For Candidates', 'candidates/'], ['Careers', 'careers/'], ['Insights & Resources', 'insights/'],
];

function shell({ p, title, desc, body, theme = '', jsonld = '', scene = '' }) {
  const depth = p ? p.split('/').filter(Boolean).length : 0;
  const base = '../'.repeat(depth);
  const L = (x) => base + x || './';
  const link = (x) => (base + x) || './';
  const cur = (x) => (x === p ? ' aria-current="page"' : (x && p.startsWith(x) ? ' aria-current="true"' : ''));
  const html = `<!doctype html>
<html lang="en" ${theme ? `data-world="${theme}"` : ''}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${title}</title>
<meta name="description" content="${desc}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Merit Group Inc.">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:image" content="${base}share.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#F3EFE6">
<!-- <link rel="canonical" href="https://[confirmed-domain]/${p}"> add once the domain is confirmed -->
<link rel="icon" href="${base}assets/logo/favicon.png" type="image/png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;1,9..144,400;1,9..144,500&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${base}assets/css/style.css">
<script>document.documentElement.classList.add('js')</script>
${jsonld ? `<script type="application/ld+json">${jsonld}</script>` : ''}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="hdr" id="hdr">
  <div class="wrap hdr__in">
    <a class="brand" href="${link('')}" aria-label="Merit Group Inc. home"><img src="${base}assets/logo/logo-mark.png" alt="" width="63" height="42"><span>Merit Group <i>Inc.</i></span></a>
    <nav class="nav" id="nav" aria-label="Main">
      ${NAV.map(([n, x]) => {
        if (x === 'industries/') {
          return `<div class="nav__dd"><a href="${link(x)}"${cur(x)}>${n}<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></a>
        <div class="nav__menu">${WORLDS.map((w) => `<a href="${link(w.path)}" style="--c:${w.color}"><i></i>${w.name}</a>`).join('')}</div></div>`;
        }
        return `<a href="${link(x)}"${x === '' ? (p === '' ? ' aria-current="page"' : '') : cur(x)}>${n}</a>`;
      }).join('\n      ')}
      <a class="btn btn--sm nav__cta" href="${link('contact/')}">Contact Us</a>
    </nav>
    <button class="burger" id="burger" aria-expanded="false" aria-controls="nav" aria-label="Menu"><span></span><span></span></button>
  </div>
</header>
<main id="main">
${body}
</main>
<footer class="ftr">
  <div class="wrap ftr__cta">
    <h2>Let's build something meaningful together.</h2>
    <div class="row"><a class="btn btn--light" href="${link('employers/#hire')}">Submit hiring requirements${ARROW}</a><a class="btn btn--ghost" href="${link('candidates/#resume')}">Submit your resume${ARROW}</a></div>
  </div>
  <div class="wrap ftr__grid">
    <div class="ftr__brand">
      <img src="${base}assets/logo/logo-full-dark.png" alt="Merit Group Inc." width="220" height="100">
      <p>Experience Across All Industries.</p>
    </div>
    <div><h3>Industries</h3><ul>${WORLDS.map((w) => `<li><a href="${link(w.path)}">${w.name}</a></li>`).join('')}</ul></div>
    <div><h3>Company</h3><ul><li><a href="${link('about/')}">About Us</a></li><li><a href="${link('services/')}">Our Services</a></li><li><a href="${link('careers/')}">Careers</a></li><li><a href="${link('insights/')}">Insights &amp; Resources</a></li></ul></div>
    <div><h3>Work with us</h3><ul><li><a href="${link('employers/')}">For Employers</a></li><li><a href="${link('candidates/')}">For Candidates</a></li><li><a href="${link('contact/')}">Contact Us</a></li><li><a data-linkedin href="${link('contact/')}">LinkedIn [to be added]</a></li></ul></div>
  </div>
  <div class="wrap ftr__legal"><span>&copy; 2026 Merit Group Inc.</span><span><a href="${link('privacy/')}">Privacy</a> · <a href="${link('terms/')}">Terms</a> · <a href="${link('credits/')}">Photograph credits</a></span></div>
</footer>
<script src="${base}assets/js/config.js"></script>
<script src="${base}assets/js/main.js"></script>
<script src="/options-switch.js"></script>
</body>
</html>`;
  const out = path.join(ROOT, p, 'index.html');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
  console.log('wrote', (p || '/') + 'index.html', html.length);
}

/* ---------- helpers ---------- */
const lk = (p, x) => ('../'.repeat(p ? p.split('/').filter(Boolean).length : 0) + x) || './';

function field({ id, name, label, type = 'text', req = true, opts, wide, ph = '', accept, help, auto }) {
  const rq = req ? ' required' : '';
  const star = req ? ' <span class="req" aria-hidden="true">*</span>' : '';
  let ctl;
  if (opts) ctl = `<select id="${id}" name="${name}"${rq}><option value="">Select…</option>${opts.map((o) => `<option>${o}</option>`).join('')}</select>`;
  else if (type === 'textarea') ctl = `<textarea id="${id}" name="${name}" rows="4"${rq} placeholder="${ph}"></textarea>`;
  else ctl = `<input id="${id}" name="${name}" type="${type}"${rq} placeholder="${ph}"${accept ? ` accept="${accept}"` : ''}${auto ? ` autocomplete="${auto}"` : ''}>`;
  return `<div class="fld${wide ? ' fld--wide' : ''}"><label for="${id}">${label}${star}</label>${ctl}${help ? `<small>${help}</small>` : ''}<p class="err" id="${id}-e" hidden></p></div>`;
}
const INDUSTRIES = WORLDS.map((w) => w.name);
const consent = (p, id) => `<div class="fld fld--wide fld--check"><label><input type="checkbox" id="${id}" name="consent" required> <span>I agree that Merit Group Inc. may use these details to respond to me, as described in the <a href="${lk(p, 'privacy/')}">Privacy Policy</a>. <span class="req" aria-hidden="true">*</span></span></label><p class="err" id="${id}-e" hidden></p></div>`;
const hp = '<div class="hp" aria-hidden="true"><label>Leave this empty<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>';
const formEnd = (label) => `<div class="fld fld--wide"><button class="btn btn--lg" type="submit">${label}${ARROW}</button></div><p class="status fld--wide" role="status" aria-live="polite" data-status></p>`;

const employerForm = (p) => `<form class="form" novalidate data-form="employer" data-success="Thank you. Your hiring requirements have been received.">
  ${field({ id: 'e-name', name: 'name', label: 'Full Name', auto: 'name' })}
  ${field({ id: 'e-company', name: 'company', label: 'Company Name', auto: 'organization' })}
  ${field({ id: 'e-email', name: 'email', label: 'Business Email', type: 'email', auto: 'email' })}
  ${field({ id: 'e-phone', name: 'phone', label: 'Phone Number', type: 'tel', req: false, auto: 'tel' })}
  ${field({ id: 'e-ind', name: 'industry', label: 'Industry', opts: INDUSTRIES })}
  ${field({ id: 'e-role', name: 'role', label: 'Position / Role Required' })}
  ${field({ id: 'e-type', name: 'employment_type', label: 'Employment Type', opts: ['Permanent / Direct hire', 'Contract', 'Contract-to-hire', 'Not sure yet'] })}
  ${field({ id: 'e-exp', name: 'experience', label: 'Experience Requirements', req: false, ph: 'For example, 5+ years' })}
  ${field({ id: 'e-loc', name: 'location', label: 'Job Location', req: false })}
  ${field({ id: 'e-jd', name: 'job_description', label: 'Job Description', type: 'textarea', wide: true })}
  ${field({ id: 'e-more', name: 'additional', label: 'Additional Requirements', type: 'textarea', req: false, wide: true })}
  ${consent(p, 'e-consent')}${hp}${formEnd('Submit hiring requirements')}
</form>`;

const candidateForm = (p) => `<form class="form" novalidate data-form="candidate" data-success="Thank you. Your details have been received. Registration does not guarantee a job or an interview." enctype="multipart/form-data">
  ${field({ id: 'c-name', name: 'name', label: 'Full Name', auto: 'name' })}
  ${field({ id: 'c-email', name: 'email', label: 'Email', type: 'email', auto: 'email' })}
  ${field({ id: 'c-phone', name: 'phone', label: 'Phone Number', type: 'tel', req: false, auto: 'tel' })}
  ${field({ id: 'c-loc', name: 'location', label: 'Location', auto: 'address-level2' })}
  ${field({ id: 'c-ind', name: 'industry', label: 'Target Industry', opts: INDUSTRIES })}
  ${field({ id: 'c-role', name: 'target_role', label: 'Target Role' })}
  ${field({ id: 'c-skills', name: 'skills', label: 'Skills', type: 'textarea', wide: true, ph: 'Key skills and tools' })}
  ${field({ id: 'c-exp', name: 'experience', label: 'Experience', type: 'textarea', wide: true, ph: 'A short summary of your experience' })}
  ${field({ id: 'c-li', name: 'linkedin', label: 'LinkedIn Profile', type: 'url', req: false, ph: 'https://' })}
  ${field({ id: 'c-cv', name: 'resume', label: 'Resume Upload', type: 'file', req: false, accept: '.pdf,.doc,.docx', help: 'PDF, DOC or DOCX, up to 5 MB.' })}
  ${consent(p, 'c-consent')}${hp}${formEnd('Submit your resume')}
</form>`;

const contactForm = (p) => `<form class="form" novalidate data-form="contact" data-success="Thank you. Your message has been received.">
  ${field({ id: 'k-name', name: 'name', label: 'Full Name', auto: 'name' })}
  ${field({ id: 'k-email', name: 'email', label: 'Email', type: 'email', auto: 'email' })}
  ${field({ id: 'k-phone', name: 'phone', label: 'Phone Number', type: 'tel', req: false, auto: 'tel' })}
  ${field({ id: 'k-cat', name: 'category', label: 'Inquiry Category', opts: ['Business inquiry', 'Recruitment partnership inquiry', 'Candidate inquiry', 'Other'] })}
  ${field({ id: 'k-subj', name: 'subject', label: 'Subject', wide: true })}
  ${field({ id: 'k-msg', name: 'message', label: 'Message', type: 'textarea', wide: true })}
  ${consent(p, 'k-consent')}${hp}${formEnd('Send message')}
</form>`;

const hero = (p, { eyebrow, h1, lead, ctas = '', theme = '', scene = '' }) => `<section class="phero"${theme ? ` data-world="${theme}"` : ''}>
  <div class="phero__bg" aria-hidden="true"><i></i></div>
  <div class="wrap phero__in">
    <p class="eyebrow">${eyebrow}</p>
    <h1>${h1}</h1>
    <p class="lead">${lead}</p>
    ${ctas}
  </div>
</section>`;

/* ---------- HOME : The Merit Index ---------- */
function symbolOf(name) {
  const w = name.replace(/[^A-Za-z0-9 &-]/g, '').split(/[\s&-]+/).filter(Boolean);
  if (w.length === 1) return w[0][0].toUpperCase() + (w[0][1] || '').toLowerCase();
  return w[0][0].toUpperCase() + w[1][0].toLowerCase();
}
function indexCells() {
  const cells = [];
  for (const w of WORLDS) {
    if (w.groups) for (const [g, roles] of w.groups) for (const r of roles) cells.push({ w, g, r });
    else for (const r of w.roles) cells.push({ w, g: 'Example role', r });
  }
  return cells;
}

function home() {
  const p = '';
  const cells = indexCells();
  const cellHtml = cells.map((c, i) => `<button class="cell" type="button" data-k="${c.w.key}" data-n="${String(i + 1).padStart(2, '0')}" data-sym="${symbolOf(c.r)}" data-name="${c.r.replace(/"/g, '&quot;')}" data-ind="${c.w.name.replace(/"/g, '&quot;')}" data-g="${c.g.replace(/"/g, '&quot;')}" data-hire="${lk(p, 'employers/')}?industry=${encodeURIComponent(c.w.name)}&role=${encodeURIComponent(c.r)}#hire" data-apply="${lk(p, 'candidates/')}?industry=${encodeURIComponent(c.w.name)}&role=${encodeURIComponent(c.r)}#resume" style="--c:${c.w.color}" aria-label="${c.r}, ${c.w.name}"><small>${String(i + 1).padStart(2, '0')}</small><b>${symbolOf(c.r)}</b><span>${c.r}</span></button>`).join('');
  const filters = `<button class="lf on" data-f="all" type="button">All <em>${cells.length}</em></button>` + WORLDS.map((w) => `<button class="lf" data-f="${w.key}" type="button" style="--c:${w.color}"><i></i>${w.short} <em>${cells.filter((c) => c.w.key === w.key).length}</em></button>`).join('');
  const slats = WORLDS.map((w) => `<a class="slat" href="${lk(p, w.path)}" style="--c:${w.color}">
      <img src="${photoFile(w.photo)}" alt="${w.photoAlt}" width="960" height="640" loading="lazy">
      <span class="slat__n">${w.num}</span>
      <span class="slat__v">${w.short}</span>
      <span class="slat__in"><b>${w.name}</b><em>${w.head}</em><span class="slat__go">${w.cta}${ARROW}</span></span>
    </a>`).join('');
  const svc = SERVICES.map((s, i) => `<li class="cat rv"><a href="${lk(p, 'services/')}"><span class="cat__n">${String(i + 1).padStart(2, '0')}</span><span class="cat__t">${s[0]}</span><span class="cat__d">${s[1]}</span><span class="cat__a">${ARROW}</span></a></li>`).join('');
  const steps = STEPS.map((s, i) => `<li class="prot rv"><span class="prot__n">${String(i + 1).padStart(2, '0')}</span><div><h3>${s[0]}</h3><p>${s[1]}</p></div></li>`).join('');
  const manifesto = 'Behind every platform, laboratory, farm and finance team are people. We recruit with that in mind: understanding the business first, then connecting the right professionals to it.';
  const mf = manifesto.split(' ').map((w) => `<span>${w}</span>`).join(' ');
  const models = ['Permanent', 'Contract', 'Contract-to-hire', 'Executive search', 'Talent acquisition / RPO'];
  const tick = [...models, ...models].map((m) => `<span>${m}</span><i>✦</i>`).join('');
  const body = `
<section class="hero" id="top">
  <div class="wrap">
    <p class="mono hero__k"><span>Merit Group Inc.</span><span>Experience Across All Industries</span></p>
    <h1 class="hero__h">Every industry<br>runs on <em>people<svg class="scribble" viewBox="0 0 320 24" preserveAspectRatio="none" aria-hidden="true"><path d="M3 15C60 5 120 4 200 9s90 4 117 1"/></svg></em></h1>
    <div class="hero__b">
      <p class="hero__lead">Merit Group Inc. is a multi-industry staffing and workforce solutions partner. We connect organizations with professionals across technology, business, agriculture and life sciences.</p>
      <div class="row"><a class="btn btn--lg" href="${lk(p, 'employers/')}">I'm hiring${ARROW}</a><a class="btn btn--lg btn--line" href="${lk(p, 'candidates/')}">I'm looking for a role${ARROW}</a></div>
    </div>
    <div class="seal" aria-hidden="true"><svg viewBox="0 0 200 200"><defs><path id="circ" d="M100 100m-78 0a78 78 0 1 1 156 0a78 78 0 1 1-156 0"/></defs><text><textPath href="#circ" startOffset="0">MERIT GROUP INC. · FOUR INDUSTRIES · ONE PARTNER · </textPath></text></svg><img src="assets/logo/logo-mark.png" alt="" width="63" height="42"></div>
  </div>
  <div class="ticker" aria-label="Hiring models"><div class="ticker__t">${tick}</div></div>
</section>

<section class="index" id="index">
  <div class="wrap">
    <header class="head rv"><p class="mono">The Merit Index</p><h2>The periodic table of talent.</h2><p>${cells.length} specializations across four industries. Move over the table, pick one, and send a brief or your profile straight from it.</p></header>
    <div class="index__grid">
      <aside class="spec" aria-live="polite">
        <div class="lfs" role="group" aria-label="Filter by industry">${filters}</div>
        <div class="card" id="spec" style="--c:${cells[0].w.color}">
          <div class="card__top"><span class="card__n" id="sN">01</span><span class="card__ind" id="sI"><i></i>${cells[0].w.name}</span></div>
          <div class="card__sym" id="sS">${symbolOf(cells[0].r)}</div>
          <h3 id="sT">${cells[0].r}</h3>
          <p class="card__g" id="sG">${cells[0].g}</p>
          <p class="note">Target recruitment category, not a confirmed vacancy.</p>
          <div class="row"><a class="btn btn--sm" id="sH" href="#">Hire this role${ARROW}</a><a class="btn btn--sm btn--line" id="sA" href="#">Apply for this field${ARROW}</a></div>
        </div>
      </aside>
      <div class="table" id="table" role="group" aria-label="Specializations">${cellHtml}</div>
    </div>
  </div>
</section>

<section class="slats" id="industries">
  <div class="wrap"><header class="head rv"><p class="mono">Four industries</p><h2>Choose a field. Step inside.</h2></header></div>
  <div class="wrap wrap--wide"><div class="slatrow">${slats}</div></div>
</section>

<section class="mani" id="manifesto"><div class="wrap"><p class="mono">Our belief</p><p class="mani__t" id="mani">${mf}</p><a class="link" href="${lk(p, 'about/')}">About Merit Group${ARROW}</a></div></section>

<section class="sec sec--paper2" id="services">
  <div class="wrap">
    <header class="head rv"><p class="mono">Services catalogue</p><h2>The right talent. The right connection. The right solution.</h2></header>
    <ul class="catalog">${svc}</ul>
  </div>
</section>

<section class="sec" id="process">
  <div class="wrap protwrap">
    <div class="protwrap__h"><p class="mono">Recruitment protocol</p><h2>From requirement to the right connection.</h2><p>Seven steps. We listen first, and we stay in touch after.</p></div>
    <ol class="prots">${steps}</ol>
  </div>
</section>

<section class="pick" id="paths">
  <div class="wrap">
    <a class="pick__a" href="${lk(p, 'employers/')}"><span class="mono">For employers</span><b>Build the team that moves your business forward<span class="pick__arr">→</span></b></a>
    <a class="pick__a" href="${lk(p, 'candidates/')}"><span class="mono">For candidates</span><b>Your next opportunity starts with a connection<span class="pick__arr">→</span></b></a>
  </div>
</section>`;
  shell({
    p, title: 'Merit Group Inc. | Staffing, Recruitment & Workforce Solutions',
    desc: 'Merit Group Inc. connects organizations with talented professionals across Information Technology, Non-IT & Professional Services, Agriculture & Agritech, and Biomedical & Life Sciences.',
    body,
    jsonld: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Organization', name: 'Merit Group Inc.', slogan: 'Experience Across All Industries' }),
  });
}

/* ---------- INDUSTRY ---------- */
function industries() {
  const p = 'industries/';
  shell({
    p, title: 'Industries | Merit Group Inc.', desc: 'Merit Group Inc. recruits across four industries: Information Technology, Non-IT & Professional Services, Agriculture & Agritech, and Biomedical & Life Sciences.',
    body: hero(p, { eyebrow: 'Industries', h1: 'Four worlds of expertise.', lead: 'Each industry has its own people, language and pace. Choose a world to see what we recruit for.', scene: 'universe-lite' })
      + `<section class="sec"><div class="wrap"><div class="cards4">${WORLDS.map((w) => `<a class="wcard rv" href="${lk(p, w.path)}" style="--c:${w.color};--ink:${w.ink}"><span class="wcard__n">${w.num}</span><h3>${w.name}</h3><p>${w.desc}</p><span class="wcard__go">${w.cta}${ARROW}</span></a>`).join('')}</div></div></section>`,
  });
  for (const w of WORLDS) {
    const q = `${w.path}`;
    const specs = w.groups
      ? `<div class="groups">${w.groups.map(([g, r]) => `<div class="group rv"><h3>${g}</h3><ul>${r.map((x) => `<li>${x}</li>`).join('')}</ul></div>`).join('')}</div>
         <h3 class="sub">Additional areas</h3><ul class="chips chips--lg">${w.extra.map((x) => `<li>${x}</li>`).join('')}</ul>`
      : `<ul class="chips chips--lg">${w.list.map((x) => `<li>${x}</li>`).join('')}</ul>
         <h3 class="sub">Example roles</h3><ul class="chips chips--lg chips--solid">${w.roles.map((x) => `<li>${x}</li>`).join('')}</ul>`;
    shell({
      p: q, title: w.seoTitle, desc: w.seoDesc, theme: w.key,
      body: `<section class="phero phero--world" data-world="${w.key}" style="--c:${w.color};--ink:${w.ink}">
  <div class="phero__bg" aria-hidden="true"><i></i></div>
  <div class="wrap phero__in phero__grid">
    <div>
      <p class="eyebrow">${w.name}</p>
      <h1>${w.head}</h1>
      <p class="lead">${w.desc}</p>
      <div class="row"><a class="btn btn--lg btn--gold" href="${lk(q, 'employers/')}?industry=${encodeURIComponent(w.name)}#hire">Submit hiring requirements${ARROW}</a><a class="btn btn--lg btn--ghost" href="${lk(q, 'candidates/')}?industry=${encodeURIComponent(w.name)}#resume">Submit your resume${ARROW}</a></div>
    </div>
    <figure class="phero__ph"><img src="${lk(q, photoFile(w.photo))}" alt="${w.photoAlt}" width="960" height="640"></figure>
  </div>
</section>
<section class="sec" style="--c:${w.color};--ink:${w.ink}">
  <div class="wrap">
    <header class="sec__head"><p class="eyebrow">Specializations</p><h2>What we recruit for in ${w.name}.</h2><p class="note">These are target recruitment categories, not confirmed vacancies.</p></header>
    ${specs}
  </div>
</section>
<section class="sec sec--photo" style="--c:${w.color};--ink:${w.ink}">
  <div class="wrap sec__in photo__grid">
    <img class="rv" src="${lk(q, photoFile(w.photo))}" alt="${w.photoAlt}" width="960" height="640" loading="lazy">
    <div><p class="eyebrow">Next step</p><h2>${w.cta.replace(/^E/, 'E')}.</h2><p>Tell us about the role you are hiring for, or share your profile if you are a professional in this field. We do not promise employment or interviews.</p>
    <div class="row"><a class="btn" href="${lk(q, 'employers/')}?industry=${encodeURIComponent(w.name)}#hire">For employers${ARROW}</a><a class="btn btn--outline" href="${lk(q, 'candidates/')}?industry=${encodeURIComponent(w.name)}#resume">For candidates${ARROW}</a></div></div>
  </div>
</section>
<section class="sec sec--tight"><div class="wrap"><p class="otherworlds">Explore another world: ${WORLDS.filter((x) => x.key !== w.key).map((x) => `<a href="${lk(q, x.path)}" style="--c:${x.color}">${x.name}</a>`).join('')}</p></div></section>`,
    });
  }
}

/* ---------- ABOUT ---------- */
function about() {
  const p = 'about/';
  shell({
    p, title: 'About Merit Group Inc. | Staffing and Workforce Solutions', desc: 'Merit Group Inc. is a multi-industry staffing and workforce solutions company connecting exceptional talent with evolving business needs.',
    body: hero(p, { eyebrow: 'About Merit Group', h1: 'We believe the right connection can change everything.', lead: 'Merit Group Inc. is a multi-industry staffing and workforce solutions company committed to bridging the gap between exceptional talent and evolving business needs.', scene: 'universe-lite' })
      + `<section class="sec"><div class="wrap sec__in about__cols"><p class="big">Through industry-focused recruitment, strategic talent acquisition and a people-first approach, we aim to help organizations build stronger teams while supporting professionals in achieving meaningful career growth.</p>
      <img class="rv" src="${lk(p, photoFile("f146465733"))}" alt="A woman in a cream blazer presenting to a seated group" width="960" height="540" loading="lazy"></div></section>
<section class="sec sec--tint"><div class="wrap sec__in mv"><article class="mv__c rv" style="--c:${COLORS.tech}"><p class="eyebrow">Mission</p><p>To connect talented professionals with meaningful opportunities and empower organizations through reliable, personalized and industry-focused workforce solutions.</p></article>
      <article class="mv__c rv" style="--c:${COLORS.pro}"><p class="eyebrow">Vision</p><p>To become a globally recognized workforce solutions partner, distinguished by professionalism, integrity, innovation and excellence across diverse industries.</p></article></div></section>
<section class="sec"><div class="wrap"><header class="sec__head center"><p class="eyebrow">Core values</p><h2>What guides the work.</h2></header>
<ul class="values">${VALUES.map((v, i) => `<li class="rv" style="--c:${Object.values(COLORS)[i % 5]}"><b>${String(i + 1).padStart(2, '0')}</b>${v}</li>`).join('')}</ul></div></section>`,
  });
}

/* ---------- SERVICES ---------- */
function services() {
  const p = 'services/';
  shell({
    p, title: 'Our Services | Merit Group Inc.', desc: 'Permanent, contract and contract-to-hire staffing, executive search, talent acquisition and career services from Merit Group Inc.',
    body: hero(p, { eyebrow: 'Our services', h1: 'The right talent. The right connection. The right solution.', lead: 'Ten services for employers and for professionals, from direct hire to interview preparation.', scene: 'universe-lite' })
      + `<section class="sec"><div class="wrap"><div class="svcgrid">${SERVICES.map((s, i) => {
        const c = [COLORS.tech, COLORS.violet, COLORS.pro, COLORS.agri, COLORS.bio][i % 5];
        return `<article class="svccard rv" style="--c:${c}"><span class="svccard__n">${String(i + 1).padStart(2, '0')}</span><h3>${s[0]}</h3><p>${s[1]}</p><button class="more" type="button" aria-expanded="false" aria-controls="sv${i}">Learn more<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button><div class="svccard__more" id="sv${i}" hidden><p>${s[2]}</p></div></article>`;
      }).join('')}</div></div></section>
<section class="sec sec--tint process"><div class="wrap"><header class="sec__head center"><p class="eyebrow">Recruitment process</p><h2>From requirement to the right connection.</h2></header><ol class="steps">${STEPS.map((s, i) => `<li class="step rv" style="--i:${i}"><span class="step__n">${i + 1}</span><h3>${s[0]}</h3><p>${s[1]}</p></li>`).join('')}</ol></div></section>`,
  });
}

/* ---------- EMPLOYERS ---------- */
function employers() {
  const p = 'employers/';
  const hl = ['Requirement understanding', 'Industry-focused sourcing', 'Candidate screening', 'Shortlisting', 'Interview coordination', 'Recruitment partnerships'];
  shell({
    p, title: 'For Employers | Merit Group Inc.', desc: 'Submit your hiring requirements to Merit Group Inc. We focus on understanding your business and connecting you with suitable talent.',
    body: hero(p, { eyebrow: 'For employers', h1: 'Build the team that moves your business forward.', lead: 'Whether expanding your workforce or seeking specialized professionals, Merit Group Inc. focuses on understanding your business requirements and connecting you with suitable talent.', scene: 'universe-lite', ctas: `<div class="row"><a class="btn btn--lg" href="#hire">Submit hiring requirements${ARROW}</a></div>` })
      + `<section class="sec"><div class="wrap"><ul class="values values--3">${hl.map((v, i) => `<li class="rv" style="--c:${Object.values(COLORS)[i % 5]}"><b>${String(i + 1).padStart(2, '0')}</b>${v}</li>`).join('')}</ul></div></section>
<section class="sec sec--tint" id="hire"><div class="wrap wrap--narrow"><header class="sec__head"><p class="eyebrow">Employer inquiry</p><h2>Tell us what you need.</h2><p>Fields marked * are required. We reply to the business email you give.</p></header><div class="formcard">${employerForm(p)}</div></div></section>`,
  });
}

/* ---------- CANDIDATES ---------- */
function candidates() {
  const p = 'candidates/';
  const sup = ['Resume Development', 'Career Guidance', 'Profile Optimization', 'Interview Preparation', 'Opportunity Identification', 'Recruitment Network Connections'];
  shell({
    p, title: 'For Candidates | Merit Group Inc.', desc: "Explore professional opportunities across diverse industries through Merit Group Inc.'s people-first recruitment approach.",
    body: hero(p, { eyebrow: 'For candidates', h1: 'Your next opportunity starts with a connection.', lead: "Explore professional opportunities across diverse industries through Merit Group Inc.'s people-first recruitment approach.", scene: 'universe-lite', ctas: `<div class="row"><a class="btn btn--lg" href="#resume">Submit your resume${ARROW}</a></div>` })
      + `<section class="sec"><div class="wrap"><header class="sec__head center"><p class="eyebrow">Career support</p><h2>Help at every step.</h2></header><ul class="values values--3">${sup.map((v, i) => `<li class="rv" style="--c:${Object.values(COLORS)[i % 5]}"><b>${String(i + 1).padStart(2, '0')}</b>${v}</li>`).join('')}</ul></div></section>
<section class="sec sec--tint" id="resume"><div class="wrap wrap--narrow"><header class="sec__head"><p class="eyebrow">Candidate registration</p><h2>Share your profile.</h2><p>Registering does not guarantee a job or an interview. Any fee for career consulting is stated separately from recruitment.</p></header><div class="formcard">${candidateForm(p)}</div></div></section>`,
  });
}

/* ---------- CAREERS ---------- */
function careers() {
  const p = 'careers/';
  const cards = WORLDS.map((w) => `<article class="areacard rv" data-ind="${w.key}" style="--c:${w.color};--ink:${w.ink}"><h3>${w.name}</h3><ul class="chips">${(w.groups ? w.groups.map((g) => g[0]) : w.list).slice(0, 8).map((x) => `<li>${x}</li>`).join('')}</ul><a class="more" href="${lk(p, 'candidates/')}?industry=${encodeURIComponent(w.name)}#resume">Share your profile${ARROW}</a></article>`).join('');
  shell({
    p, title: 'Careers | Merit Group Inc.', desc: 'Explore the industries Merit Group Inc. recruits for and register your career interest.',
    body: hero(p, { eyebrow: 'Careers', h1: "Explore what's possible.", lead: 'There are no live vacancies published here yet. Tell us the industry and role you are interested in and we will stay in touch as opportunities open.', scene: 'universe-lite', ctas: `<div class="row"><a class="btn btn--lg" href="${lk(p, 'candidates/')}#resume">Register your interest${ARROW}</a></div>` })
      + `<section class="sec"><div class="wrap"><header class="sec__head"><p class="eyebrow">General career interest</p><h2>Areas we recruit for.</h2><p class="note">These are target recruitment areas, not confirmed vacancies. Verified vacancies will appear here with filters for industry, category, location and employment type once supplied.</p></header>
      <div class="filters" role="group" aria-label="Filter by industry"><button class="fchip on" data-f="all">All industries</button>${WORLDS.map((w) => `<button class="fchip" data-f="${w.key}" style="--c:${w.color}">${w.short}</button>`).join('')}</div>
      <div class="cards2" id="areas">${cards}</div></div></section>
<section class="sec sec--tint"><div class="wrap"><header class="sec__head center"><p class="eyebrow">Application process</p><h2>How it works.</h2></header>
<ol class="steps steps--4">${['Share your profile', 'We review it against the areas we recruit for', 'We get in touch if there is a relevant opportunity', 'Interview coordination and next steps'].map((s, i) => `<li class="step rv" style="--i:${i}"><span class="step__n">${i + 1}</span><h3>${s}</h3></li>`).join('')}</ol></div></section>`,
  });
}

/* ---------- INSIGHTS ---------- */
function insights() {
  const p = 'insights/';
  const cats = [...new Set(TOPICS.map((t) => t[1]))];
  shell({
    p, title: 'Insights & Resources | Merit Group Inc.', desc: 'Career and workforce insights from Merit Group Inc.: topics in preparation across technology, business, agriculture and life sciences.',
    body: hero(p, { eyebrow: 'Insights & Resources', h1: 'Ideas for people who build careers and teams.', lead: 'We publish only researched and reviewed content. The topics below are in preparation and are not yet published.', scene: 'universe-lite' })
      + `<section class="sec"><div class="wrap"><div class="tools"><label class="search"><span class="sr">Search topics</span><input id="topicSearch" type="search" placeholder="Search topics"></label>
      <div class="filters" role="group" aria-label="Filter by category"><button class="fchip on" data-f="all">All</button>${cats.map((c) => `<button class="fchip" data-f="${c}">${c}</button>`).join('')}</div></div>
      <div class="cards3" id="topics">${TOPICS.map(([t, c, k]) => `<article class="topic rv" data-cat="${c}" data-t="${t.toLowerCase()}" style="--c:${COLORS[k]}"><span class="badge">In preparation</span><p class="eyebrow">${c}</p><h3>${t[0].toUpperCase() + t.slice(1)}</h3><p>An article is being prepared and will be published after review.</p></article>`).join('')}</div>
      <p class="empty" id="topicEmpty" hidden>No topics match your search.</p></div></section>`,
  });
}

/* ---------- CONTACT ---------- */
function contact() {
  const p = 'contact/';
  shell({
    p, title: 'Contact Merit Group Inc.', desc: 'Contact Merit Group Inc. about hiring, recruitment partnerships or career support.',
    body: hero(p, { eyebrow: 'Contact', h1: "Let's build something meaningful together.", lead: 'Tell us whether you are hiring, exploring a partnership or looking for your next step.', scene: 'universe-lite' })
      + `<section class="sec"><div class="wrap sec__in contact__grid"><div class="formcard">${contactForm(p)}</div>
      <aside class="details"><h3>Company details</h3><p class="note">These details are placeholders until the company confirms them.</p>
      <dl><dt>Business email</dt><dd data-cfg="CONTACT_EMAIL">[to be added]</dd><dt>Telephone</dt><dd data-cfg="CONTACT_PHONE">[to be added]</dd><dt>Registered office</dt><dd>[to be added, when available]</dd><dt>LinkedIn</dt><dd data-cfg="LINKEDIN_URL" data-link>[company profile to be added]</dd></dl></aside></div></section>`,
  });
}

/* ---------- LEGAL + CREDITS ---------- */
function legal() {
  const draft = '<p class="note">Draft for legal review. Replace with the approved text before launch.</p>';
  shell({ p: 'privacy/', title: 'Privacy Policy | Merit Group Inc.', desc: 'How Merit Group Inc. handles personal data submitted through this website.',
    body: `<section class="sec doc"><div class="wrap wrap--narrow"><h1>Privacy Policy</h1>${draft}
<h2>What we collect</h2><p>When you use a form on this website we collect the details you enter, such as your name, contact details, role or industry interest, and, for candidates, your resume and profile information.</p>
<h2>How we use it</h2><p>We use these details to respond to your inquiry, to assess hiring requirements or career interest, and to contact you about relevant opportunities. We do not promise employment, interviews or placements.</p>
<h2>Sharing</h2><p>Candidate details may be shared with employers or partners only for recruitment purposes related to your interest. [Confirm with the company before publishing.]</p>
<h2>Retention and your rights</h2><p>[Retention periods and the contact route for access, correction and deletion requests to be confirmed.]</p>
<h2>Contact</h2><p>[Privacy contact email to be added.]</p></div></section>` });
  shell({ p: 'terms/', title: 'Terms of Use | Merit Group Inc.', desc: 'Terms of use for the Merit Group Inc. website.',
    body: `<section class="sec doc"><div class="wrap wrap--narrow"><h1>Terms of Use</h1>${draft}
<h2>Using this website</h2><p>The information on this website is general. Specializations and example roles describe target recruitment categories, not confirmed vacancies.</p>
<h2>No guarantee</h2><p>Submitting a resume or registering interest does not guarantee a job, an interview or a placement. Any fee for career consulting is stated separately from recruitment.</p>
<h2>Liability and governing law</h2><p>[To be confirmed by the company and its legal adviser.]</p></div></section>` });
  const p = 'credits/';
  const used = new Set(['f146465733', 'f84890870', 'f126977169', ...WORLDS.map((w) => w.photo)]);
  shell({ p, title: 'Photograph Credits | Merit Group Inc.', desc: 'Photographers and licences for the stand-in photographs on the Merit Group Inc. website.',
    body: `<section class="sec doc"><div class="wrap"><h1>Photograph credits</h1><p>These are licensed stand-in photographs from Wikimedia Commons. They will be replaced with Merit Group's own photography.</p>
<ul class="credits">${credits.filter((c) => used.has(c.id)).map((c) => `<li><img src="assets/img/photo-${c.id}-960.jpg" alt="" width="240" height="160" loading="lazy"><span><a href="${c.page}">${c.by}</a><br><a href="${c.licenceUrl}">${c.licence}</a>, via ${c.source}</span></li>`).join('').replaceAll('src="assets', 'src="../assets')}</ul></div></section>` });
}

home(); industries(); about(); services(); employers(); candidates(); careers(); insights(); contact(); legal();

const pages = ['', 'about/', 'services/', 'industries/', ...WORLDS.map((w) => w.path), 'employers/', 'candidates/', 'careers/', 'insights/', 'contact/', 'privacy/', 'terms/'];
fs.writeFileSync(path.join(ROOT, 'robots.txt'), 'User-agent: *\nAllow: /\n# Sitemap: https://[confirmed-domain]/sitemap.xml\n');
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((x) => `  <url><loc>https://[confirmed-domain]/${x}</loc></url>`).join('\n')}\n</urlset>\n`);
