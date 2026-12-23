// Generates every page of the Merit Group Inc. site. Run: node _build/build.mjs
import fs from 'node:fs';
import path from 'node:path';
const ROOT = path.resolve(import.meta.dirname, '..');
const NAME = 'Merit Group Inc.';
const TAG = 'Experience Across All Industries.';
const arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const mark = '<svg viewBox="0 0 40 40" fill="none" aria-hidden="true"><rect x="1" y="1" width="38" height="38" stroke="#C4A46B" stroke-opacity=".6"/><path d="M9 29V11l11 12 11-12v18" stroke="#C4A46B" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/></svg>';
const loaderMark = '<img class="loader__img" src="assets/logo/logo-mark.png" alt="" width="150" height="100">';

const P = { // stand-in photographs (see credits.html)
  it:     ['f102345379', 'Software code on a laptop screen'],
  nonit:  ['f189854780', 'Two engineers walking through an industrial hall'],
  agri:   ['f197661', 'A researcher taking notes in a field of crops'],
  bio:    ['f147925165', 'A laboratory with analysis equipment and technicians'],
  people: ['f146465733', 'A professional presenting to a room of colleagues'],
  lounge: ['f126977169', 'A modern office lounge with sofas and plants'],
  desk:   ['f61681597', 'A notebook, laptop and coffee cup on a desk'],
  glass:  ['f203019865', 'A glass-walled corridor in a modern office'],
  sci:    ['f84890870', 'A scientist working at a laboratory instrument'],
  clean:  ['f108127192', 'Technicians working in a clean room'],
};
const img = (k, o = {}) => {
  const [id, alt] = P[k];
  const full = fs.existsSync(path.join(ROOT, `assets/img/photo-${id}.jpg`)) && o.big ? `photo-${id}.jpg` : `photo-${id}-960.jpg`;
  return `<img src="assets/img/${full}" alt="${o.alt ?? alt}" ${o.par ? `data-par="${o.par}"` : ''} loading="${o.eager ? 'eager' : 'lazy'}" decoding="async">`;
};
const bgUrl = (k, big = false) => { const id = P[k][0]; return `assets/img/${big && fs.existsSync(path.join(ROOT, `assets/img/photo-${id}.jpg`)) ? `photo-${id}.jpg` : `photo-${id}-960.jpg`}`; };

const NAV = [['Home', 'index.html'], ['About', 'about.html'], ['Services', 'services.html'], ['Industries', 'industries.html'], ['Employers', 'employers.html'], ['Candidates', 'candidates.html'], ['Careers', 'careers.html'], ['Contact', 'contact.html']];

