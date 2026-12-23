// Option 3 (new) – MERITVERSE LIVE. Run: node _build/build.mjs
import fs from 'node:fs';
import path from 'node:path';
import { WORLDS, SERVICES, STEPS, VALUES, TOPICS } from './data.mjs';

const ROOT = path.resolve(import.meta.dirname, '..');
const credits = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/img/credits.json'), 'utf8')).photos;
const ARR = '<svg class="arr" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 3.5 13.5 8 9 12.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const INDUSTRIES = WORLDS.map((w) => w.name);
const flat = (w) => (w.groups ? w.groups.flatMap((g) => g[1]) : w.list);

/* ---------- form pieces ---------- */
function field({ id, name, label, type = 'text', req = true, opts, wide, ph = '', accept, help, auto }) {
  const rq = req ? ' required' : '';
  const star = req ? ' <span class="req" aria-hidden="true">*</span>' : '';
  let ctl;
  if (opts) ctl = `<select id="${id}" name="${name}"${rq}><option value="">Select…</option>${opts.map((o) => `<option>${o}</option>`).join('')}</select>`;
  else if (type === 'textarea') ctl = `<textarea id="${id}" name="${name}" rows="4"${rq} placeholder="${ph}"></textarea>`;
  else ctl = `<input id="${id}" name="${name}" type="${type}"${rq} placeholder="${ph}"${accept ? ` accept="${accept}"` : ''}${auto ? ` autocomplete="${auto}"` : ''}>`;
  return `<div class="fld${wide ? ' fld--wide' : ''}"><label for="${id}">${label}${star}</label>${ctl}${help ? `<small>${help}</small>` : ''}<p class="err" id="${id}-e" hidden></p></div>`;
}
const consent = (id) => `<div class="fld fld--wide fld--check"><label><input type="checkbox" id="${id}" name="consent" required> <span>I agree that Merit Group Inc. may use these details to respond to me, as described in the <a href="#/privacy" data-route>Privacy Policy</a>. <span class="req" aria-hidden="true">*</span></span></label><p class="err" id="${id}-e" hidden></p></div>`;
const hp = '<div class="hp" aria-hidden="true"><label>Leave this empty<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>';
const send = (label) => `<div class="fld fld--wide"><button class="btn btn--lg mag" type="submit">${label}${ARR}</button></div><p class="status fld--wide" role="status" aria-live="polite" data-status></p>`;

const employerForm = () => `<form class="form" novalidate data-form="employer" data-success="Thank you. Your hiring requirements have been received.">
  ${field({ id: 'e-name', name: 'name', label: 'Full Name', auto: 'name' })}${field({ id: 'e-company', name: 'company', label: 'Company Name', auto: 'organization' })}
  ${field({ id: 'e-email', name: 'email', label: 'Business Email', type: 'email', auto: 'email' })}${field({ id: 'e-phone', name: 'phone', label: 'Phone Number', type: 'tel', req: false, auto: 'tel' })}
  ${field({ id: 'e-ind', name: 'industry', label: 'Industry', opts: INDUSTRIES })}${field({ id: 'e-role', name: 'role', label: 'Position / Role Required' })}
  ${field({ id: 'e-type', name: 'employment_type', label: 'Employment Type', opts: ['Permanent / Direct hire', 'Contract', 'Contract-to-hire', 'Not sure yet'] })}${field({ id: 'e-exp', name: 'experience', label: 'Experience Requirements', req: false })}
  ${field({ id: 'e-loc', name: 'location', label: 'Job Location', req: false, wide: true })}
  ${field({ id: 'e-jd', name: 'job_description', label: 'Job Description', type: 'textarea', wide: true })}${field({ id: 'e-more', name: 'additional', label: 'Additional Requirements', type: 'textarea', req: false, wide: true })}
  ${consent('e-consent')}${hp}${send('Submit hiring requirements')}</form>`;
