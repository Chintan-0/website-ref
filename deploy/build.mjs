import fs from 'node:fs';
import path from 'node:path';
// Builds the published folder: a landing page plus the four website options. Vercel runs this on every push.
import { fileURLToPath } from 'node:url';
const SRC = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), OUT = path.join(SRC, 'dist');
fs.rmSync(OUT, { recursive: true, force: true });
const map = { site: 'option1', site15: 'option1-5', site2: 'option2', 'site3-wow': 'option3', site4: 'option4', 'site-final': 'final' };
const skip = new Set(['_build', 'node_modules', '.taste-skill', '.git', 'shots']);
let files = 0, bytes = 0;
const copy = (a, b) => {
  fs.mkdirSync(b, { recursive: true });
  for (const e of fs.readdirSync(a, { withFileTypes: true })) {
    if (skip.has(e.name) || e.name.startsWith('.')) continue;
    const x = path.join(a, e.name), y = path.join(b, e.name);
    if (e.isDirectory()) copy(x, y); else { fs.copyFileSync(x, y); files++; bytes += fs.statSync(x).size; }
  }
};
for (const [s, d] of Object.entries(map)) copy(path.join(SRC, s), path.join(OUT, d));
fs.copyFileSync(path.join(SRC, 'site4/options-switch.js'), path.join(OUT, 'options-switch.js'));
// per-option switcher copies are not needed online
for (const d of Object.values(map)) fs.rmSync(path.join(OUT, d, 'options-switch.js'), { force: true });
const card = (n, t, d, c) => `<a class="c" href="/option${n}/" style="--c:${c}"><span>Option ${String(n).replace('-', '.')}</span><b>${t}</b><em>${d}</em></a>`;
fs.writeFileSync(path.join(OUT, 'index.html'), `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><link rel="icon" href="/favicon.ico"><title>Merit Group Inc. · Website design options</title>
<style>*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0A192F;color:#F3EFE6;font:400 17px/1.5 system-ui,sans-serif;padding:32px}main{max-width:1000px;width:100%}h1{font:600 clamp(2rem,5vw,3.4rem)/1.05 Georgia,serif;margin:8px 0 12px}p{color:#aab4c6;margin:0 0 28px}.k{font:600 12px ui-monospace,monospace;letter-spacing:.14em;text-transform:uppercase;color:#C4A46B}.g{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px}.c{display:grid;gap:8px;padding:24px;border:1px solid rgba(243,239,230,.25);border-top:5px solid var(--c);border-radius:18px;text-decoration:none;color:inherit;transition:transform .25s,background .25s}.c:hover{transform:translateY(-4px);background:rgba(255,255,255,.06)}.c span{font:600 12px ui-monospace,monospace;letter-spacing:.14em;text-transform:uppercase;color:var(--c)}.c b{font:600 1.35rem/1.15 Georgia,serif}.c em{font-style:normal;color:#aab4c6;font-size:.95rem}</style></head><body><main><p class="k">Merit Group Inc. · Review build</p><h1>Five website design options</h1><p>Open each option, then use the Option 1 · 1.5 · 2 · 3 · 4 button under the navbar to compare. Forms are in demo mode and contact details are placeholders.</p><p><a href="/final/" style="display:inline-block;margin:0 10px 10px 0;padding:14px 22px;border-radius:10px;background:#fff;color:#0A192F;font-weight:700;text-decoration:none">Open the final version (chosen sections) →</a><a href="/compare/" style="display:inline-block;padding:14px 22px;border-radius:10px;background:#C4A46B;color:#0A192F;font-weight:700;text-decoration:none">Compare every section side by side →</a></p><div class="g">${card(1, 'Light and simple', 'Clean service-company site with industry pages.', '#315CFF')}${card('1-5', 'Video concept', 'The website from the promo video, with a demo portal and recruiter workspace.', '#19D3C5')}${card(2, 'Cinematic globe', 'Dark navy, animated globe hero, 15 pages.', '#C4A46B')}${card(3, 'MERITVERSE live', 'Single-page shader world with scroll scenes.', '#7955F5')}${card(4, 'The Merit Index', 'Editorial periodic table of talent, 16 pages.', '#19A878')}</div></main></body></html>`);
fs.mkdirSync(path.join(OUT, 'compare'), { recursive: true });
fs.copyFileSync(path.join(SRC, 'deploy/compare.html'), path.join(OUT, 'compare/index.html'));
fs.mkdirSync(path.join(OUT, 'menu-options'), { recursive: true });
fs.copyFileSync(path.join(SRC, 'deploy/menus.html'), path.join(OUT, 'menu-options/index.html'));
fs.copyFileSync(path.join(SRC, 'site-final/404.html'), path.join(OUT, '404.html'));
// the Next.js rebuild, when it has been built (preview next to the current Final version)
if (fs.existsSync(path.join(SRC, 'web/out'))) fs.cpSync(path.join(SRC, 'web/out'), path.join(OUT, 'next'), { recursive: true });
fs.copyFileSync(path.join(SRC, 'deploy/favicon.ico'), path.join(OUT, 'favicon.ico'));
console.log('files', files, 'MB', (bytes / 1048576).toFixed(1));
