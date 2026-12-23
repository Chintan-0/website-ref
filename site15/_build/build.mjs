// Generates Option 1.5 (the website shown in the promo video). Run: node site15/_build/build.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const INDS = [['Information Technology', 'technology.html'], ['Professional Services', 'professional.html'], ['Agriculture & Agritech', 'agriculture.html'], ['Biomedical & Life Sciences', 'life-sciences.html']];
const NAV = [['Home', 'index.html'], ['About', 'about.html'], ['Services', 'services.html'], ['Industries', 'industries.html'], ['How it works', 'how-it-works.html'], ['Security', 'security.html'], ['Careers', 'careers.html'], ['Candidate portal', 'portal.html'], ['Recruiter', 'admin.html'], ['Contact', 'contact.html']];
const FOOT = [
  ['Company', [['About', 'about.html'], ['Services', 'services.html'], ['How it works', 'how-it-works.html'], ['Security', 'security.html'], ['Contact', 'contact.html']]],
  ['Industries', [...INDS, ['All industries', 'industries.html']]],
  ['Candidates & employers', [['Careers', 'careers.html'], ['Candidate portal', 'portal.html'], ['Recruiter', 'admin.html'], ['Hire talent', 'contact.html'], ['FAQ', 'faq.html']]],
  ['Legal', [['Privacy Policy', 'privacy.html'], ['Terms of Use', 'terms.html'], ['Equal Opportunity', 'equal-opportunity.html'], ['Accessibility', 'accessibility.html'], ['Photo credits', 'credits.html']]],
];
const headNav = (file) => {
  const a = (t, h, c = '') => `<a href="${h}"${c ? ` class="${c}"` : ''}${h === file ? ' aria-current="page"' : ''}>${t}</a>`;
  const inInd = INDS.some(([, h]) => h === file);
  return a('About', 'about.html') + a('Services', 'services.html') +
    `<div class="dd${inInd ? ' dd--on' : ''}">${a('Industries <span aria-hidden="true">▾</span>', 'industries.html')}<div class="dd__menu">${INDS.map(([t, h]) => a(t, h)).join('')}</div></div>` +
    a('Careers', 'careers.html') + a('Contact', 'contact.html') + a('How it works', 'how-it-works.html', 'm') + a('Candidate portal', 'portal.html', 'm') + a('Recruiter', 'admin.html', 'm');
};
const side = (file) => [['Portal', 'portal.html'], ['Recruiter', 'admin.html']].map(([t, h]) => `<a class="side" href="${h}"${h === file ? ' aria-current="page"' : ''}>${t}</a>`).join('');
const logo = (light) => `<a class="logo" href="index.html"><img src="assets/logo/logo-mark${light ? '-light' : ''}.png" alt="" width="54" height="36"><span>Merit Group <i>Inc.</i></span></a>`;

const shell = (file, title, desc, body, scripts = [], cls = '') => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex">
<title>${title}</title>
<meta name="description" content="${desc}">
<link rel="icon" href="assets/logo/favicon.png" type="image/png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap">
<link rel="stylesheet" href="assets/css/style.css">
</head>
<body class="${cls}">
<a class="skip" href="#main">Skip to content</a>
<header class="hdr">
  <div class="wrap hdr__in">
    <nav class="nav" id="nav" aria-label="Main">${headNav(file)}</nav>
    ${logo(false)}
    <div class="nav__actions">${side(file)}<a class="btn btn--sm" href="contact.html">Hire talent &rsaquo;</a></div>
    <button class="burger" aria-expanded="false" aria-controls="nav" aria-label="Menu"><span></span><span></span><span></span></button>
  </div>
</header>
<main id="main">
${body}
</main>
<footer class="ftr">
  <div class="wrap ftr__in">
    <div class="ftr__brand">${logo(true)}<p class="ftr__tag">Excellence Across Industries</p></div>
    ${FOOT.map(([h, links]) => `<nav aria-label="${h}"><h2>${h}</h2>${links.map(([t, u]) => `<a href="${u}">${t}</a>`).join('')}</nav>`).join('')}
  </div>
  <div class="wrap ftr__note">Review build. Portal, recruiter workspace and emails are a browser-only demo with sample data: nothing is sent or stored on a server.</div>