const candidateForm = () => `<form class="form" novalidate data-form="candidate" data-success="Thank you. Your details have been received. Registration does not guarantee a job or an interview." enctype="multipart/form-data">
  ${field({ id: 'c-name', name: 'name', label: 'Full Name', auto: 'name' })}${field({ id: 'c-email', name: 'email', label: 'Email', type: 'email', auto: 'email' })}
  ${field({ id: 'c-phone', name: 'phone', label: 'Phone Number', type: 'tel', req: false, auto: 'tel' })}${field({ id: 'c-loc', name: 'location', label: 'Location', auto: 'address-level2' })}
  ${field({ id: 'c-ind', name: 'industry', label: 'Target Industry', opts: INDUSTRIES })}${field({ id: 'c-role', name: 'target_role', label: 'Target Role' })}
  ${field({ id: 'c-skills', name: 'skills', label: 'Skills', type: 'textarea', wide: true })}${field({ id: 'c-exp', name: 'experience', label: 'Experience', type: 'textarea', wide: true })}
  ${field({ id: 'c-li', name: 'linkedin', label: 'LinkedIn Profile', type: 'url', req: false, ph: 'https://' })}${field({ id: 'c-cv', name: 'resume', label: 'Resume Upload', type: 'file', req: false, accept: '.pdf,.doc,.docx', help: 'PDF, DOC or DOCX, up to 5 MB.' })}
  ${consent('c-consent')}${hp}${send('Submit your resume')}</form>`;
const contactForm = () => `<form class="form" novalidate data-form="contact" data-success="Thank you. Your message has been received.">
  ${field({ id: 'k-name', name: 'name', label: 'Full Name', auto: 'name' })}${field({ id: 'k-email', name: 'email', label: 'Email', type: 'email', auto: 'email' })}
  ${field({ id: 'k-phone', name: 'phone', label: 'Phone Number', type: 'tel', req: false, auto: 'tel' })}${field({ id: 'k-cat', name: 'category', label: 'Inquiry Category', opts: ['Business inquiry', 'Recruitment partnership inquiry', 'Candidate inquiry', 'Other'] })}
  ${field({ id: 'k-subj', name: 'subject', label: 'Subject', wide: true })}${field({ id: 'k-msg', name: 'message', label: 'Message', type: 'textarea', wide: true })}
  ${consent('k-consent')}${hp}${send('Send message')}</form>`;

/* ---------- panels ---------- */
const panel = (id, eyebrow, title, inner, c = '#7955F5') => `<section class="panel" id="p-${id}" aria-hidden="true" aria-label="${title}" style="--c:${c}" tabindex="-1">
  <div class="panel__bar"><span class="panel__tag">${eyebrow}</span><button class="panel__x" data-close aria-label="Close"><span></span><span></span></button></div>
  <div class="panel__in"><h2 class="panel__h">${title}</h2>${inner}</div></section>`;

const worldPanel = (w) => panel('world-' + w.key, `World ${w.num} · ${w.theme}`, w.head,
  `<p class="lead">${w.desc}</p>
   <div class="row"><button class="btn mag" data-open="employers" data-industry="${w.name}">Submit hiring requirements${ARR}</button><button class="btn btn--ghost mag" data-open="candidates" data-industry="${w.name}">Submit your resume${ARR}</button></div>
   <img class="pimg" src="assets/img/photo-${w.photo}-960.jpg" alt="${w.photoAlt}" width="960" height="640" loading="lazy">
   <h3 class="sub">Specializations</h3><p class="note">These are target recruitment categories, not confirmed vacancies.</p>
   ${w.groups ? `<div class="groups">${w.groups.map(([g, r]) => `<div class="group"><h4>${g}</h4><ul>${r.map((x) => `<li>${x}</li>`).join('')}</ul></div>`).join('')}</div><h3 class="sub">Additional areas</h3><ul class="chips">${w.extra.map((x) => `<li>${x}</li>`).join('')}</ul>`
    : `<ul class="chips">${w.list.map((x) => `<li>${x}</li>`).join('')}</ul><h3 class="sub">Example roles</h3><ul class="chips chips--solid">${w.roles.map((x) => `<li>${x}</li>`).join('')}</ul>`}`, w.color);

