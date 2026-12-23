// Synthesises the soundtrack (music bed + interface sound effects) so the sound lands exactly on the picture.
// Output: public/audio/mix.wav  (44.1 kHz, stereo, 16-bit). Pure Node, no dependencies.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { FPS, SC, EV, TOTAL, OV } from '../src/timeline.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const SR = 44100, DUR = TOTAL / FPS, N = Math.round(DUR * SR), TAU = Math.PI * 2;
const mk = () => [new Float32Array(N), new Float32Array(N)];
const music = mk(), arp = mk(), drums = mk(), sfx = mk();
const T = (scene, local) => (SC[scene].from + local) / FPS;

let seed = 1337;
const rnd = () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const midi = (m) => 440 * Math.pow(2, (m - 69) / 12);
const ramp = (t, a, b) => { const x = Math.min(1, Math.max(0, (t - a) / (b - a))); return x * x * (3 - 2 * x); };
const put = (bus, i, v, pan = 0) => { if (i < 0 || i >= N) return; bus[0][i] += v * Math.cos((pan + 1) * Math.PI / 4); bus[1][i] += v * Math.sin((pan + 1) * Math.PI / 4); };

/* ---------------- instruments ---------------- */
function pad(t0, len, freqs, vol) {
  const n = Math.floor(len * SR), i0 = Math.floor(t0 * SR);
  freqs.forEach((f, k) => {
    const ph = [rnd() * TAU, rnd() * TAU], pan = (k - 1.5) * 0.28;
    for (let i = 0; i < n; i++) {
      const t = i / SR; if (i0 + i >= N) break;
      const e = Math.min(1, t / 1.1) * Math.min(1, Math.max(0, (len - t) / 1.1)); const env = e * e * (3 - 2 * e);
      let s = 0;
      for (let h = 1; h <= 4; h++) s += (Math.sin(TAU * f * h * t + ph[0] * h) + Math.sin(TAU * f * 1.0045 * h * t + ph[1] * h)) / Math.pow(h, 1.6);
      put(music, i0 + i, s * 0.5 * vol * env, pan);
    }
  });
}
function bass(t0, f, len, vol) {
  const n = Math.floor(len * SR), i0 = Math.floor(t0 * SR);
  for (let i = 0; i < n; i++) { const t = i / SR, env = Math.min(1, t / 0.006) * Math.exp(-t * 5.5); put(music, i0 + i, (Math.sin(TAU * f * t) + 0.35 * Math.sin(TAU * 2 * f * t)) * env * vol, 0); }
}
function pluck(t0, f, vol, pan) {
  const n = Math.floor(0.9 * SR), i0 = Math.floor(t0 * SR);
  for (let i = 0; i < n; i++) { const t = i / SR, env = Math.min(1, t / 0.003) * Math.exp(-t * 8.5); put(arp, i0 + i, (Math.sin(TAU * f * t) + 0.32 * Math.sin(TAU * 2 * f * t) + 0.12 * Math.sin(TAU * 3 * f * t)) * env * vol, pan); }
}
function kick(t0, vol) {
  const n = Math.floor(0.4 * SR), i0 = Math.floor(t0 * SR); let ph = 0;
  for (let i = 0; i < n; i++) { const t = i / SR, f = 46 + 90 * Math.exp(-t * 32); ph += TAU * f / SR; put(drums, i0 + i, Math.sin(ph) * Math.exp(-t * 9) * vol * Math.min(1, t / 0.002), 0); }
}
function hat(t0, vol, open = false) {
  const n = Math.floor((open ? 0.16 : 0.05) * SR), i0 = Math.floor(t0 * SR); let prev = 0;
  for (let i = 0; i < n; i++) { const t = i / SR, x = rnd() * 2 - 1, hp = x - prev; prev = x; put(drums, i0 + i, hp * Math.exp(-t * (open ? 22 : 80)) * vol, 0.25); }
}

