import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Eq } from "../components/Eq";
import { theme } from "../theme";
import { prog, appear } from "../anim";
import { SceneProps } from "./types";

const Card: React.FC<{ n: string; title: string; tex: string; extra?: string; p: number; color: string }> = ({ n, title, tex, extra, p, color }) => (
  <div style={{ ...appear(p, 30), background: theme.panel, borderRadius: 20, padding: "30px 36px", borderTop: `8px solid ${color}`, boxShadow: "0 10px 30px rgba(11,31,58,0.08)", width: 540, minHeight: 270 }}>
    <div style={{ fontSize: 22, color: theme.gray, fontWeight: 600, letterSpacing: 1 }}>{n}</div>
    <div style={{ fontSize: 30, fontWeight: 700, color: theme.navy, margin: "8px 0 26px" }}>{title}</div>
    <Eq tex={tex} size={40} style={{ whiteSpace: "nowrap" }} />
    {extra && <div style={{ marginTop: 14 }}><Eq tex={extra} size={34} color={theme.blue} /></div>}
  </div>
);

export const S9Recap: React.FC<SceneProps> = ({ beats, duration }) => {
  const f = useCurrentFrame();
  const next = prog(f, beats[4] + 10, 20);
  const end = prog(f, duration - 75, 20);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: 150, width: "100%", textAlign: "center", fontSize: 54, fontWeight: 700, color: theme.navy, ...appear(prog(f, beats[0], 20)) }}>
        Retenons l'essentiel
      </div>
      <div style={{ position: "absolute", top: 300, width: "100%", display: "flex", justifyContent: "center", gap: 40 }}>
        <Card n="1" title="Équation différentielle" tex="RC\,\dfrac{du_C}{dt} + u_C = E" p={prog(f, beats[1] + 10, 20)} color={theme.blue} />
        <Card n="2" title="Tension aux bornes de C" tex="u_C(t) = E\left(1 - e^{-t/\tau}\right)" extra="\tau = RC" p={prog(f, beats[2] + 10, 20)} color={theme.amber} />
        <Card n="3" title="Intensité du courant" tex="i(t) = \dfrac{E}{R}\,e^{-t/\tau}" p={prog(f, beats[3] + 10, 20)} color={theme.teal} />
      </div>
      <div style={{ position: "absolute", top: 660, width: "100%", textAlign: "center", fontSize: 34, color: theme.blue, fontWeight: 600, ...appear(next) }}>
        Prochain épisode : déterminer τ graphiquement →
      </div>
      <AbsoluteFill style={{ background: theme.navy, opacity: end, alignItems: "center", justifyContent: "center" }}>
        <div style={{ color: "#fff", fontSize: 72, fontWeight: 700 }}>SBAI Physique & Chimie</div>
        <div style={{ color: "#9FB6DD", fontSize: 32, marginTop: 16 }}>Le dipôle RC · Épisode 2</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