</footer>
<div class="toast" role="status" aria-live="polite"></div>
<script src="assets/js/store.js"></script>
<script src="assets/js/main.js"></script>
${scripts.map((s) => `<script src="assets/js/${s}.js"></script>`).join('\n')}
<script src="/options-switch.js"></script>
</body>
</html>
`;

const arrow = '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const IND = [['Information Technology', 'f102345379', '#2F6BFF', 'Software, data, cloud and security roles.', 'technology'], ['Professional Services', 'f189854780', '#F08A52', 'Finance, operations, engineering and business roles.', 'professional'], ['Agriculture & Agritech', 'f197661', '#1FB67A', 'Agronomy, research and field technology roles.', 'agriculture'], ['Biomedical & Life Sciences', 'f147925165', '#0FA6A0', 'Laboratory, clinical and regulatory roles.', 'lifescience']];
const SERV = [['Permanent Staffing', 'Long-term hires matched to the role and the team.'], ['Contract Staffing', 'Skilled people for projects and peak periods.'], ['Contract-to-Hire', 'Work together first, then decide on a permanent offer.'], ['Executive Search', 'Focused search for leadership positions.'], ['Talent Acquisition / RPO', 'Run part or all of your hiring process with us.'], ['Career Consulting', 'Guidance on resumes, interviews and next moves.']];
const STEPS = [['Applied', 'Send your application and resume.'], ['Screening', 'A recruiter reviews your profile.'], ['Interview', 'Time and meeting link arrive in your portal.'], ['Selected', 'Your offer letter is prepared.'], ['Onboarding', 'We help you settle in.']];
const MAILS = [['Application Received', 'Your application is in.'], ['Screening Scheduled', 'A recruiter will review your profile.'], ['Interview Invitation', 'Your time and meeting link.'], ["Congratulations! You're Selected", 'Welcome to the next step.'], ['Your Offer Letter Is Ready', 'Review it in your portal.']];
const LAYERS = [['Secure cloud hosting', 'Encrypted connections and managed infrastructure.'], ['Database infrastructure', 'Structured candidate and job records.'], ['Website security', 'Protection for forms, uploads and accounts.'], ['Data protection', 'Access limited by role.'], ['Monitoring & backups', 'Health checks and regular restore points.']];

/* ---------- shared blocks ---------- */
const pagehead = (eyebrow, h1, lead) => `<section class="pagehead"><div class="wrap"><p class="eyebrow eyebrow--teal">${eyebrow}</p><h1>${h1}</h1><p class="lead">${lead}</p></div></section>`;
const indCards = (h = 'h2') => `<div class="inds">${IND.map(([n, id, c, d, k], i) => `<a class="ind rv" href="${INDS[i][1]}" style="--c:${c}"><img src="assets/img/photo-${id}-960.jpg" alt="" loading="lazy"><span><i></i><b>${n}</b><small>${d}</small></span></a>`).join('')}</div>`;
const cta = (title, sub = '') => `<section class="band cta"><div class="wrap"><h2 class="big rv">${title}</h2>${sub}<div class="row rv"><a class="btn" href="contact.html">Hire talent ${arrow}</a><a class="btn btn--light" href="careers.html">Find a role</a></div></div></section>`;
const slug = (t) => t.toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '');

/* ---------- home ---------- */
const home = `
<section class="corp" aria-labelledby="corp-h">
  <img class="corp__bg" src="assets/img/photo-f146465733.jpg" alt="" fetchpriority="high">
  <div class="wrap corp__in">
    <p class="corp__kicker">Staffing &amp; Workforce Solutions</p>
    <h1 id="corp-h">Excellence across industries.</h1>
    <p class="corp__lead">Merit Group Inc. helps employers build strong teams and helps professionals take the next step in their careers.</p>
    <div class="row"><a class="btn" href="contact.html">Hire talent ${arrow}</a><a class="btn btn--light corp__alt" href="careers.html">Find jobs</a></div>
    <form class="corp__search" action="careers.html" method="get" role="search" aria-label="Search jobs">
      <label><span>Job title or skill</span><input type="search" name="q" placeholder="e.g. Data Engineer"></label>
      <label><span>Industry</span><select name="industry"><option value="">All industries</option>${IND.map(([n, , , , k]) => `<option value="${k}">${n}</option>`).join('')}</select></label>
      <button class="btn" type="submit">Search jobs</button>
    </form>
  </div>
