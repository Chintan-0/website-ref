// Renders a list of preview frames: node scripts/stills.mjs 60 140 220 ...
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition } from '@remotion/renderer';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const frames = process.argv.slice(2).map(Number);
const browserExecutable = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const serveUrl = await bundle({ entryPoint: path.join(root, 'src/index.jsx'), publicDir: path.join(root, 'public') });
const comp = await selectComposition({ serveUrl, id: 'MeritPromo', browserExecutable });
fs.mkdirSync(path.join(root, 'out/stills'), { recursive: true });
for (const f of frames) {
  await renderStill({ composition: comp, serveUrl, frame: f, output: path.join(root, `out/stills/f${String(f).padStart(4, '0')}.png`), browserExecutable, scale: 0.5 });
  console.log('frame', f);
}
