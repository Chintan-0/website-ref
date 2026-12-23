import React from 'react';
import { registerRoot, Composition, AbsoluteFill, Audio, staticFile, useCurrentFrame, interpolate } from 'remotion';
import { FPS, W, H, TOTAL, SC } from './timeline.js';
import { C } from './theme.js';
import { Bg, Scene } from './common.jsx';
import { Intro, SiteScene, JobsScene, PortalScene } from './scenes1.jsx';
import { AdminScene, MailScene, TechScene, OutroScene } from './scenes2.jsx';

const Promo = () => {
  const f = useCurrentFrame();
  const intensity = interpolate(f, [SC.outro.from - 20, SC.outro.from + 30], [1, 0.5], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <AbsoluteFill style={{ background: C.navy }}>
      <Bg intensity={intensity} />
      <Scene {...SC.intro} first><Intro /></Scene>
      <Scene {...SC.site}><SiteScene /></Scene>
      <Scene {...SC.jobs}><JobsScene /></Scene>
      <Scene {...SC.portal}><PortalScene /></Scene>
      <Scene {...SC.admin}><AdminScene /></Scene>
      <Scene {...SC.mail}><MailScene /></Scene>
      <Scene {...SC.tech}><TechScene /></Scene>
      <Scene {...SC.outro} last><OutroScene /></Scene>
      <Audio src={staticFile('audio/mix.wav')} />
    </AbsoluteFill>
  );
};

const Root = () => <Composition id="MeritPromo" component={Promo} durationInFrames={TOTAL} fps={FPS} width={W} height={H} />;
registerRoot(Root);