const INDUSTRIES = {
  it: {
    n: '01', file: 'information-technology.html', name: 'Information Technology', tint: '#6EA8FE', motif: 'network', hero: 'it', band: 'glass', second: 'lounge', view: 'explorer',
    tag: 'Technology Talent for a Digital-First World.',
    chips: ['Software Development', 'AI & Machine Learning', 'Data & Analytics', 'Cloud Computing', 'Cybersecurity', 'DevOps', 'Quality Assurance', 'Enterprise Applications', 'Web & Mobile Development'],
    seoTitle: 'IT Staffing & Technology Recruitment',
    seoDesc: 'Merit Group Inc. recruits technology professionals in software development, AI and machine learning, data, cloud, cybersecurity, DevOps, QA, enterprise applications and web and mobile.',
    intro: 'Technology teams are only as strong as the people on them. We recruit across software, data, cloud and security, looking for professionals whose skills match the stack, the stage and the way your team works.',
    facts: ['12 technology specializations', 'Permanent, contract and executive hiring'],
    specs: [
      ['Software Development', 'Java Developer|Python Developer|.NET Developer|Full Stack Developer'],
      ['AI & Machine Learning', 'AI Engineer|ML Engineer|NLP Engineer'],
      ['Data & Analytics', 'Data Analyst|Data Scientist|Data Engineer'],
      ['Cloud Computing', 'AWS Engineer|Azure Engineer|GCP Engineer'],
      ['Cybersecurity', 'SOC Analyst|Security Engineer'],
      ['DevOps', 'DevOps Engineer|Site Reliability Engineer'],
      ['Quality Assurance', 'QA Analyst|Automation Tester|SDET'],
      ['Enterprise Applications', 'SAP Consultant|Salesforce Developer|ServiceNow Developer'],
      ['Web & Mobile Development', 'React Developer|Angular Developer|Android Developer|iOS Developer'],
      ['Infrastructure', 'Network Engineer|System Administrator'],
      ['Business Technology', 'Business Analyst|Product Manager'],
      ['Project Management', 'Scrum Master|Project Manager'],
    ],
    caps: [['Stack-aware sourcing', 'We search for candidates by the technologies, tools and environments your team actually uses.'], ['Skills-based evaluation', 'Candidates are reviewed against the technical and professional requirements you set.'], ['Flexible engagement', 'Permanent hires, contract specialists and contract-to-hire arrangements.']],
    related: ['Permanent Staffing', 'Contract Staffing', 'Contract-to-Hire', 'Talent Acquisition / RPO'],
  },
  nonit: {
    n: '02', file: 'non-it.html', name: 'Non-IT & Professional Services', tint: '#C4A46B', motif: 'bars', hero: 'nonit', band: 'people', second: 'desk', view: 'grid',
    tag: 'Empowering Businesses Beyond Technology.',
    chips: ['Finance & Accounting', 'Supply Chain', 'Logistics', 'Mechanical Engineering', 'Civil Engineering', 'Manufacturing', 'Human Resources', 'Sales & Marketing', 'Business Operations', 'Quality & Compliance'],
    seoTitle: 'Non-IT & Professional Services Recruitment',
    seoDesc: 'Merit Group Inc. recruits professionals in finance, supply chain, logistics, engineering, manufacturing, HR, sales and marketing, operations, quality and banking.',
    intro: 'Every business runs on functions that are not technology: finance, engineering, operations, people. We recruit for those functions with the same care, matching the discipline, the sector and the level of responsibility.',
    facts: ['12 professional specializations', 'From analysts to operations leaders'],
    specs: [
      ['Finance & Accounting', 'Financial Analyst|Accountant|Auditor'],
      ['Supply Chain', 'Supply Chain Analyst|Procurement Specialist'],
      ['Logistics', 'Logistics Coordinator|Inventory Analyst'],
      ['Mechanical Engineering', 'Mechanical Engineer|Design Engineer'],
      ['Civil Engineering', 'Civil Engineer|Structural Engineer'],
      ['Manufacturing', 'Production Engineer|Operations Manager'],
      ['Human Resources', 'HR Generalist|Talent Acquisition Specialist'],
      ['Sales & Marketing', 'Business Development Executive|Marketing Analyst'],
      ['Administration', 'Administrative Assistant|Office Manager'],
      ['Business Operations', 'Operations Analyst|Business Analyst'],
      ['Quality & Compliance', 'Quality Analyst|Compliance Specialist'],
      ['Banking & Insurance', 'Risk Analyst|Credit Analyst'],
    ],
    caps: [['Function-focused search', 'We recruit by discipline, so a finance brief reaches finance professionals.'], ['Sector context', 'Requirements are read against the industry you operate in, not only the job title.'], ['Scalable support', 'From a single hire to a recurring hiring programme.']],
    related: ['Permanent Staffing', 'Executive Search', 'Workforce Consulting', 'Recruitment Partnerships'],
  },
  agri: {
    n: '03', file: 'agriculture.html', name: 'Agriculture & Agritech', tint: '#8FBF8F', motif: 'field', hero: 'agri', band: 'agri', second: 'sci', view: 'grid',
    tag: 'Cultivating Talent for a Sustainable Future.',
    chips: ['Agricultural Science', 'Agronomy', 'Agricultural Engineering', 'Food Science', 'Agribusiness', 'Soil Science', 'Plant Science', 'Precision Agriculture', 'Sustainability', 'Food Safety'],
    seoTitle: 'Agriculture & Agritech Recruitment',
    seoDesc: 'Merit Group Inc. recruits agricultural scientists, agronomists, food scientists, agricultural engineers, agribusiness analysts and precision agriculture specialists.',
    intro: 'Agriculture now spans field science, food systems and data-driven farming. We recruit people who bring that mix: researchers, agronomists, engineers and analysts who can work from the lab to the land.',
    facts: ['14 agriculture specializations', 'Research, production and agribusiness'],
    specs: [
      ['Agricultural Science', 'Agricultural Scientist'],
      ['Agronomy', 'Agronomist|Crop Specialist'],
      ['Agricultural Engineering', 'Agricultural Engineer'],
      ['Food Science', 'Food Scientist|Food Technologist'],
      ['Agribusiness', 'Agribusiness Analyst|Business Manager'],
      ['Soil Science', 'Soil Scientist|Soil Technician'],
      ['Plant Science', 'Plant Scientist|Plant Breeder'],
      ['Research', 'Research Associate'],
      ['Precision Agriculture', 'Agritech Specialist|GIS Analyst'],
      ['Sustainability', 'Sustainability Analyst'],
      ['Food Safety', 'Food Safety Specialist|Quality Inspector'],
      ['Operations', 'Farm Manager|Operations Coordinator'],
      ['Horticulture', 'Horticulturist'],
      ['Supply Chain', 'Agricultural Supply Chain Analyst'],
    ],
    caps: [['Science-literate screening', 'Candidates are reviewed for the qualifications and field experience your role depends on.'], ['Research to operations', 'One recruitment partner for lab, field, plant and business roles.'], ['Seasonal and project needs', 'Contract and contract-to-hire options for work that follows the calendar.']],
    related: ['Contract Staffing', 'Permanent Staffing', 'Talent Acquisition / RPO', 'Workforce Consulting'],
  },
  bio: {
    n: '04', file: 'biomedical.html', name: 'Biomedical & Life Sciences', tint: '#5CC8C0', motif: 'helix', hero: 'bio', band: 'clean', second: 'sci', view: 'explorer',
    tag: 'Connecting Scientific Talent with Meaningful Innovation.',
    chips: ['Biomedical Engineering', 'Biotechnology', 'Clinical Research', 'Pharmaceutical Sciences', 'Medical Devices', 'Bioinformatics', 'Laboratory Sciences', 'Regulatory Affairs', 'Quality Assurance', 'Molecular Biology'],
    seoTitle: 'Biomedical & Life Sciences Recruitment',
    seoDesc: 'Merit Group Inc. recruits biomedical engineers, biotechnologists, clinical research staff, regulatory affairs specialists, laboratory scientists and bioinformatics analysts.',
    intro: 'In life sciences, qualifications and regulatory understanding are not optional. We recruit across laboratory, clinical, device and regulatory roles, reading each requirement closely before we search.',
    facts: ['15 life sciences specializations', 'Laboratory, clinical and regulatory roles'],
    specs: [
      ['Biomedical Engineering', 'Biomedical Engineer'],
      ['Biotechnology', 'Biotechnologist|Research Associate'],
      ['Clinical Research', 'Clinical Research Associate|Clinical Research Coordinator'],
      ['Pharmaceutical Sciences', 'Pharmaceutical Scientist'],
      ['Medical Devices', 'Medical Device Engineer'],
      ['Bioinformatics', 'Bioinformatics Analyst'],
      ['Laboratory Sciences', 'Laboratory Technician|Laboratory Scientist'],
      ['Regulatory Affairs', 'Regulatory Affairs Specialist'],
      ['Quality Assurance', 'QA Specialist|QC Analyst'],
      ['Microbiology', 'Microbiologist'],
      ['Biochemistry', 'Biochemist'],
      ['Clinical Data', 'Clinical Data Analyst'],
      ['Healthcare Technology', 'Healthcare IT Specialist'],
      ['Validation', 'Validation Engineer'],
      ['Molecular Biology', 'Molecular Biologist'],
    ],
    caps: [['Credential-aware search', 'We read qualification and compliance requirements first, then source.'], ['Regulated-environment fit', 'Candidates are reviewed for experience in the regulated settings your roles operate in.'], ['Clear communication', 'Precise, documented updates from brief to shortlist.']],
    related: ['Permanent Staffing', 'Contract Staffing', 'Executive Search', 'Recruitment Partnerships'],
  },
};
const IND = Object.values(INDUSTRIES);
const indKeys = Object.keys(INDUSTRIES);
const colors = { it: '#6EA8FE', nonit: '#C4A46B', agri: '#8FBF8F', bio: '#5CC8C0' };

