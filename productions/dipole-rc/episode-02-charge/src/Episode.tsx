import React from "react";
import { AbsoluteFill, Audio, Series, staticFile } from "remotion";
import timeline from "./data/timeline.json";
import { SceneFrame } from "./components/SceneFrame";
import { S1Hook } from "./scenes/S1Hook";
import { S2Montage } from "./scenes/S2Montage";
import { S3Reel } from "./scenes/S3Reel";
import { S3Observation } from "./scenes/S3Observation";
import { SCapExp } from "./scenes/SCapExp";
import { SCapRelation } from "./scenes/SCapRelation";
import { SCapCourant } from "./scenes/SCapCourant";
import { S4Equation } from "./scenes/S4Equation";
import { S5Resolution } from "./scenes/S5Resolution";
import { S6Initial } from "./scenes/S6Initial";
import { S7Courant } from "./scenes/S7Courant";
import { S8Regimes } from "./scenes/S8Regimes";
import { S9Recap } from "./scenes/S9Recap";
import { SceneProps } from "./scenes/types";

const COMPONENTS: Record<string, React.FC<SceneProps>> = {
  S1: S1Hook, S2: S2Montage, S3: S3Reel, S4: S3Observation,
  S5: SCapExp, S6: SCapRelation, S7: SCapCourant,
  S8: S4Equation, S9: S5Resolution, S10: S6Initial, S11: S7Courant, S12: S8Regimes, S13: S9Recap,
};

export const Episode02Charge: React.FC = () => (
  <AbsoluteFill>
    <Series>
      {timeline.scenes.map((s, k) => {
        const C = COMPONENTS[s.id];
        if (!C) throw new Error(`Scène inconnue dans timeline.json : ${s.id}`);
        return (
          <Series.Sequence key={s.id} durationInFrames={s.durationInFrames} name={`${s.id} ${s.title}`}>
            <SceneFrame title={s.title} index={k + 1} duration={s.durationInFrames} captions={s.captions} hideHeader={s.id === "S1"}>
              <C beats={s.beats} duration={s.durationInFrames} />
            </SceneFrame>
            <Audio src={staticFile(`audio/${s.id}.mp3`)} />
          </Series.Sequence>
        );
      })}
    </Series>
  </AbsoluteFill>
);