</section>
<nav class="strip" aria-label="Industries"><div class="wrap">${IND.map(([n, , c, d], i) => `<a href="${INDS[i][1]}" style="--c:${c}"><b>${n}</b><small>${d}</small></a>`).join('')}</div></nav>
<section class="band band--paper"><div class="wrap">
  <p class="eyebrow rv">Industries we serve</p>
  <h2 class="rv">Four industries. One connected partner.</h2>
  ${indCards()}
</div></section>
<section class="band"><div class="wrap">
  <p class="eyebrow rv">Our services</p>
  <h2 class="rv">The right talent. The right solution.</h2>
  <div class="cards">${SERV.map(([t, d], i) => `<a class="card card--link rv" href="services.html#${slug(t)}"><span class="num">${String(i + 1).padStart(2, '0')}</span><h3>${t}</h3><p>${d}</p></a>`).join('')}</div>
  <div class="row rv"><a class="btn btn--ghost" href="services.html">All services ${arrow}</a></div>
</div></section>
${cta('One platform. Smarter recruitment. <em>Better connections.</em>')}`;

/* ---------- about ---------- */
const about = `${pagehead('About Merit Group', 'The right connection can change everything.', 'Merit Group Inc. is a multi-industry staffing partner for technology, professional services, agriculture and life sciences.')}
<section class="band"><div class="wrap split">
  <div class="rv"><p class="eyebrow">Who we are</p><h2>Recruitment built around industries.</h2><p class="lead">Each industry has its own roles, language and expectations. We organize our recruiting around four of them, so employers and candidates talk to people who understand the work.</p><div class="row"><a class="btn" href="industries.html">See our industries ${arrow}</a></div></div>
  <img class="shot rv" src="assets/img/photo-f189854780-960.jpg" alt="Colleagues working together" loading="lazy">
</div></section>
<section class="band band--navy"><div class="wrap">
  <p class="eyebrow eyebrow--teal rv">What we value</p>
  <h2 class="rv">How we work with people.</h2>
  <div class="cols3">${[['Industry-focused', 'Recruitment organized around four industries.'], ['People-first', 'Stronger teams and meaningful career growth.'], ['Transparent', 'Integrity and accountability in every step.']].map(([t, d]) => `<article class="glass rv"><h3>${t}</h3><p>${d}</p></article>`).join('')}</div>
