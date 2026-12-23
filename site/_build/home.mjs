import fs from 'node:fs';
import { head, nav, footer, img, arrow, PAGES, MAIN, CAREER_MAIL, employerForm } from './lib.mjs';

const css = `
.rows .rows__name small { display: block; font-weight: 400; color: var(--muted); font-size: var(--t-small); line-height: 1.5; }
.rows .rows__name a { text-decoration: none; }
.rows .rows__name .muted { font-weight: 400; }
.develop { margin: 0; border-radius: var(--r-lg); overflow: hidden; height: min(700px, var(--ly-fit)); }
.develop > img { display: block; width: 100%; height: 100%; object-fit: cover; }
@media (max-width: 1023px) { .develop { height: auto; aspect-ratio: 4 / 3; margin-top: var(--s-7); } }
.formcard { padding: 0; }
.cover { margin: 0; border-radius: var(--r-lg); aspect-ratio: auto; position: relative; align-self: stretch; overflow: hidden; }
#services .rows > li { padding-block: var(--s-3); }
#services .rows > li:first-child { padding-top: 0; }
.cover > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.tall { min-height: 700px; }
.svcphoto, .hirephoto { min-height: 520px; }
@media (min-width: 1024px) and (max-width: 1279px) { #services .rows .muted { display: none; } #hire textarea { min-height: 72px; } }
@media (max-width: 1023px) { .svcphoto, .hirephoto { min-height: 0; } .tall { min-height: 0; } }
@media (max-width: 639px) { .svcphoto, .hirephoto { aspect-ratio: 342 / 600; } #services .rows > li { padding-block: var(--s-4); } #industries [data-peek] .frame { height: 520px !important; min-height: 0 !important; overflow: hidden; } #industries [data-peek] .frame > img { height: 520px !important; width: 100%; object-fit: cover; } .tall { aspect-ratio: 1 / 1; } #process .develop { aspect-ratio: 3 / 2; margin-top: var(--s-5); } #process .rows > li { padding-block: var(--s-2); } #hire textarea { min-height: 200px; } }
.listlines { margin: 0; padding: 0; list-style: none; display: grid; gap: var(--s-2); }
.listlines li { border-bottom: 1px solid var(--line); padding-block: var(--s-3); }
.listlines li:first-child { padding-top: 0; }
@media (min-width: 640px) and (max-width: 1023px) {
  #services .rows { columns: 2; column-gap: var(--s-7); }
  #services .rows > li { break-inside: avoid; }
  #services .rows .muted { display: block; }
  #services .svcphoto { aspect-ratio: 3 / 1; }
  #hire .hirephoto { aspect-ratio: 4 / 1; }
  #hire textarea { min-height: 64px; }
  #process ol { columns: 2; column-gap: var(--s-7); }
  #process ol li { break-inside: avoid; }
  #process ol li:nth-child(5) { padding-top: 0; }
  .develop { aspect-ratio: 16 / 9; }
  .tall { aspect-ratio: 16 / 9; }
  #candidates .tall { aspect-ratio: 4 / 3; }
}
@media (max-width: 639px) { .develop { aspect-ratio: 4 / 5; } .tall { aspect-ratio: 4 / 3; } }
.listlines { margin: 0; padding: 0; list-style: none; display: grid; gap: var(--s-2); }
.listlines li { border-bottom: 1px solid var(--line); padding-block: var(--s-3); }
.listlines li:first-child { padding-top: 0; }
`;

const svc = [
  ['Permanent staffing', 'Long-term recruitment and direct employer hiring.'],
  ['Contract staffing', 'Flexible project-based workforce support.'],
  ['Contract-to-hire', 'Evaluation before permanent employment.'],
  ['Executive search', 'Leadership and senior-level recruitment.'],
  ['Talent acquisition and RPO', 'Structured sourcing and recruitment support.'],
  ['Workforce consulting', 'Workforce strategy support.'],
  ['Recruitment partnerships', 'Collaboration with employers and vendors.'],
  ['Career consulting', 'Career guidance and professional profile development.'],
  ['Resume optimization', 'Resumes aligned with industry requirements.'],
  ['Interview preparation', 'Professional interview readiness.'],
];
const row = ([n, d]) => `<li><span class="rows__name">${n}<small>${d}</small></span></li>`;

const steps = ['Requirement analysis', 'Strategic talent sourcing', 'Candidate screening', 'Candidate presentation', 'Interview coordination', 'Selection and onboarding', 'Relationship management'];

const industries = [
  ['it', 'Information Technology', 'Software, AI and ML, data, cloud, cybersecurity, DevOps and QA roles.', '12 areas'],
  ['nonit', 'Non-IT and Professional Services', 'Finance, supply chain, engineering, HR, sales and operations roles.', '12 areas'],
  ['agri', 'Agriculture and Agritech', 'Agronomy, food science, agribusiness, precision agriculture and research roles.', '14 areas'],
  ['bio', 'Biomedical and Life Sciences', 'Biotechnology, clinical research, medical devices and regulatory affairs roles.', '15 areas'],
];