/* ---------------- sound effects ---------------- */
function whoosh(t0, dur = 0.7, vol = 0.5, f0 = 300, f1 = 3500, pan = 0) {
  let lp = 0, bp = 0; const n = Math.floor(dur * SR), i0 = Math.floor(t0 * SR);
  for (let i = 0; i < n; i++) {
    const x = i / n, s = x * x * (3 - 2 * x), fc = f0 * Math.pow(f1 / f0, s), F = 2 * Math.sin(Math.PI * fc / SR);
    lp += F * bp; const hp = (rnd() * 2 - 1) - lp - 0.3 * bp; bp += F * hp;
    put(sfx, i0 + i, bp * Math.pow(Math.sin(Math.PI * x), 1.5) * vol * 0.5, pan);
  }
}
function riser(t0, t1, vol) {
  let lp = 0, bp = 0; const n = Math.floor((t1 - t0) * SR), i0 = Math.floor(t0 * SR);
  for (let i = 0; i < n; i++) {
    const x = i / n, fc = 400 * Math.pow(9000 / 400, x * x), F = 2 * Math.sin(Math.PI * fc / SR);
    lp += F * bp; const hp = (rnd() * 2 - 1) - lp - 0.18 * bp; bp += F * hp;
    put(sfx, i0 + i, bp * Math.pow(x, 2.2) * vol * 0.35, 0);
  }
}
function click(t0, vol = 0.5, f = 1800) {
  const n = Math.floor(0.06 * SR), i0 = Math.floor(t0 * SR);
  for (let i = 0; i < n; i++) { const t = i / SR; put(sfx, i0 + i, (Math.sin(TAU * f * t) * 0.55 + (rnd() * 2 - 1) * 0.45) * Math.exp(-t * 95) * vol, 0); }
}
function tick(t0, vol = 0.12) { click(t0, vol, 2400 + rnd() * 1100); }
function ding(t0, f, vol = 0.4, pan = 0, dec = 4.5) {
  const n = Math.floor(1.6 * SR), i0 = Math.floor(t0 * SR);
  for (let i = 0; i < n; i++) { const t = i / SR, env = Math.min(1, t / 0.003) * Math.exp(-t * dec); put(sfx, i0 + i, (Math.sin(TAU * f * t) + 0.38 * Math.sin(TAU * f * 2.003 * t) + 0.2 * Math.sin(TAU * f * 3.01 * t) + 0.08 * Math.sin(TAU * f * 5.9 * t)) * env * vol, pan); }
}
function blip(t0, f, vol = 0.25) {
  const n = Math.floor(0.18 * SR), i0 = Math.floor(t0 * SR); let ph = 0;
  for (let i = 0; i < n; i++) { const t = i / SR; ph += TAU * (f * (1 + 0.5 * (1 - Math.exp(-t * 40)))) / SR; put(sfx, i0 + i, Math.sin(ph) * Math.exp(-t * 20) * vol * Math.min(1, t / 0.002), 0); }
}
function boom(t0, vol = 0.7) {
  const n = Math.floor(2.2 * SR), i0 = Math.floor(t0 * SR); let ph = 0, lp = 0;
  for (let i = 0; i < n; i++) { const t = i / SR, f = 38 + 70 * Math.exp(-t * 7); ph += TAU * f / SR; lp += 0.02 * ((rnd() * 2 - 1) - lp); put(sfx, i0 + i, (Math.sin(ph) * Math.exp(-t * 2.2) + lp * 4 * Math.exp(-t * 4)) * vol, 0); }
}
function shimmer(t0, vol = 0.25) { [1318.5, 1568, 1975.5, 2349, 2637].forEach((f, k) => ding(t0 + k * 0.07, f, vol * (1 - k * 0.12), (k - 2) * 0.3, 3)); }
function success(t0, vol = 0.35) { ding(t0, 880, vol); ding(t0 + 0.09, 1174.7, vol * 0.9); ding(t0 + 0.18, 1568, vol * 0.8); }
function notif(t0, vol = 0.35, pan = 0) { ding(t0, 1318.5, vol, pan, 6); ding(t0 + 0.11, 1760, vol * 0.8, pan, 6); }