</div></section>
${cta('Build your team with us.')}`;

/* ---------- services ---------- */
const FIT = { 'Permanent Staffing': ['Core roles you plan to keep', 'Screening and interview scheduling', 'Offer and onboarding support'], 'Contract Staffing': ['Projects with a set end date', 'Cover for busy periods or leave', 'Specialist skills for a short time'], 'Contract-to-Hire': ['Roles where fit matters most', 'A working trial before committing', 'A clear path to a permanent offer'], 'Executive Search': ['Leadership and senior positions', 'Confidential searches', 'A focused shortlist'], 'Talent Acquisition / RPO': ['Teams hiring at volume', 'Hiring without a large internal team', 'One process across many roles'], 'Career Consulting': ['Resume feedback', 'Interview preparation', 'Planning your next move'] };
const services = `${pagehead('Services', 'The right talent. The right solution.', 'Six ways we can help, for employers and for candidates.')}
<section class="band"><div class="wrap svcs">${SERV.map(([t, d], i) => `<article class="svc rv" id="${slug(t)}"><span class="num">${String(i + 1).padStart(2, '0')}</span><div><h2>${t}</h2><p>${d}</p></div><div><h3>Suited for</h3><ul class="ticks">${FIT[t].map((x) => `<li>${x}</li>`).join('')}</ul></div><a class="btn btn--ghost btn--sm" href="${t === 'Career Consulting' ? 'careers.html' : 'contact.html?service=' + slug(t)}">${t === 'Career Consulting' ? 'Find a role' : 'Inquire'}</a></article>`).join('')}</div></section>
${cta('Not sure which service fits?')}`;

/* ---------- industries ---------- */
const industries = `${pagehead('Industries', 'Four industries. One connected partner.', 'Choose an industry to see the roles we recruit for and the current sample openings.')}
<section class="band band--paper"><div class="wrap">${indCards()}</div></section>
${cta('Hiring in one of these fields?')}`;

const ROWS = [
  [
      ['Software development', 'Java, Python, .NET, Full Stack Developer'],
      ['AI and ML', 'AI Engineer, ML Engineer, NLP Engineer'],
      ['Data and analytics', 'Data Analyst, Data Scientist, Data Engineer'],
      ['Cloud', 'AWS, Azure, GCP Engineer'],
      ['Cybersecurity', 'SOC Analyst, Security Engineer'],
      ['DevOps', 'DevOps Engineer, SRE'],
      ['Quality assurance', 'QA Analyst, Automation Tester, SDET'],
      ['Enterprise applications', 'SAP, Salesforce, ServiceNow'],
      ['Web and mobile', 'React, Angular, Android, iOS Developer'],
      ['Infrastructure', 'Network Engineer, System Administrator'],
      ['Business technology', 'Business Analyst, Product Manager'],
      ['Project management', 'Scrum Master, Project Manager'],
    ],
  [
      ['Finance and accounting', 'Financial Analyst, Accountant, Auditor'],
      ['Supply chain', 'Supply Chain Analyst, Procurement Specialist'],
      ['Logistics', 'Logistics Coordinator, Inventory Analyst'],
      ['Mechanical engineering', 'Mechanical Engineer, Design Engineer'],
      ['Civil engineering', 'Civil Engineer, Structural Engineer'],
      ['Manufacturing', 'Production Engineer, Operations Manager'],
      ['Human resources', 'HR Generalist, Talent Acquisition Specialist'],
      ['Sales and marketing', 'Business Development Executive, Marketing Analyst'],
      ['Administration', 'Administrative Assistant, Office Manager'],
      ['Business operations', 'Operations Analyst, Business Analyst'],
      ['Quality and compliance', 'Quality Analyst, Compliance Specialist'],
      ['Banking and insurance', 'Risk Analyst, Credit Analyst'],
    ],
  [
      ['Agricultural science', 'Agricultural Scientist'],
      ['Agronomy', 'Agronomist, Crop Specialist'],
      ['Engineering', 'Agricultural Engineer'],
      ['Food science', 'Food Scientist, Food Technologist'],
      ['Agribusiness', 'Agribusiness Analyst, Business Manager'],
      ['Soil science', 'Soil Scientist, Soil Technician'],
      ['Plant science', 'Plant Scientist, Plant Breeder'],
      ['Research', 'Research Associate'],
      ['Precision agriculture', 'Agritech Specialist, GIS Analyst'],
      ['Sustainability', 'Sustainability Analyst'],
      ['Food safety', 'Food Safety Specialist, Quality Inspector'],
      ['Operations', 'Farm Manager, Operations Coordinator'],
      ['Horticulture', 'Horticulturist'],
      ['Supply chain', 'Agricultural Supply Chain Analyst'],
    ],
  [
      ['Biomedical engineering', 'Biomedical Engineer'],
      ['Biotechnology', 'Biotechnologist, Research Associate'],
      ['Clinical research', 'Clinical Research Associate, Coordinator'],
      ['Pharmaceutical sciences', 'Pharmaceutical Scientist'],
      ['Medical devices', 'Medical Device Engineer'],
      ['Bioinformatics', 'Bioinformatics Analyst'],
      ['Laboratory sciences', 'Laboratory Technician, Scientist'],
      ['Regulatory affairs', 'Regulatory Affairs Specialist'],
      ['Quality assurance', 'QA Specialist, QC Analyst'],
      ['Microbiology', 'Microbiologist'],
      ['Biochemistry', 'Biochemist'],
      ['Clinical data', 'Clinical Data Analyst'],
      ['Healthcare technology', 'Healthcare IT Specialist'],
      ['Validation', 'Validation Engineer'],
      ['Molecular biology', 'Molecular Biologist'],
    ],
];
const industryPages = IND.map(([n, id, c, d, k], i) => [INDS[i][1], `${n} | Merit Group Inc.`, `${d}`, `
<section class="hero hero--ind" style="--c:${c}"><div class="wrap hero__in">
  <div class="hero__copy"><p class="eyebrow">${n}</p><h1>${['Technology talent, from support to leadership.', 'People who keep business moving.', 'Talent for the field, the lab and the farm.', 'Specialists for science that matters.'][i]}</h1><p class="lead">${d} Permanent, contract and contract-to-hire.</p>
    <div class="row"><a class="btn" href="contact.html?industry=${k}">Hire talent ${arrow}</a><a class="hero__link" href="careers.html?industry=${k}">See open roles</a></div></div>
  <div class="hero__media"><img src="assets/img/photo-${id}-960.jpg" alt="" width="960" height="640"></div>