const SERVICES = [
  ['Permanent Staffing / Direct Hire', 'Long-term recruitment and direct employer hiring.'],
  ['Contract Staffing', 'Flexible project-based workforce support.'],
  ['Contract-to-Hire', 'Evaluation before permanent employment.'],
  ['Executive Search', 'Leadership and senior-level recruitment.'],
  ['Talent Acquisition / RPO', 'Structured sourcing and recruitment support.'],
  ['Career Consulting', 'Career guidance and professional profile development.'],
  ['Resume Optimization', 'Resumes aligned with industry requirements.'],
  ['Interview Preparation', 'Professional interview readiness.'],
  ['Workforce Consulting', 'Workforce strategy support.'],
  ['Recruitment Partnerships', 'Collaboration with employers and vendors.'],
];
const STEPS = [
  ['Requirement Analysis', 'We start by understanding the role, the team, the skills that matter and the timeline.'],
  ['Strategic Talent Sourcing', 'We search our industry-focused network and targeted channels for professionals who fit the brief.'],
  ['Candidate Screening', 'Each candidate is reviewed for qualifications, experience and fit against the agreed requirements.'],
  ['Candidate Presentation', 'We present a focused shortlist with the context you need to decide.'],
  ['Interview Coordination', 'We coordinate scheduling and communication between candidates and your team.'],
  ['Selection & Onboarding', 'We support the offer stage and the move into the new role.'],
  ['Relationship Management', 'We stay in touch after the hire to learn what worked and what the next need looks like.'],
];
const WHY = [
  ['Multi-industry expertise', 'Four focused verticals under one roof, so one partner can support several parts of your business.'],
  ['Industry-focused sourcing', 'We recruit by discipline and sector, not by keyword alone.'],
  ['Quality-driven evaluation', 'Candidates are reviewed against clear requirements before they reach you.'],
  ['Personalized solutions', 'Every brief is read on its own terms: the team, the timeline and the culture.'],
  ['Professional communication', 'Clear, timely and respectful contact with employers and candidates alike.'],
  ['Flexible staffing', 'Permanent, contract, contract-to-hire and executive options.'],
  ['Long-term relationships', 'We measure success by how well the connection lasts, not only by the day it begins.'],
];

const esc = s => s.replace(/&/g, '&amp;');

/* ---------- shared fragments ---------- */
function head({ title, desc, file, extra = '' }) {
  const t = esc(title);
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${t}</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#0A192F">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${NAME}">
<meta property="og:title" content="${t}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="share.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="assets/logo/favicon.png" type="image/png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Manrope:wght@500;600;700;800&display=swap">
<link rel="stylesheet" href="assets/css/style.css">
<script>document.documentElement.classList.add('js');try{if(sessionStorage.getItem('merit-seen'))document.documentElement.classList.add('seen')}catch(e){}</script>
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'Organization', name: NAME, slogan: TAG, description: 'Multi-industry staffing, recruitment and workforce solutions across Information Technology, Non-IT, Agriculture and Biomedical sectors.' })}</script>
${extra}</head>`;
}
const nav = cur => `<a class="skip" href="#main">Skip to content</a>
<div class="progress" aria-hidden="true"></div>
<div class="veil" aria-hidden="true"></div>
<header class="nav"><div class="wrap">
  <a class="logo" href="index.html" aria-label="${NAME} home"><img src="assets/logo/logo-mark.png" alt="" width="54" height="36"><span>Merit Group<small>INC.</small></span></a>
  <button class="menu-btn" aria-expanded="false" aria-controls="menu" aria-label="Menu"><span></span><span></span></button>
  <nav class="menu" id="menu" aria-label="Main">${NAV.map(([l, h]) => `<a href="${h}"${cur === h || (cur === 'industry' && h === 'industries.html') ? ' aria-current="page"' : ''}>${l.toUpperCase()}</a>`).join('')}</nav>
</div></header>`;
const liIcon = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4V21H3zM9.5 9.75h3.8v1.6h.06c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.77 2.55 4.77 5.87V21h-4v-5.1c0-1.22-.02-2.78-1.8-2.78s-2.07 1.3-2.07 2.69V21h-4z"/></svg>';
const foot = () => `<footer class="foot"><div class="wrap">
  <div class="foot__grid">
    <div><a class="footlogo" href="index.html" aria-label="${NAME} home"><img src="assets/logo/logo-full.png" alt="${NAME}. ${TAG}" width="230" height="133"></a>
      <p>${NAME} is a multi-industry staffing and workforce solutions company connecting professionals with organizations across four industries.</p>
      <p><a class="li" href="#" data-linkedin>${liIcon}<span>LinkedIn</span></a></p></div>
    <div><h4>Navigate</h4><ul>${NAV.map(([l, h]) => `<li><a href="${h}">${l}</a></li>`).join('')}</ul></div>
    <div><h4>Industries</h4><ul>${IND.map(i => `<li><a href="${i.file}">${esc(i.name)}</a></li>`).join('')}</ul></div>
    <div><h4>Services</h4><ul>${SERVICES.slice(0, 5).map(s => `<li><a href="services.html">${esc(s[0])}</a></li>`).join('')}<li><a href="services.html">All services</a></li></ul></div>
    <div><h4>Resources</h4><ul>
      <li><a href="employers.html">Submit hiring requirements</a></li><li><a href="candidates.html">Submit your resume</a></li><li><a href="careers.html">Careers</a></li>
      <li class="ph" data-email>[Email address to be confirmed]</li><li class="ph" data-phone>[Phone to be confirmed]</li><li class="ph">[Office address to be confirmed]</li></ul></div>
  </div>
  <div class="foot__base"><span>© 2026 ${NAME} · ${TAG}</span>
    <nav aria-label="Legal"><a href="privacy.html">Privacy Policy</a><a href="terms.html">Terms &amp; Conditions</a><a href="credits.html">Photo credits</a></nav></div>
