import React from 'react';
import {Composition} from 'remotion';
import {SampleRecap} from './components/SampleRecap';
import {SAMPLE_DURATION_FRAMES, SAMPLE_FPS} from './data/sample';

export const RemotionRoot: React.FC = () => (
  <Composition
    id="SampleRecap"
    component={SampleRecap}
    durationInFrames={SAMPLE_DURATION_FRAMES}
    fps={SAMPLE_FPS}
    width={1080}
    height={1920}
  />
);
