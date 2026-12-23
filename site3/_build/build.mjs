// Option 3 – MERITVERSE. Run: node _build/build.mjs  (from site3/)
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
<meta name="theme-color" content="#F7F7F2">
<!-- <link rel="canonical" href="https://[confirmed-domain]/${p}"> add once the domain is confirmed -->
<link rel="icon" href="${base}assets/logo/favicon.png" type="image/png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Manrope:wght@600;700;800&family=Plus+Jakarta+Sans:wght@500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${base}assets/css/style.css">
<script>document.documentElement.classList.add('js')</script>
${jsonld ? `<script type="application/ld+json">${jsonld}</script>` : ''}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="hdr" id="hdr">
  <div class="hdr__in">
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
  <div class="progress" id="progress" aria-hidden="true"></div>
</header>
<main id="main">
${body}
</main>
<footer class="ftr">
  <div class="ftr__cta">
    <p class="eyebrow">Four industries. Infinite possibilities. One connected world.</p>
    <h2>Let's build something meaningful together.</h2>
    <div class="row"><a class="btn btn--light" href="${link('employers/#hire')}">Submit hiring requirements${ARROW}</a><a class="btn btn--ghost" href="${link('candidates/#resume')}">Submit your resume${ARROW}</a></div>
  </div>
  <div class="ftr__grid">
    <div class="ftr__brand">
      <img src="${base}assets/logo/logo-full.png" alt="Merit Group Inc." width="220" height="100">
      <p>Experience Across All Industries.</p>
    </div>
    <div><h3>Industries</h3><ul>${WORLDS.map((w) => `<li><a href="${link(w.path)}">${w.name}</a></li>`).join('')}</ul></div>
    <div><h3>Company</h3><ul><li><a href="${link('about/')}">About Us</a></li><li><a href="${link('services/')}">Our Services</a></li><li><a href="${link('careers/')}">Careers</a></li><li><a href="${link('insights/')}">Insights &amp; Resources</a></li></ul></div>
    <div><h3>Work with us</h3><ul><li><a href="${link('employers/')}">For Employers</a></li><li><a href="${link('candidates/')}">For Candidates</a></li><li><a href="${link('contact/')}">Contact Us</a></li><li><a data-linkedin href="${link('contact/')}">LinkedIn [to be added]</a></li></ul></div>
  </div>
  <div class="ftr__legal"><span>&copy; 2026 Merit Group Inc.</span><span><a href="${link('privacy/')}">Privacy</a> · <a href="${link('terms/')}">Terms</a> · <a href="${link('credits/')}">Photograph credits</a></span></div>
</footer>
<script src="${base}assets/js/config.js"></script>
<script src="${base}assets/js/scene.js"></script>
<script src="${base}assets/js/main.js"></script>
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
  ${scene ? `<canvas class="phero__cv" data-scene="${scene}" aria-hidden="true"></canvas>` : ''}
  <div class="phero__in">
    <p class="eyebrow">${eyebrow}</p>
    <h1 class="split">${h1}</h1>
    <p class="lead">${lead}</p>
    ${ctas}
  </div>
</section>`;

/* ---------- HOME ---------- */
function home() {
  const p = '';
  const worldCards = WORLDS.map((w) => `<a class="island" data-k="${w.key}" href="${lk(p, w.path)}" style="--c:${w.color}">
      <span class="island__orb"><b>${w.num}</b></span><span class="island__name">${w.short}</span><span class="island__sub">${w.theme}</span></a>`).join('');
  const panels = WORLDS.map((w, i) => `<article class="world rv" id="world-${w.key}" style="--c:${w.color};--ink:${w.ink}" data-world="${w.key}">
      <canvas class="world__cv" data-scene="${w.key}" aria-hidden="true"></canvas>
      <div class="world__txt">
        <p class="eyebrow">World ${w.num} · ${w.theme}</p>
        <h3>${w.head}</h3>
        <p>${w.desc}</p>
        <ul class="chips">${(w.groups ? w.groups.map((g) => g[0]) : w.list).slice(0, 6).map((x) => `<li>${x}</li>`).join('')}</ul>
        <a class="btn" href="${lk(p, w.path)}">${w.cta}${ARROW}</a>
      </div>
    </article>`).join('');
  const svc = SERVICES.map((s, i) => `<button class="svcbtn${i === 0 ? ' on' : ''}" role="tab" aria-selected="${i === 0}" aria-controls="svcpanel" data-i="${i}" style="--c:${[COLORS.tech, COLORS.violet, COLORS.pro, COLORS.agri, COLORS.bio][i % 5]}"><b>${String(i + 1).padStart(2, '0')}</b>${s[0]}</button>`).join('');
  const steps = STEPS.map((s, i) => `<li class="step rv" style="--i:${i}"><span class="step__n">${i + 1}</span><h3>${s[0]}</h3><p>${s[1]}</p></li>`).join('');
  const body = `
