import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { Eq } from "../components/Eq";
import { Graph } from "../components/Graph";
import { theme, uC, iC, PHYS, TAU, fr } from "../theme";
import { prog, appear } from "../anim";
import { SceneProps } from "./types";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ticks = [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6];

/** Bilan animé : les deux courbes se tracent avec leur expression en gras et leurs repères. */
export const S9Recap: React.FC<SceneProps> = ({ beats, duration }) => {
  const f = useCurrentFrame();
  const [b0, b1, b2, b3, b4] = beats;
  const ode = prog(f, b1 + 5, 20);
  const pu = interpolate(f, [b2 + 20, b2 + 150], [0, 1], clamp);
  const pi = interpolate(f, [b3 + 20, b3 + 150], [0, 1], clamp);
  const mu = prog(f, b2 + 160, 20), mi = prog(f, b3 + 160, 20);
  const next = prog(f, b4 + 10, 20);
  const end = prog(f, duration - 75, 20);
  const uTau = uC(TAU), iTau = iC(TAU) * 1000;
  const uLbl = <tspan fontStyle="italic">u<tspan fontSize={18} dy={6}>C</tspan></tspan>;
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: 105, width: "100%", textAlign: "center", fontSize: 46, fontWeight: 700, color: theme.navy, ...appear(prog(f, b0, 20)) }}>
        Retenons l'essentiel
      </div>
      <div style={{ position: "absolute", top: 175, width: "100%", display: "flex", justifyContent: "center", ...appear(ode) }}>
        <Eq tex="\boldsymbol{q = C\,u_C}\qquad \boldsymbol{i = C\,\dfrac{du_C}{dt}}\qquad \boldsymbol{RC\,\dfrac{du_C}{dt} + u_C = E}\qquad \boldsymbol{\tau = RC}" size={36} boxed />
      </div>

      {/* u_C(t) */}
      <div style={{ position: "absolute", left: 70, top: 315, opacity: prog(f, b2, 15) }}>
        <div style={{ marginLeft: 90, marginBottom: 4, ...appear(prog(f, b2 + 5, 20)) }}>
          <Eq tex="\boldsymbol{u_C(t) = E\left(1 - e^{-t/\tau}\right)}" size={40} color={theme.blue} />
        </div>
        <Graph w={880} h={450} tMax={0.6} yMax={7} xTicks={ticks} yTicks={[0, 2, 4, 6]}
          xLabel="t (s)" yLabel={uLbl} yUnit="V"
          curves={[{ fn: uC, color: theme.blue, progress: pu, width: 6 }]}
          hlines={[{ y: PHYS.E, label: "E", color: theme.amber, opacity: mu }, { y: uTau, label: `0,63 E ≈ ${fr(uTau, 1)} V`, color: theme.gray, opacity: mu }]}
          markers={[
            { t: TAU, y: uTau, color: theme.red, opacity: mu, r: 10, label: "τ", dx: 14, dy: 34 },
            { t: 5 * TAU, y: uC(5 * TAU), color: theme.navy, opacity: mu, r: 9, label: "5τ : ≈ E", dx: -40, dy: 40 },
          ]} />
      </div>

      {/* i(t) */}
      <div style={{ position: "absolute", left: 990, top: 315, opacity: prog(f, b3, 15) }}>
        <div style={{ marginLeft: 90, marginBottom: 4, ...appear(prog(f, b3 + 5, 20)) }}>
          <Eq tex="\boldsymbol{i(t) = \dfrac{E}{R}\,e^{-t/\tau}}" size={40} color={theme.teal} />
        </div>
        <Graph w={880} h={430} tMax={0.6} yMax={7} xTicks={ticks} yTicks={[0, 2, 4, 6]} yFmt={(v) => `${v}`}
          xLabel="t (s)" yLabel={<tspan fontStyle="italic">i</tspan>} yUnit="mA"
          curves={[{ fn: (t) => iC(t) * 1000, color: theme.teal, progress: pi, width: 6 }]}
          hlines={[{ y: iTau, label: `0,37 E/R ≈ ${fr(iTau, 1)} mA`, color: theme.gray, opacity: mi }]}
          markers={[
            { t: 0, y: (PHYS.E / PHYS.R) * 1000, color: theme.red, opacity: mi, r: 10, label: "E/R = 6 mA", dx: 18, dy: 6 },
            { t: TAU, y: iTau, color: theme.red, opacity: mi, r: 10, label: "τ", dx: 14, dy: -16 },
          ]} />
      </div>

      <div style={{ position: "absolute", bottom: 150, width: "100%", textAlign: "center", fontSize: 30, color: theme.blue, fontWeight: 600, ...appear(next) }}>
        Prochain épisode : déterminer τ graphiquement →
      </div>
      <AbsoluteFill style={{ background: theme.navy, opacity: end, alignItems: "center", justifyContent: "center" }}>
        <div style={{ color: "#fff", fontSize: 72, fontWeight: 700 }}>SBAI Physique & Chimie</div>
        <div style={{ color: "#9FB6DD", fontSize: 32, marginTop: 16 }}>Le dipôle RC · Épisode 2</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
