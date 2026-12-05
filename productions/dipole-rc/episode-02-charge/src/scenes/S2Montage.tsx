import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Circuit } from "../components/Circuit";
import { Eq } from "../components/Eq";
import { theme } from "../theme";
import { prog, appear } from "../anim";
import { SceneProps } from "./types";

export const S2Montage: React.FC<SceneProps> = ({ beats }) => {
  const f = useCurrentFrame();
  const draw = interpolate(f, [beats[0], beats[0] + 150], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const sw = interpolate(f, [beats[1] + 50, beats[1] + 62], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const t0 = prog(f, beats[1] + 62, 12);
  const step = prog(f, beats[2], 20);
  const cur = prog(f, beats[3] + 30, 15);
  const ur = prog(f, beats[3] + 110, 15);
  const uc = prog(f, beats[3] + 140, 15);
  const e = prog(f, beats[3] + 70, 15);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 120, top: 170 }}>
        <Circuit draw={draw} labels={prog(f, beats[0] + 120, 20)} switchPos={sw} current={cur} showE={e} showUR={ur} showUC={uc} width={1000} />
      </div>
      <div style={{ position: "absolute", left: 1240, top: 260, display: "flex", flexDirection: "column", gap: 34 }}>
        <div style={appear(prog(f, beats[0] + 130, 20))}><Eq tex="u_C(0) = 0" size={52} /></div>
        <div style={{ ...appear(t0), fontSize: 34, color: theme.amber, fontWeight: 600 }}>K en position 1 à t = 0</div>
        <div style={appear(step)}>
          <div style={{ fontSize: 30, color: theme.gray, marginBottom: 10 }}>Échelon de tension</div>
          <svg width={460} height={190}>
            <line x1={40} y1={160} x2={440} y2={160} stroke={theme.navy} strokeWidth={3} />
            <line x1={40} y1={170} x2={40} y2={10} stroke={theme.navy} strokeWidth={3} />
            <path d={`M40 160 L140 160 L140 50 L${140 + 280 * step} 50`} stroke={theme.amber} strokeWidth={5} fill="none" />
            <text x={140} y={186} fontSize={22} textAnchor="middle" fill={theme.gray}>0</text>
            <text x={430} y={186} fontSize={22} fill={theme.navy} fontStyle="italic">t</text>
            <text x={12} y={58} fontSize={24} fill={theme.navy} fontStyle="italic">E</text>
          </svg>
        </div>
      </div>
    </AbsoluteFill>
  );
};