<section class="journey" id="top" data-journey>
  <div class="stage">
    <canvas id="universe" class="stage__cv" aria-hidden="true"></canvas>
    <div class="stage__glow" aria-hidden="true"></div>
    <div class="hero" id="heroText">
      <p class="eyebrow">Merit Group Inc. · Experience Across All Industries</p>
      <h1 class="split">The future of work is connected.</h1>
      <p class="hero__sub">Discover a world where talent meets opportunity.</p>
      <p class="hero__desc">Merit Group Inc. connects organizations with exceptional professionals across technology, business, agriculture and life sciences.</p>
      <div class="row"><a class="btn btn--lg" href="#worlds">Explore our world${ARROW}</a><a class="btn btn--lg btn--outline" href="${lk(p, 'employers/')}">Partner with Merit${ARROW}</a></div>
    </div>
    <div class="scene2" id="scene2" aria-hidden="false">
      <p class="eyebrow">Scene 02 · The connection</p>
      <h2>Different industries. Shared possibilities.</h2>
      <p>Every industry evolves through people, ideas and expertise. We bring these connections together.</p>
    </div>
    <a class="cue" href="#worlds"><span>Scroll to explore the universe</span><i></i></a>
  </div>
</section>

<section class="sec worlds" id="worlds" data-active="">
  <div class="sec__in">
    <header class="sec__head center"><p class="eyebrow">Scene 03 · Explore four worlds</p><h2>Four industries. One connected world.</h2><p>Hover or tap a world, then step inside.</p></header>
    <div class="orbit">
      <svg class="orbit__lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path d="M50 50 Q30 38 14 24"/><path d="M50 50 Q72 36 86 22"/><path d="M50 50 Q28 66 14 80"/><path d="M50 50 Q72 66 86 78"/>
      </svg>
      <div class="orbit__core"><img src="assets/logo/logo-mark.png" alt="Merit Group Inc." width="84" height="56"></div>
      ${worldCards}
      <p class="orbit__info" id="orbitInfo" aria-live="polite">Choose a world to see what we recruit for.</p>
    </div>
  </div>
</section>

<section class="sec sec--worlds" aria-label="The four industry worlds">
  <div class="sec__in sec__in--wide">${panels}</div>
</section>

<section class="sec human" id="human">
  <div class="sec__in human__grid">
    <div class="human__txt">
      <p class="eyebrow">Scene 04 · The human connection</p>
      <h2 class="split">Behind every successful business is exceptional talent.</h2>
      <p>Behind every platform, laboratory, farm and finance team are people. We recruit with that in mind: understanding the business, then connecting the right professionals to it.</p>
      <a class="btn" href="${lk(p, 'about/')}">About Merit Group${ARROW}</a>
    </div>
    <div class="human__pics">
      <img class="rv" src="${photoFile('f146465733')}" alt="A woman in a cream blazer presenting to a seated group in a meeting room" width="960" height="540" loading="lazy">
      <img class="rv" src="${photoFile('f84890870')}" alt="A scientist at a computer beside an electron microscope" width="960" height="558" loading="lazy">
      <img class="rv" src="${photoFile('f126977169')}" alt="A planted office lounge with sofas and wood-slat walls" width="960" height="593" loading="lazy">
    </div>
  </div>
</section>

<section class="sec about" id="about">
  <div class="sec__in">
    <header class="sec__head center"><p class="eyebrow">About Merit Group</p><h2>We believe the right connection can change everything.</h2></header>
    <div class="about__cols">
      <p>Merit Group Inc. is a multi-industry staffing and workforce solutions company committed to bridging the gap between exceptional talent and evolving business needs.</p>
      <p>Through industry-focused recruitment, strategic talent acquisition and a people-first approach, we aim to help organizations build stronger teams while supporting professionals in achieving meaningful career growth.</p>
    </div>
    <ul class="chips chips--lg center">${VALUES.map((v, i) => `<li style="--c:${Object.values(COLORS)[i % 5]}">${v}</li>`).join('')}</ul>
  </div>