</div></section>
<section class="band"><div class="wrap">
  <p class="eyebrow rv">Roles we recruit for</p>
  <h2 class="rv">${ROWS[i].length} specializations.</h2>
  <ul class="roles">${ROWS[i].map(([a, x]) => `<li class="rv"><b>${a}</b><small>${x}</small></li>`).join('')}</ul>
</div></section>
<section class="band band--paper"><div class="wrap">
  <p class="eyebrow rv">Sample openings</p>
  <h2 class="rv">Roles in this industry.</h2>
  <p class="muted">Sample vacancies for the demo. They are not confirmed openings.</p>
  <div class="jobs" data-industry="${k}"></div>
  <div class="row"><a class="btn" href="careers.html?industry=${k}">Search and apply ${arrow}</a></div>
</div></section>
<section class="band"><div class="wrap">
  <p class="eyebrow rv">Other industries</p>
  <div class="others">${IND.map(([m], j) => j === i ? '' : `<a href="${INDS[j][1]}">${m} ${arrow}</a>`).join('')}</div>
</div></section>
${cta('Hiring in ' + n + '?')}`, ['industry']]);

/* ---------- how it works ---------- */
const journey = `${pagehead('How it works', 'Your recruitment journey. One portal.', 'What happens between sending your application and your first week.')}
<section class="band"><div class="wrap">
  <ol class="steps rv">${STEPS.map(([t, d], i) => `<li style="--d:${i}"><span>${i + 1}</span><b>${t}</b><p>${d}</p></li>`).join('')}</ol>
  <div class="row rv"><a class="btn" href="portal.html">Open the demo portal ${arrow}</a><a class="btn btn--ghost" href="admin.html">See the recruiter workspace</a></div>
</div></section>
<section class="band band--navy"><div class="wrap split">
  <div class="rv"><p class="eyebrow eyebrow--teal">Automated communication</p><h2>Every update. Automatically delivered.</h2><p class="lead">Each change of status creates a message for the candidate. In this review build the messages appear in the portal; no email is sent.</p></div>
  <ul class="mails">${MAILS.map(([t, d], i) => `<li class="rv" style="--d:${i}"><span class="mails__ic">✉</span><div><b>${t}</b><small>${d}</small></div><time>now</time></li>`).join('')}</ul>
</div></section>
${cta('Ready to start?')}`;

/* ---------- security ---------- */
const security = `${pagehead('Technology and security', 'Secure. Reliable. Built to scale.', 'These are the layers planned for the live platform. They are not part of this review build.')}
<section class="band band--deep"><div class="wrap split split--sec">
  <ul class="layers">${LAYERS.map(([t, d], i) => `<li class="glass rv" style="--d:${i}"><b>${t}</b><small>${d}</small></li>`).join('')}</ul>
  <div class="shield rv" aria-hidden="true"><i></i><i></i><i></i>
    <svg viewBox="0 0 200 240"><path d="M100 8 184 40v78c0 54-36 90-84 114C52 208 16 172 16 118V40z" fill="rgba(47,107,255,.18)" stroke="#19D3C5" stroke-width="3"/><path class="tick" d="m66 122 24 24 46-54" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></svg>
  </div>
