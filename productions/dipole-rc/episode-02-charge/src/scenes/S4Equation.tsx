import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Circuit } from "../components/Circuit";
import { Eq } from "../components/Eq";
import { theme } from "../theme";
import { prog, appear } from "../anim";
import { SceneProps } from "./types";

/** Démonstration : chaque transformation apparaît avec sa justification. */
export const S4Equation: React.FC<SceneProps> = ({ beats }) => {
  const f = useCurrentFrame();
  const rows = [
    { tex: "E = u_R + u_C", why: "Loi d'additivité", b: 0 },
    { tex: "u_R = R\\,i", why: "Loi d'Ohm", b: 1 },
    { tex: "i = \\dfrac{dq}{dt}", why: "Définition de l'intensité", b: 2 },
    { tex: "q = C\\,u_C \\quad\\Rightarrow\\quad i = C\\,\\dfrac{du_C}{dt}", why: "C constante", b: 3 },
  ];
  const fin = prog(f, beats[4] + 40, 24);
  const dim = prog(f, beats[5], 20);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 40, top: 190 }}>
        <Circuit switchPos={1} current={1} showE={1} showUR={1} showUC={1} charge={0.5}
          highlightR={prog(f, beats[1], 15) * (1 - prog(f, beats[2], 15))}
          highlightC={prog(f, beats[2], 15) * (1 - prog(f, beats[4], 15))} width={720} />
      </div>
      <div style={{ position: "absolute", left: 860, top: 130, display: "flex", flexDirection: "column", gap: 10 }}>
        {rows.map((r, k) => {
          const p = prog(f, beats[r.b] + 20, 20);
          const dimmed = f > beats[4] ? 0.45 : 1;
          return (
            <div key={k} style={{ display: "flex", alignItems: "center", gap: 28, ...appear(p), opacity: p * dimmed }}>
              <Eq tex={r.tex} size={38} />
              <span style={{ fontSize: 24, color: theme.gray }}>{r.why}</span>
            </div>
          );
        })}
        <div style={{ marginTop: 10, ...appear(fin, 24) }}>
          <Eq tex="RC\,\dfrac{du_C}{dt} + u_C = E" size={52} boxed />
        </div>
        <div style={{ ...appear(dim), display: "flex", alignItems: "center", gap: 20, marginTop: 8 }}>
          <div style={{ background: "#EAF1FD", borderRadius: 12, padding: "12px 24px" }}>
            <Eq tex="[RC] = \Omega \cdot F = \dfrac{V}{A}\cdot\dfrac{A\cdot s}{V} = s" size={30} color={theme.blue} />
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