</section>

<section class="sec services" id="services">
  <div class="sec__in">
    <header class="sec__head center"><p class="eyebrow">Scene 05 · The partnership</p><h2>The right talent. The right connection. The right solution.</h2></header>
    <div class="svcwrap">
      <div class="svclist" role="tablist" aria-label="Services">${svc}</div>
      <div class="svcpanel" id="svcpanel" role="tabpanel" data-services='${JSON.stringify(SERVICES).replace(/'/g, '&#39;')}'>
        <span class="svcpanel__n" id="svcN">01</span>
        <h3 id="svcT">${SERVICES[0][0]}</h3>
        <p id="svcD">${SERVICES[0][1]}</p>
        <p class="svcpanel__more" id="svcM">${SERVICES[0][2]}</p>
        <a class="btn btn--light" href="${lk(p, 'services/')}">Learn more${ARROW}</a>
      </div>
    </div>
  </div>
</section>

<section class="sec process" id="process">
  <div class="sec__in">
    <header class="sec__head center"><p class="eyebrow">Recruitment process</p><h2>From requirement to the right connection.</h2></header>
    <ol class="steps">${steps}</ol>
  </div>
</section>

<section class="sec split2" id="paths">
  <div class="sec__in split2__grid">
    <a class="path path--emp" href="${lk(p, 'employers/')}"><p class="eyebrow">For employers</p><h3>Build the team that moves your business forward.</h3><span class="btn btn--light">Submit hiring requirements${ARROW}</span></a>
    <a class="path path--can" href="${lk(p, 'candidates/')}"><p class="eyebrow">For candidates</p><h3>Your next opportunity starts with a connection.</h3><span class="btn btn--light">Submit your resume${ARROW}</span></a>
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
      + `<section class="sec"><div class="sec__in"><div class="cards4">${WORLDS.map((w) => `<a class="wcard rv" href="${lk(p, w.path)}" style="--c:${w.color};--ink:${w.ink}"><span class="wcard__n">${w.num}</span><h3>${w.name}</h3><p>${w.desc}</p><span class="wcard__go">${w.cta}${ARROW}</span></a>`).join('')}</div></div></section>`,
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
  <canvas class="phero__cv" data-scene="${w.key}" aria-hidden="true"></canvas>
  <div class="phero__in">
    <p class="eyebrow">World ${w.num} · ${w.theme}</p>
    <h1 class="split">${w.head}</h1>
    <p class="lead">${w.desc}</p>
    <div class="row"><a class="btn btn--lg" href="${lk(q, 'employers/')}?industry=${encodeURIComponent(w.name)}#hire">Submit hiring requirements${ARROW}</a><a class="btn btn--lg btn--outline" href="${lk(q, 'candidates/')}?industry=${encodeURIComponent(w.name)}#resume">Submit your resume${ARROW}</a></div>
  </div>
</section>
<section class="sec" style="--c:${w.color};--ink:${w.ink}">
  <div class="sec__in">
    <header class="sec__head"><p class="eyebrow">Specializations</p><h2>What we recruit for in ${w.name}.</h2><p class="note">These are target recruitment categories, not confirmed vacancies.</p></header>
    ${specs}
  </div>
</section>
<section class="sec sec--photo" style="--c:${w.color};--ink:${w.ink}">
  <div class="sec__in photo__grid">
    <img class="rv" src="${photoFile(w.photo)}" alt="${w.photoAlt}" width="960" height="640" loading="lazy">
    <div><p class="eyebrow">Next step</p><h2>${w.cta.replace(/^E/, 'E')}.</h2><p>Tell us about the role you are hiring for, or share your profile if you are a professional in this field. We do not promise employment or interviews.</p>
    <div class="row"><a class="btn" href="${lk(q, 'employers/')}?industry=${encodeURIComponent(w.name)}#hire">For employers${ARROW}</a><a class="btn btn--outline" href="${lk(q, 'candidates/')}?industry=${encodeURIComponent(w.name)}#resume">For candidates${ARROW}</a></div></div>
  </div>
