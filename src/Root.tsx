import React from 'react';
import { Composition, Folder, staticFile } from 'remotion';
import { getAudioDurationInSeconds } from '@remotion/media-utils';
import { loadFont } from '@remotion/google-fonts/Nunito';
import { AudioDurations, buildTimeline, LiteratureIntro } from './Video';
import './style.css';

loadFont('normal', {weights: ['400', '700', '800'], subsets: ['vietnamese']});

const voiceFiles = ['narration-scene1','student-scene1','teacher-scene1','narration-scene2','student-scene2','narration-scene3','teacher-scene3','student-scene3','narration-scene4','narration-scene5'];

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="LiteratureIntro"
      component={LiteratureIntro}
      defaultProps={{audioDurations: {}}}
      calculateMetadata={async () => {
        const entries = await Promise.all(voiceFiles.map(async (file) => [file, await getAudioDurationInSeconds(staticFile(`audio/voice/${file}.mp3`))] as const));
        const audioDurations = Object.fromEntries(entries) as AudioDurations;
        return {durationInFrames: buildTimeline(audioDurations).durationInFrames, props: {audioDurations}};
      }}
      fps={30}
      width={1920}
      height={1080}
    />
    <Folder name="vid-ai" />
  </>
);