</div></footer>
<script src="assets/js/config.js"></script>
<script src="assets/js/main.js"></script>
</body></html>`;

const fld = (p, id, label, type = 'text', o = {}) => {
  const fid = `${p}-${id}`, req = o.req ? ' required' : '';
  const lab = `<label for="${fid}">${label}${o.req ? ' <span class="req" aria-hidden="true">*</span>' : ''}</label>`;
  let ctl;
  if (type === 'select') ctl = `<select id="${fid}" name="${id}" data-label="${label}"${req}${o.prefill ? ' data-prefill' : ''}><option value="">Select…</option>${o.opts.map(x => `<option>${esc(x)}</option>`).join('')}</select>`;
  else if (type === 'textarea') ctl = `<textarea id="${fid}" name="${id}" data-label="${label}" rows="4"${req}${o.min ? ` minlength="${o.min}"` : ''}></textarea>`;
  else ctl = `<input id="${fid}" name="${id}" type="${type}" data-label="${label}"${req}${o.auto ? ` autocomplete="${o.auto}"` : ''}${type === 'file' ? ' accept=".pdf,.doc,.docx,.rtf"' : ''}>`;
  return `<div class="fld${o.full ? ' full' : ''}">${lab}${ctl}<div class="err" id="${fid}-err" aria-live="polite"></div></div>`;
};
const hp = '<div class="hp" aria-hidden="true"><label>Leave this empty<input type="text" name="_gotcha" tabindex="-1" autocomplete="off"></label></div>';
const consent = (p, text) => `<div class="fld full"><label class="consent" for="${p}-consent"><input type="checkbox" id="${p}-consent" name="consent" data-label="Consent" required><span>${text} <a class="link" href="privacy.html">Privacy Policy</a> <span class="req" aria-hidden="true">*</span></span></label><div class="err" id="${p}-consent-err" aria-live="polite"></div></div>`;
const INDS = ['Information Technology', 'Non-IT & Professional Services', 'Agriculture & Agritech', 'Biomedical & Life Sciences', 'Other / Not sure'];
const EMP = ['Permanent / Direct Hire', 'Contract', 'Contract-to-Hire', 'Executive Search', 'Not sure yet'];
const employerForm = (p = 'emp') => `<form class="form" data-form="employer" data-success="Thank you. Your hiring requirements have been received and our team will review them." novalidate>
${fld(p, 'full_name', 'Full Name', 'text', { req: 1, auto: 'name' })}${fld(p, 'company', 'Company Name', 'text', { req: 1, auto: 'organization' })}
${fld(p, 'email', 'Business Email', 'email', { req: 1, auto: 'email' })}${fld(p, 'phone', 'Phone Number', 'tel', { auto: 'tel' })}
${fld(p, 'industry', 'Industry', 'select', { req: 1, opts: INDS, prefill: 1 })}${fld(p, 'role', 'Position / Role Required', 'text', { req: 1 })}
${fld(p, 'employment_type', 'Employment Type', 'select', { req: 1, opts: EMP })}${fld(p, 'experience', 'Experience Requirements', 'text')}
${fld(p, 'location', 'Job Location', 'text', { full: 1 })}
${fld(p, 'description', 'Job Description', 'textarea', { full: 1, req: 1, min: 20 })}
${fld(p, 'additional', 'Additional Requirements', 'textarea', { full: 1 })}
${hp}${consent(p, 'I agree that Merit Group Inc. may use these details to respond to my inquiry.')}
<div class="full"><button class="btn" type="submit">Submit Hiring Requirements ${arrow}</button></div>
<div class="status full" role="status" tabindex="-1"></div></form>`;
const candidateForm = (p = 'cand') => `<form class="form" data-form="candidate" data-success="Thank you. Your details and resume have been received." novalidate enctype="multipart/form-data">
${fld(p, 'full_name', 'Full Name', 'text', { req: 1, auto: 'name' })}${fld(p, 'email', 'Email Address', 'email', { req: 1, auto: 'email' })}
${fld(p, 'phone', 'Phone Number', 'tel', { auto: 'tel' })}${fld(p, 'location', 'Location', 'text', { req: 1, auto: 'address-level2' })}
${fld(p, 'industry', 'Target Industry', 'select', { req: 1, opts: INDS, prefill: 1 })}${fld(p, 'role', 'Target Role', 'text', { req: 1 })}
${fld(p, 'skills', 'Skills', 'textarea', { full: 1, req: 1 })}${fld(p, 'experience', 'Experience', 'text', { req: 1 })}
${fld(p, 'linkedin', 'LinkedIn Profile', 'url')}
${fld(p, 'resume', 'Resume Upload (PDF, DOC or DOCX, up to 5 MB)', 'file', { full: 1, req: 1 })}
${hp}${consent(p, 'I consent to Merit Group Inc. storing and using my details and resume for recruitment purposes.')}
<div class="full"><button class="btn" type="submit">Submit Your Resume ${arrow}</button></div>
<div class="status full" role="status" tabindex="-1"></div></form>`;
const contactForm = (p = 'con', industry = '') => `<form class="form" data-form="contact" data-success="Thank you. Your message has been received." novalidate>
${fld(p, 'name', 'Name', 'text', { req: 1, auto: 'name' })}${fld(p, 'email', 'Email', 'email', { req: 1, auto: 'email' })}
${fld(p, 'subject', 'Subject', 'text', { req: 1 })}${fld(p, 'inquiry_type', 'Inquiry Type', 'select', { req: 1, opts: ['Hiring talent', 'Career opportunities', 'Recruitment partnership', 'General question'] })}
${fld(p, 'message', 'Message', 'textarea', { full: 1, req: 1, min: 10 })}
${industry ? `<input type="hidden" name="industry" value="${esc(industry)}">` : ''}${hp}${consent(p, 'I agree that Merit Group Inc. may use these details to respond to me.')}
<div class="full"><button class="btn" type="submit">Send Message ${arrow}</button></div>
<div class="status full" role="status" tabindex="-1"></div></form>`;

const finalCta = (cx = .5) => `<section class="sec final" aria-labelledby="final-h"><canvas class="fx" data-motif="globe" data-cx="${cx}" data-cy="1.12" data-r=".62" aria-hidden="true"></canvas>
<div class="wrap"><span class="eyebrow">Get in touch</span><h2 id="final-h" data-split>Let's Create Opportunities Together.</h2>
<p class="lead">Whether you are hiring, exploring career opportunities or establishing a recruitment partnership, ${NAME} welcomes the opportunity to connect.</p>
<div class="btn-row"><a class="btn" href="contact.html">Contact Our Team ${arrow}</a><a class="btn btn--ghost" href="careers.html">Explore Opportunities</a></div></div></section>`;

const pageHero = ({ crumb, h1, lead, motif = 'globe', cx = '.8', tint, photo, facts, big }) => `<section class="hero hero--page"${tint ? ` style="--tint:${tint}"` : ''}>
${photo ? `<div class="hero__photo" style="background-image:url('${bgUrl(photo, true)}')" data-par=".18"></div>` : ''}
<canvas class="fx" data-motif="${motif}" data-cx="${cx}" data-r=".3" aria-hidden="true"></canvas>
<div class="wrap"><p class="crumb">${crumb}</p><h1 data-split>${h1}</h1><p class="lead rv" data-delay="500" style="margin-top:28px;color:rgba(245,247,250,.78)">${lead}</p>${facts ? `<ul class="facts rv" data-delay="700">${facts.map(f => `<li>${f}</li>`).join('')}</ul>` : ''}</div></section>`;

function write(file, html) { fs.writeFileSync(path.join(ROOT, file), html); console.log(file, (html.length / 1024).toFixed(1) + 'KB'); }
const page = (cur, meta, body) => write(meta.file, head(meta) + `\n<body>\n${nav(cur)}\n<main id="main">\n${body}\n</main>\n` + foot());

/* ---------- HOME ---------- */
const accItems = IND.map((i, k) => `<article class="acc__item${k === 0 ? ' on' : ''}" style="--c:${i.tint}">
  <div class="acc__bg" style="background-image:url('${bgUrl(i.hero)}')"></div>
  <button class="acc__toggle" aria-expanded="${k === 0}" aria-label="${esc(i.name)}" style="position:absolute;inset:0;background:none;border:0;cursor:pointer;z-index:1"></button>
  <span class="acc__num">${i.n}</span><span class="acc__rot" aria-hidden="true">${esc(i.name)}</span>
  <div class="acc__in"><h3 class="acc__title">${esc(i.name)}</h3>
    <div class="acc__body"><p class="acc__tag">${i.tag}</p>
    <ul class="chips">${i.chips.slice(0, 6).map(c => `<li>${esc(c)}</li>`).join('')}<li>+${i.chips.length - 6} more</li></ul>
    <a class="btn" href="${i.file}" style="position:relative;z-index:2">View Specializations ${arrow}</a></div></div></article>`).join('');

const homeBody = `
<section class="hero" aria-labelledby="hero-h">
  <canvas class="fx" data-motif="globe" data-cx=".7" data-r=".4" aria-hidden="true"></canvas>
  <div class="hero__ghost" aria-hidden="true">${[...'MERIT GROUP'].map((c, i) => `<span style="animation-delay:${.4 + i * .06}s">${c === ' ' ? '&nbsp;' : c}</span>`).join('')}</div>
  <div class="wrap">
    <h1 id="hero-h" data-split>Exceptional Talent. <span class="gold">Endless Possibilities.</span></h1>
    <p class="sub rv" data-delay="700">Connecting People. Empowering Businesses. Shaping the Future.</p>
    <p class="lead rv" data-delay="850">Connecting exceptional professionals with forward-thinking organizations through industry-focused recruitment and workforce solutions.</p>
    <div class="btn-row rv" data-delay="1000"><a class="btn" href="#industries">Explore Our Expertise ${arrow}</a><a class="btn btn--ghost" href="employers.html">Partner With Us</a></div>
  </div>
  <a class="scroll-cue" href="#about"><span>Scroll</span><i></i></a>
