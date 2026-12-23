import fs from 'node:fs';
import { head, nav, footer, img, arrow, PAGES, MAIN, CAREER_MAIL } from './lib.mjs';

const css = `
.rows .rows__name small { display: block; font-weight: 400; color: var(--muted); font-size: var(--t-small); line-height: 1.5; }
#roles .rows > li { padding-block: var(--s-3); }
#roles .rows > li:first-child { padding-top: 0; }
.cover { margin: 0; border-radius: var(--r-lg); position: relative; overflow: hidden; aspect-ratio: 3 / 1; }
.cover > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
@media (min-width: 1024px) and (max-width: 1279px) { #roles.dense .rows small { display: none; } }
@media (max-width: 1023px) {
  #roles .grid:not(.wide) { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  #roles .grid:not(.wide) > * { grid-column: auto; }
}
@media (max-width: 639px) {
  #roles .grid:not(.wide) { grid-template-columns: minmax(0, 1fr); }
  #roles .cover { aspect-ratio: 4 / 5; }
  .hero__facts { display: none; }
  #roles.dense .rows > li { padding-block: var(--s-2); }
  #roles.dense .cover { aspect-ratio: 1 / 1; }
}
`;

const data = {
  it: {
    kind: 'split', title: 'IT staffing from startup to enterprise',
    desc: 'Merit Group Inc. recruits technology talent in software, AI and ML, data, cloud, cybersecurity, DevOps, QA, enterprise apps, web and mobile, infrastructure and project management.',
    lead: 'We recruit in 12 technology areas, from software development to cybersecurity.',
    h2: 'Twelve specializations we recruit for.',
    heroPhoto: { key: 'it', pos: '40% 50%' },
    photos: ['corridor', 'office'],
    rows: [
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
    split: 6, file: 'information-technology.html', pageKey: 'it',
  },
  nonit: {
    kind: 'split', title: 'Staffing for finance, HR and sales',
    desc: 'Merit Group Inc. recruits non-IT professionals in finance, supply chain, logistics, engineering, manufacturing, HR, sales and marketing, administration, operations, quality and banking.',
    lead: 'We recruit non-IT professionals across 12 specializations, from finance and supply chain to engineering, HR, sales and operations.',
    h2: 'Twelve specializations we recruit for.',
    heroPhoto: { key: 'nonit', pos: '50% 50%' },
    photos: ['hero', 'desk'],
    rows: [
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
    split: 6, file: 'non-it.html', pageKey: 'nonit',
  },
  agri: {
    kind: 'statement', title: 'Recruitment for agriculture and agritech',
    desc: 'Merit Group Inc. recruits agricultural scientists, agronomists, food scientists, agricultural engineers, agribusiness analysts and precision agriculture specialists.',
    lead: 'We recruit across 14 agriculture specializations, from research and food production to agribusiness and agricultural engineering.',
    h2: 'Fourteen specializations we recruit for.',
    photos: ['agri', 'wheat'],
    facts: [['Specializations', '14 agriculture areas'], ['Fields', 'Research to farm operations'], ['Roles', 'Scientists to analysts'], ['Hiring', 'Permanent, contract, executive']],
    rows: [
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
    split: 7, file: 'agriculture.html', pageKey: 'agri',
  },
  bio: {
    kind: 'split', title: 'Biomedical and life sciences staffing',
    desc: 'Merit Group Inc. recruits biomedical engineers, biotechnologists, clinical research staff, regulatory affairs specialists, laboratory scientists and bioinformatics analysts.',
    lead: 'We recruit across 15 life sciences specializations, from biomedical engineering to clinical research, where qualifications and regulatory compliance matter.',
    h2: 'Fifteen specializations we recruit for.',
    heroPhoto: { key: 'bio', pos: '50% 50%' },
    photos: ['lab2', 'clean'],
    rows: [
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
    split: 8, file: 'biomedical.html', pageKey: 'bio',
  },
};

const row = ([n, d]) => `<li><span class="rows__name">${n}<small>${d}</small></span></li>`;
const btns = `<div class="btn-row"><a class="btn btn--primary" href="index.html#hire">${MAIN}${arrow}</a><a class="btn btn--secondary" href="mailto:${CAREER_MAIL}">Send your resume</a></div>`;

function hero(p) {
  const facts = p.facts ? `<dl class="hero__facts">${p.facts.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>` : '';
  if (p.kind === 'photo') {
    return `<section class="hero hero--photo" data-enter data-calm="left" aria-labelledby="hero-h">
    ${img(p.heroPhoto.key, { cls: 'hero__bg', lazy: false, sizes: '1280px', extra: `style="--ly-pos: ${p.heroPhoto.pos}; --ly-pos-phone: 50% 50%"` })}
    <div class="wrap"><div class="hero-text">
      <div class="hero__text">
        <h1 id="hero-h">${p.title}</h1>
        <p class="hero__lead">${p.lead}</p>
        ${btns}
      </div>
      ${facts}
    </div></div>
  </section>`;
  }
  if (p.kind === 'statement') {
    return `<section class="hero hero--statement" data-enter aria-labelledby="hero-h">
    <div class="wrap"><div class="hero-text hero__in">
      <div>
        <h1 id="hero-h">${p.title}</h1>
        <p class="hero__lead">${p.lead}</p>
        ${btns}
      </div>
      ${facts}
    </div></div>
  </section>`;
  }
  return `<section class="hero hero--split" data-enter aria-labelledby="hero-h">
    <div class="wrap"><div class="hero-text grid hero__grid">
      <div class="hero__text span-5">
        <h1 id="hero-h">${p.title}</h1>
        <p class="hero__lead">${p.lead}</p>
        ${btns}
      </div>
      <div class="hero__media span-6 start-7">
        ${img(p.heroPhoto.key, { cls: '', lazy: false, sizes: '1280px', extra: `style="--ly-pos: ${p.heroPhoto.pos}"` })}
      </div>
    </div></div>
  </section>`;
}

for (const [k, p] of Object.entries(data)) {
  const a = p.rows.slice(0, p.split), b = p.rows.slice(p.split);
  const html = head({
    title: `${PAGES[k].label}: staffing and recruitment by Merit Group Inc.`,
    desc: p.desc,
    extraCss: css,
    moments: ['picture-develops'],
  }) + nav({ current: 'industries' }) + `
<!-- type: service
     deal: hero ${p.kind}, nav nav-split, close close-type, footer footer-columns, rhythm space, buttons arrow, mark initial; moment: picture-develops on the section photograph -->
<main id="top">
  ${hero(p)}

  <section class="section g2${p.split >= 7 ? ' dense' : ''}" id="roles" aria-labelledby="roles-h">
    <div class="wrap">
      <div class="group">
        <div class="section-head"><h2 id="roles-h">${p.h2}</h2><p>These are target recruitment categories, not confirmed vacancies.</p></div>
        <div class="grid grid--top">
          <ul class="rows span-6">${a.map(row).join('')}</ul>
          <ul class="rows span-6 start-7">${b.map(row).join('')}</ul>
        </div>
      </div>
      <div class="grid wide">
        <figure class="cover span-12" data-moment="picture-develops">${img(p.photos[0], { cls: '', sizes: '1280px' })}</figure>
      </div>
    </div>
  </section>
</main>
` + footer({ credits: '<a class="credits" href="credits.html">Photographs via Wikimedia Commons</a>' });
  fs.writeFileSync('D:/Client/Merit/site/' + p.file, html);
  console.log(p.file, html.length);
}