const panels = [
  ...WORLDS.map(worldPanel),
  panel('employers', 'For employers', 'Build the team that moves your business forward.',
    `<p class="lead">Whether expanding your workforce or seeking specialized professionals, Merit Group Inc. focuses on understanding your business requirements and connecting you with suitable talent.</p>
     <ul class="chips chips--lg">${['Requirement understanding', 'Industry-focused sourcing', 'Candidate screening', 'Shortlisting', 'Interview coordination', 'Recruitment partnerships'].map((x) => `<li>${x}</li>`).join('')}</ul>
     <h3 class="sub">Employer inquiry</h3><p class="note">Fields marked * are required. We reply to the business email you give.</p><div class="formcard">${employerForm()}</div>`, '#315CFF'),
  panel('candidates', 'For candidates', 'Your next opportunity starts with a connection.',
    `<p class="lead">Explore professional opportunities across diverse industries through Merit Group Inc.'s people-first recruitment approach.</p>
     <ul class="chips chips--lg">${['Resume Development', 'Career Guidance', 'Profile Optimization', 'Interview Preparation', 'Opportunity Identification', 'Recruitment Network Connections'].map((x) => `<li>${x}</li>`).join('')}</ul>
     <h3 class="sub">Candidate registration</h3><p class="note">Registering does not guarantee a job or an interview. Any fee for career consulting is stated separately from recruitment.</p><div class="formcard">${candidateForm()}</div>`, '#7955F5'),
  panel('contact', 'Contact', "Let's build something meaningful together.",
    `<div class="two"><div class="formcard">${contactForm()}</div><aside class="details"><h3>Company details</h3><p class="note">Placeholders until the company confirms them.</p>
     <dl><dt>Business email</dt><dd data-cfg="CONTACT_EMAIL">[to be added]</dd><dt>Telephone</dt><dd data-cfg="CONTACT_PHONE">[to be added]</dd><dt>Registered office</dt><dd>[to be added, when available]</dd><dt>LinkedIn</dt><dd data-cfg="LINKEDIN_URL" data-link>[company profile to be added]</dd></dl></aside></div>`, '#FF8752'),
  panel('careers', 'Careers', "Explore what's possible.",
    `<p class="lead">There are no live vacancies published here yet. Tell us the industry and role you are interested in and we will stay in touch as opportunities open.</p>
     <p class="note">These are target recruitment areas, not confirmed vacancies. Verified vacancies will appear here with industry, category, location and employment type filters once supplied.</p>
     <div class="filters" role="group" aria-label="Filter by industry"><button class="fchip on" data-f="all">All industries</button>${WORLDS.map((w) => `<button class="fchip" data-f="${w.key}">${w.short}</button>`).join('')}</div>
     <div class="cards2" id="areas">${WORLDS.map((w) => `<article class="areacard" data-ind="${w.key}" style="--c:${w.color}"><h3>${w.name}</h3><ul class="chips">${(w.groups ? w.groups.map((g) => g[0]) : w.list).slice(0, 8).map((x) => `<li>${x}</li>`).join('')}</ul><button class="more" data-open="candidates" data-industry="${w.name}">Share your profile${ARR}</button></article>`).join('')}</div>
     <h3 class="sub">How it works</h3><ol class="plain">${['Share your profile', 'We review it against the areas we recruit for', 'We get in touch if there is a relevant opportunity', 'Interview coordination and next steps'].map((s, i) => `<li><b>${i + 1}</b>${s}</li>`).join('')}</ol>`, '#19A878'),
  panel('insights', 'Insights & Resources', 'Ideas for people who build careers and teams.',
    `<p class="lead">We publish only researched and reviewed content. The topics below are in preparation and are not yet published.</p>
     <label class="search"><span class="sr">Search topics</span><input id="topicSearch" type="search" placeholder="Search topics"></label>
     <div class="filters" role="group" aria-label="Filter by category"><button class="fchip on" data-f="all">All</button>${[...new Set(TOPICS.map((t) => t[1]))].map((c) => `<button class="fchip" data-f="${c}">${c}</button>`).join('')}</div>
     <div class="cards3" id="topics">${TOPICS.map(([t, c]) => `<article class="topic" data-cat="${c}" data-t="${t.toLowerCase()}"><span class="badge">In preparation</span><p class="eyebrow">${c}</p><h3>${t[0].toUpperCase() + t.slice(1)}</h3><p>An article is being prepared and will be published after review.</p></article>`).join('')}</div><p class="empty" id="topicEmpty" hidden>No topics match your search.</p>`, '#31C8C4'),
  panel('privacy', 'Legal', 'Privacy Policy',
    `<p class="note">Draft for legal review. Replace with the approved text before launch.</p><h3>What we collect</h3><p>When you use a form on this website we collect the details you enter, such as your name, contact details, role or industry interest, and, for candidates, your resume and profile information.</p><h3>How we use it</h3><p>We use these details to respond to your inquiry, to assess hiring requirements or career interest, and to contact you about relevant opportunities. We do not promise employment, interviews or placements.</p><h3>Sharing, retention and your rights</h3><p>[To be confirmed by the company: who details may be shared with, retention periods, and the route for access, correction and deletion requests.]</p><h3>Contact</h3><p>[Privacy contact email to be added.]</p>`),
  panel('terms', 'Legal', 'Terms of Use',
    `<p class="note">Draft for legal review. Replace with the approved text before launch.</p><h3>Using this website</h3><p>The information on this website is general. Specializations and example roles describe target recruitment categories, not confirmed vacancies.</p><h3>No guarantee</h3><p>Submitting a resume or registering interest does not guarantee a job, an interview or a placement. Any fee for career consulting is stated separately from recruitment.</p><h3>Liability and governing law</h3><p>[To be confirmed by the company and its legal adviser.]</p>`),
  panel('credits', 'Credits', 'Photograph credits',
    `<p class="lead">Licensed stand-in photographs from Wikimedia Commons. They will be replaced with Merit Group's own photography.</p><ul class="credits">${credits.filter((c) => WORLDS.some((w) => w.photo === c.id)).map((c) => `<li><img src="assets/img/photo-${c.id}-960.jpg" alt="" width="240" height="160" loading="lazy"><span><a href="${c.page}">${c.by}</a><br><a href="${c.licenceUrl}">${c.licence}</a>, via ${c.source}</span></li>`).join('')}</ul>`),
].join('\n');