const html = head({
  title: 'Merit Group Inc.: staffing and recruitment for IT, Non-IT, agriculture and biomedical',
  desc: 'Merit Group Inc. recruits for employers in IT, Non-IT, agriculture and biomedical, with permanent, contract and executive hiring and career support for candidates.',
  extraCss: css,
  moments: ['picture-develops'],
}) + nav() + `
<!-- type: service
     deal: hero split, nav nav-split, close close-type, footer footer-columns (footer-visit re-dealt: no street given), rhythm space, buttons arrow, mark initial (client's M), palette: client's own navy/gold/off-white via start.mjs brand, type instrument
     moments: picture-develops on the process photograph (#process); one moment on a seven-screen page -->
<main id="top">
  <section class="hero hero--split" data-enter aria-labelledby="hero-h">
    <div class="wrap"><div class="hero-text grid hero__grid">
      <div class="hero__text span-5">
        <p class="hero__kicker"><span class="dot" aria-hidden="true"></span>Four industries, ten services</p>
        <h1 id="hero-h">Excellence across industries</h1>
        <p class="hero__lead">We recruit for IT, Non-IT, agriculture and biomedical employers: permanent, contract and executive hires, plus career support for candidates.</p>
        <div class="btn-row"><a class="btn btn--primary" href="#hire">${MAIN}${arrow}</a><a class="btn btn--secondary" href="#candidates">Send your resume</a></div>
      </div>
      <div class="hero__media span-6 start-7">
        ${img('hero', { cls: '', lazy: false, sizes: '1280px', extra: 'style="--ly-pos: 50% 40%"' })}
        <div class="ly-float">
          <div class="ly-float__row"><span>Recruitment process</span><span>7 steps</span></div>
          <div class="ly-float__title">Requirement analysis to onboarding</div>
        </div>
      </div>
    </div></div>
  </section>

  <section class="section" id="industries" style="--hm: 2" aria-labelledby="industries-h">
    <div class="wrap">
      <div class="section-head"><h2 id="industries-h">Four industries we recruit for. <span class="muted">Each has its own page and role list.</span></h2></div>
      <div class="grid grid--top fill" data-peek>
        <ul class="rows span-6">
          ${industries.map(([k, n, d, v], i) => `<li data-peek-to="${k}" tabindex="0"><span class="rows__name"><a href="${PAGES[k].file}">${n}</a></span><p>${d}</p><span class="rows__value">${v}</span></li>`).join('\n          ')}
        </ul>
        <div class="frame frame--photo frame--fill span-6 start-7">
          ${industries.map(([k], i) => img(k, { lazy: i > 0, sizes: '960px', extra: `data-peek-for="${k}"${i ? ' hidden' : ''}`.trim() })).join('\n          ')}
        </div>
      </div>
    </div>
  </section>

  <section class="section" id="services" style="--hm: 2" aria-labelledby="services-h">
    <div class="wrap">
      <div class="section-head"><h2 id="services-h">Ten services for employers and candidates.</h2></div>
      <div class="grid grid--top">
        <ul class="rows span-6">${svc.map(([n, d]) => `<li><span class="rows__name">${n} <span class="muted">${d}</span></span></li>`).join('')}</ul>
        <figure class="cover svcphoto span-6 start-7">${img('corridor', { sizes: '960px', cls: '' })}</figure>
      </div>
    </div>
  </section>

  <section class="section" id="process" aria-labelledby="process-h">
    <div class="wrap grid grid--top">
      <div class="span-6">
        <div class="section-head"><h2 id="process-h">Seven steps from requirement to onboarding.</h2></div>
        <ol class="rows" style="list-style:none;margin:0;padding:0">
          ${steps.map((s, i) => `<li><span class="rows__name">${s}</span><span class="rows__value">Step ${i + 1}</span></li>`).join('\n          ')}
        </ol>
      </div>
      <figure class="develop span-6 start-7" data-moment="picture-develops">${img('office', { lazy: true, sizes: '960px', cls: '' })}</figure>
    </div>
  </section>

  <section class="section" id="employers" aria-labelledby="employers-h">
    <div class="wrap grid grid--top">
      <div class="span-6">
        <div class="section-head"><h2 id="employers-h">Build your team across four industries.</h2><p>We work from your business goals: sourcing, screening and shortlisting, then interviews and the offer.</p></div>
        <ul class="listlines">
          <li>Sourcing, screening and shortlisting</li>
          <li>Permanent and contract recruitment</li>
          <li>Interview coordination</li>
          <li>Recruitment partnerships with employers and vendors</li>
        </ul>
      </div>
      <figure class="cover tall span-6 start-7">${img('clean', { sizes: '1280px', cls: '' })}</figure>
    </div>
  </section>

  <section class="section" id="hire" style="--hm: 2" aria-labelledby="hire-h">
    <div class="wrap">
      <div class="section-head"><h2 id="hire-h">Hiring requirements. <span class="muted">Role, type and what it needs.</span></h2></div>
      <div class="grid grid--top">
        <div class="span-6 formcard">
          ${employerForm('e')}
        </div>
        <figure class="cover hirephoto span-6 start-7">${img('lab2', { sizes: '1280px', cls: '' })}</figure>
      </div>
    </div>
  </section>

  <section class="section" id="candidates" aria-labelledby="candidates-h">
    <div class="wrap grid grid--top">
      <div class="span-6">
        <div class="section-head"><h2 id="candidates-h">Career support across industries.</h2><p>Resume development, career guidance, profile optimization, interview preparation and introductions to opportunities as they open.</p></div>
        <p>We do not promise employment. Any fee for career consulting is stated separately from recruitment.</p>
        <div class="btn-row"><a class="btn btn--primary" href="mailto:${CAREER_MAIL}">Send your resume${arrow}</a></div>
      </div>
      <figure class="cover tall span-6 start-7">${img('desk', { sizes: '1280px', cls: '' })}</figure>
    </div>
  </section>
</main>
` + footer({ credits: '<a class="credits" href="credits.html">Photographs via Wikimedia Commons</a>' });

fs.writeFileSync('D:/Client/Merit/site/index.html', html);
console.log('index.html', html.length);
