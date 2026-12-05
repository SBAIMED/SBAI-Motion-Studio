import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Graph } from "../components/Graph";
import { theme, uC, PHYS, TAU, fr } from "../theme";
import { prog, appear } from "../anim";
import { SceneProps } from "./types";

export const S8Regimes: React.FC<SceneProps> = ({ beats }) => {
  const f = useCurrentFrame();
  const m5 = prog(f, beats[0] + 30, 20);
  const reg = prog(f, beats[1] + 10, 20);
  const open = prog(f, beats[2] + 20, 20);
  const pct = fr(100 * (1 - Math.exp(-5)), 1); // 99,3 %
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 60, top: 160 }}>
        <Graph w={1150} h={700} tMax={0.8} yMax={7}
          xTicks={[0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8]} yTicks={[0, 1, 2, 3, 4, 5, 6]}
          xLabel="t (s)" yLabel={<tspan fontStyle="italic">u<tspan fontSize={18} dy={6}>C</tspan></tspan>} yUnit="V"
          curves={[{ fn: uC, color: theme.blue, progress: 1 }]}
          hlines={[{ y: PHYS.E, label: "E", color: theme.amber }]}
          regions={[
            { t0: 0, t1: 5 * TAU, color: theme.teal, label: "Régime transitoire", opacity: reg },
            { t0: 5 * TAU, t1: 0.8, color: theme.navy, label: "Régime permanent", opacity: reg },
          ]}
          markers={[{ t: 5 * TAU, y: uC(5 * TAU), color: theme.red, opacity: m5, r: 11, label: <>t = 5τ : <tspan fontStyle="italic">u</tspan><tspan fontSize={17} dy={6}>C</tspan><tspan dy={-6}> ≈ {pct} % de E</tspan></>, dx: -330, dy: 60 }]}
          caption="Courbe théorique — τ = 0,1 s" />
      </div>
      <div style={{ position: "absolute", left: 1290, top: 260, display: "flex", flexDirection: "column", gap: 30, width: 560 }}>
        <div style={{ ...appear(m5), fontSize: 32, lineHeight: 1.5 }}>
          Après ≈ 5τ :<br /><i>u</i><sub>C</sub> ≈ <i>E</i> et <i>i</i> ≈ 0
        </div>
        <div style={{ ...appear(open), background: theme.panel, borderRadius: 16, padding: 24, boxShadow: "0 8px 24px rgba(11,31,58,0.08)" }}>
          <svg width={500} height={120} viewBox="0 0 500 120">
            <line x1={0} y1={60} x2={110} y2={60} stroke={theme.navy} strokeWidth={5} />
            <line x1={110} y1={20} x2={110} y2={100} stroke={theme.navy} strokeWidth={8} />
            <line x1={140} y1={20} x2={140} y2={100} stroke={theme.navy} strokeWidth={8} />
            <line x1={140} y1={60} x2={200} y2={60} stroke={theme.navy} strokeWidth={5} />
            <text x={250} y={72} fontSize={40} textAnchor="middle" fill={theme.gray}>≡</text>
            <line x1={300} y1={60} x2={370} y2={60} stroke={theme.navy} strokeWidth={5} />
            <circle cx={370} cy={60} r={6} fill={theme.navy} />
            <line x1={370} y1={60} x2={430} y2={28} stroke={theme.navy} strokeWidth={5} strokeLinecap="round" />
            <circle cx={440} cy={60} r={6} fill={theme.navy} />
            <line x1={440} y1={60} x2={500} y2={60} stroke={theme.navy} strokeWidth={5} />
          </svg>
          <div style={{ fontSize: 26, marginTop: 12, color: theme.navy }}>En régime permanent, le condensateur chargé se comporte comme un interrupteur ouvert.</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