/* ---------------- music bed ---------------- */
const BPM = 112, beat = 60 / BPM, bar = beat * 4;
const prog = [
  { b: 45, pad: [57, 60, 64, 69], ar: [69, 72, 76, 81] },
  { b: 41, pad: [53, 57, 60, 65], ar: [65, 69, 72, 77] },
  { b: 48, pad: [55, 60, 64, 67], ar: [67, 72, 76, 79] },
  { b: 43, pad: [55, 59, 62, 67], ar: [67, 71, 74, 79] },
];
const bars = Math.ceil(DUR / bar);
const duckEnd = 39.8;
for (let b = 0; b < bars; b++) {
  const c = prog[b % 4], t0 = b * bar;
  const swell = 0.16 + 0.12 * ramp(t0, 0, 6) + (t0 > 40 ? 0.1 * ramp(t0, 40, 43) : 0);
  pad(t0, bar + 1.2, c.pad.map(midi), swell);
  // bass: root on 1, push on "and of 2"
  const bg = ramp(t0, 9.5, 11) * (1 - ramp(t0, 39.5, 40.5));
  if (bg > 0.01) { bass(t0, midi(c.b), 0.5, 0.42 * bg); bass(t0 + beat * 1.5, midi(c.b), 0.4, 0.3 * bg); bass(t0 + beat * 2, midi(c.b + 12), 0.35, 0.22 * bg); bass(t0 + beat * 3.5, midi(c.b), 0.3, 0.26 * bg); }
  // arpeggio, eighth notes
  const pat = [0, 1, 2, 1, 0, 1, 2, 3];
  const ag = ramp(t0, 4.6, 6.2) * (1 - 0.55 * ramp(t0, 40, 41.5));
  if (ag > 0.01) pat.forEach((k, s) => pluck(t0 + s * beat / 2, midi(c.ar[k]), 0.16 * ag * (s % 2 ? 0.8 : 1), (s % 4 - 1.5) * 0.3));
  // drums
  const kg = ramp(t0, 10, 11.2) * (1 - ramp(t0, 39.5, 40.5));
  if (kg > 0.01) for (let q = 0; q < 4; q++) kick(t0 + q * beat, 0.5 * kg);
  const hg = ramp(t0, 16, 17.5) * (1 - ramp(t0, 39.5, 40.5));
  if (hg > 0.01) for (let q = 0; q < 8; q++) hat(t0 + q * beat / 2 + (q % 2 ? 0 : 0), (q % 2 ? 0.07 : 0.035) * hg, q === 7);
}

/* ---------------- sound design on the timeline ---------------- */
// scene transitions
const order = ['intro', 'site', 'jobs', 'portal', 'admin', 'mail', 'tech', 'outro'];
order.slice(1).forEach((s, k) => whoosh(SC[s].from / FPS - OV / FPS - 0.15, 0.85, 0.5, 250, 4200, k % 2 ? 0.2 : -0.2));
// intro
riser(0.25, EV.intro.spark / FPS + 0.03, 0.8); boom(EV.intro.spark / FPS, 0.5); shimmer(EV.intro.spark / FPS + 0.05, 0.14);
boom(T('intro', EV.intro.title), 0.32); ding(T('intro', EV.intro.tag), 1568, 0.2, 0.1, 3.5);
// website scroll
EV.site.scroll.forEach((l) => whoosh(T('site', l), 0.5, 0.22, 500, 2600, 0.1));
blip(T('site', 6), 520, 0.14);
// jobs
const J = EV.jobs;
click(T('jobs', J.click1), 0.5); whoosh(T('jobs', J.form), 0.55, 0.3, 300, 2800, 0.25);
for (let k = 0; k < 14; k += 1) tick(T('jobs', J.typeA + k) + rnd() * 0.01);
for (let k = 0; k < 16; k += 1) tick(T('jobs', J.typeB + k) + rnd() * 0.01);
blip(T('jobs', J.upload), 700, 0.2); success(T('jobs', J.upload + 26), 0.26);
click(T('jobs', J.submit), 0.5); success(T('jobs', J.submit + 8), 0.36);
// portal – five rising notes as the timeline progresses
EV.portal.steps.forEach((s, k) => { ding(T('portal', s), midi(69 + [0, 3, 7, 12, 15][k]) * 1, 0.3, (k - 2) * 0.2, 3.4); blip(T('portal', s), 900, 0.1); });
shimmer(T('portal', EV.portal.steps[4] + 4), 0.18);
// admin
const A = EV.admin;
whoosh(T('admin', A.auto), 0.5, 0.2, 400, 2400, -0.1);
click(T('admin', A.selClick), 0.5); whoosh(T('admin', A.selClick + 2), 0.5, 0.25, 300, 2200, 0.4);
click(T('admin', A.dropClick), 0.45); click(T('admin', A.optClick), 0.5);
whoosh(T('admin', A.move), 0.55, 0.28, 350, 2600, -0.1); notif(T('admin', A.toast), 0.32);
// mail
EV.mail.cards.forEach((c, k) => { whoosh(T('mail', c - 12), 0.45, 0.22, 600, 3800, -0.35); notif(T('mail', c + 12), 0.3, -0.1); whoosh(T('mail', c + 22), 0.45, 0.2, 700, 4200, 0.35); ding(T('mail', c + 38), 1975.5, 0.2, 0.4, 5); });
// tech
EV.tech.layers.forEach((l, k) => { blip(T('tech', l + 8), 360 + k * 70, 0.2); ding(T('tech', l + 8), midi(64 + k * 3), 0.12, -0.3, 5); });
boom(T('tech', EV.tech.shield), 0.55); shimmer(T('tech', EV.tech.shield + 8), 0.2); success(T('tech', EV.tech.shield + 44), 0.22);
// outro
riser(T('outro', EV.outro.logo - 8), T('outro', EV.outro.logo + 10), 0.5); boom(T('outro', EV.outro.logo + 10), 0.4); shimmer(T('outro', EV.outro.logo + 12), 0.2);
boom(T('outro', EV.outro.text), 0.3); ding(T('outro', EV.outro.tag), 1568, 0.25, 0, 3); ding(T('outro', EV.outro.tag + 4), 2093, 0.18, 0.2, 3);