</section>
<section class="sec sec--tight"><div class="sec__in"><p class="otherworlds">Explore another world: ${WORLDS.filter((x) => x.key !== w.key).map((x) => `<a href="${lk(q, x.path)}" style="--c:${x.color}">${x.name}</a>`).join('')}</p></div></section>`,
    });
  }
}

/* ---------- ABOUT ---------- */
function about() {
  const p = 'about/';
  shell({
    p, title: 'About Merit Group Inc. | Staffing and Workforce Solutions', desc: 'Merit Group Inc. is a multi-industry staffing and workforce solutions company connecting exceptional talent with evolving business needs.',
    body: hero(p, { eyebrow: 'About Merit Group', h1: 'We believe the right connection can change everything.', lead: 'Merit Group Inc. is a multi-industry staffing and workforce solutions company committed to bridging the gap between exceptional talent and evolving business needs.', scene: 'universe-lite' })
      + `<section class="sec"><div class="sec__in about__cols"><p class="big">Through industry-focused recruitment, strategic talent acquisition and a people-first approach, we aim to help organizations build stronger teams while supporting professionals in achieving meaningful career growth.</p>
      <img class="rv" src="${photoFile('f146465733')}" alt="A woman in a cream blazer presenting to a seated group" width="960" height="540" loading="lazy"></div></section>
<section class="sec sec--tint"><div class="sec__in mv"><article class="mv__c rv" style="--c:${COLORS.tech}"><p class="eyebrow">Mission</p><p>To connect talented professionals with meaningful opportunities and empower organizations through reliable, personalized and industry-focused workforce solutions.</p></article>
      <article class="mv__c rv" style="--c:${COLORS.pro}"><p class="eyebrow">Vision</p><p>To become a globally recognized workforce solutions partner, distinguished by professionalism, integrity, innovation and excellence across diverse industries.</p></article></div></section>
<section class="sec"><div class="sec__in"><header class="sec__head center"><p class="eyebrow">Core values</p><h2>What guides the work.</h2></header>
<ul class="values">${VALUES.map((v, i) => `<li class="rv" style="--c:${Object.values(COLORS)[i % 5]}"><b>${String(i + 1).padStart(2, '0')}</b>${v}</li>`).join('')}</ul></div></section>`,
  });
}

/* ---------- SERVICES ---------- */
function services() {
  const p = 'services/';
  shell({
    p, title: 'Our Services | Merit Group Inc.', desc: 'Permanent, contract and contract-to-hire staffing, executive search, talent acquisition and career services from Merit Group Inc.',
    body: hero(p, { eyebrow: 'Our services', h1: 'The right talent. The right connection. The right solution.', lead: 'Ten services for employers and for professionals, from direct hire to interview preparation.', scene: 'universe-lite' })
      + `<section class="sec"><div class="sec__in"><div class="svcgrid">${SERVICES.map((s, i) => {
        const c = [COLORS.tech, COLORS.violet, COLORS.pro, COLORS.agri, COLORS.bio][i % 5];
        return `<article class="svccard rv" style="--c:${c}"><span class="svccard__n">${String(i + 1).padStart(2, '0')}</span><h3>${s[0]}</h3><p>${s[1]}</p><button class="more" type="button" aria-expanded="false" aria-controls="sv${i}">Learn more<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button><div class="svccard__more" id="sv${i}" hidden><p>${s[2]}</p></div></article>`;
      }).join('')}</div></div></section>
<section class="sec sec--tint process"><div class="sec__in"><header class="sec__head center"><p class="eyebrow">Recruitment process</p><h2>From requirement to the right connection.</h2></header><ol class="steps">${STEPS.map((s, i) => `<li class="step rv" style="--i:${i}"><span class="step__n">${i + 1}</span><h3>${s[0]}</h3><p>${s[1]}</p></li>`).join('')}</ol></div></section>`,
  });
}

/* ---------- EMPLOYERS ---------- */
function employers() {
  const p = 'employers/';
  const hl = ['Requirement understanding', 'Industry-focused sourcing', 'Candidate screening', 'Shortlisting', 'Interview coordination', 'Recruitment partnerships'];
  shell({
    p, title: 'For Employers | Merit Group Inc.', desc: 'Submit your hiring requirements to Merit Group Inc. We focus on understanding your business and connecting you with suitable talent.',
    body: hero(p, { eyebrow: 'For employers', h1: 'Build the team that moves your business forward.', lead: 'Whether expanding your workforce or seeking specialized professionals, Merit Group Inc. focuses on understanding your business requirements and connecting you with suitable talent.', scene: 'universe-lite', ctas: `<div class="row"><a class="btn btn--lg" href="#hire">Submit hiring requirements${ARROW}</a></div>` })
      + `<section class="sec"><div class="sec__in"><ul class="values values--3">${hl.map((v, i) => `<li class="rv" style="--c:${Object.values(COLORS)[i % 5]}"><b>${String(i + 1).padStart(2, '0')}</b>${v}</li>`).join('')}</ul></div></section>
