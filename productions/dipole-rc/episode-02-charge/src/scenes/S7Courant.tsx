import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { Eq, hl } from "../components/Eq";
import { Graph } from "../components/Graph";
import { theme, uC, iC, PHYS } from "../theme";
import { prog, appear } from "../anim";
import { SceneProps } from "./types";
import { T_MAX } from "./S3Observation";

const ticks = [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6];
const uLbl = <tspan fontStyle="italic">u<tspan fontSize={18} dy={6}>C</tspan></tspan>;

export const S7Courant: React.FC<SceneProps> = ({ beats }) => {
  const f = useCurrentFrame();
  const draw = interpolate(f, [beats[1] + 30, beats[2] + 200], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const jump = prog(f, beats[2] + 20, 15);
  const disc = prog(f, beats[3], 20);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 60, top: 120 }}>
        <Graph w={900} h={390} tMax={T_MAX} yMax={7} xTicks={ticks} yTicks={[0, 3, 6]}
          xLabel="t (s)" yLabel={uLbl} yUnit="V" curves={[{ fn: uC, color: theme.blue, progress: 1 }]}
          hlines={[{ y: PHYS.E, label: "E", color: theme.amber }]}
          markers={[{ t: 0, y: 0, color: theme.blue, opacity: disc, r: 10, label: "pas de saut", dx: 24, dy: -36 }]} />
      </div>
      <div style={{ position: "absolute", left: 60, top: 520 }}>
        <Graph w={900} h={390} tMax={T_MAX} yMax={7} xTicks={ticks} yTicks={[0, 3, 6]} yFmt={(v) => `${v}`}
          xLabel="t (s)" yLabel={<tspan fontStyle="italic">i</tspan>} yUnit="mA"
          curves={[{ fn: (t) => iC(t) * 1000, color: theme.teal, progress: draw }]}
          markers={[
            { t: 0, y: 0, color: theme.gray, opacity: jump, r: 9, label: "0⁻ : i = 0", dx: 18, dy: -6 },
            { t: 0, y: (PHYS.E / PHYS.R) * 1000, color: theme.red, opacity: jump, r: 11, label: "0⁺ : i = E/R = 6 mA", dx: 22, dy: 8 },
          ]} />
      </div>
      <div style={{ position: "absolute", left: 1060, top: 230, display: "flex", flexDirection: "column", gap: 40 }}>
        <div style={appear(prog(f, beats[0] + 20, 20))}><Eq tex={`i = C\\,${hl("\\dfrac{du_C}{dt}", "green", prog(f, beats[0] + 50, 15))} = C\\cdot${hl("\\dfrac{E}{\\tau}\\,e^{-t/\\tau}", "green", prog(f, beats[0] + 90, 15))}`} size={44} /></div>
        <div style={appear(prog(f, beats[1] + 20, 24))}><Eq tex="i(t) = \dfrac{E}{R}\,e^{-t/\tau}" size={62} boxed boxColor={theme.teal} /></div>
        <div style={appear(prog(f, beats[2] + 40, 20))}><Eq tex="i(0^+) = \dfrac{E}{R} = \dfrac{6}{1\,000} = 6\times10^{-3}\ \mathrm{A} = 6\ \mathrm{mA}" size={32} /></div>
        <div style={{ ...appear(disc), background: "#E6F6F3", borderLeft: `6px solid ${theme.teal}`, padding: "14px 22px", borderRadius: 8, fontSize: 28, maxWidth: 720 }}>
          <i>u</i><sub>C</sub> est continue, mais <i>i</i> peut être discontinue.
        </div>
      </div>
    </AbsoluteFill>
  );
};