/* ---------- page ---------- */
const MENU = [['Home', '#top'], ['About Us', '#about'], ['Our Services', '#services'], ['Industries', '#worlds'], ['For Employers', '#/employers'], ['For Candidates', '#/candidates'], ['Careers', '#/careers'], ['Insights & Resources', '#/insights'], ['Contact Us', '#/contact']];
const DATA = { worlds: WORLDS.map((w) => ({ key: w.key, name: w.name, color: w.color, chips: flat(w) })), services: SERVICES, values: VALUES };

const worldStages = WORLDS.map((w, i) => {
  const items = flat(w);
  return `<div class="wstage" data-i="${i}" style="--c:${w.color}">
    <span class="wnum" aria-hidden="true">${w.num}</span>
    <div class="wtxt"><p class="eyebrow">World ${w.num} · ${w.theme}</p><h2>${w.head}</h2><p>${w.desc}</p><button class="btn mag" data-open="world-${w.key}" data-cursor="Open">${w.cta}${ARR}</button></div>
    <div class="wlist glass" aria-hidden="true"><div class="vticker"><ul>${items.map((x) => `<li>${x}</li>`).join('')}${items.map((x) => `<li>${x}</li>`).join('')}</ul></div></div>
  </div>`;
}).join('');

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Merit Group Inc. | Staffing, Recruitment & Workforce Solutions</title>
<meta name="description" content="Merit Group Inc. connects organizations with talented professionals across Information Technology, Non-IT & Professional Services, Agriculture & Agritech, and Biomedical & Life Sciences.">
<meta property="og:type" content="website"><meta property="og:site_name" content="Merit Group Inc."><meta property="og:title" content="Merit Group Inc. | Staffing, Recruitment & Workforce Solutions"><meta property="og:image" content="share.jpg"><meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#060D1F">
<!-- <link rel="canonical" href="https://[confirmed-domain]/"> add once the domain is confirmed -->
<link rel="icon" href="assets/logo/favicon.png" type="image/png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Manrope:wght@600;700;800&family=Plus+Jakarta+Sans:wght@500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/css/style.css">
<script>document.documentElement.classList.add('js')</script>
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'Organization', name: 'Merit Group Inc.', slogan: 'Experience Across All Industries' })}</script>
</head>
<body>
<canvas id="gl" aria-hidden="true"></canvas><div class="veil" aria-hidden="true"></div><div class="grain" aria-hidden="true"></div>
<div class="cur" id="cur" aria-hidden="true"><i></i><b></b><span></span></div>
<a class="skip" href="#main">Skip to content</a>
<header class="top" id="top-bar">
  <a class="brand" href="#top" aria-label="Merit Group Inc. home"><img src="assets/logo/logo-mark.png" alt="" width="63" height="42"><span>Merit Group <i>Inc.</i></span></a>
  <div class="top__r"><button class="btn btn--sm mag top__cta" data-open="employers">Hire talent</button><button class="menubtn mag" id="menubtn" aria-expanded="false" aria-controls="menu"><span>Menu</span><i></i></button></div>