<section class="sec sec--tint" id="hire"><div class="sec__in sec__in--narrow"><header class="sec__head"><p class="eyebrow">Employer inquiry</p><h2>Tell us what you need.</h2><p>Fields marked * are required. We reply to the business email you give.</p></header><div class="formcard">${employerForm(p)}</div></div></section>`,
  });
}

/* ---------- CANDIDATES ---------- */
function candidates() {
  const p = 'candidates/';
  const sup = ['Resume Development', 'Career Guidance', 'Profile Optimization', 'Interview Preparation', 'Opportunity Identification', 'Recruitment Network Connections'];
  shell({
    p, title: 'For Candidates | Merit Group Inc.', desc: "Explore professional opportunities across diverse industries through Merit Group Inc.'s people-first recruitment approach.",
    body: hero(p, { eyebrow: 'For candidates', h1: 'Your next opportunity starts with a connection.', lead: "Explore professional opportunities across diverse industries through Merit Group Inc.'s people-first recruitment approach.", scene: 'universe-lite', ctas: `<div class="row"><a class="btn btn--lg" href="#resume">Submit your resume${ARROW}</a></div>` })
      + `<section class="sec"><div class="sec__in"><header class="sec__head center"><p class="eyebrow">Career support</p><h2>Help at every step.</h2></header><ul class="values values--3">${sup.map((v, i) => `<li class="rv" style="--c:${Object.values(COLORS)[i % 5]}"><b>${String(i + 1).padStart(2, '0')}</b>${v}</li>`).join('')}</ul></div></section>
<section class="sec sec--tint" id="resume"><div class="sec__in sec__in--narrow"><header class="sec__head"><p class="eyebrow">Candidate registration</p><h2>Share your profile.</h2><p>Registering does not guarantee a job or an interview. Any fee for career consulting is stated separately from recruitment.</p></header><div class="formcard">${candidateForm(p)}</div></div></section>`,
  });
}

/* ---------- CAREERS ---------- */
function careers() {
  const p = 'careers/';
  const cards = WORLDS.map((w) => `<article class="areacard rv" data-ind="${w.key}" style="--c:${w.color};--ink:${w.ink}"><h3>${w.name}</h3><ul class="chips">${(w.groups ? w.groups.map((g) => g[0]) : w.list).slice(0, 8).map((x) => `<li>${x}</li>`).join('')}</ul><a class="more" href="${lk(p, 'candidates/')}?industry=${encodeURIComponent(w.name)}#resume">Share your profile${ARROW}</a></article>`).join('');
  shell({
    p, title: 'Careers | Merit Group Inc.', desc: 'Explore the industries Merit Group Inc. recruits for and register your career interest.',
    body: hero(p, { eyebrow: 'Careers', h1: "Explore what's possible.", lead: 'There are no live vacancies published here yet. Tell us the industry and role you are interested in and we will stay in touch as opportunities open.', scene: 'universe-lite', ctas: `<div class="row"><a class="btn btn--lg" href="${lk(p, 'candidates/')}#resume">Register your interest${ARROW}</a></div>` })
      + `<section class="sec"><div class="sec__in"><header class="sec__head"><p class="eyebrow">General career interest</p><h2>Areas we recruit for.</h2><p class="note">These are target recruitment areas, not confirmed vacancies. Verified vacancies will appear here with filters for industry, category, location and employment type once supplied.</p></header>
      <div class="filters" role="group" aria-label="Filter by industry"><button class="fchip on" data-f="all">All industries</button>${WORLDS.map((w) => `<button class="fchip" data-f="${w.key}" style="--c:${w.color}">${w.short}</button>`).join('')}</div>
      <div class="cards2" id="areas">${cards}</div></div></section>
