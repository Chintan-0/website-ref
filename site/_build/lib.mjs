// shared pieces for every Merit page (head, nav, footer, helpers)
export const NAME = 'Merit Group Inc.';
export const MAIN = 'Hire talent';
export const SEND = 'Send requirements';
export const MAIL = 'hello@meritgroup.example';
export const CAREER_MAIL = 'careers@meritgroup.example';

export const arrow = '<svg class="m-arrow" viewBox="0 0 12 12" aria-hidden="true"><path class="m-arrow__stem" d="M1 6h8"/><path class="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5"/></svg>';

export const PH = {
  it: { f: 'f102345379', w: 1280, h: 850, alt: 'A laptop screen showing lines of source code in a dark editor' },
  nonit: { f: 'f189854780', w: 960, h: 640, alt: 'Two engineers in orange safety vests and hard hats walking through a large steel-framed building under construction' },
  agri: { f: 'f197661', w: 960, h: 632, alt: 'A crop scientist in a checked shirt standing in a green field, writing notes on a clipboard' },
  bio: { f: 'f147925165', w: 1280, h: 853, alt: 'A bright laboratory where technicians in scrubs work at analyser instruments' },
  hero: { f: 'f146465733', w: 1280, h: 719, alt: 'A woman in a cream blazer presenting to a seated group in a meeting room' },
  office: { f: 'f126977169', w: 960, h: 593, alt: 'A planted office lounge with sofas, low tables and wood-slat walls' },
  desk: { f: 'f61681597', w: 1280, h: 853, alt: 'A notebook, pencil, ruler and white mug beside a laptop on a pale desk' },
  corridor: { f: 'f203019865', w: 960, h: 722, alt: 'A glass-walled office corridor with workspaces on both sides' },
  wheat: { f: 'f61849171', w: 1280, h: 800, alt: 'A golden wheat field under a wide sky with a farmhouse and a lone tree' },
  lab2: { f: 'f84890870', w: 1280, h: 744, alt: 'A scientist at a computer beside an electron microscope in a clean room' },
  clean: { f: 'f108127192', w: 1280, h: 853, alt: 'Two technicians in cleanroom suits working on an instrument at a white bench' },
};
const have960only = new Set(['f126977169', 'f203019865', 'f189854780', 'f197661']);
export function img(key, { cls = 'frame__img', sizes = '(max-width: 639px) 100vw, (max-width: 1023px) 100vw, 50vw', lazy = true, extra = '', alt } = {}) {
  const p = PH[key];
  const big = !have960only.has(p.f);
  const src = big ? `assets/img/photo-${p.f}.jpg` : `assets/img/photo-${p.f}-960.jpg`;
  const set = `assets/img/photo-${p.f}-500.jpg 500w, assets/img/photo-${p.f}-960.jpg 960w` + (big ? `, assets/img/photo-${p.f}.jpg 1280w` : '');
  const w = big ? 1280 : 960;
  const h = Math.round(w * p.h / p.w);
  return `<img class="${cls}" src="${src}" srcset="${set}" sizes="${sizes}" width="${w}" height="${h}" alt="${alt ?? p.alt}"${lazy ? ' loading="lazy" decoding="async"' : ' fetchpriority="high"'} data-source="stand-in" data-subject="${p.alt.split(',')[0].toLowerCase().slice(0, 40)}"${extra ? ' ' + extra : ''}>`;
}

export const PAGES = {
  it: { file: 'information-technology.html', label: 'Information Technology' },
  nonit: { file: 'non-it.html', label: 'Non-IT and Professional Services' },
  agri: { file: 'agriculture.html', label: 'Agriculture and Agritech' },
  bio: { file: 'biomedical.html', label: 'Biomedical and Life Sciences' },
};

