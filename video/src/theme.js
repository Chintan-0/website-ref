import { Easing, interpolate } from 'remotion';
import { loadFont as loadJakarta } from '@remotion/google-fonts/PlusJakartaSans';
import { loadFont as loadInter } from '@remotion/google-fonts/Inter';

export const jakarta = loadJakarta('normal', { weights: ['500', '600', '700', '800'], subsets: ['latin'] }).fontFamily;
export const inter = loadInter('normal', { weights: ['400', '500', '600'], subsets: ['latin'] }).fontFamily;

export const C = {
  navy: '#07122B', navy2: '#0A1B3D', navy3: '#102A5C', blue: '#2F6BFF', blue2: '#5B8DFF', teal: '#19D3C5', teal2: '#0FA6A0',
  white: '#FFFFFF', ink: '#0B1B3A', mute: '#6B7A94', line: '#E3E9F3', paper: '#F5F8FD', gold: '#C4A46B',
  green: '#1FB67A', amber: '#F2A93B', red: '#E5484D',
};

export const ease = Easing.bezier(0.2, 0.8, 0.2, 1);
export const easeInOut = Easing.bezier(0.65, 0, 0.35, 1);
export const clamp01 = (v) => Math.min(1, Math.max(0, v));
// progress 0..1 from frame f over d frames with easing
export const prog = (f, from, d, e = ease) => interpolate(f, [from, from + d], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e });
export const rand = (seed) => { const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