</div></section>
${cta('Questions about your data?')}`;

/* ---------- contact ---------- */
const contact = `${pagehead('Contact', 'Tell us who you need.', 'Share the role and we will take it from there. This form is a demo: nothing is sent.')}
<section class="band band--paper"><div class="wrap contactgrid">
  <form class="panel" id="enquiry" novalidate>
    <div class="f2"><label>Your name<input name="name" autocomplete="name"></label><label>Company<input name="company" autocomplete="organization"></label></div>
    <div class="f2"><label>Work email<input name="email" type="email" autocomplete="email"></label><label>Industry<select name="industry">${IND.map(([n, , , , k]) => `<option value="${k}">${n}</option>`).join('')}</select></label></div>
    <label>Service<select name="service">${SERV.filter(([t]) => t !== 'Career Consulting').map(([t]) => `<option value="${slug(t)}">${t}</option>`).join('')}</select></label>
    <label>Roles you are hiring for<textarea name="message" rows="4"></textarea></label>
    <p class="err" role="alert"></p>
    <button class="btn" type="submit">Send inquiry ${arrow}</button>
    <p class="done-note" id="sent" role="status" hidden>Thank you. In the live site your inquiry would reach our team. This demo sends nothing.</p>
  </form>
  <aside class="panel">
    <h2>Reach us</h2>
    <dl class="reach"><dt>Email</dt><dd>[company email]</dd><dt>Phone</dt><dd>[phone number]</dd><dt>Office</dt><dd>[office address]</dd></dl>
    <h2>Looking for work?</h2>
    <p class="muted">Apply to a role and follow it in the candidate portal.</p>
    <div class="row"><a class="btn btn--ghost" href="careers.html">Browse careers</a></div>
  </aside>
</div></section>`;

/* ---------- faq and policy pages ---------- */
const FAQ = [
  ['For candidates', [['How do I apply?', 'Open a role on the Careers page, choose Apply now, and add your name, email and resume.'], ['How do I follow my application?', 'The candidate portal shows your current step, interview details, offer letter and messages.'], ['Which file types can I upload?', 'PDF, DOC or DOCX, up to 5 MB.'], ['Are the listed jobs real openings?', 'Not in this review build. They are sample vacancies that show how searching and applying work.']]],
  ['For employers', [['How do I request talent?', 'Send the roles you are hiring for through the contact page.'], ['What hiring types do you support?', 'Permanent, contract, contract-to-hire, executive search and recruitment process outsourcing.'], ['Which industries do you cover?', 'Information Technology, Professional Services, Agriculture and Agritech, and Biomedical and Life Sciences.']]],
];
const faq = `${pagehead('Help', 'Frequently asked questions.', 'Answers for candidates and employers.')}
<section class="band"><div class="wrap doc">${FAQ.map(([h, qs]) => `<h2>${h}</h2>${qs.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}`).join('')}</div></section>
${cta('Still have a question?')}`;

const DRAFT = '<p class="draft"><b>Draft for legal review.</b> This wording is a starting point and is not a final policy. Merit Group should have it reviewed before launch.</p>';
const policy = (title, lead, parts) => `${pagehead('Legal', title, lead)}
<section class="band"><div class="wrap doc">${DRAFT}${parts.map(([h, p]) => `<h2>${h}</h2><p>${p}</p>`).join('')}</div></section>`;
const privacy = policy('Privacy Policy', 'What happens to information you enter on this site.', [
  ['This review build', 'Applications, job changes and saved jobs are kept in your own browser. They are not sent to Merit Group or stored on a server. Resume files are not read or uploaded.'],
  ['Third parties', 'Fonts are loaded from Google Fonts, so your browser contacts Google when a page loads. The hosting provider keeps standard server logs.'],
  ['The live site', 'Before launch this policy must say what is collected, why, how long it is kept, who it is shared with, and how to ask for access or deletion, including rights under applicable US state privacy laws.'],
  ['Contact', 'Questions about privacy: [company email].'],
]);
const terms = policy('Terms of Use', 'The terms for using this website.', [
  ['Use of the site', 'Use the site lawfully and do not interfere with its operation or try to access data that is not yours.'],
  ['Job information', 'Vacancies shown in this review build are samples. Listing a role does not promise an interview, an offer or employment.'],
  ['Content', 'Text, logo and design belong to Merit Group Inc. Photographs are used under the licenses listed on the photo credits page.'],
  ['Changes', 'These terms may be updated. The version on this page applies.'],
]);
const eeo = policy('Equal Employment Opportunity', 'Our commitment to fair hiring.', [
  ['Statement', 'Merit Group Inc. is an equal opportunity employer. All qualified applicants are considered without regard to race, color, religion, sex (including pregnancy, sexual orientation and gender identity), national origin, age, disability, genetic information, veteran status or any other characteristic protected by law.'],
  ['Accommodations', 'If you need a reasonable accommodation to apply or interview, contact [company email] or [phone number].'],
]);
const access = policy('Accessibility', 'We want everyone to be able to use this site.', [
  ['What we aim for', 'We aim to meet WCAG 2.1 level AA: keyboard access, readable contrast, labelled form fields and layouts that work on small screens. The site has not had a formal audit.'],
  ['Tell us about a problem', 'If something does not work for you, contact [company email] and describe the page and the problem.'],
]);

/* ---------- careers ---------- */
const careers = `
<section class="pagehead pagehead--search"><div class="wrap">
  <p class="eyebrow eyebrow--teal">Careers</p>
  <h1>Find your next role</h1>
  <p class="lead">Sample vacancies that show how searching and applying work. They are not confirmed openings.</p>
  <form class="search" id="search" role="search">
    <label><span>Keyword</span><input type="search" name="q" placeholder="Job title or skill"></label>
    <label><span>Location</span><select name="loc"><option value="">All locations</option></select></label>
    <button class="btn" type="submit">Search jobs</button>
  </form>
  <div class="quick" id="quick" role="group" aria-label="Browse by industry"></div>