/* ---------------- processing ---------------- */
// ping-pong echo on the arpeggio
{
  const dl = Math.round(beat * 0.75 * SR), fb = 0.4;
  for (let i = dl; i < N; i++) { arp[0][i] += arp[1][i - dl] * fb; arp[1][i] += arp[0][i - dl] * fb; }
}
// side-chain pump on the music and arpeggio (only while the kick plays)
const duck = new Float32Array(N);
for (let i = 0; i < N; i++) {
  const t = i / SR, kg = ramp(t, 10, 11.2) * (1 - ramp(t, 39.5, 40.5)), ph = (t % beat) / beat;
  duck[i] = 1 - 0.28 * kg * Math.exp(-ph * 7);
}
// Schroeder reverb
function reverb(inp, off) {
  const combs = [1557, 1617, 1491, 1422].map((l) => l + off), aps = [225 + off, 556 + off];
  const out = new Float32Array(N);
  combs.forEach((len) => { const buf = new Float32Array(len); let idx = 0, lp = 0; for (let i = 0; i < N; i++) { const y = buf[idx]; lp += 0.3 * (y - lp); buf[idx] = inp[i] + lp * 0.86; out[i] += y; idx = (idx + 1) % len; } });
  aps.forEach((len) => { const buf = new Float32Array(len); let idx = 0; for (let i = 0; i < N; i++) { const y = buf[idx], x = out[i] + y * 0.5; buf[idx] = x; out[i] = y - x * 0.5; idx = (idx + 1) % len; } });
  return out;
}
const dry = [new Float32Array(N), new Float32Array(N)], send = [new Float32Array(N), new Float32Array(N)];
for (let c = 0; c < 2; c++) for (let i = 0; i < N; i++) {
  const m = (music[c][i] + arp[c][i]) * duck[i];
  dry[c][i] = m * 0.95 + drums[c][i] * 0.9 + sfx[c][i] * 0.85;
  send[c][i] = m * 0.35 + sfx[c][i] * 0.28 + drums[c][i] * 0.05;
}
const wet = [reverb(send[0], 0), reverb(send[1], 23)];
const out = [new Float32Array(N), new Float32Array(N)];
const fadeStart = (TOTAL - 24) / FPS;
let peak = 0;
for (let c = 0; c < 2; c++) for (let i = 0; i < N; i++) {
  const t = i / SR;
  let v = dry[c][i] + wet[c][i] * 0.9;
  v *= ramp(t, 0, 0.05) * (1 - ramp(t, fadeStart, DUR));
  v = Math.tanh(v * 1.25) / Math.tanh(1.25);
  out[c][i] = v; peak = Math.max(peak, Math.abs(v));
}
const gain = 0.89 / peak;
const buf = Buffer.alloc(44 + N * 4);
buf.write('RIFF', 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write('WAVEfmt ', 8); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22);
buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N; i++) for (let c = 0; c < 2; c++) buf.writeInt16LE(Math.max(-32768, Math.min(32767, Math.round(out[c][i] * gain * 32767))), 44 + i * 4 + c * 2);
const dir = path.join(here, '..', 'public', 'audio'); fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(path.join(dir, 'mix.wav'), buf);
console.log(`wrote mix.wav  ${DUR}s  peak-before-gain ${peak.toFixed(3)}  gain ${gain.toFixed(2)}`);