<section class="sec sec--tint"><div class="sec__in"><header class="sec__head center"><p class="eyebrow">Application process</p><h2>How it works.</h2></header>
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
      + `<section class="sec"><div class="sec__in"><div class="tools"><label class="search"><span class="sr">Search topics</span><input id="topicSearch" type="search" placeholder="Search topics"></label>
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
      + `<section class="sec"><div class="sec__in contact__grid"><div class="formcard">${contactForm(p)}</div>
      <aside class="details"><h3>Company details</h3><p class="note">These details are placeholders until the company confirms them.</p>
      <dl><dt>Business email</dt><dd data-cfg="CONTACT_EMAIL">[to be added]</dd><dt>Telephone</dt><dd data-cfg="CONTACT_PHONE">[to be added]</dd><dt>Registered office</dt><dd>[to be added, when available]</dd><dt>LinkedIn</dt><dd data-cfg="LINKEDIN_URL" data-link>[company profile to be added]</dd></dl></aside></div></section>`,
  });
}

/* ---------- LEGAL + CREDITS ---------- */
function legal() {
  const draft = '<p class="note">Draft for legal review. Replace with the approved text before launch.</p>';
  shell({ p: 'privacy/', title: 'Privacy Policy | Merit Group Inc.', desc: 'How Merit Group Inc. handles personal data submitted through this website.',
    body: `<section class="sec doc"><div class="sec__in sec__in--narrow"><h1>Privacy Policy</h1>${draft}
<h2>What we collect</h2><p>When you use a form on this website we collect the details you enter, such as your name, contact details, role or industry interest, and, for candidates, your resume and profile information.</p>
<h2>How we use it</h2><p>We use these details to respond to your inquiry, to assess hiring requirements or career interest, and to contact you about relevant opportunities. We do not promise employment, interviews or placements.</p>
<h2>Sharing</h2><p>Candidate details may be shared with employers or partners only for recruitment purposes related to your interest. [Confirm with the company before publishing.]</p>
<h2>Retention and your rights</h2><p>[Retention periods and the contact route for access, correction and deletion requests to be confirmed.]</p>
<h2>Contact</h2><p>[Privacy contact email to be added.]</p></div></section>` });
  shell({ p: 'terms/', title: 'Terms of Use | Merit Group Inc.', desc: 'Terms of use for the Merit Group Inc. website.',
    body: `<section class="sec doc"><div class="sec__in sec__in--narrow"><h1>Terms of Use</h1>${draft}
<h2>Using this website</h2><p>The information on this website is general. Specializations and example roles describe target recruitment categories, not confirmed vacancies.</p>
<h2>No guarantee</h2><p>Submitting a resume or registering interest does not guarantee a job, an interview or a placement. Any fee for career consulting is stated separately from recruitment.</p>
<h2>Liability and governing law</h2><p>[To be confirmed by the company and its legal adviser.]</p></div></section>` });
  const p = 'credits/';
  const used = new Set(['f146465733', 'f84890870', 'f126977169', ...WORLDS.map((w) => w.photo)]);
  shell({ p, title: 'Photograph Credits | Merit Group Inc.', desc: 'Photographers and licences for the stand-in photographs on the Merit Group Inc. website.',
    body: `<section class="sec doc"><div class="sec__in"><h1>Photograph credits</h1><p>These are licensed stand-in photographs from Wikimedia Commons. They will be replaced with Merit Group's own photography.</p>
<ul class="credits">${credits.filter((c) => used.has(c.id)).map((c) => `<li><img src="assets/img/photo-${c.id}-960.jpg" alt="" width="240" height="160" loading="lazy"><span><a href="${c.page}">${c.by}</a><br><a href="${c.licenceUrl}">${c.licence}</a>, via ${c.source}</span></li>`).join('').replaceAll('src="assets', 'src="../assets')}</ul></div></section>` });
}

home(); industries(); about(); services(); employers(); candidates(); careers(); insights(); contact(); legal();

const pages = ['', 'about/', 'services/', 'industries/', ...WORLDS.map((w) => w.path), 'employers/', 'candidates/', 'careers/', 'insights/', 'contact/', 'privacy/', 'terms/'];
fs.writeFileSync(path.join(ROOT, 'robots.txt'), 'User-agent: *\nAllow: /\n# Sitemap: https://[confirmed-domain]/sitemap.xml\n');
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((x) => `  <url><loc>https://[confirmed-domain]/${x}</loc></url>`).join('\n')}\n</urlset>\n`);
