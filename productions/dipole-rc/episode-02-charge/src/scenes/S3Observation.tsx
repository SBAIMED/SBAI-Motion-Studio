import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Circuit } from "../components/Circuit";
import { Graph } from "../components/Graph";
import { theme, uC, iC, PHYS } from "../theme";
import { prog } from "../anim";
import { SceneProps } from "./types";

export const T_MAX = 0.6; // s, soit 6τ

/** Tracé en temps réel (ralenti) : le temps physique est proportionnel au temps de la vidéo. */
export const S3Observation: React.FC<SceneProps> = ({ beats }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [beats[1], beats[2] + 170], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const t = p * T_MAX;
  const q = uC(t) / PHYS.E;
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 40, top: 230 }}>
        <Circuit switchPos={1} current={1} probe={prog(f, beats[0] + 20, 20)} charge={q} flow={q * 700} flowOpacity={p > 0 ? Math.min(1, (3 * iC(t)) / (PHYS.E / PHYS.R)) : 0} width={820} />
      </div>
      <div style={{ position: "absolute", left: 70, top: 780, fontSize: 22, color: theme.teal, opacity: p > 0 ? 1 : 0 }}>
        ● Points : sens conventionnel du courant (les électrons circulent en sens inverse)
      </div>
      <div style={{ position: "absolute", left: 900, top: 150 }}>
        <Graph
          w={960} h={700} tMax={T_MAX} yMax={7}
          xTicks={[0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6]} yTicks={[0, 1, 2, 3, 4, 5, 6]}
          xLabel="t (s)" yLabel={<tspan fontStyle="italic">u<tspan fontSize={18} dy={6}>C</tspan></tspan>} yUnit="V"
          curves={[{ fn: uC, color: theme.blue, progress: p }]}
          hlines={[{ y: PHYS.E, label: "E = 6 V", color: theme.amber, opacity: prog(f, beats[2] + 60, 20) }]}
          markers={[{ t, y: uC(t), color: theme.blue, opacity: p > 0 && p < 1 ? 1 : 0, r: 9 }]}
          caption="Courbe théorique — E = 6 V, R = 1 kΩ, C = 100 µF"
          axes={prog(f, beats[0] + 10, 20)}
        />
      </div>
    </AbsoluteFill>
  );
};