export const ROOT = `:root {
  --p-bg: #f5f7fa; --p-surface: #e7eaef; --p-ink: #0a192f; --p-muted: #334155;
  --p-accent: #c4a46b; --p-accent-ink: #0a192f; --p-action: #0a192f; --p-action-ink: #f5f7fa;
  --p-inv-bg: #0a192f; --p-inv-surface: #17263c; --p-inv-ink: #f5f7fa; --p-inv-muted: #a3acb9;
  --p-inv-accent: #c4a46b; --p-inv-accent-ink: #0a192f; --p-inv-action: #f5f7fa; --p-inv-action-ink: #0a192f;
  --font-display: "Instrument Sans", system-ui, sans-serif;
  --font-text: "Instrument Sans", system-ui, sans-serif;
  --display-weight: 400;
  --display-tracking: -0.028em;
  --display-tracking-xl: -0.036em;
  --display-stretch: 96%;
  --ly-scale: 1.04;
}`;

export function head({ title, desc, extraCss = '', moments = [], image = 'share.jpg' }) {
  const mo = moments.length
    ? `<script>document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)</script>
<link rel="modulepreload" href="assets/moments/moments.js">
<link rel="modulepreload" href="assets/moments/lib.js">
${moments.map((m) => `<link rel="modulepreload" href="assets/moments/${m}/moment.js">`).join('\n')}`
    : '';
  return `<!doctype html>
<html lang="en" data-type="service" data-radius="soft" data-buttons="arrow" data-motion>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${title}</title>
<meta name="description" content="${desc}">
<meta property="og:type" content="website">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:image" content="${image}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="logo/favicon.png" type="image/png">
<meta name="theme-color" content="#f5f7fa">
<!-- <link rel="canonical" href="https://[the client's domain]/"> until the domain is known -->
<meta name="site-kind" content="other">
<meta name="page-type" content="service">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wdth,wght@75..100,400..700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/system.css">
<link rel="stylesheet" href="assets/ui/cards.css">
<link rel="stylesheet" href="assets/motion/motion.css">
<link rel="stylesheet" href="assets/backgrounds/backgrounds.css">
<link rel="stylesheet" href="assets/layout/layout.css">
<link rel="stylesheet" href="assets/icons/icon.css">
<style>
${ROOT}
</style>
<script>document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700)</script>
${mo}
<style>
${extraCss}
</style>
</head>`;
}

const logo = `<a class="nav__logo" href="index.html#top"><span class="mark mark--initial" aria-hidden="true">M</span>Merit Group</a>`;
const flogo = `<a class="nav__logo" href="index.html#top">Merit Group</a>`;

export function nav({ current = '' } = {}) {
  const cards = Object.entries(PAGES).map(([k, p]) => `
            <a class="menu-card span-3" href="${p.file}">
              <div class="panel">${img(k === 'it' ? 'it' : k === 'nonit' ? 'nonit' : k === 'agri' ? 'agri' : 'bio', { lazy: false, sizes: '282px' })}</div>
              <span class="t-card">${p.label}</span>
            </a>`).join('');
  return `<body>
<header class="nav nav--split">
  <div class="wrap nav__bar">
    <a class="skip-link" href="#top">Skip to content</a>
    ${logo}
    <nav class="nav__links" aria-label="Main">
      <div class="nav__item">
        <a class="nav__link"${current === 'industries' ? ' aria-current="page"' : ''} href="index.html#industries">Industries <svg class="chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
        <div class="nav__menu">
          <div class="wrap grid">${cards}
          </div>
        </div>
      </div>
      <div class="nav__item"><a class="nav__link" href="index.html#services">Services</a></div>
      <div class="nav__item"><a class="nav__link" href="index.html#employers">Employers</a></div>
      <div class="nav__item"><a class="nav__link" href="index.html#candidates">Candidates</a></div>
    </nav>
    <div class="nav__actions">
      <a class="btn btn--primary" href="index.html#hire">${MAIN}${arrow}</a>
    </div>
    <button class="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
      <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
    </button>
  </div>
</header>
`;
}

