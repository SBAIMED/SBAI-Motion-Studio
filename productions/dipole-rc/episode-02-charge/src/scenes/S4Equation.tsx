import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Circuit } from "../components/Circuit";
import { Eq, hl } from "../components/Eq";
import { theme } from "../theme";
import { prog, appear } from "../anim";
import { SceneProps } from "./types";

/**
 * Démonstration avec surligneur : le terme à remplacer est surligné dans l'équation de travail
 * et dans sa justification, puis remplacé (même couleur) dans l'équation de travail.
 * Code couleur : u_R jaune, i vert.
 */
export const S4Equation: React.FC<SceneProps> = ({ beats }) => {
  const f = useCurrentFrame();
  const [b0, b1, b2, b3, b4, b5] = beats;
  const yel = prog(f, b1 + 30, 15) * (1 - prog(f, b2 + 10, 15));
  const sub1 = f >= b1 + 110; // u_R → R i
  const grn = prog(f, b2 + 40, 15) * (1 - prog(f, b4, 15));
  const sub2 = f >= b3 + 120; // i → C du_C/dt

  const work = !sub1
    ? `E = ${hl("u_R", "yellow", yel)} + u_C`
    : !sub2
      ? `E = ${hl("R\\,", "yellow", yel)}${hl("i", "green", grn)} + u_C`
      : `E = R${hl("C\\,\\dfrac{du_C}{dt}", "green", grn)} + u_C`;
  const swap = (at: number) => prog(f, at, 12);

  const rows = [
    { tex: `${hl("u_R", "yellow", yel)} = ${hl("R\\,i", "yellow", yel)}`, why: "Loi d'Ohm", b: b1 },
    { tex: `${hl("i", "green", grn)} = \\dfrac{dq}{dt}`, why: "Définition de l'intensité", b: b2 },
    { tex: `q = C\\,u_C \\quad\\Rightarrow\\quad ${hl("i = C\\,\\dfrac{du_C}{dt}", "green", grn)}`, why: "C constante", b: b3 },
  ];
  const fin = prog(f, b4 + 40, 24);
  const dim = prog(f, b5, 20);
  const w = Math.min(swap(b1 + 110) + (sub1 ? 0 : 1), 1) * Math.min(swap(b3 + 120) + (sub2 ? 0 : 1), 1);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 40, top: 190 }}>
        <Circuit switchPos={1} current={1} showE={1} showUR={1} showUC={1} charge={0.5}
          highlightR={yel} highlightC={grn} width={720} />
      </div>
      <div style={{ position: "absolute", left: 860, top: 135 }}>
        <div style={{ fontSize: 22, color: theme.gray, marginBottom: 6, ...appear(prog(f, b0 + 10, 15)) }}>Loi d'additivité des tensions</div>
        <div style={{ ...appear(prog(f, b0 + 20, 20)), opacity: prog(f, b0 + 20, 20) * (0.35 + 0.65 * w) }}>
          <Eq tex={work} size={58} />
        </div>
      </div>
      <div style={{ position: "absolute", left: 860, top: 330, display: "flex", flexDirection: "column", gap: 12 }}>
        {rows.map((r, k) => {
          const p = prog(f, r.b + 20, 20);
          return (
            <div key={k} style={{ display: "flex", alignItems: "center", gap: 28, ...appear(p), opacity: p * (f > b4 ? 0.45 : 1) }}>
              <Eq tex={r.tex} size={38} />
              <span style={{ fontSize: 22, color: theme.gray }}>{r.why}</span>
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 860, top: 640, ...appear(fin, 24) }}>
        <Eq tex="RC\,\dfrac{du_C}{dt} + u_C = E" size={54} boxed />
      </div>
      <div style={{ position: "absolute", left: 860, top: 822, ...appear(dim) }}>
        <div style={{ background: "#EAF1FD", borderRadius: 12, padding: "10px 22px" }}>
          <Eq tex="[RC] = \Omega \cdot F = \dfrac{V}{A}\cdot\dfrac{A\cdot s}{V} = s" size={28} color={theme.blue} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