</div></section>
<section class="band band--tight band--paper"><div class="wrap finder">
  <aside class="filt" id="filt" aria-label="Filters">
    <div class="filt__head"><h2>Filters</h2><button type="button" class="link" data-clear>Clear all</button></div>
    <div id="groups"></div>
  </aside>
  <div class="results">
    <div class="toolbar">
      <p id="count" role="status" aria-live="polite"></p>
      <button type="button" class="tbtn tbtn--filters" id="toggle-filters" aria-expanded="false" aria-controls="filt">Filters</button>
      <button type="button" class="tbtn" id="saved" aria-pressed="false">Saved jobs</button>
      <label class="sort">Sort<select id="sort"><option value="new">Newest first</option><option value="az">Title A to Z</option><option value="exp">Least experience first</option></select></label>
    </div>
    <div class="chips" id="chips"></div>
    <div class="jobs" id="jobs"></div>
    <div class="more"><button type="button" class="btn btn--ghost" id="more">Show more roles</button></div>
  </div>
</div></section>
<div class="drawer" id="drawer" hidden>
  <div class="drawer__bg" data-close></div>
  <div class="drawer__panel" role="dialog" aria-modal="true" aria-label="Job">
    <button class="x" type="button" data-close aria-label="Close">×</button>
    <div id="job"></div>
    <form id="apply" novalidate hidden>
      <button type="button" class="link" id="back">← Back to job details</button>
      <label>Full name<input name="name" autocomplete="name" required></label>
      <label>Email address<input name="email" type="email" autocomplete="email" required></label>
      <label>Resume<span class="drop"><input name="resume" type="file" accept=".pdf,.doc,.docx" required><small>PDF, DOC or DOCX, up to 5 MB</small></span></label>
      <p class="err" role="alert"></p>
      <button class="btn btn--block" type="submit">Submit application</button>
      <p class="note">Demo: your details stay in this browser. The file itself is not read or uploaded.</p>
    </form>
    <div class="done" id="done" hidden><span>✓</span><h3>Application submitted</h3><p>Your application ID is <b id="done-id"></b>.</p><a class="btn" href="portal.html">Track it in the portal ${arrow}</a></div>
  </div>
</div>`;

/* ---------- portal ---------- */
const portal = `
<section class="app"><div class="wrap">
  <div class="app__head"><div><p class="eyebrow">Candidate portal · demo</p><h1 id="hello">Welcome back</h1><p class="muted">Here is where your application stands.</p></div>
    <label class="pick">Viewing as<select id="who"></select></label></div>
  <div id="portal"></div>
