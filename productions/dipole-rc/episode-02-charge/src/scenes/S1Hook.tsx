import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { theme } from "../theme";
import { prog, appear } from "../anim";
import { SceneProps } from "./types";

/** Accroche : illustration schématique d'un flash qui se recharge (non à l'échelle). */
export const S1Hook: React.FC<SceneProps> = ({ beats, duration }) => {
  const f = useCurrentFrame();
  const cam = prog(f, 0, 30);
  // jauge de recharge : allure exponentielle (illustrative)
  const x = interpolate(f, [70, 330], [0, 5], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const level = 1 - Math.exp(-x);
  const ready = f > 330;
  const flash = interpolate(f, [355, 360, 380], [0, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const out = interpolate(f, [385, 410], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const q = prog(f, beats[2], 20);
  const title = prog(f, duration - 120, 24);
  const qOut = interpolate(f, [duration - 130, duration - 110], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: cam * out }}>
        <svg width={900} height={620} viewBox="0 0 900 620">
          <rect x={150} y={150} width={600} height={340} rx={40} fill={theme.navy} />
          <rect x={220} y={110} width={180} height={60} rx={14} fill={theme.navy} />
          <rect x={560} y={175} width={140} height={60} rx={10} fill={ready ? "#FFF6D6" : "#2A3F63"} stroke="#5C7299" strokeWidth={3} />
          <circle cx={450} cy={330} r={120} fill="#22385C" stroke="#5C7299" strokeWidth={8} />
          <circle cx={450} cy={330} r={70} fill="#0F2240" />
          <circle cx={420} cy={300} r={18} fill="#4C6A99" opacity={0.6} />
          {/* jauge */}
          <rect x={250} y={570} width={400} height={22} rx={11} fill="#DDE3EE" />
          <rect x={250} y={570} width={400 * level} height={22} rx={11} fill={ready ? theme.teal : theme.amber} />
          <text x={450} y={550} textAnchor="middle" fontSize={22} fill={theme.gray} fontFamily={theme.font}>{ready ? "Flash prêt" : "Recharge du flash…"}</text>
        </svg>
        <div style={{ position: "absolute", top: 70, right: 80, fontSize: 18, color: theme.gray }}>Illustration schématique</div>
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "#FFFBEA", opacity: flash }} />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 40, opacity: q * qOut }}>
        <svg width={260} height={200} viewBox="0 0 260 200">
          <line x1={0} y1={100} x2={100} y2={100} stroke={theme.navy} strokeWidth={6} />
          <line x1={100} y1={30} x2={100} y2={170} stroke={theme.navy} strokeWidth={10} />
          <line x1={150} y1={30} x2={150} y2={170} stroke={theme.navy} strokeWidth={10} />
          <line x1={150} y1={100} x2={260} y2={100} stroke={theme.navy} strokeWidth={6} />
        </svg>
        <div style={{ fontSize: 64, fontWeight: 700, color: theme.navy, ...appear(q) }}>
          Comment évolue <i style={{ fontFamily: "Georgia, serif" }}>u<sub style={{ fontSize: "0.6em" }}>C</sub>(t)</i> ?
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: title, background: theme.navy }}>
        <div style={{ color: "#9FB6DD", fontSize: 30, fontWeight: 600, letterSpacing: 4, textTransform: "uppercase", ...appear(title) }}>SBAI Physique & Chimie · 2ème Bac PC</div>
        <div style={{ color: "#fff", fontSize: 96, fontWeight: 700, marginTop: 24, ...appear(title, 24) }}>Le dipôle RC</div>
        <div style={{ color: "#DCE6F7", fontSize: 48, fontWeight: 500, marginTop: 12, ...appear(title, 30) }}>Épisode 2 — La charge du condensateur</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
