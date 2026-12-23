// Shared timeline (frames @ 30 fps). Used by the video and by the audio synth so sound lands on the picture.
export const FPS = 30;
export const W = 1920;
export const H = 1080;
export const TOTAL = 1350; // 45 s
export const OV = 12; // crossfade overlap between scenes

export const SC = {
  intro: { from: 0, dur: 150 },
  site: { from: 150, dur: 150 },
  jobs: { from: 300, dur: 180 },
  portal: { from: 480, dur: 180 },
  admin: { from: 660, dur: 210 },
  mail: { from: 870, dur: 180 },
  tech: { from: 1050, dur: 150 },
  outro: { from: 1200, dur: 150 },
};

// Events in scene-local frames (also read by scripts/audio.mjs)
export const EV = {
  intro: { spark: 34, title: 40, tag: 92 },
  site: { scroll: [18, 46, 74, 102] },
  jobs: { cursorIn: 22, click1: 72, form: 82, typeA: 104, typeB: 124, upload: 136, submit: 168 },
  portal: { steps: [28, 58, 88, 118, 148] },
  admin: { tab: 34, auto: 52, selClick: 72, dropClick: 110, optClick: 134, move: 138, toast: 166 },
  mail: { cards: [24, 54, 84, 114, 144] },
  tech: { layers: [14, 30, 46, 62, 78], shield: 98 },
  outro: { logo: 8, text: 46, tag: 70, fade: 128 },
};

export const abs = (scene, local) => SC[scene].from + local;