</div></section>`;

/* ---------- recruiter ---------- */
const admin = `
<section class="app"><div class="wrap">
  <div class="app__head"><div><p class="eyebrow">Recruiter workspace · demo</p><h1>Complete recruitment management</h1><p class="muted">Sample data. Drag a card, or open it to change the status.</p></div>
    <button class="btn btn--ghost btn--sm" type="button" id="reset">Reset demo data</button></div>
  <div class="tabs" role="tablist">${[['pipeline', 'Pipeline'], ['database', 'Candidates'], ['jobsman', 'Jobs'], ['interviews', 'Interviews']].map(([k, t], i) => `<button type="button" role="tab" data-tab="${k}" aria-selected="${i === 0}">${t}</button>`).join('')}
    <input type="search" id="q" placeholder="Search candidates" aria-label="Search candidates"></div>
  <div id="view"></div>
</div></section>
<div class="drawer" id="drawer" hidden><div class="drawer__bg" data-close></div><div class="drawer__panel" role="dialog" aria-modal="true" aria-label="Candidate details"><button class="x" type="button" data-close aria-label="Close">×</button><div id="detail"></div></div></div>`;

/* ---------- credits, taken from Option 4 so attribution stays identical ---------- */
const src = fs.readFileSync(path.join(ROOT, '..', 'site4', 'credits', 'index.html'), 'utf8');
const used = fs.readdirSync(path.join(ROOT, 'assets', 'img')).filter((f) => f.endsWith('-960.jpg'));
const items = (src.match(/<li>.*?<\/li>/gs) || []).filter((li) => used.some((f) => li.includes(f))).map((li) => li.replaceAll('../assets/', 'assets/'));
if (items.length !== used.length) throw new Error(`photo credits: found ${items.length} of ${used.length}`);
const credits = `<section class="pagehead"><div class="wrap"><h1>Photograph credits</h1><p class="lead">Licensed stand-in photographs from Wikimedia Commons, to be replaced with Merit Group's own.</p></div></section><section class="band band--tight"><div class="wrap"><ul class="credits">${items.join('')}</ul></div></section>`;

const pages = [
  ['index.html', 'Merit Group Inc. | Connecting talent, building opportunities', 'Multi-industry staffing with a candidate portal and recruiter workspace.', home, []],
  ['about.html', 'About | Merit Group Inc.', 'A multi-industry staffing partner.', about, []],
  ['services.html', 'Services | Merit Group Inc.', 'Permanent, contract, executive search, RPO and career consulting.', services, []],
  ['industries.html', 'Industries | Merit Group Inc.', 'The four industries we recruit for.', industries, []],
  ...industryPages,
  ['how-it-works.html', 'How it works | Merit Group Inc.', 'From application to onboarding.', journey, []],
  ['security.html', 'Security | Merit Group Inc.', 'Planned technology and security layers.', security, []],
  ['contact.html', 'Contact | Merit Group Inc.', 'Tell us who you need.', contact, ['contact']],
  ['faq.html', 'FAQ | Merit Group Inc.', 'Questions from candidates and employers.', faq, []],
  ['privacy.html', 'Privacy Policy | Merit Group Inc.', 'Privacy policy draft.', privacy, []],
  ['terms.html', 'Terms of Use | Merit Group Inc.', 'Terms of use draft.', terms, []],
  ['equal-opportunity.html', 'Equal Opportunity | Merit Group Inc.', 'Equal employment opportunity statement.', eeo, []],
  ['accessibility.html', 'Accessibility | Merit Group Inc.', 'Accessibility statement.', access, []],
  ['careers.html', 'Careers | Merit Group Inc.', 'Browse sample roles and apply.', careers, ['careers']],
  ['portal.html', 'Candidate portal | Merit Group Inc.', 'Track an application from applied to onboarding.', portal, ['portal'], 'is-app'],
  ['admin.html', 'Recruiter workspace | Merit Group Inc.', 'Manage candidates, jobs and interviews.', admin, ['admin'], 'is-app'],
  ['credits.html', 'Photo credits | Merit Group Inc.', 'Photograph credits.', credits, []],
];
for (const [f, t, d, b, s, c] of pages) fs.writeFileSync(path.join(ROOT, f), shell(f, t, d, b, s, `pg-${f.replace('.html', '')}${c ? ' ' + c : ''}`));
console.log('built', pages.length, 'pages');