</header>
<nav class="rail" id="rail" aria-label="Industry worlds">${WORLDS.map((w, i) => `<a href="#worlds" data-w="${i}" style="--c:${w.color}" aria-label="${w.name}"><i></i><span>${w.short}</span></a>`).join('')}</nav>
<div class="menu" id="menu" aria-hidden="true">
  <ul>${MENU.map(([n, h], i) => `<li style="--i:${i}"><a href="${h}"${h.startsWith('#/') ? ' data-route' : ' data-scroll'}><b>${String(i + 1).padStart(2, '0')}</b>${n}</a></li>`).join('')}</ul>
  <div class="menu__w">${WORLDS.map((w) => `<button data-open="world-${w.key}" style="--c:${w.color}"><i></i>${w.name}</button>`).join('')}</div>
</div>

<main id="main">
<section class="hero" id="top">
  <p class="eyebrow">Merit Group Inc. · Experience Across All Industries</p>
  <h1 class="kin" id="kin" aria-label="The future of work is connected."><span data-l>The future</span><span data-l>of work is</span><span data-l class="grad">connected.</span></h1>
  <div class="hero__b">
    <div><p class="hero__sub">Discover a world where talent meets opportunity.</p><p class="hero__d">Merit Group Inc. connects organizations with exceptional professionals across technology, business, agriculture and life sciences.</p></div>
    <div class="row"><a class="btn btn--lg mag" href="#worlds" data-scroll data-cursor="Go">Explore our world${ARR}</a><button class="btn btn--lg btn--ghost mag" data-open="employers">Partner with Merit${ARR}</button></div>
  </div>
  <p class="hint"><span>Move your cursor</span><span>Click to make waves</span></p>
  <a class="cue" href="#worlds" data-scroll><span>Scroll to explore the universe</span><i></i></a>
</section>

<section class="marq" aria-label="Merit Group in one line">
  <div class="marq__row" data-dir="-1"><span>FOUR INDUSTRIES ✦ INFINITE POSSIBILITIES ✦ ONE CONNECTED WORLD ✦ </span><span aria-hidden="true">FOUR INDUSTRIES ✦ INFINITE POSSIBILITIES ✦ ONE CONNECTED WORLD ✦ </span></div>
  <div class="marq__row marq__row--o" data-dir="1"><span>TECHNOLOGY ✦ PROFESSIONAL ✦ AGRICULTURE ✦ BIOMEDICAL ✦ </span><span aria-hidden="true">TECHNOLOGY ✦ PROFESSIONAL ✦ AGRICULTURE ✦ BIOMEDICAL ✦ </span></div>
</section>

<section class="worlds" id="worlds" aria-label="The four industry worlds">
  <div class="wsticky">
    <p class="wintro eyebrow">Scene 02 · The connection · Scroll to travel between worlds</p>
    ${worldStages}
    <div class="wprog" aria-hidden="true">${WORLDS.map((w) => `<i style="--c:${w.color}"></i>`).join('')}</div>
  </div>
</section>

<section class="match" id="match">
  <div class="wrap">
    <header class="sec__head"><p class="eyebrow">Try it · Build your team</p><h2>Four moves to a hiring brief.</h2><p>Pick a world, tap the skills you need and watch your team take shape. Then send the brief to Merit.</p></header>
    <div class="match__grid">
      <div class="match__ctl">
        <p class="step"><b>1</b>Choose a world</p>
        <div class="mworlds" id="mworlds" role="group" aria-label="Choose a world">${WORLDS.map((w, i) => `<button class="mw${i === 0 ? ' on' : ''}" data-k="${i}" style="--c:${w.color}" aria-pressed="${i === 0}"><i></i>${w.short}</button>`).join('')}</div>
        <p class="step"><b>2</b>Tap the skills you need</p>
        <div class="mchips" id="mchips" role="group" aria-label="Skills"></div>
        <p class="step"><b>3</b>Send it</p>
        <p class="msum" id="msum" aria-live="polite">Nothing selected yet.</p>
        <button class="btn btn--lg mag" id="msend" data-open="employers">Send this brief to Merit${ARR}</button>
      </div>
      <div class="match__cv"><canvas id="mcv" aria-label="Your team constellation"></canvas></div>
    </div>
  </div>
</section>

