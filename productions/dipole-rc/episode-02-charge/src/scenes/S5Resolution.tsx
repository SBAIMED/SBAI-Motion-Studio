import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Eq, hl } from "../components/Eq";
import { theme } from "../theme";
import { prog, appear } from "../anim";
import { SceneProps } from "./types";

export const S5Resolution: React.FC<SceneProps> = ({ beats }) => {
  const f = useCurrentFrame();
  const p = (b: number, d = 20) => prog(f, beats[b] + d, 20);
  const sub = p(2);
  const fact = prog(f, beats[2] + 160, 20);
  const id = p(3, 60);
  const blu = prog(f, beats[2] + 10, 15) * (1 - prog(f, beats[3], 15));
  const org = prog(f, beats[3] + 20, 15);
  const pnk = prog(f, beats[3] + 20, 15);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 160, top: 140 }}>
        <div style={{ ...appear(prog(f, 0, 20)) }}><Eq tex="RC\,\dfrac{du_C}{dt} + u_C = E" size={40} color={theme.gray} /></div>
      </div>
      <div style={{ position: "absolute", left: 160, top: 290, display: "flex", flexDirection: "column", gap: 30 }}>
        <div style={{ display: "flex", gap: 30, alignItems: "center", ...appear(p(0)) }}>
          <Eq tex="u_C(t) = A\,e^{-t/\tau} + B" size={54} />
          <span style={{ fontSize: 24, color: theme.gray }}>forme de la solution</span>
        </div>
        <div style={{ display: "flex", gap: 30, alignItems: "center", ...appear(p(1)) }}>
          <Eq tex={`\\dfrac{du_C}{dt} = ${hl("-\\dfrac{A}{\\tau}\\,e^{-t/\\tau}", "blue", blu)}`} size={50} />
          <span style={{ fontSize: 24, color: theme.gray }}>dérivée</span>
        </div>
        <div style={{ ...appear(sub), opacity: sub * (1 - 0.5 * fact) }}>
          <Eq tex={`RC\\left(${hl("-\\dfrac{A}{\\tau}\\,e^{-t/\\tau}", "blue", blu)}\\right) + A\\,e^{-t/\\tau} + B = E`} size={46} />
        </div>
        <div style={appear(fact)}>
          <Eq tex={`A\\,e^{-t/\\tau}${hl("\\left(1 - \\dfrac{RC}{\\tau}\\right)", "orange", org)} + ${hl("B", "pink", pnk)} = ${hl("E", "pink", pnk)}`} size={52} />
        </div>
      </div>
      <div style={{ position: "absolute", left: 1260, top: 380, display: "flex", flexDirection: "column", gap: 34 }}>
        <div style={{ fontSize: 26, color: theme.gray, ...appear(id) }}>Vraie pour tout <i>t</i> :</div>
        <div style={appear(prog(f, beats[3] + 120, 20))}><Eq tex={hl("B = E", "pink", pnk)} size={60} boxed /></div>
        <div style={appear(prog(f, beats[3] + 170, 20))}><Eq tex={hl("\\tau = RC", "orange", org)} size={60} boxed /></div>
        <div style={{ ...appear(prog(f, beats[3] + 190, 20)), fontSize: 22, color: theme.gray, maxWidth: 560 }}>
          car <i>A</i> ≠ 0 : sinon <i>u</i><sub>C</sub> = <i>E</i> à tout instant, ce qui contredit <i>u</i><sub>C</sub>(0) = 0.
        </div>
        <div style={{ ...appear(p(4)), fontSize: 28, color: theme.navy, fontWeight: 600 }}>
          τ : constante de temps
          <div style={{ marginTop: 10 }}><Eq tex="\tau = 1\,000 \times 100\times10^{-6} = 0{,}1\ \mathrm{s}" size={34} color={theme.blue} /></div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
