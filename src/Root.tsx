import React from 'react';
import { Composition, Folder } from 'remotion';
import { LiteratureIntro } from './Video';
import './style.css';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="LiteratureIntro"
      component={LiteratureIntro}
      durationInFrames={1350}
      fps={30}
      width={1920}
      height={1080}
    />
    <Folder name="vid-ai" />
  </>
);