<section class="proc" id="process" aria-label="Recruitment process">
  <div class="psticky">
    <header class="sec__head wrap"><p class="eyebrow">Recruitment process</p><h2>From requirement to the right connection.</h2></header>
    <div class="pwin"><div class="ptrack" id="ptrack">${STEPS.map((s, i) => `<article class="pcard"><span class="pcard__n">${String(i + 1).padStart(2, '0')}</span><h3>${s[0]}</h3><p>${s[1]}</p></article>`).join('')}</div></div>
    <div class="pline" aria-hidden="true"><i id="pfill"></i></div>
  </div>
</section>

<section class="svc" id="services">
  <div class="wrap">
    <header class="sec__head"><p class="eyebrow">Scene 05 · The partnership</p><h2>The right talent. The right connection. The right solution.</h2></header>
    <ul class="svlist" id="svlist">${SERVICES.map((s, i) => `<li><button class="sv" data-i="${i}" aria-expanded="false"><b>${String(i + 1).padStart(2, '0')}</b><span>${s[0]}</span><em>+</em></button><div class="sv__more"><div><p>${s[1]}</p><p>${s[2]}</p></div></div></li>`).join('')}</ul>
  </div>
  <div class="hov glass" id="hov" aria-hidden="true"><b id="hovN"></b><h3 id="hovT"></h3><p id="hovD"></p></div>
</section>

<section class="about" id="about">
  <div class="wrap">
    <header class="sec__head"><p class="eyebrow">About Merit Group</p><h2>We believe the right connection can change everything.</h2></header>
    <div class="about__cols"><p>Merit Group Inc. is a multi-industry staffing and workforce solutions company committed to bridging the gap between exceptional talent and evolving business needs.</p><p>Through industry-focused recruitment, strategic talent acquisition and a people-first approach, we aim to help organizations build stronger teams while supporting professionals in achieving meaningful career growth.</p></div>
    <div class="mv"><article class="glass"><p class="eyebrow">Mission</p><p>To connect talented professionals with meaningful opportunities and empower organizations through reliable, personalized and industry-focused workforce solutions.</p></article><article class="glass"><p class="eyebrow">Vision</p><p>To become a globally recognized workforce solutions partner, distinguished by professionalism, integrity, innovation and excellence across diverse industries.</p></article></div>
    <p class="eyebrow arena__t">Our core values · grab them, throw them</p>
    <div class="arena" id="arena" aria-label="Core values: ${VALUES.join(', ')}"></div>
    <ul class="sr">${VALUES.map((v) => `<li>${v}</li>`).join('')}</ul>
  </div>
</section>

<section class="paths" id="paths">
  <button class="path path--e mag" data-open="employers" data-cursor="Open"><p class="eyebrow">For employers</p><h2>Build the team that moves your business forward.</h2><span class="btn btn--light">Submit hiring requirements${ARR}</span></button>
  <button class="path path--c mag" data-open="candidates" data-cursor="Open"><p class="eyebrow">For candidates</p><h2>Your next opportunity starts with a connection.</h2><span class="btn btn--light">Submit your resume${ARR}</span></button>
</section>
</main>

<footer class="conn" id="connect">
  <p class="eyebrow">Four industries. Infinite possibilities. One connected world.</p>
  <button class="conn__big mag" data-open="contact" data-cursor="Talk"><span>Let's</span><span>connect<i>.</i></span></button>
  <div class="conn__row">
    <img src="assets/logo/logo-full.png" alt="Merit Group Inc." width="200" height="91">
    <ul><li><button data-open="careers">Careers</button></li><li><button data-open="insights">Insights &amp; Resources</button></li><li><button data-open="privacy">Privacy</button></li><li><button data-open="terms">Terms</button></li><li><button data-open="credits">Photograph credits</button></li></ul>
    <p>&copy; 2026 Merit Group Inc.<br>Experience Across All Industries.</p>
  </div>
</footer>

${panels}

<noscript><p class="nojs">This experience needs JavaScript. Please enable it, or email us once contact details are published.</p></noscript>
<script>window.MERIT_DATA=${JSON.stringify(DATA)}</script>
<script src="assets/js/config.js"></script>
<script src="assets/js/gl.js"></script>
<script src="assets/js/main.js"></script>
<script src="/options-switch.js"></script>
</body>
</html>`;
fs.writeFileSync(path.join(ROOT, 'index.html'), html);
console.log('index.html', html.length);