</section>

<section class="sec light" id="about" aria-labelledby="about-h"><div class="wrap split">
  <div><span class="eyebrow">About ${NAME}</span><h2 class="h2" id="about-h" data-split>Where Talent Meets Opportunity.</h2>
    <p class="lead rv" style="margin-top:28px">${NAME} is a multi-industry staffing and workforce solutions company committed to bridging the gap between exceptional talent and evolving business needs.</p>
    <ul class="pillars rv">${['Industry-focused recruitment', 'Strategic talent acquisition', 'Personalized workforce solutions', 'Professional collaboration', 'Long-term relationships'].map((p, i) => `<li><b>0${i + 1}</b>${p}</li>`).join('')}</ul>
    <div class="btn-row"><a class="btn btn--ghost" href="about.html">About Merit Group</a></div></div>
  <div class="photo rv-img">${img('people', { par: '.08' })}<span class="tag">People first</span></div>
</div></section>

<section class="sec dark ind" id="industries" aria-labelledby="ind-h">
  <canvas class="fx" data-motif="verticals" aria-hidden="true"></canvas>
  <div class="wrap"><div class="sec-head"><span class="eyebrow">Our industries</span><h2 class="h2" id="ind-h" data-split>One Vision. Four Industry Specializations.</h2>
    <p class="lead rv" style="margin-top:24px;color:rgba(245,247,250,.72)">Explore each vertical. These are recruitment focus areas, not confirmed vacancies.</p></div>
    <div class="acc rv">${accItems}</div></div></section>

<section class="sec light" id="services" aria-labelledby="svc-h"><div class="wrap">
  <div class="sec-head"><span class="eyebrow">Our services</span><h2 class="h2" id="svc-h" data-split>Workforce Solutions Designed for Your Business.</h2></div>
  <ul class="svc rv">${SERVICES.map((s, i) => `<li><a href="services.html"><span class="n">${String(i + 1).padStart(2, '0')}</span><h3>${esc(s[0])}</h3><p>${s[1]}</p></a></li>`).join('')}</ul>
</div></section>

<section class="sec deep" id="why" aria-labelledby="why-h"><div class="wrap">
  <div class="sec-head"><span class="eyebrow">Why ${NAME.replace(' Inc.', '')}</span><h2 class="h2" id="why-h" data-split>Beyond Recruitment. Building Lasting Connections.</h2></div>
  <div class="why"><div class="why__vis"><div class="photo rv-img">${img('lounge', { par: '.08' })}</div></div>
  <ol>${WHY.map((w, i) => `<li class="rv" style="--d:${i * 40}ms"><h3>${w[0]}</h3><p>${w[1]}</p></li>`).join('')}</ol></div></div></section>

<section class="sec light" id="process" aria-labelledby="proc-h"><div class="wrap">
  <div class="sec-head" style="margin-bottom:0"><span class="eyebrow">Recruitment process</span><h2 class="h2" id="proc-h" data-split>A Structured Approach to Better Hiring.</h2></div>
  <div class="tl rv"><div class="tl__rail"></div><div class="tl__fill"></div>
    <div class="tl__steps" role="tablist" aria-label="Recruitment process steps">${STEPS.map((s, i) => `<button role="tab" aria-selected="false" data-title="${esc(s[0])}" data-text="${s[1]}"><span class="tl__dot">${String(i + 1).padStart(2, '0')}</span><span class="tl__name">${esc(s[0])}</span></button>`).join('')}</div>
    <div class="tl__panel" role="status" aria-live="polite"><b></b><div><h3></h3><p></p></div></div></div>
</div></section>

<section class="two" aria-label="Employers and candidates">
  <div class="journey journey--a" id="employers"><div class="journey__bg" style="background-image:url('${bgUrl('glass')}')"></div>
    <span class="eyebrow">For employers</span><h2 class="h2" style="font-size:clamp(2rem,3.6vw,3.2rem)" data-split>Build Your Workforce With Confidence.</h2>
    <p class="lead rv" style="margin-top:22px;color:rgba(245,247,250,.78)">Finding the right talent is essential to achieving business success. ${NAME} helps organizations connect with professionals across diverse industries through focused recruitment and workforce solutions.</p>
    <div class="btn-row"><a class="btn" href="employers.html#hire">Submit Hiring Requirements ${arrow}</a></div></div>
  <div class="journey journey--b" id="candidates"><div class="journey__bg" style="background-image:url('${bgUrl('desk')}')"></div>
    <span class="eyebrow">For candidates</span><h2 class="h2" style="font-size:clamp(2rem,3.6vw,3.2rem)" data-split>Your Ambition. Your Career. Your Future.</h2>
    <p class="lead rv" style="margin-top:22px;color:rgba(245,247,250,.78)">Every professional deserves the opportunity to build a meaningful career. Explore relevant professional opportunities through our industry-focused recruitment network.</p>
    <ul class="rv">${['Resume Development', 'Career Guidance', 'Profile Optimization', 'Interview Preparation', 'Opportunity Identification', 'Recruitment Network Connections'].map(x => `<li>${x}</li>`).join('')}</ul>
    <div class="btn-row"><a class="btn" href="candidates.html#resume">Submit Your Resume ${arrow}</a></div>
    <p class="note">We do not promise employment. Any fee for career consulting is stated separately from recruitment.</p></div>