export function footer({ credits }) {
  return `
<footer class="footer closing g2m" id="contact" aria-labelledby="close-h">
  <div class="wrap">
    <div class="closing__cta close--type">
      <div class="section-head">
        <h2 id="close-h">Tell us who you need to hire</h2>
        <p>Hiring across IT, Non-IT, agriculture and biomedical.</p>
      </div>
      <a class="btn btn--primary btn--xl btn--wide" href="index.html#hire">${MAIN}${arrow}</a>
    </div>
    <div class="closing__links">
      <div class="grid">
        <div class="span-4 stack-4">
          ${flogo}
          <p class="footer__lede">Staffing and workforce solutions for IT, Non-IT, agriculture and biomedical employers.</p>
        </div>
        <div class="span-2 footer__col"><h3>Industries</h3><ul>
          <li><a href="${PAGES.it.file}">Information Technology</a></li>
          <li><a href="${PAGES.nonit.file}">Non-IT</a></li>
          <li><a href="${PAGES.agri.file}">Agriculture</a></li>
          <li><a href="${PAGES.bio.file}">Biomedical</a></li></ul></div>
        <div class="span-2 footer__col"><h3>Services</h3><ul>
          <li><a href="index.html#services">All services</a></li>
          <li><a href="index.html#process">Recruitment process</a></li></ul></div>
        <div class="span-2 footer__col"><h3>Employers</h3><ul>
          <li><a href="index.html#employers">For employers</a></li>
          <li><a href="index.html#hire">Hiring requirements</a></li></ul></div>
        <div class="span-2 footer__col"><h3>Candidates</h3><ul>
          <li><a href="index.html#candidates">For candidates</a></li>
          <li><a href="mailto:${CAREER_MAIL}">Send your resume</a></li></ul></div>
      </div>
      <div class="footer__legal">
        <span>&copy; 2026 Merit Group Inc.</span>
        <div class="socials"></div>
        ${credits}
      </div>
    </div>
  </div>
</footer>
<script type="module" src="assets/system.js"></script>
<script type="module" src="assets/motion/motion.js"></script>
<script type="module" src="assets/layout/layout.js"></script>
</body>
</html>
`;
}

export function employerForm(idp = 'e') {
  return `<form class="form" action="mailto:${MAIL}" method="post" enctype="text/plain" data-endpoint="" data-sent="Your requirements are in." novalidate>
        <div class="field"><label for="${idp}-name">Name</label>
          <input id="${idp}-name" name="name" type="text" autocomplete="name" required aria-describedby="${idp}-name-err">
          <p class="field__error" id="${idp}-name-err" hidden>Write your name.</p></div>
        <div class="field"><label for="${idp}-company">Company</label>
          <input id="${idp}-company" name="company" type="text" autocomplete="organization" required aria-describedby="${idp}-company-err">
          <p class="field__error" id="${idp}-company-err" hidden>Write the name of your company.</p></div>
        <div class="field"><label for="${idp}-email">Business email</label>
          <input id="${idp}-email" name="email" type="email" autocomplete="email" inputmode="email" required aria-describedby="${idp}-email-err">
          <p class="field__error" id="${idp}-email-err" hidden>Write an email address with an @, like name@company.com.</p></div>
        <div class="field"><label for="${idp}-role">Role to fill</label>
          <input id="${idp}-role" name="role" type="text" autocomplete="off" required aria-describedby="${idp}-role-err">
          <p class="field__error" id="${idp}-role-err" hidden>Write the role you are hiring for.</p></div>
        <div class="field field--full"><label for="${idp}-type">Employment type</label>
          <input id="${idp}-type" name="type" type="text" autocomplete="off" required aria-describedby="${idp}-type-err">
          <p class="field__error" id="${idp}-type-err" hidden>Write permanent, contract or contract-to-hire.</p></div>
        <div class="field field--full"><label for="${idp}-brief">Job description and requirements</label>
          <textarea id="${idp}-brief" name="brief" rows="4" autocomplete="off" required aria-describedby="${idp}-brief-err"></textarea>
          <p class="field__error" id="${idp}-brief-err" hidden>Describe the role and what it needs.</p></div>
        <div class="btn-row"><button class="btn btn--primary" type="submit">${SEND}${arrow}</button></div>
        <p class="form__status" role="status" data-form-status></p>
        <p class="t-small muted">We reply to the business email you give.</p>
      </form>`;
}
