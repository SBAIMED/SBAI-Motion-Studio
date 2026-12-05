import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { Eq, hl } from "../components/Eq";
import { Graph } from "../components/Graph";
import { theme, uC, PHYS } from "../theme";
import { prog, appear } from "../anim";
import { SceneProps } from "./types";
import { T_MAX } from "./S3Observation";

export const S6Initial: React.FC<SceneProps> = ({ beats }) => {
  const f = useCurrentFrame();
  const pulse = 1 + 0.35 * Math.max(0, Math.sin((f - beats[0]) / 6)) * (f > beats[0] && f < beats[2] ? 1 : 0);
  const draw = interpolate(f, [beats[3], beats[3] + 90], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 60, top: 170 }}>
        <Graph w={900} h={660} tMax={T_MAX} yMax={7}
          xTicks={[0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6]} yTicks={[0, 2, 4, 6]}
          xLabel="t (s)" yLabel={<tspan fontStyle="italic">u<tspan fontSize={18} dy={6}>C</tspan></tspan>} yUnit="V"
          curves={[{ fn: uC, color: theme.blue, progress: draw }]}
          hlines={[{ y: PHYS.E, label: "E", color: theme.amber }]}
          markers={[{ t: 0, y: 0, color: theme.red, opacity: prog(f, beats[0] + 20, 15), r: 11 * pulse, label: <><tspan fontStyle="italic">u</tspan><tspan fontSize={17} dy={6}>C</tspan><tspan dy={-6}>(0) = 0</tspan></>, dx: 22, dy: -22 }]}
          caption="Courbe théorique" />
      </div>
      <div style={{ position: "absolute", left: 1040, top: 220, display: "flex", flexDirection: "column", gap: 34 }}>
        <div style={appear(prog(f, beats[0] + 20, 20))}><Eq tex={`u_C(0) = A\\,e^{0} + ${hl("B", "pink", prog(f, beats[0] + 40, 15))} = A + ${hl("E", "pink", prog(f, beats[0] + 40, 15))} = 0`} size={46} /></div>
        <div style={{ ...appear(prog(f, beats[1] + 10, 20)), background: "#FDEDEC", borderLeft: `6px solid ${theme.red}`, padding: "14px 22px", borderRadius: 8, fontSize: 28, maxWidth: 760 }}>
          La tension <i>u</i><sub>C</sub> est continue : pas de saut à <i>t</i> = 0.
        </div>
        <div style={appear(prog(f, beats[2] + 20, 20))}><Eq tex="A = -E" size={56} /></div>
        <div style={appear(prog(f, beats[3] + 20, 24))}><Eq tex="u_C(t) = E\left(1 - e^{-t/\tau}\right)" size={62} boxed /></div>
      </div>
    </AbsoluteFill>
  );
};
