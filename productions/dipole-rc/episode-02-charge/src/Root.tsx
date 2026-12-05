import React from "react";
import { Composition } from "remotion";
import { Episode02Charge } from "./Episode";
import timeline from "./data/timeline.json";
import "./theme";

export const RemotionRoot: React.FC = () => (
  <>
  <Composition id="Episode02Charge" component={Episode02Charge}
    durationInFrames={timeline.totalFrames} fps={timeline.fps} width={1920} height={1080} />
  </>
);