</section>
${finalCta()}`;
page('index.html', { file: 'index.html', title: `${NAME} | Global Staffing & Workforce Solutions`, desc: 'Merit Group Inc. connects organizations with skilled professionals across Information Technology, Non-IT, Agriculture & Agritech, and Biomedical & Life Sciences.' },
  `<div class="loader" aria-hidden="true">${loaderMark}</div>` + homeBody);

/* ---------- INDUSTRY PAGES ---------- */
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-');
for (const [key, i] of Object.entries(INDUSTRIES)) {
  const p = key;
  const others = indKeys.filter(k => k !== key).map(k => INDUSTRIES[k]);
  const explorer = `<div class="explorer rv" style="--tint:${i.tint}"><div role="tablist" aria-label="${esc(i.name)} specializations">${i.specs.map((s, n) => `<button role="tab" id="${p}-t${n}" aria-selected="false" aria-controls="${p}-panel" data-name="${esc(s[0])}" data-roles="${esc(s[1])}">${esc(s[0])}<i>${String(n + 1).padStart(2, '0')}</i></button>`).join('')}</div>
    <div role="tabpanel" id="${p}-panel"><span class="eyebrow" style="margin:0">Example roles</span><h3></h3><ul class="roles"></ul><p class="disc">Target recruitment categories, not confirmed vacancies.</p><span class="pn" aria-hidden="true"></span></div></div>`;
  const grid = `<ul class="grid-roles rv" style="--tint:${i.tint}">${i.specs.map((s, n) => `<li><b>${String(n + 1).padStart(2, '0')}</b><h3>${esc(s[0])}</h3><p>${s[1].split('|').join(' · ')}</p></li>`).join('')}</ul><p class="muted" style="margin-top:22px;font-size:.9rem">Target recruitment categories, not confirmed vacancies.</p>`;
  const specSection = i.view === 'explorer'
    ? `<section class="sec light" aria-labelledby="spec-h"><div class="wrap"><div class="sec-head"><span class="eyebrow">Specializations</span><h2 class="h2" id="spec-h" data-split>Pick a specialization. See the roles.</h2></div>${explorer}</div></section>`
    : `<section class="sec dark" aria-labelledby="spec-h" style="--tint:${i.tint}"><div class="wrap"><div class="sec-head"><span class="eyebrow">Specializations</span><h2 class="h2" id="spec-h" data-split>${i.specs.length} areas. Real roles in each.</h2></div>${grid}</div></section>`;
  const band = `<section class="photo land rv-img" style="aspect-ratio:21/8;border-radius:0;max-height:60vh;width:100%" aria-hidden="false">${img(i.band, { par: '.1', big: 1 })}</section>`;
  const intro = `<section class="sec ${i.view === 'explorer' ? 'dark' : 'light'}" aria-labelledby="intro-h" style="--tint:${i.tint}"><div class="wrap split" ${key === 'nonit' || key === 'bio' ? 'style="direction:rtl"' : ''}>
    <div ${key === 'nonit' || key === 'bio' ? 'style="direction:ltr"' : ''}><span class="eyebrow">${esc(i.name)}</span><h2 class="h2" id="intro-h" data-split>${i.tag}</h2><p class="lead rv" style="margin-top:26px">${i.intro}</p>
      <div class="btn-row"><a class="btn" href="employers.html?industry=${encodeURIComponent(i.name === 'Non-IT & Professional Services' ? 'Non-IT & Professional Services' : i.name)}#hire">Hire in ${esc(i.name.split(' & ')[0])} ${arrow}</a></div></div>
    <div class="photo rv-img" ${key === 'nonit' || key === 'bio' ? 'style="direction:ltr"' : ''}>${img(i.second, { par: '.08' })}</div></div></section>`;
  const caps = `<section class="sec ${i.view === 'explorer' ? 'light' : 'deep'}" aria-labelledby="caps-h" style="--tint:${i.tint}"><div class="wrap"><div class="sec-head"><span class="eyebrow">Recruitment capabilities</span><h2 class="h2" id="caps-h" data-split>How we recruit in ${esc(i.name.split(' & ')[0])}.</h2></div>
    <ul class="caps rv">${i.caps.map(c => `<li><h3>${c[0]}</h3><p>${c[1]}</p></li>`).join('')}</ul></div></section>`;
  const ctas = `<section class="sec dark" aria-label="Employers and candidates"><div class="wrap cta-pair">
    <div class="cta-box rv"><span class="eyebrow" style="margin:0 0 14px">For employers</span><h3>Hiring in ${esc(i.name.split(' & ')[0])}?</h3><p>Tell us the role, the timeline and what the team needs.</p><div class="btn-row"><a class="btn" href="employers.html?industry=${encodeURIComponent(i.name)}#hire">Submit Hiring Requirements ${arrow}</a></div></div>
    <div class="cta-box rv" style="--d:100ms"><span class="eyebrow" style="margin:0 0 14px">For candidates</span><h3>Looking for your next role?</h3><p>Share your profile and target roles. We do not promise employment.</p><div class="btn-row"><a class="btn btn--ghost" href="candidates.html?industry=${encodeURIComponent(i.name)}#resume">Submit Your Resume ${arrow}</a></div></div></div></section>`;
  const rel = `<section class="sec light" aria-labelledby="rel-h"><div class="wrap"><span class="eyebrow">Related services</span><h2 class="h2" id="rel-h" data-split style="font-size:clamp(1.8rem,3.4vw,2.8rem)">Support that fits the hire.</h2>
    <div class="rel rv">${i.related.map(r => `<a href="services.html">${r}</a>`).join('')}</div>
    <div class="other rv" style="margin-top:56px">${others.map(o => `<a href="${o.file}" style="--c:${o.tint};border-color:rgba(10,25,47,.18);color:var(--navy)"><small style="color:${'var(--gold-ink)'}">${o.n}</small><span>${esc(o.name)}</span></a>`).join('')}</div></div></section>`;
  const contact = `<section class="sec deep" id="contact" aria-labelledby="ct-h"><div class="wrap split" style="align-items:start">
    <div><span class="eyebrow">Contact</span><h2 class="h2" id="ct-h" data-split>Talk to us about ${esc(i.name.split(' & ')[0])}.</h2><p class="lead rv" style="margin-top:24px;color:rgba(245,247,250,.75)">Send a short note and our team will get back to you using the email you provide.</p></div>
    <div class="formcard rv">${contactForm(p, i.name)}</div></div></section>`;
  const order = key === 'it' ? [intro, specSection, caps, ctas, rel, contact]
    : key === 'nonit' ? [intro, specSection, caps, band, ctas, rel, contact]
    : key === 'agri' ? [band, intro, specSection, caps, ctas, rel, contact]
    : [intro, band, specSection, caps, ctas, rel, contact];
  const hero = pageHero({ crumb: `<a href="index.html">Home</a> / <a href="industries.html">Industries</a> / ${esc(i.name)}`, h1: esc(i.name), lead: `${i.tag} ${i.intro.split('. ')[0]}.`, motif: i.motif, cx: '.78', tint: i.tint, photo: i.hero, facts: i.facts });
  page('industry', { file: i.file, title: `${i.seoTitle} | ${NAME}`, desc: i.seoDesc }, hero + order.join('\n') + finalCta());
}

/* ---------- INDUSTRIES HUB ---------- */
page('industries.html', { file: 'industries.html', title: `Industries We Recruit For | ${NAME}`, desc: 'Explore the four industry specializations of Merit Group Inc.: Information Technology, Non-IT and Professional Services, Agriculture and Agritech, and Biomedical and Life Sciences.' },
  pageHero({ crumb: '<a href="index.html">Home</a> / Industries', h1: 'One Vision. Four Industry Specializations.', lead: 'Each vertical has its own page, role list and recruitment focus. These are recruitment focus areas, not confirmed vacancies.' }) +
  `<section class="sec dark ind" aria-label="Industries"><canvas class="fx" data-motif="verticals" aria-hidden="true"></canvas><div class="wrap"><div class="acc rv">${accItems}</div></div></section>` + finalCta());

/* ---------- ABOUT ---------- */
page('about.html', { file: 'about.html', title: `About ${NAME} | Staffing & Workforce Solutions`, desc: `${NAME} is a multi-industry staffing and workforce solutions company committed to bridging the gap between exceptional talent and evolving business needs.` },
  pageHero({ crumb: '<a href="index.html">Home</a> / About', h1: 'Where Talent Meets Opportunity.', lead: `${NAME} is a multi-industry staffing and workforce solutions company committed to bridging the gap between exceptional talent and evolving business needs.`, photo: 'people' }) +
  `<section class="sec light" aria-labelledby="ap-h"><div class="wrap split"><div><span class="eyebrow">Our approach</span><h2 class="h2" id="ap-h" data-split>People first. Industry focused.</h2>
    <p class="lead rv" style="margin-top:26px">We build relationships on both sides of the hire. Employers get recruitment shaped around their sector and their team. Professionals get honest guidance and connections to relevant opportunities.</p>
    <ul class="pillars rv">${['Industry-focused recruitment', 'Strategic talent acquisition', 'Personalized workforce solutions', 'Professional collaboration', 'Long-term relationships'].map((x, n) => `<li><b>0${n + 1}</b>${x}</li>`).join('')}</ul></div>
    <div class="photo rv-img">${img('lounge', { par: '.08' })}</div></div></section>
  <section class="sec dark" aria-labelledby="co-h"><div class="wrap"><div class="sec-head"><span class="eyebrow">Company details</span><h2 class="h2" id="co-h" data-split>Facts we will confirm before publishing.</h2></div>
    <ul class="aside rv" style="max-width:640px"><li><b>Registered address</b><span class="ph">[To be confirmed]</span></li><li><b>Company history</b><span class="ph">[To be confirmed]</span></li><li><b>Leadership</b><span class="ph">[To be confirmed]</span></li><li><b>Areas served</b><span class="ph">[To be confirmed]</span></li></ul></div></section>` + finalCta());

/* ---------- SERVICES ---------- */
page('services.html', { file: 'services.html', title: `Recruitment & Workforce Services | ${NAME}`, desc: 'Permanent staffing, contract staffing, contract-to-hire, executive search, RPO, career consulting, resume optimization, interview preparation, workforce consulting and recruitment partnerships.' },
  pageHero({ crumb: '<a href="index.html">Home</a> / Services', h1: 'Workforce Solutions Designed for Your Business.', lead: 'Ten services across hiring, career support and workforce planning.' }) +
  `<section class="sec light" aria-label="Services"><div class="wrap"><ul class="svc rv">${SERVICES.map((s, n) => `<li><div class="s"><span class="n">${String(n + 1).padStart(2, '0')}</span><h3>${esc(s[0])}</h3><p>${s[1]}</p></div></li>`).join('')}</ul>
  <p class="muted" style="margin-top:28px;max-width:60ch">Career consulting, resume optimization and interview preparation are career-support services. Any related fee is stated separately from recruitment.</p></div></section>
  <section class="sec deep"><div class="wrap cta-pair"><div class="cta-box rv"><h3>Hiring?</h3><p>Share your requirements.</p><div class="btn-row"><a class="btn" href="employers.html#hire">Submit Hiring Requirements ${arrow}</a></div></div><div class="cta-box rv"><h3>Exploring your career?</h3><p>Send your resume.</p><div class="btn-row"><a class="btn btn--ghost" href="candidates.html#resume">Submit Your Resume ${arrow}</a></div></div></div></section>` + finalCta());

/* ---------- EMPLOYERS ---------- */
page('employers.html', { file: 'employers.html', title: `Employers: Submit Hiring Requirements | ${NAME}`, desc: 'Tell Merit Group Inc. who you need to hire. Industry-focused recruitment across IT, Non-IT, Agriculture and Biomedical roles.' },
  pageHero({ crumb: '<a href="index.html">Home</a> / Employers', h1: 'Build Your Workforce With Confidence.', lead: `Finding the right talent is essential to achieving business success. ${NAME} helps organizations connect with professionals across diverse industries through focused recruitment and workforce solutions.`, photo: 'glass' }) +
  `<section class="sec dark" id="hire" aria-labelledby="eh"><div class="wrap split" style="align-items:start"><div><span class="eyebrow">Employer inquiry</span><h2 class="h2" id="eh" data-split>Tell us who you need.</h2>
   <ul class="aside rv" style="margin-top:34px">${STEPS.slice(0, 4).map((s, n) => `<li><b>0${n + 1}</b>${s[0]}: ${s[1]}</li>`).join('')}</ul></div>
   <div class="formcard rv">${employerForm()}</div></div></section>` + finalCta());

/* ---------- CANDIDATES ---------- */
page('candidates.html', { file: 'candidates.html', title: `Candidates: Submit Your Resume | ${NAME}`, desc: 'Share your profile with Merit Group Inc. Resume development, career guidance, interview preparation and connections to professional opportunities.' },
  pageHero({ crumb: '<a href="index.html">Home</a> / Candidates', h1: 'Your Ambition. Your Career. Your Future.', lead: 'Every professional deserves the opportunity to build a meaningful career. Explore relevant professional opportunities through our industry-focused recruitment network.', photo: 'desk' }) +
  `<section class="sec light" aria-labelledby="cs"><div class="wrap split"><div><span class="eyebrow">Career support</span><h2 class="h2" id="cs" data-split>Support at every step.</h2>
   <ul class="pillars rv">${['Resume Development', 'Career Guidance', 'Profile Optimization', 'Interview Preparation', 'Opportunity Identification', 'Recruitment Network Connections'].map((x, n) => `<li><b>0${n + 1}</b>${x}</li>`).join('')}</ul>
   <p class="muted rv" style="margin-top:28px;max-width:52ch">We do not promise employment. Any fee for career consulting is stated separately from recruitment.</p></div>
   <div class="photo rv-img">${img('glass', { par: '.08' })}</div></div></section>
  <section class="sec dark" id="resume" aria-labelledby="cr"><div class="wrap split" style="align-items:start"><div><span class="eyebrow">Candidate registration</span><h2 class="h2" id="cr" data-split>Submit your resume.</h2><p class="lead rv" style="margin-top:24px;color:rgba(245,247,250,.75)">Tell us your target industry and role. Your details are used for recruitment purposes only, as described in our Privacy Policy.</p></div>
   <div class="formcard rv">${candidateForm()}</div></div></section>` + finalCta());

/* ---------- CAREERS ---------- */
page('careers.html', { file: 'careers.html', title: `Careers & Opportunities | ${NAME}`, desc: 'Explore the industries Merit Group Inc. recruits for and submit your resume to be considered for relevant professional opportunities.' },
  pageHero({ crumb: '<a href="index.html">Home</a> / Careers', h1: 'Explore Opportunities Across Four Industries.', lead: 'We recruit across four industries. The areas below are recruitment focus areas, not confirmed vacancies. No vacancies are advertised on this page.' }) +
  `<section class="sec light" aria-label="Focus areas"><div class="wrap"><div class="other rv" style="margin-top:0;grid-template-columns:repeat(2,1fr)">${IND.map(i => `<a href="${i.file}" style="border-color:rgba(10,25,47,.18);color:var(--navy);padding:38px 30px"><small style="color:var(--gold-ink)">${i.n}</small><span style="font-size:1.4rem">${esc(i.name)}</span><p style="margin-top:12px;color:var(--slate);font-size:.95rem">${esc(i.chips.slice(0, 4).join(' · '))}</p></a>`).join('')}</div>
  <div class="btn-row"><a class="btn" href="candidates.html#resume">Submit Your Resume ${arrow}</a></div></div></section>` + finalCta());

/* ---------- CONTACT ---------- */
page('contact.html', { file: 'contact.html', title: `Contact ${NAME}`, desc: `Contact ${NAME} about hiring, career opportunities or recruitment partnerships.` },
  `<section class="sec dark page-top" aria-labelledby="cth"><div class="wrap split" style="align-items:start"><div><p class="crumb"><a href="index.html">Home</a> / Contact</p><span class="eyebrow">Contact</span><h1 class="h2" id="cth" data-split style="font-size:clamp(2.4rem,5.4vw,4.6rem)">Let's Create Opportunities Together.</h1>
   <p class="lead rv" style="margin-top:24px;color:rgba(245,247,250,.78)">Whether you are hiring, exploring career opportunities or establishing a recruitment partnership, ${NAME} welcomes the opportunity to connect.</p>
   <ul class="aside rv" style="margin-top:34px"><li><b>Email</b><span class="ph" data-email>[Email address to be confirmed]</span></li><li><b>Phone</b><span class="ph" data-phone>[Phone to be confirmed]</span></li><li><b>Office</b><span class="ph">[Office address to be confirmed]</span></li><li><b>LinkedIn</b><a class="li link" href="#" data-linkedin>${liIcon}<span>${NAME} on LinkedIn</span></a></li></ul></div>
   <div class="formcard rv">${contactForm('main')}</div></div></section>`);

/* ---------- LEGAL ---------- */
const draft = '<p class="draft">Draft template: this page has not been reviewed by legal counsel. Have it reviewed and completed with confirmed company details before the site goes live.</p>';
page('privacy.html', { file: 'privacy.html', title: `Privacy Policy | ${NAME}`, desc: `How ${NAME} collects, uses and protects personal information.` },
  `<section class="sec dark page-top"><div class="wrap prose"><h1 class="h2">Privacy Policy</h1>${draft}
  <h2>Who we are</h2><p>${NAME} ("Merit Group", "we") provides staffing, recruitment and workforce solutions. Contact: <span class="ph">[Contact email to be confirmed]</span>. Registered address: <span class="ph">[To be confirmed]</span>.</p>
  <h2>What we collect</h2><p>When you use our forms we collect the details you enter: for employers, contact and hiring requirements; for candidates, contact details, skills, experience, LinkedIn profile and the resume you upload; for the contact form, your message.</p>
  <h2>How we use it</h2><ul><li>To respond to your inquiry.</li><li>To match candidates with employer requirements and share candidate profiles with employers, where the candidate has consented.</li><li>To operate and improve this website.</li></ul>
  <h2>Retention and your rights</h2><p>We keep personal information only as long as needed for these purposes. You may ask to access, correct or delete your information by contacting us at the address above. <span class="ph">[Retention period and applicable laws to be confirmed]</span></p>
  <h2>Security and third parties</h2><p>Forms are submitted over an encrypted connection to a processor we choose and configure. <span class="ph">[Processor names to be confirmed]</span></p></div></section>`);
page('terms.html', { file: 'terms.html', title: `Terms & Conditions | ${NAME}`, desc: `Terms of use for the ${NAME} website.` },
  `<section class="sec dark page-top"><div class="wrap prose"><h1 class="h2">Terms &amp; Conditions</h1>${draft}
  <h2>Use of this site</h2><p>This website provides information about ${NAME} and its recruitment services. Content is for general information.</p>
  <h2>No vacancies or guarantees</h2><p>Industries, specializations and example roles on this site describe our recruitment focus areas. They are not confirmed vacancies. Submitting a resume or inquiry does not create an employment relationship or guarantee employment, a placement or a candidate.</p>
  <h2>Fees</h2><p>Recruitment services for employers and career-support services for candidates are separate. Any fee for career consulting, resume optimization or interview preparation is stated separately before you agree to it.</p>
  <h2>Governing law</h2><p><span class="ph">[Jurisdiction and governing law to be confirmed]</span></p></div></section>`);

/* ---------- CREDITS ---------- */
const credits = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/img/credits.json'), 'utf8')).photos;
const used = Object.values(P).map(v => v[0]);
page('credits.html', { file: 'credits.html', title: `Photo credits | ${NAME}`, desc: 'Credits for the stand-in photographs used on this site.' },
  `<section class="sec dark page-top"><div class="wrap prose"><h1 class="h2">Photo credits</h1><p>The photographs on this site are licensed stand-ins from Wikimedia Commons, to be replaced with Merit Group photography.</p><ul>${used.map(id => credits.find(c => c.id === id)).filter(Boolean).map(c => `<li><a class="link" href="${c.page}" rel="noopener">${esc(c.alt)}</a>, ${esc(c.by)}, ${esc(c.licence)}</li>`).join('')}</ul></div></section>`);

