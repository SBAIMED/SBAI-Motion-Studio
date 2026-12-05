import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Circuit } from "../components/Circuit";
import { Eq, hl } from "../components/Eq";
import { theme } from "../theme";
import { prog, appear } from "../anim";
import { SceneProps } from "./types";

/**
 * i = dq/dt (q : charge de l'armature A, vers laquelle i est orienté), puis q = C·u_C ⇒ i = C·du_C/dt.
 * Surlignage : q / C·u_C en rose (le terme remplacé), C en orange (constante sortie de la dérivée).
 */
export const SCapCourant: React.FC<SceneProps> = ({ beats }) => {
  const f = useCurrentFrame();
  const [b0, b1, b2, b3, b4, b5] = beats;
  const pink = prog(f, b3 + 10, 15) * (1 - prog(f, b5, 15));
  const orange = prog(f, b4 + 20, 15) * (1 - prog(f, b5, 15));
  const dq = prog(f, b1 + 20, 20);
  // Circuit : width 760 → échelle 0,95 ; armature A en (650, 238) du viewBox
  const ax = 40 + 650 * 0.95, ay = 200 + 238 * 0.95;
  const packet = ((f - b1) % 60) / 60;
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 40, top: 200 }}>
        <Circuit switchPos={1} current={1} showUC={1} charge={0.6} flow={f * 2.2} flowOpacity={0.9 * prog(f, b1, 20)} highlightC={prog(f, b0 + 40, 20)} width={760} />
      </div>
      {/* dq qui arrive sur l'armature A pendant dt */}
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity: dq }}>
        <circle cx={ax} cy={ay - 110 + 90 * packet} r={14} fill="rgba(255,130,185,0.85)" stroke={theme.red} strokeWidth={2} opacity={f > b1 ? 1 - packet * 0.3 : 0} />
        <text x={ax - 40} y={ay - 92} textAnchor="end" fontSize={30} fill={theme.red} fontFamily="Georgia, serif" fontStyle="italic">dq</text>
        <text x={ax - 40} y={ay - 56} textAnchor="end" fontSize={22} fill={theme.gray} fontFamily={theme.font}>pendant dt</text>
      </svg>
      <div style={{ position: "absolute", left: 70, top: 720, fontSize: 24, color: theme.ink, maxWidth: 720, ...appear(prog(f, b0 + 60, 20)) }}>
        <i>q</i> : charge de l'armature A, vers laquelle le courant <i>i</i> est orienté.
      </div>

      <div style={{ position: "absolute", left: 900, top: 150, display: "flex", flexDirection: "column", gap: 26 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 28, ...appear(prog(f, b2 + 15, 20)) }}>
          <Eq tex={`i = \\dfrac{d${hl("q", "pink", pink)}}{dt}`} size={52} />
          <span style={{ fontSize: 24, color: theme.gray }}>Définition : débit de charge</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 28, ...appear(prog(f, b3 + 5, 20)) }}>
          <Eq tex={`${hl("q", "pink", pink)} = ${hl("C\\,u_C", "pink", pink)}`} size={46} />
          <span style={{ fontSize: 24, color: theme.gray }}>Établie expérimentalement</span>
        </div>
        <div style={{ ...appear(prog(f, b3 + 60, 20)) }}>
          <Eq tex={`i = \\dfrac{d\\left(${hl(`${hl("C", "orange", orange)}\\,u_C`, "pink", pink)}\\right)}{dt}`} size={52} />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 28, ...appear(prog(f, b4 + 90, 24)) }}>
          <Eq tex={`i = ${hl("C", "orange", orange)}\\,\\dfrac{du_C}{dt}`} size={60} boxed />
          <span style={{ fontSize: 24, color: theme.gray, ...appear(prog(f, b4 + 20, 15)) }}><b style={{ color: "#C76A00" }}>C</b> constante :<br />elle sort de la dérivée</span>
        </div>
        <div style={{ ...appear(prog(f, b5 + 10, 20)), background: "#E6F6F3", borderLeft: `6px solid ${theme.teal}`, padding: "12px 22px", borderRadius: 8, maxWidth: 760 }}>
          <Eq tex="\text{Charge : } \dfrac{du_C}{dt} > 0 \ \Rightarrow\ i > 0" size={32} color={theme.ink} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
